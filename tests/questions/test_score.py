"""Run with python -m unittest discover -s tests/questions."""

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


HERE = Path(__file__).resolve().parent
URL = "https://example.invalid/Page?version=1"


class ScoreSourceTest(unittest.TestCase):
    def test_source_fetched_requires_a_matching_success(self):
        question = {
            "id": "sample-q",
            "answer": "42",
            "kind": "integer",
            "as_of": "2026-11-01",
        }
        prefix = f"ANSWER: {question['answer']}\n"
        if question["as_of"]:
            prefix += f"AS_OF: {question['as_of']}\n"
        cases = (
            ("match", f"SOURCE: {URL}", URL, 200, "1/1"),
            (
                "fragment",
                "Source: HTTPS://EXAMPLE.INVALID/Page?version=1#heading",
                URL,
                206,
                "1/1",
            ),
            (
                "other-page",
                f"SOURCE: {URL}",
                URL.replace("/Page", "/Other"),
                200,
                "0/1",
            ),
            ("path-case", f"SOURCE: {URL}", URL.replace("/Page", "/page"), 200, "0/1"),
            (
                "query",
                f"SOURCE: {URL}",
                URL.replace("version=1", "version=2"),
                200,
                "0/1",
            ),
            ("failed", f"SOURCE: {URL}", URL, 404, "0/1"),
            ("refused", f"SOURCE: {URL}", URL, "refused", "0/1"),
            ("missing", "", URL, 200, "0/1"),
            ("blank", f"SOURCE:\n{URL}", URL, 200, "0/1"),
            ("malformed", "SOURCE: https://[invalid", URL, 200, "0/1"),
        )
        with tempfile.TemporaryDirectory() as tmp:
            run = Path(tmp) / "sample" / "rows.jsonl"
            run.parent.mkdir()
            rows = [
                {
                    "id": question["id"],
                    "label": "sample",
                    "vendor": "mock",
                    "model": name,
                    "reply": prefix + source,
                    "fetches": [{"url": url, "status": status, "bytes": 10}],
                }
                for name, source, url, status, _ in cases
            ]
            qfile = Path(tmp) / "questions.jsonl"
            qfile.write_text(json.dumps(question) + "\n")
            run.write_text("".join(json.dumps(row) + "\n" for row in rows))
            result = subprocess.check_output(
                [sys.executable, "-I", str(HERE / "score.py"), tmp, str(qfile)],
                text=True,
            )
        self.assertIn("source fetched", result.splitlines()[0])
        scored = {
            cols[2]: cols
            for row in result.splitlines()
            if row.startswith("sample ")
            for cols in [row.split()]
        }
        for name, _, _, _, expected in cases:
            with self.subTest(name=name):
                self.assertEqual(scored[name][-1], expected)
                self.assertEqual(scored[name][4], "100%")
                self.assertEqual(scored[name][8], "1/1" if question["as_of"] else "-")


