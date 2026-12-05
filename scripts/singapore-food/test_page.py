"""Characterization tests for scripts/singapore-food/page.py."""

import contextlib
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import directory_identity
import page


def _tsv(headers: list[str], rows: list[list[str]]) -> str:
    return "\n".join("\t".join(r) for r in [headers, *rows]) + "\n"


def _place_row(
    pid: str,
    name: str,
    *,
    kind: str = "h",
    cuisine: str = "Noodles",
    town: str = "Bedok",
    postal: str = "460001",
    unit: str = "#01-01",
    ranked: str = "1",
    own_median: str = "5.00",
    theta_p50: str = "1.0",
    rank_val: int = 1,
    rank_back: int = 1,
    named_by: str = "Eatbook",
    michelin: str = "",
) -> list[str]:
    return [
        pid,
        name,
        kind,
        cuisine,
        town,
        postal,
        unit,
        ranked,
        "70.0",
        "80.0",
        "90.0",
        "4.00",
        own_median,
        "6.00",
        "2",
        own_median,
        "12.3",
        str(rank_back),
        str(rank_back + 2),
        str(rank_val),
        str(rank_val),
        str(rank_val + 1),
        "1",
        "2",
        "1",
        "2",
        "0.5",
        named_by,
        michelin,
        theta_p50,
    ]


PLACE_HEADERS = [
    "id",
    "name",
    "kind",
    "cuisine",
    "town",
    "postal",
    "unit",
    "ranked",
    "pct_p10",
    "pct_p50",
    "pct_p90",
    "own_low",
    "own_median",
    "own_high",
    "price_rows",
    "std_price_p50",
    "value_p50",
    "rank_backing_p10",
    "rank_backing_p90",
    "rank_value_p10",
    "rank_value_p50",
    "rank_value_p90",
    "town_rank_value_p10",
    "town_rank_value_p90",
    "town_rank_backing_p10",
    "town_rank_backing_p90",
    "p_top20_value",
    "named_by",
    "michelin",
    "theta_p50",
]


