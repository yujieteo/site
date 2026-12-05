"""Cut the OpenStreetMap background (roads, rail, parks, stations, malls) into one small set per town. Stdlib only."""

import json
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import paths


def dp(pts, tol):
    """Douglas-Peucker on (lon, lat) points."""
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        ax, ay = pts[a]
        bx, by = pts[b]
        dx, dy = bx - ax, by - ay
        d2 = dx * dx + dy * dy
        best, at = 0.0, None
        for i in range(a + 1, b):
            px, py = pts[i]
            if d2 == 0:
                dist = math.hypot(px - ax, py - ay)
            else:
                t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / d2))
                dist = math.hypot(px - ax - t * dx, py - ay - t * dy)
            if dist > best:
                best, at = dist, i
        if at is not None and best > tol:
            keep[at] = True
            stack.append((a, at))
            stack.append((at, b))
    return [p for p, k in zip(pts, keep) if k]


def rnd(pts):
    out = []
    for x, y in pts:
        q = [round(x, 4), round(y, 4)]
        if not out or out[-1] != q:
            out.append(q)
    return out


def area(ring):
    return (
        abs(
            sum(
                ring[i][0] * ring[i - 1][1] - ring[i - 1][0] * ring[i][1]
                for i in range(len(ring))
            )
        )
        / 2
    )


PRIMARY_HIGHWAYS = frozenset(("motorway", "trunk", "primary"))
STATION_EXCLUDED_PREFIXES = frozenset(
    ("construction", "proposed", "disused", "abandoned")
)


def _mall_entry(e, t, g):
    name = t.get("name:en") or t["name"]
    if e["type"] == "node":
        return (name, e["lon"], e["lat"], 0)
    if g:
        return (
            name,
            sum(x for x, _ in g) / len(g),
            sum(y for _, y in g) / len(g),
            area(g),
        )
    if "bounds" in e:
        b = e["bounds"]
        return (
            name,
            (b["minlon"] + b["maxlon"]) / 2,
            (b["minlat"] + b["maxlat"]) / 2,
            (b["maxlon"] - b["minlon"]) * (b["maxlat"] - b["minlat"]) * 0.6,
        )
    return None


def _add_background_element(e, roads, rail, parks, malls):
    t = e.get("tags", {})
    g = [(p["lon"], p["lat"]) for p in e.get("geometry", []) if p]
    if e["type"] == "way":
        highway = t.get("highway")
        if highway in PRIMARY_HIGHWAYS:
            roads[0].append(g)
            return
        if highway == "secondary":
            roads[1].append(g)
            return
        if (
            t.get("railway") in ("subway", "light_rail")
            and t.get("tunnel") != "building_passage"
        ):
            rail.append(g)
            return
        if (
            t.get("leisure") in ("park", "nature_reserve")
            and len(g) > 3
            and area(g) > 4e-6
        ):
            parks.append(g)  # about 5 hectares and up
            return
    if t.get("shop") == "mall" and t.get("name"):
        entry = _mall_entry(e, t, g)
        if entry is not None:
            malls.append(entry)


def _station_coords(e):
    if e["type"] == "node":
        return e["lon"], e["lat"]
    if "center" in e:
        return e["center"]["lon"], e["center"]["lat"]
    g = [p for p in e.get("geometry", []) if p]
    if g:
        return sum(p["lon"] for p in g) / len(g), sum(p["lat"] for p in g) / len(g)
    if "bounds" in e:
        b = e["bounds"]
        return (b["minlon"] + b["maxlon"]) / 2, (b["minlat"] + b["maxlat"]) / 2
    return None


def _load_stations(elements):
    stations = {}
    for e in elements:
        t = e.get("tags", {})
        if (
            t.get("railway") != "station"
            or t.get("station") != "subway"
            or not t.get("name")
        ):
            continue
        if (
            any(k.split(":")[0] in STATION_EXCLUDED_PREFIXES for k in t)
            or t.get("opening_date", "") > "2026-11"
        ):
            continue
        coords = _station_coords(e)
        if coords is None:
            continue
        name = t.get("name:en") or t["name"]
        stations.setdefault(name, []).append(coords)
    return [
        (n, sum(x for x, _ in v) / len(v), sum(y for _, y in v) / len(v))
        for n, v in stations.items()
    ]


def load():
    with (paths.cache() / "osm_background.json").open() as f:
        bg_elements = json.load(f)["elements"]
    roads = [[], []]
    rail = []
    parks = []
    malls = []
    for e in bg_elements:
        _add_background_element(e, roads, rail, parks, malls)
    with (paths.cache() / "osm_stations.json").open() as f:
        st_elements = json.load(f)["elements"]
    st = _load_stations(st_elements)
    return dict(roads=roads, rail=rail, parks=parks, malls=malls, stations=st)


