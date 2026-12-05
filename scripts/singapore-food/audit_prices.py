"""Recover nominal branch-specific menu quotations from cached publisher articles.

Reads the original posts and the parser's address-delimited items. An item must
have one explicit postal address, an exact normalized place name, and a literal
dish/price pair occurring only once in the article. Audit ambiguous branches
separately, without editing the historical statistical fit.
"""

from collections import defaultdict
from collections.abc import Iterable, Iterator
import csv
from dataclasses import dataclass
import html
import json
import os
from pathlib import Path
import re
from typing import Any
import unicodedata

from page import RAW, ROOT, read

CACHE = Path(os.environ.get("SGFOOD_CACHE", Path.home() / ".cache/singapore-food"))
MENU = re.compile(
    r"\b(rice|noodles?|mee|ramen|mian|laksa|udon|pasta|spaghetti|linguine|carbonara|macaroni|mac|pizza|burger|sandwich|toast|bread|buns?|puffs?|croissant|waffles?|pancakes?|cakes?|tarts?|donuts?|doughnuts?|cookies?|chocolate|ice cream|gelato|sundae|sorbet|matcha|hojicha|latte|coffee|kopi|tea|teh|frapp[eé]|smoothie|milkshake|espresso|cappuccino|americano|mocha|juice|soda|lemonade|milk|chicken|pork|beef|lamb|duck|steak|ribs?|brisket|fish|prawn|shrimp|crab|salmon|squid|soup|salad|curry|biryani|briyani|prata|dosai|thosai|dumplings?|gyoza|wonton|bao|sushi|sashimi|donburi|gyudon|katsu|tacos?|burritos?|omelette|cheesecake|brownies?|bagels?|sandwiches|pastries|kaya|chendol|churros|hotdog|bingsu|kueh|satay|rendang|hor fun|char kway teow|fried carrot cake|bee hoon|yong tau foo|hokkien|ban mian|bak kut teh)\b",
    re.I,
)
FOREIGN = re.compile(
    r"\b(?:RM\s*\d|MYR|HKD|USD|NTD|JPY|THB|IDR)\b|(?:HK|US|NT|AU)\s*\$", re.I
)
TAG = re.compile("<[^>]*>")


@dataclass(frozen=True)
class _AuditContext:
    branch: dict[tuple[str, str], list[dict[str, str]]]
    articles: dict[str, dict[str, str]]
    bad_names: set[str]
    bad_pairs: set[tuple[str, str]]
    verified: set[tuple[str, str, str]]
    result: dict[tuple[str, str], tuple[str, ...]]


@dataclass(frozen=True)
class _PostContext:
    post: dict[str, Any]
    article: dict[str, Any]
    body: str
    normalized_body: str


@dataclass(frozen=True)
class _QuotedPrice:
    dish: str
    amount: float
    mark: str
    quote: str
    published: str
    url: str


@dataclass(frozen=True)
class _SectionTarget:
    section: str
    place: dict[str, str]
    name: str
    article: dict[str, Any]
    article_id: str


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).casefold().replace("&", "and")
    return "".join(c for c in s if c.isalnum())


def plain(s: str) -> str:
    s = re.sub(r"<(?:/p|/h[1-6]|br)\b[^>]*>", " . ", s, flags=re.I)
    return " ".join(html.unescape(TAG.sub(" ", s)).replace("’", "'").split())


# The legacy parser only recognized title-case dishes followed by a bracket.
# Capture a menu-like name immediately beside one amount in a single branch's section.
AMOUNT = r"S?\$\s*(\d{1,3}(?:\.\d{1,2})?)(\+{0,2})(?![\d.](?:\d))"
WORD = r"[A-ZÀ-Þ][\w'’/-]*"
ITEM = rf"{WORD}(?:\s+(?:{WORD}|with|and|of|de|&)){{0,7}}"
EXPRESSIONS = [
    re.compile(
        rf"\b({ITEM})\s+(?:(?:is |are )?(?:priced at|costs?|goes for|sells? for|costing)|at)\s+{AMOUNT}"
    ),
    re.compile(rf"\b({ITEM})\s*[(]\s*{AMOUNT}\s*(?:nett\s*)?[)]"),
    re.compile(
        rf"\b({ITEM})\s*[(]\s*{AMOUNT}\s*[,/]\s*(\d+\s*(?:pcs?|pieces?|sticks?|slices?))\s*[)]"
    ),
]
STOP = re.compile(
    r"^(?:(?:Their|The|Try|Order|For|Its|Our|My|Signature|Next|Each|Other|Only|Also|Get|At|A|An|Enjoy|This|We|They|It|I|Another|Go|Have|New|Take|Some|Both|One|But|From|As|His|Her|On|Then|Notably|Alternatively)\s+)+"
)
SUSPECT = re.compile(
    r"\b(?:promotion|half price|was|used to|usually|previously|deal|voucher|normally|add-on|top up|discount|redeem|minimum spend|off|instead of)\b",
    re.I,
)
HEADING = re.compile(r"<h[1-6]\b[^>]*>(.*?)</h[1-6]\s*>", re.I | re.S)


