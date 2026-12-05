"""Write the page's data files: data/index.json, data/<town>.json, geo/<town>.json.
Usage: emit.py [OUTDIR]   (default: static/public/singapore-errands)"""

import collections
import csv
from dataclasses import dataclass
import difflib
import json
from pathlib import Path
import re
import statistics
import sys
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build
import geo
import paths

B36 = "0123456789abcdefghijklmnopqrstuvwxyz"


@dataclass(frozen=True)
class _TownIndex:
    rings: dict[str, list[Any]]
    areas: dict[str, list[str]]
    by_town: dict[str, list[dict[str, Any]]]
    centre: dict[str, tuple[float, float]]


@dataclass(frozen=True)
class _EmitContext:
    out: Path
    rows: list[dict[str, Any]]
    index: _TownIndex
    geo_data: Any


def b36(n: int) -> str:
    s = ""
    while True:
        s = B36[n % 36] + s
        n //= 36
        if n == 0:
            return s


def slug(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def dump(path: Path, obj: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")))


def mas_match(rows: list[dict[str, Any]]) -> tuple[int, int]:
    """Mark money changers that match the MAS list of licensed money changers (name and place)."""
    with open(paths.cache() / "moneychangers.geojson") as f:
        g = json.load(f)["features"]
    mas = [
        dict(
            name=f["properties"]["NAME"],
            lon=f["geometry"]["coordinates"][0],
            lat=f["geometry"]["coordinates"][1],
        )
        for f in g
    ]

    def norm(s: str) -> list[str]:
        return re.sub(
            r"\b(pte|ltd|llp|money ?changer|trading|enterprise|exchange|the)\b|[^a-z0-9 ]",
            " ",
            s.lower(),
        ).split()

    n = 0
    for p in rows:
        if "money" not in p["entries"]:
            continue
        best = 0.0
        for m in mas:
            d = build.metres(p, m)
            if d > 150:
                continue
            a, b = norm(p["name"]), norm(m["name"])
            r = difflib.SequenceMatcher(None, " ".join(a), " ".join(b)).ratio()
            if set(a) & set(b):
                r = max(r, 0.7)
            if d < 25:
                r = max(r, 0.6)
            best = max(best, r)
        e = p["entries"]["money"]
        if best >= 0.6:
            e["remarks"].insert(0, ["g", "On the MAS list of licensed money changers."])
            n += 1
    return n, len(mas)


def tier(p: dict[str, Any], sid: str) -> int:
    e = p["entries"][sid]
    return 2 if e["warn"] else (1 if e["score"] is None else 0)


def order(ps: list[dict[str, Any]], sid: str) -> list[dict[str, Any]]:
    return sorted(
        ps, key=lambda p: (tier(p, sid), -(p["entries"][sid]["score"] or 0), p["name"])
    )


def _load_advice() -> dict[str, list[list[str]]]:
    advice: dict[str, list[list[str]]] = collections.defaultdict(list)
    with open(paths.ADVICE) as f:
        for r in csv.DictReader(f, delimiter="\t"):
            low = r["remark"].lower()
            cats = (
                ["money", "pawn"]
                if r["cat"] == "money" and "pawn" in low and "money changer" not in low
                else [r["cat"]]
            )
            for c in cats:
                advice[c].append([r["remark"], r["source"] or ""])
    advice["pawn"] = [a for a in advice["pawn"] if "pawn" in a[0].lower()]
    advice["money"] = [a for a in advice["money"] if "money changer" in a[0].lower()]
    return advice


def _index_town_metadata(
    towns: list[dict[str, Any]], rows: list[dict[str, Any]]
) -> _TownIndex:
    rings: dict[str, list[Any]] = collections.defaultdict(list)
    areas: dict[str, list[str]] = collections.defaultdict(list)
    for t in towns:
        rings[t["name"]].extend(t["rings"])
        if t["area"] not in areas[t["name"]]:
            areas[t["name"]].append(t["area"])
    by_town: dict[str, list[dict[str, Any]]] = collections.defaultdict(list)
    for p in rows:
        by_town[p["town"]].append(p)
    centre = {
        t: (
            statistics.median(p["lat"] for p in ps),
            statistics.median(p["lon"] for p in ps),
        )
        for t, ps in by_town.items()
    }
    return _TownIndex(rings=rings, areas=areas, by_town=by_town, centre=centre)


def _serialize_shop(
    p: dict[str, Any], sids: list[str], away: str | None = None
) -> dict[str, Any]:
    rem: list[Any] = []
    sv: dict[str, list[int]] = {}
    for sid in sids:
        idx: list[int] = []
        for r in p["entries"][sid]["remarks"]:
            if r not in rem:
                rem.append(r)
            idx.append(rem.index(r))
        sv[sid] = idx
    d: dict[str, Any] = dict(
        id=p["id"],
        n=p["name"],
        a=p["addr"] or "",
        y=round(p["lat"], 5),
        x=round(p["lon"], 5),
        g=p["gcat"] or "",
        pid=p["pid"] or "",
        rem=rem,
        sv=sv,
    )
    if p["phone"]:
        d["p"] = p["phone"]
    if p["hours"]:
        d["h"] = p["hours"]
    if p["rating"] is not None:
        d["r"] = p["rating"]
        d["c"] = p["count"]
    if away:
        d["t"] = away
    return d


def _away_candidates(
    ctx: _EmitContext, town: str, sid: str, limit: int
) -> list[dict[str, Any]]:
    cy, cx = ctx.index.centre[town]
    here = {"lat": cy, "lon": cx}
    cand = [
        p
        for p in ctx.rows
        if p["town"] != town and sid in p["entries"] and tier(p, sid) == 0
    ]
    nearest = sorted(cand, key=lambda p: build.metres(p, here))[:limit]
    return [p for p in nearest if build.metres(p, here) < 7000]


def _emit_town(ctx: _EmitContext, town: str) -> dict[str, Any]:
    ps = ctx.index.by_town[town]
    cy, cx = ctx.index.centre[town]
    lists: dict[str, list[str]] = {}
    away: dict[str, list[str]] = {}
    extra: dict[str, tuple[dict[str, Any], set[str]]] = {}
    for s in build.SV:
        sid = str(s["id"])
        local = order([p for p in ps if sid in p["entries"]], sid)
        if local:
            lists[sid] = [p["id"] for p in local]
        good = sum(1 for p in local if tier(p, sid) == 0)
        if good >= 3:
            continue
        cand = _away_candidates(ctx, town, sid, 3 - good)
        if cand:
            away[sid] = [p["id"] for p in cand]
            for p in cand:
                extra.setdefault(p["id"], (p, set()))[1].add(sid)
    shops = [
        _serialize_shop(
            p, [str(s["id"]) for s in build.SV if str(s["id"]) in p["entries"]]
        )
        for p in ps
    ]
    shops += [
        _serialize_shop(p, sorted(sids), away=p["town"]) for p, sids in extra.values()
    ]
    dump(
        ctx.out / "data" / f"{slug(town)}.json",
        dict(town=town, shops=shops, lists=lists, away=away),
    )
    dump(
        ctx.out / "geo" / f"{slug(town)}.json",
        geo.for_town(ctx.geo_data, ctx.index.rings[town]),
    )
    return dict(
        slug=slug(town),
        name=town,
        areas=sorted(a for a in ctx.index.areas[town] if a != town),
        shops=len(ps),
        phones=sum(1 for p in ps if p["phone"]),
        c=[round(cy, 4), round(cx, 4)],
        per={sid: len(v) for sid, v in lists.items()},
    )


def _build_services(
    rows: list[dict[str, Any]],
    prior: dict[str, float],
    advice: dict[str, list[list[str]]],
) -> list[dict[str, Any]]:
    services: list[dict[str, Any]] = []
    for s in build.SV:
        sid = str(s["id"])
        r = [p for p in rows if sid in p["entries"]]
        rated = [p for p in r if p["rating"] is not None]
        services.append(
            dict(
                id=sid,
                label=s["label"],
                words=s["words"],
                callout=s["callout"],
                shops=len(r),
                advice=advice.get(sid, []),
                mean=round(prior[sid], 2),
                high=round(
                    100 * sum(1 for p in rated if p["rating"] >= 4.8) / len(rated)
                )
                if rated
                else 0,
            )
        )
    return services


def _build_stats(
    rows: list[dict[str, Any]],
    town_count: int,
    queries: dict[str, dict[str, Any]],
    mas_counts: tuple[int, int],
) -> dict[str, Any]:
    licensed, mas_n = mas_counts
    times = sorted(r["at"] for r in queries.values())
    return dict(
        shops=len(rows),
        phones=sum(1 for p in rows if p["phone"]),
        rated=sum(1 for p in rows if p["rating"] is not None),
        towns=town_count,
        searches=len(queries),
        failed=sum(1 for r in queries.values() if r.get("fail")),
        first=times[0] if times else "",
        last=times[-1] if times else "",
        warned=sum(1 for p in rows if any(e["warn"] for e in p["entries"].values())),
        registered=sum(1 for p in rows if p.get("acra")),
        mas_matched=licensed,
        mas_list=mas_n,
    )


def main(out: str | Path) -> None:
    out_path = Path(out)
    rows, towns, prior, Q = build.build(report=False)
    mas_counts = mas_match(rows)
    rows.sort(key=lambda p: p["fid"])
    for i, p in enumerate(rows):
        p["id"] = b36(i)
    advice = _load_advice()
    index = _index_town_metadata(towns, rows)
    ctx = _EmitContext(out=out_path, rows=rows, index=index, geo_data=geo.load())
    index_towns = [_emit_town(ctx, t) for t in sorted(index.by_town)]
    services = _build_services(rows, prior, advice)
    stats = _build_stats(rows, len(index_towns), Q, mas_counts)
    dump(
        out_path / "data" / "index.json",
        dict(checked="29 Nov 2026", stats=stats, services=services, towns=index_towns),
    )
    sizes = sorted(
        ((f.stat().st_size, f.name) for f in (out_path / "data").glob("*.json")),
        reverse=True,
    )
    print(stats)
    print("largest data files:", sizes[:6])
    print(
        "total bytes:",
        sum(s for s, _ in sizes),
        "geo bytes:",
        sum(f.stat().st_size for f in (out_path / "geo").glob("*.json")),
    )


def check(out: str | Path) -> None:
    """Stop if the written files disagree with each other."""
    out_path = Path(out)
    idx = json.loads((out_path / "data/index.json").read_text())
    ids = {s["id"] for s in idx["services"]}
    shops = phones = 0
    for t in idx["towns"]:
        d = json.loads((out_path / "data" / (t["slug"] + ".json")).read_text())
        assert (out_path / "geo" / (t["slug"] + ".json")).exists(), t["slug"]
        by = {s["id"]: s for s in d["shops"]}
        local = [s for s in d["shops"] if "t" not in s]
        assert len(local) == t["shops"], t["name"]
        shops += len(local)
        phones += sum(1 for s in local if "p" in s)
        for s in d["shops"]:
            assert 1.15 < s["y"] < 1.48 and 103.6 < s["x"] < 104.1, s["n"]
            assert "p" not in s or re.fullmatch(r"\d[\d ]{7,12}", s["p"]), s["n"]
            for sid, rem in s["sv"].items():
                assert sid in ids and all(i < len(s["rem"]) for i in rem), s["n"]
        for sid, lst in d["lists"].items():
            assert all(
                i in by and sid in by[i]["sv"] and "t" not in by[i] for i in lst
            ), (t["name"], sid)
        for sid, lst in d["away"].items():
            assert all(i in by and sid in by[i]["sv"] and "t" in by[i] for i in lst), (
                t["name"],
                sid,
            )
    assert shops == idx["stats"]["shops"] and phones == idx["stats"]["phones"]
    print(
        "checked:",
        len(idx["towns"]),
        "towns,",
        shops,
        "shops,",
        phones,
        "phone numbers",
    )


if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else paths.SITE
    main(target)
    check(target)
