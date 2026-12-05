"""Characterization tests for scripts/tampines/{survival,guides,value_audit}.py."""

import contextlib
import csv
import importlib.util
import io
import sys
import tempfile
import types
import unittest
from dataclasses import dataclass
from pathlib import Path
from unittest import mock

import guides

TAMPINES_DIR = Path(__file__).resolve().parent


def _load_module(name: str, path: Path, stubs: dict[str, types.ModuleType]):
    spec = importlib.util.spec_from_file_location(name, path)
    assert spec is not None and spec.loader is not None
    mod = importlib.util.module_from_spec(spec)
    with mock.patch.dict(sys.modules, stubs):
        spec.loader.exec_module(mod)
    return mod


class StagePostalTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        rapidfuzz = types.ModuleType("rapidfuzz")
        rapidfuzz.fuzz = types.SimpleNamespace(token_set_ratio=lambda *a, **kw: 0)
        rapidfuzz.utils = types.SimpleNamespace(default_process=lambda s: s)
        cls.survival = _load_module(
            "_test_survival_mod",
            TAMPINES_DIR / "survival.py",
            {"rapidfuzz": rapidfuzz},
        )

    def test_stage_postal_resolution_order_memo_and_tsv(self):
        survival = self.survival
        rows = [
            {
                "id": "p001",
                "place": "Tampines Mall",
                "lat": "1.3525",
                "lon": "103.9447",
                "unit": "#01-10/11",
            },
            # Identical (place, lat, lon) reuses memo without new lookup
            {
                "id": "p002",
                "place": "Tampines Mall",
                "lat": "1.3525",
                "lon": "103.9447",
                "unit": "#B1-K2 to K3",
            },
            # Same coordinates, different unindexed name -> falls back to p001's direct OneMap hit
            {
                "id": "p003",
                "place": "Unindexed Kiosk",
                "lat": "1.3525",
                "lon": "103.9447",
                "unit": "",
            },
            # Unindexed place -> resolves via nearest OSM addr within 60m (skipping >60m)
            {
                "id": "p004",
                "place": "Hidden Coffeeshop",
                "lat": "1.3500",
                "lon": "103.9400",
                "unit": "#01-01",
            },
            # Same coords as p004 (resolved via OSM, NOT onemap:place) -> does NOT reuse same-coordinates fallback
            {
                "id": "p005",
                "place": "Neighbour Stall",
                "lat": "1.3500",
                "lon": "103.9400",
                "unit": "",
            },
            # Completely unresolvable
            {
                "id": "p006",
                "place": "Nowhere Place",
                "lat": "1.3600",
                "lon": "103.9500",
                "unit": "",
            },
        ]

        onemap_calls = []

        def fake_nearest_onemap(q, lat, lon, max_m):
            onemap_calls.append(q)
            if q == "Tampines Mall":
                return (
                    12.4,
                    {
                        "POSTAL": "529510",
                        "BLK_NO": "4",
                        "ROAD_NAME": "TAMPINES CENTRAL 5",
                        "SEARCHVAL": "TAMPINES MALL",
                        "ADDRESS": "4 TAMPINES CENTRAL 5",
                    },
                )
            if q == "137 TAMPINES ST 11":
                return (
                    20.2,
                    {
                        "POSTAL": "521137",
                        "BLK_NO": "137",
                        "ROAD_NAME": "TAMPINES STREET 11",
                        "SEARCHVAL": "BLK 137",
                        "ADDRESS": "137 TAMPINES STREET 11",
                    },
                )
            return None

        def fake_osm_map(lat, lon):
            if (lat, lon) == (1.3500, 103.9400):
                return {
                    "elements": [
                        # Close (~11m), misses OneMap
                        {
                            "type": "node",
                            "id": 1,
                            "lat": 1.3501,
                            "lon": 103.9400,
                            "tags": {
                                "addr:housenumber": "136",
                                "addr:street": "BAD ROAD",
                            },
                        },
                        # ~33m, hits OneMap
                        {
                            "type": "node",
                            "id": 2,
                            "lat": 1.3503,
                            "lon": 103.9400,
                            "tags": {
                                "addr:housenumber": "137",
                                "addr:street": "TAMPINES ST 11",
                            },
                        },
                        # >60m (~111m), must stop before trying
                        {
                            "type": "node",
                            "id": 3,
                            "lat": 1.3510,
                            "lon": 103.9400,
                            "tags": {
                                "addr:housenumber": "999",
                                "addr:street": "FAR ROAD",
                            },
                        },
                    ]
                }
            if (lat, lon) == (1.3600, 103.9500):
                return {
                    "elements": [
                        {
                            "type": "node",
                            "id": 4,
                            "lat": 1.3610,
                            "lon": 103.9500,
                            "tags": {
                                "addr:housenumber": "999",
                                "addr:street": "TOO FAR",
                            },
                        }
                    ]
                }
            return None

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            raw = root / "raw"
            raw.mkdir()
            with (
                mock.patch.object(survival, "ROOT", root),
                mock.patch.object(survival, "RAW", raw),
                mock.patch.object(
                    survival, "nearest_onemap", side_effect=fake_nearest_onemap
                ),
                mock.patch.object(survival, "osm_map", side_effect=fake_osm_map),
                contextlib.redirect_stderr(io.StringIO()),
            ):
                out = survival.stage_postal(rows)

            self.assertEqual(len(out), 6)
            # p001 direct OneMap
            self.assertEqual(
                out[0],
                [
                    "p001",
                    "529510",
                    "4",
                    "TAMPINES CENTRAL 5",
                    "01",
                    "10/11",
                    "Tampines Mall",
                    "onemap:place: TAMPINES MALL | 4 TAMPINES CENTRAL 5 | 12m",
                ],
            )
            # p002 memo hit, different unit parsed
            self.assertEqual(out[1][1], "529510")
            self.assertEqual(out[1][4:6], ["B1", "K2/K3"])
            # p003 same-coordinates fallback from p001
            self.assertEqual(out[2][1], "529510")
            self.assertTrue(
                out[2][7].startswith("same-coordinates-as:Tampines Mall: TAMPINES MALL")
            )
            # p004 OSM address fallback
            self.assertEqual(out[3][1], "521137")
            self.assertEqual(out[3][6], "137 TAMPINES ST 11")
            self.assertIn("osm-address(33m)->onemap", out[3][7])
            # p005 also resolves via OSM on its own (since p004 wasn't onemap:place)
            self.assertEqual(out[4][1], "521137")
            self.assertIn("osm-address(33m)->onemap", out[4][7])
            # p006 miss (>60m OSM candidate ignored)
            self.assertEqual(
                out[5],
                [
                    "p006",
                    "",
                    "",
                    "",
                    "",
                    "",
                    "Nowhere Place",
                    "no OneMap result within 150 m",
                ],
            )
            # Tampines Mall looked up only once; >60m OSM addresses never queried
            self.assertEqual(onemap_calls.count("Tampines Mall"), 1)
            self.assertNotIn("999 FAR ROAD", onemap_calls)
            self.assertNotIn("999 TOO FAR", onemap_calls)

            # Verify written TSV matches returned rows
            with (raw / "postal.tsv").open(encoding="utf-8") as f:
                tsv_rows = list(csv.reader(f, delimiter="\t"))
            self.assertEqual(
                tsv_rows[0],
                [
                    "place_id",
                    "postal",
                    "block",
                    "road",
                    "level",
                    "unit",
                    "onemap_query",
                    "onemap_result",
                ],
            )
            self.assertEqual(tsv_rows[1:], out)


