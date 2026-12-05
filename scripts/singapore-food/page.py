"""Write the data files of the Singapore food post from the fit, and the tables that the post quotes.

    python3 scripts/singapore-food/page.py [--derived DIR] [--out DIR]

Reads research/singapore-food/derived (places.tsv, dishes.tsv, summary.json) and raw (articles.tsv, places.tsv).
Writes posts/singapore-food/data/: ranked.json, rest.json, ratings.json and dishes/<town>.json, and derived/tables.md.
The order of the fields of a place is the order that src/kit/entry/sgfood.ts reads.
"""

from __future__ import annotations

from collections import Counter, defaultdict
import csv
from dataclasses import dataclass
import json
from pathlib import Path
import re
import statistics
import sys
from typing import Any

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


@dataclass(frozen=True)
class _DirectorySpec:
    summary: dict[str, Any]
    outlets: list[str]
    towns: list[str]
    cuisines: list[str]


@dataclass(frozen=True)
class _PriceEvidence:
    quoted: dict[str, list[dict[str, str]]]
    examples: dict[str, list[Any]]
    unrepresentative: dict[str, list[str]]
    ambiguous: set[tuple[str, str, str]]
    withheld_ids: set[str]


@dataclass(frozen=True)
class _TownDishData:
    by_town: dict[str, dict[str, list[dict[str, str]]]]
    quoted: dict[str, list[dict[str, str]]]
    arts: dict[str, str]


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

    def branch(p: dict[str, str]) -> tuple[str, str, str]:
        return p["name"], p["postal"], p["unit"]

    counts = Counter(branch(p) for p in study)
    reviewed: dict[tuple[str, str, str], dict[str, str]] = {}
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


def _write_json(path: Path, payload: Any) -> None:
    path.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")))


def _outlet_mask(place: dict[str, str], outlets: list[str]) -> int:
    named = set(place["named_by"].split(";")) if place["named_by"] else set()
    return sum(1 << i for i, o in enumerate(outlets) if o in named)


def _partition_directory(
    directory: list[dict[str, str]],
    spec: _DirectorySpec,
) -> tuple[list[list[Any]], list[list[Any]]]:
    ti = {t: i for i, t in enumerate(spec.towns)}
    ci = {c: i for i, c in enumerate(spec.cuisines)}
    lead_v = set(spec.summary["leaders_value"])
    lead_b = set(spec.summary["leaders_backing"])
    top_col = f"p_top{spec.summary.get('top', 20)}_value"
    ranked: list[list[Any]] = []
    rest: list[list[Any]] = []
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
                    num(p[top_col], 3),
                    int(p["id"] in lead_v),
                    int(p["id"] in lead_b),
                    _outlet_mask(p, spec.outlets),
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
                    _outlet_mask(p, spec.outlets),
                    p["michelin"],
                    int(p["price_rows"]),
                    num(p["own_median"], 2) if p["own_median"] else 0,
                ]
            )
    ranked.sort(key=lambda r: (r[18], r[1]))
    return ranked, rest


def _build_head(
    places: list[dict[str, str]],
    spec: _DirectorySpec,
) -> dict[str, Any]:
    return {
        "asof": spec.summary["asof"],
        "cpi": spec.summary["cpi"],
        "outlets": spec.outlets,
        "towns": spec.towns,
        "slugs": [slug(t) for t in spec.towns],
        "cuisines": spec.cuisines,
        "top": 20,
        "directoryAudit": directory_identity(places),
        "approximateTown": {
            p["id"]: True
            for p in read(RAW / "places.tsv")
            if p["closed"] == "0" and p["geo"] != "exact"
        },
        "postal": {p["id"]: p["postal"] for p in places},
    }


def _index_branches(
    places: list[dict[str, str]],
) -> dict[tuple[str, str, str], list[str]]:
    branch_ids: dict[tuple[str, str, str], list[str]] = defaultdict(list)
    for p in places:
        branch_ids[p["name"], p["postal"], p["unit"]].append(p["id"])
    return branch_ids


