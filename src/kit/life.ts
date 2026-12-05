import { GOOD_CHECKS, LEVERS, LIFE, MONTH_TABLE, REHOME, SPENDING, STRONGEST, type LifeCategory, type Move, type Official, type Series, type Shelf } from "./life-data.ts";
import { LAST_MONTH, PRICES, type PriceItem } from "./price-data.ts";
import { today, type Note } from "../notes.ts";
import { lineDay } from "../blame.ts";
import { escapeHtml } from "./html.ts";

// The page answers one question: what is the best quality for the price? This draws its one list.
// The rows are the 12 spending groups of the household survey, biggest share first. A group opens to its
// advice under the four levers, in order: check quality, take the lowest price that passes, buy at the right
// time, buy the right amount. Under the advice sits the evidence: shop prices and official prices.
// A product is the pick of its item by rule alone: the cheapest unit price that passes the item's check.
// The markup is short on purpose: 558 shop rows go into the page.

const SPARK_WIDTH = 96;
const SPARK_HEIGHT = 36;
const SPARK_GRID = 3;
const SPARK_STEP = 3;
const BASE = 1000;
const SPARK_LOW = 550;
const SPARK_HIGH = 1300;
const BAR_HEIGHT = 28;
const BAR_GAP = 3;
const CELL_REACH = 80;
const CELL_FLOOR = 0.1;
const CELL_DEEP = 0.6;
const SHOPS_SHOWN = 3;
const WIDE_PRICE = 30;
const CALENDAR_HOME = "Food at home";
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const MONEY = /^(about\s+|around\s+|from\s+)?S\$([\d,]+(?:\.\d+)?)(?:\s+to\s+S\$([\d,]+(?:\.\d+)?))?/i;
// Headings that the post had before it became one list. Links to them still land on the list.
const OLD_LIST = ["explore-any-item", "how-to-read-the-tables", "everything-else-in-daily-life", "look-up-an-item", "the-price-calendar", "when-to-buy"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LETTERS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

type Verdict = "pass" | "fail" | "recorded" | "unknown" | "none";

interface ShelfItem {
  item: string;
  product: string;
  url: string;
  shop: string;
  price: string;
  pack: string;
  unitPrice: string;
  listing: boolean;
  seen: string;
  until: string | null;
}

interface OfficialRecord {
  name: string;
  now: string;
  year: string;
  longRun: string;
  forecast: string;
  deal: string;
  pattern: string;
}

interface SeriesRecord {
  name: string;
  now: string;
  year: string;
  since: string;
  forecast: string;
  pattern: string;
}

interface StrongestRecord {
  name: string;
  low: string;
  high: string;
  gap: string;
  years: string;
}

interface GoodCheck {
  label: string;
  mode: "pass" | "record";
}

interface ParsedMoney {
  prefix: string;
  lowText: string;
  highText: string | undefined;
  rest: string;
}

interface Buy {
  shelf: ShelfItem;
  main: string;
  value: number;
  high: number;
  low: string;
  top: string;
  tail: string;
  verdict: Verdict;
  fact: string;
  source: string;
}

function parseShelf(raw: Shelf, seen = "", until: string | null = null): ShelfItem {
  const [item, product, url, shop, price, pack, unitPrice, listing] = raw;
  return { item, product, url, shop, price, pack, unitPrice, listing: listing === 1, seen, until };
}

function parseOfficial(raw: Official): OfficialRecord {
  const [name, now, year, longRun, forecast, deal, pattern] = raw;
  return { name, now, year, longRun, forecast, deal, pattern };
}

function parseSeries(raw: Series): SeriesRecord {
  const [name, now, year, since, forecast, pattern] = raw;
  return { name, now, year, since, forecast, pattern };
}

function parseStrongest(raw: readonly [string, string, string, string, string]): StrongestRecord {
  const [name, low, high, gap, years] = raw;
  return { name, low, high, gap, years };
}

function checkFor(item: string): GoodCheck | undefined {
  const raw = GOOD_CHECKS[item];
  if (!raw) return undefined;
  const [label, mode] = raw;
  return { label, mode };
}

function parseMoney(text: string): ParsedMoney | undefined {
  const found = MONEY.exec(text);
  if (!found) return undefined;
  return { prefix: found[1] ?? "", lowText: found[2] ?? "", highText: found[3], rest: text.slice(found[0].length) };
}

// The notes that agents write for this page: product checks, products and advice. The build sets them before
// it draws a post. notes/PART.tsv holds them, and src/notes.ts holds their rules.
export interface LifeNotes {
  checks: readonly Note[];
  products: readonly Note[];
  advice: readonly Note[];
}

let notes: LifeNotes = { checks: [], products: [], advice: [] };
let buildDay = "";

export function useLifeNotes(next: LifeNotes): void {
  notes = next;
  // Keep the HTML and product API on the same Singapore date for this build.
  buildDay = today();
}

// One shop item, such as "Toothpaste", with the products found for it.
interface Group {
  name: string;
  buys: Buy[];
  eligible: Buy[];
  ranked: boolean;
  check: string;
  passes: boolean;
  pick: Buy | undefined;
}

interface GoodSet {
  name: string;
  id: string;
  groups: Group[];
}

// One spending group with everything that belongs to it.
interface Bucket {
  name: string;
  id: string;
  dollars: number;
  share: number;
  moves: (Move & { note?: Note })[];
  notes: string[];
  sets: GoodSet[];
  official: OfficialRecord[];
  series: SeriesRecord[];
}

function linked(text: string): string {
  return escapeHtml(text).replace(LINK, '<a href="$2">$1 ↗</a>');
}

// A name as an id: lower case, with each run of other characters made one hyphen.
export function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function findSeries(name: string): { index: number; item: PriceItem } {
  const index = PRICES.findIndex((item) => item.name === name);
  const item = PRICES[index];
  if (index < 0 || !item) throw new Error(`life: no official series is named "${name}"`);
  return { index, item };
}

function percent(text: string): number {
  return Number.parseFloat(text);
}

function signed(value: number): string {
  const text = value.toFixed(1).replace(/^-0\.0$/, "0.0");
  return value > 0 && text !== "0.0" ? `+${text}%` : `${text}%`;
}

function amount(text: string): number {
  return Number(text.replaceAll(",", ""));
}

// "Bills & Housing" reads as "Bills and housing", in the style of the other headings of the post.
function title(name: string): string {
  return name.replaceAll(" & ", " and ").replace(/(?<=\s)[A-Z](?=[a-z])/g, (letter) => letter.toLowerCase());
}

// "Hen Eggs (Per 10)" is the good "Hen Eggs" in the pack "per 10".
function packOf(name: string): { good: string; pack: string } {
  const found = /^(.*) \(([^()]*)\)$/.exec(name);
  return found ? { good: found[1] ?? name, pack: (found[2] ?? "").toLowerCase() } : { good: name, pack: "" };
}

// The id of a shop item in the notes, such as "toothpaste".
function itemId(name: string): string {
  return slug(name).slice(0, 80).replace(/-$/, "");
}

// The id of a product in the notes: its item and its name.
function productId(shelf: ShelfItem): string {
  return slug(`${shelf.item} ${shelf.product}`).slice(0, 80).replace(/-$/, "");
}

function verdictOf(shelf: ShelfItem, read: Note | undefined): Verdict {
  const verdict = read?.fields.verdict;
  if (verdict === "pass" || verdict === "fail" || verdict === "recorded") return verdict;
  return checkFor(shelf.item) ? "unknown" : "none";
}

function shortDate(date: string): string {
  const [year, month, day] = date.split("-");
  return `${Number(day)} ${MONTHS[Number(month) - 1] ?? ""} ${year ?? ""}`;
}

// The unit that the rows of an item share, such as "/100 g" or " per month". Empty where they share none.
function unitOf(rows: readonly ShelfItem[]): string {
  const tails = rows.map((row) => buyOf(row).tail);
  const first = tails[0] ?? "";
  return tails.every((tail) => tail.toLowerCase() === first.toLowerCase()) ? first : "";
}

// The amount a pack states, in grams or millilitres, such as "6 x 330ml" or "1.5 kg". Undefined where it
// states none at its start.
function amountOf(pack: string): { of: string; size: number } | undefined {
  const found = /^(?:(\d+)\s*[x×]\s*)?(\d+(?:\.\d+)?)\s*(kg|g|ml|l)\b/i.exec(pack.trim());
  if (!found) return undefined;
  const size = Number(found[1] ?? 1) * Number(found[2]);
  const unit = (found[3] ?? "").toLowerCase();
  return unit === "kg" ? { of: "g", size: size * 1000 } : unit === "l" ? { of: "ml", size: size * 1000 } : { of: unit, size };
}

// The unit prices that follow from a price and a pack by weight or volume.
const UNIT_SIZES: Record<string, { of: string; size: number }> = { "/kg": { of: "g", size: 1000 }, "/100 g": { of: "g", size: 100 }, "/g": { of: "g", size: 1 }, "/l": { of: "ml", size: 1000 }, "/100 ml": { of: "ml", size: 100 }, "/ml": { of: "ml", size: 1 } };

// Derives the unit price from price and pack when the item's unit is a matching weight or volume.
function derivePer(price: string, pack: string, unit: string): string | undefined {
  const base = UNIT_SIZES[unit.trim().toLowerCase()];
  const parsed = amountOf(pack);
  if (!base || !parsed || parsed.of !== base.of) return undefined;
  return ((Number(price) / parsed.size) * base.size).toFixed(2);
}

// The shop rows of a set of goods, with the product notes applied. A note with the link of a row replaces
// that row. Any other note adds a row to its item.
function applyProductNote(rows: ShelfItem[], base: readonly ShelfItem[], note: Note): void {
  const same = base.filter((row) => itemId(row.item) === note.id);
  const first = same[0];
  if (!first) return;
  const { price = "", pack = "", per = "", shop = "", url = "", date = "", until } = note.fields;
  const untilText = until ?? "";
  const unit = unitOf(same);
  const resolvedPer = unit === "" ? "" : (derivePer(price, pack, unit) ?? per);
  if (unit !== "" && resolvedPer === "") throw new Error(`notes/products.tsv: "${note.text}" needs the field per, its unit price for "${unit.trim()}"`);
  const matches = (row: ShelfItem): boolean => row.item === first.item && row.url === url;
  const at = rows.findIndex(matches);
  if (at !== rows.findLastIndex(matches)) {
    throw new Error(`notes/products.tsv: item ${note.id} has multiple listings at ${url}. Update the specific listing in the base data.`);
  }
  // A refreshed product keeps its name, so the id of its check stays the same.
  const product = rows[at]?.product ?? note.text;
  const row: ShelfItem = {
    item: first.item,
    product,
    url,
    shop,
    price: `S$${price}${untilText === "" ? "" : ` (till ${shortDate(untilText)})`}`,
    pack,
    unitPrice: resolvedPer === "" ? "n/a" : `S$${resolvedPer}${unit}`,
    listing: false,
    seen: date,
    until: until ?? null,
  };
  if (at < 0) rows.push(row);
  else rows[at] = row;
}

function shelfOf(category: LifeCategory, products: readonly Note[]): ShelfItem[] {
  const base = category.shelf.map((raw) => parseShelf(raw));
  const rows = [...base];
  for (const note of products) applyProductNote(rows, base, note);
  return rows;
}

// The figure a row is ranked on: its unit price where the row has one, and its price where it does not.
// The tail is the unit, such as "/pc" or " per month". A plain price has no tail. The low and top figures keep
// the digits of the source, so a summary reads the same as its rows.
function buyOf(shelf: ShelfItem): Buy {
  const byUnit = /\d/.test(shelf.unitPrice);
  const main = byUnit ? shelf.unitPrice : shelf.price;
  const parsed = parseMoney(main);
  const low = parsed?.lowText ?? "";
  const top = parsed?.highText ?? low;
  const tail = byUnit && parsed ? (parsed.rest.split(";")[0] ?? "").replace(/\([^)]*\)/g, "").trimEnd() : "";
  const id = productId(shelf);
  const read = notes.checks.find((note) => note.id === id);
  return { shelf, main, value: parsed ? amount(low) : Number.NaN, high: parsed ? amount(top) : Number.NaN, low, top, tail, verdict: verdictOf(shelf, read), fact: read?.text ?? "", source: read?.fields.url ?? "" };
}

