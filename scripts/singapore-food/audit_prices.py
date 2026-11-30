"""Recover nominal branch-specific menu quotations from cached publisher articles.

Reads the original posts and the parser's address-delimited items. An item must
have one explicit postal address, an exact normalized place name, and a literal
dish/price pair occurring only once in the article. Audit ambiguous branches
separately, without editing the historical statistical fit.
"""
import csv
import html
import json
import os
import re
import unicodedata
from collections import defaultdict
from pathlib import Path

from page import RAW, ROOT, read

CACHE = Path(os.environ.get("SGFOOD_CACHE", Path.home() / ".cache/singapore-food"))
MENU = re.compile(r"\b(rice|noodles?|mee|ramen|mian|laksa|udon|pasta|spaghetti|linguine|carbonara|macaroni|mac|pizza|burger|sandwich|toast|bread|buns?|puffs?|croissant|waffles?|pancakes?|cakes?|tarts?|donuts?|doughnuts?|cookies?|chocolate|ice cream|gelato|sundae|sorbet|matcha|hojicha|latte|coffee|kopi|tea|teh|frapp[eé]|smoothie|milkshake|espresso|cappuccino|americano|mocha|juice|soda|lemonade|milk|chicken|pork|beef|lamb|duck|steak|ribs?|brisket|fish|prawn|shrimp|crab|salmon|squid|soup|salad|curry|biryani|briyani|prata|dosai|thosai|dumplings?|gyoza|wonton|bao|sushi|sashimi|donburi|gyudon|katsu|tacos?|burritos?|omelette|cheesecake|brownies?|bagels?|sandwiches|pastries|kaya|chendol|churros|hotdog|bingsu|kueh|satay|rendang|hor fun|char kway teow|fried carrot cake|bee hoon|yong tau foo|hokkien|ban mian|bak kut teh)\b", re.I)
FOREIGN = re.compile(r"\b(?:RM\s*\d|MYR|HKD|USD|NTD|JPY|THB|IDR)\b|(?:HK|US|NT|AU)\s*\$", re.I)
TAG = re.compile("<[^>]*>")


def norm(s):
    s = unicodedata.normalize("NFKD", s).casefold().replace("&", "and")
    return "".join(c for c in s if c.isalnum())


def plain(s):
    s = re.sub(r"<(?:/p|/h[1-6]|br)\b[^>]*>", " . ", s, flags=re.I)
    return " ".join(html.unescape(TAG.sub(" ", s)).replace("’", "'").split())


# The legacy parser only recognized title-case dishes followed by a bracket.
# Capture a menu-like name immediately beside one amount in a single branch's section.
AMOUNT = r"S?\$\s*(\d{1,3}(?:\.\d{1,2})?)(\+{0,2})(?![\d.](?:\d))"
WORD = r"[A-ZÀ-Þ][\w'’/-]*"
ITEM = rf"{WORD}(?:\s+(?:{WORD}|with|and|of|de|&)){{0,7}}"
EXPRESSIONS = [
    re.compile(rf"\b({ITEM})\s+(?:(?:is |are )?(?:priced at|costs?|goes for|sells? for|costing)|at)\s+{AMOUNT}"),
    re.compile(rf"\b({ITEM})\s*[(]\s*{AMOUNT}\s*(?:nett\s*)?[)]"),
    re.compile(rf"\b({ITEM})\s*[(]\s*{AMOUNT}\s*[,/]\s*(\d+\s*(?:pcs?|pieces?|sticks?|slices?))\s*[)]"),
]
STOP = re.compile(r"^(?:(?:Their|The|Try|Order|For|Its|Our|My|Signature|Next|Each|Other|Only|Also|Get|At|A|An|Enjoy|This|We|They|It|I|Another|Go|Have|New|Take|Some|Both|One|But|From|As|His|Her|On|Then|Notably|Alternatively)\s+)+")
SUSPECT = re.compile(r"\b(?:promotion|half price|was|used to|usually|previously|deal|voucher|normally|add-on|top up|discount|redeem|minimum spend|off|instead of)\b", re.I)
HEADING = re.compile(r"<h[1-6]\b[^>]*>(.*?)</h[1-6]\s*>", re.I|re.S)


def branch_section(post, a, it, ad, body):
    name = norm(it["name"])
    if len(a["items"]) == 1 and name in norm(post["title"] + " " + post["url"]):
        return body
    headings = list(HEADING.finditer(post["html"]))
    for i, h in enumerate(headings):
        heading = norm(re.sub(r"^\s*\d+\s*[.)-]?\s*", "", plain(h[1])))
        if heading != name:
            continue
        end = headings[i+1].start() if i+1 < len(headings) else len(post["html"])
        section = plain(post["html"][h.end():end])
        if ad["postal"] in section:
            return section
    return ""


def extra_items(section):
    for pattern in EXPRESSIONS:
        for m in pattern.finditer(section):
            dish = STOP.sub("", m[1]).strip(" -")
            if len(dish) < 3 or not MENU.search(dish) or not 0.5 <= float(m[2]) <= 150:
                continue
            vicinity = section[max(m.start()-45, 0):m.end()+30]
            if SUSPECT.search(vicinity) or re.match(r"\s*(?:or|to|[-–/~]|per\s|for\s+\d|each\s+for)\s*", section[m.end():], re.I):
                continue
            if len(m.groups()) > 3:
                dish += " (" + m[4] + ")"
            yield dish, float(m[2]), m[3], m[0]


