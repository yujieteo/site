"""Run with python -m unittest discover -s scripts/prices."""

import contextlib
import csv
import io
import math
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import passthrough


class StackUnitsTest(unittest.TestCase):
    def stack(self, rows, trade=None, good="milk", hs="0401", kind="plain"):
        picks = [
            {"day": "2026-11-19", "good": good, "kind": kind, **row} for row in rows
        ]
        with patch.multiple(
            passthrough,
            STACK={good: (hs, good, kind)},
            shelf_rows=lambda: picks,
            load_fx=lambda: {},
            load_comtrade=lambda _: {(hs, 0): {1: 2.0}} if trade is None else trade,
        ):
            return list(
                csv.DictReader(io.StringIO(passthrough.stack_table()), delimiter="\t")
            )

    @staticmethod
    def values(row):
        return (
            row["unit"],
            row["shelf_products"],
            row["shelf_sgd_per_unit"],
            row["import_share_%"],
        )

    def test_litres_keep_the_shelf_price_but_do_not_report_a_ratio(self):
        (row,) = self.stack([{"unit": "L", "perUnit": "4"}])
        self.assertEqual(self.values(row), ("L", "1", "4.00", "nan"))

    def test_litres_and_kilograms_get_separate_medians(self):
        rows = self.stack(
            [
                {"unit": "L", "perUnit": "4"},
                {"unit": "kg", "perUnit": "5"},
                {"unit": "kg", "perUnit": "7"},
            ]
        )
        self.assertEqual(
            [self.values(row) for row in rows],
            [
                ("kg", "2", "6.00", "33"),
                ("L", "1", "4.00", "nan"),
            ],
        )

    def test_kilogram_price_stays_visible_without_import_data(self):
        (row,) = self.stack([{"unit": "kg", "perUnit": "4"}], trade={})
        self.assertEqual(self.values(row), ("kg", "1", "4.00", "nan"))

    def test_existing_egg_gram_conversion_still_compares_kilograms(self):
        (row,) = self.stack(
            [{"unit": "egg", "pack": "500 g", "name": "Eggs", "paid": "3"}],
            good="eggs",
            hs="0407",
            kind="caged",
        )
        self.assertEqual(self.values(row), ("kg", "1", "6.00", "33"))

    def test_no_matching_shelf_rows_produces_a_placeholder(self):
        (row,) = self.stack([{"kind": "flavoured", "unit": "L", "perUnit": "4"}])
        self.assertEqual(self.values(row), ("", "0", "nan", "nan"))


def _synthetic_series(start=(2015, 1), count=141):
    """Build deterministic monthly CPI and strongly predictive upstream cost series."""
    start_k = passthrough.mi(*start)
    # Periodic signal in upstream cost so 6m/12m changes predict 3m & 12m price moves cleanly
    cost_raw = {
        start_k + i: math.exp(0.002 * i + 0.15 * math.sin(i / 5.0))
        for i in range(count)
    }
    # Price responds to upstream cost 3 months prior (so known at delay 1m)
    price = {
        start_k + i: 100.0
        * math.exp(
            0.001 * i + 0.12 * math.sin((i - 3) / 5.0) + 0.01 * math.cos(i / 2.3)
        )
        for i in range(count)
    }
    # Flat noisy cost that should not beat baseline
    flat_cost = {
        start_k + i: 50.0 * math.exp(0.05 * math.sin(i * 1.7)) for i in range(count)
    }
    return price, cost_raw, flat_cost


