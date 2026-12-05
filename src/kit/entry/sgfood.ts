// The Singapore food directory combines both price cohorts and loads each town’s dishes on demand.
import { rankCuisinePeers, type ReviewPeer } from "../review-score.ts";
import { applyCss } from "../css.ts";

// One place of ranked.json. scripts/singapore-food/page.py writes the same order.
type Ranked = [
  id: string, name: string, kind: string, cuisine: number, town: number, unit: string,
  q10: number, q50: number, q90: number, low: number, typical: number, high: number, rows: number, shared: number, value: number,
  rb10: number, rb90: number, rv10: number, rv50: number, rv90: number, tv10: number, tv90: number, tb10: number, tb90: number,
  top: number, leadValue: number, leadBacking: number, named: number, michelin: string,
];
// One place of rest.json: in the model, but with too few prices to rank.
type Rest = [id: string, name: string, kind: string, cuisine: number, town: number, unit: string, q50: number, named: number, michelin: string, rows: number, typical: number];

interface Rating {
  stars: number; reviews: number | null; reviewsLabel?: string; url: string; checked: string; sourceDate: string; postal: string;
}

interface DirectoryCorrection {
  name?: string; unit?: string; postal?: string; michelin?: string; hide?: boolean; note: string; source: string;
}

interface Data {
  directoryAudit?: Record<string, DirectoryCorrection>;
  postal?: Record<string, string>;
  approximateTown?: Record<string, boolean>;
  asof: string;
  cpi: string;
  outlets: string[];
  towns: string[];
  slugs: string[];
  cuisines: string[];
  top: number;
  places: Ranked[];
}

type Example = [amount: number, mark: string, dish: string, date: string, basis?: "from" | "main" | "from-item" | "fit-item", url?: string];

interface PriceEvidence { examples: Record<string, Example>; withheld: string[]; unrepresentative: Record<string, [string, string]> }

interface Dishes {
  q?: Record<string, [dish: string, amount: number, date: string, article: number, mark: string, from?: boolean][]>;
  a: string[];
  p: Record<string, [dish: string, sgd: number, month: string, article: number][]>;
}

interface Row extends ReviewPeer {
  id: string; name: string; kind: string; cuisine: number; town: number; unit: string; q50: number; named: number; michelin: string; rows: number; typical: number;
  example?: Example | undefined;
  withheld?: boolean;
  awardChanged?: boolean;
  sampleIssue?: [string, string] | undefined;
  ranked?: Ranked;
  rating?: Rating | undefined;
  reviewScore?: number | undefined;
  words: string;
}

const KIND: Record<string, string> = { h: "Hawker", r: "Restaurant", c: "Cafe", f: "Fast food" };
const MICHELIN: Record<string, string> = { bib: "Bib Gourmand", star1: "1 star", star2: "2 stars", star3: "3 stars" };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const PAGE = 30;

const RULES = `
figure[data-kind=sgfood] select { width: 100%; max-width: none; min-height: var(--tap); padding: 8px; font-size: 16px; color: var(--ink); }
.sgf-tools { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 12px; }
@media (max-width: 359px) { .sgf-tools { grid-template-columns: minmax(0, 1fr); } }
.sgf .food-backed .food-best { grid-template-columns: 6.5em minmax(0, 1fr) auto; }
.sgf .food-backed .food-open { padding-left: 6.5em; }
.sgf .food-score { font-size: 1rem; white-space: nowrap; }
@media (max-width: 480px) { .sgf .food-backed .food-best { grid-template-columns: 5em minmax(0, 1fr) auto; } .sgf .food-backed .food-open { padding-left: 0; } .sgf .food-score { font-size: 0.875rem; } }
.sgf .food-end { max-width: clamp(6em, 17vw, 13em); overflow-wrap: anywhere; }
.sgf-more { margin: 12px 0 0; }
.sgf [hidden] { display: none !important; }
`;

