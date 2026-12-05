"""Joint model of backing and price for the Singapore food places. See research/singapore-food/prereg.md.

The model of scripts/tampines/model.py without its survival part. Run through run.py.
"""

from __future__ import annotations

import os
from dataclasses import dataclass, field

# PyTensor's C backend fails to link on this macOS; the model is compiled to JAX instead.
os.environ.setdefault("PYTENSOR_FLAGS", "cxx=")

import numpy as np
import pymc as pm
from scipy.special import expit
from scipy.stats import norm

KINDS = ["h", "r", "c", "f"]


@dataclass
class Inputs:
    n_places: int
    kind: np.ndarray  # (P,) int, index into KINDS
    outlets: list[str]  # (G,) names; Michelin is the last
    pair_place: np.ndarray  # (N,) int, in-scope place for each outlet pair
    pair_outlet: np.ndarray  # (N,) int
    pair_named: np.ndarray  # (N,) 0/1
    item_place: np.ndarray  # (I,) int
    item_type: np.ndarray  # (I,) int, index into types
    item_log: np.ndarray  # (I,) log deflated price
    types: list[str] = field(default_factory=list)

    @property
    def type_weights(self) -> np.ndarray:
        counts = np.bincount(self.item_type, minlength=len(self.types)).astype(float)
        return counts / counts.sum()


def build(data: Inputs) -> pm.Model:
    P, G, K, T = data.n_places, len(data.outlets), len(KINDS), len(data.types)
    with pm.Model() as model:
        theta = pm.Normal("theta", 0.0, 1.0, shape=P)
        a = pm.LogNormal("a", 0.0, 0.5, shape=G)
        b = pm.Normal("b", 0.0, 2.0, shape=G)
        pm.Bernoulli(
            "named",
            logit_p=a[data.pair_outlet] * theta[data.pair_place] - b[data.pair_outlet],
            observed=data.pair_named,
        )

        # Type means as one level plus offsets that sum to zero, so the level does not trade off against the place effects.
        level = pm.Normal("level", 2.0, 1.0)
        offset = pm.ZeroSumNormal("offset", sigma=1.0, shape=T)
        d = pm.Deterministic("d", level + offset)
        sig = pm.Gamma("sig", alpha=4.0, beta=10.0, shape=T)
        m = pm.ZeroSumNormal("m", sigma=0.5, shape=K)
        s = pm.Gamma("s", alpha=3.0, beta=6.0, shape=K)
        z = pm.ZeroSumNormal("z", sigma=1.0, shape=P)
        pi = pm.Deterministic("pi", m[data.kind] + s[data.kind] * z)
        pm.Normal(
            "price",
            d[data.item_type] + pi[data.item_place],
            sig[data.item_type],
            observed=data.item_log,
        )
    return model


def fit(
    data: Inputs,
    draws: int = 1000,
    tune: int = 1000,
    chains: int = 4,
    seed: int = 20261129,
    progress: bool = False,
):
    with build(data):
        return pm.sample(
            draws=draws,
            tune=tune,
            chains=chains,
            random_seed=seed,
            target_accept=0.95,
            progressbar=progress,
            nuts_sampler="numpyro",
            nuts_sampler_kwargs={"chain_method": "parallel"},
        )


def simulate(
    shape: Inputs, rng: np.random.Generator
) -> tuple[Inputs, dict[str, np.ndarray]]:
    """Draw parameters from the priors and data of the same shape as `shape`."""
    P, G, K, T = shape.n_places, len(shape.outlets), len(KINDS), len(shape.types)
    centre = lambda v: v - v.mean()  # noqa: E731
    truth = {
        "theta": rng.normal(0, 1, P),
        "a": rng.lognormal(0, 0.5, G),
        "b": rng.normal(0, 2, G),
        "d": rng.normal(2, 1) + centre(rng.normal(0, 1, T)),
        "sig": rng.gamma(4.0, 1 / 10.0, T),
        "m": centre(rng.normal(0, 0.5, K)),
        "s": rng.gamma(3.0, 1 / 6.0, K),
        "z": centre(rng.normal(0, 1, P)),
    }
    named = rng.binomial(
        1,
        expit(
            truth["a"][shape.pair_outlet] * truth["theta"][shape.pair_place]
            - truth["b"][shape.pair_outlet]
        ),
    )
    pi = truth["m"][shape.kind] + truth["s"][shape.kind] * truth["z"]
    price = rng.normal(
        truth["d"][shape.item_type] + pi[shape.item_place],
        truth["sig"][shape.item_type],
    )
    fake = Inputs(
        P,
        shape.kind,
        shape.outlets,
        shape.pair_place,
        shape.pair_outlet,
        named,
        shape.item_place,
        shape.item_type,
        price,
        shape.types,
    )
    return fake, truth


def subsample(data: Inputs, n: int, rng: np.random.Generator) -> Inputs:
    """The pairs and price rows of a random sample of n places, renumbered."""
    keep = np.sort(rng.choice(data.n_places, size=min(n, data.n_places), replace=False))
    new = -np.ones(data.n_places, dtype=int)
    new[keep] = np.arange(len(keep))
    pm_ = new[data.pair_place] >= 0
    im = new[data.item_place] >= 0
    return Inputs(
        len(keep),
        data.kind[keep],
        data.outlets,
        new[data.pair_place[pm_]],
        data.pair_outlet[pm_],
        data.pair_named[pm_],
        new[data.item_place[im]],
        data.item_type[im],
        data.item_log[im],
        data.types,
    )


def draws_of(idata, name: str) -> np.ndarray:
    x = idata.posterior[name].values
    return x.reshape(-1, *x.shape[2:])


def derived(idata, data: Inputs) -> dict[str, np.ndarray]:
    """Per-draw place quantities: backing θ, its percentile, the standard price and value."""
    theta = draws_of(idata, "theta")
    pi = draws_of(idata, "pi")
    d = draws_of(idata, "d")
    basket = d @ data.type_weights
    price = np.exp(pi + basket[:, None])
    pct = norm.cdf(theta) * 100
    return {"theta": theta, "pct": pct, "price": price, "value": pct / price * 10}


def ranks(values: np.ndarray, subset: np.ndarray) -> np.ndarray:
    """Rank 1 = highest, per draw, among the places in `subset`."""
    sub = values[:, subset]
    order = np.argsort(-sub, axis=1)
    out = np.empty_like(order)
    rows = np.arange(sub.shape[0])[:, None]
    out[rows, order] = np.arange(1, sub.shape[1] + 1)
    return out