class MainAndForecastCallsTest(unittest.TestCase):
    def test_forecast_calls_baseline_cost_and_electricity_tariff_override(self):
        # End at 2026-09 (Q3 2026 -> +3m is 2026-12 Q4 2026, both in TARIFF)
        price, cost_raw, _ = _synthetic_series(start=(2015, 1), count=141)
        self.assertEqual(passthrough.month_name(max(price)), "2026-09")
        cost_log, _ = passthrough.composite([(cost_raw, 1)])

        models = {
            "coffee": passthrough.ModelChoice(
                "1.01.10.2", price, cost_log, "A", "world-a"
            ),
            "milk": passthrough.ModelChoice("1.01.4.1", price),
            "electricity": passthrough.ModelChoice("1.03.2.3", price),
        }
        calls_text = passthrough.forecast_calls(models, "2026-11-25")
        rows = [line.split("\t") for line in calls_text.strip().splitlines()]
        self.assertEqual(len(rows), 6)
        by_id = {r[0]: r for r in rows}

        # Coffee uses fitted world-a model
        self.assertIn("model=world-a", by_id["coffee-2026-12"])
        self.assertIn("made=2026-11-25", by_id["coffee-2026-12"])
        self.assertIn("series=1.01.10.2", by_id["coffee-2026-12"])
        # Milk uses baseline
        self.assertIn("model=baseline", by_id["milk-2026-12"])
        self.assertIn("model=baseline", by_id["milk-2027-09"])
        # Electricity at +3m (2026-09 Q3 -> 2026-12 Q4) uses tariff override (negative step: 31.91 -> 28.59)
        elec_3m = by_id["electricity-2026-12"]
        self.assertIn("model=tariff", elec_3m)
        low_3m = float(elec_3m[5].split("=")[1])
        mid_3m = float(elec_3m[6].split("=")[1])
        high_3m = float(elec_3m[7].split("=")[1])
        self.assertLess(low_3m, mid_3m)
        self.assertLess(mid_3m, high_3m)
        # Electricity at +12m (2027-09 Q3) is not in TARIFF -> falls back to baseline
        self.assertIn("model=baseline", by_id["electricity-2027-09"])

    def test_main_runs_goods_writes_tsvs_and_validates_made_date(self):
        price, good_cost, flat_cost = _synthetic_series(start=(2015, 1), count=141)
        # Stale import series ends > 6 months before max(price) and must be skipped
        stale_import = {k: v for k, v in good_cost.items() if k <= max(price) - 10}
        goods = {
            "coffee": passthrough.GoodSpec(
                "1.01.10.2",
                (
                    passthrough.DriverSpec("wb", "Coffee, Robusta", 1),
                    passthrough.DriverSpec("ct", "0901", 3, partner=0),
                ),
            ),
            "hawker food": passthrough.GoodSpec(
                "1.11.3.1", (passthrough.DriverSpec("cpi", "1.01", 1),)
            ),
            "milk": passthrough.GoodSpec(
                "1.01.4.1", (passthrough.DriverSpec("ct", "0401", 3, partner=0),)
            ),
        }
        cpi = {
            "1.01.10.2": price,
            "1.11.3.1": price,
            "1.01.4.1": price,
            "1.01": flat_cost,
        }
        pink = {"Coffee, Robusta": good_cost}
        trade = {("0901", 0): good_cost, ("0401", 0): stale_import}

        with tempfile.TemporaryDirectory() as tmp:
            out_dir = Path(tmp) / "results"
            stdout = io.StringIO()
            with (
                patch.multiple(
                    passthrough,
                    GOODS=goods,
                    load_fx=lambda: {},
                    load_cpi=lambda: cpi,
                    load_pink=lambda _: pink,
                    load_comtrade=lambda _: trade,
                ),
                patch.object(
                    sys,
                    "argv",
                    [
                        "passthrough.py",
                        "--out",
                        str(out_dir),
                        "--made",
                        "2026-11-25",
                    ],
                ),
                contextlib.redirect_stdout(stdout),
            ):
                passthrough.main()

            with (out_dir / "passthrough.tsv").open() as f:
                pt_rows = list(csv.DictReader(f, delimiter="\t"))
            # coffee: world (A,B) + import (A,B) x 2 horizons = 8 rows; hawker food: world (A,B) x 2 = 4; milk: stale import skipped = 0
            self.assertEqual(len(pt_rows), 12)
            self.assertTrue(
                any(
                    r["good"] == "coffee" and r["windows"] == "import A"
                    for r in pt_rows
                )
            )
            self.assertFalse(any(r["good"] == "milk" for r in pt_rows))

            calls_lines = (out_dir / "calls.tsv").read_text().strip().splitlines()
            # 3 goods x 2 horizons = 6 calls
            self.assertEqual(len(calls_lines), 6)
            self.assertTrue(all("made=2026-11-25" in line for line in calls_lines))
            # Milk had no kept driver -> baseline
            milk_calls = [line for line in calls_lines if line.startswith("milk-")]
            self.assertTrue(all("model=baseline" in line for line in milk_calls))

        with patch.object(sys, "argv", ["passthrough.py", "--made", "not-a-date"]):
            with self.assertRaises(ValueError):
                passthrough.main()