function comparableBuys(buys: readonly Buy[]): boolean {
  const tail = (buys[0]?.tail ?? "").toLowerCase();
  return buys.every((buy) => Number.isFinite(buy.value) && buy.tail.toLowerCase() === tail);
}

function finalizeGroup(group: Group, day: string): void {
  // Keep every dated observation, but never recommend a price after its final Singapore day.
  group.eligible = group.buys.filter((buy) => (buy.shelf.until ?? day) >= day);
  group.ranked = group.eligible.length > 0 && comparableBuys(group.eligible);
  const passing = group.eligible.filter((buy) => buy.verdict === "pass");
  if (group.ranked) group.eligible.sort((a, b) => a.value - b.value);
  if (comparableBuys(group.buys)) group.buys.sort((a, b) => a.value - b.value);
  // Where prices cannot be ranked, a lone product that passes is still the pick.
  if (group.passes && (group.ranked || passing.length === 1)) group.pick = group.eligible.find((buy) => buy.verdict === "pass");
}

// Rows are ranked only when every row of the item has a figure in the same unit. The pick is the cheapest
// product that passes the item's check. An item with no pass mark has no pick, only a lowest price: its
// products may not be equals. An item whose check no product shows has no pick either.
function groupsOf(category: LifeCategory, day: string): Group[] {
  const groups: Group[] = [];
  for (const shelf of shelfOf(category, notes.products)) {
    let group = groups.find((g) => g.name === shelf.item);
    if (!group) {
      const check = checkFor(shelf.item);
      group = { name: shelf.item, buys: [], eligible: [], ranked: false, check: check?.label ?? "", passes: check?.mode === "pass", pick: undefined };
      groups.push(group);
    }
    group.buys.push(buyOf(shelf));
  }
  for (const group of groups) finalizeGroup(group, day);
  return groups;
}

