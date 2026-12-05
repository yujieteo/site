"""Read places, addresses and dish prices out of the downloaded articles (prereg "Extraction rules").

Writes $SGFOOD_CACHE/parsed/OUTLET.jsonl, one line per article in the window:

    {"outlet", "url", "date", "modified", "title", "sponsored", "evidence", "news", "closed",
     "items": [{"name", "how", "addrs": [{"postal", "unit"}], "prices": [[dish, sgd, mark, note]]}]}

Run:  uv run --no-project --with beautifulsoup4 --with lxml python scripts/singapore-food/parse.py [outlet ...]
"""

from __future__ import annotations

import csv
import json
import re
import sys
import unicodedata
from multiprocessing import Pool
from pathlib import Path

from bs4 import BeautifulSoup

sys.path.append(str(Path(__file__).resolve().parents[1] / "tampines"))
from guides import page_dates, sponsorship, title_of, BODY_SELECTORS, _densest  # noqa: E402

from web import CACHE, path_of  # noqa: E402

WINDOW = "2023-01-01"
API_OUTLETS = [
    "eatbook",
    "sethlui",
    "danielfooddiary",
    "ieatishootipost",
    "thesmartlocal",
    "honeycombers",
]
PAGE_OUTLETS = ["misstamchiak", "hungrygowhere"]

POSTAL = re.compile(r"(?:\bSingapore|\bS['’]?pore|\bSG|\bS)\s*[\(,]?\s*(\d{6})\b")
UNIT = re.compile(r"#\s?(B?\d{1,2})\s?-\s?([A-Z]?\d{1,4}[A-Z]?)", re.I)
BR = " ⏎ "

# Titles that mark an article as news of openings, promotions, events, festive menus or recipes (rule 5).
NEWS = re.compile(
    r"\b(?:new (?:cafes?|restaurants?|openings?|menus?|eateries|bars?|food places|places|hawker stalls|stalls|bakeries|dessert)|newly[- ]opened|opening soon|now open|opens? (?:in|at|on)|"
    r"1[- ]for[- ]1|one[- ]for[- ]one|promo(?:tion)?s?|deals?|discounts?|\d+% off|free flow|giveaway|vouchers?|"
    r"recipes?|how to (?:make|cook)|pop[- ]?ups?|bazaars?|pasar malam|festival|"
    r"christmas|cny|chinese new year|reunion dinner|mooncakes?|rice dumplings?|bak chang|hari raya|ramadan|iftar|deepavali|valentine|mother'?s day|father'?s day|national day|"
    r"log cakes?|yu ?sheng|pen cai|durian|"
    r"(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec) 20\d\d|20\d\d edition)\b",
    re.I,
)
FOOD = re.compile(
    r"\b(?:food|foods|foodie|eat|eats|eating|eatery|eateries|makan|restaurants?|caf[eé]s?|hawkers?|stalls?|kopitiams?|coffee ?shops?|food ?courts?|food centres?|markets?|dine|dining|diner|brunch|breakfast|lunch|dinner|supper|"
    r"desserts?|baker(?:y|ies)|bakes|pastr(?:y|ies)|cakes?|ice[- ]cream|gelato|waffles?|bubble tea|bbt|coffee|kopi|toast|bars?|bistro|izakaya|omakase|buffets?|high tea|"
    r"chicken rice|bak chor mee|bcm|laksa|prata|nasi lemak|nasi padang|ramen|sushi|sashimi|donburi|udon|pizza|pasta|burgers?|steaks?|noodles?|mee|dim sum|hot ?pot|steamboat|bbq|mookata|zi char|tze char|cze char|seafood|crab|"
    r"wan ?ton|char kway teow|hokkien mee|fish soup|bak kut teh|satay|rojak|popiah|carrot cake|chwee kueh|porridge|congee|kway chap|lor mee|prawn noodles?|duck rice|roast meat|char siew|yong tau foo|ban mian|economic rice|cai fan|"
    r"biryani|briyani|thosai|dosa|curry|korean|japanese|thai|vietnamese|indian|malay|chinese|italian|french|mexican|western|peranakan|nyonya|teochew|hokkien|cantonese|hainanese|sichuan|mala|halal|vegetarian|vegan|"
    r"tacos?|kebab|fried chicken|wings|sandwich(?:es)?|bagels?|croissants?|donuts?|doughnuts?|tarts?|pancakes?|bingsu|matcha|tea ?houses?|dumplings?|xiao long bao|bao|sourdough|salads?|poke|acai|yakiniku|tonkatsu|tempura|unagi|gyudon)\b",
    re.I,
)
NOT_FOOD = re.compile(
    r"\b(?:supermarkets?|grocer(?:y|ies|s)|caterers?|catering|hampers?|gifts?|vending|subscriptions?|things to do|activities|spas?|gyms?|massage|hair|nail|facial|hotels?|staycations?|"
    r"credit cards?|airlines?|flights?|cruises?|itinerary|instant noodles|snacks? to buy|cooking classes?|baking classes?|workshops?|wholesale|suppliers?)\b",
    re.I,
)
FESTIVE = re.compile(
    r"\b(?:christmas|xmas|cny|chinese new year|lunar new year|reunion|mooncakes?|mid[- ]autumn|rice dumplings?|bak chang|hari raya|ramadan|iftar|deepavali|valentine|mother'?s day|father'?s day|national day|log ?cakes?|yu ?sheng|pen ?cai|turkeys?|festive|1[- ]for[- ]1|one[- ]for[- ]one|promo(?:tion)?s?|deals?|discounts?|\d+% off|vouchers?|giveaway|takeaways?|deliver(?:y|ies))\b",
    re.I,
)
CLOSED = re.compile(
    r"\b(?:has closed|have closed|is closing|are closing|to close|closes (?:down|for good|after)|closing (?:down|for good|after|its doors)|closed (?:down|for good|permanently)|shut(?:s|ting)? down|last day|ceas(?:e|es|ing) operations?|calls? it quits|bids? farewell)\b",
    re.I,
)

