"""Turn the extracted mentions into one list of places, and write the raw tables of the study.

Reads $SGFOOD_CACHE/parsed/*.jsonl, the article classes in $SGFOOD_CACHE/posts/*.classes.jsonl and the
map files in $SGFOOD_CACHE/geo (geo.py fetches them). Writes research/singapore-food/raw/:

    articles.tsv   one row per article that names a place
    places.tsv     one row per place
    mentions.tsv   one row per place named in an article
    prices.tsv     one row per dish price

Run:  python3 scripts/singapore-food/places.py
"""

from __future__ import annotations

import csv
import json
import math
import re
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from web import CACHE  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / "research/singapore-food/raw"
WINDOW = "2023-01-01"
NAMES = {
    "eatbook": "Eatbook",
    "sethlui": "Seth Lui",
    "danielfooddiary": "Daniel Food Diary",
    "ieatishootipost": "ieatishootipost",
    "thesmartlocal": "TheSmartLocal",
    "honeycombers": "Honeycombers",
    "misstamchiak": "Miss Tam Chiak",
    "hungrygowhere": "HungryGoWhere",
}
# An outlet whose "modified" dates come from a mass edit: only the published date counts (see prereg Deviations).
MASS_EDIT_SHARE = 0.25

SPONSORED_CLASS = re.compile(r"advertorial|category-chope$|sponsored")
NEWS_CLASS = re.compile(
    r"^category-(?:news|new-openings|deals|recipes|feature-new-hot|feature-recipe|feature-product|quizzes)$|^group-recipe$"
)
HAWKER_CLASS = re.compile(r"hawker|coffee-?shop|street-food|zi-char|kopitiam")
CAFE_CLASS = re.compile(
    r"cafe|dessert|bakery|bubble-tea|confectionary|ice-cream|coffee$|-tea$"
)
REST_CLASS = re.compile(
    r"restaurant|casual-dining|fine-dining|buffet|omakase|bar$|nightlife"
)
FAST = re.compile(
    r"^(?:mcdonald'?s|kfc|burger king|subway|jollibee|mos burger|texas chicken|popeyes|wingstop|pizza hut|domino'?s|long john silver'?s|a&w|shake shack|five guys|4 ?fingers|carl'?s jr|wendy'?s|taco bell|marrybrown|chick-fil-a|guzman y gomez|wok hey|stuff'?d|old chang kee|yoshinoya|sukiya)\b",
    re.I,
)
HAWKER_WORD = re.compile(
    r"\b(?:food centre|food center|hawker|market|kopitiam|coffee ?shop|coffeeshop|food ?court|eating house|koufu|foodfare|food republic|kimly|broadway|canteen|food village|food hub|foodhub|makansutra|timbre\+)\b",
    re.I,
)
REST_WORD = re.compile(
    r"\b(?:restaurant|ristorante|bistro|bar|grill|izakaya|omakase|steakhouse|dining|brasserie|trattoria|osteria|pub|tavern|kappo|sushi|yakiniku|teppanyaki|hotpot|hot pot|steamboat|buffet|lounge)\b",
    re.I,
)
HAWKER_DISH = re.compile(
    r"\b(?:chicken rice|duck rice|noodles?|mee|kway teow|kway chap|bee hoon|prata|nasi lemak|nasi padang|porridge|fish ?ball|wan ?t[oa]n|satay|rojak|popiah|carrot cake|lor mee|laksa|bak kut teh|yong tau foo|western food|economic|cai fan|fish soup|chwee kueh|hokkien|roasted? (?:meat|delight)|char siew|claypot rice|ban mian|mee hoon kueh|thunder tea|fried kway|oyster omelette|goreng pisang|you tiao|tau huay|soya bean)\b",
    re.I,
)
TITLE_KIND = [
    (
        "h",
        re.compile(
            r"\bhawker|food centre|\bmarket\b|kopitiam|coffee ?shop|food ?court|\bstalls?\b",
            re.I,
        ),
    ),
    (
        "c",
        re.compile(
            r"\bcaf[eé]s?\b|\bbaker|dessert|\bcoffee\b|gelato|ice[- ]cream", re.I
        ),
    ),
    (
        "r",
        re.compile(
            r"\brestaurants?\b|omakase|fine dining|buffet|\bbars?\b|steakhouse", re.I
        ),
    ),
]
CAFE_WORD = re.compile(
    r"\b(?:caf[eé]|coffee|roasters?|bakery|bakehouse|bakes|patisserie|p[aâ]tisserie|gelato|ice ?cream|creamery|dessert|desserts|tea ?house|bubble tea|boulangerie|donuts?|doughnuts?|waffles?|toast|espresso|matcha)\b",
    re.I,
)

