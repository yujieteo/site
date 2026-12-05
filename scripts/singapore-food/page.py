"""Write the data files of the Singapore food post from the fit, and the tables that the post quotes.

    python3 scripts/singapore-food/page.py [--derived DIR] [--out DIR]

Reads research/singapore-food/derived (places.tsv, dishes.tsv, summary.json) and raw (articles.tsv, places.tsv).
Writes posts/singapore-food/data/: ranked.json, rest.json, ratings.json and dishes/<town>.json, and derived/tables.md.
The order of the fields of a place is the order that src/kit/entry/sgfood.ts reads.
"""

from __future__ import annotations

import csv
import json
import re
import statistics
import sys
from collections import Counter, defaultdict
from pathlib import Path

from directory_identity import directory_identity

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / "research/singapore-food/raw"
KIND = {"h": "Hawker", "r": "Restaurant", "c": "Cafe", "f": "Fast food"}
MICHELIN = {
    "bib": "Bib Gourmand",
    "star1": "1 star",
    "star2": "2 stars",
    "star3": "3 stars",
}


def arg(name: str, default: Path) -> Path:
    return Path(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


def read(path: Path) -> list[dict[str, str]]:
    with path.open(newline="") as f:
        return list(
            csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE, escapechar="\\")
        )


def slug(town: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", town.lower()).strip("-")


def num(x: str, digits: int = 1) -> float:
    return round(float(x), digits)


def span(lo: int, hi: int) -> str:
    return f"{lo}" if lo == hi else f"{lo}–{hi}"


def directory_places(
    study: list[dict[str, str]], labels: list[dict[str, str]]
) -> list[dict[str, str]]:
    """Overlay reviewed branch labels for browsing while preserving the fit and its tables."""

    def branch(p):
        return p["name"], p["postal"], p["unit"]

    counts = Counter(branch(p) for p in study)
    reviewed = {}
    for label in labels:
        key = branch(label)
        if key in reviewed:
            raise ValueError(f"Duplicate reviewed branch {key}")
        reviewed[key] = {
            field: label[field] for field in ("cuisine", "kind") if label[field]
        }
    return [
        {**p, **(reviewed.get(branch(p), {}) if counts[branch(p)] == 1 else {})}
        for p in study
    ]


def main() -> None:
    derived = arg("--derived", ROOT / "research/singapore-food/derived")
    out = arg("--out", ROOT / "posts/singapore-food/data")
    summary = json.loads((derived / "summary.json").read_text())
    places = read(derived / "places.tsv")
    outlets = summary["outlets"][:-1]
    towns = sorted({p["town"] for p in places})
    directory = directory_places(places, read(RAW / "directory_labels.tsv"))
    cuisines = sorted({p["cuisine"] for p in directory})
    ti, ci = {t: i for i, t in enumerate(towns)}, {c: i for i, c in enumerate(cuisines)}
    lead_v, lead_b = set(summary["leaders_value"]), set(summary["leaders_backing"])

    def mask(p) -> int:
        named = set(p["named_by"].split(";")) if p["named_by"] else set()
        return sum(1 << i for i, o in enumerate(outlets) if o in named)

    ranked, rest = [], []
    for p in directory:
        if p["ranked"] == "1":
            ranked.append(
                [
                    p["id"],
                    p["name"],
                    p["kind"],
                    ci[p["cuisine"]],
                    ti[p["town"]],
                    p["unit"],
                    num(p["pct_p10"]),
                    num(p["pct_p50"]),
                    num(p["pct_p90"]),
                    num(p["own_low"], 2),
                    num(p["own_median"], 2),
                    num(p["own_high"], 2),
                    int(p["price_rows"]),
                    num(p["std_price_p50"], 2),
                    num(p["value_p50"]),
                    int(p["rank_backing_p10"]),
                    int(p["rank_backing_p90"]),
                    int(p["rank_value_p10"]),
                    int(p["rank_value_p50"]),
                    int(p["rank_value_p90"]),
                    int(p["town_rank_value_p10"]),
                    int(p["town_rank_value_p90"]),
                    int(p["town_rank_backing_p10"]),
                    int(p["town_rank_backing_p90"]),
                    num(p[f"p_top{summary.get('top', 20)}_value"], 3),
                    int(p["id"] in lead_v),
                    int(p["id"] in lead_b),
                    mask(p),
                    p["michelin"],
                ]
            )
        else:
            rest.append(
                [
                    p["id"],
                    p["name"],
                    p["kind"],
                    ci[p["cuisine"]],
                    ti[p["town"]],
                    p["unit"],
                    num(p["pct_p50"]),
                    mask(p),
                    p["michelin"],
                    int(p["price_rows"]),
                    num(p["own_median"], 2) if p["own_median"] else 0,
                ]
            )
    ranked.sort(key=lambda r: (r[18], r[1]))
    out.mkdir(parents=True, exist_ok=True)
    head = {
        "asof": summary["asof"],
        "cpi": summary["cpi"],
        "outlets": outlets,
        "towns": towns,
        "slugs": [slug(t) for t in towns],
        "cuisines": cuisines,
        "top": 20,
    }
    head["directoryAudit"] = directory_identity(places)
    head["approximateTown"] = {
        p["id"]: True
        for p in read(RAW / "places.tsv")
        if p["closed"] == "0" and p["geo"] != "exact"
    }
    head["postal"] = {p["id"]: p["postal"] for p in places}
    (out / "ranked.json").write_text(
        json.dumps(
            {**head, "places": ranked}, ensure_ascii=False, separators=(",", ":")
        )
    )
    (out / "rest.json").write_text(
        json.dumps(rest, ensure_ascii=False, separators=(",", ":"))
    )

    # Match saved snapshots by branch, since the sequential place IDs can change on a new fit.
    branch_ids = defaultdict(list)
    for p in places:
        branch_ids[p["name"], p["postal"], p["unit"]].append(p["id"])
    ratings = {}
    for r in read(RAW / "ratings.tsv"):
        ids = branch_ids[r["name"], r["postal"], r["unit"]]
        if len(ids) == 1:
            ratings[ids[0]] = {
                "stars": float(r["stars"]),
                "reviews": int(r["reviews"]) if r["reviews"] else None,
                "url": r["url"],
                "checked": r["checked"],
                "sourceDate": r["source_date"],
                "postal": r["postal"],
            }
            if r.get("reviews_label"):
                ratings[ids[0]]["reviewsLabel"] = r["reviews_label"]
            corrected_postal = head["directoryAudit"].get(ids[0], {}).get("postal")
            if corrected_postal:
                ratings[ids[0]]["postal"] = corrected_postal
    (out / "ratings.json").write_text(
        json.dumps(ratings, ensure_ascii=False, separators=(",", ":"))
    )

    # Use branch keys for nominal quotations. Sources retain their publication date and tax notation.
    quoted = defaultdict(list)
    for d in [
        *read(RAW / "quoted_prices.tsv"),
        *read(RAW / "reviewed_item_prices.tsv"),
    ]:
        ids = branch_ids[d["name"], d["postal"], d["unit"]]
        if len(ids) == 1:
            quoted[ids[0]].append(d)
    examples = {}
    for pid, observations in quoted.items():
        # An example is the alphabetically first item from the latest article for this branch.
        latest = max((d["published"], d["url"]) for d in observations)
        example = min(
            (d for d in observations if (d["published"], d["url"]) == latest),
            key=lambda d: d["dish"],
        )
        examples[pid] = [
            float(example["sgd"]),
            example["mark"],
            example["dish"],
            example["published"],
        ]
        if example.get("from") == "1":
            examples[pid].append("from-item")
    main_prices = {}
    overrides = RAW / "main_price_overrides.tsv"
    if overrides.exists():
        for d in read(overrides):
            ids = branch_ids[d["name"], d["postal"], d["unit"]]
            if len(ids) != 1:
                continue
            pid = ids[0]
            if pid not in main_prices or d["published"] > main_prices[pid]["published"]:
                main_prices[pid] = d
        for pid, d in main_prices.items():
            examples[pid] = [
                float(d["sgd"]),
                d["mark"],
                d["dish"],
                d["published"],
                "from" if d["from"] == "1" else "main",
            ]
            quoted[pid].append(d)
    ambiguous = {
        (d["place_id"], d["article_id"], d["dish"].casefold())
        for d in read(RAW / "ambiguous_prices.tsv")
    }
    withheld = sorted({pid for pid, _, _ in ambiguous})
    unrepresentative = {}
    for d in read(RAW / "unrepresentative_prices.tsv"):
        ids = branch_ids[d["name"], d["postal"], d["unit"]]
        if len(ids) == 1 and ids[0] not in main_prices:
            pid = ids[0]
            examples.pop(pid, None)
            unrepresentative[pid] = [d["reason"], d["url"]]

    # Dishes by town, with the address of the article that gives each price.
    arts = {a["article_id"]: a["url"] for a in read(RAW / "articles.tsv")}
    town_of = {p["id"]: p["town"] for p in places}
    by_town: dict[str, dict[str, list]] = defaultdict(lambda: defaultdict(list))
    fit_items = {
        (r["name"], r["postal"], r["unit"], r["dish"], r["published"], r["url"])
        for r in read(RAW / "reviewed_fit_items.tsv")
    }
    place_by_id = {p["id"]: p for p in places}
    withheld_ids = set(withheld)
    for d in read(derived / "dishes.tsv"):
        if (d["place_id"], d["article_id"], d["dish"].casefold()) in ambiguous:
            continue
        by_town[town_of[d["place_id"]]][d["place_id"]].append(d)
        pid = d["place_id"]
        if pid in withheld_ids and pid not in examples and pid not in unrepresentative:
            p = place_by_id[pid]
            url = arts.get(d["article_id"], "")
            if (
                p["name"],
                p["postal"],
                p["unit"],
                d["dish"],
                d["date"],
                url,
            ) in fit_items:
                examples[pid] = [
                    float(d["sgd_latest"]),
                    "",
                    d["dish"],
                    d["date"],
                    "fit-item",
                    url,
                ]
    (out / "price-examples.json").write_text(
        json.dumps(
            {
                "examples": examples,
                "withheld": withheld,
                "unrepresentative": unrepresentative,
            },
            ensure_ascii=False,
            separators=(",", ":"),
        )
    )
    for pid in quoted:
        by_town[town_of[pid]].setdefault(pid, [])
    (out / "dishes").mkdir(exist_ok=True)
    for old in (out / "dishes").glob("*.json"):
        old.unlink()
    for town in towns:
        per = by_town[town]
        urls: list[str] = []
        at: dict[str, int] = {}
        body = {}
        quotations = {}
        for pid, rows in per.items():
            items = []
            for d in sorted(rows, key=lambda d: (-float(d["sgd_latest"]), d["dish"])):
                url = arts.get(d["article_id"], "")
                if url not in at:
                    at[url] = len(urls)
                    urls.append(url)
                items.append(
                    [d["dish"], float(d["sgd_latest"]), d["date"][:7], at[url]]
                )
            body[pid] = items
            if quoted[pid]:
                observed = []
                for d in sorted(
                    quoted[pid], key=lambda d: (d["published"], d["dish"]), reverse=True
                ):
                    url = d["url"]
                    if url not in at:
                        at[url] = len(urls)
                        urls.append(url)
                    observed.append(
                        [
                            d["dish"],
                            float(d["sgd"]),
                            d["published"],
                            at[url],
                            d["mark"],
                            d.get("from") == "1",
                        ]
                    )
                quotations[pid] = observed
        (out / "dishes" / f"{slug(town)}.json").write_text(
            json.dumps(
                {"a": urls, "p": body, "q": quotations},
                ensure_ascii=False,
                separators=(",", ":"),
            )
        )

    # Tables for the post.
    R = [p for p in places if p["ranked"] == "1"]
    lines = [f"# Tables for the post, fit of {summary['asof']}", ""]

    def row_of(p) -> str:
        tag = f" ({MICHELIN[p['michelin']]})" if p["michelin"] else ""
        return f"| {span(int(p['rank_value_p10']), int(p['rank_value_p90']))} | {p['name']}{tag} | {p['cuisine'] or '–'} · {KIND[p['kind']]} | {p['town']} | {round(float(p['pct_p50']))} | S${float(p['own_median']):.2f} |"

    lines += [
        "## Value: the leading group and the next places",
        "",
        "| Value rank (80%) | Place | Cuisine and kind | Town | Backing percentile | Typical dish |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    top = sorted(R, key=lambda p: (-(p["id"] in lead_v), int(p["rank_value_p50"])))[:30]
    lines += [row_of(p) for p in top]
    lines += [
        "",
        "## Value among places whose typical dish is S$3 or more (not pre-registered)",
        "",
        "| Value rank (80%) | Place | Cuisine and kind | Town | Backing percentile | Typical dish |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    lines += [
        row_of(p)
        for p in sorted(
            (p for p in R if float(p["own_median"]) >= 3),
            key=lambda p: int(p["rank_value_p50"]),
        )[:15]
    ]
    lines += [
        "",
        "## Backing alone: the 30 most backed ranked places",
        "",
        "| Backing rank (80%) | Place | Cuisine and kind | Town | Named by | Typical dish |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for p in sorted(R, key=lambda p: (-float(p["theta_p50"]), p["name"]))[:30]:
        tag = f" ({MICHELIN[p['michelin']]})" if p["michelin"] else ""
        lines.append(
            f"| {span(int(p['rank_backing_p10']), int(p['rank_backing_p90']))} | {p['name']}{tag} | {p['cuisine'] or '–'} · {KIND[p['kind']]} | {p['town']} | {len(p['named_by'].split(';')) if p['named_by'] else 0} of {len(outlets)} | S${float(p['own_median']):.2f} |"
        )
    lines += [
        "",
        "## Towns",
        "",
        "| Town | Places | Ranked | Hawker typical dish, median | Restaurant typical dish, median | Most backed (backing rank in the town, 80%) |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for t in towns:
        allp = [p for p in places if p["town"] == t]
        rk = [p for p in R if p["town"] == t]
        med = lambda k: (
            lambda xs: (
                f"S${statistics.median(xs):.2f} ({len(xs)})" if len(xs) >= 3 else "–"
            )
        )([float(p["own_median"]) for p in rk if p["kind"] == k])  # noqa: E731
        best = sorted(rk, key=lambda p: (-float(p["theta_p50"]), p["name"]))[:3]
        names = "; ".join(
            f"{p['name']} ({span(int(p['town_rank_backing_p10']), int(p['town_rank_backing_p90']))})"
            for p in best
        )
        lines.append(
            f"| {t} | {len(allp)} | {len(rk)} | {med('h')} | {med('r')} | {names or '–'} |"
        )
    lines += [
        "",
        "## Kinds",
        "",
        "| Kind | Places | Ranked | Typical dish, median | Middle half |",
        "| --- | --- | --- | --- | --- |",
    ]
    for k, label in KIND.items():
        xs = sorted(float(p["own_median"]) for p in R if p["kind"] == k)
        n = sum(1 for p in places if p["kind"] == k)
        if len(xs) >= 4:
            q = statistics.quantiles(xs, n=4)
            lines.append(
                f"| {label} | {n} | {len(xs)} | S${statistics.median(xs):.2f} | S${q[0]:.2f} to S${q[2]:.2f} |"
            )
        else:
            lines.append(f"| {label} | {n} | {len(xs)} | – | – |")
    lines += [
        "",
        "## Cuisines",
        "",
        "| Cuisine | Ranked places | Typical dish, median | Leading on value |",
        "| --- | --- | --- | --- |",
    ]
    for c in sorted({p["cuisine"] for p in places}):
        rk = [p for p in R if p["cuisine"] == c]
        if len(rk) < 5:
            continue
        best = min(rk, key=lambda p: int(p["rank_value_p50"]))
        lines.append(
            f"| {c or 'Not known'} | {len(rk)} | S${statistics.median(float(p['own_median']) for p in rk):.2f} | {best['name']}, {best['town']} |"
        )
    lines += [
        "",
        "## Counts",
        "",
        f"- places in the model: {len(places)}",
        f"- ranked: {len(R)}",
        f"- by kind, ranked: {dict(Counter(KIND[p['kind']] for p in R))}",
        f"- named by at least one outlet: {sum(1 for p in places if p['named_by'])}",
        f"- by number of outlets naming: {sorted(Counter(len(p['named_by'].split(';')) if p['named_by'] else 0 for p in places).items())}",
        f"- on the Michelin list: {sum(1 for p in places if p['michelin'])}, of which ranked: {sum(1 for p in R if p['michelin'])}",
        f"- leading group on value: {len(lead_v)}; on backing: {len(lead_b)}",
        f"- towns: {len(towns)}",
    ]
    (derived / "tables.md").write_text("\n".join(lines) + "\n")
    sizes = {f.name: f.stat().st_size for f in out.glob("*.json")}
    print(
        f"{len(ranked)} ranked, {len(rest)} other places, {len(by_town)} town dish files; sizes {sizes}; dishes total {sum(f.stat().st_size for f in (out / 'dishes').glob('*.json'))}"
    )


if __name__ == "__main__":
    main()
