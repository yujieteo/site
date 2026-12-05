"""List every article address of each outlet from its sitemaps.

Writes $SGFOOD_CACHE/urls/OUTLET.tsv with columns url and lastmod. Run:

    python3 scripts/singapore-food/sitemaps.py [outlet ...]
"""

import re
import sys

from web import CACHE, fetch

# outlet -> (sitemap index, pattern a child sitemap must match to hold articles)
OUTLETS = {
    "eatbook": ("https://eatbook.sg/sitemap_index.xml", r"post-sitemap"),
    "sethlui": ("https://sethlui.com/sitemap_index.xml", r"post-sitemap"),
    "danielfooddiary": (
        "https://danielfooddiary.com/sitemap.xml",
        r"sitemap-pt-post|post-sitemap",
    ),
    "hungrygowhere": ("https://hungrygowhere.com/sitemap_index.xml", r"post-sitemap"),
    "ieatishootipost": (
        "https://ieatishootipost.sg/sitemap_index.xml",
        r"post-sitemap",
    ),
    "misstamchiak": ("https://www.misstamchiak.com/sitemap-index.xml", r"."),
    "ladyironchef": ("https://www.ladyironchef.com/sitemap.xml", r"."),
    "thesmartlocal": (
        "https://thesmartlocal.com/sitemap_index.xml",
        r"post-sitemap|read-sitemap",
    ),
}

LOC = re.compile(r"<url>(.*?)</url>|<sitemap>(.*?)</sitemap>", re.S)


def entries(xml: str) -> tuple[list[tuple[str, str]], list[str]]:
    urls, maps = [], []
    for m in LOC.finditer(xml):
        block = m[1] or m[2]
        loc = re.search(
            r"<loc>\s*(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?\s*</loc>", block, re.S
        )
        mod = re.search(r"<lastmod>\s*(.*?)\s*</lastmod>", block, re.S)
        if not loc:
            continue
        if m[1] is not None:
            urls.append(
                (loc[1].strip().replace("&amp;", "&"), mod[1][:10] if mod else "")
            )
        else:
            maps.append(loc[1].strip().replace("&amp;", "&"))
    return urls, maps


def walk(index: str, pattern: str) -> list[tuple[str, str]]:
    xml, _ = fetch(index)
    urls, maps = entries(xml)
    out = list(urls)
    for child in maps:
        if not re.search(pattern, child):
            continue
        sub, _ = fetch(child)
        got, deeper = entries(sub)
        out += got
        for d in deeper:
            more, _ = fetch(d)
            out += entries(more)[0]
        print(f"  {child}: {len(got)}", flush=True)
    return out


def main() -> None:
    names = sys.argv[1:] or list(OUTLETS)
    (CACHE / "urls").mkdir(parents=True, exist_ok=True)
    for name in names:
        index, pattern = OUTLETS[name]
        rows = sorted(set(walk(index, pattern)))
        with (CACHE / "urls" / f"{name}.tsv").open("w") as f:
            f.write("url\tlastmod\n")
            for url, mod in rows:
                f.write(f"{url}\t{mod}\n")
        print(f"{name}: {len(rows)} addresses", flush=True)


if __name__ == "__main__":
    main()