# Headings that are never a place.
NOT_NAME = re.compile(
    r"^(?:the verdict|find out more|is it worth|ambience at|food at|what we (?:ate|tried|liked)|how to|where to|why |our (?:verdict|thoughts)|final verdict|worth (?:a|the)|directions?|getting here|parking|reservations?|book (?:a|now)|stall details|restaurant details|details|information|info|table of contents|contents|key takeaways|tl;?dr|read (?:this|our)|check out|conclusion|final thoughts?|verdict|summary|introduction|overview|faq|frequently asked|how to get|getting there|what to (?:eat|order|expect)|menu|price|prices|food|ambien[ct]e|service|the food|the place|address|opening hours|other related|related|also read|read (?:more|also)|you may|expected damage|our rating|rating|pros|cons|recommended dishes|photos?|video|map|contact|about|in summary|honourable mentions?|bonus|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b",
    re.I,
)
ADDR_START = re.compile(
    r"^(?:address\b|addr\b|location\b|where\b|blk\b|block\b|\d|#|[A-Z]?\d+[A-Z]?\s)",
    re.I,
)
ADDR_WORD = re.compile(
    r"\b(?:road|rd|street|st|avenue|ave|drive|dr|lane|lorong|lor|jalan|jln|crescent|cres|place|walk|way|link|boulevard|blvd|central|quay|terrace|close|rise|hill|park|square|view|green|bukit|tanjong|upper|north|south|east|west)\b\.?",
    re.I,
)

LEAD = {
    "the",
    "their",
    "a",
    "an",
    "our",
    "my",
    "try",
    "get",
    "order",
    "go",
    "for",
    "opt",
    "have",
    "enjoy",
    "also",
    "other",
    "others",
    "each",
    "every",
    "and",
    "or",
    "but",
    "with",
    "from",
    "this",
    "that",
    "these",
    "those",
    "its",
    "it",
    "we",
    "i",
    "you",
    "if",
    "while",
    "when",
    "at",
    "on",
    "in",
    "as",
    "like",
    "including",
    "include",
    "includes",
    "such",
    "both",
    "either",
    "pair",
    "add",
    "choose",
    "pick",
    "grab",
    "share",
    "start",
    "end",
    "finish",
    "then",
    "there",
    "here",
    "priced",
    "signature",
    "popular",
    "classic",
    "famous",
    "new",
    "house",
    "homemade",
    "handmade",
    "special",
    "is",
    "are",
    "was",
    "were",
    "be",
    "no",
    "not",
    "only",
    "just",
    "even",
    "more",
    "most",
    "plus",
    "of",
    "to",
    "by",
    "his",
    "her",
    "your",
    "one",
    "two",
    "three",
    "between",
    "namely",
    "especially",
    "particularly",
    "whereas",
    "though",
    "although",
    "because",
    "since",
    "so",
    "do",
    "don't",
    "must-try",
    "ordered",
    "had",
    "got",
    "tried",
    "came",
    "comes",
    "which",
    "what",
    "where",
    "who",
    "how",
    "u.p",
    "usual",
}
CONNECT = r"with|and|of|in|on|the|a|de|la|le|e|al|con|di|du|au|aux|n['’]|&|\+|w/|x|à|ala|à la|or"
WORD = r"[A-Z0-9À-Þ][\w'’\-&/éèêàùçñöüÉ]*(?:\.\w+)*"
DISH = re.compile(
    rf"((?:{WORD})(?:\s+(?:{WORD}|{CONNECT}))*)\s*"
    r"[\(\[]\s*((?:from|fr|frm|starting from|starts from|starts at|about|approx\.?|~)?\s*S?\$\s?\d{1,3}(?:[.,]\d{1,2})?(?:\s?\+{1,2})?(?:\s*(?:/|,|or|to|-|–)\s*S?\$?\s?\d{1,3}(?:[.,]\d{1,2})?(?:\s?\+{1,2})?)*)([^\)\]]{0,60})[\)\]]"
)
ONE_PRICE = re.compile(r"\$?\s?(\d{1,3}(?:[.,]\d{1,2})?)\s?(\+{0,2})")
SHARED = re.compile(
    r"\b(?:for (?:two|three|four|five|six|2|3|4|5|6|\d+ ?pax)|serves|good for|feeds|\d+ ?(?:-|to) ?\d+ ?pax|per (?:kg|100 ?g|dozen|bottle|jug|tower|bucket|box)|/ ?(?:kg|100 ?g)|whole|buffet|set for)\b",
    re.I,
)
PROMO = re.compile(
    r"\b(?:u\.?p\.?|usual|promo|promotion|discount|off|happy hour|student|member|voucher|deal|1-for-1)\b",
    re.I,
)


def clean(s: str) -> str:
    s = (
        unicodedata.normalize("NFKC", s)
        .replace("’", "'")
        .replace("‘", "'")
        .replace("“", '"')
        .replace("”", '"')
    )
    return re.sub(r"[ \t\xa0]+", " ", s).strip()


