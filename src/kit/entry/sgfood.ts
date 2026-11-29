// The lists on "Singapore food". The page ships no place data. This script loads data/ranked.json (the places with
// enough prices to rank) and, for the search list, data/rest.json (every other place in the model). The dishes of a
// place load from data/dishes/<town>.json when the reader first opens one of the town's rows.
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

interface Data {
  asof: string;
  cpi: string;
  outlets: string[];
  towns: string[];
  slugs: string[];
  cuisines: string[];
  top: number;
  places: Ranked[];
}

interface Dishes {
  a: string[];
  p: Record<string, [dish: string, sgd: number, month: string, article: number][]>;
}

interface Row {
  id: string; name: string; kind: string; cuisine: number; town: number; unit: string; q50: number; named: number; michelin: string; rows: number; typical: number;
  ranked?: Ranked;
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
.sgf-more { margin: 12px 0 0; }
.sgf [hidden] { display: none !important; }
`;

function esc(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function money(value: number): string {
  return `S$${value.toFixed(2)}`;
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
  const all = figure.dataset.view === "find";
  if (!box || base === "") return;
  let data: Data;
  let rest: Rest[] = [];
  try {
    data = await load<Data>(`${base}ranked.json`);
    if (all) rest = await load<Rest[]>(`${base}rest.json`);
  } catch {
    const wait = box.querySelector(".sgf-wait");
    if (wait) wait.textContent = "The list did not load. The tables in this post and the files in the repository hold the same numbers.";
    return;
  }
  const namedBy = (mask: number): string[] => data.outlets.filter((_, i) => (mask & (1 << i)) !== 0);
  const rows: Row[] = data.places.map((p) => ({ id: p[0], name: p[1], kind: p[2], cuisine: p[3], town: p[4], unit: p[5], q50: p[7], named: p[27], michelin: p[28], rows: p[12], typical: p[10], ranked: p, words: "" }));
  for (const p of rest) rows.push({ id: p[0], name: p[1], kind: p[2], cuisine: p[3], town: p[4], unit: p[5], q50: p[6], named: p[7], michelin: p[8], rows: p[9], typical: p[10], words: "" });
  for (const row of rows) row.words = clean(`${row.name} ${data.cuisines[row.cuisine] ?? ""} ${data.towns[row.town] ?? ""} ${KIND[row.kind] ?? ""} ${row.unit}`);

  // The controls.
  const count = (pick: (row: Row) => number): Map<number, number> => {
    const found = new Map<number, number>();
    for (const row of rows) found.set(pick(row), (found.get(pick(row)) ?? 0) + 1);
    return found;
  };
  const townCount = count((r) => r.town);
  const cuisineCount = count((r) => r.cuisine);
  const sort = choice([["value", "Value for money"], ["backing", "Backing alone"]]);
  const town = choice([["", `All of Singapore (${rows.length.toLocaleString("en-US")})`], ...data.towns.map((t, i): [string, string] => [String(i), `${t} (${townCount.get(i) ?? 0})`]).filter(([i]) => (townCount.get(Number(i)) ?? 0) > 0)]);
  const kind = choice([["", "All kinds"], ["h", "Hawker and coffee shop"], ["r", "Restaurant"], ["c", "Cafe"], ["f", "Fast food"]]);
  const cuisine = choice([["", "All cuisines"], ...data.cuisines.map((c, i): [string, string] => [String(i), `${c === "" ? "Not known" : c} (${cuisineCount.get(i) ?? 0})`]).filter(([i]) => (cuisineCount.get(Number(i)) ?? 0) > 0)]);
  const budget = choice([["", "Any price"], ["5", "Typical dish up to S$5"], ["10", "Up to S$10"], ["20", "Up to S$20"]]);
  // Stalls that sell by the piece have a typical price near S$1. This leaves them out.
  const floor = choice([["", "Any typical dish"], ["3", "Typical dish S$3 or more"], ["5", "S$5 or more"], ["10", "S$10 or more"]]);
  const search = document.createElement("input");
  search.type = "search";
  search.className = "food-search";
  search.placeholder = "Name, cuisine or town";
  search.autocomplete = "off";
  const tools = document.createElement("div");
  tools.className = "sgf-tools";
  if (all) tools.append(field("Town", town), field("Kind", kind), field("Cuisine", cuisine), field("Budget", budget));
  else tools.append(field("Rank by", sort), field("Town", town), field("Kind", kind), field("Cuisine", cuisine), field("Price", floor));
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
  searchLabel.textContent = all ? `Find a place among ${rows.length.toLocaleString("en-US")}` : "Find a place in the ranking";
  const sid = `sgf-${Math.random().toString(36).slice(2, 9)}`;
  searchLabel.htmlFor = sid;
  search.id = sid;
  box.replaceChildren(searchLabel, search, tools, shown, listing, more);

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
    const where = `${esc(data.cuisines[row.cuisine] || "Cuisine not known")} · ${KIND[row.kind] ?? ""} · ${esc(data.towns[row.town] ?? "")}`;
    const backing = `Backing ${ordinal(row.q50)} percentile · ${names.length === 0 ? "in no guide" : `in guides of ${names.length} of ${data.outlets.length} outlets`}`;
    let score = "–";
    let label = "Not ranked: fewer than three dish prices";
    let track = "";
    if (p) {
      const [lo, hi] = byValue ? (inTown ? [p[20], p[21]] : [p[17], p[19]]) : inTown ? [p[22], p[23]] : [p[15], p[16]];
      score = span(lo, hi);
      label = `Rank ${span(lo, hi)}`;
      track = `<span class="food-track" aria-hidden="true"><span class="food-range" data-k="${row.kind}" data-css="left:${p[6].toFixed(1)}%;width:${Math.max(1, p[8] - p[6]).toFixed(1)}%"></span><i class="food-tick" data-css="left:${p[7].toFixed(1)}%"></i></span>`;
    }
    const price = row.typical > 0 ? `<span class="food-price">${money(row.typical)}</span><span class="food-sub">${row.rows >= 3 ? "typical dish" : "one price found"}</span>` : `<span class="food-sub">No price</span>`;
    return `<li><details class="food-item" data-id="${row.id}" data-town="${row.town}"><summary class="food-row food-best press"><span class="food-score${p ? "" : " food-other"}" role="img" aria-label="${label}">${score}</span><span class="food-body"><span class="food-name">${esc(row.name)}</span>${tag}<span class="food-sub">${where}</span><span class="food-sub">${backing}</span></span><span class="food-end">${price}</span>${track}</summary><div class="food-open"></div></details></li>`;
  }

  function notes(row: Row): string {
    const p = row.ranked;
    const names = namedBy(row.named);
    const lines = [names.length > 0 ? `Named in guides by ${esc(list(names))}.` : "No guide in the study names it. It is here because an article gives its address."];
    if (row.michelin !== "") lines.push(`On the 2026 Michelin list: ${MICHELIN[row.michelin] ?? ""}.`);
    if (p) {
      lines.push(`Backing between the ${ordinal(p[6])} and ${ordinal(p[8])} percentile, 8 times in 10.`);
      lines.push(`Its ${p[12]} priced dishes have a median of ${money(p[10])} and run from ${money(p[9])} to ${money(p[11])}, in ${month(data.cpi)} dollars.`);
      lines.push(`Priced on the dish mix shared by every place, it comes to ${money(p[13])}. Value uses this price: ${p[14].toFixed(1)} percentile points per S$10.`);
      lines.push(`Value rank ${span(p[17], p[19])} of ${data.places.length.toLocaleString("en-US")} in Singapore, and ${span(p[20], p[21])} in ${esc(data.towns[row.town] ?? "its town")}, 8 times in 10.`);
      lines.push(`Backing rank ${span(p[15], p[16])} in Singapore, and ${span(p[22], p[23])} in its town.`);
    } else {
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
      if (items.length === 0) return;
      const menu = items.map(([dish, sgd, stamp, a]) => `<li><a href="${esc(d.a[a] ?? "#")}" rel="noopener">${esc(dish)}</a><small>${esc(stamp)}</small><span class="food-end">${money(sgd)}</span></li>`).join("");
      open.insertAdjacentHTML("beforeend", `<ul class="food-menu">${menu}</ul>`);
    }).catch(() => undefined);
  }, true);

  let limit = PAGE;
  function draw(reset: boolean): void {
    if (reset) limit = PAGE;
    const words = clean(search.value).split(" ").filter((w) => w !== "");
    const byValue = !all && sort.value === "value";
    const cap = Number(budget.value || 0);
    const least = Number(floor.value || 0);
    const found = rows.filter((row) => (town.value === "" || String(row.town) === town.value) && (kind.value === "" || row.kind === kind.value)
      && (cuisine.value === "" || String(row.cuisine) === cuisine.value) && (cap === 0 || (row.typical > 0 && row.typical <= cap)) && (least === 0 || row.typical >= least) && words.every((w) => row.words.includes(w)));
    const lead = (row: Row): number => (row.ranked ? (byValue ? row.ranked[25] : row.ranked[26]) : 0);
    if (all) found.sort((x, y) => y.q50 - x.q50 || x.name.localeCompare(y.name));
    else if (byValue) found.sort((x, y) => lead(y) - lead(x) || (x.ranked?.[18] ?? 0) - (y.ranked?.[18] ?? 0) || x.name.localeCompare(y.name));
    else found.sort((x, y) => lead(y) - lead(x) || y.q50 - x.q50 || (x.ranked?.[15] ?? 0) - (y.ranked?.[15] ?? 0) || x.name.localeCompare(y.name));
    const plain = town.value === "" && kind.value === "" && cuisine.value === "" && floor.value === "" && words.length === 0 && !all;
    let html = "";
    let last = "";
    for (const row of found.slice(0, limit)) {
      if (plain) {
        const group = lead(row) === 1 ? "Tied for first: each beats the leader in at least 1 draw in 5" : "The rest, by most likely rank";
        if (group !== last) html += `<li class="food-group">${group}</li>`;
        last = group;
      }
      html += rowHtml(row, byValue, town.value !== "");
    }
    listing.innerHTML = html;
    applyCss(listing);
    more.hidden = found.length <= limit;
    const n = found.length.toLocaleString("en-US");
    const scope = town.value === "" ? `all ${data.places.length.toLocaleString("en-US")} ranked places in Singapore` : `the ranked places in ${data.towns[Number(town.value)] ?? "the town"}`;
    shown.textContent = found.length === 0 ? "No place matches." : all
      ? `${n} places, most backed first. Showing ${Math.min(limit, found.length)}.`
      : `${n} places. The number on the left is the rank among ${scope}, 8 times in 10. Showing ${Math.min(limit, found.length)}.`;
  }

  let typing: ReturnType<typeof setTimeout> | undefined;
  search.addEventListener("input", () => {
    clearTimeout(typing);
    typing = setTimeout(() => draw(true), 120);
  });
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
