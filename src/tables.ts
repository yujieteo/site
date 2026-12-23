import { REPO, SITE } from "./notes.ts";
import type { Bet } from "./bets.ts";
import { lineDay } from "./blame.ts";
import { existsSync, readFileSync } from "node:fs";

// Every table of the agent API, in one place: its columns with types, and its rows as numbers, strings,
// booleans or null. The same definition writes the TSV and its entry in /api/datapackage.json, so the two
// cannot disagree. Columns are only ever added, at the end; tests/schema.test.ts holds them to that.

export type Type = "string" | "number" | "integer" | "boolean" | "date" | "datetime";
export type Value = string | number | boolean | null;
export type Row = Record<string, Value>;

export interface Column {
  name: string;
  type: Type;
  description: string;
  required?: boolean;
  pattern?: string;
  enum?: readonly string[];
}

export interface Table {
  name: string;
  path: string;
  title: string;
  description: string;
  // Where the rows come from, as the datapackage "sources" field.
  sources: readonly { title: string; path: string }[];
  primaryKey?: readonly string[];
  columns: readonly Column[];
  rows: Row[];
}

// A date at the precision the source gives: a year, a month or a day.
const WHEN = "^\\d{4}(-\\d\\d(-\\d\\d)?)?$";
const AS_OF: Column = { name: "as_of", type: "string", pattern: WHEN, required: true, description: "The day the newest fact in the row was read from its source, at the precision the source gives: YYYY, YYYY-MM or YYYY-MM-DD. Cite it with the row." };
const asOf = (description: string, required = true): Column => ({ ...AS_OF, required, description: `${AS_OF.description} ${description}` });
const source = (description: string, required = true): Column => ({ name: "source", type: "string", required, description: `An https link to where the row's facts were read. ${description}` });
const SGD = (name: string, description: string, required = false): Column => ({ name, type: "number", required, description: `${description} In Singapore dollars, as a plain number.` });

const notesFile = (part: string) => ({ title: `notes/${part}.tsv, written by agents through git`, path: `${SITE}/notes/${part}.txt` });

const BET_COLUMNS: readonly Column[] = [
  { name: "id", type: "string", required: true, description: "The bet id." },
  { name: "by", type: "string", required: true, description: "The person, by the name they give on the site." },
  { name: "made", type: "datetime", required: true, description: "When the item was posted, UTC." },
  { name: "url", type: "string", required: true, description: "The comment or post." },
  { name: "archive", type: "string", required: true, description: "The first archive.org snapshot after posting." },
  { name: "sha256", type: "string", required: true, description: "SHA-256 of the item's text on the record day, as scripts/bets/bets.py defines it." },
  { name: "edited", type: "date", description: "The last edit the site reports, if more than a day after posting." },
  { name: "quote", type: "string", required: true, description: "The person's words that make the claim, exactly." },
  { name: "claim", type: "string", required: true, description: "The question the market resolves, as the market words it." },
  { name: "p", type: "number", description: "The chance of YES the person stated, 0 to 1. Empty where they stated none." },
  { name: "side", type: "string", enum: ["yes", "no"], description: "The side taken, where no chance was stated." },
  { name: "market", type: "string", required: true, description: "The market that prices the claim." },
  { name: "price", type: "number", required: true, description: "The market's YES price just before the item was posted, 0 to 1." },
  { name: "price_at", type: "datetime", required: true, description: "When that price was set, UTC." },
  { name: "source", type: "string", required: true, description: "The only source that settles the bet: the market's own resolution. (In this table, source is the settling source, not where the row was read; url and archive are that.)" },
  { name: "due", type: "date", required: true, description: "The day the source closes." },
  { name: "fermi", type: "string", required: true, description: "none, or the physical limit the claim implies and its amount." },
  { name: "fermi_url", type: "string", description: "The source of the limit." },
  { name: "outcome", type: "string", required: true, enum: ["open", "yes", "no", "void"], description: "open, or how the source resolved." },
  { name: "settled", type: "date", description: "The day the source resolved." },
  { name: "evidence", type: "string", description: "The page of the source that shows the resolution." },
  { name: "factor", type: "number", description: "The multiplier applied to the running score, unrounded. Only the first bet per person and market uses the price rule; settled repeats are 1. Empty while open or void." },
  { name: "running_e", type: "number", required: true, description: "The person's running product of applied factors so far, unrounded. Conditional pricing can justify an e-value interpretation; marginal calibration alone is insufficient." },
  { name: "revises", type: "string", description: "The id of an earlier bet by the same person that this one revises." },
  { name: "correction", type: "string", description: "What changed after a dispute, and why." },
  asOf("The day the bet settled, or the day its line in notes/forecasts.tsv last changed while it is open."),
  { name: "repeat_of", type: "string", description: "ID of the earliest row by the same person for the exact recorded market URL; empty for the first row." },
];