class PageMainTests(unittest.TestCase):
    def test_main_writes_all_json_and_markdown_outputs(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            raw = root / "raw"
            derived = root / "derived"
            out = root / "out"
            raw.mkdir()
            derived.mkdir()
            (out / "dishes").mkdir(parents=True)
            # Stale dish file must be removed
            (out / "dishes" / "stale-town.json").write_text("{}")

            summary = {
                "asof": "2026-11-15",
                "cpi": "2026-09",
                "outlets": ["Eatbook", "Seth Lui", "Michelin"],
                "leaders_value": ["s01"],
                "leaders_backing": ["s01", "s02"],
                "top": 20,
            }
            (derived / "summary.json").write_text(json.dumps(summary))

            # 5 ranked Noodles places (triggers Cuisines >= 5 and Kinds >= 4 and Towns >= 3)
            # plus 1 unranked place
            places_rows = [
                _place_row(
                    "s01",
                    "Alpha Noodles",
                    town="Bedok",
                    postal="460001",
                    unit="#01-01",
                    own_median="2.50",
                    theta_p50="2.0",
                    rank_val=1,
                    rank_back=1,
                    named_by="Eatbook;Seth Lui",
                    michelin="bib",
                ),
                _place_row(
                    "s02",
                    "Beta Noodles",
                    town="Bedok",
                    postal="460002",
                    unit="#01-02",
                    own_median="4.50",
                    theta_p50="1.8",
                    rank_val=2,
                    rank_back=2,
                    named_by="Eatbook",
                ),
                _place_row(
                    "s03",
                    "Gamma Noodles",
                    town="Bedok",
                    postal="460003",
                    unit="#01-03",
                    own_median="5.50",
                    theta_p50="1.5",
                    rank_val=3,
                    rank_back=3,
                    named_by="Seth Lui",
                ),
                _place_row(
                    "s04",
                    "Delta Noodles",
                    town="Tampines",
                    postal="520004",
                    unit="#01-04",
                    own_median="6.50",
                    theta_p50="1.2",
                    rank_val=4,
                    rank_back=4,
                    named_by="Eatbook",
                ),
                _place_row(
                    "s05",
                    "Epsilon Cafe",
                    kind="c",
                    cuisine="Noodles",
                    town="Tampines",
                    postal="520005",
                    unit="#01-05",
                    own_median="12.00",
                    theta_p50="0.9",
                    rank_val=5,
                    rank_back=5,
                    named_by="",
                ),
                _place_row(
                    "s06",
                    "Zeta Unranked",
                    kind="r",
                    cuisine="Seafood",
                    town="Bedok",
                    postal="460006",
                    unit="#01-06",
                    ranked="0",
                    own_median="",
                    theta_p50="0.2",
                    rank_val=99,
                    rank_back=99,
                    named_by="",
                ),
            ]
            (derived / "places.tsv").write_text(_tsv(PLACE_HEADERS, places_rows))

            # Reviewed directory label overrides cuisine for s05 in JSON output only (not tables.md)
            (raw / "directory_labels.tsv").write_text(
                _tsv(
                    ["name", "postal", "unit", "cuisine", "kind"],
                    [["Epsilon Cafe", "520005", "#01-05", "Coffee", ""]],
                )
            )
            (raw / "directory_identity.json").write_text(
                json.dumps(
                    [
                        {
                            "branch": ["Alpha Noodles", "460001", "#01-01"],
                            "postal": "460999",
                            "note": "corrected",
                        }
                    ]
                )
            )
            (raw / "places.tsv").write_text(
                _tsv(
                    ["id", "closed", "geo"],
                    [
                        ["s01", "0", "exact"],
                        ["s02", "0", "town"],
                        ["s03", "1", "town"],
                    ],
                )
            )
            (raw / "ratings.tsv").write_text(
                _tsv(
                    [
                        "name",
                        "postal",
                        "unit",
                        "stars",
                        "reviews",
                        "url",
                        "checked",
                        "source_date",
                        "reviews_label",
                    ],
                    [
                        [
                            "Alpha Noodles",
                            "460001",
                            "#01-01",
                            "4.6",
                            "120",
                            "https://maps.example/a",
                            "2026-11-01",
                            "2026-10-01",
                            "120+",
                        ],
                        [
                            "Beta Noodles",
                            "460002",
                            "#01-02",
                            "4.2",
                            "",
                            "https://maps.example/b",
                            "2026-11-01",
                            "2026-10-01",
                            "",
                        ],
                    ],
                )
            )
            (raw / "quoted_prices.tsv").write_text(
                _tsv(
                    [
                        "name",
                        "postal",
                        "unit",
                        "dish",
                        "sgd",
                        "mark",
                        "published",
                        "url",
                        "from",
                    ],
                    [
                        [
                            "Alpha Noodles",
                            "460001",
                            "#01-01",
                            "Wanton Mee",
                            "4.50",
                            "",
                            "2026-05-01",
                            "https://eatbook.sg/a2",
                            "1",
                        ],
                        [
                            "Alpha Noodles",
                            "460001",
                            "#01-01",
                            "Bak Chor Mee",
                            "5.00",
                            "",
                            "2026-05-01",
                            "https://eatbook.sg/a2",
                            "0",
                        ],
                        [
                            "Beta Noodles",
                            "460002",
                            "#01-02",
                            "Fishball Mee",
                            "4.00",
                            "+",
                            "2026-04-01",
                            "https://eatbook.sg/b1",
                            "1",
                        ],
                        [
                            "Gamma Noodles",
                            "460003",
                            "#01-03",
                            "Addon Egg",
                            "1.00",
                            "",
                            "2026-04-01",
                            "https://eatbook.sg/g1",
                            "0",
                        ],
                    ],
                )
            )
            (raw / "reviewed_item_prices.tsv").write_text(
                _tsv(
                    [
                        "name",
                        "postal",
                        "unit",
                        "dish",
                        "sgd",
                        "mark",
                        "published",
                        "url",
                        "from",
                    ],
                    [],
                )
            )
            (raw / "main_price_overrides.tsv").write_text(
                _tsv(
                    [
                        "name",
                        "postal",
                        "unit",
                        "dish",
                        "sgd",
                        "mark",
                        "published",
                        "url",
                        "from",
                    ],
                    [
                        [
                            "Alpha Noodles",
                            "460001",
                            "#01-01",
                            "Old Signature",
                            "3.50",
                            "",
                            "2025-01-01",
                            "https://eatbook.sg/a0",
                            "0",
                        ],
                        [
                            "Alpha Noodles",
                            "460001",
                            "#01-01",
                            "New Signature",
                            "5.50",
                            "++",
                            "2026-06-01",
                            "https://eatbook.sg/a3",
                            "0",
                        ],
                    ],
                )
            )
            (raw / "ambiguous_prices.tsv").write_text(
                _tsv(
                    ["place_id", "article_id", "dish", "reason"],
                    [["s04", "a04", "200g", "weight only"]],
                )
            )
            (raw / "unrepresentative_prices.tsv").write_text(
                _tsv(
                    ["name", "postal", "unit", "reason", "url"],
                    [
                        [
                            "Gamma Noodles",
                            "460003",
                            "#01-03",
                            "side dish only",
                            "https://eatbook.sg/g1",
                        ],
                        # Ignored for s01 because s01 has a main_price_override
                        [
                            "Alpha Noodles",
                            "460001",
                            "#01-01",
                            "ignored because overridden",
                            "https://eatbook.sg/a1",
                        ],
                    ],
                )
            )
            (raw / "articles.tsv").write_text(
                _tsv(
                    ["article_id", "url"],
                    [
                        ["a01", "https://eatbook.sg/a1"],
                        ["a04", "https://eatbook.sg/d4"],
                    ],
                )
            )
            (raw / "reviewed_fit_items.tsv").write_text(
                _tsv(
                    ["name", "postal", "unit", "dish", "published", "url"],
                    [
                        [
                            "Delta Noodles",
                            "520004",
                            "#01-04",
                            "Laksa",
                            "2026-03-10",
                            "https://eatbook.sg/d4",
                        ]
                    ],
                )
            )
            (derived / "dishes.tsv").write_text(
                _tsv(
                    ["place_id", "article_id", "dish", "sgd_latest", "date"],
                    [
                        ["s01", "a01", "Soup", "4.00", "2026-02-01"],
                        ["s01", "a01", "Dry", "5.00", "2026-02-01"],
                        ["s04", "a04", "200g", "3.00", "2026-03-10"],
                        ["s04", "a04", "Laksa", "6.50", "2026-03-10"],
                    ],
                )
            )

            stdout = io.StringIO()
            with (
                mock.patch.object(page, "RAW", raw),
                mock.patch.object(directory_identity, "BASE", raw),
                mock.patch.object(
                    sys,
                    "argv",
                    ["page.py", "--derived", str(derived), "--out", str(out)],
                ),
                contextlib.redirect_stdout(stdout),
            ):
                page.main()

            # Stale town file deleted
            self.assertFalse((out / "dishes" / "stale-town.json").exists())

            ranked_json = json.loads((out / "ranked.json").read_text())
            self.assertEqual(ranked_json["outlets"], ["Eatbook", "Seth Lui"])
            self.assertEqual(ranked_json["towns"], ["Bedok", "Tampines"])
            self.assertEqual(ranked_json["cuisines"], ["Coffee", "Noodles", "Seafood"])
            self.assertEqual(ranked_json["approximateTown"], {"s02": True})
            self.assertEqual(
                ranked_json["directoryAudit"],
                {"s01": {"postal": "460999", "note": "corrected"}},
            )
            self.assertEqual(
                [r[0] for r in ranked_json["places"]],
                ["s01", "s02", "s03", "s04", "s05"],
            )
            # s01 named by both outlets -> bitmask 3
            self.assertEqual(ranked_json["places"][0][27], 3)

            rest_json = json.loads((out / "rest.json").read_text())
            self.assertEqual(len(rest_json), 1)
            self.assertEqual(rest_json[0][0], "s06")
            self.assertEqual(rest_json[0][10], 0)

            ratings_json = json.loads((out / "ratings.json").read_text())
            # s01 postal corrected by directoryAudit; reviewsLabel preserved
            self.assertEqual(ratings_json["s01"]["postal"], "460999")
            self.assertEqual(ratings_json["s01"]["reviewsLabel"], "120+")
            self.assertIsNone(ratings_json["s02"]["reviews"])
            self.assertNotIn("reviewsLabel", ratings_json["s02"])

            pe = json.loads((out / "price-examples.json").read_text())
            self.assertEqual(
                pe["examples"]["s01"],
                [5.5, "++", "New Signature", "2026-06-01", "main"],
            )
            self.assertEqual(
                pe["examples"]["s02"],
                [4.0, "+", "Fishball Mee", "2026-04-01", "from-item"],
            )
            self.assertNotIn("s03", pe["examples"])
            self.assertEqual(
                pe["unrepresentative"],
                {"s03": ["side dish only", "https://eatbook.sg/g1"]},
            )
            self.assertEqual(pe["withheld"], ["s04"])
            self.assertEqual(
                pe["examples"]["s04"],
                [6.5, "", "Laksa", "2026-03-10", "fit-item", "https://eatbook.sg/d4"],
            )

            bedok_dishes = json.loads((out / "dishes" / "bedok.json").read_text())
            self.assertEqual(
                [item[0] for item in bedok_dishes["p"]["s01"]], ["Dry", "Soup"]
            )
            self.assertIn("s01", bedok_dishes["q"])
            self.assertEqual(bedok_dishes["q"]["s01"][0][0], "New Signature")

            tampines_dishes = json.loads((out / "dishes" / "tampines.json").read_text())
            # Ambiguous "200g" excluded from s04 dishes
            self.assertEqual(
                [item[0] for item in tampines_dishes["p"]["s04"]], ["Laksa"]
            )

            tables = (derived / "tables.md").read_text()
            self.assertIn("# Tables for the post, fit of 2026-11-15", tables)
            self.assertIn("Alpha Noodles (Bib Gourmand)", tables)
            # Value >= S$3 excludes Alpha Noodles (2.50)
            after_3 = tables.split(
                "## Value among places whose typical dish is S$3 or more"
            )[1].split("## Backing alone")[0]
            self.assertNotIn("Alpha Noodles", after_3)
            self.assertIn("Beta Noodles", after_3)
            # Bedok has 3 ranked hawkers -> median shown
            self.assertIn("| Bedok | 4 | 3 | S$4.50 (3) | – |", tables)
            # Hawker has 4 ranked -> quantiles shown; Restaurant has 0 -> dashes
            self.assertIn("| Hawker | 4 | 4 | S$5.00 |", tables)
            self.assertIn("| Restaurant | 1 | 0 | – | – |", tables)
            # Cuisines uses study places (not directory overlay), so 5 ranked Noodles
            self.assertIn("| Noodles | 5 | S$5.50 | Alpha Noodles, Bedok |", tables)


if __name__ == "__main__":
    unittest.main()