def _build_ratings(
    branch_ids: dict[tuple[str, str, str], list[str]],
    directory_audit: dict[str, dict[str, Any]],
) -> dict[str, dict[str, Any]]:
    ratings: dict[str, dict[str, Any]] = {}
    for r in read(RAW / "ratings.tsv"):
        ids = branch_ids[r["name"], r["postal"], r["unit"]]
        if len(ids) != 1:
            continue
        pid = ids[0]
        entry: dict[str, Any] = {
            "stars": float(r["stars"]),
            "reviews": int(r["reviews"]) if r["reviews"] else None,
            "url": r["url"],
            "checked": r["checked"],
            "sourceDate": r["source_date"],
            "postal": r["postal"],
        }
        if r.get("reviews_label"):
            entry["reviewsLabel"] = r["reviews_label"]
        corrected_postal = directory_audit.get(pid, {}).get("postal")
        if corrected_postal:
            entry["postal"] = corrected_postal
        ratings[pid] = entry
    return ratings


def _load_quoted_prices(
    branch_ids: dict[tuple[str, str, str], list[str]],
) -> tuple[dict[str, list[dict[str, str]]], dict[str, list[Any]]]:
    quoted: dict[str, list[dict[str, str]]] = defaultdict(list)
    for d in [
        *read(RAW / "quoted_prices.tsv"),
        *read(RAW / "reviewed_item_prices.tsv"),
    ]:
        ids = branch_ids[d["name"], d["postal"], d["unit"]]
        if len(ids) == 1:
            quoted[ids[0]].append(d)
    examples: dict[str, list[Any]] = {}
    for pid, observations in quoted.items():
        # An example is the alphabetically first item from the latest article for this branch.
        latest = max((d["published"], d["url"]) for d in observations)
        example = min(
            (d for d in observations if (d["published"], d["url"]) == latest),
            key=lambda d: d["dish"],
        )
        entry: list[Any] = [
            float(example["sgd"]),
            example["mark"],
            example["dish"],
            example["published"],
        ]
        if example.get("from") == "1":
            entry.append("from-item")
        examples[pid] = entry
    return quoted, examples


def _apply_main_price_overrides(
    branch_ids: dict[tuple[str, str, str], list[str]],
    quoted: dict[str, list[dict[str, str]]],
    examples: dict[str, list[Any]],
) -> dict[str, dict[str, str]]:
    main_prices: dict[str, dict[str, str]] = {}
    overrides = RAW / "main_price_overrides.tsv"
    if not overrides.exists():
        return main_prices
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
    return main_prices


def _load_unrepresentative(
    branch_ids: dict[tuple[str, str, str], list[str]],
    main_prices: dict[str, dict[str, str]],
    examples: dict[str, list[Any]],
) -> dict[str, list[str]]:
    unrepresentative: dict[str, list[str]] = {}
    for d in read(RAW / "unrepresentative_prices.tsv"):
        ids = branch_ids[d["name"], d["postal"], d["unit"]]
        if len(ids) == 1 and ids[0] not in main_prices:
            pid = ids[0]
            examples.pop(pid, None)
            unrepresentative[pid] = [d["reason"], d["url"]]
    return unrepresentative


def _collect_town_dishes(
    derived: Path,
    places: list[dict[str, str]],
    arts: dict[str, str],
    evidence: _PriceEvidence,
) -> dict[str, dict[str, list[dict[str, str]]]]:
    town_of = {p["id"]: p["town"] for p in places}
    place_by_id = {p["id"]: p for p in places}
    by_town: dict[str, dict[str, list[dict[str, str]]]] = defaultdict(
        lambda: defaultdict(list)
    )
    fit_items = {
        (r["name"], r["postal"], r["unit"], r["dish"], r["published"], r["url"])
        for r in read(RAW / "reviewed_fit_items.tsv")
    }
    for d in read(derived / "dishes.tsv"):
        pid = d["place_id"]
        if (pid, d["article_id"], d["dish"].casefold()) in evidence.ambiguous:
            continue
        by_town[town_of[pid]][pid].append(d)
        if (
            pid not in evidence.withheld_ids
            or pid in evidence.examples
            or pid in evidence.unrepresentative
        ):
            continue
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
            evidence.examples[pid] = [
                float(d["sgd_latest"]),
                "",
                d["dish"],
                d["date"],
                "fit-item",
                url,
            ]
    return by_town


