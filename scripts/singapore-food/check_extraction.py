"""The pre-registered checks of the extraction against work done by hand (prereg "Checks on the extraction", 1 and 2).

Writes research/singapore-food/derived/extraction_check.md. Run after run.py fit:
    python3 scripts/singapore-food/check_extraction.py
"""

from __future__ import annotations

import csv
import re
import statistics
import sys
from collections import defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from places import same_name  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
S = ROOT / "research/singapore-food"
T = ROOT / "research/tampines/raw"

SINGSTAT = [
    ("Fishball Noodles", r"fish ?ball (?:noodle|mee)"),
    ("Mee Rebus", r"^mee rebus$"),
    ("Chicken Rice", r"^(?:hainanese |steamed |roasted? )?chicken rice$"),
    (
        "Chicken Nasi Briyani",
        r"chicken (?:nasi )?b[ie]r[iy]ani|nasi b[ie]r[iy]ani(?: ayam| chicken)",
    ),
    ("Economical Rice", r"econom|cai fan|mixed rice"),
    ("Roti Prata (Plain)", r"^(?:plain|kosong) prata$|^prata kosong$|^roti prata$"),
    ("Fried Carrot Cake", r"carrot cake"),
    ("Ice Kachang", r"ice ?kachang"),
    ("Mee Siam", r"^mee siam$"),
    ("Char Kway Teow", r"char kway teow|fried kway teow"),
    ("Sliced Fish Bee Hoon", r"sliced fish (?:bee hoon|soup)"),
    ("Wanton Noodles", r"wan ?t[oa]n (?:mee|noodle)"),
    ("Char Siew Rice", r"^char si(?:ew|u) rice$"),
    ("Duck Rice", r"^(?:braised |roasted? )?duck rice$"),
    ("Chicken Chop", r"^chicken chop$"),
]


def read(path: Path, plain: bool = False) -> list[dict[str, str]]:
    with path.open(newline="") as f:
        return list(
            csv.DictReader(f, delimiter="\t")
            if plain
            else csv.DictReader(
                f, delimiter="\t", quoting=csv.QUOTE_NONE, escapechar="\\"
            )
        )


def canon(url: str) -> str:
    return re.sub(r"^https?://(?:www\.)?", "", url).rstrip("/").lower()


def main() -> None:
    places = read(S / "derived/places.tsv")
    mine = [p for p in places if p["town"] == "Tampines"]
    theirs = read(T / "places.tsv", plain=True)
    lines = ["# Checks of the extraction against work done by hand", ""]

    match: dict[str, list[dict]] = {
        t["id"]: [p for p in mine if same_name(p["name"], t["name"])] for t in theirs
    }
    t_arts = {a["article_id"]: a for a in read(T / "articles.tsv", plain=True)}
    t_mentions = read(T / "mentions.tsv", plain=True)
    named_in_guide = {
        m["place_id"]
        for m in t_mentions
        if not t_arts[m["article_id"]]["scope"].startswith("single=")
    }
    found = [t for t in theirs if match[t["id"]]]
    found_named = [t for t in theirs if t["id"] in named_in_guide and match[t["id"]]]
    n_named = sum(1 for t in theirs if t["id"] in named_in_guide)
    lines += [
        "## 1. Against the Tampines study",
        "",
        f"- The Tampines study has {len(theirs)} places. The extraction finds {len(found)} of them in Tampines by name ({100 * len(found) / len(theirs):.0f}%).",
        f"- Of the {n_named} Tampines places that a guide names, it finds {len(found_named)} ({100 * len(found_named) / max(n_named, 1):.0f}%). The pre-registered pass mark is 70%.",
        f"- The extraction has {len(mine)} places in Tampines in all.",
    ]
    s_arts = {canon(a["url"]): a["article_id"] for a in read(S / "raw/articles.tsv")}
    s_ment = defaultdict(set)
    for m in read(S / "raw/mentions.tsv"):
        s_ment[m["article_id"]].add(m["place_id"])
    both = hit = total = 0
    for m in t_mentions:
        total += 1
        aid = s_arts.get(canon(t_arts[m["article_id"]]["url"]))
        if aid is None:
            continue
        both += 1
        hit += any(p["id"] in s_ment[aid] for p in match.get(m["place_id"], []))
    lines.append(
        f"- The Tampines study records {total} mentions. {both} are in articles that this study also read (the others are older than 2023, or from outlets not read here). The extraction finds {hit} of those {both} ({100 * hit / max(both, 1):.0f}%)."
    )
    ratios = []
    for t in theirs:
        typ = float(t["typical_sgd"] or 0)
        cands = [
            p for p in match[t["id"]] if p["own_median"] and int(p["price_rows"]) >= 3
        ]
        if typ > 0 and cands:
            ratios.append(float(cands[0]["own_median"]) / typ)
    if ratios:
        q = (
            statistics.quantiles(ratios, n=4)
            if len(ratios) >= 4
            else [min(ratios), statistics.median(ratios), max(ratios)]
        )
        lines.append(
            f"- For {len(ratios)} places with a typical price in both studies, the median ratio of the extracted typical dish to the hand-collected typical main is {statistics.median(ratios):.2f}. The middle half of the ratios runs from {q[0]:.2f} to {q[2]:.2f}. The extracted price is in dollars of the latest price index month and includes snacks, so a ratio a little off 1 is expected."
        )

    kind = {p["id"]: p["kind"] for p in places}
    dishes = [
        d for d in read(S / "derived/dishes.tsv") if kind.get(d["place_id"]) == "h"
    ]
    official = defaultdict(list)
    for r in read(S / "raw/singstat_dishes.tsv", plain=True):
        if re.fullmatch(r"\d{4}-\d\d", r["period"]):
            official[r["dish"]].append((r["period"], float(r["avg_price_sgd"])))
    lines += [
        "",
        "## 2. Against SingStat's average retail prices",
        "",
        "Hawker places only. The extracted prices are in dollars of the latest month of the price index. SingStat's figure is its newest monthly average.",
        "",
        "| Dish | Extracted rows | Extracted median | SingStat average | Ratio |",
        "| --- | --- | --- | --- | --- |",
    ]
    for label, pattern in SINGSTAT:
        rx = re.compile(pattern, re.I)
        xs = [float(d["sgd_latest"]) for d in dishes if rx.search(d["dish"])]
        key = next((k for k in official if k.lower().startswith(label.lower())), None)
        if not key or len(xs) < 5:
            continue
        month, avg = max(official[key])
        lines.append(
            f"| {label} | {len(xs)} | S${statistics.median(xs):.2f} | S${avg:.2f} ({month}) | {statistics.median(xs) / avg:.2f} |"
        )
    (S / "derived/extraction_check.md").write_text("\n".join(lines) + "\n")
    print("\n".join(lines))


if __name__ == "__main__":
    main()
