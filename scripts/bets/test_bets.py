"""Characterization tests for scripts/bets/bets.py record() validation and ledger writing."""

import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))
import bets


class RecordTests(unittest.TestCase):
    def _run_record(self, proposals, *, market_fn, item_fn, price_fn, archive_fn):
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            ledger = tmp_path / "forecasts.tsv"
            prop_path = tmp_path / "props.jsonl"
            prop_path.write_text("".join(json.dumps(p) + "\n" for p in proposals))
            with (
                mock.patch.object(bets, "LEDGER", ledger),
                mock.patch.object(bets, "market", side_effect=market_fn),
                mock.patch.object(bets, "item", side_effect=item_fn),
                mock.patch.object(bets, "price", side_effect=price_fn),
                mock.patch.object(bets, "archive", side_effect=archive_fn),
            ):
                bets.record(prop_path)
            lines = [
                line
                for line in ledger.read_text(encoding="utf-8").splitlines()
                if line and not line.startswith("#")
            ]
            skipped = [
                json.loads(line)
                for line in (tmp_path / "props.skipped.jsonl").read_text().splitlines()
                if line.strip()
            ]
            return lines, skipped

    def test_record_valid_open_and_resolved_plus_skips(self):
        made = 1_735_689_600  # 2025-01-01T00:00:00Z
        close = made + 30 * 86400
        resolved = made + 10 * 86400

        markets = {
            "https://manifold.markets/u/open-q": {
                "platform": "manifold",
                "key": "k1",
                "question": "Will <thing> happen?",
                "close": close,
                "resolution": None,
                "resolved_at": 0,
                "url": "https://manifold.markets/u/open-q",
            },
            "https://manifold.markets/u/res-q": {
                "platform": "manifold",
                "key": "k2",
                "question": "Resolved question",
                "close": close,
                "resolution": "yes",
                "resolved_at": resolved,
                "url": "https://manifold.markets/u/res-q",
            },
            "https://manifold.markets/u/no-close": {
                "platform": "manifold",
                "key": "k3",
                "question": "No close date",
                "close": 0,
                "resolution": None,
                "resolved_at": 0,
                "url": "https://manifold.markets/u/no-close",
            },
            "https://manifold.markets/u/no-res-date": {
                "platform": "manifold",
                "key": "k4",
                "question": "No resolution date",
                "close": close,
                "resolution": "yes",
                "resolved_at": 0,
                "url": "https://manifold.markets/u/no-res-date",
            },
            "https://manifold.markets/u/closed-early": {
                "platform": "manifold",
                "key": "k5",
                "question": "Closed before post",
                "close": made - 10,
                "resolution": None,
                "resolved_at": 0,
                "url": "https://manifold.markets/u/closed-early",
            },
            "https://manifold.markets/u/resolved-early": {
                "platform": "manifold",
                "key": "k6",
                "question": "Resolved before post",
                "close": close,
                "resolution": "no",
                "resolved_at": made - 10,
                "url": "https://manifold.markets/u/resolved-early",
            },
        }
        items = {
            "https://news.ycombinator.com/item?id=1": {
                "by": "wmf",
                "html": "<p>I think 70% chance yes and also side no.</p>",
                "made": made,
                "edited": None,
            },
            "https://news.ycombinator.com/item?id=2": {
                "by": "unknown_user",
                "html": "<p>I think 70% chance yes.</p>",
                "made": made,
                "edited": None,
            },
        }

        def price_fn(m, t):
            if m["key"] == "k_noprice":
                return None
            return (0.45, t - 60)

        markets["https://manifold.markets/u/no-price"] = {
            "platform": "manifold",
            "key": "k_noprice",
            "question": "No price",
            "close": close,
            "resolution": None,
            "resolved_at": 0,
            "url": "https://manifold.markets/u/no-price",
        }

        proposals = [
            # Valid open bet with stated p
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "I think 70% chance yes",
                "market": "https://manifold.markets/u/open-q",
                "p": 0.7,
                "side": None,
            },
            # Duplicate bet_id -> silently skipped (not added to skipped.jsonl)
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "I think 70% chance yes",
                "market": "https://manifold.markets/u/open-q",
                "p": 0.7,
                "side": None,
            },
            # Valid resolved bet with side
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "side no.",
                "market": "https://manifold.markets/u/res-q",
                "p": None,
                "side": "no",
            },
            # Skipped: grading URL
            {
                "by": "wmf",
                "url": "https://www.lesswrong.com/posts/abc/grading-2024",
                "quote": "x",
                "market": "https://manifold.markets/u/open-q",
                "p": 0.5,
            },
            # Skipped: non-binary / missing market
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "I think 70% chance yes",
                "market": "https://manifold.markets/u/missing",
                "p": 0.5,
            },
            # Skipped: unranked author
            {
                "by": "unknown_user",
                "url": "https://news.ycombinator.com/item?id=2",
                "quote": "I think 70% chance yes.",
                "market": "https://manifold.markets/u/open-q",
                "p": 0.5,
            },
            # Skipped: quote not in text
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "nonexistent quote",
                "market": "https://manifold.markets/u/no-close",
                "p": 0.5,
            },
            # Skipped: market closed before item
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "I think 70% chance yes",
                "market": "https://manifold.markets/u/closed-early",
                "p": 0.5,
            },
            # Skipped: market resolved before item
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "I think 70% chance yes",
                "market": "https://manifold.markets/u/resolved-early",
                "p": 0.5,
            },
            # Skipped: neither p nor side
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "I think 70% chance yes",
                "market": "https://manifold.markets/u/no-close",
                "p": None,
                "side": None,
            },
            # Skipped: no price that day
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "I think 70% chance yes",
                "market": "https://manifold.markets/u/no-price",
                "p": 0.6,
            },
            # Skipped: no resolution date
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "I think 70% chance yes",
                "market": "https://manifold.markets/u/no-res-date",
                "p": 0.6,
            },
            # Skipped: no close date
            {
                "by": "wmf",
                "url": "https://news.ycombinator.com/item?id=1",
                "quote": "I think 70% chance yes",
                "market": "https://manifold.markets/u/no-close",
                "p": 0.6,
            },
        ]

        lines, skipped = self._run_record(
            proposals,
            market_fn=lambda u: markets.get(u),
            item_fn=lambda u: items[u],
            price_fn=price_fn,
            archive_fn=lambda u, _m: f"https://web.archive.org/web/20250101000000/{u}",
        )

        self.assertEqual(len(lines), 2)
        head1, f1 = bets.fields_of(lines[0])
        self.assertEqual(head1[2], "I think 70% chance yes")
        self.assertEqual(f1["by"], "wmf")
        self.assertEqual(f1["p"], "0.7")
        self.assertEqual(f1["claim"], "Will ‹thing› happen?")
        self.assertEqual(f1["outcome"], "open")

        head2, f2 = bets.fields_of(lines[1])
        self.assertEqual(head2[2], "side no.")
        self.assertEqual(f2["side"], "no")
        self.assertEqual(f2["outcome"], "yes")
        self.assertEqual(f2["settled"], "2025-01-11")
        self.assertEqual(f2["evidence"], "https://manifold.markets/u/res-q")

        reasons = [s["why"] for s in skipped]
        self.assertEqual(
            reasons,
            [
                "the item grades earlier predictions",
                "not a binary Manifold or Polymarket market",
                "proposal must name the ranked author of the item",
                "quote not in the text",
                "market closed before the item",
                "market resolved before the item",
                "neither a stated probability nor a side",
                "no price that day",
                "market has no resolution date",
                "market has no close date",
            ],
        )


if __name__ == "__main__":
    unittest.main()
