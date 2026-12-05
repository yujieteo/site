"""Regression checks for extracting from a guide that the address parser reduced to one venue."""

import csv
import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import audit_prices
from audit_prices import branch_section, plain


class PriceScopeTest(unittest.TestCase):
    def scope(self, source, unit="#B1-02"):
        ad = {"postal": "608532", "unit": unit}
        item = {"name": "Tan Yu", "addrs": [ad]}
        post = {
            "title": "Tan Yu and other places at Westgate",
            "url": "https://example.sg/tan-yu-westgate/",
            "html": source,
        }
        return branch_section(post, {"items": [item]}, item, ad, plain(source))

    def test_guide_classified_from_original_headings(self):
        source = """<h2>1. Other shop</h2><p>Beef Bibimbap ($8).</p>
                    <h2>2. Tan Yu</h2><p>Whole fish ($52). Unit #B1-02.</p>
                    <h2>Getting here</h2><p>Westgate, Singapore 608532 #B1-38</p>"""
        self.assertIn("Whole fish", self.scope(source))
        self.assertNotIn("Bibimbap", self.scope(source))
        self.assertEqual("", self.scope(source, "#B1-38"))

    def test_missing_guide_heading_never_falls_back_to_body(self):
        source = """<h2>1. Other shop</h2><p>Beef Bibimbap ($8).</p>
                    <h2>2. Another shop</h2><p>Rice ($3). Singapore 608532.</p>"""
        self.assertEqual("", self.scope(source))

    def test_single_branch_article(self):
        self.assertIn(
            "Whole fish",
            self.scope("<p>Whole fish ($52) at Tan Yu. Singapore 608532 #B1-02.</p>"),
        )

    def test_main_recovers_quoted_and_flags_ambiguous(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            cache = root / "cache"
            raw = root / "research/singapore-food/raw"
            derived = root / "research/singapore-food/derived"
            (cache / "parsed").mkdir(parents=True)
            (cache / "posts").mkdir(parents=True)
            raw.mkdir(parents=True)
            derived.mkdir(parents=True)

            (derived / "places.tsv").write_text(
                "id\tname\tpostal\tunit\n"
                "s00001\tTan Yu\t608532\t#B1-02\n"
                "s00002\tMulti Branch\t111111\t#01-01\n"
            )
            (derived / "dishes.tsv").write_text(
                "place_id\tarticle_id\tdish\tsgd\n"
                "s00001\ta00001\tSpicy Fish Soup\t52.00\n"
                "s00001\ta00001\t200g\t5.00\n"
                "s00002\ta00002\tChicken Rice\t6.00\n"
            )
            (raw / "articles.tsv").write_text(
                "article_id\turl\n"
                "a00001\thttps://eatbook.sg/tan-yu/\n"
                "a00002\thttps://eatbook.sg/multi-branch/\n"
            )
            (raw / "eye_check.tsv").write_text("kind\tplace\tdish\tverdict\tnote\n")

            parsed_lines = [
                {
                    "url": "https://eatbook.sg/tan-yu/",
                    "published": "2025-05-01",
                    "festive": 0,
                    "items": [
                        {
                            "name": "Tan Yu",
                            "how": "title",
                            "addrs": [{"postal": "608532", "unit": "#B1-02"}],
                            "prices": [["Spicy Fish Soup", 52.0, "", ""]],
                        }
                    ],
                },
                {
                    "url": "https://eatbook.sg/multi-branch/",
                    "published": "2025-05-02",
                    "festive": 0,
                    "items": [
                        {
                            "name": "Multi Branch",
                            "how": "title",
                            "addrs": [
                                {"postal": "111111", "unit": "#01-01"},
                                {"postal": "222222", "unit": "#01-02"},
                            ],
                            "prices": [["Chicken Rice", 6.0, "", ""]],
                        }
                    ],
                },
            ]
            (cache / "parsed/eatbook.jsonl").write_text(
                "\n".join(json.dumps(x) for x in parsed_lines) + "\n"
            )
            (cache / "posts/eatbook.jsonl").write_text(
                json.dumps(
                    {
                        "url": "https://eatbook.sg/tan-yu/",
                        "title": "Tan Yu Review",
                        "html": "<p>Tan Yu serves Spicy Fish Soup ($52) and Garlic Fried Rice costs $12 at Singapore 608532 #B1-02.</p>",
                    }
                )
                + "\n"
            )

            with (
                mock.patch.object(audit_prices, "CACHE", cache),
                mock.patch.object(audit_prices, "ROOT", root),
                mock.patch.object(audit_prices, "RAW", raw),
            ):
                audit_prices.main()

            with (raw / "quoted_prices.tsv").open() as f:
                quoted = list(csv.DictReader(f, delimiter="\t"))
            dishes = {r["dish"]: r["sgd"] for r in quoted}
            self.assertEqual(dishes.get("Spicy Fish Soup"), "52.00")
            self.assertEqual(dishes.get("Garlic Fried Rice"), "12.00")

            with (raw / "ambiguous_prices.tsv").open() as f:
                ambig = list(csv.DictReader(f, delimiter="\t"))
            reasons = {(r["place_id"], r["dish"]): r["reason"] for r in ambig}
            self.assertEqual(
                reasons[("s00001", "200g")], "label gives only a date or a weight"
            )
            self.assertEqual(
                reasons[("s00002", "Chicken Rice")],
                "multiple outlet addresses in source item",
            )


if __name__ == "__main__":
    unittest.main()
