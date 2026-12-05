"""Parse the saved Google Maps result cards (research/errands/raw/searches.jsonl.gz) into one row per place. Stdlib only."""

import gzip, json, re, sys, collections
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import paths


def load_queries(raw=None):
    """The best saved record of each search. raw is a collector file; the default is the packed file in the repository."""
    best = {}
    lines = (
        open(raw, encoding="utf-8")
        if raw
        else gzip.open(paths.SEARCHES, "rt", encoding="utf-8")
    )
    for line in lines:
        line = line.strip()
        if not line:
            continue
        r = json.loads(line)
        if "k" not in r:
            continue
        old = best.get(r["k"])
        if (
            old is None
            or (old.get("fail") and not r.get("fail"))
            or (not r.get("fail") and len(r["cards"]) >= len(old["cards"]))
        ):
            best[r["k"]] = r
    return best


RATING = re.compile(r"^(\d\.\d)\(([\d,]+)\)$")
PHONE = re.compile(r"(?:\+65 ?)?([3689]\d{3}) ?(\d{4})$")


def parse_card(c):
    lines = [x.strip() for x in c["t"].split("\n")]
    sponsored = "Sponsored" in lines[:3]
    h = c["h"]
    m = re.search(r"!1s(0x[0-9a-f]+:0x[0-9a-f]+)", h)
    fid = m.group(1) if m else None
    m = re.search(r"!3d(-?[\d.]+)!4d(-?[\d.]+)", h)
    lat, lon = (float(m.group(1)), float(m.group(2))) if m else (None, None)
    m = re.search(r"!19s([\w-]+)", h)
    pid = m.group(1) if m else None
    name = c["n"]
    body = [x for x in lines if x and x != name and x != "Sponsored"]
    rating = count = None
    gcat = addr = status = phone = None
    ICON = re.compile(r"[\ue000-\uf8ff]")
    STAT = re.compile(r"^(Open|Closed|Opens|Closes|Temporarily|Permanently)\b")
    for raw in body:
        x = ICON.sub("", raw).strip(" ·")
        if not x or x in ("Website", "Directions") or x.startswith('"'):
            continue
        m = RATING.match(x)
        if m:
            rating, count = float(m.group(1)), int(m.group(2).replace(",", ""))
            continue
        if x == "No reviews":
            continue
        parts = [q.strip() for q in x.split("·") if q.strip()]
        if not parts:
            continue
        last = parts[-1]
        is_phone = (
            bool(re.fullmatch(r"(\+65 ?)?[\d ]{8,13}", last))
            and sum(ch.isdigit() for ch in last) >= 8
        )
        if STAT.match(parts[0]) or (is_phone and len(parts) == 1):
            if status is None and phone is None:
                if is_phone:
                    phone = re.sub(r"^\+65 ?", "", last)
                    parts = parts[:-1]
                status = " · ".join(parts) or None
            continue
        if gcat is None and addr is None:
            if len(parts) >= 2:
                gcat, addr = parts[0], ", ".join(parts[1:])
            elif re.search(r"\d", parts[0]):
                addr = parts[0]
            else:
                gcat = parts[0]
            continue
        break
    return dict(
        fid=fid,
        pid=pid,
        name=name,
        lat=lat,
        lon=lon,
        rating=rating,
        count=count,
        gcat=gcat,
        addr=addr,
        status=status,
        phone=phone,
        sponsored=sponsored,
    )


def parse_single(r):
    """A search that opened one shop directly: read the shop from the saved page text."""
    pg = r.get("page") or {}
    h = pg.get("url", "")
    if "/maps/place/" not in h:
        return None
    m = re.search(r"!1s(0x[0-9a-f]+:0x[0-9a-f]+)", h)
    m2 = re.search(r"!3d(-?[\d.]+)!4d(-?[\d.]+)", h)
    if not m or not m2:
        return None
    lines = [x.strip() for x in pg.get("text", "").split("\n")]
    name = pg.get("h1") or ""
    rating = count = None
    gcat = addr = status = phone = None
    for i, x in enumerate(lines):
        if (
            rating is None
            and re.fullmatch(r"\d\.\d", x)
            and i + 1 < len(lines)
            and re.fullmatch(r"\(([\d,]+)\)", lines[i + 1])
        ):
            rating, count = float(x), int(lines[i + 1].strip("()").replace(",", ""))
            if i + 2 < len(lines):
                g = re.sub(r"[\ue000-\uf8ff]", "", lines[i + 2]).strip(" ·")
                if g and not g.startswith(("Permanently", "Temporarily", "Overview")):
                    gcat = g
        if x == "\ue0c8" and i + 1 < len(lines) and addr is None:
            addr = re.sub(r",? \d{6}$", "", lines[i + 1])
        if status is None and re.match(
            r"^(Open|Closed|Opens|Closes|Temporarily closed|Permanently closed)\b", x
        ):
            status = x
        if (
            x == "\ue0b0"
            and i + 1 < len(lines)
            and re.fullmatch(r"[\d ]{8,13}", lines[i + 1])
        ):
            phone = lines[i + 1]
    if any(l.startswith("Permanently closed") for l in lines[:12]):
        status = "Permanently closed"
    return dict(
        fid=m.group(1),
        pid=None,
        name=name,
        lat=float(m2.group(1)),
        lon=float(m2.group(2)),
        rating=rating,
        count=count,
        gcat=gcat,
        addr=addr,
        status=status,
        phone=phone,
        sponsored=False,
    )


def places(queries):
    P = {}
    for k, r in queries.items():
        cat, term, town = k.split("|")
        pos = 0
        one = parse_single(r) if r.get("fail") else None
        if one and one["name"]:
            q = P.setdefault(one["fid"], dict(one, found=[], seen=r["at"]))
            for f in ("rating", "count", "gcat", "addr", "status", "phone"):
                if q.get(f) is None and one.get(f) is not None:
                    q[f] = one[f]
            q["found"].append((cat, term, town, 1))
            q["single"] = cat
        for c in r["cards"]:
            p = parse_card(c)
            if p["sponsored"] or not p["fid"]:
                continue
            pos += 1
            q = P.setdefault(p["fid"], dict(p, found=[], seen=r["at"]))
            for f in ("rating", "count", "gcat", "addr", "status", "phone"):
                if q.get(f) is None and p.get(f) is not None:
                    q[f] = p[f]
            q["found"].append((cat, term, town, pos))
    return P


if __name__ == "__main__":
    Q = load_queries()
    P = places(Q)
    fails = [k for k, r in Q.items() if r.get("fail")]
    print(
        len(Q),
        "queries,",
        len(fails),
        "failed;",
        sum(len(r["cards"]) for r in Q.values()),
        "cards;",
        len(P),
        "places",
    )
    print("fails:", fails[:20])
    have = collections.Counter()
    for p in P.values():
        for f in ("rating", "gcat", "addr", "status", "phone", "lat"):
            if p.get(f) is not None:
                have[f] += 1
    print(dict(have))
    by = collections.defaultdict(collections.Counter)
    for p in P.values():
        for cat in {f[0] for f in p["found"]}:
            by[cat][p["gcat"]] += 1
    for cat, c in by.items():
        print(
            "\n##",
            cat,
            sum(c.values()),
            "\n  " + "; ".join(f"{g}:{n}" for g, n in c.most_common(28)),
        )
    st = collections.Counter(
        re.sub(r"\d[\d:]*", "N", p["status"] or "-") for p in P.values()
    )
    print("\nstatus shapes:", st.most_common(30))