def blocks_of(html: str) -> list[tuple[str, str]]:
    """(tag, text) for each heading, paragraph and list item, in order. Line breaks become BR."""
    try:
        soup = BeautifulSoup(html, "lxml")
    except Exception:
        soup = BeautifulSoup(html, "html.parser")
    for tag in soup.find_all(
        [
            "script",
            "style",
            "noscript",
            "iframe",
            "form",
            "figure",
            "figcaption",
            "svg",
            "nav",
            "aside",
        ]
    ):
        tag.decompose()
    for br in soup.find_all("br"):
        br.replace_with(BR)
    out = []
    for el in soup.find_all(["h1", "h2", "h3", "h4", "h5", "p", "li", "div"]):
        if el.name == "div":
            # A div counts only when it holds text directly and no block children (some themes use divs for address boxes).
            if el.find(["p", "div", "h2", "h3", "h4", "li", "ul", "table"]):
                continue
        elif el.find_parent(["p", "li"]):
            continue
        text = clean(el.get_text(" ", strip=True))
        if text and text != "⏎":
            out.append(("h" if el.name[0] == "h" else "p", text))
    return out


def page_body(html: str):
    soup = BeautifulSoup(html, "lxml")
    title = title_of(soup)
    pub, mod = page_dates(soup, "")
    for sel in BODY_SELECTORS + ["article", "main"]:
        el = soup.select_one(sel)
        if el and len(el.get_text(" ", strip=True)) > 400:
            break
    else:
        el = _densest(soup)
    return title, pub, mod, str(el)


# Words that mark a sentence or a tagline when they stand in lower case. A name in title case may hold them ("The Only Burger").
SENTENCE = re.compile(
    r"\b(?:has|have|had|is|are|was|were|opens?|opened|opening|launch(?:es|ed)?|serves?|sells?|offers?|you|your|we|our|if|this|that|these|those|make|try|tried|must-try|will|can|now|here|there|why|what|how|where|when|"
    r"get|enjoy|love|loved|taking|refuel|excellent|comes?|brings?|returns?|debuts?|arrives?|lands?|should|don't|not|more|off|free|only|just|every|also|their|its|it's|they|from|over|"
    r"best|top|cheap|affordable|new|things|reasons|ways|tips|guide|review|verdict|thoughts|menu|price|prices|promo|deal|deals)\b|[%$?!]"
)
STARTER = re.compile(
    r"^(?:Why|How|What|Where|When|Viral|Inventor|Inside|An Inside|A Look|From|This|These|Things|Reasons|Review|Here|There|Do I|Is It|We|If|Get|At|On|For|Order|Background|Exclusive|Notes|Tips|Update|Updated|Editor|Photo|Photos|Image|Credit|Source|Read|See|Also|More|Other|Others|Check|Reserve|Visit|Follow|Website|Facebook|Instagram|Address|Opening|Hours|Price|Prices|Menu|The World's|World's|Singapore's|Asia's|(?:January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d)\b"
)
AREA_NAME = re.compile(
    r"(?:bugis|chinatown|orchard|katong|joo chiat|tiong bahru|holland village|dempsey|sentosa|jurong|jurong east|jurong west|tampines|bedok|yishun|woodlands|punggol|sengkang|hougang|serangoon|ang mo kio|bishan|toa payoh|clementi|bukit timah|bukit batok|bukit panjang|bukit merah|queenstown|geylang|kallang|novena|marine parade|pasir ris|changi|sembawang|choa chu kang|upper thomson|thomson|east coast|river valley|robertson quay|clarke quay|boat quay|tanjong pagar|telok ayer|raffles place|marina bay|city hall|dhoby ghaut|somerset|little india|kampong glam|haji lane|arab street|jalan besar|lavender|farrer park|balestier|macpherson|paya lebar|eunos|kembangan|siglap|tanjong katong|newton|bukit timah road|buona vista|one-north|harbourfront|vivocity|east siders|west siders|north siders)",
    re.I,
)
VERB_CUT = re.compile(
    r"\s+(?:has|have|is|are|opens?|reopens?|reopening|closes?|moves?|opening|to open|launch(?:es|ed)?|serves?|sells?|offers?|returns?|brings?|now (?:open|has|in|at)|will|review)\b.*$",
    re.I,
)


LOWER_OK = {
    "and",
    "by",
    "of",
    "the",
    "at",
    "de",
    "la",
    "le",
    "du",
    "di",
    "da",
    "el",
    "in",
    "on",
    "n",
    "x",
    "&",
    "@",
    "a",
    "to",
    "for",
    "with",
    "e",
    "y",
    "van",
    "von",
    "al",
}
GENERIC_NAME = re.compile(
    r"(?:snacks?|desserts?|mains?|drinks?|food|lunch|dinner|breakfast|brunch|supper|sides?|starters?|appetisers?|appetizers?|beverages?|coffee|tea|cocktails?|ambience|service|interior|location|overall|others?|bonus|noodles?|rice|seafood|sweets?|pastries|bakes|cakes?|western|chinese|japanese|korean|thai|indian|malay|halal|vegetarian|central|north|south|east|west|north-?east|town|cbd|orchard|"
    r"ice kacang|ice kachang|chendol|hum chim peng(?: with glutinous rice)?|you tiao|kaya toast|curry puff|egg tarts?|soya beancurd|tau huay|chee cheong fun|economic rice|mixed rice|yong tau foo|oyster omelette|fried rice|fried bee hoon|wanton noodles?|minced meat noodles?|fishball noodles?|braised duck|roast meat|western food|indian food|malay food|thai food|korean food|japanese food|fish head steamboat|chicken rice|nasi lemak|bak chor mee|laksa|hokkien mee|char kway teow|wanton mee|carrot cake|fish soup|prawn noodles?|roti prata|satay|dim sum|bak kut teh|kway chap|lor mee|duck rice|mookata|hotpot|ramen|sushi|pizza|pasta|burgers?|steak)",
    re.I,
)
VENUE_NAME = re.compile(
    r"\b(?:hawker centre|food centre|food center|market|mall|shopping centre|food village|mrt|plaza|interchange)$",
    re.I,
)


