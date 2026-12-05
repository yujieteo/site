"""Turn research/singapore-food/raw into model inputs, applying the coded filters of the pre-registration.

Every exclusion is a rule here, counted in the filter report.
"""

from __future__ import annotations

import csv
import re
import sys
from collections import Counter, defaultdict
from dataclasses import dataclass
from pathlib import Path

import numpy as np

sys.path.append(str(Path(__file__).resolve().parents[1] / "tampines"))
from dishtypes import TYPES, dish_type, is_buffet  # noqa: E402

from model import KINDS, Inputs  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / "research/singapore-food/raw"
WINDOW = "2023-01-01"
CPI_SERIES = {"h": "hawker", "r": "restaurant", "c": "restaurant", "f": "fastfood"}
MIN_GUIDES = 20  # an outlet with fewer guides is not in the backing model

DRINK = re.compile(
    r"\b(?:lattes?|teas?|teh|coffees?|kopi|milo|juices?|sodas?|cola|coke|beers?|wines?|cocktails?|mocktails?|sake|soju|highballs?|espresso|americano|cappuccino|mocha|macchiato|flat white|long black|cold brew|smoothies?|milkshakes?|shakes?|frappes?|lemonade|water|drinks?|beverages?|spritz|martini|negroni|margarita|gin|whisky|whiskey|pints?|lassi|bandung|barley|chin chow|sugarcane|ade|yuan ?yang|limoncello|kombucha|cider|sangria|mojito|daiquiri|bellini|tonic|fizz|cooler|slush|floats?|creamu|(?:hot|ice|iced) chocolate)\b|\b(?:matcha|hojicha|goma|cacao|chai)$",
    re.I,
)
SIDE = re.compile(
    r"\b(?:add[- ]?on|extra|top[- ]?up|upsize|sauce|dip|topping|toppings|side|sides|per piece|per pc|per stick|refill)\b|^(?:rice|white rice|plain rice|egg|eggs|soft boiled eggs?|fries|plain fries|bread|soup|noodles?|kimchi|pickles?|vegetables?|chilli|cheese|cream cheese|butter|peanut butter|kaya|avocado|bacon|mushrooms?|sauteed mushrooms?|you tiao)$",
    re.I,
)
COURSES = re.compile(
    r"\b(?:set menu|set lunch|set dinner|lunch set menu|\d+[- ]course|course menu|courses|omakase|tasting menu|degustation|per pax|per person|high tea|afternoon tea|free[- ]flow)\b",
    re.I,
)


def read(name: str) -> list[dict[str, str]]:
    with (RAW / name).open(newline="") as f:
        return list(
            csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE, escapechar="\\")
        )


@dataclass
class Place:
    id: str
    name: str
    kind: str
    cuisine: str
    town: str
    postal: str
    unit: str
    lat: float
    lon: float
    geo: str
    first: str
    last: str
    form: str = "m"
    michelin: str = ""
    new_michelin: int = 0


def norm(s: str) -> str:
    import unicodedata

    s = (
        unicodedata.normalize("NFKD", s)
        .encode("ascii", "ignore")
        .decode()
        .lower()
        .replace("&", " and ")
        .replace("'", "")
    )
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def cpi() -> tuple[dict[tuple[str, str], float], str]:
    table = {(r["series"], r["month"]): float(r["index"]) for r in read("cpi.tsv")}
    return table, max(month for _, month in table)


def michelin_matches(pls: list[Place], report: Counter) -> None:
    """Mark each place on the 2026 list. A list entry matches a place of the same name; among several, the one whose
    town or address agrees with the entry's hint, else the one with the most articles."""
    from places import same_name

    arts = Counter(m["place_id"] for m in read("mentions.tsv"))
    by_token: dict[str, list[Place]] = defaultdict(list)
    for pl in pls:
        for t in set(norm(pl.name).split()):
            by_token[t].append(pl)
    for r in read("michelin.tsv"):
        words = norm(r["name"]).split()
        cands = {
            pl.id: pl
            for t in words
            for pl in by_token.get(t, [])
            if same_name(pl.name, r["name"])
            and len(norm(pl.name).split()) <= len(words) + 3
        }
        if not cands:
            report[
                f"Michelin entries with no place in the study ({r['distinction'][:4]})"
            ] += 1
            continue
        hint = norm(r["hint"])
        best = sorted(
            cands.values(),
            key=lambda pl: (
                -(
                    bool(hint)
                    and (
                        norm(pl.town) in hint
                        or hint in norm(pl.name)
                        or any(w in hint for w in norm(pl.town).split())
                    )
                ),
                -arts[pl.id],
                pl.id,
            ),
        )[0]
        best.michelin = r["distinction"]
        best.new_michelin = int(r["new"])
        report[f"Michelin entries matched ({r['distinction'][:4]})"] += 1


