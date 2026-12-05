"""Calibrate, fit, summarise and forecast. See research/singapore-food/prereg.md.

    run.py sbc K      share K (0 or 1) of 50 fake datasets, each with the shape of 1,500 random real places
    run.py sbc merge  pools the shares and writes derived/sbc.md
    run.py fit    the real fit; writes derived/*.tsv and derived/fit.md
    run.py freeze copies the forecasts of the fit to forecasts.tsv, once, when the calibration and the fit have passed

Run from the repository root:
    PYTENSOR_FLAGS=cxx= uv run --no-project -p 3.13 --with-requirements scripts/tampines/requirements.txt python scripts/singapore-food/run.py fit
"""

from __future__ import annotations

import json
import os
import sys
from collections import Counter
from datetime import date
from pathlib import Path

os.environ.setdefault("XLA_FLAGS", "--xla_force_host_platform_device_count=4")

import arviz as az
import numpy as np
from scipy.special import expit
from scipy.stats import chisquare

from inputs import assemble
from model import derived, draws_of, fit, ranks, simulate, subsample

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "research/singapore-food/derived"
FIT_DAY = "2026-11-29"
WINDOW_YEARS = (date(2026, 11, 29) - date(2023, 1, 1)).days / 365.25
TOP = 20
SEED = 20261129


def gates(idata) -> dict:
    rhat = az.rhat(idata)
    ess = az.ess(idata, method="bulk")
    names = list(idata.posterior.data_vars)
    worst_r = max(float(np.nanmax(rhat[v].values)) for v in names)
    worst_e = min(float(np.nanmin(ess[v].values)) for v in names)
    div = int(idata.sample_stats.diverging.values.sum())
    return {
        "max_rhat": worst_r,
        "min_ess_bulk": worst_e,
        "divergences": div,
        "pass": worst_r < 1.01 and worst_e > 400 and div == 0,
    }


def sbc_part(part: int, parts: int, n: int = 50, size: int = 1500) -> None:
    """One share of the n fake datasets. Each share has its own random stream, so the shares can run side by side."""
    real, _ = assemble()
    rng = np.random.default_rng([SEED, part])
    mine = [k for k in range(n) if k % parts == part]
    ranks_all, rows = [], []
    for k in mine:
        shape = subsample(real, size, rng)
        fake, truth = simulate(shape, rng)
        idata = fit(fake, draws=500, tune=500, chains=4, seed=1000 + k)
        th = draws_of(idata, "theta")[::20]  # 100 draws
        ranks_all.append((th < truth["theta"][None, :]).sum(axis=0))
        g = gates(idata)
        rows.append((k, g["max_rhat"], g["min_ess_bulk"], g["divergences"]))
        print(
            f"sbc {k + 1}/{n}  rhat {g['max_rhat']:.3f}  ess {g['min_ess_bulk']:.0f}  div {g['divergences']}",
            flush=True,
        )
    OUT.mkdir(parents=True, exist_ok=True)
    np.savez(
        OUT / f"sbc_part{part}.npz",
        ranks=np.concatenate(ranks_all),
        rows=np.array(rows),
    )