def _endpoint_key(p):
    return (round(p[0], 5), round(p[1], 5))


def _grow_polyline(cur, lines, ends, used, grow_end):
    while True:
        k = _endpoint_key(cur[-1] if grow_end else cur[0])
        nxt = [j for j in ends.get(k, []) if not used[j]]
        if len(nxt) != 1:
            return cur
        j = nxt[0]
        used[j] = True
        seg = lines[j]
        if grow_end:
            cur += seg[1:] if _endpoint_key(seg[0]) == k else seg[-2::-1]
        else:
            cur = (seg[:-1] if _endpoint_key(seg[-1]) == k else seg[:0:-1]) + cur


def join(lines):
    """Join segments that share an end point into longer lines, so simplifying removes more points."""
    ends = {}
    for i, line in enumerate(lines):
        ends.setdefault(_endpoint_key(line[0]), []).append(i)
        ends.setdefault(_endpoint_key(line[-1]), []).append(i)
    used = [False] * len(lines)
    out = []
    for i, line in enumerate(lines):
        if used[i]:
            continue
        used[i] = True
        cur = _grow_polyline(list(line), lines, ends, used, grow_end=True)
        cur = _grow_polyline(cur, lines, ends, used, grow_end=False)
        out.append(cur)
    return out


def pack(line):
    """[[lon, lat], ...] with 4 decimals -> flat list of integers: first point, then differences."""
    out = []
    px = py = 0
    for x, y in line:
        ix, iy = round(x * 1e4), round(y * 1e4)
        out += [ix - px, iy - py]
        px, py = ix, iy
    return out


def clip(line, box):
    """Runs of the line that lie inside the box (with the neighbours of each run, so lines reach the edge)."""
    w, s, e, n = box
    ins = [w <= x <= e and s <= y <= n for x, y in line]
    out = []
    cur = []
    for i, p in enumerate(line):
        near = ins[i] or (i > 0 and ins[i - 1]) or (i + 1 < len(line) and ins[i + 1])
        if near:
            cur.append(p)
        elif cur:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return [c for c in out if len(c) > 1]


def for_town(G, rings, pad=0.003):
    xs = [x for r in rings for x, _ in r]
    ys = [y for r in rings for _, y in r]
    box = (min(xs) - pad, min(ys) - pad, max(xs) + pad, max(ys) + pad)
    w, s, e, n = box

    def inb(x, y):
        return w <= x <= e and s <= y <= n

    roads = []
    for cls in G["roads"]:
        cut = [c for line in cls for c in clip(line, box)]
        lines = [c2 for c in join(cut) for c2 in [rnd(dp(c, 0.00012))] if len(c2) > 1]
        roads.append([pack(line) for line in lines])
    rail = [c for line in G["rail"] for c in clip(line, box)]
    rail = [pack(c2) for c in join(rail) for c2 in [rnd(dp(c, 0.00008))] if len(c2) > 1]
    parks = [rnd(dp(p, 0.00015)) for p in G["parks"] if any(inb(x, y) for x, y in p)]
    parks = [pack(p) for p in parks if len(p) > 3]
    stations = [
        [nm, round(x, 5), round(y, 5)] for nm, x, y in G["stations"] if inb(x, y)
    ]
    seen = set()
    malls = []
    for m in sorted([m for m in G["malls"] if inb(m[1], m[2])], key=lambda m: -m[3]):
        if m[0] in seen:
            continue
        seen.add(m[0])
        malls.append([m[0], round(m[1], 5), round(m[2], 5)])
    malls = malls[:14]
    boundary = [pack(rnd(dp(r, 0.00015))) for r in rings]
    return dict(
        boundary=boundary,
        roads=roads,
        rail=rail,
        parks=parks,
        stations=stations,
        malls=malls,
    )


if __name__ == "__main__":
    import build

    G = load()
    towns = build.load_towns()
    print({k: (len(v) if k != "roads" else [len(x) for x in v]) for k, v in G.items()})
    by = {}
    for t in towns:
        by.setdefault(t["name"], []).extend(t["rings"])
    for name in ("Tampines", "Central Area", "Bedok", "Tengah"):
        g = for_town(G, by[name])
        import gzip

        print(
            name,
            len(json.dumps(g, separators=(",", ":"))),
            "gz",
            len(gzip.compress(json.dumps(g, separators=(",", ":")).encode())),
            {k: len(json.dumps(v, separators=(",", ":"))) for k, v in g.items()},
            {k: len(v) for k, v in g.items()},
            [s[0] for s in g["stations"]][:12],
            [m[0] for m in g["malls"]][:8],
        )