def save(filename, columns, rows):
    with (RAW / filename).open("w", newline="") as f:
        w = csv.writer(f, delimiter="\t", lineterminator="\n", quoting=csv.QUOTE_NONE, escapechar="\\")
        w.writerow(columns)
        w.writerows(sorted(rows))


def main():
    places = read(ROOT / "research/singapore-food/derived/places.tsv")
    branch = defaultdict(list)
    for p in places:
        branch[norm(p["name"]), p["postal"]].append(p)
    articles = {r["url"]: r for r in read(RAW / "articles.tsv")}
    historical = defaultdict(set)
    for r in read(ROOT / "research/singapore-food/derived/dishes.tsv"):
        historical[r["article_id"], norm(r["dish"])].add(r["place_id"])
    with (RAW / "eye_check.tsv").open() as f:
        checks = list(csv.DictReader(f, delimiter="\t"))
    bad_names = {norm(c["place"]) for c in checks if c["verdict"] == "wrong" and
                 (c["kind"] == "place" or any(s in c["note"] for s in ["mall","building","phrase from a quote","place name is a label"]))}
    bad_pairs = {(norm(c["place"]), norm(c["dish"])) for c in checks if c["kind"] == "price" and c["verdict"] == "wrong"}
    ambiguous = set()
    place_names = {p["id"]: norm(p["name"]) for p in places}
    for d in read(ROOT / "research/singapore-food/derived/dishes.tsv"):
        name = place_names[d["place_id"]]
        if name in bad_names or (name, norm(d["dish"])) in bad_pairs:
            ambiguous.add((d["place_id"], d["article_id"], d["dish"], "publisher attribution rejected in eye check"))
    result = {}
    for path in sorted((CACHE / "parsed").glob("*.jsonl")):
        original = CACHE / "posts" / path.name
        parsed = {}
        for line in path.open():
            a = json.loads(line)
            if a["url"] in articles and a["published"] and a["published"] >= "2023" and not a["festive"]:
                parsed[a["url"]] = a
            if a["url"] not in articles:
                continue
            for it in a["items"]:
                if len({(ad["postal"], ad["unit"]) for ad in it["addrs"]}) > 1:
                    aid = articles[a["url"]]["article_id"]
                    for dish, *_ in it["prices"]:
                        for pid in historical[aid, norm(dish)]:
                            ambiguous.add((pid, aid, dish, "multiple outlet addresses in source item"))
        if not original.exists():
            continue
        for line in original.open():
            post = json.loads(line)
            a = parsed.get(post["url"])
            if not a:
                continue
            body = plain(post["html"])
            normalized_body = norm(body)
            if FOREIGN.search(body):
                continue
            for it in a["items"]:
                ads = it["addrs"]
                if len(ads) != 1 or not ads[0]["postal"]:
                    continue
                ad = ads[0]
                matches = [p for p in branch[norm(it["name"]), ad["postal"]]
                           if not p["unit"] or p["unit"] == ad["unit"]]
                if len(matches) != 1:
                    continue
                p = matches[0]
                name = norm(it["name"])
                if name in bad_names or len(name) < 3 or name not in normalized_body:
                    continue
                if it["how"] == "title" and name not in norm(a["url"].split("/")[-2]):
                    continue
                section = branch_section(post, a, it, ad, body)
                for dish, amount, mark, quote in extra_items(section):
                    if (name, norm(dish)) in bad_pairs:
                        continue
                    row = (p["name"], p["postal"], p["unit"], dish, f"{amount:.2f}", mark, a["published"], a["url"], quote)
                    key = (p["id"], norm(dish))
                    if key not in result or row[6:8] > result[key][6:8]:
                        result[key] = row
                for dish, amount, mark, note in it["prices"]:
                    if (name, norm(dish)) in bad_pairs:
                        continue
                    if not MENU.search(dish) or note or not 0.5 <= amount <= 150:
                        continue
                    val = re.escape(f"{amount:g}") + (r"(?:\.0{1,2})?" if amount == int(amount) else r"0?")
                    pat = re.compile(r"(?<!\w)" + re.escape(dish) + r"\s*\(\s*S?\$\s*" + val + r"\s*" + re.escape(mark) + r"\s*\)", re.I)
                    spans = list(pat.finditer(body))
                    if len(spans) != 1:
                        continue
                    row = (p["name"], p["postal"], p["unit"], dish, f"{amount:.2f}", mark, a["published"], a["url"], spans[0][0])
                    key = (p["id"], norm(dish))
                    if key not in result or row[6:8] > result[key][6:8]:
                        result[key] = row
    save("quoted_prices.tsv", ["name","postal","unit","dish","sgd","mark","published","url","quotation"], result.values())
    save("ambiguous_prices.tsv", ["place_id","article_id","dish","reason"], ambiguous)


if __name__ == "__main__":
    main()