COMMON_WORD = set(
    "customisable customizable admission computer africa asia europe america overrun the yes okay ok no and or but with for from this that here there what why how when where who which more most best top new old good great nice big small hot cold sweet savoury spicy fresh cheap free open closed daily weekly today tomorrow tonight now soon later first second third last next final other others another all some any each every both one two three four five six seven eight nine ten price prices menu food foods drink drinks dish dishes meal meals set sets item items option options verdict review reviews summary conclusion intro overview note notes tips tip update updates bonus extra extras special specials signature signatures highlights highlight favourites favourite must try picks pick staff location address hours contact website instagram facebook parking halal vegetarian vegan takeaway delivery dine reservations reservation promotion promotions deals deal".split()
)


def plausible(t: str) -> str:
    t = re.sub(
        r"^(?:Make a reservation (?:for|at)|Reserve a table at|Book a table at)\s+",
        "",
        t,
    )
    t = VERB_CUT.sub("", t)
    t = re.sub(r"\s*[\(\[][^\)\]]*[\)\]]\s*$", "", t)
    t = re.sub(r"\s*\$\d.*$", "", t)
    t = re.sub(r",\s+.*$", "", t) if len(t.split(",")[0]) >= 3 else t
    t = clean(t).strip(" .,:;-–*")
    if (
        not t
        or len(t) > 60
        or len(t.split()) > 8
        or NOT_NAME.match(t)
        or SENTENCE.search(t)
        or STARTER.match(t)
        or AREA_NAME.fullmatch(t)
    ):
        return ""
    if not re.search(r"[A-Za-z]", t) or (
        not re.match(r"[A-Z0-9À-Þ'\"(]", t)
        and not (re.fullmatch(r"[a-z][\w.&'-]{3,}", t) and t not in COMMON_WORD)
    ):
        return ""
    words = [w for w in re.split(r"[\s\-]+", t) if w and w.lower() not in LOWER_OK]
    if any(w[0].islower() for w in words[1:]):
        return ""  # a tagline in sentence case, not a name: after the first word, a name has no word in lower case
    if (
        GENERIC_NAME.fullmatch(t)
        or VENUE_NAME.search(t)
        or ";" in t
        or re.search(
            r"\b(?:From|Officially|Deal|Deals|Delivery|Hotel Singapore|Supermarket|Food Street|Centre|Museum|School|Fragrances|Outfitters|Guide|Complex|Collection|Chef|Edition|Temple|Gallery|Catering|Station|Food Fair|Christmas|City|Version|Options?|Items?|Dishes|Picks?|Mentions?)$",
            t,
        )
    ):
        return ""
    if len(t.split()) == 1 and (len(t) < 3 or t.lower() in COMMON_WORD):
        return ""
    if re.search(
        r"\s(?:In|With|For|To|From|Has|Have|Is|Are|Opens|That|Which|Where|You|Your|This|Under|Below|Near|Till|Until|Including)(?:\s|$)",
        t,
    ):
        return ""  # a headline in title case, not a name
    if re.match(
        r"\d+\+? (?:Best|Places|Eateries|Restaurants|Cafes|Stalls|Things|New|Must|Food|Hawker|Spots|Dishes|Ways|Reasons|Affordable|Cheap|Halal|Popular|Famous)\b",
        t,
    ) or re.match(
        r"(?:Buy \d|The Smart Local|TheSmartLocal|Eatbook|Seth Lui|Daniel Food Diary|Honeycombers|Miss Tam Chiak|HungryGoWhere|MasterChef|Ex-)",
        t,
        re.I,
    ):
        return ""
    if re.search(
        r"(?:'s|') (?:Anniversary|New|Latest|First|Second|Third|Japanese|Korean|Summer|Winter|Christmas)\b",
        t,
    ) or re.search(r"\b(?:Menu|Outlet|Festival|Anniversary|Finalist|Pop-Up|Popup)$", t):
        return ""
    if re.match(
        r"(?:best for\b|best \w+(?: \w+){0,3} in singapore|otherwise\b)", t, re.I
    ) or t.count("(") != t.count(")"):
        return ""
    if re.match(
        r"\d{1,2}(?:\s*(?:to|-|–)\s*\d{1,2})? (?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b",
        t,
        re.I,
    ) or POSTAL.search(t):
        return ""
    if re.match(r"\d", t) and re.search(
        r"\b(?:road|rd|street|st|avenue|ave|drive|dr|lane|ln|lorong|crescent|cres|walk|way|link|boulevard|blvd|quay|terrace|close|rise|place|central|view|green|park)\.?$",
        t,
        re.I,
    ):
        return ""  # a street address, not a name
    return t