def _intern_url(urls: list[str], at: dict[str, int], url: str) -> int:
    if url not in at:
        at[url] = len(urls)
        urls.append(url)
    return at[url]


def _build_town_dishes_payload(
    per: dict[str, list[dict[str, str]]],
    quoted: dict[str, list[dict[str, str]]],
    arts: dict[str, str],
) -> dict[str, Any]:
    urls: list[str] = []
    at: dict[str, int] = {}
    body: dict[str, list[list[Any]]] = {}
    quotations: dict[str, list[list[Any]]] = {}
    for pid, rows in per.items():
        body[pid] = [
            [
                d["dish"],
                float(d["sgd_latest"]),
                d["date"][:7],
                _intern_url(urls, at, arts.get(d["article_id"], "")),
            ]
            for d in sorted(rows, key=lambda d: (-float(d["sgd_latest"]), d["dish"]))
        ]
        if not quoted[pid]:
            continue
        quotations[pid] = [
            [
                d["dish"],
                float(d["sgd"]),
                d["published"],
                _intern_url(urls, at, d["url"]),
                d["mark"],
                d.get("from") == "1",
            ]
            for d in sorted(
                quoted[pid], key=lambda d: (d["published"], d["dish"]), reverse=True
            )
        ]
    return {"a": urls, "p": body, "q": quotations}


def _write_town_dishes(
    out: Path,
    towns: list[str],
    dishes: _TownDishData,
) -> None:
    dishes_dir = out / "dishes"
    dishes_dir.mkdir(exist_ok=True)
    for old in dishes_dir.glob("*.json"):
        old.unlink()
    for town in towns:
        payload = _build_town_dishes_payload(
            dishes.by_town[town], dishes.quoted, dishes.arts
        )
        _write_json(dishes_dir / f"{slug(town)}.json", payload)


def _value_row(p: dict[str, str]) -> str:
    tag = f" ({MICHELIN[p['michelin']]})" if p["michelin"] else ""
    return (
        f"| {span(int(p['rank_value_p10']), int(p['rank_value_p90']))} "
        f"| {p['name']}{tag} | {p['cuisine'] or '–'} · {KIND[p['kind']]} "
        f"| {p['town']} | {round(float(p['pct_p50']))} | S${float(p['own_median']):.2f} |"
    )


def _backing_row(p: dict[str, str], outlet_count: int) -> str:
    tag = f" ({MICHELIN[p['michelin']]})" if p["michelin"] else ""
    named_count = len(p["named_by"].split(";")) if p["named_by"] else 0
    return (
        f"| {span(int(p['rank_backing_p10']), int(p['rank_backing_p90']))} "
        f"| {p['name']}{tag} | {p['cuisine'] or '–'} · {KIND[p['kind']]} "
        f"| {p['town']} | {named_count} of {outlet_count} | S${float(p['own_median']):.2f} |"
    )


def _town_kind_median(ranked_in_town: list[dict[str, str]], kind: str) -> str:
    xs = [float(p["own_median"]) for p in ranked_in_town if p["kind"] == kind]
    return f"S${statistics.median(xs):.2f} ({len(xs)})" if len(xs) >= 3 else "–"


def _value_tables(ranked: list[dict[str, str]], lead_v: set[str]) -> list[str]:
    top = sorted(
        ranked, key=lambda p: (-(p["id"] in lead_v), int(p["rank_value_p50"]))
    )[:30]
    top_at_least_3 = sorted(
        (p for p in ranked if float(p["own_median"]) >= 3),
        key=lambda p: int(p["rank_value_p50"]),
    )[:15]
    return [
        "## Value: the leading group and the next places",
        "",
        "| Value rank (80%) | Place | Cuisine and kind | Town | Backing percentile | Typical dish |",
        "| --- | --- | --- | --- | --- | --- |",
        *(_value_row(p) for p in top),
        "",
        "## Value among places whose typical dish is S$3 or more (not pre-registered)",
        "",
        "| Value rank (80%) | Place | Cuisine and kind | Town | Backing percentile | Typical dish |",
        "| --- | --- | --- | --- | --- | --- |",
        *(_value_row(p) for p in top_at_least_3),
    ]