function esc(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function money(value: number): string {
  return `S$${value.toFixed(2)}`;
}

function usesQuote(row: Row): boolean {
  return !!row.example && ((row.example[4] === "main" || row.example[4] === "from") || !!row.withheld || !row.typical);
}

function quoteLabel(example: Example): string {
  return `${example[4]?.startsWith("from") ? "from " : ""}${money(example[0])}${esc(example[1])}`;
}

function ordinal(n: number): string {
  const r = Math.round(n);
  const teen = r % 100 >= 11 && r % 100 <= 13;
  return `${r}${teen ? "th" : r % 10 === 1 ? "st" : r % 10 === 2 ? "nd" : r % 10 === 3 ? "rd" : "th"}`;
}

function span(lo: number, hi: number): string {
  const n = (x: number): string => x.toLocaleString("en-US");
  return lo === hi ? n(lo) : `${n(lo)}–${n(hi)}`;
}

function month(stamp: string): string {
  const [year, m] = stamp.split("-");
  return `${MONTHS[Number(m) - 1] ?? ""} ${year ?? ""}`;
}

function list(names: string[]): string {
  return names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function clean(text: string): string {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/['’]/g, "").replace(/\s+/g, " ");
}

function field(label: string, control: HTMLElement): HTMLElement {
  const box = document.createElement("div");
  box.className = "food-select";
  const tag = document.createElement("label");
  tag.textContent = label;
  const id = `sgf-${Math.random().toString(36).slice(2, 9)}`;
  tag.htmlFor = id;
  control.id = id;
  box.append(tag, control);
  return box;
}

function choice(options: [string, string][]): HTMLSelectElement {
  const select = document.createElement("select");
  for (const [value, text] of options) {
    const o = document.createElement("option");
    o.value = value;
    o.textContent = text;
    select.append(o);
  }
  return select;
}

async function load<T>(url: string): Promise<T> {
  const answer = await fetch(url);
  if (!answer.ok) throw new Error(String(answer.status));
  return (await answer.json()) as T;
}

async function wire(figure: HTMLElement): Promise<void> {
  const box = figure.querySelector<HTMLElement>(".sgf");
  const base = figure.dataset.data ?? "";
  if (!box || base === "") return;
  let data: Data;
  let rest: Rest[];
  let prices: PriceEvidence;
  let ratings: Record<string, Rating> | null;
  try {
    [data, rest, ratings, prices] = await Promise.all([load<Data>(`${base}ranked.json`), load<Rest[]>(`${base}rest.json`), load<Record<string, Rating>>(`${base}ratings.json`).catch(() => null), load<PriceEvidence>(`${base}price-examples.json`)]);
  } catch {
    const wait = box.querySelector(".sgf-wait");
    if (wait) wait.textContent = "The list did not load. The worked example below explains one branch’s score. Reload to try the directory again.";
    return;
  }
  const namedBy = (mask: number): string[] => data.outlets.filter((_, i) => (mask & (1 << i)) !== 0);
  let rows: Row[] = data.places.map((p) => ({ id: p[0], name: p[1], kind: p[2], cuisine: p[3], town: p[4], unit: p[5], q50: p[7], named: p[27], michelin: p[28], rows: p[12], typical: p[10], ranked: p, words: "" }));
  for (const p of rest) rows.push({ id: p[0], name: p[1], kind: p[2], cuisine: p[3], town: p[4], unit: p[5], q50: p[6], named: p[7], michelin: p[8], rows: p[9], typical: p[10], words: "" });
  const withheld = new Set(prices.withheld);
  rows = rows.filter(row => !data.directoryAudit?.[row.id]?.hide);
  for (const row of rows) {
    row.example = prices.examples[row.id];
    row.sampleIssue = prices.unrepresentative[row.id];
    row.withheld = withheld.has(row.id) || !!row.sampleIssue;
    const fix = data.directoryAudit?.[row.id];
    row.name = fix?.name ?? row.name;
    row.unit = fix?.unit ?? row.unit;
    row.awardChanged = fix?.michelin !== undefined && fix.michelin !== row.michelin;
    row.michelin = fix?.michelin ?? row.michelin;
    row.rating = ratings?.[row.id];
    row.words = clean(`${row.name} ${data.cuisines[row.cuisine] ?? ""} ${data.towns[row.town] ?? ""} ${KIND[row.kind] ?? ""} ${row.unit} ${fix?.postal ?? data.postal?.[row.id] ?? row.rating?.postal ?? ""}`);
  }

  // The controls.
  const count = (pick: (row: Row) => number): Map<number, number> => {
    const found = new Map<number, number>();
    for (const row of rows) found.set(pick(row), (found.get(pick(row)) ?? 0) + 1);
    return found;
  };
  const townCount = count((r) => r.town);
  const cuisineCount = count((r) => r.cuisine);
  const sort = choice([["peer", "Within-cuisine evidence"], ["evidence", "Review score floor"], ["rating", "Google stars"], ["value", "Historical value"], ["backing", "Historical backing"]]);
  if (!ratings) sort.value = "value";
  const town = choice([["", `All of Singapore (${rows.length.toLocaleString("en-US")})`], ...data.towns.map((t, i): [string, string] => [String(i), `${t} (${townCount.get(i) ?? 0})`]).filter(([i]) => (townCount.get(Number(i)) ?? 0) > 0)]);
  const kind = choice([["", "All kinds"], ["h", "Hawker and coffee shop"], ["r", "Restaurant"], ["c", "Cafe"], ["f", "Fast food"]]);
  const cuisine = choice([["", "All cuisines"], ...data.cuisines.map((c, i): [string, string] => [String(i), `${c === "" ? "Not known" : c} (${cuisineCount.get(i) ?? 0})`]).filter(([i]) => (cuisineCount.get(Number(i)) ?? 0) > 0)]);
  const budget = choice([["", "Any price"], ["5", "Up to S$5"], ["10", "Up to S$10"], ["20", "Up to S$20"]]);
  // Stalls that sell by the piece have a typical price near S$1. This leaves them out.
  const floor = choice([["", "Any price"], ["3", "S$3 or more"], ["5", "S$5 or more"], ["10", "S$10 or more"]]);
  const search = document.createElement("input");
  search.type = "search";
  search.className = "food-search";
  search.placeholder = "Name, cuisine, town or postal code";
  search.autocomplete = "off";
  const tools = document.createElement("div");
  tools.className = "sgf-tools";
  tools.append(field("Sort by", sort), field("Town", town), field("Kind", kind), field("Cuisine", cuisine), field("Minimum price", floor), field("Maximum price", budget));
  const family = data.places.length + rest.length;
  const dependence = choice([["1", "Count each review"], ["4", "Stress test · 1 per 4"], ["10", "Stress test · 1 per 10"], ["selection", "Stress test · 5% biased reviews"], ["missing", "Count only observed peer wins"]]);
  const dependenceField = field("Review assumptions", dependence);
  tools.append(dependenceField);
  function scoreReviews(): void {
    const biased = dependence.value === "selection";
    const missing = dependence.value === "missing";
    rankCuisinePeers(rows, family, data.cuisines.indexOf(""), biased || missing ? 1 : Number(dependence.value), biased ? 0.05 : 0, !missing);
  }
  scoreReviews();
  const shown = document.createElement("p");
  shown.className = "food-pick";
  shown.setAttribute("aria-live", "polite");
  const listing = document.createElement("ol");
  listing.className = "food-rows food-backed";
  const more = document.createElement("button");
  more.type = "button";
  more.className = "button sgf-more";
  more.textContent = "Show more";
  const searchLabel = document.createElement("label");
  searchLabel.className = "food-label";
  searchLabel.textContent = `Find a place among ${rows.length.toLocaleString("en-US")}`;
  const sid = `sgf-${Math.random().toString(36).slice(2, 9)}`;
  searchLabel.htmlFor = sid;
  search.id = sid;
  const priceHelp = document.createElement("p");
  priceHelp.className = "food-pick";
  priceHelp.textContent = "Price filters use the amount shown on each row. Named items show published prices, including any “from”, + or ++ terms, unless marked as fit-adjusted. A fit median uses the dishes sampled for the historical study.";
  box.replaceChildren(searchLabel, search, tools, priceHelp, shown, listing, more);

  // The dishes of a town, loaded once.
  const dishes = new Map<number, Promise<Dishes>>();
  const dishesOf = (t: number): Promise<Dishes> => {
    let got = dishes.get(t);
    if (!got) {
      got = load<Dishes>(`${base}dishes/${data.slugs[t] ?? ""}.json`);
      dishes.set(t, got);
    }
    return got;
  };

  function rowHtml(row: Row, byValue: boolean, inTown: boolean): string {
    const p = row.ranked;
    const tag = row.michelin === "" ? "" : `<span class="food-tag">${MICHELIN[row.michelin] ?? "Michelin"}</span>`;
    const names = namedBy(row.named);
    const where = `${esc(data.cuisines[row.cuisine] || "Cuisine not known")} · ${KIND[row.kind] ?? ""} · ${esc(data.towns[row.town] ?? "")}${data.approximateTown?.[row.id] ? " (estimated town)" : ""}`;
    const correction = data.directoryAudit?.[row.id];
    const postal = correction?.postal ?? data.postal?.[row.id];
    const backing = row.awardChanged ? "Historical backing withheld after award correction" : `Historical backing ${ordinal(row.q50)} percentile · ${names.length === 0 ? "no guide match recorded" : `in guides of ${names.length} of ${data.outlets.length} outlets`}`;
    let score = "–";
    let label = "No model rank";
    let track = "";
    if (p && !row.awardChanged && !(byValue && row.withheld)) {
      const [lo, hi] = byValue ? (inTown ? [p[20], p[21]] : [p[17], p[19]]) : inTown ? [p[22], p[23]] : [p[15], p[16]];
      score = span(lo, hi);
      label = `Rank ${span(lo, hi)}`;
      track = `<span class="food-track" aria-hidden="true"><span class="food-range" data-k="${row.kind}" data-css="left:${p[6].toFixed(1)}%;width:${Math.max(1, p[8] - p[6]).toFixed(1)}%"></span><i class="food-tick" data-css="left:${p[7].toFixed(1)}%"></i></span>`;
    }
    const rating = row.rating;
    const reviews = rating?.reviewsLabel ? ` · ${esc(rating.reviewsLabel)}` : rating?.reviews == null ? "" : ` · ${rating.reviews.toLocaleString("en-US")} reviews`;
    let ratingLine = rating ? `Google ${rating.stars.toFixed(1)}/5${reviews}` : ratings ? "No Google rating recorded" : "Rating unavailable";
    if (sort.value === "peer") {
      score = row.comparison ? `${row.comparison.adjusted.toFixed(1)}%` : "—";
      label = row.comparison ? `Conservative estimated share of cuisine peers beaten: ${score}` : "Insufficient cuisine or review evidence";
      track = "";
    }
    if (sort.value === "evidence") {
      score = row.reviewScore?.toFixed(2) ?? "—";
      label = row.reviewScore === undefined ? "Insufficient review data" : `Conservative review score ${score} out of five`;
      track = "";
    }
    if (sort.value === "rating") {
      score = rating ? `${rating.stars.toFixed(1)} ★` : "—";
      label = ratingLine;
      ratingLine = rating ? `Google rating${reviews}` : ratingLine;
      track = "";
    }
    if (sort.value === "backing") {
      score = row.awardChanged ? "—" : ordinal(row.q50);
      label = `Backing percentile: ${score}`;
    }
    const price = row.example && usesQuote(row)
      ? `<span class="food-price">${quoteLabel(row.example)}</span><span class="food-sub">${esc(row.example[2])} · ${row.example[4] === "fit-item" ? `fit-adjusted to ${esc(data.cpi)}` : esc(row.example[3].slice(0, 4))}</span>`
      : !row.withheld && row.typical > 0 ? `<span class="food-price">${money(row.typical)}</span><span class="food-sub">${row.rows === 1 ? "one fit price" : "fit median"} · ${esc(data.cpi)}</span>` : `<span class="food-sub">${row.sampleIssue ? "Main price unknown" : "No price"}</span>`;
    return `<li><details class="food-item" data-id="${row.id}" data-town="${row.town}"><summary class="food-row food-best press"><span class="food-score${p ? "" : " food-other"}" aria-label="${label}">${score}</span><span class="food-body"><span class="food-name">${esc(row.name)}</span>${tag}<span class="food-sub">${where}${postal ? " · " + esc(postal) : ""}${row.unit ? " · " + esc(row.unit) : ""}</span><span class="food-sub">${ratingLine}</span><span class="food-sub">${backing}</span>${correction ? `<span class="food-sub">${esc(correction.note)}</span>` : ""}</span><span class="food-end">${price}</span>${track}</summary><div class="food-open"></div></details></li>`;
  }

  function notes(row: Row): string {
    const p = row.ranked;
    const names = namedBy(row.named);
    const lines = [names.length > 0 ? `Named in guides by ${esc(list(names))}.` : "The study recorded no match in the guide outlets used for backing."];
    const correction = data.directoryAudit?.[row.id];
    if (correction) lines.push(`<a href="${esc(correction.source)}" rel="noopener">Directory correction source</a>.`);
    if (row.comparison && sort.value === "peer") {
      const c = row.comparison;
      lines.push(`Same-cuisine peers: ${c.rated.toLocaleString()} of ${c.total.toLocaleString()} have usable review counts. The interval comparison supports ${c.wins} wins and ${c.losses} losses. Without assuming the rated branches represent the rest, this branch could beat between ${c.wins} and ${c.total - c.losses} of those ${c.total} peers.`);
      if (dependence.value === "missing") lines.push("Only observed wins count in this setting. Every unobserved branch remains unresolved.");
      else lines.push(`The adjusted score counts supported wins, then cautiously estimates additional wins among unrated peers of the same venue type and guide visibility. Empty groups add zero. <a href="#how-the-review-score-works">How the score works</a>.`);
    }
    if ((sort.value === "peer" || sort.value === "evidence") && row.reviewScore !== undefined) {
      const maxLowPercent = Math.min(100, Math.ceil(100 * (5 - row.reviewScore) / 3));
      lines.push(`Conservative score ${row.reviewScore.toFixed(2)}/5. At this floor, at most ${maxLowPercent}% of posted ratings could be one or two stars under the model. The actual share is unknown. <a href="#how-the-review-score-works">How the review score works</a>.`);
    }
    if (row.rating) {
      const rating = row.rating;
      lines.push(`<a href="${esc(rating.url)}" rel="noopener">Google rating source</a> · Singapore ${esc(correction?.postal ?? rating.postal)}${rating.sourceDate ? ` · source or snapshot dated ${esc(rating.sourceDate)}` : ""}${rating.checked ? ` · evidence recorded ${esc(rating.checked)}` : ""}.`);
    }
    if (row.example && usesQuote(row)) {
      const [, , dish, date] = row.example;
      if (row.example[4] === "fit-item" && row.example[5]) {
        lines.push(`Price filters use ${money(row.example[0])} for ${esc(dish)} in ${month(data.cpi)} dollars. The historical fit adjusted the <a href="${esc(row.example[5])}" rel="noopener">price published on ${esc(date)}</a> for inflation and applicable charges.`);
      } else lines.push(`Price filters use the published price for ${esc(dish)}, ${quoteLabel(row.example)} on ${esc(date)}.`);
    }
    if (row.sampleIssue) {
      lines.push(`${esc(row.sampleIssue[0])} <a href="${esc(row.sampleIssue[1])}" rel="noopener">Source</a>`);
    } else if (row.withheld) lines.push("The historical fit included an item with uncertain outlet or dish attribution. The directory omits that item and its affected median from price filtering.");
    if (row.michelin !== "") lines.push(`On the 2026 Michelin list: ${MICHELIN[row.michelin] ?? ""}.`);
    if (p && !row.awardChanged) {
      lines.push(`Historical backing between the ${ordinal(p[6])} and ${ordinal(p[8])} percentile, 8 times in 10.`);
      if (!row.withheld) lines.push(`Its ${p[12]} priced dishes have a median of ${money(p[10])} and run from ${money(p[9])} to ${money(p[11])}, in ${month(data.cpi)} dollars.`);
      if (!row.withheld) {
        lines.push(`Priced on the dish mix shared by every place, it comes to ${money(p[13])}. Value uses this price: ${p[14].toFixed(1)} percentile points per S$10.`);
        lines.push(`Value rank ${span(p[17], p[19])} of ${data.places.length.toLocaleString("en-US")} in Singapore, and ${span(p[20], p[21])} in ${esc(data.towns[row.town] ?? "its town")}, 8 times in 10.`);
      } else lines.push("Value rank withheld because a price used in the fit failed the directory audit.");
      lines.push(`Backing rank ${span(p[15], p[16])} in Singapore, and ${span(p[22], p[23])} in its town.`);
    } else if (!p) {
      lines.push("Not ranked on value: the articles give fewer than three prices for different dishes, or it sells snacks or drinks.");
    }
    return `<ul class="food-notes">${lines.map((l) => `<li>${l}</li>`).join("")}</ul>`;
  }

  listing.addEventListener("toggle", (event) => {
    const details = event.target instanceof HTMLDetailsElement ? event.target : null;
    const open = details?.querySelector<HTMLElement>(".food-open");
    if (!details || !open || !details.open || open.dataset.done === "1") return;
    open.dataset.done = "1";
    const row = rows.find((r) => r.id === details.dataset.id);
    if (!row) return;
    open.innerHTML = notes(row);
    void dishesOf(row.town).then((d) => {
      const items = d.p[row.id] ?? [];
      const quotes = d.q?.[row.id] ?? [];
      if (quotes.length) {
        const html = quotes.map(([dish, amount, date, a, mark, from]) => `<li><a href="${esc(d.a[a] ?? "#")}" rel="noopener">${esc(dish)}</a><small>${esc(date)}</small><span class="food-end">${from ? "from " : ""}${money(amount)}${esc(mark)}</span></li>`).join("");
        open.insertAdjacentHTML("beforeend", `<p>Published item prices, as quoted. + and ++ indicate additional charges.</p><ul class="food-menu">${html}</ul>`);
      }
      if (items.length === 0) return;
      const menu = items.map(([dish, sgd, stamp, a]) => `<li><a href="${esc(d.a[a] ?? "#")}" rel="noopener">${esc(dish)}</a><small>${esc(stamp)}</small><span class="food-end">${money(sgd)}</span></li>`).join("");
      open.insertAdjacentHTML("beforeend", `<p>Historical fit prices in ${month(data.cpi)} dollars, with applicable charges added.</p><ul class="food-menu">${menu}</ul>`);
    }).catch(() => undefined);
  }, true);

  let limit = PAGE;
  function draw(reset: boolean): void {
    if (reset) limit = PAGE;
    dependenceField.hidden = sort.value !== "evidence" && sort.value !== "peer";
    const words = clean(search.value).split(" ").filter((w) => w !== "");
    const byValue = sort.value === "value";
    const cap = Number(budget.value || 0);
    const least = Number(floor.value || 0);
    const priceOf = (row: Row): number => usesQuote(row) ? row.example![0] : row.withheld ? 0 : row.typical;
    const found = rows.filter((row) => (town.value === "" || String(row.town) === town.value) && (kind.value === "" || row.kind === kind.value)
      && (cuisine.value === "" || String(row.cuisine) === cuisine.value) && (cap === 0 || (priceOf(row) > 0 && priceOf(row) <= cap)) && (least === 0 || priceOf(row) >= least) && words.every((w) => row.words.includes(w)));
    const valueRank = (row: Row) => row.withheld || row.awardChanged ? undefined : row.ranked;
    found.sort((a, b) => {
      let order: number;
      if (sort.value === "peer") {
        order = (b.comparison?.adjusted ?? -1) - (a.comparison?.adjusted ?? -1)
          || (b.reviewScore ?? -1) - (a.reviewScore ?? -1);
      } else if (sort.value === "evidence") {
        order = (b.reviewScore ?? -1) - (a.reviewScore ?? -1);
      } else if (sort.value === "rating") {
        order = (b.rating?.stars ?? -1) - (a.rating?.stars ?? -1)
          || (b.rating?.reviews ?? -1) - (a.rating?.reviews ?? -1);
      } else if (byValue) {
        const x = valueRank(a), y = valueRank(b);
        order = (y?.[25] ?? 0) - (x?.[25] ?? 0) || (x?.[18] ?? Infinity) - (y?.[18] ?? Infinity);
      } else {
        order = (b.awardChanged ? -1 : b.q50) - (a.awardChanged ? -1 : a.q50);
      }
      return order || a.name.localeCompare(b.name) || a.id.localeCompare(b.id);
    });
    const html = found.slice(0, limit).map((row) => rowHtml(row, byValue, town.value !== "")).join("");
    listing.innerHTML = html;
    applyCss(listing);
    more.hidden = found.length <= limit;
    const n = found.length.toLocaleString("en-US");
    const rated = found.filter((row) => row.rating).length.toLocaleString("en-US");
    const scope = town.value === "" ? "Singapore" : data.towns[Number(town.value)];
    const hint = !ratings ? "Google ratings could not be loaded. Reload to retry."
      : sort.value === "peer" ? "Score estimates the share of same-cuisine branches beaten, allowing for missing reviews and guide coverage. Open a row for its evidence."
      : sort.value === "evidence" ? `${found.filter(r => r.reviewScore !== undefined).length.toLocaleString("en-US")} with a score. Highest lower bound first. Equal scores are listed alphabetically.`
      : sort.value === "backing" ? "Highest backing percentile first."
      : sort.value === "rating" ? `${rated} with a Google rating. Ties show the most reviewed first.`
      : `Rank ranges cover 80% of model draws among eligible places in ${scope}.`;
    shown.textContent = found.length === 0 ? "No place matches." : `Showing ${Math.min(limit, found.length)} of ${n} places. ${hint}`;
  }

  let typing: ReturnType<typeof setTimeout> | undefined;
  search.addEventListener("input", () => {
    clearTimeout(typing);
    typing = setTimeout(() => draw(true), 120);
  });
  dependence.addEventListener("change", () => { scoreReviews(); draw(true); });
  for (const select of [sort, town, kind, cuisine, budget, floor]) select.addEventListener("change", () => draw(true));
  more.addEventListener("click", () => {
    limit += PAGE;
    draw(false);
  });
  draw(true);
}

const sheet = new CSSStyleSheet();
sheet.replaceSync(RULES);
document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
for (const figure of document.querySelectorAll<HTMLElement>("figure[data-kind=sgfood]")) void wire(figure);

export {};