def heading_name(text: str) -> str:
    m = re.search(r"\(([^()#]{3,60}),\s*#\s?B?\d", text)
    if m:
        text = m[1]
    t = re.sub(
        r"^\s*(?:#?\d{1,3}\s*[\.\):\-–]\s*|\(\d{1,3}\)\s*)", "", text.replace("⏎", " ")
    )
    for n, part in enumerate(re.split(r"\s+[–—|]\s+|\s+-\s+|:\s+", t)[:2]):
        name = plausible(part)
        if name and (n == 0 or len(name.split()) <= 4):
            return name
    return ""


def first_line_name(block: str) -> str:
    """The name on the first line of an address block, when that line is not itself the address."""
    lines = [clean(x) for x in block.split("⏎")]
    lines = [x for x in lines if x]
    if len(lines) < 2:
        # "88 Congee, Blk 127 Lorong 1 Toa Payoh #02-29 Singapore 310127": a name, a comma, then the address.
        m = re.match(r"^([^,:|]{3,60})[,:]\s*(?:blk|block|\d|#)", block, re.I)
        if m and not ADDR_START.match(m[1]) and not ADDR_WORD.search(m[1]):
            return heading_name(
                re.sub(r"\s+(?:Unit|Address|Location)$", "", m[1].strip())
            )
        return ""
    first = lines[0]
    if re.match(r"^address updated", first, re.I) and len(lines) > 2:
        first = lines[1]
    if (
        POSTAL.search(first)
        or UNIT.search(first)
        or ADDR_START.match(first)
        or re.search(r"\d{4}\s?\d{4}|\bam\b|\bpm\b|https?:|www\.", first, re.I)
    ):
        return ""
    return heading_name(first)


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    s = s.replace("&", " and ").replace("'", "")
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def prices_in(text: str) -> list[list]:
    out, seen = [], set()
    for m in DISH.finditer(text):
        words = m[1].split()
        while words and (
            words[0].lower().strip(".,'") in LEAD
            or not words[0][0].isupper()
            and not words[0][0].isdigit()
        ):
            if words[0] == "You" and words[1:2] == ["Tiao"]:
                break
            words.pop(0)
        while words and words[-1].lower() in (
            "with",
            "and",
            "of",
            "in",
            "on",
            "the",
            "a",
            "or",
            "&",
            "x",
            "w/",
        ):
            words.pop()
        dish = " ".join(words).strip(" .,:;-")
        if (
            len(dish) < 3
            or len(words) > 9
            or not re.search(r"[a-z]", dish)
            or re.fullmatch(r"[\d\s.]+", dish)
        ):
            continue
        if re.fullmatch(
            r"(?:small|medium|regular|large|big|single|double|half|whole|full|hot|cold|iced|dine-in|takeaway|adult|adults|child|children|kids?|weekdays?|weekends?|lunch|dinner|\d+ ?(?:pcs?|pieces?|pax))",
            dish,
            re.I,
        ):
            continue  # a size or a sitting, not a dish
        note = clean(m[3])
        if (
            SHARED.search(note)
            or SHARED.search(dish)
            or PROMO.search(note)
            or PROMO.search(m[2])
        ):
            continue
        found = ONE_PRICE.findall(m[2])
        vals = []
        for num, mark in found:
            try:
                vals.append((float(num.replace(",", ".")), mark))
            except ValueError:
                pass
        if not vals:
            continue
        marks = [mk for _, mk in vals if mk]
        mark = (
            marks[0]
            if marks
            else (
                "++"
                if re.match(r"\s*\+\+", m[3])
                else "+"
                if re.match(r"\s*\+", m[3])
                else ""
            )
        )
        if re.search(r"\bnett\b", note, re.I):
            mark = ""
        vals.sort()
        price = vals[len(vals) // 2 if len(vals) % 2 else len(vals) // 2 - 1][
            0
        ]  # the middle size; the lower of two
        key = norm(dish)
        if key in seen:
            continue
        seen.add(key)
        out.append(
            [
                dish,
                price,
                mark,
                ("from; " if re.match(r"\s*(?:from|fr|frm|start)", m[2], re.I) else "")
                + ("sizes; " if len(vals) > 1 else "")
                + note[:30],
            ]
        )
    return out


def title_name(title: str) -> str:
    title = re.sub(
        r"^\s*[\[\(]\s*(?:closed|permanently closed|moved|relocated)[^\]\)]*[\]\)]\s*",
        "",
        title,
        flags=re.I,
    )
    return heading_name(re.split(r"\s+Review\b", title)[0])


UNIT_BARE = re.compile(r"(?<![\w#-])(B?\d{1,2})-([A-Z]?\d{1,4}[A-Z]?)(?![\w-])")
OPEN_LINE = re.compile(r"⏎\s*(?:Open|Opening hours)\s*:", re.I)


def is_address(t: str) -> bool:
    """A block with a postal code; or a short line with a unit number such as "Zion Riverside Food Centre #01-17";
    or an address line followed by opening hours, such as "Tampines Mall, 01-50, 4 Tampines Central ⏎ Open: ..."."""
    if POSTAL.search(t):
        return len(t) < 700
    if OPEN_LINE.search(t) and len(t) < 500:
        first = t.split("⏎")[0]
        return len(first) <= 130 and bool(re.search(r"\d", first)) and "," in first
    m = UNIT.search(t)
    if not m or len(t) > 260:
        return False
    line = next(x for x in t.split("⏎") if UNIT.search(x))
    return (
        len(line) <= 130
        and len(line.split()) <= 18
        and not re.search(
            r"\b(?:is|are|was|were|has|have|you|we|i|their|this|that)\b", line, re.I
        )
    )