function bucketOf(buckets: Bucket[], key: string, fallback: string): Bucket {
  const name = REHOME[key] ?? fallback;
  const found = buckets.find((bucket) => bucket.name === name);
  if (!found) throw new Error(`life: "${key}" belongs to no spending group named "${name}"`);
  return found;
}

function addCategoryToBuckets(buckets: Bucket[], category: LifeCategory, day: string): void {
  for (const move of [...category.moves, ...category.checks]) bucketOf(buckets, move.lead, category.spend).moves.push(move);
  bucketOf(buckets, "", category.spend).notes.push(...category.notes);
  for (const raw of category.official) {
    const row = parseOfficial(raw);
    bucketOf(buckets, row.name, category.spend).official.push(row);
  }
  for (const raw of category.series) {
    const row = parseSeries(raw);
    bucketOf(buckets, row.name, category.spend).series.push(row);
  }
  for (const group of groupsOf(category, day)) {
    const bucket = bucketOf(buckets, group.name, category.spend);
    let set = bucket.sets.find((s) => s.name === category.name);
    if (!set) {
      set = { name: category.name, id: bucket.name === category.spend ? category.id : "", groups: [] };
      bucket.sets.push(set);
    }
    set.groups.push(group);
  }
}

function addAdviceNotesToBuckets(buckets: Bucket[]): void {
  // Advice from notes follows the advice of the post, highest points first.
  for (const note of [...notes.advice].sort((a, b) => b.points - a.points)) {
    const entry = LEVERS.find(([key]) => key === note.fields.lever);
    const bucket = buckets.find((b) => b.id === note.id);
    if (!entry || !bucket) continue;
    const [lever] = entry;
    bucket.moves.push({ note, lever, lead: note.text, text: `${note.fields.why ?? ""} [Source](${note.fields.url ?? ""})`, worth: note.fields.worth ?? "" });
  }
}

// Puts every move, shop item and official price into its one spending group.
function bucketsOf(): Bucket[] {
  const day = buildDay || today();
  const buckets: Bucket[] = SPENDING.map(([name, dollars, share]) => ({ name, id: slug(name), dollars, share, moves: [], notes: [], sets: [], official: [], series: [] }));
  for (const category of LIFE) addCategoryToBuckets(buckets, category, day);
  addAdviceNotesToBuckets(buckets);
  return buckets;
}

function chevron(): string {
  return `<i class="life-chev"></i>`;
}

const DOT: Record<Verdict, string> = { pass: " life-pass", fail: " life-fail", recorded: "", unknown: " life-hollow", none: "" };