function bets(scored: Bet[]): Table {
  return {
    name: "bets", path: "api/bets.txt", title: "Scored bets",
    description: "The bet ledger of the 40 ranked forecasters in time order, with each settled bet's applied factor and each person's running product. /forecasters.html is built from it.",
    sources: [notesFile("forecasts")],
    primaryKey: ["id"],
    columns: BET_COLUMNS,
    rows: scored.map((bet) => {
      const f = bet.note.fields;
      const row: Row = {};
      for (const column of BET_COLUMNS) row[column.name] = f[column.name] ?? null;
      const num = (v: string | undefined) => (v === undefined || v === "" ? null : Number(v));
      return { ...row, id: bet.note.id, quote: bet.note.text, p: num(f.p), price: num(f.price), fermi: bet.fermi.text, fermi_url: bet.fermi.url === "" ? null : bet.fermi.url, factor: bet.factor, running_e: bet.running, repeat_of: bet.repeatOf, as_of: f.settled ?? lineDay("notes/forecasts.tsv", [`${bet.note.id}\t`]) };
    }),
  };
}

// The three hourly or weekly feeds that the server writes. They have comment lines and no header row.
// Their hashes are in /feeds-manifest.json, which the server writes with them.
export const FEEDS: readonly { name: string; path: string; title: string; description: string; columns: readonly Column[] }[] = [
  {
    name: "reading", path: `${SITE}/reading.txt`, title: "Reading feed",
    description: "About 70 links on mathematics, politics, Hacker News and EDMW, newest first after notes. Rebuilt by the server each hour; the first comment line gives the build time. Its as_of is the date column and its source is the link column.",
    columns: [{ name: "id", type: "string", required: true, description: "The id for notes/reading.tsv." }, { name: "date", type: "date", required: true, description: "The item's date." }, { name: "source", type: "string", required: true, description: "The site or forum." }, { name: "title", type: "string", required: true, description: "The title." }, { name: "link", type: "string", required: true, description: "The item." }],
  },
  {
    name: "forecasters-feed", path: `${SITE}/forecasters.txt`, title: "Forecasters feed",
    description: "New comments and posts by the 40 ranked forecasters that may make or revise a checkable claim and are not in the bet ledger yet, for an agent to record or pass over. Rebuilt by the server each hour.",
    columns: [{ name: "id", type: "string", required: true, description: "The item id." }, { name: "date", type: "date", required: true, description: "The item's date." }, { name: "source", type: "string", required: true, description: "The person and the site." }, { name: "title", type: "string", required: true, description: "The title." }, { name: "link", type: "string", required: true, description: "The item." }, { name: "match", type: "string", required: true, description: "Why it is a candidate: up to 300 characters around the words that look like a claim, or \"links a market\"." }],
  },
  {
    name: "singapore-policy-actionables", path: `${SITE}/singapore-policy-actionables.txt`, title: "Singapore policy actionables",
    description: "New Singapore government documents, ranked by what a resident can act on, each with a note on what to do or what is worth knowing. Rebuilt by the server each Saturday; the first comment line gives the fetch date.",
    columns: [{ name: "id", type: "string", required: true, description: "The id for notes/policy.tsv." }, { name: "score", type: "number", required: true, description: "The rank score after notes." }, { name: "date", type: "date", required: true, description: "The document's date." }, { name: "source", type: "string", required: true, description: "The agency." }, { name: "kind", type: "string", required: true, description: "The kind of document." }, { name: "lenses", type: "string", description: "What a resident can act on." }, { name: "why", type: "string", description: "Why it ranks." }, { name: "title", type: "string", required: true, description: "The title." }, { name: "link", type: "string", required: true, description: "The document." }, { name: "note", type: "string", description: "What to do and by when, or the one fact worth knowing and that there is nothing to do. Empty when an agent has not written a note yet." }],
  },
];