class MichelinGuidesTests(unittest.TestCase):
    def test_michelin_confirms_warns_and_scans_year_lists(self):
        places = [
            {"id": "p007", "name": "Rajarani Thosai"},
            {"id": "p015", "name": "Yi Pin Wei Braised Duck"},
            {"id": "p099", "name": "Soi Thai Kitchen"},
        ]
        confirmed = {
            ("p007", "2026"): ("bib", "https://example.sg/confirmed"),
            ("p015", "2026"): ("bib", "https://example.sg/missing"),
        }
        pages = {
            "https://example.sg/confirmed": (
                "<html><body><div class='entry-content'><p>"
                + "x " * 250
                + "Rajarani Thosai at Tampines Round Market is great."
                + "</p></div></body></html>"
            ),
            "https://example.sg/missing": (
                "<html><body><div class='entry-content'><p>"
                + "x " * 250
                + "Yi Pin Wei Braised Duck at Orchard Road."
                + "</p></div></body></html>"
            ),
            "https://example.sg/list-a": (
                "<html><body><div class='entry-content'><p>"
                + "x " * 250
                + "Rajarani Thosai (Tampines) and Soi Thai Kitchen in Tampines."
                + "</p></div></body></html>"
            ),
            "https://example.sg/list-b": "",
        }

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            raw = root / "raw"
            raw.mkdir()
            (raw / "michelin_lists.tsv").write_text(
                "year\tsource_url\n"
                "2026\thttps://example.sg/list-a https://example.sg/list-b\n"
            )
            stderr = io.StringIO()
            with (
                mock.patch.object(guides, "ROOT", root),
                mock.patch.object(guides, "RAW", raw),
                mock.patch.object(guides, "MICHELIN_CONFIRMED", confirmed),
                mock.patch.object(
                    guides, "fetch", side_effect=lambda u: (pages.get(u, ""), {})
                ),
                contextlib.redirect_stderr(stderr),
            ):
                guides.michelin(places)

            err = stderr.getvalue()
            self.assertNotIn("p007 2026 not confirmed", err)
            self.assertIn(
                "michelin: p015 2026 not confirmed on https://example.sg/missing", err
            )
            # p007 is confirmed for 2026 so must not warn; p099 is unconfirmed so must warn
            self.assertNotIn("unconfirmed Tampines entry p007", err)
            self.assertIn(
                "michelin: unconfirmed Tampines entry p099 on 2026 list https://example.sg/list-a",
                err,
            )

            with (raw / "michelin.tsv").open(encoding="utf-8") as f:
                rows = list(csv.reader(f, delimiter="\t"))
            self.assertEqual(
                rows,
                [
                    ["place_id", "year", "distinction", "source_url"],
                    ["p007", "2026", "bib", "https://example.sg/confirmed"],
                    ["p015", "2026", "bib", "https://example.sg/missing"],
                ],
            )


class ValueAuditMainTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        @dataclass
        class DummyData:
            outlets: list[str]
            tag: str = "base"

        cls.DummyData = DummyData
        numpy_stub = types.ModuleType("numpy")
        run_stub = types.ModuleType("run")
        run_stub.OUT = Path("/nonexistent")
        run_stub.dish_prices = lambda *a, **kw: None
        run_stub.gates = lambda *a, **kw: {"pass": True}
        run_stub.reported = lambda *a, **kw: []
        inputs_stub = types.ModuleType("inputs")
        inputs_stub.CPI_SERIES = {}
        inputs_stub.assemble = lambda **kw: None
        inputs_stub.cpi = lambda: None
        inputs_stub.month_of = lambda s: s
        model_stub = types.ModuleType("model")
        model_stub.derived = lambda *a, **kw: {}
        model_stub.fit = lambda *a, **kw: None
        model_stub.ranks = lambda *a, **kw: None

        cls.value_audit = _load_module(
            "_test_value_audit_mod",
            TAMPINES_DIR / "value_audit.py",
            {
                "numpy": numpy_stub,
                "run": run_stub,
                "inputs": inputs_stub,
                "model": model_stub,
            },
        )

    def _run_main(self, argv, *, fail_on=None):
        va = self.value_audit
        calls = []
        assemble_calls = []

        def fake_assemble(omit_menu_and_age_from=None, write_watch=True):
            assemble_calls.append((omit_menu_and_age_from, write_watch))
            return (
                self.DummyData(
                    outlets=["OutletA", "OutletB"],
                    tag=f"asm:{omit_menu_and_age_from}",
                ),
                {"places": ["p001"]},
            )

        def fake_without(sample, label):
            return self.DummyData(
                outlets=[o for o in sample.outlets if o != label],
                tag=f"{sample.tag}|without:{label}",
            )

        def fake_reviewed(sample, places):
            return self.DummyData(
                outlets=sample.outlets, tag=f"{sample.tag}|reviewed:{len(places)}"
            )

        def fake_write_comparisons(writer, sample, meta, label, groups):
            if fail_on == label:
                raise RuntimeError("boom")
            calls.append((label, sample.tag, {k: len(v) for k, v in groups.items()}))
            writer.writerow([label, sample.tag])

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            out_dir = root / "derived"
            raw_dir = root / "raw"
            out_dir.mkdir()
            raw_dir.mkdir()
            orders = raw_dir / "value_orders.tsv"
            orders.write_text("id\tdate\tsgd\np001\t2026-01-01\t5.00\n")
            (raw_dir / "value_matched_orders.tsv").write_text(
                "comparison\tid\tdate\tsgd\n"
                "portion match\tp001\t2026-01-01\t5.00\n"
                "portion match\tp002\t2026-01-01\t6.00\n"
            )
            sentinel = out_dir / "value_audit.tsv"
            sentinel.write_text("PREVIOUS\n")

            with (
                mock.patch.object(va, "OUT", out_dir),
                mock.patch.object(va, "ORDERS", orders),
                mock.patch.object(va, "assemble", side_effect=fake_assemble),
                mock.patch.object(va, "without", side_effect=fake_without),
                mock.patch.object(va, "reviewed_mentions", side_effect=fake_reviewed),
                mock.patch.object(
                    va, "write_comparisons", side_effect=fake_write_comparisons
                ),
                mock.patch.object(sys, "argv", ["value_audit.py", *argv]),
            ):
                if fail_on is not None:
                    with self.assertRaises(RuntimeError):
                        va.main()
                    return sentinel.read_text(), calls, assemble_calls
                va.main()

            written = {p.name: p.read_text() for p in out_dir.iterdir() if p.is_file()}
            return written, calls, assemble_calls

    def test_default_mode(self):
        written, calls, assemble_calls = self._run_main([])
        self.assertEqual(assemble_calls, [(None, False)])
        self.assertEqual(
            calls,
            [
                ("none", "asm:None", {"documented order": 1}),
                ("OutletA", "asm:None|without:OutletA", {"documented order": 1}),
                ("OutletB", "asm:None|without:OutletB", {"documented order": 1}),
            ],
        )
        lines = written["value_audit.tsv"].splitlines()
        self.assertEqual(
            lines[0].split("\t")[:11],
            [
                "omitted_backing_source",
                "prices",
                "field",
                "id",
                "name",
                "leader",
                "rank10",
                "rank50",
                "rank90",
                "p_beat_leader",
                "in_leading_group",
            ],
        )
        self.assertEqual(len(lines), 4)

    def test_matched_mode(self):
        written, calls, _ = self._run_main(["--matched"])
        self.assertIn("value_matched.tsv", written)
        self.assertEqual(
            calls,
            [
                ("none", "asm:None", {"documented order": 1, "portion match": 2}),
                (
                    "a037 untried stalls",
                    "asm:None|reviewed:1",
                    {"documented order": 1, "portion match": 2},
                ),
            ],
        )

    def test_all_evidence_mode(self):
        written, calls, assemble_calls = self._run_main(["--all-evidence"])
        self.assertIn("value_source_deletion.tsv", written)
        self.assertEqual(
            assemble_calls,
            [(None, False), ("OutletA", False), ("OutletB", False)],
        )
        self.assertEqual(
            calls,
            [
                ("OutletA", "asm:OutletA|without:OutletA", {}),
                ("OutletB", "asm:OutletB|without:OutletB", {}),
            ],
        )

    def test_failure_preserves_existing_output_file(self):
        preserved, _, _ = self._run_main([], fail_on="OutletB")
        self.assertEqual(preserved, "PREVIOUS\n")


if __name__ == "__main__":
    unittest.main()
