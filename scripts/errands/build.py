"""Build the all-Singapore errands data: towns, services, remarks, rank. Stdlib only.
Usage: build.py   (prints a report and samples of each remark; emit.py writes the files)"""

import json, re, sys, math, csv, collections, datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import parse, acra, paths

RX = lambda s: re.compile(s, re.I)

# id, label, search words for the page, core Google categories, "maybe" categories (kept only when the
# service's own search found the place, and shown with a remark), name words that rescue a vague category,
# callout (the trade comes to you, so an address without a shop is normal)
SERVICES = [
    (
        "stationery",
        "Stationery and art",
        ["pen", "paper", "notebook", "stationer", "art supplies", "school", "bookshop"],
        r"^(stationery store|office supply store|art supply store|pen store|school supply store|craft store)$",
        r"^(book store)$",
        r"stationer|art supplies|bookstore|popular",
        False,
    ),
    (
        "printing",
        "Printing and copying",
        [
            "print",
            "photocopy",
            "copy",
            "binding",
            "lamination",
            "name card",
            "flyer",
            "poster",
            "banner",
            "sticker",
        ],
        r"^(print shop|digital printing service|commercial printer|copy shop|screen printer|screen printing shop|sticker manufacturer|banner store|sign shop|printing equipment supplier|bookbinder|digital printer|custom label printer|offset printing service|invitation printing service|t-shirt store|custom t-shirt store)$",
        r"^(photo shop)$",
        r"print|photocopy|copy cent",
        False,
    ),
    (
        "photos",
        "Passport and ID photos",
        ["passport", "photo", "ic photo", "visa photo", "studio"],
        r"^(passport photo processor|photo shop|photo lab|photography studio|portrait studio|photo booth)$",
        r"^(photographer|photography|print shop|photography service)$",
        r"photo|foto",
        False,
    ),
    (
        "shoe-repair",
        "Shoe and bag repair",
        ["cobbler", "heel", "sole", "shoe", "bag", "zip", "leather"],
        r"^(shoe repair shop|leather repair service|shoe shining service|bag repair|handbags shop repair)$",
        r"^(shoe store|leather goods store|luggage repair service)$",
        r"cobbler|shoe repair|shoe & key|shoe and key|mister minit|bag repair",
        False,
    ),
    (
        "keys",
        "Keys and locks",
        ["key", "lock", "locksmith", "duplicate", "door"],
        r"^(locksmith|key duplication service|lock store|emergency locksmith service)$",
        r"^(shoe repair shop|hardware store|security system supplier|safe & vault shop)$",
        r"locksmith|key cut|key dup|lock ",
        True,
    ),
    (
        "watch",
        "Watch repair and batteries",
        ["watch", "battery", "strap", "clock"],
        r"^(watch repair service|clock repair service|watch repair shop)$",
        r"^(watch store|clock watch maker|watch manufacturer|jewelry repair service)$",
        r"watch repair|watch service|watch clinic",
        False,
    ),
    (
        "tailor",
        "Tailors and alterations",
        ["tailor", "alter", "hem", "zip", "sew", "dress", "trousers", "suit"],
        r"^(tailor|clothing alteration service|custom tailor|men's tailor|dressmaker|sewing shop|sewing company|bridal shop alteration)$",
        r"^(dry cleaner|laundry service|clothing store)$",
        r"tailor|alteration|alter\b",
        False,
    ),
    (
        "laundry",
        "Laundry and dry cleaning",
        ["laundry", "dry clean", "wash", "iron", "curtain cleaning", "laundromat"],
        r"^(laundry service|laundromat|dry cleaner|laundry|coin operated laundry equipment supplier|self service laundry)$",
        r"^$",
        r"laundry|laundromat|dry clean",
        False,
    ),
    (
        "phone",
        "Phone repair",
        ["phone", "screen", "iphone", "samsung", "battery", "tablet"],
        r"^(mobile phone repair shop|phone repair service|cell phone repair|electronics repair shop)$",
        r"^(cell phone store|cell phone accessory store|computer repair service|telecommunications service provider)$",
        r"phone repair|mobile repair|iphone repair|fix phone|screen repair",
        False,
    ),
    (
        "computer",
        "Computer repair",
        ["computer", "laptop", "pc", "macbook", "data recovery"],
        r"^(computer repair service|computer service|computer support and services|data recovery service)$",
        r"^(computer store|electronics repair shop|mobile phone repair shop|computer consultant)$",
        r"computer repair|laptop repair|pc repair|macbook repair",
        False,
    ),
    (
        "bicycle",
        "Bicycle and scooter repair",
        ["bicycle", "bike", "scooter", "pmd", "tyre", "puncture"],
        r"^(bicycle repair shop|bicycle shop|bicycle store|electric bicycle store|used bicycle shop|electric motor scooter dealer|electric scooter repair)$",
        r"^(motor scooter repair shop|motor scooter dealer|sporting goods store)$",
        r"bicycle|bike shop|bikes?\b|cycle",
        False,
    ),
    (
        "framing",
        "Picture framing",
        ["frame", "framing", "picture", "art", "certificate"],
        r"^(picture frame shop|framing service|art framing)$",
        r"^(art gallery|art supply store)$",
        r"\bfram(e|es|ing|er)\b",
        False,
    ),
    (
        "appliance",
        "Appliance repair",
        ["appliance", "washing machine", "fridge", "tv", "fan", "oven", "repair"],
        r"^(appliance repair service|television repair service|washer & dryer repair service|refrigerator repair service|small appliance repair service|sewing machine repair service|appliances customer service|electronics repair shop|microwave oven repair service|vacuum cleaner repair shop|audio visual equipment repair service|electrical repair shop)$",
        r"^(repair service|air conditioning repair service)$",
        r"appliance repair|washing machine|fridge repair|tv repair|electrical repair",
        True,
    ),
    (
        "optician",
        "Opticians and spectacle repair",
        [
            "spectacles",
            "glasses",
            "optician",
            "optometrist",
            "contact lens",
            "eye test",
        ],
        r"^(optician|optometrist|eye care center|contact lenses supplier|eyewear store)$",
        r"^(sunglasses store)$",
        r"optic|optom|eyewear|spectacle",
        False,
    ),
    (
        "post",
        "Post office",
        ["post", "stamp", "parcel", "mail", "singpost"],
        r"^(post office)$",
        r"^$",
        r"post office",
        False,
    ),
    (
        "barber",
        "Barbers and haircuts",
        ["haircut", "barber", "hair", "trim", "shave"],
        r"^(barber shop|barber|hair salon|hairdresser|unisex hairdresser|kids hair salon)$",
        r"^$",
        r"barber|haircut|hair cut",
        False,
    ),
    (
        "money",
        "Money changers",
        ["money changer", "currency", "exchange", "ringgit", "foreign", "remit"],
        r"^(currency exchange service)$",
        r"^(money transfer service)$",
        r"money ?changer|exchange",
        False,
    ),
    (
        "pawn",
        "Pawn shops",
        ["pawn", "gold", "loan", "valuemax", "maxi-cash"],
        r"^(pawn shop)$",
        r"^$",
        r"pawn",
        False,
    ),
    (
        "pet",
        "Pet grooming",
        ["pet", "dog", "cat", "groom", "bath"],
        r"^(pet groomer|mobile pet grooming service|dog groomer|cat groomer)$",
        r"^(pet shop|pet store|pet care service|pet boarding service|pet supply store)$",
        r"groom",
        False,
    ),
    (
        "car",
        "Car repair and batteries",
        ["car", "workshop", "battery", "tyre", "servicing", "mechanic", "aircon"],
        r"^(car repair and maintenance service|auto repair shop|mechanic|car battery store|tire shop|tyre shop|auto body shop|oil change service|auto electrical service|brake shop|wheel alignment service|auto air conditioning service|auto tune up service|transmission shop|vehicle repair shop|auto radiator repair service|car service|auto machine shop|auto bodywork mechanic|wheel store|truck repair shop)$",
        r"^(repair service|auto parts store|car inspection station)$",
        r"car workshop|auto ?(repair|service|garage)|car battery|motor (repair|work|service)|tyre|car servic",
        False,
    ),
    (
        "aircon",
        "Aircon servicing",
        ["aircon", "air con", "air conditioner", "chemical wash", "gas", "cooling"],
        r"^(air conditioning contractor|air conditioning repair service|hvac contractor|air duct cleaning service|air conditioning system supplier|air conditioning store)$",
        r"^(repair service|handyman/handywoman/handyperson|cleaning service)$",
        r"air ?con|air-con|cooling|aircond",
        True,
    ),
    (
        "handyman",
        "Plumbers and handymen",
        [
            "plumber",
            "handyman",
            "leak",
            "tap",
            "pipe",
            "electrician",
            "drill",
            "install",
            "toilet",
        ],
        r"^(handyman/handywoman/handyperson|handyman|plumber|electrician|plumbing supply store plumber|drainage service|water works|hot water system supplier plumber|electrical installation service)$",
        r"^(repair service|contractor|general contractor)$",
        r"plumb|handyman|electrician",
        True,
    ),
    (
        "jewellery",
        "Jewellers",
        ["jewel", "gold", "ring", "necklace", "diamond", "resize"],
        r"^(jewelry store|jeweler|jewelry repair service|goldsmith|jewelry designer|diamond dealer|gold dealer|silversmith|jewelry buyer|jewelry appraiser|jewelry engraver|wedding ring shop)$",
        r"^$",
        r"jewel|goldsmith",
        False,
    ),
    (
        "trophy",
        "Trophies and engraving",
        ["trophy", "engrave", "medal", "plaque", "award", "name tag"],
        r"^(trophy shop|engraver|metal engraver|glass engraver|awards supplier|laser cutting service engraving)$",
        r"^(gift shop|sign shop|print shop|promotional products supplier)$",
        r"troph|engrav|medal|plaque|award",
        False,
    ),
    (
        "curtain",
        "Curtains and upholstery",
        ["curtain", "blinds", "sofa", "upholstery", "cushion", "window"],
        r"^(curtain store|curtains shop|blinds shop|curtain supplier and maker|window treatment store|upholstery shop|curtain and upholstery cleaning service|drapery store|shade store|upholstery cleaning service)$",
        r"^(interior designer|home goods store|furniture repair shop)$",
        r"curtain|blinds|upholst",
        False,
    ),
]
VAGUE = RX(
    r"^(repair service|shop|store|general store|service establishment|corporate office|company|business center|none|)$"
)
QUERY_CATS = {"money": {"money", "pawn"}}  # which services each query group may feed