NUMBERED = re.compile(r"^\s*\d{1,3}\s*[.)\-:]\s+")
POSTAL = re.compile(r"\b(?:Singapore|SG|S)\s*[(,]?\s*(\d{6})\b", re.I)
UNIT = re.compile(r"#\s*(B?\d{1,2})\s*[-–]\s*([a-z]?\d{1,4}[a-z]?)", re.I)
GUIDE = re.compile(
    r"\b(?:food guide|where to (?:eat|dine)|(?:best|\d+)\s+.{0,40}(?:restaurants|cafes|cafés|stalls|places))\b",
    re.I,
)
BOLD_HEADER = re.compile(
    r"<p\b[^>]*>\s*<(?:strong|b)\b[^>]*>(\s*\d{1,3}\s*[.)]\s*[^<>]+)</(?:strong|b)>\s*</p>",
    re.I,
)


NON_DISH = re.compile(
    r"^(?:\d+(?:\.\d+)?\s*(?:g|kg|ml|l)|\d{1,2}(?:st|nd|rd|th)?\s+[A-Za-z]+\s+20\d{2})$",
    re.I,
)


def units(text: str) -> set[str]:
    return {f"#{floor}-{unit}".upper() for floor, unit in UNIT.findall(text)}


def branch_section(
    post: dict[str, Any],
    a: dict[str, Any],
    it: dict[str, Any],
    body: str | None = None,
) -> str:
    ad = it["addrs"][0]
    body_text = plain(post["html"]) if body is None else body
    name = norm(it["name"])
    source = BOLD_HEADER.sub(r"<h3>\1</h3>", post["html"])
    headings = list(HEADING.finditer(source))
    titles = [plain(h[1]) for h in headings]
    codes = set(POSTAL.findall(body_text))
    for i, h in enumerate(headings):
        if norm(NUMBERED.sub("", titles[i])) != name:
            continue
        end = headings[i + 1].start() if i + 1 < len(headings) else len(source)
        section = plain(source[h.end() : end])
        section_codes = set(POSTAL.findall(section))
        section_units = units(section)
        if ad["unit"] and section_units and ad["unit"].upper() not in section_units:
            continue
        if section_codes == {ad["postal"]} or (
            codes == {ad["postal"]}
            and ad["unit"]
            and ad["unit"].upper() in section_units
        ):
            return section
    # A mall guide can yield just one parsed address (the mall's footer).
    # Never use the guide body as if it described that single venue.
    if (
        len(a["items"]) != 1
        or len(it["addrs"]) != 1
        or (codes and codes != {ad["postal"]})
        or sum(bool(NUMBERED.match(t)) for t in titles) >= 2
        or GUIDE.search(post["title"])
        or len(units(body_text)) > 1
    ):
        return ""
    title_match = name in norm(plain(post["title"]))
    slug_match = name in norm(post["url"])
    opening_match = any(name in norm(t) for t in titles[:2])
    # SethLui keeps a reviewed outlet's full address in structured venue
    # metadata outside the WordPress body. Both title and slug must then agree.
    if (title_match and slug_match) or (codes and slug_match and opening_match):
        return body_text
    return ""


def extra_items(section: str) -> Iterator[tuple[str, float, str, str]]:
    for pattern in EXPRESSIONS:
        for m in pattern.finditer(section):
            dish = STOP.sub("", m[1]).strip(" -")
            if len(dish) < 3 or not MENU.search(dish) or not 0.5 <= float(m[2]) <= 150:
                continue
            vicinity = section[max(m.start() - 45, 0) : m.end() + 30]
            if SUSPECT.search(vicinity) or re.match(
                r"\s*(?:or|to|[-–/~]|per\s|for\s+\d|each\s+for)\s*",
                section[m.end() :],
                re.I,
            ):
                continue
            if len(m.groups()) > 3:
                dish += " (" + m[4] + ")"
            yield dish, float(m[2]), m[3], m[0]


