"""Check each directory row against the saved extraction, article flags and 2026 award list.

Run after page.py. Pass --rows out.tsv to retain the per-row evidence/limitations.
"""

import argparse
import csv
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlparse

from page import read, ROOT, RAW

parser = argparse.ArgumentParser()
parser.add_argument("--rows", type=Path)
args = parser.parse_args()
data = ROOT / "posts/singapore-food/data"
ranked = json.loads((data / "ranked.json").read_text())
ratings = json.loads((data / "ratings.json").read_text())
derived = read(RAW.parent / "derived/places.tsv")
raw = {p["id"]: p for p in read(RAW / "places.tsv")}
articles = {r["article_id"]: r for r in read(RAW / "articles.tsv")}
mentions = defaultdict(list)
for m in read(RAW / "mentions.tsv"):
    mentions[m["place_id"]].append(articles[m["article_id"]])
awards = {
    m["matched_id"]: m
    for m in read(RAW / "directory_michelin_2026.tsv")
    if m["matched_id"]
}
snapshots = {(x["name"], x["postal"], x["unit"]): x for x in read(RAW / "ratings.tsv")}
packed = {
    p[0]: p for p in ranked["places"] + json.loads((data / "rest.json").read_text())
}
keys = Counter((p["name"], p["postal"], p["unit"]) for p in derived)
assert set(packed) == {i for i, p in raw.items() if p["closed"] == "0"}
assert len(packed) == len(derived) == len(keys) and max(keys.values()) == 1
stats = Counter()
results = []
for p in derived:
    k = p["id"]
    original = raw[k]
    fields = ("name", "town", "postal", "unit")
    assert all(original[f] == p[f] for f in fields)
    assert re.fullmatch(r"\d{6}", p["postal"]) and mentions[k]
    row = packed[k]
    assert (
        row[1] == p["name"]
        and ranked["towns"][row[4]] == p["town"]
        and row[5] == p["unit"]
    )
    is_ranked = p["ranked"] == "1"
    outlets = {a["outlet"] for a in mentions[k] if a["guide"] == "1"} & set(
        ranked["outlets"]
    )
    mask = sum(
        1 << i for i, outlet in enumerate(ranked["outlets"]) if outlet in outlets
    )
    assert mask == row[27 if is_ranked else 7]
    if is_ranked:
        for lo, mid, hi in [(6, 7, 8), (9, 10, 11), (17, 18, 19)]:
            assert row[lo] <= row[mid] <= row[hi]
        for ix, field in [
            (15, "rank_backing_p10"),
            (16, "rank_backing_p90"),
            (17, "rank_value_p10"),
            (18, "rank_value_p50"),
            (19, "rank_value_p90"),
            (20, "town_rank_value_p10"),
            (21, "town_rank_value_p90"),
            (22, "town_rank_backing_p10"),
            (23, "town_rank_backing_p90"),
        ]:
            assert row[ix] == int(p[field])
    correction = ranked["directoryAudit"].get(k, {})
    award = awards.get(k, {})
    assert correction.get("michelin", p["michelin"]) == award.get("award", "")
    r = ratings.get(k)
    raw_rating = snapshots.get((p["name"], p["postal"], p["unit"]))
    assert bool(r) == bool(raw_rating)
    if r:
        assert urlparse(r["url"]).scheme == "https" and 1 <= r["stars"] <= 5
        assert (
            r["stars"] == float(raw_rating["stars"]) and r["url"] == raw_rating["url"]
        )
        assert r["reviews"] == (
            int(raw_rating["reviews"]) if raw_rating["reviews"] else None
        )
        assert r["reviews"] is None or r["reviews"] > 0
        assert (
            r["sourceDate"] == raw_rating["source_date"]
            and r["checked"] == raw_rating["checked"]
        )
        assert not r["sourceDate"] or r["sourceDate"] <= r["checked"]
        assert r["postal"] == correction.get("postal", p["postal"])
    stats["ranked" if is_ranked else "unranked"] += 1
    stats["geocoding_" + original["geo"]] += 1
    stats["reviewed_directory_changes"] += bool(correction)
    stats["hidden"] += bool(correction.get("hide"))
    stats["recorded_rating"] += bool(r)
    stats["undated_rating_source"] += bool(r and not r["sourceDate"])
    stats["michelin_branch_matched"] += bool(award)
    stats["no_unit"] += not p["unit"]
    results.append(
        [
            k,
            correction.get("name", p["name"]),
            correction.get("postal", p["postal"]),
            correction.get("unit", p["unit"]),
            p["town"],
            original["geo"],
            mentions[k][0]["url"],
            ";".join(sorted(outlets)),
            award.get("source", ""),
            (r or {}).get("url", ""),
            original["last_seen"],
            correction.get("note", ""),
            correction.get("source", ""),
        ]
    )
if args.rows:
    with args.rows.open("w", newline="") as f:
        writer = csv.writer(f, delimiter="\t", lineterminator="\n")
        writer.writerow(
            [
                "id",
                "name",
                "postal",
                "unit",
                "town",
                "geocoding",
                "example_mention",
                "study_guides",
                "michelin_branch_source",
                "rating_source",
                "last_study_mention",
                "directory_correction",
                "correction_source",
            ]
        )
        writer.writerows(results)
print(json.dumps(dict(stats), indent=2))