ADVERT = RX(
    r"\b(cheap|cheapest|affordable|#1|no\.? ?1|near me|island ?-?wide|trusted|reliable|emergency|same day|lowest price|top rated)\b"
)
ADVERT_SG = RX(r"\b(singapore|sg)\b")
STUFF = RX(
    r"\b(repairs?|services?|servicing|aircon|plumbers?|plumbing|handyman|locksmiths?|laptop|computer|notebook|pc|phone|electrician|fix|installation|washing|door|window|lock|hdb|condo|specialist|expert)\b"
)
INDUSTRIAL = RX(
    r"industrial|techplace|tech ?park|bizhub|biz ?hub|enterprise (hub|one|centre)|warehouse|food ?xchange|north ?star|autobay|auto ?point|motor ?hub|carros|workshop|factory|wcega|vertex|oxley biz|win ?5|primz|e9 premium|nordcom|north ?spring|woodlands (spectrum|horizon|11|bizhub)|kaki bukit|ubi (ave|avenue|road|rd|crescent|cres|techpark)|sin ming (lane|drive|dr|autocity)|defu lane|toh guan|tagore|mandai (estate|link|foodlink)|loyang (way|dr|drive|lane|cres)|changi south|tuas|gul |joo koon|pioneer (road|sector|cres)|senoko|gambas|yishun industrial|admiralty st|bukit batok (crescent|cres|st(reet)? 2[2-4])|ang mo kio (industrial|st(reet)? 6[1-6])|eunos (ave|avenue)|tai seng|macpherson (rd|road)|genting lane|kallang (way|pudding|place)|tannery|playfair|harper rd|pandan (loop|cres)|jalan (pemimpin|besut|tukang)|penjuru|soon lee|boon lay way|sungei kadut|kranji|alexandra (terrace|village)|bukit merah (lane|central)|henderson rd|leng kee|pasir panjang|chin bee|benoi|neythal|woodlands (close|loop|link|walk|industrial|terrace)|serangoon north ave [45]|yio chu kang rd|upper paya lebar|aljunied (ave|rd|road)|paya lebar (cres|way)|tampines (st(reet)? 9[23]|north drive|industrial)|bedok (industrial|north (ave 4|st(reet)? 5)|south rd)|chai chee (lane|rd|road)"
)
STREET_END = r"(st|street|ave|avenue|rd|road|dr|drive|cres|crescent|central|lane|ln|walk|link|ring|rise|pl|place|way|close|cl|north|south|east|west|n|s|e|w|park|view|field|field walk|field ln|grove|green|heights|terrace|ter|loop|circle|cir|bahru|besar|kechil|\d{1,3})"
PLAIN_ADDR = RX(
    r"^(blk\.?|block)? ?\d+[a-z]? [a-z .']+?"
    + STREET_END
    + r"( "
    + STREET_END
    + r")*( \d{1,3})?(,? singapore)?( \d{6})?$"
)
UNIT = RX(r"#? ?(b?\d{1,2}) ?- ?([\w/]+)")


