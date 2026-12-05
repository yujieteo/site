"""Draw the sample for the check by eye (prereg "Checks on the extraction", 3).

Writes $SGFOOD_CACHE/check/sample.md: 100 random ranked places and 100 random fitted price rows, each with the
text of its article around the address or the dish. A person reads it and records each line as right or wrong in
research/singapore-food/raw/eye_check.tsv.

Run:  PYTENSOR_FLAGS=cxx= uv run --no-project -p 3.13 --with-requirements scripts/tampines/requirements.txt --with lxml python scripts/singapore-food/sample_check.py
"""

from __future__ import annotations

import csv
import json
import random
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import parse  # noqa: E402
from web import CACHE, path_of  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
S = ROOT / "research/singapore-food"
OUTLET = {
    "Eatbook": "eatbook",
    "Seth Lui": "sethlui",
    "Daniel Food Diary": "danielfooddiary",
    "ieatishootipost": "ieatishootipost",
    "TheSmartLocal": "thesmartlocal",
    "Honeycombers": "honeycombers",
}


def read(path: Path) -> list[dict[str, str]]:
    with path.open(newline="") as f:
        return list(
            csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE, escapechar="\\")
        )


def _api_outlet_texts(key: str, urls: set[str]) -> dict[str, str]:
    out = {}
    with (CACHE / "posts" / f"{key}.jsonl").open() as f:
        for line in f:
            r = json.loads(line)
            if r["url"] not in urls:
                continue
            body = "\n".join(t for _, t in parse.blocks_of(r["html"]))
            if key == "sethlui":
                body += "\n" + " | ".join(
                    a["line"] for a in parse.page_addresses(r["url"])
                )
            out[r["url"]] = body
    return out


def _page_outlet_texts(urls: set[str]) -> dict[str, str]:
    out = {}
    for url in urls:
        p = path_of(url)
        if not p.exists():
            continue
        html = parse.page_body(p.read_text(errors="replace"))[3]
        out[url] = "\n".join(t for _, t in parse.blocks_of(html))
    return out


def texts(wanted: dict[str, str]) -> dict[str, str]:
    """url -> the article text, for the wanted urls (url -> outlet name)."""
    out = {}
    by_outlet: dict[str, set[str]] = {}
    for url, outlet in wanted.items():
        by_outlet.setdefault(outlet, set()).add(url)
    for outlet, urls in by_outlet.items():
        key = OUTLET.get(outlet)
        out.update(_api_outlet_texts(key, urls) if key else _page_outlet_texts(urls))
    return out


def around(text: str, needle: str, width: int = 260) -> str:
    i = text.lower().find(needle.lower())
    if i < 0:
        return "(not found in the text)"
    return re.sub(r"\s+", " ", text[max(0, i - width) : i + len(needle) + width])


def main() -> None:
    # The ranked places and the fitted price rows depend on the inputs alone, not on the fit.
    import numpy as np
    from inputs import assemble

    data, meta = assemble()
    rng = random.Random(int(sys.argv[1]) if len(sys.argv) > 1 else 20261129)
    counts = np.bincount(data.item_place, minlength=data.n_places)
    pls = meta["places"]
    places = [
        {
            "id": pl.id,
            "name": pl.name,
            "kind": pl.kind,
            "cuisine": pl.cuisine,
            "town": pl.town,
            "postal": pl.postal,
            "unit": pl.unit,
        }
        for i, pl in enumerate(pls)
        if pl.form == "m" and counts[i] >= 3
    ]
    arts = {a["article_id"]: a for a in read(S / "raw/articles.tsv")}
    first_art: dict[str, str] = {}
    for m in read(S / "raw/mentions.tsv"):
        first_art.setdefault(m["place_id"], m["article_id"])
    dishes = [
        {
            "place_id": pls[r[0]].id,
            "dish": r[3],
            "sgd_latest": f"{r[5]:.2f}",
            "date": r[4],
            "article_id": r[6],
        }
        for r in meta["rows"]
    ]
    name = {pl.id: {"name": pl.name} for pl in pls}
    sp = rng.sample(places, 100)
    sd = rng.sample(dishes, 100)
    wanted = {
        arts[first_art[p["id"]]]["url"]: arts[first_art[p["id"]]]["outlet"] for p in sp
    }
    wanted.update(
        {arts[d["article_id"]]["url"]: arts[d["article_id"]]["outlet"] for d in sd}
    )
    text = texts(wanted)
    lines = ["# Sample for the check by eye", "", "## Places", ""]
    for n, p in enumerate(sp, 1):
        a = arts[first_art[p["id"]]]
        lines += [
            f"P{n:03d} {p['id']} | {p['name']} | {p['kind']} {p['cuisine']} | {p['town']} {p['postal']} {p['unit']} | {a['url'].split('//')[1][:70]}",
            f"    {a['title'][:90]} || {around(text.get(a['url'], ''), p['postal'], 95)}",
        ]
    lines += ["## Price rows", ""]
    for n, d in enumerate(sd, 1):
        a = arts[d["article_id"]]
        lines += [
            f"D{n:03d} {name[d['place_id']]['name']} | {d['dish']} | S${d['sgd_latest']} ({d['date']}) | {a['url'].split('//')[1][:60]}",
            f"    {around(text.get(a['url'], ''), d['dish'], 70)}",
        ]
    out = CACHE / "check"
    out.mkdir(parents=True, exist_ok=True)
    (out / "sample.md").write_text("\n".join(lines))
    print(out / "sample.md", len(lines))


if __name__ == "__main__":
    main()
