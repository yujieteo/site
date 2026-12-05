"""Characterization tests for singapore-food parse.main and sample_check.texts."""

from __future__ import annotations

import importlib.util
import io
import json
import sys
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest import mock

HERE = Path(__file__).resolve().parent


def _load(name: str):
    if str(HERE) not in sys.path:
        sys.path.insert(0, str(HERE))
    spec = importlib.util.spec_from_file_location(f"sgfood_{name}", HERE / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class _SyncPool:
    def __init__(self, _n):
        pass

    def __enter__(self):
        return self

    def __exit__(self, *_exc):
        return False

    def imap(self, fn, iterable, chunksize=1):
        return (fn(item) for item in iterable)


class ParseMainTest(unittest.TestCase):
    def test_main_handles_page_api_and_missing_outlets(self):
        parse = _load("parse")
        article_body = (
            "<h3>1. Meat N' Chill</h3>"
            "<p>Order the <b>Angus Ribeye ($36++)</b>.</p>"
            "<p>Address: 805 Bukit Timah Road, #01-04, Singapore 279883</p>"
        )
        article_html = f"<html><body><article>{article_body}</article></body></html>"
        api_html = (
            "<h3>1. Tip Top Western</h3>"
            "<p>Try <b>Fish &amp; Chips ($8)</b>.</p>"
            "<p>Address: 84 Marine Parade Central, #01-22, Singapore 440084</p>"
        )

        with tempfile.TemporaryDirectory() as tmp:
            cache = Path(tmp)
            (cache / "urls").mkdir()
            (cache / "posts").mkdir()
            (cache / "pages").mkdir()

            page_url = "https://www.misstamchiak.com/best-western/"
            missing_url = "https://www.misstamchiak.com/missing/"
            (cache / "urls" / "misstamchiak.tsv").write_text(
                f"url\n{page_url}\n{missing_url}\n"
            )
            page_file = cache / "pages" / "page1.html"
            page_file.write_text(article_html)

            (cache / "posts" / "eatbook.jsonl").write_text(
                "\n".join(
                    [
                        json.dumps(
                            {
                                "url": "https://eatbook.sg/tip-top/",
                                "date": "2025-06-01",
                                "modified": "2025-06-02",
                                "title": "10 Best Western Stalls",
                                "html": api_html,
                            }
                        ),
                        json.dumps(
                            {
                                "url": "https://eatbook.sg/too-old/",
                                "date": "2020-01-01",
                                "modified": "2020-01-01",
                                "title": "Old Post",
                                "html": api_html,
                            }
                        ),
                    ]
                )
                + "\n"
            )

            def fake_path_of(url: str) -> Path:
                return page_file if url == page_url else cache / "pages" / "absent.html"

            buf = io.StringIO()
            with (
                mock.patch.object(parse, "CACHE", cache),
                mock.patch.object(parse, "Pool", _SyncPool),
                mock.patch.object(parse, "path_of", side_effect=fake_path_of),
                mock.patch.object(
                    parse,
                    "page_body",
                    return_value=(
                        "10 Best Western Stalls",
                        "2025-05-01",
                        "2025-05-01",
                        article_body,
                    ),
                ),
                mock.patch.object(
                    sys, "argv", ["parse.py", "misstamchiak", "eatbook", "honeycombers"]
                ),
                redirect_stdout(buf),
            ):
                parse.main()

            mtc_lines = (
                (cache / "parsed" / "misstamchiak.jsonl").read_text().splitlines()
            )
            eb_lines = (cache / "parsed" / "eatbook.jsonl").read_text().splitlines()

        self.assertEqual(len(mtc_lines), 1)
        self.assertEqual(json.loads(mtc_lines[0])["items"][0]["name"], "Meat N' Chill")
        self.assertEqual(len(eb_lines), 1)
        self.assertEqual(json.loads(eb_lines[0])["items"][0]["name"], "Tip Top Western")
        output = buf.getvalue().splitlines()
        self.assertEqual(
            output,
            [
                "misstamchiak: 1 articles in the window, 1 with a place, 1 place mentions, 1 price rows",
                "eatbook: 1 articles in the window, 1 with a place, 1 place mentions, 1 price rows",
                "honeycombers: no downloaded articles",
            ],
        )


class SampleCheckTextsTest(unittest.TestCase):
    def test_texts_handles_api_sethlui_and_page_outlets(self):
        sample_check = _load("sample_check")
        with tempfile.TemporaryDirectory() as tmp:
            cache = Path(tmp)
            (cache / "posts").mkdir()
            (cache / "posts" / "eatbook.jsonl").write_text(
                "\n".join(
                    [
                        json.dumps(
                            {
                                "url": "https://eatbook.sg/a/",
                                "html": "<p>Eatbook body</p>",
                            }
                        ),
                        json.dumps(
                            {
                                "url": "https://eatbook.sg/ignored/",
                                "html": "<p>Not wanted</p>",
                            }
                        ),
                    ]
                )
                + "\n"
            )
            (cache / "posts" / "sethlui.jsonl").write_text(
                json.dumps(
                    {
                        "url": "https://sethlui.com/b/",
                        "html": "<p>Seth Lui body</p>",
                    }
                )
                + "\n"
            )
            page_file = cache / "page.html"
            page_file.write_text(
                "<html><body><article><p>Page outlet body</p></article></body></html>"
            )

            def fake_path_of(url: str) -> Path:
                if url == "https://www.misstamchiak.com/c/":
                    return page_file
                return cache / "missing.html"

            with (
                mock.patch.object(sample_check, "CACHE", cache),
                mock.patch.object(sample_check, "path_of", side_effect=fake_path_of),
                mock.patch.object(
                    sample_check.parse,
                    "page_body",
                    return_value=("", "", "", "<p>Page outlet body</p>"),
                ),
                mock.patch.object(
                    sample_check.parse,
                    "page_addresses",
                    return_value=[{"line": "10 Road, Singapore 123456"}],
                ),
            ):
                got = sample_check.texts(
                    {
                        "https://eatbook.sg/a/": "Eatbook",
                        "https://sethlui.com/b/": "Seth Lui",
                        "https://www.misstamchiak.com/c/": "Miss Tam Chiak",
                        "https://www.misstamchiak.com/missing/": "Miss Tam Chiak",
                    }
                )

        self.assertEqual(
            got,
            {
                "https://eatbook.sg/a/": "Eatbook body",
                "https://sethlui.com/b/": "Seth Lui body\n10 Road, Singapore 123456",
                "https://www.misstamchiak.com/c/": "Page outlet body",
            },
        )


if __name__ == "__main__":
    unittest.main()