function factOf(buy: Buy): string {
  if (buy.verdict === "none") return "";
  if (buy.verdict === "unknown") return "check not shown on the page";
  const source = buy.source !== "" && buy.source !== buy.shelf.url ? ` (<a href="${escapeHtml(buy.source)}">source ↗</a>)` : "";
  const lead = buy.verdict === "pass" ? "passes: " : buy.verdict === "fail" ? "fails: " : "";
  return `${lead}${escapeHtml(buy.fact)}${source}`;
}

function buyDetail(buy: Buy): string {
  const { shelf } = buy;
  const pack = /^\d+$/.test(shelf.pack);
  const covers = shelf.pack === "1" ? "" : pack ? `${shelf.pack} for ${shelf.price}` : shelf.pack;
  const price = pack || buy.main.startsWith(shelf.price) ? "" : shelf.price;
  const parts = [shelf.shop, covers, price, shelf.listing ? "listing" : "", shelf.seen === "" ? "" : `read ${shortDate(shelf.seen)}`].filter((part) => part !== "").map(escapeHtml);
  return [...parts, factOf(buy)].filter((part) => part !== "").join(" · ");
}

// A row with the item as its name stands alone. A row inside an opened item starts with the product.
function buyRow(buy: Buy, label: string, picked: boolean): string {
  const { shelf } = buy;
  const link = `<a href="${escapeHtml(shelf.url)}">${escapeHtml(shelf.product)} ↗</a>`;
  const name = label === "" ? `<b>${link}</b>` : `<b>${escapeHtml(label)}</b><small>${link}</small>`;
  const wide = buy.main.length > WIDE_PRICE;
  const price = wide ? `<span>${escapeHtml(buy.main)}</span>` : `<span class="life-end">${escapeHtml(buy.main)}${picked ? "<small>the pick</small>" : ""}</span>`;
  return `<li class="life-row life-buy${DOT[buy.verdict]}">${name}${price}<small>${buyDetail(buy)}</small></li>`;
}

function track(group: Group, top: number): string {
  const marks = group.eligible.map((buy) => {
    const kind = `${DOT[buy.verdict]}${buy === group.pick ? " life-ring" : ""}`.trim();
    return `<i${kind === "" ? "" : ` class="${kind}"`} data-css="left:${((buy.value / top) * 100).toFixed(1)}%"></i>`;
  });
  return `<span class="life-track">${marks.join("")}</span>`;
}

function shopList(group: Group): string {
  const shops: string[] = [];
  for (const buy of group.buys) if (!shops.includes(buy.shelf.shop)) shops.push(buy.shelf.shop);
  const more = shops.length > SHOPS_SHOWN ? ` and ${shops.length - SHOPS_SHOWN} more` : "";
  return `${shops.slice(0, SHOPS_SHOWN).join(", ")}${more}`;
}

// Why the pick is the pick, in a few words.
function basisOf(group: Group): string {
  const passing = group.eligible.filter((buy) => buy.verdict === "pass").length;
  return passing === 1 ? "the only one that passes" : `cheapest of ${passing} that pass`;
}

// The figure on the right of an item: the pick, or the lowest price where the item has no pass mark.
function priceOf(group: Group, first: Buy | undefined): string {
  if (group.pick) return `${group.ranked ? `S$${group.pick.low}${escapeHtml(group.pick.tail)}` : escapeHtml(group.pick.main)}<small>${basisOf(group)}</small>`;
  if (!first) return `No unexpired price`;
  if (group.passes && group.buys.some((buy) => buy.verdict === "pass") && !group.eligible.some((buy) => buy.verdict === "pass")) {
    return `No pick<small>all passing offers ended</small>`;
  }
  if (!group.ranked) return "";
  if (group.passes) return `No pick<small>no product shows the check</small>`;
  return `S$${first.low}${escapeHtml(first.tail)}<small>${group.eligible.length === 1 ? "only unexpired price" : `lowest of ${group.eligible.length}`}</small>`;
}

function checkLine(group: Group): string {
  if (group.check === "") return `${group.buys.length} prices · ${shopList(group)}`;
  if (!group.passes) {
    const read = group.buys.filter((buy) => buy.verdict === "recorded").length;
    return `Recorded: ${group.check} · read for ${read} of ${group.buys.length}`;
  }
  const passing = group.buys.filter((buy) => buy.verdict === "pass").length;
  return `Check: ${group.check} · ${passing} of ${group.buys.length} pass`;
}

function groupRow(group: Group): string {
  const first = group.eligible[0];
  if (group.buys.length === 1 && first) return buyRow(first, group.name, false);
  const last = group.eligible.reduce((best, buy) => (!best || buy.high > best.high ? buy : best), first);
  const top = last?.high ?? 0;
  const spread = group.ranked && group.eligible.length > 1 && first !== undefined && top > first.value;
  const price = priceOf(group, first);
  const end = price === "" ? "" : `<span class="life-end">${price}</span>`;
  const range = spread && last ? ` · up to S$${last.top}` : "";
  const summary = `<summary class="life-row"><b>${escapeHtml(group.name)}${chevron()}</b>${end}<small>${escapeHtml(`${checkLine(group)}${range}`)}</small>${spread ? track(group, top) : ""}</summary>`;
  return `<li><details class="life-item">${summary}<ol class="life-rows life-nest">${group.buys.map((buy) => buyRow(buy, "", buy === group.pick)).join("")}</ol></details></li>`;
}