def title(s):
    return " ".join(w.capitalize() if w not in ("MO",) else "Mo" for w in s.split())


# ---------- towns ----------
def load_towns():
    g = json.load(open(paths.cache() / "planning.geojson"))
    out = []
    for f in g["features"]:
        pr = f["properties"]
        geom = f["geometry"]
        polys = (
            geom["coordinates"]
            if geom["type"] == "MultiPolygon"
            else [geom["coordinates"]]
        )
        rings = [[(x[0], x[1]) for x in poly[0]] for poly in polys]
        name = "Central Area" if pr["CA_IND"] == "Y" else title(pr["PLN_AREA_N"])
        xs = [x for r in rings for x, _ in r]
        ys = [y for r in rings for _, y in r]
        out.append(
            dict(
                name=name,
                area=title(pr["PLN_AREA_N"]),
                rings=rings,
                box=(min(xs), min(ys), max(xs), max(ys)),
            )
        )
    return out


def inside(ring, x, y):
    c = False
    j = len(ring) - 1
    for i in range(len(ring)):
        xi, yi = ring[i]
        xj, yj = ring[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            c = not c
        j = i
    return c


def town_of(towns, lon, lat):
    for t in towns:
        b = t["box"]
        if (
            b[0] <= lon <= b[2]
            and b[1] <= lat <= b[3]
            and any(inside(r, lon, lat) for r in t["rings"])
        ):
            return t
    return None


LATK = math.cos(math.radians(1.35))


def metres(a, b):
    return math.hypot(
        (a["lon"] - b["lon"]) * LATK * 111320, (a["lat"] - b["lat"]) * 110574
    )


# ---------- services ----------
SV = [
    dict(
        id=s[0],
        label=s[1],
        words=s[2],
        core=RX(s[3]),
        maybe=RX(s[4]),
        name=RX(s[5]),
        callout=s[6],
    )
    for s in SERVICES
]


def services_of(p):
    g = (p["gcat"] or "").strip()
    gl = g.lower()
    found = collections.defaultdict(lambda: 99)
    for cat, term, town, pos in p["found"]:
        for c in QUERY_CATS.get(cat, {cat}):
            found[c] = min(found[c], pos)
    out = {}
    for s in SV:
        if s["core"].match(gl):
            out[s["id"]] = "core"
        elif s["id"] in found and s["maybe"].match(gl):
            out[s["id"]] = "maybe"
        elif s["id"] in found and VAGUE.match(gl) and s["name"].search(p["name"]):
            out[s["id"]] = "name"
    if "post" in out and (
        re.search(
            r"post ?box|posting box|mail ?box|postal box|pop ?station|pop ?drop|locker|self[- ]service|kiosk|\\bsam\\b",
            p["name"],
            re.I,
        )
        or not re.search(r"sing ?post|singapore post|post office", p["name"], re.I)
    ):
        del out["post"]
    if p.get("single") and not g and not out:
        for c in QUERY_CATS.get(p["single"], {p["single"]}):
            if c != "pawn":
                out[c] = "core"
    # a name can also upgrade a "maybe": a "Cell phone store" called "... Phone Repair" is a repair shop
    for s in SV:
        if out.get(s["id"]) == "maybe" and s["name"].search(p["name"]):
            out[s["id"]] = "name"
    return out


# ---------- hours ----------
def sunday(p):
    st = p["status"]
    if not st:
        return None, None
    st = st.replace(" ", " ")
    if st.startswith("Permanently"):
        return None, "gone"
    if st.startswith("Temporarily"):
        return None, "temp"
    hour = (
        datetime.datetime.fromisoformat(p["seen"].replace("Z", "+00:00"))
        + datetime.timedelta(hours=8)
    ).hour
    m = re.match(r"Open 24 hours", st)
    if m:
        return "Open 24 hours", None
    m = re.match(r"Open · Closes (\S+ [ap]m)(?: · Reopens (\S+ [ap]m))?", st)
    if m:
        return f"Sunday: closes {m.group(1)}" + (
            f", reopens {m.group(2)}" if m.group(2) else ""
        ), None
    m = re.match(r"Closes soon · (\S+ [ap]m)", st)
    if m:
        return f"Sunday: closes {m.group(1)}", None
    m = re.match(r"(?:Closed · Opens|Opens soon ·) (\S+ [ap]m)$", st)
    if m:
        return f"Sunday: opens {m.group(1)}", None
    m = re.match(r"Closed · Opens (\S+ [ap]m) (\w{3})\b", st)
    if m:
        when = "Closed on Sunday" if hour < 13 else "Closed on Sunday afternoon"
        return f"{when}. Opens {m.group(1)} {m.group(2)}", "sunclosed"
    m = re.match(r"Closed · Opens (\S+ [ap]m)", st)
    if m:
        return f"Sunday: opens {m.group(1)}", None
    if st == "Open now":
        return "Open when checked on Sunday", None
    if st == "Closed":
        return "Closed when checked on Sunday", "sunclosed"
    return st, None


# ---------- remarks ----------
def brand(name):
    n = name.lower()
    n = re.sub(r"\(.*?\)|\[.*?\]", " ", n)
    n = re.split(r" @ | - | – | \| |, | at ", n)[0]
    n = re.sub(r"\b(pte|ltd|llp|singapore|sg|outlet|branch|store|shop)\b", " ", n)
    n = re.sub(r"[^a-z0-9&+' ]", " ", n)
    return re.sub(r"\s+", " ", n).strip()


ABBR = {
    "STREET": "ST",
    "ST.": "ST",
    "AVENUE": "AVE",
    "AVE.": "AVE",
    "ROAD": "RD",
    "RD.": "RD",
    "DRIVE": "DR",
    "DR.": "DR",
    "CRESCENT": "CRES",
    "NORTH": "NTH",
    "N": "NTH",
    "SOUTH": "STH",
    "S": "STH",
    "E": "EAST",
    "W": "WEST",
    "CENTRAL": "CTRL",
    "UPPER": "UPP",
    "BUKIT": "BT",
    "JALAN": "JLN",
    "LORONG": "LOR",
    "COMMONWEALTH": "C'WEALTH",
    "CLOSE": "CL",
    "PLACE": "PL",
    "PARK": "PK",
    "GARDENS": "GDNS",
    "GARDEN": "GDN",
    "HEIGHTS": "HTS",
    "TERRACE": "TER",
    "KAMPONG": "KG",
    "TANJONG": "TG",
    "LN": "LANE",
    "CTR": "CTRL",
}


def norm_street(x):
    t = re.sub(r"[,()]", " ", x.upper()).split()
    return " ".join(ABBR.get(w, ABBR.get(w.rstrip("."), w.rstrip("."))) for w in t)


def load_hdb():
    H = {}
    streets = set()
    for r in csv.DictReader(open(paths.cache() / "hdb.csv")):
        st = norm_street(r["street"])
        streets.add(st)
        H[(r["blk_no"].upper(), st)] = (
            r["residential"],
            r["commercial"] == "Y"
            or r["market_hawker"] == "Y"
            or r["miscellaneous"] == "Y",
        )
    return H, sorted(streets, key=len, reverse=True)


HDB, HDB_STREETS = load_hdb()


def hdb_of(addr):
    a = " " + norm_street(UNIT.sub(" ", addr)) + " "
    st = next((x for x in HDB_STREETS if " " + x + " " in a), None)
    if not st:
        return None
    m = (
        re.search(r"\b(?:BLK|BLOCK)\.? ?(\d+[A-Z]?)\b", a)
        or re.search(r"(?<![#\w-])(\d{1,4}[A-Z]?) " + re.escape(st) + " ", a)
        or re.match(r" (\d{1,4}[A-Z]?) ", a)
    )
    if not m:
        return None
    return HDB.get((m.group(1), st))


def address_kind(p):
    a = (p["addr"] or "").strip()
    if not a:
        return "none", None
    m = UNIT.search(a)
    level = None
    if m:
        lv = m.group(1).upper()
        level = -1 if lv.startswith("B") else int(lv)
    h = hdb_of(a)
    if h:
        res, com = h
        if res == "Y" and level is not None and level >= (2 if not com else 3):
            return "flat", level
        if res == "Y" and not com and level is None:
            return "homeblock", None
        return "shop", level
    if INDUSTRIAL.search(a):
        return "industrial", level
    return "other", level


def remarks(p, sid, how, sv, chains, perfect_share):
    """Return (list of [kind, text], warn). kind: w = warning (listed after shops without one), i = information."""
    out = []
    warn = False
    kind, level = p["akind"]
    g = p["gcat"]
    if p["closed"] == "temp":
        out.append(["w", "Google marks it temporarily closed. Call before you go."])
        warn = True
    if how == "maybe" and g:
        art = "an" if g[0].lower() in "aeiou" else "a"
        out.append(
            ["w", f"Google lists it as {art} {g.lower()}. Ask if it does this job."]
        )
        warn = True
    words = len(STUFF.findall(p["name"]))
    stuffed = (
        bool(ADVERT.search(p["name"]))
        or (
            bool(ADVERT_SG.search(p["name"]))
            and words >= 1
            and not re.search(r"pte\.? ?ltd|llp", p["name"], re.I)
        )
        or words >= 4
    )
    if stuffed and (sv["callout"] or kind in ("flat", "homeblock", "none")):
        out.append(
            [
                "w",
                "The name reads like an advert, not a shop sign. Ask who does the work and the full price.",
            ]
        )
        warn = True
    if kind == "flat" and not sv["callout"]:
        out.append(
            ["w", f"The address is a flat on floor {level}, not a shop. Call first."]
        )
        warn = True
    elif kind == "homeblock" and not sv["callout"]:
        out.append(
            ["w", "The address is a housing block with no shop units. Call first."]
        )
        warn = True
    elif kind in ("flat", "homeblock"):
        out.append(
            [
                "i",
                "No shop front: the address is a housing block. This trade comes to you, so call.",
            ]
        )
    elif kind == "industrial" and not sv["callout"] and sid != "car":
        out.append(["i", "Industrial building. Call before a walk-in."])
    if p["rating"] is None:
        out.append(["i", "No reviews on Google."])
    else:
        if p["count"] < 10:
            out.append(
                [
                    "i",
                    f"Only {p['count']} review{'s' if p['count'] != 1 else ''}, so the score can change a lot.",
                ]
            )
        elif p["rating"] < 3.5:
            out.append(["i", "Rated low. Read the reviews before you go."])
        elif p["rating"] >= 5.0 and p["count"] >= 50:
            out.append(
                [
                    "i",
                    f"A perfect 5.0 from {p['count']:,} reviews is unusual. Read the lowest and the newest reviews.",
                ]
            )
    if p.get("acra"):
        y = p["acra"][0]
        out.append(
            [
                "g" if y <= 2016 else "i",
                f"In the business register at this street since {y}.",
            ]
        )
    n = chains.get(p["brand"], 0)
    if n >= 4:
        out.append(
            ["i", f"Chain with {n} listed branches. The score is for this branch only."]
        )
    out.sort(key=lambda r: "wgi".index(r[0]))
    return out, warn


def build(report=True):
    Q = parse.load_queries()
    P = parse.places(Q)
    towns = load_towns()
    rows = []
    stats = collections.Counter()
    for p in P.values():
        if p["lat"] is None:
            stats["nolatlon"] += 1
            continue
        t = town_of(towns, p["lon"], p["lat"])
        if not t:
            stats["outside"] += 1
            continue
        hours, closed = sunday(p)
        if closed == "gone":
            stats["gone"] += 1
            continue
        if p["rating"] is None and not p["phone"] and not hours:
            stats["ghost"] += 1
            continue
        sv = services_of(p)
        if not sv:
            stats["noservice"] += 1
            continue
        p.update(
            town=t["name"],
            area=t["area"],
            hours=hours,
            closed=closed,
            sv=sv,
            brand=brand(p["name"]),
            akind=address_kind(p),
            acra=acra.match(p["name"], p["addr"], norm_street),
        )
        rows.append(p)
    chains = collections.Counter(p["brand"] for p in rows if p["brand"])
    # prior mean per service for the shrunk score
    prior = {}
    for s in SV:
        r = [
            (p["rating"], p["count"])
            for p in rows
            if s["id"] in p["sv"] and p["rating"] is not None
        ]
        prior[s["id"]] = (sum(v for v, _ in r) / len(r)) if r else 4.2
    for p in rows:
        p["entries"] = {}
        for sid, how in p["sv"].items():
            s = next(x for x in SV if x["id"] == sid)
            rem, warn = remarks(p, sid, how, s, chains, None)
            m = prior[sid]
            C = 20
            score = (
                (p["rating"] * p["count"] + m * C) / (p["count"] + C)
                if p["rating"] is not None
                else None
            )
            p["entries"][sid] = dict(remarks=rem, warn=warn, score=score)
    if report:
        print(dict(stats), len(rows), "kept of", len(P))
        print("prior:", {k: round(v, 2) for k, v in prior.items()})
        bt = collections.Counter(p["town"] for p in rows)
        print("towns:", bt.most_common(60))
        bs = collections.Counter(s for p in rows for s in p["sv"])
        print("services:", bs.most_common())
        bh = collections.Counter(h for p in rows for h in p["sv"].values())
        print("how:", bh)
        bk = collections.Counter(p["akind"][0] for p in rows)
        print("address kinds:", bk)
        rk = collections.Counter(
            r[1][:40] for p in rows for e in p["entries"].values() for r in e["remarks"]
        )
        print("remarks:", rk.most_common(20))
        print("chains:", [c for c in chains.most_common(25)])
    return rows, towns, prior, Q


if __name__ == "__main__":
    rows, towns, prior, Q = build()
    import random

    random.seed(3)

    def show(p):
        return f"{p['name'][:44]:44s} | {p['gcat']} | {p['addr']} | {p['rating']}({p['count']}) | {p['town']} | {p['akind']} | {p['hours']}"

    for label, test in [
        (
            "ADVERT",
            lambda p: any(
                "advert" in r[1] for e in p["entries"].values() for r in e["remarks"]
            ),
        ),
        ("UPPER", lambda p: p["akind"][0] == "upper"),
        ("INDUSTRIAL", lambda p: p["akind"][0] == "industrial"),
        ("NOUNIT", lambda p: p["akind"][0] == "nounit"),
        ("MAYBE", lambda p: "maybe" in p["sv"].values()),
        ("NAME", lambda p: "name" in p["sv"].values()),
    ]:
        hit = [p for p in rows if test(p)]
        print(f"\n== {label} {len(hit)}")
        for p in random.sample(hit, min(9, len(hit))):
            print("  ", show(p), {k: v for k, v in p["sv"].items()})