def save(filename: str, columns: list[str], rows: Iterable[tuple[str, ...]]) -> None:
    with (RAW / filename).open("w", newline="") as f:
        w = csv.writer(
            f,
            delimiter="\t",
            lineterminator="\n",
            quoting=csv.QUOTE_NONE,
            escapechar="\\",
        )
        w.writerow(columns)
        w.writerows(sorted(rows))


def _amount_pattern(amount: float) -> str:
    return re.escape(f"{amount:g}") + (
        r"(?:\.0{1,2})?" if amount == int(amount) else r"0?"
    )


def _record_quoted(
    result: dict[tuple[str, str], tuple[str, ...]],
    place: dict[str, str],
    quoted: _QuotedPrice,
) -> None:
    row = (
        place["name"],
        place["postal"],
        place["unit"],
        quoted.dish,
        f"{quoted.amount:.2f}",
        quoted.mark,
        quoted.published,
        quoted.url,
        quoted.quote,
    )
    key = (place["id"], norm(quoted.dish))
    if key not in result or row[6:8] > result[key][6:8]:
        result[key] = row


def _flag_multi_outlet_prices(
    article: dict[str, Any],
    articles: dict[str, dict[str, str]],
    historical: dict[tuple[str, str], set[str]],
    ambiguous: set[tuple[str, str, str, str]],
) -> None:
    aid = articles[article["url"]]["article_id"]
    for it in article["items"]:
        if len({(ad["postal"], ad["unit"]) for ad in it["addrs"]}) <= 1:
            continue
        for dish, *_ in it["prices"]:
            for pid in historical[aid, norm(dish)]:
                ambiguous.add(
                    (pid, aid, dish, "multiple outlet addresses in source item")
                )


def _load_parsed_outlet(
    path: Path,
    articles: dict[str, dict[str, str]],
    historical: dict[tuple[str, str], set[str]],
    ambiguous: set[tuple[str, str, str, str]],
) -> dict[str, dict[str, Any]]:
    parsed: dict[str, dict[str, Any]] = {}
    with path.open() as f:
        for line in f:
            a = json.loads(line)
            if a["url"] not in articles:
                continue
            if a["published"] and a["published"] >= "2023" and not a["festive"]:
                parsed[a["url"]] = a
            _flag_multi_outlet_prices(a, articles, historical, ambiguous)
    return parsed


def _verify_section_prices(
    target: _SectionTarget,
    prices: list[Any],
    verified: set[tuple[str, str, str]],
) -> None:
    """The legacy extractor always reads a parenthesised price after the dish.
    Recheck the same pair in this branch section, including ranges and sizes."""
    for dish, amount, _mark, _note in prices:
        value = _amount_pattern(amount)
        scope_price = re.compile(
            r"(?<!\w)" + re.escape(dish) + r"\s*[([]([^()\[\]]{0,100})[)\]]",
            re.I,
        )
        for match in scope_price.finditer(target.section):
            if "$" in match[1] and re.search(
                r"(?<![.\d])" + value + r"(?![.\d])", match[1]
            ):
                verified.add((target.place["id"], target.article_id, norm(dish)))
                break


def _collect_section_quotations(
    ctx: _AuditContext,
    target: _SectionTarget,
    prices: list[Any],
) -> None:
    published = target.article["published"]
    url = target.article["url"]
    for dish, amount, mark, quote in extra_items(target.section):
        if (target.name, norm(dish)) not in ctx.bad_pairs:
            _record_quoted(
                ctx.result,
                target.place,
                _QuotedPrice(dish, amount, mark, quote, published, url),
            )
    for dish, amount, mark, note in prices:
        if (target.name, norm(dish)) in ctx.bad_pairs:
            continue
        if not MENU.search(dish) or note or not 0.5 <= amount <= 150:
            continue
        pat = re.compile(
            r"(?<!\w)"
            + re.escape(dish)
            + r"\s*\(\s*S?\$\s*"
            + _amount_pattern(amount)
            + r"\s*"
            + re.escape(mark)
            + r"\s*\)",
            re.I,
        )
        spans = list(pat.finditer(target.section))
        if len(spans) == 1:
            _record_quoted(
                ctx.result,
                target.place,
                _QuotedPrice(dish, amount, mark, spans[0][0], published, url),
            )