// A break-even point as a line: the left half is where paying each time is cheaper, the right half is where
// the pass pays. A dot marks a typical use, where the post gives one.
function evenLine(even: readonly [number, number, string]): string {
  const [point, typical, unit] = even;
  const at = ((typical / (point * 2)) * 100).toFixed(1);
  const dot = typical > 0 ? `<i data-css="left:${at}%"></i><small data-css="left:${at}%">${typical}</small>` : "";
  return `<span class="life-even" role="img" aria-label="The pass pays from ${point} ${escapeHtml(unit)}${typical > 0 ? `. A typical use is ${typical}` : ""}.">${dot}<small data-css="left:50%">${point} ${escapeHtml(unit)}</small></span>`;
}

// A move: the thing to do, a tag with its figure, then the reason. The tag follows the lead, so the text keeps
// the full width.
function moveRow(move: Move, extra: string): string {
  const worth = move.worth === "" ? "" : ` <em class="life-tag">${escapeHtml(move.worth)}</em>`;
  return `<li class="life-row"><b>${escapeHtml(move.lead)}${worth}</b><span>${linked(move.text)}</span>${move.even ? evenLine(move.even) : ""}${extra}</li>`;
}

function monthAt(text: string): number {
  return MONTHS.findIndex((month) => text.startsWith(month));
}

// A month pattern as advice: buy in the cheapest month. Its twelve cells show each month against the level of
// the year: blue below, orange above, deeper for more, up to 8% either way. A ring marks the two months.
function calendarRow(row: StrongestRecord): string {
  const { item } = findSeries(row.name);
  const low = monthAt(row.low);
  const high = monthAt(row.high);
  let cells = "";
  for (let month = 0; month < 12; month++) {
    const value = item.season[month] ?? 0;
    const depth = CELL_FLOOR + (1 - CELL_FLOOR) * Math.min(1, Math.abs(value) / CELL_REACH);
    const kind = `${month === low || month === high ? " life-edge" : ""}${depth > CELL_DEEP ? " life-deep" : ""}`;
    cells += `<i class="${value < 0 ? "life-down" : "life-up"}${kind}" data-css="--d:${depth.toFixed(2)}">${LETTERS[month] ?? ""}</i>`;
  }
  const good = packOf(row.name).good.toLowerCase().replace("spanish", "Spanish");
  const move: Move = { lever: "when", lead: `Buy ${good} in ${row.low}, not ${row.high}`, text: `The gap between the two months is ${row.gap}. The pattern held in ${row.years} years.`, worth: `gap ${row.gap}` };
  return moveRow(move, `<span class="life-cells" role="img" aria-label="Cheapest in ${row.low}, dearest in ${row.high}">${cells}</span>`);
}

function sparkY(value: number): number {
  const held = Math.max(SPARK_LOW, Math.min(SPARK_HIGH, value));
  return Math.round((SPARK_HEIGHT - 3 - ((held - SPARK_LOW) / (SPARK_HIGH - SPARK_LOW)) * (SPARK_HEIGHT - 6)) * SPARK_GRID);
}

function sparkX(month: number): number {
  return Math.round((3 + (month / LAST_MONTH) * (SPARK_WIDTH - 6)) * SPARK_GRID);
}

// One scale for every small chart of an index, index 55 to 130, so a steep line is a large change. Two series
// leave it and are cut at the edge. The path is in whole steps of a third of a pixel, one point a quarter, to
// keep it short. It closes along the 2024 level, and the fill shades the gap to that level. The dash length is
// the length of the line, so the stroke stops before the closing edges.
function spark(item: PriceItem): string {
  const level = sparkY(BASE);
  let path = "";
  let length = 0;
  let first = 0;
  let x = 0;
  let y = 0;
  for (let k = (item.cents.length - 1) % SPARK_STEP; k < item.cents.length; k += SPARK_STEP) {
    const nextX = sparkX(item.start + k);
    const nextY = sparkY(item.cents[k] ?? 0);
    if (path === "") first = nextX;
    else length += Math.hypot(nextX - x, nextY - y);
    path += path === "" ? `M${nextX} ${nextY}` : `l${nextX - x} ${nextY - y}`;
    x = nextX;
    y = nextY;
  }
  return `<svg class="life-spark" viewBox="0 0 ${SPARK_WIDTH * SPARK_GRID} ${SPARK_HEIGHT * SPARK_GRID}"><path d="${path}V${level}H${first}Z" stroke-dasharray="${Math.floor(length)} 9999"></path><circle cx="${x}" cy="${y}" r="7"></circle></svg>`;
}

// Twelve bars, one a month, for a good with a steady month pattern: how far each month sits from the level of
// its year. Like the full chart, each good has its own scale, so the bars give the shape and the text gives
// the size. The cheapest month is blue and the dearest is orange.
function monthBars(item: PriceItem, pattern: string): string {
  const [lowText = "", highText = ""] = pattern.split(", ");
  const low = monthAt(lowText);
  const high = monthAt(highText);
  const middle = BAR_HEIGHT / 2;
  const reach = Math.max(1, ...item.season.map(Math.abs));
  const bars = ["", "", ""];
  for (let month = 0; month < 12; month++) {
    const value = item.season[month] ?? 0;
    const size = Math.max(1, Math.round((Math.abs(value) / reach) * (middle - 1)));
    const kind = month === low ? 1 : month === high ? 2 : 0;
    bars[kind] += `M${1 + month * 8} ${value > 0 ? middle - size : middle}h6v${size}h-6z`;
  }
  return `<svg class="life-months" viewBox="0 0 ${SPARK_WIDTH} ${BAR_HEIGHT}"><path d="${bars[0]}"></path><path class="life-low" d="${bars[1]}"></path><path class="life-high" d="${bars[2]}"></path></svg>`;
}

