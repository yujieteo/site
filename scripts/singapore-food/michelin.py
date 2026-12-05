"""The 2026 Michelin selection for Singapore: Bib Gourmand and stars, from a news page that prints the full list.

guide.michelin.com answers scripts with a robot check, so the list is read from The Ranting Panda's
"complete list" article, as the Tampines study did for its year lists. Writes
research/singapore-food/raw/michelin.tsv: name, hint (the venue in brackets), distinction, new.

Run:  python3 scripts/singapore-food/michelin.py
"""

import csv
import re
import sys
from html import unescape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from web import fetch  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SOURCE = "https://therantingpanda.com/2026/08/04/food-scoops-the-complete-list-to-michelin-guide-singapore-2026/"
HEADS = [
    ("Three Michelin Stars", "star3"),
    ("Two Michelin Stars", "star2"),
    ("One Michelin Star", "star1"),
    ("Michelin Green Star", ""),
    ("Bib Gourmand", "bib"),
    ("Michelin Selected", ""),
    ("Related", ""),
    ("Share this", ""),
]


def main() -> None:
    html, info = fetch(SOURCE)
    if info.get("status") != 200:
        sys.exit(f"could not read the list: HTTP {info.get('status')}")
    t = re.sub(r"<(script|style)[^>]*>.*?</\1>", "", html, flags=re.S)
    t = re.sub(r"<br\s*/?>|</p>|</li>|</h\d>|</div>", "\n", t)
    lines = [
        re.sub(
            r"\s+", " ", unescape(re.sub(r"<[^>]+>", "", x)).replace("\xa0", " ")
        ).strip()
        for x in t.split("\n")
    ]
    start = next(i for i, x in enumerate(lines) if x.startswith("Three Michelin Stars"))
    rows, cur, left = [], "", 0
    for x in lines[start:]:
        if not x:
            continue
        head = next((d for h, d in HEADS if x.startswith(h)), None)
        if head is not None:
            cur = head
            n = re.search(r"[–-]\s*(\d+)", x)
            left = (
                int(n[1]) if n and cur else 0
            )  # the heading gives the number of entries that follow
            continue
        if not cur or left <= 0 or len(x) > 120 or x.startswith("*"):
            continue
        left -= 1
        new = int(bool(re.match(r"\[(?:NEW|PROMOTED)\]", x)))
        x = re.sub(r"^\[[A-Z ]+\]\s*", "", x)
        x = re.sub(r"\(tRP.s Review\)", "", x).strip()
        m = re.match(r"^(.*?)\s*\(([^()]+)\)\s*$", x)
        name, hint = (m[1], m[2]) if m else (x, "")
        if "," in name and not hint:
            name, hint = [p.strip() for p in name.split(",", 1)]
        if name:
            rows.append([name.strip(), hint.strip(), cur, new])
    out = ROOT / "research/singapore-food/raw/michelin.tsv"
    out.parent.mkdir(parents=True, exist_ok=True)
    with out.open("w") as f:
        w = csv.writer(f, delimiter="\t", lineterminator="\n")
        w.writerow(["name", "hint", "distinction", "new", "source"])
        for r in rows:
            w.writerow(r + [SOURCE])
    from collections import Counter

    print(Counter(r[2] for r in rows), "new or promoted:", sum(r[3] for r in rows))


if __name__ == "__main__":
    main()