def _audit_post_item(
    ctx: _AuditContext,
    post_ctx: _PostContext,
    it: dict[str, Any],
) -> None:
    ads = it["addrs"]
    if len(ads) != 1 or not ads[0]["postal"]:
        return
    ad = ads[0]
    matches = [
        p
        for p in ctx.branch[norm(it["name"]), ad["postal"]]
        if not p["unit"] or p["unit"] == ad["unit"]
    ]
    if len(matches) != 1:
        return
    place = matches[0]
    name = norm(it["name"])
    if name in ctx.bad_names or len(name) < 3 or name not in post_ctx.normalized_body:
        return
    if it["how"] == "title" and name not in norm(
        post_ctx.article["url"].split("/")[-2]
    ):
        return
    section = branch_section(post_ctx.post, post_ctx.article, it, post_ctx.body)
    if not section:
        return
    target = _SectionTarget(
        section=section,
        place=place,
        name=name,
        article=post_ctx.article,
        article_id=ctx.articles[post_ctx.article["url"]]["article_id"],
    )
    _verify_section_prices(target, it["prices"], ctx.verified)
    _collect_section_quotations(ctx, target, it["prices"])


def _audit_outlet_posts(
    ctx: _AuditContext,
    original: Path,
    parsed: dict[str, dict[str, Any]],
) -> None:
    with original.open() as f:
        for line in f:
            post = json.loads(line)
            article = parsed.get(post["url"])
            if not article:
                continue
            body = plain(post["html"])
            if FOREIGN.search(body):
                continue
            post_ctx = _PostContext(
                post=post,
                article=article,
                body=body,
                normalized_body=norm(body),
            )
            for it in article["items"]:
                _audit_post_item(ctx, post_ctx, it)


def main() -> None:
    if (
        not (CACHE / "parsed/eatbook.jsonl").is_file()
        or not (CACHE / "posts/eatbook.jsonl").is_file()
    ):
        raise SystemExit(
            "The parsed archive and original publisher posts are required."
        )
    places = read(ROOT / "research/singapore-food/derived/places.tsv")
    branch: dict[tuple[str, str], list[dict[str, str]]] = defaultdict(list)
    for p in places:
        branch[norm(p["name"]), p["postal"]].append(p)
    articles = {r["url"]: r for r in read(RAW / "articles.tsv")}
    fit_rows = read(ROOT / "research/singapore-food/derived/dishes.tsv")
    historical: dict[tuple[str, str], set[str]] = defaultdict(set)
    for r in fit_rows:
        historical[r["article_id"], norm(r["dish"])].add(r["place_id"])
    with (RAW / "eye_check.tsv").open() as f:
        checks = list(csv.DictReader(f, delimiter="\t"))
    bad_names = {
        norm(c["place"])
        for c in checks
        if c["verdict"] == "wrong"
        and (
            c["kind"] == "place"
            or any(
                s in c["note"]
                for s in [
                    "mall",
                    "building",
                    "phrase from a quote",
                    "place name is a label",
                ]
            )
        )
    }
    bad_pairs = {
        (norm(c["place"]), norm(c["dish"]))
        for c in checks
        if c["kind"] == "price" and c["verdict"] == "wrong"
    }
    ambiguous: set[tuple[str, str, str, str]] = set()
    place_names = {p["id"]: norm(p["name"]) for p in places}
    for d in fit_rows:
        name = place_names[d["place_id"]]
        if NON_DISH.fullmatch(d["dish"]):
            ambiguous.add(
                (
                    d["place_id"],
                    d["article_id"],
                    d["dish"],
                    "label gives only a date or a weight",
                )
            )
        elif name in bad_names or (name, norm(d["dish"])) in bad_pairs:
            ambiguous.add(
                (
                    d["place_id"],
                    d["article_id"],
                    d["dish"],
                    "publisher attribution rejected in eye check",
                )
            )
    ctx = _AuditContext(
        branch=branch,
        articles=articles,
        bad_names=bad_names,
        bad_pairs=bad_pairs,
        verified=set(),
        result={},
    )
    for path in sorted((CACHE / "parsed").glob("*.jsonl")):
        parsed = _load_parsed_outlet(path, articles, historical, ambiguous)
        original = CACHE / "posts" / path.name
        if original.exists():
            _audit_outlet_posts(ctx, original, parsed)
    already_flagged = {(pid, aid, norm(dish)) for pid, aid, dish, _ in ambiguous}
    for d in fit_rows:
        key = d["place_id"], d["article_id"], norm(d["dish"])
        if key not in ctx.verified and key not in already_flagged:
            ambiguous.add(
                (
                    key[0],
                    key[1],
                    d["dish"],
                    "dish and amount unconfirmed in branch-specific publisher section",
                )
            )
    save(
        "quoted_prices.tsv",
        [
            "name",
            "postal",
            "unit",
            "dish",
            "sgd",
            "mark",
            "published",
            "url",
            "quotation",
        ],
        ctx.result.values(),
    )
    save(
        "ambiguous_prices.tsv", ["place_id", "article_id", "dish", "reason"], ambiguous
    )


if __name__ == "__main__":
    main()