def _backing_table(ranked: list[dict[str, str]], outlet_count: int) -> list[str]:
    most_backed = sorted(ranked, key=lambda p: (-float(p["theta_p50"]), p["name"]))[:30]
    return [
        "",
        "## Backing alone: the 30 most backed ranked places",
        "",
        "| Backing rank (80%) | Place | Cuisine and kind | Town | Named by | Typical dish |",
        "| --- | --- | --- | --- | --- | --- |",
        *(_backing_row(p, outlet_count) for p in most_backed),
    ]


def _towns_table(
    places: list[dict[str, str]], ranked: list[dict[str, str]], towns: list[str]
) -> list[str]:
    lines = [
        "",
        "## Towns",
        "",
        "| Town | Places | Ranked | Hawker typical dish, median | Restaurant typical dish, median | Most backed (backing rank in the town, 80%) |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for t in towns:
        allp = [p for p in places if p["town"] == t]
        rk = [p for p in ranked if p["town"] == t]
        best = sorted(rk, key=lambda p: (-float(p["theta_p50"]), p["name"]))[:3]
        names = "; ".join(
            f"{p['name']} ({span(int(p['town_rank_backing_p10']), int(p['town_rank_backing_p90']))})"
            for p in best
        )
        lines.append(
            f"| {t} | {len(allp)} | {len(rk)} | {_town_kind_median(rk, 'h')} | {_town_kind_median(rk, 'r')} | {names or '–'} |"
        )
    return lines


def _kinds_table(
    places: list[dict[str, str]], ranked: list[dict[str, str]]
) -> list[str]:
    lines = [
        "",
        "## Kinds",
        "",
        "| Kind | Places | Ranked | Typical dish, median | Middle half |",
        "| --- | --- | --- | --- | --- |",
    ]
    for k, label in KIND.items():
        xs = sorted(float(p["own_median"]) for p in ranked if p["kind"] == k)
        n = sum(1 for p in places if p["kind"] == k)
        if len(xs) >= 4:
            q = statistics.quantiles(xs, n=4)
            lines.append(
                f"| {label} | {n} | {len(xs)} | S${statistics.median(xs):.2f} | S${q[0]:.2f} to S${q[2]:.2f} |"
            )
        else:
            lines.append(f"| {label} | {n} | {len(xs)} | – | – |")
    return lines


def _cuisines_table(
    places: list[dict[str, str]], ranked: list[dict[str, str]]
) -> list[str]:
    lines = [
        "",
        "## Cuisines",
        "",
        "| Cuisine | Ranked places | Typical dish, median | Leading on value |",
        "| --- | --- | --- | --- |",
    ]
    for c in sorted({p["cuisine"] for p in places}):
        rk = [p for p in ranked if p["cuisine"] == c]
        if len(rk) < 5:
            continue
        best = min(rk, key=lambda p: int(p["rank_value_p50"]))
        lines.append(
            f"| {c or 'Not known'} | {len(rk)} | S${statistics.median(float(p['own_median']) for p in rk):.2f} | {best['name']}, {best['town']} |"
        )
    return lines


def _counts_section(
    places: list[dict[str, str]],
    ranked: list[dict[str, str]],
    spec: _DirectorySpec,
) -> list[str]:
    lead_v = set(spec.summary["leaders_value"])
    lead_b = set(spec.summary["leaders_backing"])
    return [
        "",
        "## Counts",
        "",
        f"- places in the model: {len(places)}",
        f"- ranked: {len(ranked)}",
        f"- by kind, ranked: {dict(Counter(KIND[p['kind']] for p in ranked))}",
        f"- named by at least one outlet: {sum(1 for p in places if p['named_by'])}",
        f"- by number of outlets naming: {sorted(Counter(len(p['named_by'].split(';')) if p['named_by'] else 0 for p in places).items())}",
        f"- on the Michelin list: {sum(1 for p in places if p['michelin'])}, of which ranked: {sum(1 for p in ranked if p['michelin'])}",
        f"- leading group on value: {len(lead_v)}; on backing: {len(lead_b)}",
        f"- towns: {len(spec.towns)}",
    ]


def _build_tables_markdown(
    places: list[dict[str, str]],
    spec: _DirectorySpec,
) -> str:
    ranked = [p for p in places if p["ranked"] == "1"]
    lead_v = set(spec.summary["leaders_value"])
    lines = [
        f"# Tables for the post, fit of {spec.summary['asof']}",
        "",
        *_value_tables(ranked, lead_v),
        *_backing_table(ranked, len(spec.outlets)),
        *_towns_table(places, ranked, spec.towns),
        *_kinds_table(places, ranked),
        *_cuisines_table(places, ranked),
        *_counts_section(places, ranked, spec),
    ]
    return "\n".join(lines) + "\n"


def main() -> None:
    derived = arg("--derived", ROOT / "research/singapore-food/derived")
    out = arg("--out", ROOT / "posts/singapore-food/data")
    summary = json.loads((derived / "summary.json").read_text())
    places = read(derived / "places.tsv")
    outlets = summary["outlets"][:-1]
    towns = sorted({p["town"] for p in places})
    directory = directory_places(places, read(RAW / "directory_labels.tsv"))
    cuisines = sorted({p["cuisine"] for p in directory})
    spec = _DirectorySpec(
        summary=summary, outlets=outlets, towns=towns, cuisines=cuisines
    )

    ranked, rest = _partition_directory(directory, spec)
    head = _build_head(places, spec)
    out.mkdir(parents=True, exist_ok=True)
    _write_json(out / "ranked.json", {**head, "places": ranked})
    _write_json(out / "rest.json", rest)

    # Match saved snapshots by branch, since the sequential place IDs can change on a new fit.
    branch_ids = _index_branches(places)
    _write_json(
        out / "ratings.json", _build_ratings(branch_ids, head["directoryAudit"])
    )

    # Use branch keys for nominal quotations. Sources retain their publication date and tax notation.
    quoted, examples = _load_quoted_prices(branch_ids)
    main_prices = _apply_main_price_overrides(branch_ids, quoted, examples)
    ambiguous = {
        (d["place_id"], d["article_id"], d["dish"].casefold())
        for d in read(RAW / "ambiguous_prices.tsv")
    }
    withheld = sorted({pid for pid, _, _ in ambiguous})
    unrepresentative = _load_unrepresentative(branch_ids, main_prices, examples)
    evidence = _PriceEvidence(
        quoted=quoted,
        examples=examples,
        unrepresentative=unrepresentative,
        ambiguous=ambiguous,
        withheld_ids=set(withheld),
    )

    # Dishes by town, with the address of the article that gives each price.
    arts = {a["article_id"]: a["url"] for a in read(RAW / "articles.tsv")}
    by_town = _collect_town_dishes(derived, places, arts, evidence)
    _write_json(
        out / "price-examples.json",
        {
            "examples": examples,
            "withheld": withheld,
            "unrepresentative": unrepresentative,
        },
    )
    town_of = {p["id"]: p["town"] for p in places}
    for pid in quoted:
        by_town[town_of[pid]].setdefault(pid, [])
    _write_town_dishes(out, towns, _TownDishData(by_town, quoted, arts))

    (derived / "tables.md").write_text(_build_tables_markdown(places, spec))
    sizes = {f.name: f.stat().st_size for f in out.glob("*.json")}
    print(
        f"{len(ranked)} ranked, {len(rest)} other places, {len(by_town)} town dish files; sizes {sizes}; dishes total {sum(f.stat().st_size for f in (out / 'dishes').glob('*.json'))}"
    )


if __name__ == "__main__":
    main()
