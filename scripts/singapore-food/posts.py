"""Download the articles of each outlet into $SGFOOD_CACHE/posts/OUTLET.jsonl.

Six outlets run WordPress and serve their articles as JSON (wp-json/wp/v2/posts). The script reads
that list page by page, at most one request a second per host. For the two outlets with no such
list it fetches each address in the sitemap list. Run after sitemaps.py:

    python3 scripts/singapore-food/posts.py eatbook            # all articles, with text
    python3 scripts/singapore-food/posts.py thesmartlocal --titles   # titles only
    python3 scripts/singapore-food/posts.py hungrygowhere --pages    # one request per article

Each line: {"id", "url", "date", "modified", "title", "html"}. A second run adds only what is missing.
"""

import csv
import os
import json
import re
import sys
import time
import subprocess
from concurrent.futures import ThreadPoolExecutor
from html import unescape

from web import CACHE, UA, fetch

API = {
    "eatbook": "https://eatbook.sg/wp-json/wp/v2/posts",
    "sethlui": "https://sethlui.com/wp-json/wp/v2/posts",
    "danielfooddiary": "https://danielfooddiary.com/wp-json/wp/v2/posts",
    "ieatishootipost": "https://ieatishootipost.sg/wp-json/wp/v2/posts",
    "thesmartlocal": "https://thesmartlocal.com/wp-json/wp/v2/posts",
    "honeycombers": "https://thehoneycombers.com/singapore/wp-json/wp/v2/posts",
}
PER = 50


def get(url: str) -> tuple[int, str]:
    run = subprocess.run(
        [
            "curl",
            "-s",
            "--compressed",
            "-m",
            "120",
            "-A",
            UA,
            "-w",
            "\n%{http_code}",
            url,
        ],
        capture_output=True,
        timeout=150,
    )
    body, _, code = run.stdout.rpartition(b"\n")
    return int(code or 0), body.decode("utf-8", errors="replace")


def seen(path) -> set[str]:
    if not path.exists():
        return set()
    with path.open() as f:
        return {json.loads(line)["url"] for line in f if line.strip()}


def _fetch_api_page(name: str, url: str, page: int) -> tuple[str, list | None]:
    """Fetch one WordPress API page, retrying once after 20 s on transient non-200 errors.
    Returns ('done', None) on HTTP 400 / empty, ('skip', None) on repeated failure, or ('ok', rows)."""
    code, body = get(url)
    if code == 400:  # past the last page
        return "done", None
    if code != 200:
        print(
            f"  {name} page {page}: HTTP {code}; waiting",
            file=sys.stderr,
            flush=True,
        )
        time.sleep(20)
        code, body = get(url)
        if code != 200:
            print(
                f"  {name} page {page}: HTTP {code} again; skipped",
                file=sys.stderr,
                flush=True,
            )
            return "skip", None
    rows = json.loads(body)
    return ("ok", rows) if rows else ("done", None)


def _write_api_rows(f, rows: list, have: set[str], titles_only: bool) -> None:
    for r in rows:
        if r["link"] in have:
            continue
        have.add(r["link"])
        f.write(
            json.dumps(
                {
                    "id": r["id"],
                    "url": r["link"],
                    "date": r["date"][:10],
                    "modified": r["modified"][:10],
                    "title": unescape(re.sub(r"<[^>]+>", "", r["title"]["rendered"])),
                    "html": "" if titles_only else r["content"]["rendered"],
                }
            )
            + "\n"
        )
    f.flush()


def _fetch_api_batch(
    name: str,
    batch: list[int] | None,
    fields: str,
    per_page: int,
    titles_only: bool,
    have: set[str],
    f,
) -> None:
    page = 1
    include = "" if batch is None else "&include=" + ",".join(str(i) for i in batch)
    while page <= 2000:
        url = f"{API[name]}?per_page={per_page}&page={page}&orderby=id&order=asc&_fields={fields}{include}"
        status, rows = _fetch_api_page(name, url, page)
        if status == "done":
            return
        if status == "skip":
            page += 1
            continue
        _write_api_rows(f, rows, have, titles_only)
        if page % 20 == 0:
            print(f"  {name}: page {page}, {len(have)} articles", flush=True)
        if len(rows) < per_page or batch is not None:
            return
        page += 1
        time.sleep(1.05)


def from_api(name: str, titles_only: bool, only: set[int] | None = None) -> None:
    out = CACHE / "posts" / (f"{name}.titles.jsonl" if titles_only else f"{name}.jsonl")
    out.parent.mkdir(parents=True, exist_ok=True)
    have = seen(out)
    fields = "id,link,date,modified,title" + ("" if titles_only else ",content")
    per_page = 100 if titles_only else PER
    batches = (
        [None]
        if only is None
        else [sorted(only)[i : i + PER] for i in range(0, len(only), PER)]
    )
    with out.open("a") as f:
        for batch in batches:
            _fetch_api_batch(name, batch, fields, per_page, titles_only, have, f)
            time.sleep(1.05)
    print(f"{name}: {len(have)} articles in {out.name}", flush=True)


def classes(name: str) -> None:
    """The taxonomy classes of each article (section, country, cuisine, concept), into OUTLET.classes.jsonl."""
    out = CACHE / "posts" / f"{name}.classes.jsonl"
    page = 1
    with out.open("w") as f:
        while True:
            code, body = get(
                f"{API[name]}?per_page=100&page={page}&orderby=id&order=asc&_fields=id,link,class_list"
            )
            if code != 200:
                break
            rows = json.loads(body)
            for r in rows:
                cl = r.get("class_list") or []
                cl = list(cl.values()) if isinstance(cl, dict) else cl
                f.write(
                    json.dumps(
                        {
                            "id": r["id"],
                            "url": r["link"],
                            "classes": [
                                c
                                for c in cl
                                if "-" in c
                                and not c.startswith(
                                    ("post-", "status-", "format-", "has-", "type-")
                                )
                            ],
                        }
                    )
                    + "\n"
                )
            if len(rows) < 100:
                break
            page += 1
            time.sleep(1.05)
    print(
        f"{name}: classes of {page * 100 - 100 + len(rows) if code == 200 else 0} articles",
        flush=True,
    )


def from_pages(name: str, only: list[str] | None = None) -> None:
    """Fetch each sitemap address into the page cache. parse.py reads the pages from there."""
    if only is None:
        with (CACHE / "urls" / f"{name}.tsv").open() as f:
            urls = [r["url"] for r in csv.DictReader(f, delimiter="\t")]
    else:
        urls = only
    done = 0
    with ThreadPoolExecutor(max_workers=1) as pool:
        for _, info in pool.map(fetch, urls):
            done += 1
            if done % 200 == 0:
                print(f"  {name}: {done} of {len(urls)}", flush=True)
    print(f"{name}: {len(urls)} addresses fetched", flush=True)


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    for name in args:
        if "--classes" in sys.argv:
            classes(name)
        elif "--page-list" in sys.argv:
            from_pages(
                name,
                (
                    CACHE
                    / "posts"
                    / f"{os.environ.get('SGFOOD_PAGELIST', name)}.pagelist"
                )
                .read_text()
                .split(),
            )
        elif "--pages" in sys.argv:
            from_pages(name)
        elif "--ids" in sys.argv:
            ids = {
                int(x) for x in (CACHE / "posts" / f"{name}.ids").read_text().split()
            }
            from_api(name, False, ids)
        else:
            from_api(name, "--titles" in sys.argv)


if __name__ == "__main__":
    main()