def venue_hint(t: str) -> str:
    """The words around a unit number, without the unit, hours or phone: a building or hawker centre name."""
    line = next((x for x in t.split("⏎") if UNIT.search(x)), "")
    line = re.split(r"\||opening hours|tel:|\bdaily\b", line, flags=re.I)[0]
    line = UNIT.sub(" ", line)
    line = re.sub(r"^[^:]{3,60}:\s*", "", line) if ":" in line else line
    return clean(re.sub(r"[,;()]+", " ", line))[:80]


OUTLET_LINE = re.compile(r"\b(?:outlet|branch|flagship|store|location)s?$", re.I)


def slug_name(url: str, text: str) -> str:
    """The place name as the article writes it, found from the words of the address slug (for titles that do not start with the name)."""
    drop = {
        "review",
        "singapore",
        "sg",
        "opens",
        "reopens",
        "new",
        "outlet",
        "jan",
        "feb",
        "mar",
        "apr",
        "may",
        "jun",
        "jul",
        "aug",
        "sep",
        "oct",
        "nov",
        "dec",
    }
    slug = [
        w
        for w in re.split(r"[^a-z0-9]+", url.rstrip("/").rsplit("/", 1)[-1].lower())
        if w and w not in drop and not re.fullmatch(r"20\d\d", w)
    ]
    if not 2 <= len(slug) <= 7:
        return ""
    m = re.search(
        r"\b"
        + r"[^A-Za-z0-9\n]{1,4}(?:(?:and|&)[^A-Za-z0-9\n]{1,3})?".join(
            re.escape(w) for w in slug
        )
        + r"\b",
        text,
        re.I,
    )
    return heading_name(m[0]) if m else ""


def article_name(title: str, url: str, text: str) -> str:
    """The subject of a one-place article."""
    m = re.match(r"^(.{2,60}?)\s+Review\b", title)
    if m and plausible(m[1]):
        return plausible(m[1])
    return slug_name(url, text) or title_name(title)


RELATED_TAIL = re.compile(
    r"(?:people also read|other related entries|check out our other|related posts|related articles|you may also like|you might also like|read next)",
    re.I,
)


def _strip_related_tail(blocks: list[tuple[str, str]]) -> list[tuple[str, str]]:
    for i, (_, t) in enumerate(blocks):
        if i > len(blocks) * 0.3 and RELATED_TAIL.match(t):
            return blocks[:i]
    return blocks


def _name_address_blocks(
    blocks: list[tuple[str, str]],
    addr: list[int],
    last_heading: dict[int, tuple[int, str]],
) -> list[tuple[int, str, str]]:
    """Name each address block: its own first line, else the heading above it."""
    named: list[tuple[int, str, str]] = []
    for i in addr:
        tag, text = blocks[i]
        if tag == "h":
            named.append((i, heading_name(UNIT.sub("", text)), "heading"))
            continue
        labelled = re.search(
            r"⏎\s*Address\s*:", text, re.I
        )  # "Parkway Parade ⏎ Address: 80 Marine Parade Road": an outlet label, then the address
        skip_own = (
            labelled
            or re.match(r"^\s*(?:address|location|where)\b", text, re.I)
            or (
                OPEN_LINE.search(text)
                and not POSTAL.search(text)
                and not UNIT.search(text)
            )
        )
        own = "" if skip_own else first_line_name(text)
        head = last_heading[i][1]
        if own and OUTLET_LINE.search(own):
            own = ""
        elif own and head and norm(own).split()[:1] == norm(head).split()[:1]:
            own = ""  # the heading's name again with a branch: an outlet of the heading's place
        if own:
            named.append((i, own, "line"))
        elif head:
            named.append((i, head, "heading"))
        else:
            named.append((i, "", ""))
    return named


def _extract_title_item(
    blocks: list[tuple[str, str]],
    addr: list[int],
    postals: set[str],
    title: str,
    url: str,
) -> list[dict]:
    nm = article_name(title, url, "\n".join(t for _, t in blocks))
    if not nm:
        return []
    units = UNIT.findall(" ".join(blocks[i][1] for i in addr))
    addrs = [
        {
            "postal": p,
            "unit": "",
            "line": next(
                (
                    clean(x)[:140]
                    for i in addr
                    for x in blocks[i][1].split("⏎")
                    if p in x
                ),
                "",
            ),
        }
        for p in sorted(postals)
    ]
    if len(postals) == 1 and units:
        addrs[0]["unit"] = "#%s-%s" % units[0]
    return [
        {
            "name": nm,
            "how": "title",
            "addrs": addrs,
            "prices": prices_in(" . ".join(t for _, t in blocks)),
        }
    ]


def _parse_block_addrs(tag: str, text: str) -> list[dict]:
    ps = POSTAL.findall(text)
    us = UNIT.findall(text)
    if ps:
        lines = [x for x in text.split("⏎") if POSTAL.search(x)]
        return [
            {
                "postal": p,
                "unit": ("#%s-%s" % us[k])
                if len(us) == len(ps)
                else (("#%s-%s" % us[0]) if len(ps) == 1 and us else ""),
                "line": clean(lines[k] if len(lines) == len(ps) else lines[0])[:140],
            }
            for k, p in enumerate(ps)
        ]
    if us:
        return [
            {
                "postal": "",
                "unit": "#%s-%s" % us[0],
                "venue": "" if tag == "h" else venue_hint(text),
            }
        ]
    first = clean(text.split("⏎")[0])
    bare = UNIT_BARE.findall(first)
    return [
        {
            "postal": "",
            "unit": ("#%s-%s" % bare[0]) if bare else "",
            "venue": first[:140],
        }
    ]