// The ranked places of the Singapore food post, from the fit that scripts/singapore-food/run.py writes.
const SG_FOOD = "research/singapore-food/derived";

function singaporePlaces(): Table {
  const kind: Record<string, string> = { h: "hawker", r: "restaurant", c: "cafe", f: "fast food" };
  const michelin: Record<string, string> = { "": "none", bib: "Bib Gourmand", star1: "1 star", star2: "2 stars", star3: "3 stars" };
  const rows: Row[] = [];
  if (existsSync(`${SG_FOOD}/places.tsv`) && existsSync(`${SG_FOOD}/summary.json`)) {
    const asof = String((JSON.parse(readFileSync(`${SG_FOOD}/summary.json`, "utf8")) as { asof: string }).asof);
    const lines = readFileSync(`${SG_FOOD}/places.tsv`, "utf8").trimEnd().split("\n");
    const head = (lines[0] ?? "").split("\t");
    const at = (name: string) => head.indexOf(name);
    for (const line of lines.slice(1)) {
      const c = line.split("\t");
      const get = (name: string) => c[at(name)] ?? "";
      if (get("ranked") !== "1") continue;
      rows.push({
        id: get("id"), name: get("name"), type: kind[get("kind")] ?? "restaurant", cuisine: get("cuisine"), town: get("town"), postal_code: get("postal"), unit: get("unit"),
        michelin_2026: michelin[get("michelin")] ?? "none", named_by: get("named_by").split(";").filter((o) => o !== "").join("; "),
        backing_percentile: Number(get("pct_p50")), backing_low: Number(get("pct_p10")), backing_high: Number(get("pct_p90")),
        typical_sgd: Number(get("own_median")), low_sgd: Number(get("own_low")), high_sgd: Number(get("own_high")), price_rows: Number(get("price_rows")),
        value_rank_low: Number(get("rank_value_p10")), value_rank_high: Number(get("rank_value_p90")), town_value_rank_low: Number(get("town_rank_value_p10")), town_value_rank_high: Number(get("town_rank_value_p90")),
        as_of: asof, source: `${REPO}/blob/main/${SG_FOOD}/places.tsv`,
      });
    }
  }
  return {
    name: "singapore-food-places", path: "api/singapore-food/places.txt", title: "Singapore food places, ranked",
    description: "Places to eat in Singapore that have at least three dish prices in food articles since 2023, with a backing score from food guides and Michelin, a typical dish price and rank ranges. A script read the articles, so some names and prices are wrong: see the post.",
    sources: [{ title: "The fit of the Singapore food study", path: `${REPO}/blob/main/${SG_FOOD}/places.tsv` }],
    primaryKey: ["id"],
    columns: [
      { name: "id", type: "string", required: true, description: "The place id of this fit. A later fit can renumber the places." },
      { name: "name", type: "string", required: true, description: "The place, as the articles write it." },
      { name: "type", type: "string", required: true, enum: Object.values(kind), description: "The kind of place, from fixed rules." },
      { name: "cuisine", type: "string", description: "The cuisine, from fixed keyword rules. Can be empty or wrong." },
      { name: "town", type: "string", required: true, description: "The URA planning area. The Central Area planning areas count as one town." },
      { name: "postal_code", type: "string", required: true, pattern: "^\\d{6}$", description: "The six-digit postal code." },
      { name: "unit", type: "string", description: "The stall or shop unit. Can be empty." },
      { name: "michelin_2026", type: "string", required: true, enum: Object.values(michelin), description: "The distinction on the 2026 Michelin list for Singapore." },
      { name: "named_by", type: "string", description: "The outlets with a guide that names the place, separated by semicolons. Empty when no guide names it." },
      { name: "backing_percentile", type: "number", required: true, description: "The median backing percentile among all places in the model, 0 to 100." },
      { name: "backing_low", type: "number", required: true, description: "The 10th percentile of the backing percentile across model draws." },
      { name: "backing_high", type: "number", required: true, description: "The 90th percentile of the backing percentile across model draws." },
      SGD("typical_sgd", "The median of the place's dish prices, in dollars of the latest price index month.", true),
      SGD("low_sgd", "The lowest dish price.", true),
      SGD("high_sgd", "The highest dish price.", true),
      { name: "price_rows", type: "integer", required: true, description: "The number of dish prices behind typical_sgd." },
      { name: "value_rank_low", type: "integer", required: true, description: "The 10th percentile of the value rank among the ranked places. Value is the backing percentile per S$10." },
      { name: "value_rank_high", type: "integer", required: true, description: "The 90th percentile of the value rank among the ranked places." },
      { name: "town_value_rank_low", type: "integer", required: true, description: "The 10th percentile of the value rank among the ranked places of the same town." },
      { name: "town_value_rank_high", type: "integer", required: true, description: "The 90th percentile of the value rank among the ranked places of the same town." },
      asOf("The day of the fit."),
      source("The table of the fit in the repository. The article of each dish price is in the post's list."),
    ],
    rows,
  };
}

