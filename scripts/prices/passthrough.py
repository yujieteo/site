# /// script
# requires-python = ">=3.12"
# dependencies = ["openpyxl>=3.1", "numpy>=2"]
# ///
"""Does an upstream cost tell us where a Singapore price is going, better than the price itself does?

    uv run scripts/prices/passthrough.py [--out scripts/prices/results] [--made YYYY-MM-DD]

For each good it takes the CPI item from SingStat and one or more upstream costs in S$: a world commodity
price from the World Bank Pink Sheet times the exchange rate, or Singapore's own import value per kg from
UN Comtrade. Then it backtests two forecasts of the CPI item 3 and 12 months ahead, standing at each month
from January 2020 and using only data known then:

  baseline  today's level plus half the item's usual monthly drift, the winner in the post
  cost      the baseline, plus a correction fitted on past months: how much of the cost's change over each
            window of past months later showed up in the price. Two sets of windows are tried, and both are
            reported. A: 0-6 and 6-12 months back. B: A plus 12-18 months back, added after A's run showed
            coffee, chicken and bread line up with costs 15 to 18 months earlier.

It also writes a call for each good in the form of notes/calls.tsv. Each call has made=, the day it was made:
today in Singapore, or the day given with --made.

The error is the mean absolute miss in percent, as in the post. A cost signal is kept only if it beats the
baseline at both 3 and 12 months. The script also reports, on the full sample, the long-run pass-through
(the sum of the two fitted weights) and the lag at which cost and price changes line up best.

Data published after a month is not visible at that month: SingStat CPI comes out about 3 weeks after the
month ends, the Pink Sheet early in the next month, Comtrade some months later. So a cost of month t is
used only from month t + its delay.
"""

from collections.abc import Sequence
from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone
import gzip
import json
import math
import os
from pathlib import Path
import re
import sys
from typing import Literal

import numpy as np
import openpyxl

PRICES_DIR = os.environ.get("PRICES_DIR")
ROOT = (
    Path(PRICES_DIR)
    if PRICES_DIR is not None
    else Path.home() / "data/library/sg-prices"
) / "upstream"
START_EVAL = (2020, 1)
HORIZONS = (3, 12)
MIN_TRAIN = 36


@dataclass(frozen=True)
class DriverSpec:
    source: Literal["wb", "ct", "cpi"]
    key: str
    delay: int
    partner: int = 0


@dataclass(frozen=True)
class GoodSpec:
    series: str
    drivers: tuple[DriverSpec, ...]


@dataclass(frozen=True)
class UpstreamData:
    cpi: dict[str, dict[int, float]]
    pink: dict[str, dict[int, float]]
    trade: dict[tuple[str, int], dict[int, float]]


@dataclass(frozen=True)
class BacktestResult:
    n: int
    same: float
    baseline: float
    signed_baseline: tuple[float, ...]
    n_cost: int = 0
    baseline_on_cost_months: float = math.nan
    cost: float = math.nan
    signed_cost: tuple[float, ...] = ()

    @property
    def beats_baseline(self) -> bool:
        return self.n_cost > 0 and self.cost < self.baseline_on_cost_months


@dataclass(frozen=True)
class FullSampleStats:
    passthrough: float
    best_lag: int | None
    best_r: float
    pairs: int


@dataclass(frozen=True)
class ModelChoice:
    series: str
    price: dict[int, float]
    cost: dict[int, float] | None = None
    window: str | None = None
    label: str = "baseline"
    backtests: dict[int, BacktestResult] = field(default_factory=dict)


@dataclass(frozen=True)
class ForecastInterval:
    low_log: float
    mid_log: float
    high_log: float
    model: str


@dataclass
class _TradeSum:
    value: float = 0.0
    weight: float = 0.0


@dataclass
class _DriverGroup:
    parts: list[tuple[dict[int, float], int]] = field(default_factory=list)
    names: list[str] = field(default_factory=list)


@dataclass(frozen=True)
class _BacktestRowMeta:
    good: str
    series: str
    names: tuple[str, ...]
    group: str
    spec: str
    keep: bool