def _group_named_items(
    blocks: list[tuple[str, str]],
    named: list[tuple[int, str, str]],
    last_heading: dict[int, tuple[int, str]],
) -> list[dict]:
    """Consecutive address blocks with the same name are one item with several outlets."""
    items: list[dict] = []
    for i, nm, how in named:
        if not nm:
            continue
        addrs = _parse_block_addrs(blocks[i][0], blocks[i][1])
        if items and norm(items[-1]["name"]) == norm(nm):
            seen_keys = {(x["postal"], x["unit"]) for x in items[-1]["addrs"]}
            items[-1]["addrs"] += [
                a for a in addrs if (a["postal"], a["unit"]) not in seen_keys
            ]
            items[-1]["last"] = i
            continue
        head = (
            i if blocks[i][0] == "h" else last_heading[i][0] if how == "heading" else -1
        )
        items.append(
            {
                "name": nm,
                "how": how,
                "addrs": addrs,
                "first": i,
                "last": i,
                "head": head,
            }
        )
    return items


def _name_mentions_in_span(
    blocks: list[tuple[str, str]], name: str, lo: int, hi: int
) -> int:
    words = norm(name).split()
    key = " ".join(words[:2]) if len(words) > 1 else (words[0] if words else "")
    if not key:
        return 0
    return sum(norm(t).count(key) for _, t in blocks[max(lo, 0) : hi])


def _item_price_window(
    it: dict,
    addr: list[int],
    heads: list[int],
    n_blocks: int,
    forward: bool,
    reach: int,
) -> tuple[int, int]:
    prev_addr = max((i for i in addr if i < it["first"]), default=-1)
    next_addr = min((i for i in addr if i > it["last"]), default=n_blocks)
    next_head = min((i for i in heads if i > it["last"]), default=n_blocks)
    if it["how"] == "heading" and it["head"] == it["first"]:
        # The heading is the address: the item runs to the next heading.
        return it["head"], min(next_head, it["head"] + 40)
    if it["how"] == "heading" and it["first"] - it["head"] > 1:
        # Heading, text, address: the item runs from its heading to the next heading.
        hi = max(min(next_head, next_addr, it["last"] + reach), it["last"] + 1)
        return it["head"], hi
    if it["how"] == "heading":
        # Text, heading, address: the item is the text since the address before it.
        return max(prev_addr + 1, it["head"] - reach), it["last"] + 1
    if forward:
        return it["first"], min(next_addr, it["last"] + reach)
    return max(prev_addr + 1, it["first"] - reach), it["last"] + 1