// A price row opens to its full chart. The script draws the chart when the row first opens.
function priceRow(name: string, seriesIndex: number, visual: string, end: string, sub: string, kind: string): string {
  const summary = `<summary class="life-row life-series${visual === "" ? " life-plain" : ""}"><b>${escapeHtml(packOf(name).good)}${chevron()}</b>${visual}${end}<small>${escapeHtml(sub)}</small></summary>`;
  return `<li><details class="life-item life-price ${kind}" data-s="${seriesIndex}">${summary}<div class="life-chart"><p class="life-note">The chart of this price since 2015 loads here.</p></div></details></li>`;
}

function rangeOf(forecast: string): string {
  return /\((.+)\)/.exec(forecast)?.[1] ?? "";
}

function officialRow(row: OfficialRecord): string {
  const { index, item } = findSeries(row.name);
  const steady = row.pattern.includes(" low");
  const gap = Number(/\((\d+)%\)/.exec(row.pattern)?.[1] ?? 0);
  const sub = [packOf(row.name).pack, `${row.year} in a year`, `forecast ${rangeOf(row.forecast)}`, steady ? row.pattern : ""].filter((part) => part !== "").join(" · ");
  const end = `<span class="life-end">${escapeHtml(row.now)}${row.deal === "" ? "" : `<small>deal at ${escapeHtml(row.deal)}</small>`}</span>`;
  return priceRow(row.name, index, steady && gap >= BAR_GAP ? monthBars(item, row.pattern) : "", end, sub, "life-average");
}

function outlook(series: SeriesRecord): string {
  const now = Number.parseFloat(series.now);
  const range = /\(([\d.]+) to ([\d.]+)\)/.exec(series.forecast);
  if (!range) return "";
  return `forecast ${signed((Number(range[1]) / now - 1) * 100)} to ${signed((Number(range[2]) / now - 1) * 100)}`;
}

function seriesRow(series: SeriesRecord): string {
  const { index, item } = findSeries(series.name);
  const since = series.since === "n/a" ? "began in 2024" : `${series.since} since 2015`;
  const pattern = series.pattern.includes(" low") ? series.pattern : "";
  const sub = [since, outlook(series), pattern].filter((part) => part !== "").join(" · ");
  const end = `<span class="life-end">${escapeHtml(series.year)}<small>in a year</small></span>`;
  return priceRow(series.name, index, spark(item), end, sub, "life-index");
}

function byRise(a: SeriesRecord, b: SeriesRecord): number {
  return percent(b.year) - percent(a.year);
}

const SHOP_KEY = `<p class="life-key"><span><i class="life-pass"></i>passes the check</span><span><i class="life-hollow"></i>check not shown</span><span><i class="life-fail"></i>fails</span><span><i></i>no check for this item</span><span><i class="life-ring"></i>the pick</span></p>`;

function part(heading: string, id: string, key: string, rows: string, after: string): string {
  return `<section${id === "" ? "" : ` id="${id}"`}><h3>${heading}</h3>${key}${rows === "" ? "" : `<ol class="life-rows">${rows}</ol>`}${after}</section>`;
}

// The four levers of a group, always all four and always in order. An empty one says so.
function leverParts(bucket: Bucket): string {
  let out = "";
  LEVERS.forEach(([lever, name], index) => {
    const calendar = lever === "when" && bucket.name === CALENDAR_HOME ? STRONGEST.map((raw) => calendarRow(parseStrongest(raw))).join("") : "";
    const rows = bucket.moves.filter((move) => move.lever === lever).map((move) => moveRow(move, "")).join("") + calendar;
    out += part(`<i class="life-step">${index + 1}</i>${escapeHtml(name)}`, "", "", rows, rows === "" ? `<p class="life-note">None found.</p>` : "");
  });
  return out;
}

// The advice shown on the closed row: the first one that carries a figure, or else the first one.
function leadOf(bucket: Bucket): string {
  const move = bucket.moves.find((m) => m.worth !== "") ?? bucket.moves[0];
  if (!move) return "No advice found yet";
  return move.worth === "" ? move.lead : `${move.lead} · ${move.worth}`;
}

function shopCount(bucket: Bucket): number {
  return bucket.sets.reduce((sum, set) => sum + set.groups.reduce((n, group) => n + group.buys.length, 0), 0);
}

function bucketRow(bucket: Bucket, widest: number): string {
  const end = `<span class="life-end">${bucket.share.toFixed(1)}%<small>S$${bucket.dollars} a month</small></span>`;
  const summary = `<summary class="life-row"><b>${escapeHtml(bucket.name)}${chevron()}</b>${end}<small>${escapeHtml(leadOf(bucket))}</small><span class="life-share"><i data-css="width:${((bucket.share / widest) * 100).toFixed(1)}%"></i></span></summary>`;
  const notes = bucket.notes.length === 0 ? "" : part("Good to know", "", "", "", bucket.notes.map((note) => `<p class="life-note">${linked(note)}</p>`).join(""));
  let shops = "";
  bucket.sets.forEach((set, index) => {
    const count = set.groups.reduce((n, group) => n + group.buys.length, 0);
    shops += part(escapeHtml(`Shop prices · ${title(set.name)} · ${count} in ${set.groups.length} items`), set.id, index === 0 ? SHOP_KEY : "", set.groups.map(groupRow).join(""), "");
  });
  const prices = bucket.official.map(officialRow).join("") + [...bucket.series].sort(byRise).map(seriesRow).join("");
  const official = prices === "" ? "" : part("Official prices · year to Sep 2026", "", "", prices, "");
  return `<li><details class="life-cat" id="${bucket.id}">${summary}<div class="life-open">${leverParts(bucket)}${notes}${shops}${official}</div></details></li>`;
}

