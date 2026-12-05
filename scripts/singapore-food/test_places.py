"""Characterization tests for scripts/singapore-food/places.py and parse.extract edge cases."""

import csv
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))
import parse
import places
import posts


class PlacesAndExtractTests(unittest.TestCase):
    def test_extract_single_place_title_fallback_and_multi_outlet_merge(self):
        # Single-place article with postal code and no heading -> title fallback
        html = (
            "<p>Great bowls of Laksa ($6.50) here.</p>"
            "<p>Address: 10 Example Road, #01-05, Singapore 123456</p>"
        )
        got = parse.extract(
            parse.blocks_of(html),
            "Katong Laksa Review: Worth A Visit",
            "https://example.sg/katong-laksa-review/",
        )
        self.assertEqual(len(got), 1)
        self.assertEqual(got[0]["name"], "Katong Laksa")
        self.assertEqual(got[0]["how"], "title")
        self.assertEqual(got[0]["addrs"][0]["postal"], "123456")
        self.assertEqual(got[0]["addrs"][0]["unit"], "#01-05")
        self.assertEqual(got[0]["prices"][0][:2], ["Laksa", 6.5])

        # Consecutive address blocks with same name merge outlets
        multi = (
            "<h3>1. Twin Noodle</h3>"
            "<p>Try the Bak Chor Mee ($5).</p>"
            "<p>Address: 10 First Road, #01-01, Singapore 111111</p>"
            "<p>Address: 20 Second Road, #02-02, Singapore 222222</p>"
            "<h3>2. Solo Rice</h3>"
            "<p>Try the Chicken Rice ($4.50).</p>"
            "<p>Address: 30 Third Road, Singapore 333333</p>"
        )
        got2 = parse.extract(parse.blocks_of(multi), "2 best stalls")
        self.assertEqual([it["name"] for it in got2], ["Twin Noodle", "Solo Rice"])
        self.assertEqual([a["postal"] for a in got2[0]["addrs"]], ["111111", "222222"])
        self.assertEqual(got2[0]["prices"][0][:2], ["Bak Chor Mee", 5.0])
        self.assertEqual(got2[1]["prices"][0][:2], ["Chicken Rice", 4.5])

    def test_places_main_pipeline_end_to_end(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            cache = tmp_path / "cache"
            raw = tmp_path / "raw"
            (cache / "geo").mkdir(parents=True)
            (cache / "posts").mkdir(parents=True)
            (cache / "parsed").mkdir(parents=True)

            (cache / "geo/osm_postcodes.csv").write_text(
                "520137\t1.3450\t103.9450\n529510\t1.3525\t103.9445\n"
            )
            (cache / "geo/hawker.geojson").write_text(
                json.dumps(
                    {
                        "features": [
                            {
                                "properties": {
                                    "ADDRESSPOSTALCODE": "520137",
                                    "NAME": "Tampines Round Market",
                                },
                                "geometry": {"coordinates": [103.9450, 1.3450]},
                            }
                        ]
                    }
                )
            )
            (cache / "geo/planning.geojson").write_text(
                json.dumps(
                    {
                        "features": [
                            {
                                "properties": {"CA_IND": "N", "PLN_AREA_N": "TAMPINES"},
                                "geometry": {
                                    "type": "Polygon",
                                    "coordinates": [
                                        [
                                            [103.90, 1.30],
                                            [103.99, 1.30],
                                            [103.99, 1.40],
                                            [103.90, 1.40],
                                            [103.90, 1.30],
                                        ]
                                    ],
                                },
                            }
                        ]
                    }
                )
            )

            parsed_rows = [
                {
                    "outlet": "eatbook",
                    "url": "https://eatbook.sg/tampines-guide/",
                    "date": "2025-05-01",
                    "published": "2025-05-01",
                    "modified": "2025-05-01",
                    "title": "3 Best Hawker Stalls At Tampines Round Market",
                    "sponsored": 0,
                    "news": 0,
                    "notfood": 0,
                    "closed": 0,
                    "festive": 0,
                    "items": [
                        {
                            "name": "Ah Seng Bak Chor Mee",
                            "how": "heading",
                            "addrs": [
                                {
                                    "postal": "520137",
                                    "unit": "#01-01",
                                    "line": "Tampines Round Market, Singapore 520137",
                                }
                            ],
                            "prices": [["Bak Chor Mee", 5.0, "", ""]],
                        },
                        {
                            "name": "Morning Kopi Stall",
                            "how": "heading",
                            "addrs": [{"postal": "", "unit": "#01-02", "venue": ""}],
                            "prices": [["Kopi O", 1.3, "", ""]],
                        },
                        {
                            "name": "Mall Bakery Cafe",
                            "how": "heading",
                            "addrs": [
                                {
                                    "postal": "529510",
                                    "unit": "#02-10",
                                    "line": "Tampines Mall, Singapore 529510",
                                }
                            ],
                            "prices": [["Croissant", 4.5, "", ""]],
                        },
                    ],
                },
                {
                    "outlet": "sethlui",
                    "url": "https://sethlui.com/ah-seng-bcm/",
                    "date": "2025-06-01",
                    "published": "2025-06-01",
                    "modified": "2025-06-01",
                    "title": "Ah Seng Bak Chor Mee Review",
                    "sponsored": 0,
                    "news": 0,
                    "notfood": 0,
                    "closed": 0,
                    "festive": 0,
                    "items": [
                        {
                            "name": "Ah Seng Bak Chor Mee Stall",
                            "how": "title",
                            "addrs": [
                                {
                                    "postal": "520137",
                                    "unit": "#01-01",
                                    "line": "Tampines Round Market, Singapore 520137",
                                }
                            ],
                            "prices": [["Bak Chor Mee", 5.5, "", ""]],
                        }
                    ],
                },
            ]
            (cache / "parsed/eatbook.jsonl").write_text(
                json.dumps(parsed_rows[0]) + "\n"
            )
            (cache / "parsed/sethlui.jsonl").write_text(
                json.dumps(parsed_rows[1]) + "\n"
            )
            (cache / "posts/sethlui.classes.jsonl").write_text(
                json.dumps(
                    {
                        "url": "https://sethlui.com/ah-seng-bcm/",
                        "classes": ["section-food", "country-singapore"],
                    }
                )
                + "\n"
            )

            with (
                mock.patch.object(places, "CACHE", cache),
                mock.patch.object(places, "RAW", raw),
            ):
                places.main()

            with (raw / "places.tsv").open() as f:
                pl_rows = list(csv.DictReader(f, delimiter="\t"))
            # Ah Seng Bak Chor Mee and Ah Seng Bak Chor Mee Stall cluster into one hawker place;
            # Morning Kopi Stall resolves via title venue postal code (520137).
            self.assertEqual(len(pl_rows), 3)
            by_name = {r["name"]: r for r in pl_rows}
            self.assertEqual(by_name["Ah Seng Bak Chor Mee"]["kind"], "h")
            self.assertEqual(by_name["Ah Seng Bak Chor Mee"]["articles"], "2")
            self.assertEqual(by_name["Morning Kopi Stall"]["postal"], "520137")
            self.assertEqual(by_name["Mall Bakery Cafe"]["kind"], "c")


class PostsApiTests(unittest.TestCase):
    def test_from_api_pagination_retry_and_dedup(self):
        calls = []

        def fake_get(url):
            calls.append(url)
            if "page=1" in url and len(calls) == 1:
                return 503, ""
            if "page=1" in url:
                rows = [
                    {
                        "id": i,
                        "link": f"https://eatbook.sg/p-{i}/",
                        "date": "2025-05-01T00:00:00",
                        "modified": "2025-05-02T00:00:00",
                        "title": {"rendered": f"Post &amp; {i}"},
                        "content": {"rendered": f"<p>Body {i}</p>"},
                    }
                    for i in range(1, posts.PER + 1)
                ]
                return 200, json.dumps(rows)
            if "page=2" in url:
                return 400, ""
            return 200, "[]"

        with tempfile.TemporaryDirectory() as tmp:
            cache = Path(tmp)
            out = cache / "posts/eatbook.jsonl"
            out.parent.mkdir(parents=True)
            # Pre-seed p-1 so dedup skips writing it again
            out.write_text(
                json.dumps({"id": 1, "url": "https://eatbook.sg/p-1/"}) + "\n"
            )
            with (
                mock.patch.object(posts, "CACHE", cache),
                mock.patch.object(posts, "get", side_effect=fake_get),
                mock.patch.object(posts.time, "sleep"),
            ):
                posts.from_api("eatbook", titles_only=False)
            written = [
                json.loads(line)
                for line in out.read_text().splitlines()
                if line.strip()
            ]
            self.assertEqual(len(written), posts.PER)
            self.assertEqual(written[1]["title"], "Post & 2")
            self.assertEqual(written[1]["html"], "<p>Body 2</p>")


if __name__ == "__main__":
    unittest.main()