def _assign_multi_item_prices(
    items: list[dict],
    blocks: list[tuple[str, str]],
    addr: list[int],
    heads: list[int],
) -> None:
    # Which way does the text of an item lie: before its address or after it? The place's own name votes.
    before = after = 0
    for k, it in enumerate(items):
        lo = items[k - 1]["last"] + 1 if k else 0
        hi = items[k + 1]["first"] if k + 1 < len(items) else len(blocks)
        before += _name_mentions_in_span(blocks, it["name"], lo, it["first"])
        after += _name_mentions_in_span(blocks, it["name"], it["last"] + 1, hi)
    forward = after > before * 1.5
    gaps = [addr[k + 1] - addr[k] for k in range(len(addr) - 1)] or [12]
    reach = int(sorted(gaps)[len(gaps) // 2] * 2) + 2
    for it in items:
        lo, hi = _item_price_window(it, addr, heads, len(blocks), forward, reach)
        it["prices"] = prices_in(" . ".join(t for _, t in blocks[lo:hi]))


def extract(blocks: list[tuple[str, str]], title: str, url: str = "") -> list[dict]:
    """Items of an article: each is a name, its addresses and the dish prices in its text."""
    blocks = _strip_related_tail(blocks)
    # A heading that carries a unit number, such as "2. Chey Sua Carrot Cake (#02-30)", is its own address.
    addr = [
        i
        for i, (tag, t) in enumerate(blocks)
        if (tag == "p" and is_address(t))
        or (tag == "h" and UNIT.search(t) and heading_name(UNIT.sub("", t)))
    ]
    if not addr:
        return []
    heads = [i for i, (tag, t) in enumerate(blocks) if tag == "h" and heading_name(t)]
    head_set = set(heads)
    last_heading: dict[int, tuple[int, str]] = {}
    cur = (-1, "")
    for i, (_, t) in enumerate(blocks):
        if i in head_set:
            cur = (i, heading_name(t))
        last_heading[i] = cur

    named = _name_address_blocks(blocks, addr, last_heading)
    postals = {p for i in addr for p in POSTAL.findall(blocks[i][1])}
    names = {norm(n) for _, n, _ in named if n}
    if not postals and not names:
        return []

    is_single_unnamed = (not names and postals) or (
        len(postals) == 1
        and len(addr) == sum(1 for i in addr if POSTAL.search(blocks[i][1]))
        and len(names) <= 1
        and all(h != "line" for _, _, h in named)
        and not heads[:1] < [addr[0]]
    )
    if is_single_unnamed:
        # A one-place article with no name of its own in the text: the subject of the title is the place.
        return _extract_title_item(blocks, addr, postals, title, url)

    items = _group_named_items(blocks, named, last_heading)
    if not items:
        return []
    if (
        len(items) == 1
        and len(addr) == 1
        and items[0]["how"] == "heading"
        and items[0]["head"] != items[0]["first"]
        and not re.match(r"^\d+\s", title)
    ):
        nm = article_name(title, url, "\n".join(t for _, t in blocks))
        if nm:
            items[0]["name"], items[0]["how"] = nm, "title"

    if len(items) == 1:
        # One place: all of the article is about it.
        items[0]["prices"] = prices_in(" . ".join(t for _, t in blocks))
    else:
        _assign_multi_item_prices(items, blocks, addr, heads)

    only_postal = next(iter(postals)) if len(postals) == 1 else ""
    for it in items:
        for key in ("first", "last", "head"):
            it.pop(key)
        if only_postal:
            for a in it["addrs"]:
                a["postal"] = a["postal"] or only_postal
    return items


def page_addresses(url: str) -> list[dict]:
    """Seth Lui keeps the address of a reviewed place in a box outside the article text. Read it from the cached page."""
    p = path_of(url)
    if not p.exists():
        return []
    out, seen = [], set()
    for chunk in re.split(r"<[^>]+>", p.read_text(errors="replace")):
        chunk = clean(chunk)
        if len(chunk) > 200:
            continue
        for code in POSTAL.findall(chunk):
            if code not in seen and len(out) < 3:
                seen.add(code)
                us = UNIT.findall(chunk)
                out.append(
                    {
                        "postal": code,
                        "unit": ("#%s-%s" % us[0]) if us else "",
                        "line": chunk[:140],
                    }
                )
    return out


def record(
    outlet: str, url: str, pub: str, mod: str, title: str, html: str
) -> dict | None:
    pub, mod = pub[:10], (mod or pub)[:10]
    if max(pub, mod) < WINDOW or not html:
        return None
    blocks = blocks_of(html)
    text = "\n".join(t for _, t in blocks)
    sponsored, evidence = sponsorship(text)
    items = extract(blocks, clean(title), url)
    if outlet == "sethlui" and not any(
        a.get("postal") for it in items for a in it["addrs"]
    ):
        addrs = page_addresses(url)
        name = article_name(clean(title), url, text)
        if addrs and name:
            items = [
                {
                    "name": name,
                    "how": "title",
                    "addrs": addrs,
                    "prices": prices_in(" . ".join(t for _, t in blocks)),
                }
            ]
    return {
        "outlet": outlet,
        "url": url,
        "date": pub if pub >= WINDOW else mod,
        "published": pub,
        "modified": mod,
        "title": clean(title),
        "sponsored": sponsored,
        "evidence": evidence,
        "news": int(bool(NEWS.search(title))),
        "festive": int(bool(FESTIVE.search(title))),
        "food": int(bool(FOOD.search(title))),
        "notfood": int(bool(NOT_FOOD.search(title))),
        "closed": int(
            bool(
                CLOSED.search(title)
                or re.match(r"\s*[\[\(]\s*(?:permanently )?closed", title, re.I)
            )
        ),
        "items": items,
    }


def do_api(line: str, outlet: str):
    r = json.loads(line)
    try:
        return record(outlet, r["url"], r["date"], r["modified"], r["title"], r["html"])
    except Exception as e:
        print(f"  failed {r['url']}: {e!r}", file=sys.stderr)
        return None


def do_page(args):
    outlet, url = args
    p = path_of(url)
    if not p.exists():
        return None
    try:
        html = p.read_text(errors="replace")
        title, pub, mod, body = page_body(html)
        if not pub:
            return None
        return record(outlet, url, pub, mod, title, body)
    except Exception as e:
        print(f"  failed {url}: {e!r}", file=sys.stderr)
        return None


def _api(args):
    return do_api(*args)


def _write_parsed_outlet(out_path: Path, results) -> tuple[int, int, int, int]:
    n = with_items = places = prices = 0
    with out_path.open("w") as f:
        for rec in results:
            if rec is None:
                continue
            n += 1
            with_items += bool(rec["items"])
            places += len(rec["items"])
            prices += sum(len(it["prices"]) for it in rec["items"])
            f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    return n, with_items, places, prices


def _parse_outlet(pool, name: str, out_dir: Path) -> None:
    if name in PAGE_OUTLETS:
        with (CACHE / "urls" / f"{name}.tsv").open() as f:
            work = [(name, r["url"]) for r in csv.DictReader(f, delimiter="\t")]
        results = pool.imap(do_page, work, chunksize=20)
        counts = _write_parsed_outlet(out_dir / f"{name}.jsonl", results)
    else:
        src = CACHE / "posts" / f"{name}.jsonl"
        if not src.exists():
            print(f"{name}: no downloaded articles", flush=True)
            return
        with src.open() as src_file:
            results = pool.imap(_api, ((line, name) for line in src_file), chunksize=20)
            counts = _write_parsed_outlet(out_dir / f"{name}.jsonl", results)
    n, with_items, places, prices = counts
    print(
        f"{name}: {n} articles in the window, {with_items} with a place, {places} place mentions, {prices} price rows",
        flush=True,
    )


def main() -> None:
    names = [
        a for a in sys.argv[1:] if not a.startswith("--")
    ] or API_OUTLETS + PAGE_OUTLETS
    out_dir = CACHE / "parsed"
    out_dir.mkdir(parents=True, exist_ok=True)
    with Pool(8) as pool:
        for name in names:
            _parse_outlet(pool, name, out_dir)


if __name__ == "__main__":
    main()