CUISINES = [
    (
        "Japanese",
        r"japan|sushi|ramen|izakaya|omakase|donburi|udon|soba|tonkatsu|yakiniku|tempura|unagi|gyudon|yakitori|teppan|\bdon\b|katsu",
    ),
    (
        "Korean",
        r"korea|kimchi|bibimbap|tteok|jjigae|\bkbbq\b|k-bbq|bingsu|seoul|jjajang|gimbap|kimbap",
    ),
    ("Thai", r"\bthai|tom ?yum|mookata|boat noodle|pad thai|bangkok|siam\b"),
    ("Vietnamese", r"vietnam|\bpho\b|banh ?mi|saigon|hanoi"),
    (
        "Indian",
        r"india|prata|thosai|dosa|biryani|briyani|tandoor|naan|masala|curry house|murtabak|chapati",
    ),
    (
        "Malay",
        r"malay|nasi lemak|nasi padang|mee rebus|mee soto|lontong|satay|ayam|penyet|rendang|warong|warung|muslim|indonesia|bakso|gepuk|kampong|kampung",
    ),
    ("Italian", r"ital|pizza|pasta|trattoria|osteria|pizzeria|gelato"),
    ("Mexican", r"mexic|taco|burrito|quesadilla"),
    (
        "Middle Eastern",
        r"middle eastern|turkish|kebab|lebanese|shawarma|mediterranean|persian",
    ),
    (
        "Dessert",
        r"dessert|ice ?cream|gelato|waffle|bingsu|tau huay|beancurd|chendol|ice kachang|cake shop|creamery|churros|mochi|tang yuan",
    ),
    (
        "Bakery",
        r"baker|bakehouse|patisserie|boulangerie|croissant|sourdough|donut|doughnut|bread|bagel|tart\b|tarts\b|puff|pastry|confection",
    ),
    ("Coffee", r"coffee|espresso|roaster|kopi\b"),
    (
        "Drinks",
        r"bubble tea|\bbbt\b|milk tea|juice|\btea\b|bar\b|brewery|cocktail|wine",
    ),
    ("Seafood", r"seafood|crab|fish head|oyster|lobster|zi char|tze char|cze char"),
    (
        "Western",
        r"western|burger|steak|grill|bistro|brunch|american|french|british|fish (?:and|&|n) chips|chop|european|spanish|german|sandwich|deli\b|smokehouse|bbq",
    ),
    (
        "Local",
        r"bak chor mee|minced (?:meat|pork) noodle|laksa|hokkien mee|char kway teow|carrot cake|kolo mee|wan ?ton|chicken rice|kway chap|lor mee|prawn (?:noodle|mee)|fish ?ball|mee pok|rojak|popiah|chwee kueh|yong tau foo|nasi|economic|cai fan|kaya|nanyang|hainanese|peranakan|nyonya|singapore",
    ),
    (
        "Chinese",
        r"chinese|dim sum|porridge|congee|teochew|cantonese|hokkien|sichuan|szechuan|mala|hot ?pot|steamboat|la mian|lamian|xiao long bao|dumpling|roast(?:ed)? (?:meat|duck)|duck rice|bak kut teh|hong kong|taiwan|shanghai|claypot|ban mian|noodle|fried rice|bao\b|pau\b|soup|herbal",
    ),
]
CUISINE_RE = [(c, re.compile(p, re.I)) for c, p in CUISINES]
CLASS_CUISINE = [
    ("Japanese", "japan"),
    ("Korean", "korea"),
    ("Thai", "thai"),
    ("Vietnamese", "vietnam"),
    ("Indian", "india"),
    ("Malay", "malay"),
    ("Malay", "indonesia"),
    ("Italian", "ital"),
    ("Mexican", "mexic"),
    ("Western", "western"),
    ("Western", "european"),
    ("Chinese", "chinese"),
    ("Chinese", "cantonese"),
    ("Chinese", "teochew"),
    ("Chinese", "taiwan"),
    ("Chinese", "hong-kong"),
    ("Local", "singaporean"),
    ("Local", "singapore-food"),
    ("Dessert", "dessert"),
    ("Bakery", "bakery"),
    ("Bakery", "confection"),
    ("Drinks", "bubble-tea"),
    ("Fusion", "fusion"),
]