@dataclass(frozen=True)
class _ForecastContext:
    good: str
    choice: ModelChoice
    lp: dict[int, float]
    origin: int
    drift: float


GOODS: dict[str, GoodSpec] = {
    "eggs": GoodSpec(
        "1.01.4.4",
        (
            DriverSpec("wb", "Maize", 1),
            DriverSpec("wb", "Soybean meal", 1),
            DriverSpec("ct", "0407", 3, partner=0),
        ),
    ),
    "rice": GoodSpec(
        "1.01.1.1",
        (
            DriverSpec("wb", "Rice, Thai 5% ", 1),
            DriverSpec("ct", "1006", 3, partner=0),
        ),
    ),
    "chicken": GoodSpec(
        "1.01.2.4",
        (
            DriverSpec("wb", "Maize", 1),
            DriverSpec("wb", "Soybean meal", 1),
            DriverSpec("wb", "Chicken **", 1),
            DriverSpec("ct", "0207", 3, partner=0),
        ),
    ),
    "fresh fish": GoodSpec(
        "1.01.3.1",
        (
            DriverSpec("ct", "0302", 3, partner=0),
            DriverSpec("wb", "Crude oil, Brent", 1),
        ),
    ),
    "coffee": GoodSpec(
        "1.01.10.2",
        (
            DriverSpec("wb", "Coffee, Robusta", 1),
            DriverSpec("wb", "Coffee, Arabica", 1),
            DriverSpec("ct", "0901", 3, partner=0),
        ),
    ),
    "cooking oil": GoodSpec(
        "1.01.5.1",
        (
            DriverSpec("wb", "Palm oil", 1),
            DriverSpec("wb", "Soybean oil", 1),
            DriverSpec("wb", "Sunflower oil", 1),
            DriverSpec("wb", "Rapeseed oil", 1),
        ),
    ),
    "milk": GoodSpec("1.01.4.1", (DriverSpec("ct", "0401", 3, partner=0),)),
    "bread": GoodSpec(
        "1.01.1.3",
        (
            DriverSpec("wb", "Wheat, US HRW", 1),
            DriverSpec("ct", "1101", 3, partner=0),
        ),
    ),
    "electricity": GoodSpec(
        "1.03.2.3",
        (
            DriverSpec("wb", "Liquefied natural gas, Japan", 1),
            DriverSpec("wb", "Crude oil, Brent", 1),
        ),
    ),
    "petrol": GoodSpec("1.06.1.5", (DriverSpec("wb", "Crude oil, Brent", 1),)),
    "hawker food": GoodSpec("1.11.3.1", (DriverSpec("cpi", "1.01", 1),)),
}
MONTHS = {
    m: i + 1
    for i, m in enumerate("Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split())
}


def newest(name: str) -> Path:
    for day in sorted((p for p in ROOT.iterdir() if p.is_dir()), reverse=True):
        if (day / name).exists():
            return day / name
    raise SystemExit(f"no {name} under {ROOT}; run bun scripts/prices/upstream.ts")


def mi(year: int, month: int) -> int:
    return year * 12 + month - 1


def load_cpi() -> dict[str, dict[int, float]]:
    out: dict[str, dict[int, float]] = {}
    for s in json.load(gzip.open(newest("singstat-M213751.json.gz"))):
        series: dict[int, float] = {}
        for c in s["columns"]:
            year, mon = c["key"].split()
            try:
                series[mi(int(year), MONTHS[mon])] = float(c["value"])
            except ValueError:
                pass
        out[s["seriesNo"]] = series
    return out


def load_fx() -> dict[int, float]:
    """S$ per US$, monthly."""
    raw = json.load(gzip.open(newest("fx-monthly.json.gz")))["SGD=X"]["chart"][
        "result"
    ][0]
    out: dict[int, float] = {}
    for t, v in zip(raw["timestamp"], raw["indicators"]["quote"][0]["close"]):
        if v:
            d = datetime.fromtimestamp(t, timezone.utc)
            out[mi(d.year, d.month)] = v
    return out


def load_pink(fx: dict[int, float]) -> dict[str, dict[int, float]]:
    ws = openpyxl.load_workbook(
        newest("worldbank-pink-sheet-monthly.xlsx"), read_only=True
    )["Monthly Prices"]
    rows = list(ws.iter_rows(values_only=True))
    head = [str(h).strip() if h else "" for h in rows[4]]
    out: dict[str, dict[int, float]] = {h: {} for h in head[1:] if h}
    for r in rows[6:]:
        if not r[0] or "M" not in str(r[0]):
            continue
        y, m = str(r[0]).split("M")
        k = mi(int(y), int(m))
        if k not in fx:
            continue
        for h, v in zip(head[1:], r[1:]):
            if h and isinstance(v, (int, float)):
                out[h][k] = v * fx[k]
    return out


def pink_column(pink: dict[str, dict[int, float]], name: str) -> dict[int, float]:
    for h in pink:
        if h.strip().startswith(name.strip()):
            return pink[h]
    raise KeyError(name)


def load_comtrade(fx: dict[int, float]) -> dict[tuple[str, int], dict[int, float]]:
    """Import value per kg in S$, by (HS code, partner)."""
    records: list[dict[str, object]] = []
    for f in (
        sorted((ROOT / "comtrade").glob("*.json.gz"))
        if (ROOT / "comtrade").exists()
        else []
    ):
        records += json.load(gzip.open(f))
    sums: dict[tuple[str, int], dict[int, _TradeSum]] = {}
    for r in records:
        net_wgt = r.get("netWgt")
        primary_val = r.get("primaryValue")
        if (
            r.get("flowCode") != "M"
            or not isinstance(net_wgt, (int, float))
            or not net_wgt
            or not isinstance(primary_val, (int, float))
            or not primary_val
        ):
            continue
        p = str(r["period"])
        k = mi(int(p[:4]), int(p[4:]))
        if k not in fx:
            continue
        cmd = str(r["cmdCode"])
        partner = int(str(r["partnerCode"]))
        cell = sums.setdefault((cmd, partner), {}).setdefault(k, _TradeSum())
        cell.value += primary_val * fx[k]
        cell.weight += net_wgt
    return {
        key: {k: cell.value / cell.weight for k, cell in s.items() if cell.weight > 0}
        for key, s in sums.items()
    }


def composite(
    drivers: Sequence[tuple[dict[int, float], int]],
) -> tuple[dict[int, float], int]:
    """Mean log level of the drivers, each shifted by its delay to the month it becomes known.
    Returns the series indexed by the month it is known, and the delay of the slowest driver."""
    known: dict[int, list[float]] = {}
    for series, delay in drivers:
        for k, v in series.items():
            if v > 0:
                known.setdefault(k + delay, []).append(math.log(v))
    full = len(drivers)
    return {k: sum(v) / full for k, v in known.items() if len(v) == full}, max(
        d for _, d in drivers
    )


WINDOWS: dict[str, tuple[int, ...]] = {"A": (0, 6, 12), "B": (0, 6, 12, 18)}


def features_at(
    cost: dict[int, float] | None, t: int, edges: tuple[int, ...]
) -> list[float] | None:
    if cost is None or any(t - e not in cost for e in edges):
        return None
    return [cost[t - a] - cost[t - b] for a, b in zip(edges, edges[1:])]


def backtest(
    price: dict[int, float],
    cost: dict[int, float] | None,
    h: int,
    edges: tuple[int, ...] = WINDOWS["A"],
) -> BacktestResult:
    months = sorted(price)
    last = months[-1]
    lp = {k: math.log(v) for k, v in price.items()}
    same_errs: list[float] = []
    base_errs: list[float] = []
    cost_errs: list[float | None] = []
    signed_base: list[float] = []
    signed_cost: list[float] = []
    for origin in range(mi(*START_EVAL), last - h + 1):
        if origin not in lp or origin + h not in lp:
            continue
        past = [k for k in months if k <= origin]
        steps = [lp[k] - lp[k - 1] for k in past if k - 1 in lp]
        drift = sum(steps) / len(steps)
        base = 0.5 * drift * h
        actual = price[origin + h]
        same_errs.append(abs(price[origin] / actual - 1))
        base_errs.append(abs(price[origin] * math.exp(base) / actual - 1))
        signed_base.append(math.log(actual / price[origin]) - base)
        if cost is None:
            continue
        X: list[list[float]] = []
        Y: list[float] = []
        for t in past:
            if t + h > origin or t + h not in lp:
                continue
            f = features_at(cost, t, edges)
            if f is None:
                continue
            X.append(f)
            Y.append(lp[t + h] - lp[t] - base)
        f = features_at(cost, origin, edges)
        if len(X) < MIN_TRAIN or f is None:
            cost_errs.append(None)
            continue
        beta, *_ = np.linalg.lstsq(np.array(X), np.array(Y), rcond=None)
        guess = base + float(np.dot(beta, f))
        cost_errs.append(abs(price[origin] * math.exp(guess) / actual - 1))
        signed_cost.append(math.log(actual / price[origin]) - guess)
    pairs = [(b, c) for b, c in zip(base_errs, cost_errs) if c is not None]
    return BacktestResult(
        n=len(base_errs),
        same=100 * sum(same_errs) / len(same_errs),
        baseline=100 * sum(base_errs) / len(base_errs),
        signed_baseline=tuple(signed_base),
        n_cost=len(pairs),
        baseline_on_cost_months=(
            100 * sum(b for b, _ in pairs) / len(pairs) if pairs else math.nan
        ),
        cost=100 * sum(c for _, c in pairs) / len(pairs) if pairs else math.nan,
        signed_cost=tuple(signed_cost),
    )


def full_sample(
    price: dict[int, float],
    cost: dict[int, float],
    h: int = 12,
    edges: tuple[int, ...] = WINDOWS["A"],
) -> FullSampleStats:
    """Long-run pass-through and best lag, on all months. Descriptive: not used to pick anything above."""
    lp = {k: math.log(v) for k, v in price.items()}
    X: list[list[float]] = []
    Y: list[float] = []
    for t in sorted(lp):
        if t + h in lp:
            f = features_at(cost, t, edges)
            if f is not None:
                X.append(f)
                Y.append(lp[t + h] - lp[t])
    beta = (
        np.linalg.lstsq(np.c_[np.ones(len(X)), np.array(X)], np.array(Y), rcond=None)[0]
        if len(X) > 24
        else [math.nan] * len(edges)
    )
    best_r = math.nan
    best_lag: int | None = None
    for lag in range(0, 19):
        a: list[float] = []
        b: list[float] = []
        for t in sorted(lp):
            if t - 12 in lp and t - lag in cost and t - lag - 12 in cost:
                a.append(lp[t] - lp[t - 12])
                b.append(cost[t - lag] - cost[t - lag - 12])
        if len(a) > 24:
            r = float(np.corrcoef(a, b)[0, 1])
            if best_lag is None or r > best_r:
                best_r, best_lag = r, lag
    return FullSampleStats(
        passthrough=float(sum(beta[1:])),
        best_lag=best_lag,
        best_r=best_r,
        pairs=len(X),
    )


def _driver_groups(
    drivers: Sequence[DriverSpec],
    price: dict[int, float],
    data: UpstreamData,
) -> dict[str, _DriverGroup]:
    # Two signals, tested apart: world prices (and, for hawker food, the grocery CPI), and Singapore's own
    # import value per kg. The first is the one planned; the second was added when its data came in.
    groups = {"world": _DriverGroup(), "import": _DriverGroup()}
    for d in drivers:
        if d.source == "wb":
            groups["world"].parts.append((pink_column(data.pink, d.key), d.delay))
            groups["world"].names.append(d.key.strip())
        elif d.source == "cpi":
            groups["world"].parts.append((data.cpi[d.key], d.delay))
            groups["world"].names.append(f"CPI {d.key} food at home")
        elif d.source == "ct":
            s = data.trade.get((d.key, d.partner))
            # Only test import values that run to within 6 months of the newest CPI month.
            if s and len(s) > 48 and max(s) >= max(price) - 6:
                groups["import"].parts.append((s, d.delay))
                groups["import"].names.append(f"HS {d.key} import value/kg")
    return groups


def _format_backtest_row(
    meta: _BacktestRowMeta,
    h: int,
    result: BacktestResult,
    desc: FullSampleStats,
) -> str:
    return "\t".join(
        str(x)
        for x in [
            meta.good,
            meta.series,
            " + ".join(meta.names),
            f"{meta.group} {meta.spec}",
            h,
            result.n,
            f"{result.same:.2f}",
            f"{result.baseline:.2f}",
            result.n_cost,
            f"{result.baseline_on_cost_months:.2f}",
            f"{result.cost:.2f}",
            "yes" if meta.keep else "no",
            f"{desc.passthrough:.2f}",
            desc.best_lag,
            f"{desc.best_r:.2f}",
        ]
    )


def _evaluate_good(
    good: str,
    good_spec: GoodSpec,
    data: UpstreamData,
) -> tuple[list[str], ModelChoice]:
    price = data.cpi[good_spec.series]
    groups = _driver_groups(good_spec.drivers, price, data)
    chosen: ModelChoice | None = None
    baseline_backtests: dict[int, BacktestResult] = {}
    lines: list[str] = []
    for group_name, group in groups.items():
        if not group.parts:
            continue
        cost, _ = composite(group.parts)
        for spec, edges in WINDOWS.items():
            desc = full_sample(price, cost, edges=edges)
            results = {h: backtest(price, cost, h, edges) for h in HORIZONS}
            if not baseline_backtests:
                baseline_backtests = results
            keep = all(r.beats_baseline for r in results.values())
            if keep and chosen is None:
                chosen = ModelChoice(
                    series=good_spec.series,
                    price=price,
                    cost=cost,
                    window=spec,
                    label=f"{group_name}-{spec}".lower(),
                    backtests=results,
                )
            meta = _BacktestRowMeta(
                good=good,
                series=good_spec.series,
                names=tuple(group.names),
                group=group_name,
                spec=spec,
                keep=keep,
            )
            lines.extend(
                _format_backtest_row(meta, h, r, desc) for h, r in results.items()
            )
    model = chosen or ModelChoice(
        series=good_spec.series,
        price=price,
        backtests=baseline_backtests,
    )
    return lines, model


def main() -> None:
    out_dir = (
        Path(sys.argv[sys.argv.index("--out") + 1]) if "--out" in sys.argv else None
    )
    made = (
        sys.argv[sys.argv.index("--made") + 1]
        if "--made" in sys.argv
        else singapore_today()
    )
    datetime.strptime(made, "%Y-%m-%d")  # stops on a date that is not YYYY-MM-DD
    fx = load_fx()
    data = UpstreamData(cpi=load_cpi(), pink=load_pink(fx), trade=load_comtrade(fx))
    lines = [
        "good\tcpi_series\tdrivers\twindows\th\tmonths\tsame_as_today\tbaseline\tcost_months\tbaseline_same_months\tcost\tkeep\tpassthrough_12m\tbest_lag\tbest_r"
    ]
    models: dict[str, ModelChoice] = {}
    for good, good_spec in GOODS.items():
        good_lines, models[good] = _evaluate_good(good, good_spec, data)
        lines.extend(good_lines)
    text = "\n".join(lines) + "\n"
    print(text)
    calls = forecast_calls(models, made)
    print(calls)
    if out_dir:
        out_dir.mkdir(parents=True, exist_ok=True)
        (out_dir / "passthrough.tsv").write_text(text)
        (out_dir / "calls.tsv").write_text(calls)


def month_name(k: int) -> str:
    return f"{k // 12}-{k % 12 + 1:02d}"


# SP Group's household tariff before GST, cents per kWh, by quarter, from its quarterly media releases:
# https://www.spgroup.com.sg/our-services/utilities/tariff-information
TARIFF = {(2026, 2): 27.27, (2026, 3): 31.91, (2026, 4): 28.59}


def tariff_quarter(k: int) -> tuple[int, int]:
    return k // 12, k % 12 // 3 + 1


def singapore_today() -> str:
    return datetime.now(timezone(timedelta(hours=8))).date().isoformat()


def _fit_cost_adjustment(
    ctx: _ForecastContext,
    h: int,
    base: float,
    edges: tuple[int, ...],
) -> float | None:
    cost = ctx.choice.cost
    f = features_at(cost, ctx.origin, edges)
    if f is None:
        return None
    X: list[list[float]] = []
    Y: list[float] = []
    for t in sorted(ctx.lp):
        ft = features_at(cost, t, edges)
        if t + h <= ctx.origin and t + h in ctx.lp and ft is not None:
            X.append(ft)
            Y.append(ctx.lp[t + h] - ctx.lp[t] - base)
    if len(X) < MIN_TRAIN:
        return None
    beta, *_ = np.linalg.lstsq(np.array(X), np.array(Y), rcond=None)
    return float(np.dot(beta, f))


def _forecast_interval(ctx: _ForecastContext, h: int) -> ForecastInterval:
    base = 0.5 * ctx.drift * h
    choice = ctx.choice
    edges = WINDOWS[choice.window] if choice.window else None
    result = choice.backtests.get(h) or backtest(
        choice.price, choice.cost, h, edges or WINDOWS["A"]
    )
    guess, misses, model = base, result.signed_baseline, "baseline"
    if edges:
        adjustment = _fit_cost_adjustment(ctx, h, base, edges)
        if adjustment is not None:
            guess += adjustment
            misses, model = result.signed_cost, choice.label
    # As in the post: the middle is the model's guess, and the range is where 80% of its past misses
    # fell, widened where needed to hold the middle.
    lo_raw, hi_raw = np.quantile(misses, [0.1, 0.9])
    lo, hi = min(float(lo_raw), 0.0), max(float(hi_raw), 0.0)
    known = tariff_quarter(ctx.origin), tariff_quarter(ctx.origin + h)
    if ctx.good == "electricity" and all(q in TARIFF for q in known):
        # The tariff for the target quarter is already set. Of a tariff change, about 65% reached the
        # CPI in July 2026 (tariff +17.0%, CPI +10.8%); the rest are households on fixed-price plans.
        # One quarter is a thin base, so the range runs from 40% to 90% of the change.
        step = math.log(TARIFF[known[1]] / TARIFF[known[0]])
        tariff_lo, tariff_hi = sorted((0.9 * step, 0.4 * step))
        return ForecastInterval(
            low_log=tariff_lo,
            mid_log=0.65 * step,
            high_log=tariff_hi,
            model="tariff",
        )
    return ForecastInterval(
        low_log=guess + lo,
        mid_log=guess,
        high_log=guess + hi,
        model=model,
    )


def _format_call_row(
    ctx: _ForecastContext,
    target: int,
    interval: ForecastInterval,
    made: str,
) -> str:
    origin_price = ctx.choice.price[ctx.origin]
    low = origin_price * math.exp(interval.low_log)
    mid = origin_price * math.exp(interval.mid_log)
    high = origin_price * math.exp(interval.high_log)
    return "\t".join(
        [
            f"{ctx.good.replace(' ', '-')}-{month_name(target)}",
            "0",
            f"The CPI for {ctx.good} in {month_name(target)} will be between {low:.1f} and {high:.1f}, from {origin_price:.1f} in {month_name(ctx.origin)}.",
            f"series={ctx.choice.series}",
            f"month={month_name(target)}",
            f"low={low:.2f}",
            f"mid={mid:.2f}",
            f"high={high:.2f}",
            f"model={interval.model.replace(' ', '-')}",
            f"made={made}",
        ]
    )


def forecast_calls(models: dict[str, ModelChoice], made: str) -> str:
    """An 80% range for each good, 3 and 12 months past its last CPI month, from the model the backtest kept.
    The range is the 10th to 90th percentile of that model's past misses at the same horizon. made is the day
    the calls are made, YYYY-MM-DD, as notes/calls.tsv needs it."""
    out: list[str] = []
    for good, choice in models.items():
        origin = max(choice.price)
        lp = {k: math.log(v) for k, v in choice.price.items()}
        steps = [lp[k] - lp[k - 1] for k in sorted(lp) if k - 1 in lp]
        drift = sum(steps) / len(steps)
        ctx = _ForecastContext(
            good=good, choice=choice, lp=lp, origin=origin, drift=drift
        )
        for h in HORIZONS:
            interval = _forecast_interval(ctx, h)
            out.append(_format_call_row(ctx, origin + h, interval, made))
    return "\n".join(out) + "\n"


if __name__ == "__main__" and "--stack" not in sys.argv:
    main()


# Compare shelf and import prices. Shelf: the median by unit of the everyday kind on the newest saved day.
# Import: Singapore's import value per kg over the last 12 months that Comtrade has, in S$, before GST,
# freight inside Singapore, packing and margins. Only kg shelf prices have a comparable import share.
STACK = {
    "eggs": ("0407", "eggs", "caged"),
    "rice": ("1006", "rice", "fragrant"),
    "chicken": ("0207", "chicken", "whole"),
    "fresh fish": ("0302", "fish", None),
    "instant coffee": ("2101", "coffee", "pure"),
    "palm oil (cooking oil)": ("1511", "oil", "everyday"),
    "milk": ("0401", "milk", "plain"),
}


def shelf_rows() -> list[dict[str, str]]:
    import subprocess

    out = subprocess.run(
        ["bun", str(Path(__file__).with_name("history.ts"))],
        capture_output=True,
        text=True,
        check=True,
    ).stdout.splitlines()
    head = out[0].split("\t")
    return [dict(zip(head, line.split("\t"))) for line in out[1:]]


def stack_table() -> str:
    fx = load_fx()
    trade = load_comtrade(fx)
    rows = shelf_rows()
    day = max(r["day"] for r in rows)
    lines = [
        "good\ths\timport_months\timport_sgd_per_kg\tshelf_kind\tshelf_products\tshelf_sgd_per_unit\tunit\timport_share_%"
    ]
    for good, (hs, shelf_good, kind) in STACK.items():
        series = trade.get((hs, 0), {})
        last = sorted(series)[-12:]
        value = sum(series[k] for k in last) / len(last) if last else math.nan
        picks = [
            r
            for r in rows
            if r["day"] == day
            and r["good"] == shelf_good
            and (kind is None or r["kind"] == kind)
        ]
        if shelf_good == "eggs":
            # Egg packs give a count; Comtrade gives kg. Use packs that state grams too, at their stated weight.
            per: list[float] = []
            for r in picks:
                m = re.search(r"(\d+)\s?g", r["pack"].lower()) or re.search(
                    r"(\d+)\s?g", r["name"].lower()
                )
                if m:
                    per.append(float(r["paid"]) / (int(m.group(1)) / 1000))
            by_unit: dict[str, list[float]] = {"kg": per}
        else:
            by_unit = {}
            for unit in ("kg", "L"):
                per = [float(r["perUnit"]) for r in picks if r["unit"] == unit]
                if per:
                    by_unit[unit] = per
        for unit, per in (by_unit or {"": []}).items():
            shelf = float(np.median(per)) if per else math.nan
            share = (
                f"{100 * value / shelf:.0f}" if unit == "kg" and per and last else "nan"
            )
            lines.append(
                "\t".join(
                    str(x)
                    for x in [
                        good,
                        hs,
                        len(last),
                        f"{value:.2f}",
                        kind or "all",
                        len(per),
                        f"{shelf:.2f}",
                        unit,
                        share,
                    ]
                )
            )
    return "\n".join(lines) + "\n"


if __name__ == "__main__" and "--stack" in sys.argv:
    print(stack_table())