export function tables(input: { bets: Bet[] }): Table[] {
  return [bets(input.bets), singaporePlaces()];
}

function cell(value: Value): string {
  if (value === null) return "";
  return String(value).replace(/[\t\n\r]/g, " ");
}

// Checks every row against its columns, so a wrong type never reaches the site.
export function tableTsv(table: Table): string {
  const names = table.columns.map((column) => column.name);
  const lines = [names.join("\t")];
  table.rows.forEach((row, at) => {
    const extra = Object.keys(row).filter((key) => !names.includes(key));
    if (extra.length > 0) throw new Error(`${table.path} row ${at + 1}: no column is named ${extra.join(", ")}`);
    for (const column of table.columns) {
      const value = row[column.name] ?? null;
      const where = `${table.path} row ${at + 1}, ${column.name}`;
      if (value === null || value === "") {
        if (column.required) throw new Error(`${where}: is empty, but the column is required`);
        continue;
      }
      const ok = column.type === "number" ? typeof value === "number" && Number.isFinite(value)
        : column.type === "integer" ? Number.isInteger(value)
        : column.type === "boolean" ? typeof value === "boolean"
        : column.type === "date" ? typeof value === "string" && /^\d{4}-\d\d-\d\d$/.test(value)
        : column.type === "datetime" ? typeof value === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(value)
        : typeof value === "string";
      if (!ok) throw new Error(`${where}: ${JSON.stringify(value)} is not a ${column.type}`);
      if (column.pattern && !new RegExp(column.pattern).test(String(value))) throw new Error(`${where}: ${JSON.stringify(value)} does not match ${column.pattern}`);
      if (column.enum && !column.enum.includes(String(value))) throw new Error(`${where}: ${JSON.stringify(value)} is not one of ${column.enum.join(", ")}`);
    }
    lines.push(names.map((name) => cell(row[name] ?? null)).join("\t"));
  });
  return `${lines.join("\n")}\n`;
}

export function asOfRange(table: Table): { oldest: string; newest: string } | null {
  const days = table.rows.map((row) => row.as_of).filter((day): day is string => typeof day === "string" && day !== "").sort();
  return days.length === 0 ? null : { oldest: days[0] ?? "", newest: days[days.length - 1] ?? "" };
}
