"""Write the page's data files: data/index.json, data/<town>.json, geo/<town>.json.
Usage: emit.py [OUTDIR]   (default: static/public/singapore-errands)"""

import collections
import csv
import difflib
import json
import re
import statistics
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build
import geo
import paths

B36 = "0123456789abcdefghijklmnopqrstuvwxyz"


def b36(n):
    s = ""
    while True:
        s = B36[n % 36] + s
        n //= 36
        if n == 0:
            return s


def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def dump(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")))


def mas_match(rows):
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

    def norm(s):
        return re.sub(
            r"\b(pte|ltd|llp|money ?changer|trading|enterprise|exchange|the)\b|[^a-z0-9 ]",
            " ",
            s.lower(),
        ).split()

    n = 0
    for p in rows:
        if "money" not in p["entries"]:
            continue
        best = 0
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


def tier(p, sid):
    e = p["entries"][sid]
    return 2 if e["warn"] else (1 if e["score"] is None else 0)


def order(ps, sid):
    return sorted(
        ps, key=lambda p: (tier(p, sid), -(p["entries"][sid]["score"] or 0), p["name"])
    )


def _load_advice():
    advice = collections.defaultdict(list)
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


def _index_town_metadata(towns, rows):
    rings = collections.defaultdict(list)
    areas = collections.defaultdict(list)
    for t in towns:
        rings[t["name"]].extend(t["rings"])
        if t["area"] not in areas[t["name"]]:
            areas[t["name"]].append(t["area"])
    by_town = collections.defaultdict(list)
    for p in rows:
        by_town[p["town"]].append(p)
    centre = {
        t: (
            statistics.median(p["lat"] for p in ps),
            statistics.median(p["lon"] for p in ps),
        )
        for t, ps in by_town.items()
    }
    return rings, areas, by_town, centre


def _serialize_shop(p, sids, away=None):
    rem = []
    sv = {}
    for sid in sids:
        idx = []
        for r in p["entries"][sid]["remarks"]:
            if r not in rem:
                rem.append(r)
            idx.append(rem.index(r))
        sv[sid] = idx
    d = dict(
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


def _away_candidates(rows, town, sid, here, limit):
    cand = [
        p
        for p in rows
        if p["town"] != town and sid in p["entries"] and tier(p, sid) == 0
    ]
    nearest = sorted(cand, key=lambda p: build.metres(p, here))[:limit]
    return [p for p in nearest if build.metres(p, here) < 7000]


def _emit_town(out, town, ps, rows, centre, town_rings, town_areas, geo_data):
    lists = {}
    away = {}
    extra = {}
    cy, cx = centre
    here = dict(lat=cy, lon=cx)
    for s in build.SV:
        sid = s["id"]
        local = order([p for p in ps if sid in p["entries"]], sid)
        if local:
            lists[sid] = [p["id"] for p in local]
        good = sum(1 for p in local if tier(p, sid) == 0)
        if good >= 3:
            continue
        cand = _away_candidates(rows, town, sid, here, 3 - good)
        if cand:
            away[sid] = [p["id"] for p in cand]
            for p in cand:
                extra.setdefault(p["id"], (p, set()))[1].add(sid)
    shops = [
        _serialize_shop(p, [s["id"] for s in build.SV if s["id"] in p["entries"]])
        for p in ps
    ]
    shops += [
        _serialize_shop(p, sorted(sids), away=p["town"]) for p, sids in extra.values()
    ]
    dump(
        out / "data" / f"{slug(town)}.json",
        dict(town=town, shops=shops, lists=lists, away=away),
    )
    dump(out / "geo" / f"{slug(town)}.json", geo.for_town(geo_data, town_rings))
    return dict(
        slug=slug(town),
        name=town,
        areas=sorted(a for a in town_areas if a != town),
        shops=len(ps),
        phones=sum(1 for p in ps if p["phone"]),
        c=[round(cy, 4), round(cx, 4)],
        per={sid: len(v) for sid, v in lists.items()},
    )


def _build_services(rows, prior, advice):
    services = []
    for s in build.SV:
        r = [p for p in rows if s["id"] in p["entries"]]
        rated = [p for p in r if p["rating"] is not None]
        services.append(
            dict(
                id=s["id"],
                label=s["label"],
                words=s["words"],
                callout=s["callout"],
                shops=len(r),
                advice=advice.get(s["id"], []),
                mean=round(prior[s["id"]], 2),
                high=round(
                    100 * sum(1 for p in rated if p["rating"] >= 4.8) / len(rated)
                )
                if rated
                else 0,
            )
        )
    return services


def _build_stats(rows, town_count, queries, licensed, mas_n):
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


def main(out):
    out = Path(out)
    rows, towns, prior, Q = build.build(report=False)
    licensed, mas_n = mas_match(rows)
    rows.sort(key=lambda p: p["fid"])
    for i, p in enumerate(rows):
        p["id"] = b36(i)
    advice = _load_advice()
    rings, areas, by_town, centre = _index_town_metadata(towns, rows)
    G = geo.load()
    index_towns = [
        _emit_town(out, t, by_town[t], rows, centre[t], rings[t], areas[t], G)
        for t in sorted(by_town)
    ]
    services = _build_services(rows, prior, advice)
    stats = _build_stats(rows, len(index_towns), Q, licensed, mas_n)
    dump(
        out / "data" / "index.json",
        dict(checked="29 Nov 2026", stats=stats, services=services, towns=index_towns),
    )
    sizes = sorted(
        ((f.stat().st_size, f.name) for f in (out / "data").glob("*.json")),
        reverse=True,
    )
    print(stats)
    print("largest data files:", sizes[:6])
    print(
        "total bytes:",
        sum(s for s, _ in sizes),
        "geo bytes:",
        sum(f.stat().st_size for f in (out / "geo").glob("*.json")),
    )


def check(out):
    """Stop if the written files disagree with each other."""
    out = Path(out)
    idx = json.loads((out / "data/index.json").read_text())
    ids = {s["id"] for s in idx["services"]}
    shops = phones = 0
    for t in idx["towns"]:
        d = json.loads((out / "data" / (t["slug"] + ".json")).read_text())
        assert (out / "geo" / (t["slug"] + ".json")).exists(), t["slug"]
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