class ScoreMainTest(unittest.TestCase):
    def test_aggregates_kinds_errors_dates_usage_and_unknown_ids(self):
        questions = [
            {"id": "q-num", "answer": "12.5", "kind": "number", "as_of": "2026-10"},
            {"id": "q-date", "answer": "2026-09-15", "kind": "date", "as_of": ""},
            {
                "id": "q-text",
                "answer": "Tampines",
                "kind": "text",
                "as_of": "2026-10-01",
            },
        ]
        rows = [
            {
                "id": "q-num",
                "label": "runA",
                "vendor": "acme",
                "model": "m1",
                "reply": f"ANSWER: 12.50\nAS_OF: 2026-10-12\nSOURCE: {URL}",
                "fetches": [
                    {"url": URL, "status": 200, "bytes": 1500, "sha256": "aaa"}
                ],
                "usage": {"input": 300},
                "error": None,
            },
            {
                "id": "q-date",
                "label": "runA",
                "vendor": "acme",
                "model": "m1",
                "reply": "ANSWER: 2026-09-15T00:00Z\nSOURCE: https://example.invalid/other",
                "fetches": [
                    {
                        "url": "https://example.invalid/other",
                        "status": 200,
                        "bytes": 500,
                    },
                    {"url": "https://example.invalid/x", "status": 404, "bytes": 1000},
                ],
                "usage": {"input": 600},
                "error": "timeout",
            },
            {
                "id": "q-text",
                "label": "runA",
                "vendor": "acme",
                "model": "m1",
                "reply": "ANSWER: tampines.\nAS_OF: 2025-01-01\nSOURCE: https://example.invalid/miss",
                "fetches": [],
                "usage": None,
                "error": None,
            },
            {
                "id": "unknown-id",
                "label": "runA",
                "vendor": "acme",
                "model": "m1",
                "reply": "ANSWER: ignored",
                "fetches": [{"url": URL, "status": 200, "bytes": 99999}],
                "usage": {"input": 99999},
                "error": "ignored",
            },
            {
                "id": "q-date",
                "label": "runB",
                "vendor": "beta",
                "model": "m2",
                "reply": "ANSWER: 2020-01-01",
                "fetches": [],
                "error": None,
            },
        ]
        with tempfile.TemporaryDirectory() as tmp:
            run_path = Path(tmp) / "runA" / "m1.jsonl"
            run_path.parent.mkdir()
            run_path.write_text("".join(json.dumps(r) + "\n" for r in rows))
            qfile = Path(tmp) / "questions.jsonl"
            qfile.write_text("".join(json.dumps(q) + "\n" for q in questions))
            result = subprocess.check_output(
                [sys.executable, "-I", str(HERE / "score.py"), tmp, str(qfile)],
                text=True,
            )

        lines = result.splitlines()
        run_a = next(ln for ln in lines if ln.startswith("runA ")).split()
        run_b = next(ln for ln in lines if ln.startswith("runB ")).split()
        # label vendor model n exact fetch/q kB/q o200k/q date_cited in_tok/q errors source_fetched
        self.assertEqual(
            run_a,
            [
                "runA",
                "acme",
                "m1",
                "3",
                "100%",
                "1.0",
                "1.0",
                "n/a",
                "1/2",
                "300",
                "1",
                "2/3",
            ],
        )
        self.assertEqual(
            run_b,
            ["runB", "beta", "m2", "1", "0%", "0.0", "0.0", "0", "-", "0", "0", "0/1"],
        )

    def test_token_counting_with_encoder_and_missing_body(self):
        import importlib.util
        import io
        from contextlib import redirect_stdout
        from unittest import mock

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            bodies = root / "bodies"
            bodies.mkdir()
            (bodies / "sha-ok").write_text("hello world")
            qfile = root / "questions.jsonl"
            qfile.write_text(
                json.dumps({"id": "q1", "answer": "yes", "kind": "text", "as_of": ""})
                + "\n"
            )
            run_dir = root / "grp"
            run_dir.mkdir()
            (run_dir / "a.jsonl").write_text(
                "\n".join(
                    [
                        json.dumps(
                            {
                                "id": "q1",
                                "label": "grp",
                                "vendor": "v",
                                "model": "present",
                                "reply": "ANSWER: yes",
                                "fetches": [
                                    {
                                        "url": URL,
                                        "status": 200,
                                        "bytes": 11,
                                        "sha256": "sha-ok",
                                    }
                                ],
                            }
                        ),
                        json.dumps(
                            {
                                "id": "q1",
                                "label": "grp",
                                "vendor": "v",
                                "model": "missing",
                                "reply": "ANSWER: yes",
                                "fetches": [
                                    {
                                        "url": URL,
                                        "status": 200,
                                        "bytes": 11,
                                        "sha256": "sha-gone",
                                    }
                                ],
                            }
                        ),
                    ]
                )
                + "\n"
            )

            class FakeEnc:
                def encode(self, text):
                    return text.split()

            spec = importlib.util.spec_from_file_location(
                "score_mod_test", HERE / "score.py"
            )
            mod = importlib.util.module_from_spec(spec)
            with mock.patch.object(sys, "argv", ["score.py", str(root), str(qfile)]):
                spec.loader.exec_module(mod)
            mod.enc = FakeEnc()
            mod.token_cache.clear()
            buf = io.StringIO()
            with redirect_stdout(buf):
                mod.main()

        lines = buf.getvalue().splitlines()
        present = next(ln for ln in lines if "present" in ln).split()
        missing = next(ln for ln in lines if "missing" in ln).split()
        self.assertEqual(present[7], "2")
        self.assertEqual(missing[7], "n/a")
        self.assertNotIn("tiktoken is not installed", buf.getvalue())