export function lifeFigure(id: string): string {
  const buckets = bucketsOf();
  const widest = Math.max(...buckets.map((bucket) => bucket.share));
  const anchors = OLD_LIST.map((old) => `<span class="life-anchor" id="${old}"></span>`).join("");
  const find = `<div class="life-find"><label for="${id}-q">Find</label><input id="${id}-q" type="search" data-q placeholder="Type eggs, taxi, sofa" autocomplete="off" enterkeyhint="search"></div>`;
  const moves = buckets.reduce((sum, bucket) => sum + bucket.moves.length, 0) + STRONGEST.length;
  const shops = buckets.reduce((sum, bucket) => sum + shopCount(bucket), 0);
  const official = buckets.reduce((sum, bucket) => sum + bucket.official.length + bucket.series.length, 0);
  const count = `<p class="life-count" data-count aria-live="polite">${buckets.length} spending groups, ${moves} things to do, ${shops} shop prices, ${official} official prices.</p>`;
  const base = (sparkY(BASE) / SPARK_GRID).toFixed(1);
  return `${anchors}${find}${count}<ol class="life-cats" aria-label="ALT" data-css="--life-base:${base}px">${buckets.map((bucket) => bucketRow(bucket, widest)).join("")}</ol>`;
}

function registerCategoryIds(
  category: LifeCategory,
  products: readonly Note[],
  items: Map<string, string>,
  checked: Map<string, "pass" | "record">,
  advice: Map<string, Set<string>>,
): void {
  for (const raw of category.shelf) {
    const row = parseShelf(raw);
    const id = itemId(row.item);
    if ((items.get(id) ?? row.item) !== row.item) throw new Error(`life: the items "${items.get(id)}" and "${row.item}" share the id ${id}`);
    items.set(id, row.item);
  }
  for (const row of shelfOf(category, products)) {
    const answer = checkFor(row.item)?.mode;
    if (!answer) continue;
    const id = productId(row);
    if (checked.has(id)) throw new Error(`life: two products share the id ${id}`);
    checked.set(id, answer);
  }
  for (const move of [...category.moves, ...category.checks]) advice.get(slug(REHOME[move.lead] ?? category.spend))?.add(move.lead.toLowerCase());
}

// The ids that a note may use: the products of items that have a quality check, every shop item, and every
// spending group. A product comes with how its check is answered, and a group with the advice the post gives
// it, in lower case. Two things with one id stop the build.
export function lifeIds(products: readonly Note[]): { checks: Map<string, "pass" | "record">; products: Set<string>; advice: Map<string, Set<string>> } {
  const items = new Map<string, string>();
  const checked = new Map<string, "pass" | "record">();
  const advice = new Map(SPENDING.map(([name]) => [slug(name), new Set<string>()]));
  for (const category of LIFE) registerCategoryIds(category, products, items, checked, advice);
  return { checks: checked, products: new Set(items.keys()), advice };
}

export type Value = string | number | boolean | null;
export type Row = Record<string, Value>;

const POST_URL = "https://teoyujie.org/essays/singapore-value-buys/";
const DATA_FILE = "src/kit/life-data.ts";
// Base shop rows were read on 8 and 9 November 2026, as life-data.ts says, and moved into that file on
// 11 November. A base row whose line changed after that was read again on the day it changed.
const BASE_READ = "2026-11";
const BASE_MOVED = "2026-11-11";
// The spending shares are from the Household Expenditure Survey 2023.
const SHARE_YEAR = "2023";

// The low and high of a price as written, such as "About S$2.90 to S$3.50". "From S$5" has no high. Anything
// that does not start with one price or one range, such as a multi-buy, gives no number.
function money(text: string): [number | null, number | null] {
  const parsed = parseMoney(text.trim());
  if (!parsed) return [null, null];
  if (/S\$|[;+]|\bfee\b|GST|\boff\b/i.test(parsed.rest)) return [null, null];
  const low = amount(parsed.lowText);
  if (parsed.highText) return [low, amount(parsed.highText)];
  return [low, /^from/i.test(parsed.prefix) ? null : low];
}