def assemble() -> tuple[Inputs, dict]:
    report: Counter = Counter()
    pls = []
    for r in read("places.tsv"):
        if r["closed"] == "1":
            report["places left out: closed"] += 1
            continue
        pls.append(
            Place(
                r["id"],
                r["name"],
                r["kind"],
                r["cuisine"],
                r["town"],
                r["postal"],
                r["unit"],
                float(r["lat"]),
                float(r["lon"]),
                r["geo"],
                r["first_seen"],
                r["last_seen"],
            )
        )
    index = {pl.id: i for i, pl in enumerate(pls)}
    michelin_matches(pls, report)

    # ---- prices
    table, latest = cpi()
    rows = []  # (place index, type index, log real price, dish, date, real price)
    drinks = Counter()
    per_place = Counter()
    seen = set()
    # Newest first, so that the newest price of a dish is the one kept.
    for r in sorted(read("prices.tsv"), key=lambda r: r["date"], reverse=True):
        p = index.get(r["place_id"])
        if p is None:
            continue
        report["price rows read"] += 1
        per_place[p] += 1
        dish, stamp = r["dish"], r["date"]
        if stamp < WINDOW:
            report["price rows dropped: article published before 2023"] += 1
            continue
        if is_buffet(dish) or COURSES.search(dish) or COURSES.search(r["note"]):
            report["price rows dropped: buffet, platter, set menu or course"] += 1
            continue
        if DRINK.search(dish):
            drinks[p] += 1
            report["price rows set aside: drink"] += 1
            continue
        if SIDE.search(dish) or SIDE.search(r["note"]):
            report["price rows set aside: side or add-on"] += 1
            continue
        price = float(r["sgd"])
        year23 = stamp < "2024"
        if r["mark"] == "++":
            price *= 1.188 if year23 else 1.199
        elif r["mark"] == "+":
            price *= 1.08 if year23 else 1.09
        if not 1.0 <= price <= 150.0:
            report["price rows dropped: under S$1 or over S$150"] += 1
            continue
        key = (p, norm(dish))
        if key in seen:
            report[
                "price rows dropped: the same dish of the same place again (the newest is kept)"
            ] += 1
            continue
        seen.add(key)
        series = CPI_SERIES[pls[p].kind]
        month = min(stamp[:7], latest)
        real = price * table[(series, latest)] / table[(series, month)]
        rows.append(
            (
                p,
                TYPES.index(dish_type(dish, pls[p].cuisine)),
                float(np.log(real)),
                dish,
                stamp,
                real,
                r["article_id"],
            )
        )
        report["price rows used"] += 1
    used = Counter(r[0] for r in rows)
    for i, pl in enumerate(pls):
        if pl.cuisine == "Drinks" or (pl.cuisine == "Coffee" and drinks[i] >= used[i]):
            pl.form = "d"  # bars and drink shops, and coffee places whose prices are mostly drinks
        elif pl.cuisine in ("Dessert", "Bakery"):
            pl.form = "s"

    # ---- guides: named, and scope by cell (town and kind)
    arts = {a["article_id"]: a for a in read("articles.tsv")}
    guides_by_outlet = Counter(a["outlet"] for a in arts.values() if a["guide"] == "1")
    outlets = sorted(o for o, n in guides_by_outlet.items() if n >= MIN_GUIDES)
    for o, n in guides_by_outlet.items():
        if n < MIN_GUIDES:
            report[
                f"outlet left out of the backing model, under {MIN_GUIDES} guides: {o} ({n})"
            ] += 1
    named: dict[str, set[int]] = defaultdict(set)
    named_dates: dict[tuple[str, int], list[str]] = defaultdict(list)
    for m in read("mentions.tsv"):
        a = arts[m["article_id"]]
        p = index.get(m["place_id"])
        if p is None or a["guide"] != "1" or a["outlet"] not in outlets:
            continue
        named[a["outlet"]].add(p)
        named_dates[(a["outlet"], p)].append(a["date"])
    cell = [(pl.town, pl.kind) for pl in pls]
    pairs = []
    scope: dict[str, set[int]] = {}
    for g, o in enumerate(outlets):
        cells = {cell[p] for p in named[o]}
        scope[o] = {p for p in range(len(pls)) if cell[p] in cells}
        report[f"scope of {o}: cells"] += len(cells)
        pairs += [(p, g, int(p in named[o])) for p in sorted(scope[o])]
    g = len(outlets)
    outlets = outlets + ["Michelin"]
    pairs += [(i, g, int(pl.michelin != "")) for i, pl in enumerate(pls)]

    def col(seq, j, dtype):
        return np.array([r[j] for r in seq], dtype=dtype)

    data = Inputs(
        n_places=len(pls),
        kind=np.array([KINDS.index(pl.kind) for pl in pls]),
        outlets=outlets,
        pair_place=col(pairs, 0, int),
        pair_outlet=col(pairs, 1, int),
        pair_named=col(pairs, 2, int),
        item_place=col(rows, 0, int),
        item_type=col(rows, 1, int),
        item_log=col(rows, 2, float),
        types=list(TYPES),
    )
    meta = {
        "places": pls,
        "rows": rows,
        "report": report,
        "cpi_month": latest,
        "named": named,
        "named_dates": named_dates,
        "scope": scope,
        "articles": arts,
        "guides_by_outlet": guides_by_outlet,
    }
    return data, meta


if __name__ == "__main__":
    data, meta = assemble()
    for key, value in sorted(meta["report"].items()):
        print(f"{value:6d}  {key}")
    print(
        "outlets",
        data.outlets,
        "pairs",
        len(data.pair_named),
        "named",
        int(data.pair_named.sum()),
    )
    print(
        "places",
        data.n_places,
        "CPI month",
        meta["cpi_month"],
        "price rows",
        len(data.item_log),
    )
    rows = np.bincount(data.item_place, minlength=data.n_places)
    print(
        "places with at least 3 price rows:",
        int((rows >= 3).sum()),
        "of which meal places:",
        sum(
            1 for i, pl in enumerate(meta["places"]) if rows[i] >= 3 and pl.form == "m"
        ),
    )
    print(
        "dish types:",
        dict(
            zip(
                data.types,
                np.bincount(data.item_type, minlength=len(data.types)).tolist(),
            )
        ),
    )