GENERIC = set(
    "the restaurant restaurants cafe coffee stall kitchen singapore sg pte ltd bar bistro eating house food foods co and by at outlet original famous traditional authentic delights delight shop store express cuisine of a".split()
)


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    s = s.replace("&", " and ").replace("'", "")
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def tokens(name: str) -> tuple[str, ...]:
    return tuple(t for t in norm(name).split() if t not in GENERIC)


def same_name(a: str, b: str) -> bool:
    """Rule 4: after generic words are dropped, the words of one name are all among the words of the other."""
    ta, tb = tokens(a), tokens(b)
    if not ta or not tb:
        return norm(a) == norm(b)
    if "".join(ta) == "".join(tb):
        return True
    small, big = (
        (set(ta), set(tb)) if len(set(ta)) <= len(set(tb)) else (set(tb), set(ta))
    )
    if small <= big:
        return len(small) >= 2 or len(next(iter(small))) >= 6
    return False


# ---------------------------------------------------------------- map


def load_geo():
    geo = CACHE / "geo"
    table: dict[str, list[tuple[float, float]]] = defaultdict(list)
    with (geo / "osm_postcodes.csv").open() as f:
        for line in f:
            parts = line.rstrip("\n").split("\t")
            if (
                len(parts) == 3
                and re.fullmatch(r"\d{6}", parts[0])
                and parts[1]
                and parts[2]
            ):
                table[parts[0]].append((float(parts[1]), float(parts[2])))
    hawker = {}
    for ft in json.load(open(geo / "hawker.geojson"))["features"]:
        p = ft["properties"]
        lon, lat = ft["geometry"]["coordinates"][:2]
        code = str(p.get("ADDRESSPOSTALCODE") or "").zfill(6)
        hawker[code] = (p.get("NAME") or "", lat, lon)
        table[code].append((lat, lon))
    known = {}
    for code, pts in table.items():
        pts.sort()
        known[code] = pts[len(pts) // 2]
    areas = []
    for ft in json.load(open(geo / "planning.geojson"))["features"]:
        p = ft["properties"]
        name = "Central Area" if p.get("CA_IND") == "Y" else p["PLN_AREA_N"].title()
        g = ft["geometry"]
        polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
        for poly in polys:
            ring = [(x[0], x[1]) for x in poly[0]]
            xs, ys = [x for x, _ in ring], [y for _, y in ring]
            areas.append((name, min(xs), min(ys), max(xs), max(ys), ring))
    return known, hawker, areas


def inside(lon: float, lat: float, ring) -> bool:
    hit = False
    j = len(ring) - 1
    for i in range(len(ring)):
        xi, yi = ring[i]
        xj, yj = ring[j]
        if (yi > lat) != (yj > lat) and lon < (xj - xi) * (lat - yi) / (yj - yi) + xi:
            hit = not hit
        j = i
    return hit


def town_of(lat: float, lon: float, areas) -> str:
    for name, x0, y0, x1, y1, ring in areas:
        if x0 <= lon <= x1 and y0 <= lat <= y1 and inside(lon, lat, ring):
            return name
    return ""


class Geo:
    def __init__(self):
        self.known, self.hawker, self.areas = load_geo()
        self.by_prefix: dict[str, list[str]] = defaultdict(list)
        for code in self.known:
            for n in (4, 3, 2):
                self.by_prefix[code[:n]].append(code)
        self.cache: dict[str, tuple[float, float, str, str]] = {}

    def find(self, code: str) -> tuple[float, float, str, str]:
        """(lat, lon, town, how). how is 'exact', or the number of leading digits shared with the nearest known code."""
        if code in self.cache:
            return self.cache[code]
        out = (0.0, 0.0, "", "")
        if code in self.known:
            lat, lon = self.known[code]
            out = (lat, lon, town_of(lat, lon, self.areas), "exact")
        else:
            for n in (4, 3, 2):
                near = self.by_prefix.get(code[:n])
                if near:
                    best = min(near, key=lambda c: abs(int(c) - int(code)))
                    lat, lon = self.known[best]
                    out = (lat, lon, town_of(lat, lon, self.areas), f"near{n}")
                    break
        self.cache[code] = out
        return out


def metres(a: tuple[float, float], b: tuple[float, float]) -> float:
    return math.hypot((a[0] - b[0]) * 110_574, (a[1] - b[1]) * 111_320)


# ---------------------------------------------------------------- articles


def load_classes() -> dict[str, set[str]]:
    out = {}
    for path in (CACHE / "posts").glob("*.classes.jsonl"):
        for line in path.open():
            r = json.loads(line)
            out[r["url"]] = set(r["classes"])
    return out


def load_articles():
    classes = load_classes()
    arts = []
    for path in sorted((CACHE / "parsed").glob("*.jsonl")):
        rows = [json.loads(line) for line in path.open()]
        # The share of articles published before the window that carry a modified date inside it.
        full = next(
            (
                q
                for q in (
                    CACHE / "posts" / f"{path.stem}.titles.jsonl",
                    CACHE / "posts" / f"{path.stem}.jsonl",
                )
                if q.exists()
            ),
            None,
        )
        dates = (
            [
                (json.loads(line)["date"], json.loads(line)["modified"])
                for line in full.open()
            ]
            if full
            else []
        )
        before = [m for d, m in dates if d < WINDOW]
        mass = (
            bool(before)
            and sum(m >= WINDOW for m in before) / len(before) > MASS_EDIT_SHARE
        )
        for r in rows:
            c = classes.get(r["url"], set())
            r["classes"] = c
            if r["published"] < WINDOW and mass:
                continue
            if r["notfood"] or (
                r["outlet"] == "sethlui"
                and c
                and (
                    "section-food" not in c
                    or (
                        "country-singapore" not in c
                        and any(x.startswith("country-") for x in c)
                    )
                )
            ):
                continue
            if any(
                re.search(
                    r"overseas|malaysia|indonesia|thailand|hongkong|bangkok|seoul|taipei|tokyo|sydney|london|jakarta",
                    x,
                )
                for x in c
                if x.startswith("category-")
            ):
                continue
            r["sponsored"] = int(
                r["sponsored"] or any(SPONSORED_CLASS.search(x) for x in c)
            )
            r["closed"] = int(r["closed"] or "tag-closed" in c)
            r["news"] = int(r["news"] or any(NEWS_CLASS.search(x) for x in c))
            arts.append(r)
        print(
            f"{path.stem}: {len(rows)} parsed, {sum(1 for a in arts if a['outlet'] == path.stem)} kept{' (modified dates ignored: mass edit)' if mass else ''}",
            flush=True,
        )
    return arts


# ---------------------------------------------------------------- venues for unit-only addresses

VENUE_END = r"(?:Food Centre|Food Center|Hawker Centre|Market & Food Centre|Market and Food Centre|Market|Food Village|Food Hub|Mall|Plaza|Point|Square|Centre|City|Hub|Junction|Place|Complex|Shopping Centre|Galleria|Arcade|Village|Building|Tower|Towers|Walk|Hotel|Terminal \d|Airport)"
VENUE_RE = re.compile(rf"\b((?:[A-Z0-9][\w'&+@.-]*\s+){{0,5}}{VENUE_END})\b")


def learn_venues(arts, hawker) -> dict[str, str]:
    """Building and hawker centre names -> postal code, learned from address lines that carry both."""
    votes: dict[str, Counter] = defaultdict(Counter)
    for code, (name, _, _) in hawker.items():
        if name:
            votes[norm(name)][code] += 5
    for a in arts:
        for it in a["items"]:
            for ad in it["addrs"]:
                if not ad.get("postal") or not ad.get("line"):
                    continue
                for seg in re.split(r",|\(|\)|⏎", ad["line"]):
                    seg = seg.strip()
                    m = VENUE_RE.search(seg)
                    if m and not re.match(r"^\d", m[1]):
                        votes[norm(m[1])][ad["postal"]] += 1
    out = {}
    for name, c in votes.items():
        code, n = c.most_common(1)[0]
        if specific(name) and n >= 2 and n / sum(c.values()) >= 0.6:
            out[name] = code
    return out


VENUE_GENERIC = set(
    "food centre center hawker market and mall plaza the shopping village point square city hub building complex tower towers junction place walk hotel airport terminal galleria arcade blk block of at 1 2 3 4".split()
)


def specific(name: str) -> bool:
    """A building name that names one building: "zion riverside food centre", not "food centre" or "market and food centre"."""
    words = name.split()
    own = [w for w in words if w not in VENUE_GENERIC]
    return len(words) >= 2 and len(own) >= 1 and not all(w.isdigit() for w in own)


STREET = re.compile(
    r"\b(\d{1,4}[A-Z]?)\s+((?:[A-Z][A-Za-z']*\.?\s+){1,4}?(?:Road|Rd|Street|St|Avenue|Ave|Drive|Dr|Lane|Lorong|Lor|Crescent|Cres|Walk|Way|Link|Boulevard|Blvd|Quay|Terrace|Close|Rise|Place|Central|View|Green|Park|Hill|Square|Bahru|Heights|Gardens|Grove|Circle|Loop)\b\.?(?:\s+\d{1,2}[A-Z]?\b)?|(?:Lorong|Jalan|Lor|Jln)\s+(?:\d{1,2}\s+)?[A-Z][A-Za-z']*(?:\s+[A-Z][A-Za-z']*){0,2})"
)
SHORT = {
    "rd": "road",
    "st": "street",
    "ave": "avenue",
    "dr": "drive",
    "lor": "lorong",
    "cres": "crescent",
    "blvd": "boulevard",
    "jln": "jalan",
}


def street_key(text: str) -> str:
    """ "Blk 137 Tampines St 11" and "137 Tampines Street 11" give the same key."""
    m = STREET.search(text)
    if not m:
        return ""
    words = [SHORT.get(w, w) for w in norm(m[1] + " " + m[2]).split()]
    return " ".join(words)


def learn_streets(arts) -> dict[str, str]:
    """House number and street -> postal code, learned from address lines that carry both."""
    votes: dict[str, Counter] = defaultdict(Counter)
    for a in arts:
        for it in a["items"]:
            for ad in it["addrs"]:
                if ad.get("postal") and ad.get("line"):
                    key = street_key(ad["line"])
                    if key:
                        votes[key][ad["postal"]] += 1
    return {
        k: c.most_common(1)[0][0]
        for k, c in votes.items()
        if c.most_common(1)[0][1] / sum(c.values()) >= 0.6
    }


def venue_postal(text: str, venues: dict[str, str]) -> str:
    best = ""
    for m in VENUE_RE.finditer(text):
        words = norm(m[1]).split()
        for k in range(len(words) - 1):
            cand = " ".join(words[k:])
            if specific(cand) and cand in venues and len(cand) > len(best):
                best = cand
    return venues.get(best, "")


# ---------------------------------------------------------------- places


def main() -> None:
    geo = Geo()
    arts = load_articles()
    venues = learn_venues(arts, geo.hawker)
    streets = learn_streets(arts)
    report = Counter()
    mentions = []  # dicts: article index, name, postal, unit, lat, lon, prices, line
    for ai, a in enumerate(arts):
        title_code = None
        for it in a["items"]:
            for ad in it["addrs"]:
                code = ad.get("postal") or ""
                if not code:
                    report["addresses with no postal code"] += 1
                    code = venue_postal(ad.get("venue") or "", venues)
                    if code:
                        report[
                            "addresses with no postal code, placed by the building name"
                        ] += 1
                    else:
                        code = streets.get(street_key(ad.get("venue") or ""), "")
                        if code:
                            report[
                                "addresses with no postal code, placed by the street address"
                            ] += 1
                    if not code and ad.get("unit"):
                        if title_code is None:
                            title_code = venue_postal(a["title"], venues)
                        code = title_code
                        if code:
                            report[
                                "addresses with no postal code, placed by the building in the title"
                            ] += 1
                if not code:
                    continue
                lat, lon, town, how = geo.find(code)
                if not town:
                    report["addresses with a postal code that could not be placed"] += 1
                    continue
                report[f"addresses placed: {how}"] += 1
                mentions.append(
                    {
                        "a": ai,
                        "name": it["name"],
                        "postal": code,
                        "unit": (ad.get("unit") or "").upper().replace(" ", ""),
                        "lat": lat,
                        "lon": lon,
                        "town": town,
                        "line": ad.get("line") or ad.get("venue") or "",
                        "it": id(it),
                        "prices": it["prices"],
                    }
                )
    print(f"{len(mentions)} mentions with a place on the map", flush=True)

    # Union mentions of the same name at the same postal code or within 300 m.
    parent = list(range(len(mentions)))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    grid: dict[tuple[int, int], list[int]] = defaultdict(list)
    for i, m in enumerate(mentions):
        grid[(int(m["lat"] / 0.003), int(m["lon"] / 0.003))].append(i)
    for (gy, gx), cell in grid.items():
        near = [
            j
            for dy in (-1, 0, 1)
            for dx in (-1, 0, 1)
            for j in grid.get((gy + dy, gx + dx), [])
        ]
        byname: dict[str, list[int]] = defaultdict(list)
        for j in near:
            for t in set(tokens(mentions[j]["name"])) or {norm(mentions[j]["name"])}:
                byname[t].append(j)
        for i in cell:
            mi = mentions[i]
            cands = {
                j
                for t in (set(tokens(mi["name"])) or {norm(mi["name"])})
                for j in byname.get(t, [])
                if j > i
            }
            # squashed spellings ("Raja Rani" and "Rajarani") share no word: compare them directly at the same postal code
            for j in cands | {
                j
                for j in near
                if j > i
                and mentions[j]["postal"] == mi["postal"]
                and "".join(tokens(mentions[j]["name"])) == "".join(tokens(mi["name"]))
            }:
                mj = mentions[j]
                if find(i) == find(j):
                    continue
                if (
                    mj["postal"] != mi["postal"]
                    and metres((mi["lat"], mi["lon"]), (mj["lat"], mj["lon"])) > 300
                ):
                    continue
                if not same_name(mi["name"], mj["name"]):
                    continue
                if (
                    mi["unit"]
                    and mj["unit"]
                    and mi["unit"] != mj["unit"]
                    and norm(mi["name"]) != norm(mj["name"])
                    and "".join(tokens(mi["name"])) != "".join(tokens(mj["name"]))
                ):
                    continue
                parent[find(j)] = find(i)
    groups: dict[int, list[int]] = defaultdict(list)
    for i in range(len(mentions)):
        groups[find(i)].append(i)

    places = []
    for members in groups.values():
        ms = [mentions[i] for i in members]
        name = Counter(m["name"] for m in ms).most_common(1)[0][0]
        postal = Counter(m["postal"] for m in ms).most_common(1)[0][0]
        unit = next(
            iter(
                [
                    u
                    for u, _ in Counter(
                        m["unit"] for m in ms if m["unit"] and m["postal"] == postal
                    ).most_common(1)
                ]
            ),
            "",
        )
        lat, lon, town, how = geo.find(postal)
        a_idx = sorted({m["a"] for m in ms})
        # kind and cuisine by votes
        kind = Counter()
        cui = Counter()
        if postal in geo.hawker:
            kind["h"] += 6
        if FAST.search(name):
            kind["f"] += 8
        if CAFE_WORD.search(name):
            kind["c"] += 3
        if REST_WORD.search(name):
            kind["r"] += 3
        if HAWKER_DISH.search(name):
            kind["h"] += 2
        kind["h"] += min(6, 3 * sum(1 for m in ms if HAWKER_WORD.search(m["line"])))
        for ai in a_idx:
            a = arts[ai]
            single = len(a["items"]) == 1
            cl = " ".join(sorted(a["classes"]))
            title = a["title"]
            if single:
                if HAWKER_CLASS.search(cl):
                    kind["h"] += 3
                if CAFE_CLASS.search(cl):
                    kind["c"] += 2
                if REST_CLASS.search(cl):
                    kind["r"] += 2
                for c, key in CLASS_CUISINE:
                    if key in cl:
                        cui[c] += 3
            # A title votes only when it names one kind: "40 Best Cafes, Restaurants And Stalls" says nothing.
            said = [k for k, rx in TITLE_KIND if rx.search(title)]
            if len(said) == 1:
                kind[said[0]] += 2 if single else 1
        for c, rx in CUISINE_RE:
            if rx.search(name):
                cui[c] += 4
        dishes = " ".join(p[0] for m in ms for p in m["prices"])
        for c, rx in CUISINE_RE:
            n = len(rx.findall(dishes))
            if n:
                cui[c] += min(n, 3)
        # Ties go to fast food, then hawker, then cafe, then restaurant. A place with no vote is a restaurant.
        k = (
            max("fhcr", key=lambda x: (kind[x], -"fhcr".index(x)))
            if max(kind.values(), default=0) > 0
            else "r"
        )
        cuisine = cui.most_common(1)[0][0] if cui else ("Local" if k == "h" else "")
        dates = sorted(arts[ai]["date"] for ai in a_idx)
        closed = any(arts[ai]["closed"] and len(arts[ai]["items"]) == 1 for ai in a_idx)
        places.append(
            {
                "members": members,
                "name": name,
                "postal": postal,
                "unit": unit,
                "lat": lat,
                "lon": lon,
                "town": town,
                "geo": how,
                "kind": k,
                "cuisine": cuisine,
                "first": dates[0],
                "last": dates[-1],
                "closed": int(closed),
                "arts": a_idx,
            }
        )
    places.sort(key=lambda p: (p["town"], norm(p["name"]), p["postal"]))
    for n, p in enumerate(places):
        p["id"] = f"s{n:05d}"
    place_of = {i: p["id"] for p in places for i in p["members"]}

    RAW.mkdir(parents=True, exist_ok=True)
    used = sorted({m["a"] for m in mentions})
    aid = {ai: f"a{n:05d}" for n, ai in enumerate(used)}
    n_places = Counter()
    seen_pairs = set()
    with (RAW / "mentions.tsv").open("w") as f:
        f.write("article_id\tplace_id\n")
        for i, m in enumerate(mentions):
            pair = (aid[m["a"]], place_of[i])
            if pair in seen_pairs:
                continue
            seen_pairs.add(pair)
            n_places[m["a"]] += 1
            f.write("\t".join(pair) + "\n")
    with (RAW / "articles.tsv").open("w") as f:
        w = csv.writer(
            f,
            delimiter="\t",
            lineterminator="\n",
            quoting=csv.QUOTE_NONE,
            escapechar="\\",
        )
        w.writerow(
            [
                "article_id",
                "outlet",
                "date",
                "published",
                "modified",
                "places",
                "guide",
                "sponsored",
                "news",
                "closed",
                "url",
                "title",
            ]
        )
        for ai in used:
            a = arts[ai]
            guide = int(n_places[ai] >= 3 and not a["sponsored"] and not a["news"])
            a["guide"] = guide
            w.writerow(
                [
                    aid[ai],
                    NAMES[a["outlet"]],
                    a["date"],
                    a["published"],
                    a["modified"],
                    n_places[ai],
                    guide,
                    a["sponsored"],
                    a["news"],
                    a["closed"],
                    a["url"],
                    a["title"].replace("\t", " "),
                ]
            )
    with (RAW / "places.tsv").open("w") as f:
        w = csv.writer(
            f,
            delimiter="\t",
            lineterminator="\n",
            quoting=csv.QUOTE_NONE,
            escapechar="\\",
        )
        w.writerow(
            [
                "id",
                "name",
                "kind",
                "cuisine",
                "town",
                "postal",
                "unit",
                "lat",
                "lon",
                "geo",
                "closed",
                "first_seen",
                "last_seen",
                "articles",
                "guides",
                "outlets_naming",
            ]
        )
        for p in places:
            g = [ai for ai in p["arts"] if arts[ai].get("guide")]
            w.writerow(
                [
                    p["id"],
                    p["name"].replace("\t", " "),
                    p["kind"],
                    p["cuisine"],
                    p["town"],
                    p["postal"],
                    p["unit"],
                    f"{p['lat']:.5f}",
                    f"{p['lon']:.5f}",
                    p["geo"],
                    p["closed"],
                    p["first"],
                    p["last"],
                    len(p["arts"]),
                    len(g),
                    len({arts[ai]["outlet"] for ai in g}),
                ]
            )
    rows = 0
    with (RAW / "prices.tsv").open("w") as f:
        w = csv.writer(
            f,
            delimiter="\t",
            lineterminator="\n",
            quoting=csv.QUOTE_NONE,
            escapechar="\\",
        )
        w.writerow(["place_id", "dish", "sgd", "mark", "note", "date", "article_id"])
        done = set()
        for i, m in enumerate(mentions):
            a = arts[m["a"]]
            if (m["a"], m["it"]) in done:
                continue  # an item with several outlets: its prices go to the first outlet only
            done.add((m["a"], m["it"]))
            if a.get("festive"):
                continue  # festive menus and promotions are not everyday prices
            for dish, price, mark, note in m["prices"]:
                w.writerow(
                    [
                        place_of[i],
                        dish.replace("\t", " "),
                        price,
                        mark,
                        note.replace("\t", " "),
                        a["published"],
                        aid[m["a"]],
                    ]
                )
                rows += 1
    guides = sum(1 for ai in used if arts[ai].get("guide"))
    print(
        f"{len(places)} places, {len(used)} articles ({guides} guides), {len(seen_pairs)} mentions, {rows} price rows"
    )
    for k, v in sorted(report.items()):
        print(f"  {k}: {v}")
    print(
        "  guides by outlet:",
        dict(
            Counter(NAMES[arts[ai]["outlet"]] for ai in used if arts[ai].get("guide"))
        ),
    )
    print("  places by kind:", dict(Counter(p["kind"] for p in places)))
    print(
        "  places by number of outlets naming them in a guide:",
        sorted(
            Counter(
                len({arts[ai]["outlet"] for ai in p["arts"] if arts[ai].get("guide")})
                for p in places
            ).items()
        ),
    )


if __name__ == "__main__":
    main()