// What a unit price is per, as its display string gives it: "/kg", "/100 ml", " per month".
function perOf(text: string): string | null {
  const parsed = parseMoney(text.trim());
  if (!parsed) return null;
  const tail = parsed.rest.split(/[;(]/)[0]?.trim() ?? "";
  return tail === "" ? null : tail;
}

function literal(text: string): string {
  return JSON.stringify(text).slice(1, -1);
}

function shelfDay(shelf: ShelfItem): string {
  if (shelf.seen !== "") return shelf.seen;
  const day = lineDay(DATA_FILE, [`"${literal(shelf.url)}"`, literal(shelf.product)]);
  return day <= BASE_MOVED ? BASE_READ : day;
}

function newest(a: string, b: string): string {
  return a.localeCompare(b) >= 0 ? a : b;
}

function productRow(bucketName: string, group: Group, unit: string, buy: Buy): Row {
  const { shelf } = buy;
  const [low, high] = money(shelf.price);
  const [perLow, perHigh] = money(shelf.unitPrice);
  return { id: itemId(group.name), item: group.name, group: bucketName, unit, product: shelf.product, shop: shelf.shop, price: shelf.price, pack: shelf.pack, unit_price: shelf.unitPrice, url: shelf.url, price_low_sgd: low, price_high_sgd: high, unit_price_low_sgd: perLow, unit_price_high_sgd: perHigh, as_of: shelfDay(shelf), pick: buy === group.pick, listing: shelf.listing, unit_price_per: perLow === null ? null : perOf(shelf.unitPrice), until: shelf.until };
}

// Every product on the page, under the id of its item. The display columns stay as they were; the numbers
// beside them are read from the same strings, and stay empty where the string holds no single price or range.
export function productRows(): Row[] {
  const rows: Row[] = [];
  for (const bucket of bucketsOf()) {
    for (const set of bucket.sets) {
      for (const group of set.groups) {
        const unit = unitOf(group.buys.map((buy) => buy.shelf)).trim();
        for (const buy of group.buys) rows.push(productRow(bucket.name, group, unit, buy));
      }
    }
  }
  return rows;
}

function checkRow(group: Group, buy: Buy): Row {
  const { shelf } = buy;
  const read = notes.checks.find((note) => note.id === productId(shelf));
  const verdict = buy.verdict === "pass" || buy.verdict === "fail" || buy.verdict === "recorded" ? buy.verdict : null;
  const listed = shelfDay(shelf);
  return { id: productId(shelf), item: group.name, product: shelf.product, shop: shelf.shop, url: shelf.url, check: group.check, answer: group.passes ? "pass or fail" : "recorded", now: buy.verdict === "unknown" ? "" : `${buy.verdict}: ${buy.fact}`, verdict, fact: read ? read.text : null, as_of: read ? newest(listed, read.fields.date ?? "") : listed, source: read?.fields.url ?? shelf.url, verdict_as_of: read?.fields.date ?? null };
}

// Every product of an item that has a quality check, with what a page showed, if anyone has read one.
export function checkRows(): Row[] {
  const rows: Row[] = [];
  for (const bucket of bucketsOf()) {
    for (const set of bucket.sets) {
      for (const group of set.groups) {
        if (group.check === "") continue;
        for (const buy of group.buys) rows.push(checkRow(group, buy));
      }
    }
  }
  return rows;
}

function adviceRow(bucket: Bucket, move: Move & { note?: Note }): Row {
  const link = [...move.text.matchAll(LINK)][0]?.[2];
  const why = move.text.replace(LINK, "$1").replace(/\s*\bSource\b\s*$/, "").trim();
  const blamed = move.note ? lineDay("notes/advice.tsv", [`${move.note.id}\t`, `\t${move.note.text}\t`]) : lineDay(DATA_FILE, [`lead: "${literal(move.lead)}"`]);
  const day = !move.note && blamed <= BASE_MOVED ? BASE_READ : blamed;
  return { id: bucket.id, group: bucket.name, share: bucket.share, lever: move.lever, advice: move.lead, why: why === "" ? null : why, worth: move.worth === "" ? null : move.worth, as_of: day, source: move.note?.fields.url ?? link ?? POST_URL, share_as_of: SHARE_YEAR };
}

// Every spending group and the advice it has, with the reason and the page the reason comes from. Advice the
// post gives without a link cites the post itself.
export function adviceRows(): Row[] {
  const rows: Row[] = [];
  for (const bucket of bucketsOf()) {
    if (bucket.moves.length === 0) rows.push({ id: bucket.id, group: bucket.name, share: bucket.share, lever: null, advice: null, why: null, worth: null, as_of: null, source: null, share_as_of: SHARE_YEAR });
    for (const move of bucket.moves) rows.push(adviceRow(bucket, move));
  }
  return rows;
}

function cell(text: string): string {
  return text.replaceAll("|", "/");
}

function marked(text: string): string {
  return text.replace(LINK, "[$1 ↗]($2)");
}

function table(head: readonly string[], rows: readonly (readonly string[])[]): string[] {
  if (rows.length === 0) return [];
  return ["", `| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((row) => `| ${row.map(cell).join(" | ")} |`)];
}

function bucketText(bucket: Bucket, api: string): string[] {
  const products = shopCount(bucket);
  const lines: string[] = [
    "",
    `### ${bucket.name}`,
    "",
    `Share of household spending: ${bucket.share.toFixed(1)}%, S$${bucket.dollars} a month.`,
    "",
    `Shop prices: ${products} rows of ${api}/products.txt where group is "${bucket.name}". Quality checks of those products: ${api}/checks.txt. The advice below is also in ${api}/advice.txt with a date on every row.`,
  ];
  LEVERS.forEach(([lever, name], index) => {
    const moves = bucket.moves.filter((move) => move.lever === lever);
    lines.push("", `${index + 1}. ${name}:`, "");
    if (moves.length === 0) lines.push("- None found.");
    for (const move of moves) lines.push(`- **${move.lead}**${move.worth === "" ? "" : ` (${move.worth})`}. ${marked(move.text)}`);
  });
  if (bucket.name === CALENDAR_HOME) {
    lines.push(...table(["Item", "Cheapest", "Dearest", "Gap", "Years it held"], STRONGEST));
    lines.push("", "The same patterns by month, for gaps of 3% or more. The figure in brackets is the gap between that good's cheapest and dearest month.");
    lines.push(...table(["Month", "Usually cheapest", "Usually dearest"], MONTH_TABLE));
  }
  for (const note of bucket.notes) lines.push("", marked(note));
  lines.push(...table(["Item", "Sep 2026", "1 year", "Long run a year", "Sep 2027 forecast", "Good deal at", "Month pattern"], bucket.official.map((row) => [row.name, row.now, row.year, row.longRun, row.forecast, row.deal, row.pattern])));
  lines.push(...table(["Official series", "Index, Sep 2026", "1 year", "Since Sep 2015", "Sep 2027 forecast", "Month pattern"], bucket.series.map((row) => [row.name, row.now, row.year, row.since, row.forecast, row.pattern])));
  return lines;
}

// The same data as text, for the text version of the post and the agent API. Shop rows, checks and advice
// are not repeated here: each has its one copy in a table with a date and a source on every row.
export function lifeText(): string[] {
  const lines: string[] = [];
  const api = "https://teoyujie.org/api";
  for (const bucket of bucketsOf()) lines.push(...bucketText(bucket, api));
  return lines;
}
