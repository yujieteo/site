"""Characterization tests for audits/forecasters/src/{candidates,batches}.py."""

from __future__ import annotations

import importlib.util
import json
import os
import random
import sys
import tempfile
import types
import unittest
from pathlib import Path
from unittest import mock

HERE = Path(__file__).resolve().parent


def _load_module(name: str, fake_duckdb=None, fake_pq=None):
    """Load a forecasters module with lightweight duckdb/pyarrow stubs."""
    duckdb_mod = fake_duckdb if fake_duckdb is not None else types.ModuleType("duckdb")
    pyarrow_mod = types.ModuleType("pyarrow")
    parquet_mod = (
        fake_pq if fake_pq is not None else types.ModuleType("pyarrow.parquet")
    )
    pyarrow_mod.parquet = parquet_mod
    patched = {
        "duckdb": duckdb_mod,
        "pyarrow": pyarrow_mod,
        "pyarrow.parquet": parquet_mod,
    }
    spec = importlib.util.spec_from_file_location(name, HERE / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    with mock.patch.dict(sys.modules, patched):
        spec.loader.exec_module(mod)
    return mod


class _FakeBatch:
    def __init__(self, rows):
        self._rows = rows

    def to_pylist(self):
        return self._rows


class _FakeParquetFile:
    rows_by_path: dict[str, list[list[dict]]] = {}

    def __init__(self, path):
        self._batches = self.rows_by_path.get(Path(path).name, [])

    def iter_batches(self, batch_size=200, columns=None):
        return [_FakeBatch(rows) for rows in self._batches]


class CandidatesTest(unittest.TestCase):
    def test_pure_helpers(self):
        cand = _load_module("candidates")
        epoch = cand.ts("2020-01-01T00:00:00Z")
        self.assertEqual(cand.iso(epoch), "2020-01-01T00:00:00Z")
        self.assertEqual(cand.cut("a" * 5000, True), ["a" * 4000])
        self.assertEqual(
            cand.cut("I predict rain tomorrow.", False),
            ["I predict rain tomorrow."],
        )
        u = cand.unit(
            "lw",
            "in",
            "p1",
            0,
            "uid1",
            epoch,
            "Title",
            "I predict 70% chance of recession.",
            "https://example.invalid/p1",
        )
        self.assertEqual(u["id"], "lw:p1:0")
        self.assertEqual(u["made"], "2020-01-01T00:00:00Z")
        self.assertTrue(u["stated"])
        self.assertTrue(u["macro"])

    def test_lw_dump_filters_window_threads_and_deleted_comments(self):
        fake_pq = types.ModuleType("pyarrow.parquet")
        fake_pq.ParquetFile = _FakeParquetFile
        cand = _load_module("candidates", fake_pq=fake_pq)

        rows = [
            {
                "post": {
                    "_id": "post1",
                    "title": "2021 Predictions Thread",
                    "postedAt": "2021-06-01T00:00:00Z",
                    "user": {"_id": "u-post", "displayName": "Alice"},
                    "htmlBody": "<p>I predict 60% chance of snow.</p>",
                    "pageUrl": "https://lw.invalid/post1",
                },
                "comments": [
                    {
                        "_id": "c-in-thread",
                        "postedAt": "2021-06-02T00:00:00Z",
                        "user": {"_id": "u-c1", "username": "bob"},
                        "htmlBody": "<p>No keyword needed in prediction thread.</p>",
                        "pageUrl": "https://lw.invalid/c1",
                    },
                    {
                        "_id": "c-deleted",
                        "deleted": True,
                        "postedAt": "2021-06-02T00:00:00Z",
                        "user": {"_id": "u-del"},
                        "htmlBody": "<p>I predict something.</p>",
                    },
                    {
                        "_id": "c-after-window",
                        "postedAt": "2022-02-01T00:00:00Z",
                        "user": {"_id": "u-late"},
                        "htmlBody": "<p>I predict late.</p>",
                    },
                ],
            },
            {
                "post": {
                    "_id": "post2",
                    "title": "General Notes",
                    "postedAt": "2021-07-01T00:00:00Z",
                    "user": {"_id": "u-other"},
                    "htmlBody": "<p>Nothing forecast here.</p>",
                    "pageUrl": "https://lw.invalid/post2",
                },
                "comments": [
                    {
                        "_id": "c-plain",
                        "postedAt": "2021-07-02T00:00:00Z",
                        "user": {"_id": "u-c2"},
                        "htmlBody": "<p>Just chatting.</p>",
                    }
                ],
            },
        ]
        _FakeParquetFile.rows_by_path = {"part0.parquet": [rows]}
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            raw = root / "lw-dump" / "data" / "raw"
            raw.mkdir(parents=True)
            (raw / "part0.parquet").write_bytes(b"")
            units, per_author, pool, flow, names = cand.lw_dump(root)

        self.assertEqual([u["id"] for u in units], ["lw:post1:0", "lw:c-in-thread:0"])
        self.assertEqual(dict(per_author), {"u-post": 1, "u-c1": 1})
        self.assertEqual(names, {"u-post": "Alice", "u-c1": "bob"})
        self.assertIn("u-post", pool)
        self.assertIn(cand.LW_PEOPLE[0][1], pool)
        self.assertEqual(
            flow,
            {
                "items": 4,
                "authors": 4,
                "candidates": 2,
                "accounts": 2,
                "pool": len(pool),
                "pool_candidates": 2,
                "units": 2,
            },
        )

    def test_lw_api_and_hn_api_filter_windows_drafts_and_tags(self):
        cand = _load_module("candidates")
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            lw_dir = root / "lw-api"
            lw_dir.mkdir()
            hn_dir = root / "hn-api"
            hn_dir.mkdir()

            for _, uid in cand.LW_PEOPLE:
                (lw_dir / f"{uid}.comments.jsonl").write_text("")
                (lw_dir / f"{uid}.posts.jsonl").write_text("")
            for u in cand.HN_PEOPLE:
                (hn_dir / f"{u}.jsonl").write_text("")

            first_uid = cand.LW_PEOPLE[0][1]
            (lw_dir / f"{first_uid}.comments.jsonl").write_text(
                "\n".join(
                    [
                        json.dumps(
                            {
                                "_id": "lc1",
                                "postedAt": "2023-05-01T00:00:00Z",
                                "post": {"title": "Annual Predictions"},
                                "contents": {"html": "<p>Quiet entry in thread.</p>"},
                                "pageUrl": "https://lw.invalid/lc1",
                            }
                        ),
                        json.dumps(
                            {
                                "_id": "lc-del",
                                "deleted": True,
                                "postedAt": "2023-05-01T00:00:00Z",
                                "post": {"title": "Annual Predictions"},
                                "contents": {"html": "<p>I predict deleted.</p>"},
                            }
                        ),
                        json.dumps(
                            {
                                "_id": "lc-old",
                                "postedAt": "2021-05-01T00:00:00Z",
                                "post": {"title": "Annual Predictions"},
                                "contents": {"html": "<p>Too early.</p>"},
                            }
                        ),
                    ]
                )
                + "\n"
            )
            (lw_dir / f"{first_uid}.posts.jsonl").write_text(
                "\n".join(
                    [
                        json.dumps(
                            {
                                "_id": "lp1",
                                "title": "My Note",
                                "postedAt": "2024-01-10T00:00:00Z",
                                "contents": {
                                    "html": "<p>I predict 80% chance of rain.</p>"
                                },
                                "pageUrl": "https://lw.invalid/lp1",
                            }
                        ),
                        json.dumps(
                            {
                                "_id": "lp-draft",
                                "draft": True,
                                "title": "Draft",
                                "postedAt": "2024-01-10T00:00:00Z",
                                "contents": {"html": "<p>I predict draft.</p>"},
                            }
                        ),
                    ]
                )
                + "\n"
            )

            first_hn = cand.HN_PEOPLE[0]
            (hn_dir / f"{first_hn}.jsonl").write_text(
                "\n".join(
                    [
                        json.dumps(
                            {
                                "objectID": "123",
                                "_tags": ["comment"],
                                "created_at_i": int(cand.ts("2023-03-01T00:00:00Z")),
                                "comment_text": "I predict 55% chance it ships.",
                                "story_title": "Launch",
                            }
                        ),
                        json.dumps(
                            {
                                "objectID": "124",
                                "_tags": ["story"],
                                "created_at_i": int(cand.ts("2023-03-01T00:00:00Z")),
                                "comment_text": "I predict ignored story.",
                            }
                        ),
                    ]
                )
                + "\n"
            )

            lw_units = cand.lw_api(root)
            hn_units = cand.hn_api(root)

        self.assertEqual([u["id"] for u in lw_units], ["lw:lc1:0", "lw:lp1:0"])
        self.assertEqual([u["id"] for u in hn_units], ["hn:123:0"])
        self.assertEqual(hn_units[0]["sample"], "out")

    def test_lw_gaps_reports_overlap_and_edit_latency(self):
        fake_pq = types.ModuleType("pyarrow.parquet")
        fake_pq.ParquetFile = _FakeParquetFile
        cand = _load_module("candidates", fake_pq=fake_pq)

        first_name, first_uid = cand.LW_PEOPLE[0]
        rows = [
            {
                "post": {
                    "_id": "p-both",
                    "postedAt": "2020-01-01T00:00:00Z",
                    "user": {"_id": first_uid},
                },
                "comments": [
                    {
                        "_id": "c-dump-only",
                        "postedAt": "2020-01-02T00:00:00Z",
                        "user": {"_id": first_uid},
                    },
                    {
                        "_id": "c-del",
                        "deleted": True,
                        "postedAt": "2020-01-02T00:00:00Z",
                        "user": {"_id": first_uid},
                    },
                ],
            }
        ]
        _FakeParquetFile.rows_by_path = {"part0.parquet": [rows]}
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            raw = root / "lw-dump" / "data" / "raw"
            raw.mkdir(parents=True)
            (raw / "part0.parquet").write_bytes(b"")
            lw_dir = root / "lw-api"
            lw_dir.mkdir()
            for _, uid in cand.LW_PEOPLE:
                (lw_dir / f"{uid}.comments.jsonl").write_text("")
                (lw_dir / f"{uid}.posts.jsonl").write_text("")
            (lw_dir / f"{first_uid}.posts.jsonl").write_text(
                json.dumps(
                    {
                        "_id": "p-both",
                        "postedAt": "2020-01-01T00:00:00Z",
                        "contents": {
                            "editedAt": "2020-01-01T02:30:00Z",
                            "version": "1.2.0",
                        },
                    }
                )
                + "\n"
            )
            (lw_dir / f"{first_uid}.comments.jsonl").write_text(
                json.dumps(
                    {
                        "_id": "c-api-only",
                        "postedAt": "2020-01-03T00:00:00Z",
                        "contents": {},
                    }
                )
                + "\n"
            )
            dump_units = [
                {"id": "lw:p-both:0", "item": "p-both", "author": first_uid},
                {"id": "lw:p-both:1", "item": "p-both", "author": first_uid},
                {"id": "lw:c-dump-only:0", "item": "c-dump-only", "author": first_uid},
                {"id": "lw:other:0", "item": "other", "author": "not-in-people"},
            ]
            gap_rows, edits = cand.lw_gaps(root, dump_units)

        first_row = next(r for r in gap_rows if r["person"] == first_name)
        self.assertEqual(
            first_row,
            {
                "site": "lw",
                "person": first_name,
                "dump": 2,
                "api": 2,
                "both": 1,
                "only_dump": 1,
                "only_api": 1,
                "text_differs": "",
            },
        )
        self.assertEqual(
            edits,
            [
                {
                    "site": "lw",
                    "item": "p-both",
                    "person": first_uid,
                    "in_api": 1,
                    "text_same": "",
                    "version": "1.2.0",
                    "edited_after_hours": 2.5,
                },
                {
                    "site": "lw",
                    "item": "c-dump-only",
                    "person": first_uid,
                    "in_api": 0,
                    "text_same": "",
                    "version": "",
                    "edited_after_hours": "",
                },
            ],
        )


class BatchesTest(unittest.TestCase):
    def test_sources_and_eligible(self):
        batches = _load_module("batches")
        with mock.patch.dict(os.environ, {}, clear=True):
            self.assertEqual(
                batches.sources(), (["manifold", "polymarket", "kalshi"], False)
            )
        with mock.patch.dict(
            os.environ, {"METACULUS_TOKEN": "tok", "FRED_API_KEY": "key"}, clear=True
        ):
            self.assertEqual(
                batches.sources(),
                (["manifold", "polymarket", "kalshi", "metaculus"], True),
            )
        self.assertTrue(
            batches.eligible(
                {"stated": True, "made": "2010-01-01", "macro": False},
                "2020-06-01",
                False,
            )
        )
        self.assertTrue(
            batches.eligible(
                {"stated": False, "made": "2021-01-01", "macro": False},
                "2020-06-01",
                False,
            )
        )
        self.assertFalse(
            batches.eligible(
                {"stated": False, "made": "2010-01-01", "macro": True},
                "2020-06-01",
                False,
            )
        )
        self.assertTrue(
            batches.eligible(
                {"stated": False, "made": "2010-01-01", "macro": True},
                "2020-06-01",
                True,
            )
        )

    def test_recall_sample_excludes_candidates_and_prediction_threads(self):
        fake_duckdb = types.ModuleType("duckdb")

        class _FakeCon:
            def execute(self, _sql):
                return self

            def fetchall(self):
                return [
                    (1, "wmf", "2019-01-01T00:00:00Z", "<p>Plain comment here.</p>"),
                    (2, "wmf", "2019-01-02T00:00:00Z", "<p>I predict 70% chance.</p>"),
                ]

        fake_duckdb.connect = lambda: _FakeCon()
        fake_pq = types.ModuleType("pyarrow.parquet")
        fake_pq.ParquetFile = _FakeParquetFile
        batches = _load_module("batches", fake_duckdb=fake_duckdb, fake_pq=fake_pq)

        first_uid = batches.LW_PEOPLE[0][1]
        _FakeParquetFile.rows_by_path = {
            "part0.parquet": [
                [
                    {
                        "post": {"title": "Predictions 2021"},
                        "comments": [
                            {
                                "_id": "skip-thread",
                                "user": {"_id": first_uid},
                                "postedAt": "2021-01-01T00:00:00Z",
                                "htmlBody": "<p>Plain in prediction thread.</p>",
                                "pageUrl": "https://lw.invalid/skip",
                            }
                        ],
                    },
                    {
                        "post": {"title": "Regular Discussion"},
                        "comments": [
                            {
                                "_id": "lw-keep",
                                "user": {"_id": first_uid},
                                "postedAt": "2021-02-01T00:00:00Z",
                                "htmlBody": "<p>" + "x" * 1500 + "</p>",
                                "pageUrl": "https://lw.invalid/keep",
                            },
                            {
                                "_id": "lw-cand",
                                "user": {"_id": first_uid},
                                "postedAt": "2021-02-02T00:00:00Z",
                                "htmlBody": "<p>I predict this is excluded.</p>",
                                "pageUrl": "https://lw.invalid/cand",
                            },
                            {
                                "_id": "lw-del",
                                "deleted": True,
                                "user": {"_id": first_uid},
                                "postedAt": "2021-02-03T00:00:00Z",
                                "htmlBody": "<p>Deleted.</p>",
                            },
                        ],
                    },
                ]
            ]
        }

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            raw = root / "lw-dump" / "data" / "raw"
            raw.mkdir(parents=True)
            (raw / "part0.parquet").write_bytes(b"")
            got = batches.recall_sample(root, random.Random(42))

        self.assertEqual([r["id"] for r in got], ["hn:1:recall", "lw:lw-keep:recall"])
        self.assertEqual(got[0]["text"], "Plain comment here.")
        self.assertEqual(len(got[1]["text"]), 1200)
        self.assertEqual(got[1]["title"], "Regular Discussion")


if __name__ == "__main__":
    unittest.main()