def rank_bins(ranks: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Counts in 10 bins, and the counts that uniform ranks would give. A rank among 100 draws takes 101 values,
    0 to 100, so the first bin holds 11 values and the others 10. The expected counts follow that."""
    edges = [0, 11, 21, 31, 41, 51, 61, 71, 81, 91, 101]
    counts = np.array(
        [int(((ranks >= lo) & (ranks < hi)).sum()) for lo, hi in zip(edges, edges[1:])]
    )
    share = np.array([hi - lo for lo, hi in zip(edges, edges[1:])]) / 101
    return counts, share * counts.sum()


def sbc_merge(parts: int, n: int = 50, size: int = 1500) -> None:
    got = [np.load(OUT / f"sbc_part{k}.npz") for k in range(parts)]
    allr = np.concatenate([g["ranks"] for g in got])
    rows = np.concatenate([g["rows"] for g in got])
    counts, expected = rank_bins(allr)
    stat, p = chisquare(counts, expected)
    lines = [
        "# Calibration on fake data",
        "",
        f"Run {date.today().isoformat()}: {len(rows)} fake datasets drawn from the priors. Each has the shape of a random sample of {size} real places with their pairs and price rows. 4 chains, 500 warm-up and 500 draws each; 100 thinned draws per fit. The fits ran as {parts} shares side by side, each with its own random stream.",
        "",
        f"Ranks of the true θ among the posterior draws, pooled over {len(allr)} place-datasets, in 10 bins: {', '.join(str(c) for c in counts)}. Uniform ranks would give {expected[0]:.0f} in the first bin, which holds 11 of the 101 rank values, and {expected[1]:.0f} in each other bin.",
        "",
        f"Chi-square {stat:.2f} on 9 degrees of freedom, p = {p:.3f}. The pre-registered test passes when p > 0.01: **{'pass' if p > 0.01 else 'fail'}**.",
        "",
        f"Sampler checks over the {len(rows)} short fits: worst R-hat {rows[:, 1].max():.3f}, lowest bulk ESS {rows[:, 2].min():.0f}, {int(rows[:, 3].sum())} divergences. These fits are a quarter of the length of the real fit, and the gates apply to the real fit.",
    ]
    (OUT / "sbc.md").write_text("\n".join(lines) + "\n")
    print("\n".join(lines))


def tsv(path: Path, header: list[str], rows: list[list]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w") as f:
        f.write("\t".join(header) + "\n")
        for row in rows:
            f.write(
                "\t".join(f"{x:.4g}" if isinstance(x, float) else str(x) for x in row)
                + "\n"
            )


def reported(meta, data) -> np.ndarray:
    """Meal places with at least three price rows for different mains that reach the price model."""
    rows = np.bincount(data.item_place, minlength=data.n_places)
    return np.array(
        [i for i, pl in enumerate(meta["places"]) if pl.form == "m" and rows[i] >= 3]
    )


def q80(x: np.ndarray) -> np.ndarray:
    return np.percentile(x, [10, 50, 90], axis=0)


def real(draws: int, tune: int, fake: bool = False) -> None:
    global OUT
    data, meta = assemble()
    pls = meta["places"]
    if fake:
        # Fake outcomes on the real shape, for building the page before the calibration has passed.
        data, _ = simulate(data, np.random.default_rng(1))
        meta["rows"] = [
            (
                int(p),
                int(t),
                float(x),
                f"Fake dish {n}",
                "2026-01-01",
                float(np.exp(x)),
                "a00000",
            )
            for n, (p, t, x) in enumerate(
                zip(data.item_place, data.item_type, data.item_log)
            )
        ]
        OUT = Path(os.environ["SGFOOD_FAKE_OUT"])
    idata = fit(data, draws=draws, tune=tune, chains=4, seed=SEED, progress=False)
    g = gates(idata)
    print("gates", g, flush=True)
    if fake:
        g["pass"] = True
    OUT.mkdir(parents=True, exist_ok=True)
    report = meta["report"]
    q = derived(idata, data)
    rep = reported(meta, data)
    lines = [
        "# The real fit",
        "",
        f"Run {date.today().isoformat()}: 4 chains, {tune} warm-up and {draws} draws each, seed {SEED}. Prices are in {meta['cpi_month']} dollars.",
        "",
        f"Gates: worst R-hat {g['max_rhat']:.4f} (must be under 1.01), lowest bulk ESS {g['min_ess_bulk']:.0f} (must be over 400), {g['divergences']} divergences (must be 0): **{'pass' if g['pass'] else 'fail'}**.",
        "",
        f"{data.n_places} places in the model, {len(data.pair_named)} outlet pairs ({int(data.pair_named.sum())} named), {len(data.item_log)} price rows. {len(rep)} places are ranked.",
        "",
        "## Filter report",
        "",
    ] + [f"- {k}: {v}" for k, v in sorted(report.items())]
    (OUT / "fit.md").write_text("\n".join(lines) + "\n")
    if not g["pass"]:
        print("The fit failed a gate. Nothing else is written.")
        sys.exit(1)

    a, b = draws_of(idata, "a"), draws_of(idata, "b")
    tsv(
        OUT / "outlets.tsv",
        [
            "outlet",
            "guides",
            "in_scope",
            "named",
            "a_p10",
            "a_p50",
            "a_p90",
            "b_p10",
            "b_p50",
            "b_p90",
        ],
        [
            [
                o,
                meta["guides_by_outlet"].get(o, 0),
                int((data.pair_outlet == k).sum()),
                int(data.pair_named[data.pair_outlet == k].sum()),
                *q80(a[:, k]).tolist(),
                *q80(b[:, k]).tolist(),
            ]
            for k, o in enumerate(data.outlets)
        ],
    )

    # Ranks among the reported places: all Singapore, the town, the kind.
    rb, rv = ranks(q["theta"], rep), ranks(q["value"], rep)
    pos = {int(i): n for n, i in enumerate(rep)}
    town_of = np.array([pls[i].town for i in rep])
    kind_of = np.array([pls[i].kind for i in rep])
    in_group: dict[tuple[str, str], np.ndarray] = {}
    for label, arr in (("town", town_of), ("kind", kind_of)):
        for name in sorted(set(arr)):
            in_group[(label, name)] = np.where(arr == name)[0]
    group_rank: dict[tuple[str, str, str], np.ndarray] = {}
    for (label, name), idx in in_group.items():
        sub = rep[idx]
        group_rank[(label, name, "b")] = q80(ranks(q["theta"], sub))
        group_rank[(label, name, "v")] = q80(ranks(q["value"], sub))
    where = {
        (label, int(i)): n
        for (label, name), idx in in_group.items()
        for n, i in enumerate(idx)
    }

    med_v = np.median(q["value"][:, rep], axis=0)
    med_b = np.median(q["theta"][:, rep], axis=0)
    lead_v, lead_b = rep[int(np.argmax(med_v))], rep[int(np.argmax(med_b))]
    beat_v = (q["value"][:, rep] > q["value"][:, [lead_v]]).mean(axis=0)
    beat_b = (q["theta"][:, rep] > q["theta"][:, [lead_b]]).mean(axis=0)
    top_v, top_b = (rv <= TOP).mean(axis=0), (rb <= TOP).mean(axis=0)

    rows_by_place: dict[int, list] = {}
    for r in meta["rows"]:
        rows_by_place.setdefault(r[0], []).append(r)
    by = {o: meta["named"].get(o, set()) for o in data.outlets[:-1]}
    qb, qp, qv, qt = q80(q["pct"]), q80(q["price"]), q80(q["value"]), q80(q["theta"])
    header = [
        "id",
        "name",
        "kind",
        "cuisine",
        "town",
        "postal",
        "unit",
        "form",
        "ranked",
        "michelin",
        "named_by",
        "price_rows",
        "own_low",
        "own_median",
        "own_high",
        "pct_p10",
        "pct_p50",
        "pct_p90",
        "theta_p50",
        "std_price_p10",
        "std_price_p50",
        "std_price_p90",
        "value_p10",
        "value_p50",
        "value_p90",
        "rank_backing_p10",
        "rank_backing_p50",
        "rank_backing_p90",
        "rank_value_p10",
        "rank_value_p50",
        "rank_value_p90",
        "town_rank_backing_p10",
        "town_rank_backing_p90",
        "town_rank_value_p10",
        "town_rank_value_p90",
        "kind_rank_value_p10",
        "kind_rank_value_p90",
        f"p_top{TOP}_backing",
        f"p_top{TOP}_value",
        "p_beats_backing_leader",
        "p_beats_value_leader",
    ]
    table = []
    qrb, qrv = q80(rb), q80(rv)
    for i, pl in enumerate(pls):
        own = sorted(r[5] for r in rows_by_place.get(i, []))
        own3 = [own[0], float(np.median(own)), own[-1]] if own else ["", "", ""]
        names = ";".join(o for o in data.outlets[:-1] if i in by[o])
        base = [
            pl.id,
            pl.name,
            pl.kind,
            pl.cuisine,
            pl.town,
            pl.postal,
            pl.unit,
            pl.form,
            int(i in pos),
            pl.michelin,
            names,
            len(own),
            *own3,
            *qb[:, i].tolist(),
            float(qt[1, i]),
            *qp[:, i].tolist(),
            *qv[:, i].tolist(),
        ]
        if i in pos:
            n = pos[i]
            t = (
                group_rank[("town", pl.town, "b")][:, where[("town", n)]],
                group_rank[("town", pl.town, "v")][:, where[("town", n)]],
            )
            kv = group_rank[("kind", pl.kind, "v")][:, where[("kind", n)]]
            base += [
                *[int(x) for x in qrb[:, n]],
                *[int(x) for x in qrv[:, n]],
                int(t[0][0]),
                int(t[0][2]),
                int(t[1][0]),
                int(t[1][2]),
                int(kv[0]),
                int(kv[2]),
                float(top_b[n]),
                float(top_v[n]),
                float(beat_b[n]),
                float(beat_v[n]),
            ]
        else:
            base += [""] * 16
        table.append(base)
    tsv(OUT / "places.tsv", header, table)

    tsv(
        OUT / "dishes.tsv",
        ["place_id", "dish", "sgd_latest", "date", "article_id", "type"],
        [
            [pls[r[0]].id, r[3], round(r[5], 2), r[4], r[6], data.types[r[1]]]
            for r in meta["rows"]
        ],
    )

    # Forecasts, written once.
    path = (
        (OUT / "forecasts.tsv")
        if fake
        else ROOT / "research/singapore-food/forecasts.tsv"
    )
    theta = q["theta"]
    mi = len(data.outlets) - 1
    p_mich = expit(a[:, [mi]] * theta - b[:, [mi]]).mean(axis=0)
    listed = np.array([pl.michelin != "" for pl in pls])
    new_listed = sum(1 for i in rep if pls[i].michelin and pls[i].new_michelin)
    not_listed_before = sum(
        1 for i in rep if not pls[i].michelin or pls[i].new_michelin
    )
    base_rate = (new_listed + 0.5) / (not_listed_before + 1)
    fc = []
    for i in rep:
        fc.append(
            [
                FIT_DAY,
                "michelin_2027",
                pls[i].id,
                pls[i].name,
                pls[i].postal,
                "",
                float(p_mich[i]),
                0.85 if listed[i] else float(base_rate),
            ]
        )
    year_ago = "2025-11-29"
    for k, o in enumerate(data.outlets[:-1]):
        scope = meta["scope"][o]
        recent = {
            p
            for p in scope
            if any(d >= year_ago for d in meta["named_dates"].get((o, p), []))
        }
        base = len(recent) / max(len(scope), 1)
        pw = expit(a[:, [k]] * theta - b[:, [k]]).mean(axis=0)
        for i in rep:
            if i in scope:
                fc.append(
                    [
                        FIT_DAY,
                        "new_guide",
                        pls[i].id,
                        pls[i].name,
                        pls[i].postal,
                        o,
                        float(1 - (1 - pw[i]) ** (1 / WINDOW_YEARS)),
                        float(base),
                    ]
                )
    # The forecasts of this fit. "run.py freeze" copies them to forecasts.tsv, once, after the calibration has passed.
    tsv(
        OUT / "forecasts_candidate.tsv",
        [
            "frozen",
            "forecast",
            "place_id",
            "name",
            "postal",
            "outlet",
            "p_model",
            "p_baseline",
        ],
        fc,
    )
    print(
        f"{len(fc)} forecasts written to derived/forecasts_candidate.tsv; frozen file {'exists' if path.exists() else 'not written yet'}"
    )

    summary = {
        "asof": FIT_DAY,
        "cpi": meta["cpi_month"],
        "places": int(data.n_places),
        "ranked": int(len(rep)),
        "outlets": data.outlets,
        "pass": True,
        "pairs": int(len(data.pair_named)),
        "price_rows": int(len(data.item_log)),
        "michelin_base_rate": float(base_rate),
        "forecasts": len(fc),
        "leaders_value": [
            pls[i].id for n, i in enumerate(rep) if beat_v[n] >= 0.2 or i == lead_v
        ],
        "leaders_backing": [
            pls[i].id for n, i in enumerate(rep) if beat_b[n] >= 0.2 or i == lead_b
        ],
        "type_counts": dict(
            zip(
                data.types,
                np.bincount(data.item_type, minlength=len(data.types)).tolist(),
            )
        ),
        "kinds_ranked": dict(Counter(pls[i].kind for i in rep)),
    }
    (OUT / "summary.json").write_text(json.dumps(summary, indent=1) + "\n")
    print(
        json.dumps(
            {k: v for k, v in summary.items() if k not in ("leaders_backing",)},
            indent=1,
        )[:1500]
    )


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else ""
    if mode == "sbc":
        parts = int(os.environ.get("SGFOOD_SBC_PARTS", "2"))
        if len(sys.argv) > 2 and sys.argv[2] == "merge":
            sbc_merge(parts)
        else:
            sbc_part(
                int(sys.argv[2]) if len(sys.argv) > 2 else 0,
                parts if len(sys.argv) > 2 else 1,
            )
    elif mode == "fit":
        n = int(os.environ.get("SGFOOD_DRAWS", "1000"))
        real(n, n)
    elif mode == "fake":
        real(150, 150, fake=True)
    elif mode == "freeze":
        frozen = ROOT / "research/singapore-food/forecasts.tsv"
        if frozen.exists():
            sys.exit("forecasts.tsv exists and stays as frozen.")
        if (
            "**pass**" not in (OUT / "sbc.md").read_text()
            or "**pass**" not in (OUT / "fit.md").read_text()
        ):
            sys.exit(
                "The calibration and the fit must both pass before the forecasts are frozen."
            )
        frozen.write_text((OUT / "forecasts_candidate.tsv").read_text())
        print("froze", sum(1 for _ in frozen.open()) - 1, "forecasts")
    else:
        sys.exit(__doc__)
