import { postOrder } from "../kit/tree.ts";
import * as Model from "./model.ts";
import * as VisualKit from "../kit/kit.ts";
import { type PackState, packStep, type StorageState, storageStep } from "../kit/machines.ts";
import type { Example, Tool } from "../kit/kit.ts";
import * as Report from "./report.ts";
import type { Dataset } from "./types.ts";
import { assertShape, type PackBlob } from "../kit/parse.ts";
import { decodePack, typesetInlineMath } from "../math.ts";

type Derived = ReturnType<typeof Model.derive>;
type AppState = Model.AppState;
type Kid = Node | string | number | boolean | null | undefined | Kid[];
type Props = Record<string, unknown>;
type Patch = Record<string, unknown>;
type Surface = Derived["selected"];
type Agg = { v: number | null, lo: number, hi: number, missing: string[] };
type Series = Required<Pick<Model.FieldsView, "label" | "years" | "keys" | "counts" | "total" | "shares">>;
type Steps = Required<Pick<Model.FieldsView, "steps">>;
type Tree = NonNullable<Derived["tree"]>;
type TreeNodeT = Tree["root"];
type ConceptsD = NonNullable<Derived["concepts"]>;
type PopD = NonNullable<Derived["popularity"]>;
type Compare = Derived["compare"];
type Rec = Derived["learn"]["recs"][number];
type Ref = { id: string, name: string };
type Point = { x: number, y: number };
type RowModel = { order: number[], weights: number[], ok: boolean, sel: string };
type TableModel = RowModel & { cols: string[] };
type FormalRow = [string, number, number | null, number | null, number | null, number | null, number | null, number | null, number, number];
type FormalState = { rows: FormalRow[], modules: string[], order: number[] };
type ColMeta = { label: string, sort: string | null };

const SVG = "http://www.w3.org/2000/svg";
const PROFILE_KEY = "theorem-explorer:profile";
const VIEW_KEY = "theorem-explorer:view";
const ROW = 46;
const TAG_SETS = [
  ["Across the groups", "math,physics,cs,stat,q-bio,q-fin,eess,econ"],
  ["Pure mathematics", "math.AG,math.NT,math.AT,math.CT,math.GT,math.RT"],
  ["Analysis and probability", "math.AP,math.FA,math.PR,math.DS,math.CA,math.OC"],
  ["Physics", "hep-th,math-ph,quant-ph,gr-qc,cond-mat,astro-ph"],
  ["Computing and data", "cs.LG,cs.IT,cs.DS,cs.LO,stat.ML,stat.ME"],
  ["Applied", "q-fin,q-bio,eess,econ,physics.soc-ph,cs.SI"],
];

let D!: Dataset;
let IX!: ReturnType<typeof Model.index>;
let DET!: NonNullable<ReturnType<typeof Model.detail>>;
let CX!: NonNullable<ReturnType<typeof Model.cindex>>;
let TAX!: Dataset["taxonomy"];
let app!: VisualKit.App<typeof Model.FIELDS, Derived>;
let COLS!: Record<string, ColMeta>;
let storage: StorageState = "unknown";
let known: Record<string, number> = {};
let unresolvedIds: string[] = [];
let savedView = "";
let tableModel: TableModel = { order: [], cols: [], weights: [], ok: true, sel: "" };
let conceptModel: RowModel = { order: [], weights: [], ok: true, sel: "" };
let formal: FormalState | null = null;
let tableFrame = 0;
let formalFrame = 0;
let conceptFrame = 0;
let aboutDrawn = "";
let namesFilled = false;

function assert(cond: unknown, message: string): asserts cond {
  if (!cond) throw new Error(message);
}

function $<T extends HTMLElement = HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  assert(el !== null, `the page has an element #${id}`);
  assert(id.length > 0, "an element id is not empty");
  return el as T;
}

function flatKids(kids: Kid[]): (Node | string | number | true)[] {
  assert(Array.isArray(kids), "children come as a list");
  const pending: Kid[] = [...kids].reverse(), out: (Node | string | number | true)[] = [];
  while (pending.length > 0) {
    const c = pending.pop();
    if (Array.isArray(c)) pending.push(...[...c].reverse());
    else if (c !== null && c !== undefined && c !== false) out.push(c);
  }
  assert(pending.length === 0, "every child was visited");
  return out;
}

function setProp(e: HTMLElement, k: string, v: unknown): void {
  assert(k.length > 0, "a property has a name");
  assert(v !== null && v !== undefined && v !== false, "only set properties are applied");
  if (k === "class") e.className = String(v);
  else if (k === "text") e.textContent = String(v);
  else if (k.startsWith("on")) e.addEventListener(k.slice(2), v as EventListener);
  else e.setAttribute(k, v === true ? "" : String(v));
}

function h<T extends HTMLElement = HTMLElement>(tag: string, props?: Props | null, ...kids: Kid[]): T {
  assert(tag.length > 0, "an element has a tag");
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === null || v === undefined || v === false) continue;
    setProp(e, k, v);
  }
  for (const c of flatKids(kids)) e.append(c instanceof Node ? c : String(c));
  assert(e.tagName.length > 0, "the element was created");
  return e as T;
}

function texTransform(t: string): string {
  assert(typeof t !== "symbol", "texTransform takes a plain t");
  assert(typeof t === "string", "prose is a string");
  return t.replace(/\$\$([^$]+)\$\$/g, "\\[$1\\]").replace(/\$([^$\n]+)\$/g, "\\($1\\)");
}

function prose(text: string): HTMLElement {
  assert(typeof text !== "symbol", "prose takes a plain text");
  const t = String(text ?? "");
  assert(typeof t === "string", "prose is a string");
  if (!t.includes("$")) return h("blockquote", { text: t });
  return h("blockquote", { "data-prose-tex": "", text: texTransform(t) });
}

function typesetProse(): void {
  const els = [...document.querySelectorAll("[data-prose-tex='']")];
  assert(Array.isArray(els), "the prose elements are a list");
  if (!els.length) return;
  for (const el of els) el.setAttribute("data-prose-tex", "done");
  assert(document.querySelector("[data-prose-tex='']") === null, "no prose element stays unmarked");
  typesetInlineMath(els);
}

function ignore(): void {
  assert(typeof document === "object", "ignore runs in a page");
  assert(typeof document === "object", "ignored failures happen in a page");
}

function put(el: Element, ...kids: Kid[]): void {
  assert(el instanceof Element, "put fills an element");
  assert(kids.length < 1e6, "a fill has a bounded number of children");
  const flat: (Node | string)[] = [];
  for (const c of flatKids(kids)) flat.push(c instanceof Node ? c : String(c));
  el.replaceChildren(...flat);
}

function svg<T extends SVGElement = SVGElement>(tag: string, attrs: Record<string, string | number>, text?: string): T {
  assert(tag.length > 0, "an svg element has a tag");
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  if (text !== undefined) el.textContent = text;
  assert(el.namespaceURI === SVG, "the element is in the svg namespace");
  return el as T;
}

function headRow(head: string[]): HTMLElement {
  assert(head.length > 0, "a table has columns");
  assert(typeof head[0] === "string", "a column head is text");
  const cells: HTMLElement[] = [];
  for (const x of head) cells.push(h("th", { scope: "col", text: x }));
  return h("tr", null, cells);
}

function bodyRows(rows: Kid[][]): HTMLElement[] {
  assert(Array.isArray(rows), "rows are a list");
  const out: HTMLElement[] = [];
  for (const r of rows) {
    const cells: HTMLElement[] = [];
    for (const [j, c] of r.entries()) cells.push(j === 0 ? h("th", { scope: "row" }, c) : h("td", null, c));
    out.push(h("tr", null, cells));
  }
  assert(out.length === rows.length, "every row was built");
  return out;
}

function table(head: string[], rows: Kid[][], caption?: string): HTMLElement {
  assert(head.length > 0, "a table has columns");
  assert(caption === undefined || typeof caption === "string", "a caption is text");
  return h("div", { class: "table-scroll" }, h("table", { class: "data" },
    caption ? h("caption", { text: caption }) : null,
    h("thead", null, headRow(head)),
    h("tbody", null, bodyRows(rows))));
}

function dl(pairs: [string, Kid][]): HTMLElement {
  assert(Array.isArray(pairs), "facts are a list");
  const entries: Kid[] = [];
  for (const [k, v] of pairs) {
    assert(k.length > 0, "a fact has a name");
    if (v !== null && v !== undefined) entries.push([h("dt", { text: k }), h("dd", null, v)]);
  }
  return h("dl", { class: "readout facts" }, entries);
}

function fmt(v: number | null): string {
  assert(typeof v !== "symbol", "fmt takes a plain v");
  assert(v === null || Number.isFinite(v), "a score is null or finite");
  return Model.scoreLabel(v);
}

function num(x: number | null | undefined, d: number = 1): string {
  assert(typeof x !== "symbol", "num takes a plain x");
  assert(d >= 0 && d <= 20, "digits are in range");
  return x === null || x === undefined ? "unknown" : Number(x).toFixed(d).replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
}

async function decode(p: PackBlob): Promise<unknown> {
  return decodePack(p);
}

function catName(k: number): string {
  assert(typeof k !== "symbol", "catName takes a plain k");
  assert(k >= 0 && k < TAX.categories.length, "a category index is in range");
  return `${TAX.categories[k]![0]} (${TAX.categories[k]![1]})`;
}

function rowOf(id: string): number {
  assert(typeof id !== "symbol", "rowOf takes a plain id");
  assert(typeof id === "string", "a result id is text");
  return IX.byId.get(id) ?? -1;
}

function storeProfile(): void {
  assert(typeof document === "object", "storeProfile runs in a page");
  assert(app !== undefined, "the app exists before the profile is stored");
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(Model.profileOf(app.state, D)));
    localStorage.setItem(VIEW_KEY, app.json());
    storage = storageStep(storage, "write-ok");
  } catch {
    storage = storageStep(storage, "write-failed");
  }
}

function setKnown(id: string, depth: number | null): void {
  assert(id.length > 0, "a known result has an id");
  assert(depth === null || depth >= 0, "a depth is null or an index");
  if (depth === null) delete known[id];
  else known[id] = Math.max(known[id] ?? -1, depth);
  D.profile = { known };
  storeProfile();
  app.set({}, "replace");
}

function later<A extends unknown[]>(run: (...args: A) => unknown, ...args: A): () => void {
  assert(typeof run === "function", "a deferred action is a function");
  assert(Array.isArray(args), "deferred arguments are a list");
  return () => { run(...args); };
}

function applyPatch(patch: Patch): void {
  assert(typeof patch === "object" && patch !== null, "a patch is an object");
  assert(app !== undefined, "the app exists when a patch applies");
  app.set({ ...patch });
}

function setOn(patch: Patch): () => void {
  assert(typeof patch !== "symbol", "setOn takes a plain patch");
  assert(typeof patch === "object" && patch !== null, "a patch is an object");
  return later(applyPatch, patch);
}

function openBtn(id: string, label?: string, extra: Props = {}): HTMLElement {
  assert(id.length > 0, "an open button has a target");
  assert(typeof extra === "object", "extra state is an object");
  return h("button", { type: "button", class: "link", onclick: setOn({ sel: id, ...extra }) }, label ?? IX.rows[rowOf(id)]?.n ?? id);
}

function refBtn(m: Ref): HTMLElement {
  assert(typeof m !== "symbol", "refBtn takes a plain m");
  assert(typeof m.id === "string", "a reference has an id");
  return openBtn(m.id, m.name);
}

function conceptBtn(id: string, label?: string): HTMLElement {
  assert(typeof id !== "symbol", "conceptBtn takes a plain id");
  assert(id.length > 0, "a concept button has a target");
  return h("button", { type: "button", class: "link", onclick: setOn({ view: "concepts", csel: id }) }, label ?? CX.rows[CX.byId.get(id)!]?.n ?? id);
}

function treeBtn(id: string, name: string): HTMLElement {
  assert(typeof id !== "symbol", "treeBtn takes a plain id");
  assert(id.length > 0, "a tree button has a target");
  return h("button", { type: "button", class: "link", onclick: setOn({ view: "tree", troot: id }) }, name);
}

function popBtn(id: string, name: string): HTMLElement {
  assert(typeof id !== "symbol", "popBtn takes a plain id");
  assert(id.length > 0, "a popularity button has a target");
  return h("button", { type: "button", class: "link", onclick: setOn({ psel: id }) }, name);
}

function actionBtn(label: string, onclick: () => void): HTMLElement {
  assert(typeof label !== "symbol", "actionBtn takes a plain label");
  assert(label.length > 0, "a button has a label");
  return h("button", { type: "button", class: "button", onclick, text: label });
}

function linkBtn(label: string, onclick: () => void): HTMLElement {
  assert(typeof label !== "symbol", "linkBtn takes a plain label");
  assert(label.length > 0, "a link button has a label");
  return h("button", { type: "button", class: "link", onclick, text: label });
}

function commaList<T>(items: T[], f: (x: T) => Kid): Kid[] {
  assert(Array.isArray(items), "a comma list takes a list");
  assert(typeof f === "function", "a comma list takes a builder");
  const out: Kid[] = [];
  for (const [k, x] of items.entries()) out.push([k ? ", " : "", f(x)]);
  return out;
}

function tell(line: string): void {
  assert(typeof line !== "symbol", "tell takes a plain line");
  assert(typeof line === "string", "a status line is text");
  $("export-status").textContent = line;
}

function save(name: string, body: string, type: string): void {
  assert(name.length > 0, "a saved file has a name");
  assert(type.length > 0, "a saved file has a type");
  try {
    const url = URL.createObjectURL(new Blob([body], { type }));
    const a = h("a", { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    tell(`Saved ${name}.`);
  } catch (e) {
    tell(`Could not save ${name} here: ${String(e)}`);
  }
}

async function copy(text: string, line: string): Promise<void> {
  assert(typeof text === "string", "copied text is a string");
  assert(line.length > 0, "a copy has a status line");
  try {
    await navigator.clipboard.writeText(text);
    tell(line);
  } catch {
    tell("Could not copy here: use the Save button instead.");
  }
}

function togglePin(id: string): void {
  assert(id.length > 0, "a pin has an id");
  const pins = Model.splitList(app.state.pins);
  const next: string[] = [];
  if (pins.includes(id)) { for (const p of pins) if (p !== id) next.push(p); } else next.push(...pins, id);
  const text = next.join(",");
  assert(next.length >= pins.length - 1, "one toggle changes one pin");
  if (text.length > 200) { tell("The pinned list is full (200 characters). Remove a pin first."); return; }
  app.set({ pins: text });
}

function toggleKnown(id: string, depth: number): void {
  assert(id.length > 0, "a toggle has an id");
  assert(depth >= 0, "a toggle has a depth index");
  setKnown(id, id in known ? null : depth);
}

function toggleKnownBtn(id: string, state: AppState): HTMLElement {
  assert(typeof id !== "symbol", "toggleKnownBtn takes a plain id");
  assert(typeof state.depth === "string", "the state has a depth");
  return actionBtn(id in known ? "Unmark known" : `Mark known (${state.depth})`, later(toggleKnown, id, Model.DEPTHS.indexOf(state.depth)));
}

function scrollToId(id: string): void {
  assert(typeof id !== "symbol", "scrollToId takes a plain id");
  assert(id.length > 0, "a scroll target has an id");
  $(id).scrollIntoView({ block: "start" });
}

function selectScroll(id: string, target: string): void {
  assert(id.length > 0, "a selection has an id");
  assert(target.length > 0, "a scroll target has an id");
  app.set({ sel: id });
  scrollToId(target);
}

function describeWeights(names: readonly string[], weights: readonly number[]): string {
  assert(Array.isArray(names) && names.length > 0, "components have names");
  assert(weights.length >= names.length, "every component has a weight");
  const out: string[] = [];
  for (const [k, n] of names.entries()) out.push(`${n} ${weights[k]}`);
  return out.join(", ");
}

function weightsLine(d: Derived, conceptView: boolean): string {
  assert(typeof d !== "symbol", "weightsLine takes a plain d");
  assert(Array.isArray(d.weights), "the result weights are a list");
  if (conceptView && d.concepts) {
    const c = d.concepts;
    return `Concept rubric (tc-rubric/1): ${describeWeights(Model.CONCEPT_COMPONENT_NAMES, c.weights)}. Sum ${c.weightSum}.${c.weightsOk ? "" : " The weights must add up to 100: every concept aggregate is unknown until they do."}`;
  }
  const names: (string | undefined)[] = [];
  for (const k of d.excluded) names.push(excludedName(k));
  return `${describeWeights(Model.COMPONENT_NAMES, d.weights)}. Sum ${d.weightSum}.` +
    (d.excluded.length ? ` Excluded components: ${names.join(", ")}. The scores are a custom view over the remaining components only, not the full rubric.` : "") +
    (d.weightsOk ? "" : " The weights must add up to 100: every aggregate is unknown until they do.");
}

function excludedName(k: string): string | undefined {
  assert(typeof k !== "symbol", "excludedName takes a plain k");
  assert(Model.COMPONENTS.includes(k), "an excluded component is a component");
  return Model.COMPONENT_NAMES[Model.COMPONENTS.indexOf(k)];
}

function exampleOn(b: Element, state: AppState): string {
  assert(b.hasAttribute("data-example"), "an example button names its example");
  const ex = exampleFor(b);
  if (ex === undefined) return "false";
  for (const [k, v] of Object.entries(ex.state)) if ((state as Record<string, unknown>)[k] !== v) return "false";
  return "true";
}

function markExamples(state: AppState): void {
  assert(typeof state !== "symbol", "markExamples takes a plain state");
  assert(typeof state === "object", "the state is an object");
  for (const b of document.querySelectorAll("[data-example]")) {
    const on = exampleOn(b, state);
    b.setAttribute("aria-pressed", on);
    (b as HTMLElement).dataset.active = on;
  }
}

function renderCommon(state: AppState, d: Derived): void {
  const s = D.snapshot;
  assert(s.id.length > 0, "the snapshot has an id");
  $("snapshot-line").textContent = `Snapshot ${s.id}. Source freshness: evidence to ${s.evidence_cutoff} (mathlib ${String(D.sources.mathlib.commit).slice(0, 12)}, TheoremSearch dataset of ${D.sources.theoremsearch.last_modified}, Wikidata and Wikipedia retrieved ${D.sources.wikidata.retrieved}). File generated ${String(s.generated_at).slice(0, 10)}. The page never refreshes its sources.`;
  for (const v of Model.FIELDS.view!.values ?? []) $(`view-${v}`).hidden = state.view !== v;
  $("weights").hidden = ["about", "tree", "popularity"].includes(state.view) || (state.view === "fields" && state.fview !== "utility");
  const conceptView = state.view === "concepts";
  $("custom-weights").hidden = state.preset !== "custom" || conceptView;
  $("concept-weights").hidden = state.preset !== "custom" || !conceptView;
  $("weights-line").textContent = weightsLine(d, conceptView);
  $("result").hidden = !["learn", "catalog", "connections"].includes(state.view);
  markExamples(state);
  assert(typeof $("weights-line").textContent === "string", "the weights line is text");
}

function compText([k, v]: [string, number[]]): string {
  assert(typeof document === "object", "compText runs in a page");
  assert(v.length >= 2, "a component has a low and a high value");
  return `${k.replace("_", " ")} ${v[0] === v[1] ? num(v[0]!, 2) : `${num(v[0]!, 2)} to ${num(v[1]!, 2)}`}`;
}

function recEffort(r: Rec): string {
  assert(typeof r !== "symbol", "recEffort takes a plain r");
  assert(typeof r.band === "string", "a recommendation has a band");
  if (r.band === "x") return "Effort: the depth does not apply";
  const judged = r.shifted !== Number(r.band) ? ` (judged ${Model.bandLabel(r.band)} at the ${Model.LEVEL_NAMES[Model.LEVELS.indexOf(r.level!)]} level, one band up for each level above yours)` : "";
  return `Effort: ${Model.bandLabel(String(r.shifted))}${judged}`;
}

function recNote(r: Rec): string {
  assert(typeof r !== "symbol", "recNote takes a plain r");
  assert(r.level !== undefined, "a recommendation has a level");
  const score = r.score === null ? `unknown (${num(r.scoreLo, 1)} to ${num(r.scoreHi, 1)})` : fmt(r.score);
  return `${r.type}, ${Model.LEVEL_NAMES[Model.LEVELS.indexOf(r.level!)]} level, score ${score}${r.knownDepth ? `, known at the ${r.knownDepth} depth` : ""}.`;
}

function recOpens(r: Rec): Kid {
  assert(typeof r !== "symbol", "recOpens takes a plain r");
  assert(r.laterCount >= r.later.length, "the later count covers the shown ones");
  if (!r.laterCount) return "no later result has this as its only missing prerequisite";
  return [commaList(r.later, refBtn), r.laterCount > r.later.length ? ` and ${r.laterCount - r.later.length} more` : ""];
}

function recActions(r: Rec, state: AppState, depth: number): HTMLElement {
  assert(typeof r !== "symbol", "recActions takes a plain r");
  assert(depth >= 0, "the depth is an index");
  return h("div", { class: "actions" },
    actionBtn(`Mark known (${state.depth})`, later(setKnown, r.id, depth)),
    actionBtn(Model.splitList(state.pins).includes(r.id) ? "Unpin" : "Pin", later(togglePin, r.id)),
    actionBtn("Show the path", setOn({ view: "connections", sel: r.id })));
}

function recItem(r: Rec, state: AppState, depth: number): HTMLElement {
  assert(typeof r !== "symbol", "recItem takes a plain r");
  const x = DET[r.i];
  const row = IX.rows[r.i]!;
  assert(x !== undefined, "a recommendation has detail");
  const why = x.why.split(/(?<=\.)\s/)[0];
  const comps = Object.entries(r.comps as Record<string, number[]>).map(compText).join("; ");
  const atlasTags = atlasBadges(row);
  return h("li", { class: "rec" },
    h("div", { class: "rec-head" },
      openBtn(r.id, r.name),
      h("span", { class: "num priority", text: r.complete ? `Priority ${num(r.p, 1)}` : `Priority incomplete: ${num(r.lo, 1)} to ${num(r.hi, 1)}` })),
    atlasTags.length ? h("div", { class: "atlas-badges" }, atlasTags) : null,
    h("p", { class: "note", text: recNote(r) }),
    row.info_gain ? h("p", null, h("strong", { text: "Info Gain (ROI): " }), inlineTexSpan(row.info_gain)) : null,
    h("p", null, h("strong", { text: "Why it matters: " }), why),
    h("p", null, h("strong", { text: "Missing prerequisites: " }), r.missing.length ? commaList(r.missing, refBtn) : "no prerequisite result recorded", x.cn.length ? `. Concepts: ${x.cn.join(", ")}.` : "."),
    h("p", null, recEffort(r), "."),
    h("p", null, h("strong", { text: "Opens: " }), recOpens(r), "."),
    h("p", { class: "note", text: `Components (0 to 1): ${comps}.` }),
    recActions(r, state, depth));
}

function profileStatus(): string {
  assert(typeof document === "object", "profileStatus runs in a page");
  assert(Array.isArray(unresolvedIds), "unresolved identities are a list");
  return [
    storage !== "unavailable" ? "The profile is kept in this browser's local storage." : "Local storage is not available here, so the profile lasts only while this tab is open. Use Save profile JSON to keep it.",
    unresolvedIds.length ? `Profile identities not in this snapshot: ${unresolvedIds.join(", ")}.` : "",
  ].join(" ");
}

function renderLearn(state: AppState, d: Derived): void {
  const L = d.learn;
  const depth = Model.DEPTHS.indexOf(state.depth);
  assert(Array.isArray(L.recs), "the recommendations are a list");
  assert(typeof state.interests === "string", "interests are text");
  $("budget-band").textContent = Model.BANDS[state.budget - 1] ?? "";
  const interests = $<HTMLInputElement>("interests");
  if (document.activeElement !== interests) interests.value = state.interests;
  $("interests-line").textContent = L.baseline ? "Baseline profile: no interests, so relevance is 1 for every result." : `Matched interests: ${L.interests.join(", ")}.`;
  $("known-count").textContent = String(d.counts.known);
  $("profile-status").textContent = profileStatus();
  $("learn-summary").textContent = `${L.candidates} candidate results after the filters; ${L.excludedKnown} known at the ${state.depth} depth or deeper are left out; ${L.incomplete} have an incomplete priority (an interval). Reader level ${state.reader}, budget band ${state.budget}. The top ${L.recs.length} follow.`;
  const items: HTMLElement[] = [];
  for (const r of L.recs) items.push(recItem(r, state, depth));
  put($("recs"), ...items);
}

function aggregateOf(scores: number[], weights: number[], ok: boolean): Agg {
  assert(Array.isArray(scores), "scores are a list");
  assert(Array.isArray(weights), "weights are a list");
  return ok ? Model.aggregate(scores, weights) : { v: null, lo: 0, hi: 100, missing: ["weights"] };
}

function fieldNames(cats: number[]): string {
  assert(Array.isArray(cats), "categories are a list");
  const names: string[] = [];
  for (const k of cats) {
    assert(k >= 0 && k < TAX.categories.length, "a category index is in range");
    names.push(TAX.categories[k]![0]);
  }
  return names.join(" ");
}

function twinLabel(kind: string | null | undefined, count: number): string {
  assert(count >= 0, "twin count is not negative");
  if (kind === "quantitative") return count > 0 ? `Quant (${count})` : "Quant";
  if (kind === "qualitative") return count > 0 ? `Qual (${count})` : "Qual";
  return count > 0 ? `Twin (${count})` : "";
}

function inlineTexSpan(text: string): HTMLElement {
  assert(typeof text === "string", "inline TeX text is a string");
  if (!text.includes("$")) return h("span", { text });
  return h("span", { "data-prose-tex": "", text: texTransform(text) });
}

function richProseKids(text: string): Kid[] {
  assert(typeof text === "string", "rich text is a string");
  const maths: string[] = [];
  const safe = text.replace(/\$[^$\n]+\$/g, (m) => `\x00M${maths.push(m) - 1}\x00`);
  const restore = (s: string) => s.replace(/\x00M(\d+)\x00/g, (_, idx) => maths[Number(idx)] ?? "");
  const out: Kid[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(safe)) !== null) {
    if (m.index > last) out.push(inlineTexSpan(restore(safe.slice(last, m.index))));
    const tok = m[0];
    if (tok.startsWith("**")) out.push(h("strong", null, inlineTexSpan(restore(tok.slice(2, -2)))));
    else if (tok.startsWith("`")) out.push(h("code", { text: restore(tok.slice(1, -1)) }));
    else out.push(h("em", null, inlineTexSpan(restore(tok.slice(1, -1)))));
    last = m.index + tok.length;
  }
  if (last < safe.length) out.push(inlineTexSpan(restore(safe.slice(last))));
  return out;
}

function atlasBadges(row: ReturnType<typeof Model.index>["rows"][number]): HTMLElement[] {
  assert(row !== undefined, "a catalog row exists");
  const out: HTMLElement[] = [];
  if (row.rk != null) out.push(h("span", { class: "atlas-badge num", text: `Atlas #${row.rk}` }));
  const roleLabel = row.rl ?? (row.role_v2 ? (Model.ATLAS_ROLE_NAMES[row.role_v2] ?? row.role_v2) : "");
  if (roleLabel) out.push(h("span", { class: `atlas-badge role-${row.role_v2 ?? "other"}`, text: roleLabel }));
  if (row.rev) out.push(h("span", { class: "atlas-badge role-reviewed", text: "Reviewed" }));
  const lad = row.area ?? row.ladder_v2 ?? row.lad;
  if (lad) out.push(h("span", { class: "atlas-badge", text: lad }));
  if (row.subfield) out.push(h("span", { class: "atlas-badge", text: row.subfield }));
  const roi = row.roi_score ?? row.pl;
  if (roi != null) out.push(h("span", { class: "atlas-badge num", text: `ROI ${num(roi, 1)}` }));
  if (row.twin_kind || (row.twin_cids && row.twin_cids.length > 0)) {
    const label = row.twin_kind === "quantitative" ? "Quantitative ↔ Qualitative twin" : row.twin_kind === "qualitative" ? "Qualitative ↔ Quantitative twin" : "Paired twin";
    out.push(h("span", { class: `atlas-badge twin-${row.twin_kind ?? "paired"}`, text: label }));
  }
  if (row.ts_papers != null && row.ts_papers > 0) {
    out.push(h("span", { class: "atlas-badge num", text: `TS: ${row.ts_papers}p${row.ts_cats ? ` / ${row.ts_cats}c` : ""}` }));
  }
  return out;
}

function cellText(c: string, i: number, a: Agg): string {
  const row = IX.rows[i]!;
  assert(row !== undefined, "a catalog row exists");
  assert(c in COLS, "a column is known");
  switch (c) {
    case "atlas_rank": return row.rk != null ? `#${row.rk}` : "";
    case "reviewed": return row.rev ? "Reviewed" : "";
    case "type": return row.t.replace("not-a-result:", "not a result: ");
    case "role": return row.rl ?? (row.role_v2 ? (Model.ATLAS_ROLE_NAMES[row.role_v2] ?? row.role_v2) : "");
    case "ladder": return row.area ?? row.ladder_v2 ?? row.lad ?? "";
    case "subfield": return row.subfield ?? "";
    case "leverage": return (row.roi_score ?? row.pl) != null ? num(row.roi_score ?? row.pl, 1) : "";
    case "twin": return twinLabel(row.twin_kind, row.twin_cids?.length ?? 0);
    case "ts_papers": return row.ts_papers != null ? (row.ts_cats ? `${row.ts_papers}p / ${row.ts_cats}c` : `${row.ts_papers}p`) : "";
    case "score": return fmt(a.v);
    case "interval": return a.v === null && a.missing[0] !== "weights" ? `${num(a.lo, 2)} to ${num(a.hi, 2)}` : "";
    case "conf": return row.c + (row.c2 ? ` / ${row.c2}` : "");
    case "formal": return row.f ? "mathlib" : "no";
    case "level": return Model.LEVEL_NAMES[row.lv]!;
    case "effort": return row.ef.join("/");
    case "statement": return String(row.st ?? "unknown");
    case "proof": return String(row.sp ?? "none");
    case "dependents": return String(row.dep ?? "");
    case "uses": return String(row.ua + row.ui);
    case "year": return String(row.yr ?? "");
    case "fields": return fieldNames(row.cat) || "unclassified";
    default: return Model.scoreText(IX.scores[i]![Model.COMPONENTS.indexOf(c)]!);
  }
}

function none(label: string): ColMeta {
  assert(typeof label !== "symbol", "none takes a plain label");
  assert(label.length > 0, "a column has a label");
  return { label, sort: null };
}

function sorted(label: string, sort: string): ColMeta {
  assert(label.length > 0, "a column has a label");
  assert(sort.length > 0, "a sorted column has a sort key");
  return { label, sort };
}

function buildCols(): Record<string, ColMeta> {
  assert(Model.COMPONENTS.length > 0, "the rubric has components");
  const parts: Record<string, ColMeta> = {};
  for (const k of Model.COMPONENTS) parts[k] = sorted(k, k);
  assert(Object.keys(parts).length === Model.COMPONENTS.length, "every component is a column");
  return {
    atlas_rank: sorted("Atlas #", "atlas_rank"),
    reviewed: none("Studied"),
    type: none("Type"), role: none("Atlas role"), ladder: none("Area"), subfield: none("Subfield"),
    leverage: sorted("Research ROI", "leverage"), twin: none("Twin"), ts_papers: sorted("TS papers", "ts_papers"),
    score: sorted("Score", "score"), interval: sorted("Interval", "lo"),
    ...parts,
    conf: none("Confidence"), formal: none("Formal"), level: sorted("Level", "level"), effort: none("Effort u/a/p"),
    statement: sorted("Statement tokens", "statement"), proof: sorted("Proof tokens", "proof"), dependents: sorted("Dependents", "dependents"),
    uses: sorted("Uses", "uses"), year: sorted("First use", "year"), fields: none("Fields"),
  };
}

function componentTitle(c: string): string | undefined {
  assert(typeof c !== "symbol", "componentTitle takes a plain c");
  assert(typeof c === "string", "a column key is text");
  const j = Model.COMPONENTS.indexOf(c);
  return j >= 0 ? Model.COMPONENT_NAMES[j] : undefined;
}

function viewWindow(wrap: HTMLElement, count: number): { first: number, last: number } {
  assert(count >= 0, "a window covers a count of rows");
  return Model.rowWindow(wrap.scrollTop, wrap.clientHeight, count, ROW);
}

function spacer(span: number, rows: number): HTMLElement {
  assert(typeof span !== "symbol", "spacer takes a plain span");
  assert(span > 0, "a spacer spans columns");
  const td = h("td", { colspan: span });
  td.style.height = `${rows * ROW}px`;
  return h("tr", { class: "spacer", "aria-hidden": "true" }, td);
}

function findEvidence(evs: Evidence[], kind: string): Evidence | undefined {
  assert(Array.isArray(evs), "evidence is a list");
  assert(kind.length > 0, "an evidence kind is named");
  for (const e of evs) if (e.kind === kind) return e;
  return undefined;
}

function filterEvidence(evs: Evidence[], kinds: string[]): Evidence[] {
  assert(Array.isArray(evs), "evidence is a list");
  assert(kinds.length > 0, "evidence kinds are named");
  const out: Evidence[] = [];
  for (const e of evs) if (kinds.includes(e.kind)) out.push(e);
  return out;
}

function previewOf(i: number): string {
  assert(typeof i !== "symbol", "previewOf takes a plain i");
  const r = IX.rows[i]!;
  const x = DET[i]!;
  assert(x !== undefined, "a catalog row has detail");
  if (r.info_gain) return r.info_gain.replace(/\$/g, "");
  return x.concl ?? (findEvidence(x.evs, "source statement")?.claim ?? x.wd ?? "");
}

function catalogCells(cols: string[], i: number, a: Agg): HTMLElement[] {
  assert(Array.isArray(cols), "columns are a list");
  assert(i >= 0 && i < IX.rows.length, "a cell row is in the catalog");
  const textCols = new Set(["fields", "type", "role", "ladder", "subfield", "twin"]);
  const cells: HTMLElement[] = [];
  for (const c of cols) cells.push(h("td", { class: textCols.has(c) ? null : "num", text: cellText(c, i, a) }));
  return cells;
}

function catalogRow(k: number, m: TableModel): HTMLElement {
  assert(typeof k !== "symbol", "catalogRow takes a plain k");
  const i = m.order[k]!;
  const r = IX.rows[i]!;
  assert(r !== undefined, "an ordered row exists");
  const a = aggregateOf(IX.scores[i]!, m.weights, m.ok);
  const chosen = r.id === m.sel;
  return h("tr", { class: chosen ? "sel" : null, "aria-rowindex": k + 2, "aria-selected": chosen ? "true" : null },
    h("th", { scope: "row", class: "name" },
      h("button", { type: "button", class: "link", onclick: later(selectScroll, r.id, "result") }, r.n),
      h("span", { class: "preview", text: previewOf(i).replace(/\s+/g, " ").slice(0, 160) })),
    catalogCells(m.cols, i, a));
}

function drawRows(): void {
  assert(typeof document === "object", "drawRows runs in a page");
  const wrap = $("table-wrap");
  const m = tableModel;
  const { first, last } = viewWindow(wrap, m.order.length);
  const rows = [spacer(m.cols.length + 1, first)];
  for (let k = first; k < last; k++) rows.push(catalogRow(k, m));
  rows.push(spacer(m.cols.length + 1, m.order.length - last));
  assert(rows.length === last - first + 2, "the window has its rows and two spacers");
  put($("catalog-body"), ...rows);
}

function unmeasured(x: number | null): string {
  assert(typeof x !== "symbol", "unmeasured takes a plain x");
  assert(typeof document === "object", "unmeasured runs in a page");
  return x === null || x === undefined ? "not measured" : String(x);
}

function formalRowOf(k: number, f: FormalState): HTMLElement {
  const [name, m, st, sp, pu, hy, nd, ncl, sorry, link] = f.rows[f.order[k]!]!;
  assert(typeof name === "string", "a formal row has a name");
  assert(link < IX.rows.length, "a formal link is in the catalog");
  return h("tr", { "aria-rowindex": k + 2 },
    h("th", { scope: "row", class: "name", text: name }), h("td", { text: f.modules[m] }),
    h("td", { class: "num", text: unmeasured(hy) }), h("td", { class: "num", text: unmeasured(ncl) }), h("td", { class: "num", text: unmeasured(nd) }),
    h("td", { class: "num", text: unmeasured(st) }), h("td", { class: "num", text: unmeasured(sp) }), h("td", { class: "num", text: unmeasured(pu) }),
    h("td", { text: sorry ? "yes" : "no" }),
    h("td", null, link >= 0 ? h("button", { type: "button", class: "link", onclick: later(selectScroll, IX.rows[link]!.id, "result") }, IX.rows[link]!.n) : "none"));
}

function drawFormal(): void {
  assert(typeof document === "object", "drawFormal runs in a page");
  if (!formal) return;
  const wrap = $("formal-wrap");
  const { first, last } = viewWindow(wrap, formal.order.length);
  const out = [spacer(10, first)];
  for (let k = first; k < last; k++) out.push(formalRowOf(k, formal));
  out.push(spacer(10, formal.order.length - last));
  assert(out.length === last - first + 2, "the formal window has its rows and two spacers");
  put($("formal-body"), ...out);
}

function formalKept(r: FormalRow, q: string, link: string, modules: string[]): boolean {
  assert(r.length === 10, "a formal row has ten fields");
  if (link === "linked" && r[9] < 0) return false;
  if (link === "unlinked" && r[9] >= 0) return false;
  return !(q && !r[0].toLowerCase().includes(q) && !modules[r[1]]!.toLowerCase().includes(q));
}

function filterFormal(): void {
  assert(typeof document === "object", "filterFormal runs in a page");
  if (!formal) return;
  const q = String($<HTMLInputElement>("formal-q").value).trim().toLowerCase();
  const link = $<HTMLSelectElement>("formal-link").value;
  const { rows, modules } = formal;
  formal.order = [];
  for (let i = 0; i < rows.length; i++) if (formalKept(rows[i]!, q, link, modules)) formal.order.push(i);
  assert(formal.order.length <= rows.length, "the filter keeps at most every row");
  $("formal-count").textContent = `${formal.order.length.toLocaleString("en")} of ${rows.length.toLocaleString("en")} theorems shown (mathlib ${String(D.sources.mathlib.commit).slice(0, 12)}).`;
  $("formal-wrap").scrollTop = 0;
  drawFormal();
}

async function openFormal(): Promise<void> {
  assert(typeof document === "object", "openFormal runs in a page");
  const button = $("formal-open") as HTMLButtonElement;
  assert(D.packs.formal !== undefined, "the formal pack exists when the button works");
  button.disabled = true;
  $("formal-count").textContent = "Decoding the formal library…";
  try {
    const corpus = await decode(D.packs.formal!);
    assertShape<{ rows: FormalRow[], modules: string[] }>(corpus, { rows: "array", modules: "array" }, "pack formal");
    formal = { rows: corpus.rows, modules: corpus.modules, order: [] };
  } catch (e) {
    $("formal-count").textContent = `The formal library could not be decoded: ${String(e)}`;
    button.disabled = false;
    return;
  }
  button.hidden = true;
  $<HTMLInputElement>("formal-q").disabled = false;
  $<HTMLSelectElement>("formal-link").disabled = false;
  $("formal-wrap").hidden = false;
  filterFormal();
}

function onFormalScroll(): void {
  assert(typeof document === "object", "onFormalScroll runs in a page");
  assert(typeof formalFrame === "number", "the frame is a number");
  cancelAnimationFrame(formalFrame);
  formalFrame = requestAnimationFrame(drawFormal);
}

function debounce(run: () => void): () => void {
  assert(typeof run !== "symbol", "debounce takes a plain run");
  assert(typeof run === "function", "a debounced action is a function");
  let timer: ReturnType<typeof setTimeout> | undefined;
  return () => { clearTimeout(timer); timer = setTimeout(run, 200); };
}

function setupFormal(): void {
  assert(typeof document === "object", "setupFormal runs in a page");
  assert(typeof window === "object", "setupFormal has a window");
  if (!D.packs.formal) return;
  $("formal-lib").hidden = false;
  $("formal-open").addEventListener("click", openFormal);
  $("formal-q").addEventListener("input", debounce(filterFormal));
  $("formal-link").addEventListener("change", filterFormal);
  $("formal-wrap").addEventListener("scroll", onFormalScroll);
}

function ariaSort(on: boolean, state: AppState): string | null {
  assert(typeof on !== "symbol", "ariaSort takes a plain on");
  assert(state.dir === "asc" || state.dir === "desc", "the sort direction is known");
  return on ? (state.dir === "asc" ? "ascending" : "descending") : null;
}

function sortBy(key: string): void {
  assert(typeof key !== "symbol", "sortBy takes a plain key");
  assert(key.length > 0, "a sort has a key");
  const s = app.state;
  const defaultDir = key === "name" || key === "atlas_rank" ? "asc" : "desc";
  app.set(s.sort === key ? { dir: s.dir === "asc" ? "desc" : "asc" } : { sort: key, dir: defaultDir });
}

function headColumn(c: string, state: AppState): HTMLElement {
  assert(typeof c !== "symbol", "headColumn takes a plain c");
  const meta = COLS[c]!;
  assert(meta !== undefined, "a shown column is known");
  const s = meta.sort;
  const on = s !== null && state.sort === s;
  return h("th", { scope: "col", title: componentTitle(c) ?? null, "aria-sort": ariaSort(on, state) },
    s ? h("button", { type: "button", class: "sort", onclick: later(sortBy, s) }, meta.label, on ? (state.dir === "asc" ? " ▲" : " ▼") : "") : meta.label);
}

function renderCatalogHead(state: AppState, cols: string[]): void {
  assert(typeof state !== "symbol", "renderCatalogHead takes a plain state");
  assert(Array.isArray(cols), "the columns are a list");
  put($("catalog-head"), h("tr", null,
    h("th", { scope: "col", "aria-sort": ariaSort(state.sort === "name", state) },
      h("button", { type: "button", class: "sort", onclick: later(sortBy, "name") }, "Result")),
    shownColumns(cols, state)));
}

function shownColumns(cols: string[], state: AppState): HTMLElement[] {
  assert(Array.isArray(cols), "columns are a list");
  assert(typeof state.sort === "string", "the sort is a key");
  const out: HTMLElement[] = [];
  for (const c of cols) out.push(headColumn(c, state));
  return out;
}

function filterChip(f: { key: string, label: string, value: string }): HTMLElement {
  assert(typeof f !== "symbol", "filterChip takes a plain f");
  assert(f.key in Model.FIELDS, "a filter names a field");
  return h("li", null,
    h("button", { type: "button", class: "button chip", "aria-label": `Remove the filter ${f.label}: ${f.value}`, onclick: setOn({ [f.key]: Model.FIELDS[f.key as keyof typeof Model.FIELDS].default }) }, `${f.label}: ${f.value} ×`));
}

function renderCatalog(state: AppState, d: Derived): void {
  const q = $<HTMLInputElement>("q");
  assert(typeof state.q === "string", "the query is text");
  if (document.activeElement !== q) q.value = state.q;
  for (const key of ["ladder", "subfield", "grp", "arch", "cat", "acat"] as const) $<HTMLSelectElement>(`f-${key}`).value = state[key];
  $("filter-count").textContent = `${d.counts.shown} of ${d.counts.records} records shown (${d.counts.shownUnknown} with an unknown aggregate). ${d.counts.formalUnnamed.toLocaleString("en")} unnamed mathlib theorems stay unscored: ${D.packs.formal ? "the formal library below lists them" : "the full build (pipeline/fullbuild.py) lists them in its formal library"}.`;
  put($("chips"), ...d.filters.map(filterChip));
  $<HTMLButtonElement>("clear-filters").disabled = d.filters.length === 0;
  const cols: string[] = [];
  for (const c of Model.splitList(state.cols)) if (c in COLS) cols.push(c);
  for (const box of document.querySelectorAll("#col-boxes input")) if (box instanceof HTMLInputElement) box.checked = cols.includes(box.value);
  renderCatalogHead(state, cols);
  $("catalog").setAttribute("aria-rowcount", String(d.order.length + 1));
  tableModel = { order: d.order, cols, weights: d.weights, ok: d.weightsOk, sel: d.selected.id };
  assert(tableModel.order === d.order, "the table model follows the derived order");
  drawRows();
  drawEffort(state, d);
}

type Margin = { l: number, r: number, t: number, b: number };

function effortX(b: number, W: number, P: Margin): number {
  assert(W > P.l + P.r, "the chart is wider than its margins");
  assert(b >= 0 && b <= 6, "an effort band sits near the axis");
  return P.l + ((b - 0.5) / 5) * (W - P.l - P.r);
}

function effortY(v: number, H: number, P: Margin): number {
  assert(H > P.t + P.b, "the chart is taller than its margins");
  assert(v >= 0 && v <= 100, "a score is between 0 and 100");
  return P.t + (1 - v / 100) * (H - P.t - P.b);
}

function effortAxes(W: number, H: number, P: Margin): SVGElement[] {
  assert(W > P.l + P.r, "the chart is wider than its margins");
  assert(H > P.t + P.b, "the chart is taller than its margins");
  const g = [svg("g", { class: "grid" }), svg("g", { class: "tick" }), svg("g", { class: "context" })];
  for (const v of [0, 25, 50, 75, 100]) {
    const y = effortY(v, H, P);
    g[0]!.append(svg("line", { x1: P.l, x2: W - P.r, y1: y, y2: y }));
    g[1]!.append(svg("text", { x: P.l - 6, y: y + 4, "text-anchor": "end" }, String(v)));
  }
  for (let b = 1; b <= 5; b++) g[1]!.append(svg("text", { x: effortX(b, W, P), y: H - P.b + 16, "text-anchor": "middle" }, String(b)));
  assert(g[0]!.childNodes.length === 5, "the grid has five lines");
  return g;
}

function effortPoints(state: AppState, d: Derived, geo: { W: number, H: number, P: Margin }, group: SVGElement): { grid: number[][], unknownScore: number, noBand: number, sel: Point | null } {
  const depth = Model.DEPTHS.indexOf(state.depth);
  assert(depth >= 0, "the depth is an index");
  const grid: number[][] = [];
  for (let b = 0; b < 5; b++) grid.push([0, 0, 0, 0, 0]);
  let unknownScore = 0, noBand = 0;
  let sel: Point | null = null;
  for (const i of d.order) {
    const a = aggregateOf(IX.scores[i]!, d.weights, d.weightsOk);
    const band = IX.rows[i]!.ef[depth];
    if (a.v === null) { unknownScore++; continue; }
    if (band === "x") { noBand++; continue; }
    const b = Number(band);
    grid[b - 1]![Math.min(4, Math.floor(a.v / 20))]!++;
    const jitter = (((i * 2654435761) >>> 0) % 1000) / 1000 - 0.5;
    const at: Point = { x: effortX(b + jitter * 0.6, geo.W, geo.P), y: effortY(a.v, geo.H, geo.P) };
    if (IX.rows[i]!.id === d.selected.id) sel = at;
    group.append(svg("circle", { cx: at.x.toFixed(1), cy: at.y.toFixed(1), r: 2.5 }));
  }
  assert(unknownScore + noBand <= d.order.length, "skipped results are part of the order");
  return { grid, unknownScore, noBand, sel };
}

function effortMarks(state: AppState, d: Derived, W: number, H: number, P: { l: number, r: number, b: number }, sel: Point | null): SVGElement[] {
  assert(typeof state !== "symbol", "effortMarks takes a plain state");
  assert(W > 0 && H > 0, "the chart has a size");
  const marks = [svg("text", { class: "axis-title", x: P.l, y: 12 }, "Aggregate score"),
    svg("text", { class: "axis-title", x: W - P.r, y: H - 4, "text-anchor": "end" }, `Effort band at the ${state.depth} depth (1 under 1 hour ... 5 months)`)];
  if (sel) marks.push(svg("circle", { class: "hl", cx: sel.x.toFixed(1), cy: sel.y.toFixed(1), r: 6 }), svg("text", { class: "direct-label", x: (sel.x + 9).toFixed(1), y: (sel.y - 6).toFixed(1) }, d.selected.name.slice(0, 40)));
  return marks;
}

function effortRows(grid: number[][]): string[][] {
  assert(grid.length === 5, "the grid has five effort bands");
  const out: string[][] = [];
  for (const [b, row] of grid.entries()) {
    assert(row.length === 5, "a band has five score ranges");
    out.push([`${b + 1} (${Model.BANDS[b]})`, ...row.map(String)]);
  }
  return out;
}

function drawEffort(state: AppState, d: Derived): void {
  assert(typeof state !== "symbol", "drawEffort takes a plain state");
  const chart = $("effort-chart");
  const W = Math.max(280, Math.round(chart.getBoundingClientRect().width) || 640), H = 300;
  const P = { l: 44, r: 12, t: 16, b: 40 };
  chart.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const g = effortAxes(W, H, P);
  const { grid, unknownScore, noBand, sel } = effortPoints(state, d, { W, H, P }, g[2]!);
  assert(grid.length === 5, "the grid has five effort bands");
  put(chart, ...g, ...effortMarks(state, d, W, H, P, sel));
  $("effort-note").textContent = `Each dot is one filtered result (jitter inside each band). Left out: ${unknownScore} with an unknown aggregate, ${noBand} where the depth does not apply. The selected result is the large dot. Both axes are judgments, so the chart gives no impact-per-effort ratio.`;
  put($("effort-table"), table(["Effort band", "Score 0-20", "20-40", "40-60", "60-80", "80-100"], effortRows(grid)));
}

function componentRows(scores: number[], names: { name: string, anchors: Record<string, string> }[], scale: { u: string, na: string }, extras: string[][]): string[][] {
  assert(names.length > 0, "a rubric has components");
  assert(scores.length >= names.length, "every component has a score");
  assert(extras.length === names.length, "every component has its extra cells");
  const out: string[][] = [];
  for (const [j, c] of names.entries()) {
    const a = scores[j]!;
    const anchor = a >= 0 ? (c.anchors[String(a)] ?? `between the anchors ${a - 1} and ${a + 1}`) : a === -1 ? scale.u : scale.na;
    out.push([c.name, Model.scoreText(a), ...extras[j]!, anchor]);
  }
  return out;
}

function missingPrerequisites(i: number): number[] {
  assert(i >= 0 && i < IX.pre.length, "a prerequisite list exists for the result");
  const out: number[] = [];
  for (const j of IX.pre[i]!) {
    assert(j >= 0 && j < IX.rows.length, "a prerequisite is a catalog row");
    if (!(IX.rows[j]!.id in known)) out.push(j);
  }
  return out;
}

function firstRel(rels: Surface["relations"], types: string[]): { t: string, item: Surface["relations"][string]["items"][number] } | null {
  assert(typeof rels !== "symbol", "firstRel takes a plain rels");
  assert(types.length > 0, "relation types are listed");
  for (const t of types) if (rels[t]) return { t, item: rels[t].items[0]! };
  return null;
}

function compareAction(s: Surface, state: AppState, alt: ReturnType<typeof firstRel>): Kid {
  assert(typeof s !== "symbol", "compareAction takes a plain s");
  assert(typeof state.pins === "string", "pins are text");
  if (s.inCases.length) return linkBtn(`Compare in the case ${s.inCases[0]}`, setOn({ view: "compare", cmp: s.inCases[0] }));
  if (!alt) return "No comparison case or alternative is recorded";
  const pins = [...new Set([...Model.splitList(state.pins), s.id, alt.item.other])].join(",").slice(0, 200);
  return linkBtn(`Compare with ${alt.item.name} (${alt.t})`, setOn({ view: "compare", pins }));
}

function nextActions(s: Surface, state: AppState, x: ReturnType<typeof detailOf>): HTMLElement[] {
  assert(typeof s !== "symbol", "nextActions takes a plain s");
  const i = s.i;
  const depth = Model.DEPTHS.indexOf(state.depth);
  const formalDecl = findEvidence(x.evs, "formal declaration");
  const apps = filterEvidence(x.evs, ["use record (application)"]);
  const alt = firstRel(s.relations, ["similar-problem", "generalization", "special-case", "equivalent"]);
  const onward = firstRel(s.relations, ["consequence", "research-influence", "generalization"]);
  const missing = missingPrerequisites(i);
  assert(depth >= 0, "the depth is an index");
  return [
    h("li", null, h("a", { href: "#result-statement", text: "Inspect the statement" }), formalDecl ? [" or ", h("a", { href: formalDecl.url, rel: "noopener", text: "the formal proof in mathlib (online)" })] : " (no formal proof in the pinned mathlib)"),
    h("li", null, compareAction(s, state, alt)),
    h("li", null, missing.length ? ["Learn a missing prerequisite: ", openBtn(IX.rows[missing[0]!]!.id)] : "No missing prerequisite result"),
    h("li", null, apps.length ? ["Examine an application: ", h("a", { href: apps[0]!.url, rel: "noopener", text: apps[0]!.paper ?? apps[0]!.url }), " (online)"] : "No documented application in the declared sources"),
    h("li", null, onward ? ["Explore a connection: ", openBtn(onward.item.other, `${onward.item.phrase} ${onward.item.name}`)] : "No consequence or research connection is recorded"),
    h("li", null, linkBtn("Show the prerequisite path", setOn({ view: "connections" })), ", ",
      linkBtn(known[s.id] !== undefined ? "Unmark known" : `Mark known (${state.depth})`, later(toggleKnown, s.id, depth)), ", ",
      linkBtn(Model.splitList(state.pins).includes(s.id) ? "Unpin" : "Pin", later(togglePin, s.id))),
    h("li", null, linkBtn("Export the selected and pinned results as JSON", saveResultJson)),
  ];
}

type Evidence = ReturnType<typeof detailOf>["evs"][number];

function detailOf(i: number): NonNullable<(typeof DET)[number]> {
  const x = DET[i];
  assert(x !== undefined, "a result has detail");
  assert(i >= 0, "a result index is not negative");
  return x;
}

function sourceFigure(e: Evidence): HTMLElement {
  assert(typeof e !== "symbol", "sourceFigure takes a plain e");
  assert(typeof e.claim === "string", "a source has claim text");
  return h("figure", { class: "inset" },
    e.kind === "formal declaration" ? h("pre", { class: "lean", text: e.claim }) : prose(e.claim),
    h("figcaption", { class: "note" }, `${e.kind}, ${e.location}, revision ${String(e.revision).slice(0, 12)}. `, h("a", { href: e.url, rel: "noopener", text: "Source (online)" }), `. Reuse: ${e.reuse}.`));
}

function restatementFigure(e: ReturnType<typeof detailOf>["rs"][number]): HTMLElement {
  assert(typeof e !== "symbol", "restatementFigure takes a plain e");
  assert(typeof e.body === "string", "a restatement has body text");
  return h("figure", { class: "inset" }, h("p", { class: "label", text: `Restatement: ${e.label}` }), prose(e.body), h("figcaption", { class: "note", text: `In ${e.paper}.` }));
}

function statementBlock(x: ReturnType<typeof detailOf>): HTMLElement {
  assert(typeof x !== "symbol", "statementBlock takes a plain x");
  const sources = filterEvidence(x.evs, ["source statement", "formal declaration"]);
  assert(Array.isArray(x.rs), "restatements are a list");
  return h("div", { class: "two" },
    h("div", null, h("p", { class: "label", text: "Original statements (source text)" }),
      sources.length ? sources.map(sourceFigure) : h("p", { class: "note", text: "No source statement text is in the snapshot for this result." })),
    h("div", null, h("p", { class: "label", text: "Restatements in papers (labelled, not the original)" }),
      x.rs.length ? x.rs.map(restatementFigure) : h("p", { class: "note", text: "No restatement found in the TheoremSearch dataset." }),
      h("p", { class: "label", text: "Explanation (authored by the judge, ASD-STE100)" }), h("p", { text: x.why })));
}

function hypothesisItem(y: string): HTMLElement {
  assert(typeof y === "string", "a hypothesis is text");
  assert(y.length > 0, "a hypothesis is not empty");
  return h("li", null, h("code", { text: y }));
}

function signatureFacts(x: ReturnType<typeof detailOf>): HTMLElement | null {
  if (!x.sig) return null;
  assert(Array.isArray(x.hyps) && Array.isArray(x.cls), "a signature has hypotheses and classes");
  return dl([["Lean conclusion", h("code", { text: x.concl ?? "unknown" })],
    ["Hypotheses (explicit)", x.hyps!.length ? h("ul", null, x.hyps!.map(hypothesisItem)) : "none"],
    ["Typeclass assumptions", x.cls!.length ? x.cls!.join(", ") : "none"],
    ["Module", x.mod], ["Related declarations", `${x.ndecls} (${x.decls.slice(0, 6).join(", ")}${x.ndecls > 6 ? ", ..." : ""})`]]);
}

function scoreComponents(s: Surface, d: Derived): string[][] {
  assert(typeof s !== "symbol", "scoreComponents takes a plain s");
  const i = s.i;
  const r = IX.rows[i]!;
  assert(r !== undefined, "the selected row exists");
  const extras: string[][] = [];
  for (const j of Model.COMPONENTS.keys()) extras.push([r.s2 ? Model.scoreText(IX.scores2[i]![j]!) : "none", String(d.weights[j])]);
  return componentRows(IX.scores[i]!, D.rubric.components.slice(0, Model.COMPONENTS.length), D.rubric.scale, extras);
}

function scoreSummary(s: Surface, sens: Derived["sensitivity"][number] | undefined): HTMLElement {
  assert(typeof s !== "symbol", "scoreSummary takes a plain s");
  const r = IX.rows[s.i]!;
  assert(r !== undefined, "the selected row exists");
  return h("p", null, `Aggregate under the active weights: `, h("strong", { class: "num", text: fmt(s.score) }),
    s.score === null ? ` (interval ${num(s.lo, 2)} to ${num(s.hi, 2)}; missing: ${s.missing.join(", ")})` : ` (rank ${s.rank} of the scored results)`,
    `. Confidence ${r.c}${r.c2 ? `; second assessment ${r.c2}` : ""}. Assessment consistency: ${s.consistency}${sens && sens.shift !== null ? `; the second assessment moves the rank by ${sens.shift > 0 ? "+" : ""}${sens.shift}` : ""}. Evidence: ${r.ev}.`);
}

function sensitivityOf(d: Derived, id: string): Derived["sensitivity"][number] | undefined {
  assert(Array.isArray(d.sensitivity), "sensitivity is a list");
  assert(id.length > 0, "a sensitivity lookup has an id");
  for (const e of d.sensitivity) if (e.id === id) return e;
  return undefined;
}

function bandLabels(bands: string[]): string {
  assert(typeof bands !== "symbol", "bandLabels takes a plain bands");
  assert(Array.isArray(bands), "bands are a list");
  const out: string[] = [];
  for (const b of bands) out.push(Model.bandLabel(b));
  return out.join("; ");
}

function pairsText(rec: Record<string, unknown>): string {
  assert(typeof rec !== "symbol", "pairsText takes a plain rec");
  assert(typeof rec === "object" && rec !== null, "pairs come from an object");
  const out: string[] = [];
  for (const [k, v] of Object.entries(rec)) out.push(`${k} ${v}`);
  return out.join(", ");
}

function relationTotal(rels: Surface["relations"]): number {
  assert(typeof rels === "object", "relations are an object");
  let n = 0;
  for (const g of Object.values(rels)) n += g.count;
  assert(n >= 0, "a relation total is not negative");
  return n;
}

function scoresBlock(s: Surface, d: Derived, x: ReturnType<typeof detailOf>): Kid[] {
  assert(typeof s !== "symbol", "scoresBlock takes a plain s");
  const r = IX.rows[s.i]!;
  assert(r !== undefined, "the selected row exists");
  return [h("h3", { text: "Scores" }),
    scoreSummary(s, sensitivityOf(d, s.id)),
    table(["Component", "Score", "Second assessment", "Weight", "Anchor for this score"], scoreComponents(s, d)),
    r.s2 ? h("p", { class: "note", text: `Second assessment (judge ${D.snapshot.judges[r.jd2!]!.model}, prompt ${D.snapshot.prompt_versions[r.pv2!]}): ${x.why2}` }) : null,
    h("p", { class: "note", text: `${D.rubric.confidence.note} Judge: ${D.snapshot.judges[r.jd]!.model} (${D.snapshot.judges[r.jd]!.access}), rubric ${D.rubric.version}, prompt ${D.snapshot.prompt_versions[r.pv]}, evidence cutoff ${D.snapshot.evidence_cutoff}.` })];
}

function prerequisiteItem(j: number, k: number): Kid[] {
  assert(typeof j !== "symbol", "prerequisiteItem takes a plain j");
  assert(j >= 0 && j < IX.rows.length, "a prerequisite is a catalog row");
  return [k ? ", " : "", openBtn(IX.rows[j]!.id), IX.rows[j]!.id in known ? " (known)" : ""];
}

function measurementFacts(s: Surface, x: ReturnType<typeof detailOf>): [string, Kid][] {
  assert(typeof s !== "symbol", "measurementFacts takes a plain s");
  const m = s.measures;
  const r = IX.rows[s.i]!;
  assert(r !== undefined, "the selected row exists");
  return [["Statement length", m.statement === null ? "unknown" : `${m.statement} tokens (${m.statementBasis})`],
    ["Proof length", m.proof === null ? `none (${m.proofBasis})` : `${m.proof} tokens (${m.proofBasis}); proof term ${m.proofTerm ?? "unknown"} nodes`],
    ["Explicit hypotheses", m.hypotheses ?? "not measured"], ["Typeclass assumptions", m.typeclasses ?? "not measured"],
    ["Data arguments (explicit, not propositions)", m.dataArguments ?? "not measured"], ["Direct dependents in mathlib", m.dependents ?? "not measured"],
    ["Axioms beyond propext, Quot.sound, Classical.choice", r.f ? (m.axioms.length ? m.axioms.join(", ") : "none") : "not measured"],
    ["Documented uses", `${s.uses.application} applications, ${s.uses.influence} research influences, ${s.uses.restatements} restatements, ${s.uses.theoremgraph} TheoremGraph matches`],
    ["Effort bands (understand / apply / prove)", bandLabels(r.ef)],
    ["Prerequisite results", IX.pre[s.i]!.length ? IX.pre[s.i]!.map(prerequisiteItem) : "none recorded"],
    ["Prerequisite concepts", x.cn.join(", ") || "none recorded"]];
}

function evidenceItem(e: Evidence): HTMLElement {
  assert(typeof e !== "symbol", "evidenceItem takes a plain e");
  assert(typeof e.kind === "string", "evidence has a kind");
  return h("li", null,
    h("strong", { text: `${e.kind} (${e.explicit ? "explicit" : "inferred"})` }), `: ${e.claim.replace(/\s+/g, " ").slice(0, 400)}`,
    h("span", { class: "note", text: ` ${e.location}; revision ${String(e.revision).slice(0, 12)}; dates ${pairsText(e.dates ?? {})}; method ${e.method}; reuse ${e.reuse}. ` }),
    e.url ? h("a", { href: e.url, rel: "noopener", text: "Link (online)" }) : null);
}

function measurementsBlock(s: Surface, x: ReturnType<typeof detailOf>): Kid[] {
  assert(typeof s !== "symbol", "measurementsBlock takes a plain s");
  const rels = s.relations;
  assert(Array.isArray(x.evs), "evidence is a list");
  return [h("h3", { text: "Measurements" }), dl(measurementFacts(s, x)),
    h("p", { class: "note", text: "Measurements count hypotheses, typeclass assumptions and axioms apart. Lengths are tokens of the pinned source text (te-measure/1, te-text-tokens/1). The selected proof is the mathlib proof; it is not claimed to be the shortest proof." }),
    h("details", null, h("summary", { text: `Evidence records (${x.evs.length})` }), h("ul", { class: "evidence" }, x.evs.map(evidenceItem))),
    h("details", null, h("summary", { text: `Relations (${relationTotal(rels)})` }), relationList(rels))];
}

function atlasTwinBtn(t: NonNullable<Surface["atlas"]>["twins"][number]): HTMLElement {
  assert(typeof t.id === "string", "a twin has an id");
  const tag = t.twinKind === "quantitative" ? "Quant" : t.twinKind === "qualitative" ? "Qual" : "";
  const label = `${t.rank != null ? `#${t.rank} ` : ""}${t.name}${tag ? ` [${tag}]` : ""}`;
  return openBtn(t.id, label);
}

function atlasDagBtn(t: { id: string, name: string, rank: number | null }): HTMLElement {
  assert(typeof t.id === "string", "a lineage target has an id");
  return openBtn(t.id, `${t.rank != null ? `#${t.rank} ` : ""}${t.name}`);
}

function studyNotesBlock(x: ReturnType<typeof detailOf>, reviewed: boolean): HTMLElement | null {
  const lead = x.nl;
  const bullets = x.nb ?? [];
  if (!lead && !bullets.length) return null;
  return h("div", { class: "study-notes" },
    h("p", { class: "label", text: reviewed ? "Reviewed Q&A study notes" : "Research note" }),
    lead ? h("p", null, ...richProseKids(lead)) : null,
    bullets.length ? h("ul", null, ...bullets.map((b) => h("li", null, ...richProseKids(b)))) : null);
}

function atlasCard(s: Surface, x: ReturnType<typeof detailOf>): HTMLElement | null {
  const a = s.atlas;
  if (!a) return null;
  const r = IX.rows[s.i]!;
  return h("section", { class: "atlas-card inset", "aria-label": "Research Atlas" },
    h("div", { class: "atlas-badges" }, atlasBadges(r)),
    a.partName ? h("p", { class: "note", text: a.partName }) : null,
    a.homonymNote ? h("p", { class: "note" }, h("strong", { text: "Disambiguation: " }), inlineTexSpan(a.homonymNote)) : null,
    a.infoGain ? h("p", null, h("strong", { text: "Info Gain (Research ROI): " }), inlineTexSpan(a.infoGain)) : null,
    a.whenToPull ? h("p", null, h("strong", { text: "When to pull: " }), inlineTexSpan(a.whenToPull)) : null,
    x.op ? h("p", null, h("strong", { text: "Overpowered shortcut: " }), inlineTexSpan(x.op)) : null,
    x.intu ? h("p", null, h("strong", { text: "Intuition: " }), inlineTexSpan(x.intu)) : null,
    a.twins.length ? h("p", { class: "atlas-twins" }, h("strong", { text: "Qual ↔ Quant twins: " }), commaList(a.twins, atlasTwinBtn)) : null,
    a.dagUp.length ? h("p", { class: "atlas-twins" }, h("strong", { text: "↑ Abstracted by: " }), commaList(a.dagUp, atlasDagBtn)) : null,
    a.dagDown.length ? h("p", { class: "atlas-twins" }, h("strong", { text: "↓ Subsumes: " }), commaList(a.dagDown, atlasDagBtn)) : null,
    a.dagDrives.length ? h("p", { class: "atlas-twins" }, h("strong", { text: "⇒ Drives: " }), commaList(a.dagDrives, atlasDagBtn)) : null,
    studyNotesBlock(x, a.reviewed),
    h("p", { class: "note" },
      h("a", { href: `/theorem-learner/#view=proof&sel=${encodeURIComponent(s.id)}`, text: "Read step-by-step proof in Theorem Learner →" }),
      a.tsPapers != null ? ` · TheoremSearch: ${a.tsPapers} arXiv paper${a.tsPapers === 1 ? "" : "s"} across ${a.tsCats ?? 0} categor${a.tsCats === 1 ? "y" : "ies"}` : ""));
}

function resultHeader(s: Surface, x: ReturnType<typeof detailOf>, nextList: HTMLElement[]): Kid[] {
  assert(typeof s !== "symbol", "resultHeader takes a plain s");
  const r = IX.rows[s.i]!;
  const rels = s.relations;
  assert(r !== undefined, "the selected row exists");
  return [
    h("p", { class: "eyebrow" }, h("span", { text: r.t }), h("span", { text: s.id }), h("span", { text: `${Model.LEVEL_NAMES[r.lv]} level` })),
    h("h2", { id: "result-name", text: r.n }),
    x.al.length ? h("p", { class: "note", text: `Also called: ${x.al.join("; ")}.` }) : null,
    atlasCard(s, x),
    h("p", { class: "note", text: `Theorem categories: ${r.cat.map(catName).join(", ") || "unclassified"}. Application categories (judged from the evidence: where the result is applied): ${r.acat.map(catName).join(", ") || "none"}.` }),
    rels["candidate-identity"] ? h("p", { class: "callout" }, "Possibly the same result (not merged, uncertain): ", commaList(rels["candidate-identity"].items, relBtn)) : null,
    h("h3", { text: "Next actions" }), h("ul", { class: "next" }, nextList),
  ];
}

function renderResult(state: AppState, d: Derived): void {
  const s = d.selected;
  const x = detailOf(s.i);
  assert(IX.rows[s.i] !== undefined, "the selected row exists");
  assert(s.id === IX.rows[s.i]!.id, "the selection matches its row");
  put($("result"),
    ...resultHeader(s, x, nextActions(s, state, x)),
    h("h3", { id: "result-statement", text: "Statement" }),
    statementBlock(x),
    signatureFacts(x),
    ...scoresBlock(s, d, x),
    ...measurementsBlock(s, x));
}

function relBtn(e: { other: string, name: string }): HTMLElement {
  assert(typeof e !== "symbol", "relBtn takes a plain e");
  assert(typeof e.other === "string", "a relation names its target");
  return openBtn(e.other, e.name);
}

function relationItem(e: Surface["relations"][string]["items"][number]): HTMLElement {
  assert(typeof e !== "symbol", "relationItem takes a plain e");
  assert(typeof e.phrase === "string", "a relation has a phrase");
  return h("li", null, `It ${e.phrase} `, openBtn(e.other, e.name), e.note ? h("span", { class: "note", text: ` (${e.note})` }) : null);
}

function relationSection(rels: Surface["relations"], t: string): HTMLElement {
  assert(typeof rels !== "symbol", "relationSection takes a plain rels");
  const g = rels[t]!;
  assert(g !== undefined, "a listed relation group exists");
  return h("section", null,
    h("h4", { text: `${t} (${g.count})` }),
    h("p", { class: "note", text: `Status: ${g.items[0]!.status}.` }),
    h("ul", null, g.items.map(relationItem)),
    g.count > g.items.length ? h("p", { class: "note", text: `${g.count - g.items.length} more are in the JSON export.` }) : null);
}

function relationList(rels: Surface["relations"]): HTMLElement {
  assert(typeof rels !== "symbol", "relationList takes a plain rels");
  const sections: HTMLElement[] = [];
  for (const t of Model.REL_ORDER) if (rels[t]) sections.push(relationSection(rels, t));
  assert(sections.length <= Model.REL_ORDER.length, "a section exists for each listed group");
  if (!sections.length) return h("p", { class: "note", text: "No relation is recorded for this result." });
  return h("div", { class: "relations" }, sections);
}

function compareRow(e: Compare["entries"][number], c: Compare): HTMLElement {
  assert(typeof e !== "symbol", "compareRow takes a plain e");
  assert(e.value !== null, "a ranked entry has a value");
  return h("tr", { class: e.result === c.best ? "best" : null },
    h("td", { class: "num", text: e.rank ? String(e.rank) : "-" }),
    h("th", { scope: "row" }, openBtn(e.result, e.name, { view: "catalog" }), hypothesesOf(e.i)),
    h("td", null, h("span", { "data-tex": e.tex })),
    h("td", { text: e.requires ?? "" }),
    h("td", null, h("code", { text: e.steps })),
    h("td", { class: "num" }, e.text, e.threshold ? ` (${e.meets ? "meets" : "fails"} ${e.threshold.op} ${e.threshold.value})` : ""),
    h("td", { class: "num", text: e.score ? fmt(e.score.v) : "unknown" }),
    h("td", { text: e.year ? `${e.year}: ${e.date}` : e.date ?? "unknown" }));
}

function referenceRow(c: Compare): HTMLElement | null {
  if (!c.reference) return null;
  assert(typeof c.reference.label === "string", "a reference has a label");
  return h("tr", { class: "ref" }, h("td", { text: "ref" }), h("th", { scope: "row", text: c.reference.label }), h("td"), h("td"), h("td", null, h("code", { text: c.reference.steps })), h("td", { class: "num", text: c.reference.text }), h("td"), h("td"));
}

function compareRows(c: Compare, entries: Compare["entries"]): HTMLElement[] {
  assert(Array.isArray(entries), "entries are a list");
  assert(entries.length <= c.entries.length, "ranked entries are part of the case");
  const out: HTMLElement[] = [];
  for (const e of entries) out.push(compareRow(e, c));
  return out;
}

function compareTable(c: Compare, entries: Compare["entries"]): HTMLElement {
  assert(typeof c !== "symbol", "compareTable takes a plain c");
  assert(Array.isArray(entries), "entries are a list");
  return h("div", { class: "table-scroll" }, h("table", { class: "data" },
    h("thead", null, headRow(["Rank", "Result", "Guarantee", "Applies because", "Calculation", "Value", "Aggregate score", "Original date"])),
    h("tbody", null, compareRows(c, entries), referenceRow(c))));
}

function excludedItem(e: Compare["entries"][number]): HTMLElement {
  assert(typeof e !== "symbol", "excludedItem takes a plain e");
  assert(e.value === null, "an excluded entry has no value");
  return h("li", null, openBtn(e.result, e.name), `: ${e.excluded}`);
}

function byRank(a: Compare["entries"][number], b: Compare["entries"][number]): number {
  assert(typeof a !== "symbol", "byRank takes a plain a");
  assert(a.value !== null && b.value !== null, "only ranked entries are sorted");
  return (a.rank ?? 0) - (b.rank ?? 0);
}

function textItems(items: string[]): HTMLElement[] {
  assert(Array.isArray(items), "items are a list");
  const out: HTMLElement[] = [];
  for (const t of items) out.push(h("li", { text: t }));
  assert(out.length === items.length, "every item was built");
  return out;
}

function renderCompare(state: AppState, d: Derived): void {
  assert(typeof globalThis === "object", "renderCompare runs with a global scope");
  assert(typeof state !== "symbol", "renderCompare takes a plain state");
  const c = d.compare;
  const dirText = c.metric.direction === "lower" ? "lower is better" : c.metric.direction === "higher" ? "higher is better" : "no direction: the values are compared, not ranked";
  const entries: Compare["entries"] = [], excluded: Compare["entries"] = [];
  for (const e of c.entries) (e.value !== null ? entries : excluded).push(e);
  entries.sort(byRank);
  assert(entries.length + excluded.length === c.entries.length, "every entry is ranked or excluded");
  put($("case"), h("article", { class: "card" },
    h("h3", { text: c.title }),
    h("p", { text: c.question }),
    dl([["Goal", c.goal], ["Inputs", h("ul", null, textItems(c.inputs))],
      ["Admissible hypotheses", c.hypotheses.join("; ")], ["Target", c.target],
      ["Metric", `${c.metric.name} (${c.metric.unit}); ${dirText}`], ["Evidence cutoff", `${c.cutoff}; evaluated ${c.evaluated}`]]),
    h("p", { class: "callout", text: "Calculated guarantees: each value comes from the cited formula and the inputs above. They are not published empirical measurements." }),
    compareTable(c, entries),
    excluded.length ? [h("h4", { text: "Excluded results" }), h("ul", null, excluded.map(excludedItem))] : null,
    h("p", { class: "note", text: `Dominance: ${c.dominance}.${c.note ? ` ${c.note}` : ""} The rank uses only this metric on these inputs; the hypotheses and the inputs each result needs are the trade-off.` }),
    compareChart(c, entries)));
  renderPinned(state, d);
}

function hypothesesOf(i: number): HTMLElement | null {
  if (i < 0) return null;
  const x = detailOf(i);
  const src = findEvidence(x.evs, "source statement");
  assert(Array.isArray(x.evs), "evidence is a list");
  return h("details", { class: "hyps" }, h("summary", { text: "Hypotheses" }),
    x.sig ? [h("p", { class: "note", text: `Lean, explicit: ${x.hyps!.length ? x.hyps!.join("; ") : "none"}. Typeclasses: ${x.cls!.join(", ") || "none"}.` }), h("code", { text: x.concl ?? "" })]
      : src ? prose(src.claim) : h("p", { class: "note", text: "No statement text in the snapshot." }));
}

type LogScale = { lo: number, hi: number, W: number, l: number, r: number };

function logX(v: number, s: LogScale): number {
  assert(s.hi > s.lo, "the log range is not empty");
  assert(s.W > s.l + s.r, "the chart is wider than its margins");
  return s.l + ((Math.log10(v) - s.lo) / (s.hi - s.lo)) * (s.W - s.l - s.r);
}

function logTicks(grid: SVGElement, tick: SVGElement, s: LogScale, y1: number, y2: number): void {
  assert(s.hi > s.lo, "the log range is not empty");
  assert(y2 > y1, "the grid has a height");
  for (let p = s.lo; p <= s.hi; p++) {
    grid.append(svg("line", { x1: logX(10 ** p, s), x2: logX(10 ** p, s), y1, y2 }));
    tick.append(svg("text", { x: logX(10 ** p, s), y: 14, "text-anchor": "middle" }, `1e${p}`));
  }
}

function compareBars(out: SVGElement, c: Compare, entries: Compare["entries"], s: LogScale, P: { l: number, t: number }, rowH: number): void {
  assert(entries.length > 0, "a chart has bars");
  assert(rowH > 12, "a bar row is taller than its padding");
  for (const [k, e] of entries.entries()) {
    const y = P.t + k * rowH;
    out.append(svg("text", { x: P.l - 8, y: y + 18, "text-anchor": "end" }, e.name.slice(0, 28)),
      svg("rect", { class: e.result === c.best ? "bar hl-fill" : "bar", x: P.l, y: y + 6, width: Math.max(1, logX(e.value!, s) - P.l), height: rowH - 12 }),
      svg("text", { class: "direct-label", x: logX(e.value!, s) + 6, y: y + 18 }, e.text ?? undefined));
  }
}

function allPositive(entries: Compare["entries"]): boolean {
  assert(Array.isArray(entries), "entries are a list");
  for (const e of entries) if (!(e.value! > 0)) return false;
  return true;
}

function chartValues(c: Compare, entries: Compare["entries"]): number[] {
  assert(typeof c !== "symbol", "chartValues takes a plain c");
  assert(entries.length > 0, "a chart has entries");
  const all: number[] = [];
  for (const e of entries) all.push(e.value!);
  if (c.reference) all.push(c.reference.value);
  return all;
}

function compareChart(c: Compare, entries: Compare["entries"]): HTMLElement | null {
  if (c.metric.direction === "none" || !entries.length || !allPositive(entries)) return null;
  const W = 640, rowH = 28, P = { l: 200, r: 70, t: 22, b: 10 };
  const H = P.t + P.b + rowH * (entries.length + (c.reference ? 1 : 0));
  const all = chartValues(c, entries);
  const lo = Math.floor(Math.log10(Math.min(...all))), hi = Math.max(lo + 1, Math.ceil(Math.log10(Math.max(...all))));
  assert(hi > lo, "the log range is not empty");
  const scale: LogScale = { lo, hi, W, l: P.l, r: P.r };
  const out = svg("svg", { class: "chart", viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": `${c.metric.name} for each result on a log scale; the table above gives the same values` });
  const grid = svg("g", { class: "grid" }), tick = svg("g", { class: "tick" });
  logTicks(grid, tick, scale, P.t, H - P.b);
  out.append(grid, tick);
  compareBars(out, c, entries, scale, P, rowH);
  if (c.reference) {
    const x = logX(c.reference.value, scale);
    out.append(svg("line", { class: "ref", x1: x, x2: x, y1: P.t, y2: H - P.b }), svg("text", { class: "direct-label", x: x + 4, y: H - P.b - 8 }, `exact ${c.reference.text}`));
  }
  return h("figure", null, h("div", { class: "card" }, out), h("figcaption", { text: `${c.metric.name}, log scale (${c.metric.direction} is better)` }));
}

function numCell(text: string): HTMLElement {
  assert(typeof text !== "symbol", "numCell takes a plain text");
  assert(typeof text === "string", "a number cell holds text");
  return h("td", { class: "num", text });
}

function pinnedRow(p: Derived["pinned"][number]): HTMLElement {
  assert(typeof p !== "symbol", "pinnedRow takes a plain p");
  assert(Array.isArray(p.scores), "a pinned row has scores");
  return h("tr", null,
    h("th", { scope: "row" }, openBtn(p.id, p.name, { view: "catalog" })),
    h("td", { class: "num", text: p.score === null ? `unknown (${num(p.lo, 2)} to ${num(p.hi, 2)})` : fmt(p.score) }),
    p.scores.map(numCell),
    h("td", { text: p.conf }), h("td", { text: p.consistency }), h("td", { text: p.level }), h("td", { text: p.effort.join("/") }),
    h("td", { text: p.formal ? p.decl : "no" }), h("td", null, hypothesesOf(p.i)),
    h("td", null, actionBtn("Unpin", later(togglePin, p.id))));
}

function renderPinned(_state: AppState, d: Derived): void {
  assert(typeof _state !== "symbol", "renderPinned takes a plain _state");
  assert(Array.isArray(d.pinned), "pinned results are a list");
  if (!d.pinned.length) {
    put($("pinned"), h("p", { class: "note", text: "No result is pinned. Use Pin on a result page or a recommendation to compare results side by side here." }));
    return;
  }
  const head = ["Result", "Aggregate", ...Model.COMPONENT_NAMES, "Confidence", "Consistency", "Level", "Effort u/a/p", "Formal", "Hypotheses", ""];
  put($("pinned"), h("div", { class: "table-scroll" }, h("table", { class: "data" },
    h("thead", null, headRow(head)),
    h("tbody", null, d.pinned.map(pinnedRow)))));
}

function stepItem(st: Surface["path"]["steps"][number], target: Surface["path"]["steps"][number] | undefined, state: AppState): HTMLElement {
  assert(typeof st !== "symbol", "stepItem takes a plain st");
  assert(st.id.length > 0, "a path step has an id");
  return h("li", { class: st === target ? "target" : null },
    openBtn(st.id, st.name), ` (${Model.LEVEL_NAMES[Model.LEVELS.indexOf(st.level!)]} level, ${Model.bandLabel(st.band)}${st.cycle ? ", in a prerequisite cycle" : ""}) `,
    toggleKnownBtn(st.id, state));
}

function cyclesText(cycles: string[][]): string {
  assert(typeof cycles !== "symbol", "cyclesText takes a plain cycles");
  assert(Array.isArray(cycles), "cycles are a list");
  const out: string[] = [];
  for (const c of cycles) {
    const names: string[] = [];
    for (const id of c) names.push(IX.rows[rowOf(id)]!.n);
    out.push(names.join(" and "));
  }
  return out.join("; ");
}

function stepItems(steps: Surface["path"]["steps"], state: AppState): HTMLElement[] {
  assert(typeof steps !== "symbol", "stepItems takes a plain steps");
  assert(steps.length > 0, "a path has steps");
  const target = steps[steps.length - 1];
  const out: HTMLElement[] = [];
  for (const st of steps) out.push(stepItem(st, target, state));
  return out;
}

function pathBlock(s: Surface, state: AppState): Kid[] {
  assert(typeof s !== "symbol", "pathBlock takes a plain s");
  const p = s.path;
  assert(p.steps.length > 0, "a path has steps");
  return [
    h("p", { class: "note", text: `The path to ${s.name} at the ${state.depth} depth: each prerequisite comes before the results that need it. It stops at results you know (${p.knownStops.length}). Edges with a formal reference in mathlib (supported): ${p.supported}; edges judged only (uncertain): ${p.uncertain}. This is not a guaranteed curriculum, and it gives no minimum study time.` }),
    p.cycles.length ? h("p", { class: "callout", text: `Cycle in the judged prerequisites: ${cyclesText(p.cycles)}. The path keeps every result of the cycle; study them together.` }) : null,
    h("ol", { class: "path" }, stepItems(p.steps, state)),
    p.knownStops.length ? h("p", { class: "note" }, "Known prerequisites (the path stops here): ", commaList(p.knownStops, openBtn)) : null,
    DET[s.i]!.cn.length ? h("p", { class: "note", text: `Prerequisite concepts that are not catalog results: ${DET[s.i]!.cn.join(", ")}.` }) : null,
  ];
}

function renderConnections(state: AppState, d: Derived): void {
  assert(typeof state !== "symbol", "renderConnections takes a plain state");
  const s = d.selected;
  const pick = $<HTMLInputElement>("pick");
  assert(typeof s.name === "string", "the selection has a name");
  if (document.activeElement !== pick) pick.value = s.name;
  put($("path"), ...pathBlock(s, state));
  drawGraph(s);
  put($("relations"), h("h3", { text: `Relations of ${s.name}` }), relationList(s.relations));
}

function onGraphKey(go: () => void): (ev: KeyboardEvent) => void {
  assert(typeof go !== "symbol", "onGraphKey takes a plain go");
  assert(typeof go === "function", "a graph key handler runs an action");
  return (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); go(); } };
}

function graphNode(e: { type: string, phrase: string, name: string, other: string }, k: number, count: number, C: number, R: number): SVGElement[] {
  assert(typeof e !== "symbol", "graphNode takes a plain e");
  assert(count > 0 && k < count, "a node is within the shown count");
  const ang = (2 * Math.PI * k) / Math.max(1, count) - Math.PI / 2;
  const x = C + R * Math.cos(ang), y = C + R * Math.sin(ang);
  const formalRel = e.type === "proof-dependency" || e.type === "signature-reference";
  const edge = svg("line", { class: formalRel ? "edge formal" : e.type === "prerequisite" ? "edge pre" : "edge", x1: C, y1: C, x2: x.toFixed(1), y2: y.toFixed(1) });
  const node = svg("g", { class: "node", tabindex: 0, role: "button", "aria-label": `${e.phrase} ${e.name}` });
  node.append(svg("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 5 }), svg("text", { x: (x + (Math.cos(ang) >= 0 ? 8 : -8)).toFixed(1), y: (y + 4).toFixed(1), "text-anchor": Math.cos(ang) >= 0 ? "start" : "end" }, e.name.length > 20 ? `${e.name.slice(0, 19)}…` : e.name));
  const go = setOn({ sel: e.other });
  node.addEventListener("click", go);
  node.addEventListener("keydown", onGraphKey(go));
  return [edge, node];
}

type GraphItem = Surface["relations"][string]["items"][number] & { type: string };

function graphItems(s: Surface): { shown: GraphItem[], total: number } {
  assert(typeof s !== "symbol", "graphItems takes a plain s");
  const items: GraphItem[] = [], shown: GraphItem[] = [];
  const all = new Set<string>(), seen = new Set<string>();
  for (const t of Model.REL_ORDER) {
    const list = s.relations[t]?.items ?? [];
    for (const e of list.slice(0, 6)) items.push({ ...e, type: t });
    for (const e of list) all.add(e.other);
  }
  for (const e of items) if (!seen.has(e.other)) { seen.add(e.other); shown.push(e); }
  assert(shown.length <= all.size, "shown items are distinct relations");
  return { shown: shown.slice(0, 36), total: all.size };
}

function drawGraph(s: Surface): void {
  assert(typeof globalThis === "object", "drawGraph runs with a global scope");
  assert(typeof s !== "symbol", "drawGraph takes a plain s");
  const g = $("graph");
  const W = 420, C = W / 2, R = 120;
  const { shown, total } = graphItems(s);
  assert(shown.length <= total, "shown items are part of the relations");
  const kids: Node[] = [];
  for (const [k, e] of shown.entries()) kids.push(...graphNode(e, k, shown.length, C, R));
  kids.push(svg("circle", { class: "hl", cx: C, cy: C, r: 8 }), svg("text", { class: "direct-label", x: C, y: C + 24, "text-anchor": "middle" }, s.name.slice(0, 32)));
  kids.push(svg("text", { class: "tick", x: 6, y: W - 8 }, shown.length < total ? `${shown.length} of ${total} shown` : `${shown.length} related`));
  kids.push(svg("text", { class: "tick", x: W - 6, y: W - 8, "text-anchor": "end" }, "thick: formal; dashed: prerequisite"));
  put(g, ...kids);
}

function fieldsIntro(f: Model.FieldsView): Kid[] {
  assert(typeof f !== "symbol", "fieldsIntro takes a plain f");
  assert(typeof f.label === "string", "a field view has a label");
  const parts: Kid[] = [h("h3", { text: f.label }), h("p", { class: "note", text: `Unit: ${f.unit}. ${f.basis} ${f.tags}` }),
    h("p", { class: "note", text: `Taxonomy ${D.snapshot.taxonomy_version}; classification by the judge under ${D.rubric.version} and the use rule te-use-rule/1. A share change describes this evidence corpus, not a proven change in mathematical importance.` })];
  if (f.note) parts.push(h("p", { class: "callout", text: f.note }));
  return parts;
}

function yearRow(f: Series, y: number, j: number): string[] {
  assert(typeof f !== "symbol", "yearRow takes a plain f");
  assert(j < f.total.length, "a year has a total");
  const cells: string[] = [];
  for (const c of f.keys.keys()) cells.push(f.shares[j] ? `${num(f.shares[j][c], 1)}% (${num(f.counts[j]![c], 2)})` : "no data");
  return [String(y), String(num(f.total[j], 2)), ...cells];
}

function fieldsHeat(f: Model.FieldsView): Kid[] {
  assert(typeof f !== "symbol", "fieldsHeat takes a plain f");
  assert(f.years !== undefined && f.counts !== undefined, "a heat view has years and counts");
  const series = f as Series;
  const rows: string[][] = [];
  for (const [j, y] of series.years.entries()) rows.push(yearRow(series, y, j));
  return [h("p", { class: "note", text: `Records without a year: ${f.undated} (totalled apart, not in any year). Years with no record show no data, not 0%.` }),
    heatmap(series), markers(),
    h("details", null, h("summary", { text: "Table: share (and count) per year" }), table(["Year", "Total", ...series.keys], rows))];
}

function barRow(b: NonNullable<Model.FieldsView["bars"]>[number]): string[] {
  assert(typeof b !== "symbol", "barRow takes a plain b");
  assert(typeof b.key === "string", "a bar has a key");
  return [b.key, num(b.results, 2), num(b.formal, 2), b.share === null ? "no data" : `${b.share}%`, num(b.dependents, 2)];
}

function fieldsBars(f: Model.FieldsView): Kid[] {
  assert(typeof f !== "symbol", "fieldsBars takes a plain f");
  assert(f.bars !== undefined, "a bars view has bars");
  return [h("p", { class: "note", text: f.note ?? "" }),
    table(["Category", "Named results", "Linked to mathlib", "Formal share", "Direct dependents of the linked declarations"], f.bars!.map(barRow))];
}

function onCompareChange(e: Event): void {
  assert(typeof e !== "symbol", "onCompareChange takes a plain e");
  assert(e.target instanceof HTMLSelectElement, "the comparison picker is a select");
  app.set({ cmp: e.target.value });
}

function caseOptions(state: AppState): HTMLElement[] {
  const values = Model.FIELDS.cmp!.values ?? [];
  assert(Array.isArray(values), "the comparison cases are a list");
  const out: HTMLElement[] = [];
  for (const v of values) {
    assert(v.length > 0, "a case has an id");
    out.push(h("option", { value: v, selected: v === state.cmp, text: v }));
  }
  return out;
}

function stepRow(s: NonNullable<Model.FieldsView["steps"]>[number]): Kid[] {
  assert(typeof s !== "symbol", "stepRow takes a plain s");
  assert(Number.isFinite(s.year), "a step has a year");
  return [String(s.year), s.text, s.by];
}

function fieldsSteps(f: Model.FieldsView, state: AppState): Kid[] {
  assert(typeof f !== "symbol", "fieldsSteps takes a plain f");
  assert(f.steps !== undefined, "a steps view has steps");
  const parts: Kid[] = [];
  if (f.steps!.length) {
    parts.push(stepChart(f as Steps));
    parts.push(table(["Year", "Best guarantee", "From"], f.steps!.map(stepRow)));
  }
  parts.push(h("p", { class: "note", text: `Without a dated original publication (not on the timeline): ${f.undatedEntries!.join(", ") || "none"}.` }));
  parts.push(h("label", { class: "field" }, "Comparison case ", h("select", { onchange: onCompareChange }, caseOptions(state))));
  return parts;
}

function changeRow(c: NonNullable<Model.FieldsView["changes"]>[number]): Kid[] {
  assert(typeof c !== "symbol", "changeRow takes a plain c");
  assert(Array.isArray(c.components), "a change lists components");
  return [openBtn(c.id, c.name, { view: "catalog" }), c.first, c.second, c.components.join(", ") || "none", c.consistency];
}

function fieldsChanges(f: Model.FieldsView): Kid[] {
  assert(typeof f !== "symbol", "fieldsChanges takes a plain f");
  assert(f.changes !== undefined, "a changes view has changes");
  return [table(["Result", "First assessment", "Second assessment", "Changed components", "Consistency"], f.changes!.map(changeRow)),
    h("p", { class: "note", text: f.note })];
}

function renderFields(state: AppState, d: Derived): void {
  assert(typeof globalThis === "object", "renderFields runs with a global scope");
  assert(typeof state !== "symbol", "renderFields takes a plain state");
  const f: Model.FieldsView = d.fields;
  const parts = fieldsIntro(f);
  assert(parts.length >= 3, "the intro has a heading and two notes");
  if (f.years && f.counts) parts.push(...fieldsHeat(f));
  else if (f.bars) parts.push(...fieldsBars(f));
  else if (f.steps) parts.push(...fieldsSteps(f, state));
  else if (f.changes) parts.push(...fieldsChanges(f));
  put($("history"), ...parts);
}

function heatCell(f: Series, y: number, j: number, c: number, geo: { x: number, cw: number, top: number, cellH: number }): SVGElement {
  assert(typeof f !== "symbol", "heatCell takes a plain f");
  const share = f.shares[j]?.[c];
  const has = share !== undefined && share !== null;
  assert(c < f.keys.length, "a cell has a category");
  const cell = svg("rect", { class: has ? "cell" : "cell nodata", x: (geo.x + 0.5).toFixed(1), y: geo.top + c * geo.cellH + 1, width: Math.max(1, geo.cw - 1).toFixed(1), height: geo.cellH - 2 });
  if (has) cell.setAttribute("fill-opacity", String(Math.min(1, 0.06 + share / 60)));
  cell.append(svg("title", {}, `${y}, ${f.keys[c]}: ${has ? `${share}% (${num(f.counts[j]![c], 2)})` : "no data"}`));
  return cell;
}

function heatYear(out: SVGElement, f: Series, y: number, j: number, geo: { L: number, cw: number, top: number, cellH: number, H: number, maxT: number }): void {
  assert(typeof out !== "symbol", "heatYear takes a plain out");
  const x = geo.L + j * geo.cw;
  const bh = (f.total[j]! / geo.maxT) * 44;
  assert(geo.maxT >= 1, "the total scale is at least one");
  out.append(svg("rect", { class: "bar", x: (x + 1).toFixed(1), y: (geo.top - 6 - bh).toFixed(1), width: Math.max(1, geo.cw - 2).toFixed(1), height: bh.toFixed(1) }));
  if (j % Math.ceil(f.years.length / 8) === 0 || j === f.years.length - 1) out.append(svg("text", { class: "tick", x: (x + geo.cw / 2).toFixed(1), y: geo.H - 6, "text-anchor": "middle" }, String(y)));
  for (const c of f.keys.keys()) out.append(heatCell(f, y, j, c, { x, cw: geo.cw, top: geo.top, cellH: geo.cellH }));
}

function heatmap(f: Series): SVGElement {
  assert(typeof f !== "symbol", "heatmap takes a plain f");
  const box = $("history");
  const W = Math.max(300, Math.round(box.getBoundingClientRect().width) || 640);
  const L = 110, top = 70, cellH = 22, H = top + cellH * f.keys.length + 24;
  const cw = (W - L - 8) / f.years.length;
  assert(f.years.length > 0, "a heat map has years");
  const out = svg("svg", { class: "chart heat", viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": `${f.label} per year and category; the table below gives the same values` });
  const maxT = Math.max(1, ...f.total);
  out.append(svg("text", { class: "axis-title", x: 0, y: 12 }, `Total per year (max ${num(maxT, 0)})`));
  for (const [j, y] of f.years.entries()) heatYear(out, f, y, j, { L, cw, top, cellH, H, maxT });
  for (const [c, k] of f.keys.entries()) out.append(svg("text", { class: "tick", x: L - 6, y: top + c * cellH + 15, "text-anchor": "end" }, k.slice(0, 16)));
  return out;
}

function markers(): HTMLElement {
  assert(typeof document === "object", "markers runs in a page");
  const s = D.sources;
  assert(s.mathlib.commit !== undefined, "the sources name a mathlib commit");
  return h("ul", { class: "marks" },
    h("li", { text: `TheoremSearch dataset revision ${String(s.theoremsearch.revision).slice(0, 12)} (${s.theoremsearch.last_modified}): the only source of use records and paper activity. Coverage before about 2000 is thin, so early shares rest on few papers.` }),
    h("li", { text: `arXiv taxonomy ${s.taxonomy.version}: one fixed taxonomy applied to every year (retrospective classification). Aliases such as cs.NA to math.NA are resolved first.` }),
    h("li", { text: `mathlib ${String(s.mathlib.commit).slice(0, 12)} and nLab ${String(s.nlab.commit).slice(0, 12)}: one snapshot, with no earlier snapshot to compare. Later snapshots add their source changes here.` }));
}

type StepGeo = { y0: number, y1: number, lo: number, hi: number, W: number, H: number, P: Margin };

function stepX(y: number, g: StepGeo): number {
  assert(typeof y !== "symbol", "stepX takes a plain y");
  assert(g.y1 > g.y0, "the year axis is not empty");
  return g.P.l + ((y - g.y0) / (g.y1 - g.y0)) * (g.W - g.P.l - g.P.r);
}

function stepY(v: number, g: StepGeo): number {
  assert(typeof v !== "symbol", "stepY takes a plain v");
  assert(g.hi > g.lo, "the value axis is not empty");
  return g.P.t + (1 - (Math.log10(v) - g.lo) / (g.hi - g.lo)) * (g.H - g.P.t - g.P.b);
}

function stepPath(f: Steps, g: StepGeo): string {
  assert(typeof f !== "symbol", "stepPath takes a plain f");
  assert(f.steps.length > 0, "a step path has steps");
  let d = "";
  for (const [k, s] of f.steps.entries()) d += k ? `H${stepX(s.year, g).toFixed(1)}V${stepY(s.value!, g).toFixed(1)}` : `M${stepX(s.year, g).toFixed(1)} ${stepY(s.value!, g).toFixed(1)}`;
  return `${d}H${stepX(g.y1, g).toFixed(1)}`;
}

function positiveValues(f: Steps): number[] {
  assert(typeof f !== "symbol", "positiveValues takes a plain f");
  assert(Array.isArray(f.steps), "steps are a list");
  const vals: number[] = [];
  for (const s of f.steps) if (s.value !== null && s.value > 0) vals.push(s.value);
  return vals;
}

function stepChart(f: Steps): SVGElement | null {
  const W = 640, H = 220, P = { l: 56, r: 16, t: 16, b: 28 };
  const vals = positiveValues(f);
  if (!vals.length) return null;
  const y0 = f.steps[0]!.year, y1 = Math.max(y0 + 1, f.steps[f.steps.length - 1]!.year + 5);
  const lo = Math.floor(Math.log10(Math.min(...vals))), hi = Math.max(lo + 1, Math.ceil(Math.log10(Math.max(...vals))));
  assert(y1 > y0 && hi > lo, "the axes are not empty");
  const geo: StepGeo = { y0, y1, lo, hi, W, H, P };
  const d = stepPath(f, geo);
  const out = svg("svg", { class: "chart", viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": `Best calculated guarantee by year, log scale; the table gives the same values` });
  const tick = svg("g", { class: "tick" });
  for (let p = lo; p <= hi; p++) tick.append(svg("text", { x: P.l - 6, y: stepY(10 ** p, geo) + 4, "text-anchor": "end" }, `1e${p}`));
  tick.append(svg("text", { x: P.l, y: H - 8 }, String(y0)), svg("text", { x: W - P.r, y: H - 8, "text-anchor": "end" }, String(y1)));
  out.append(tick, svg("path", { class: "series", d }));
  for (const s of f.steps) out.append(svg("text", { class: "direct-label", x: stepX(s.year, geo) + 4, y: stepY(s.value!, geo) - 6 }, `${s.year}: ${s.text}`));
  return out;
}

function conceptScore(a: Agg): string {
  assert(typeof a !== "symbol", "conceptScore takes a plain a");
  assert(a.lo <= a.hi, "an interval runs low to high");
  return a.v !== null ? fmt(a.v) : a.missing[0] === "weights" ? "unknown" : `${num(a.lo, 0)}-${num(a.hi, 0)}`;
}

function conceptRow(k: number, m: RowModel): HTMLElement {
  assert(typeof k !== "symbol", "conceptRow takes a plain k");
  const i = m.order[k]!;
  const r = CX.rows[i]!, t = CX.texts[i]!;
  assert(r !== undefined && t !== undefined, "an ordered concept exists");
  const score = conceptScore(aggregateOf(CX.scores[i]!, m.weights, m.ok));
  const chosen = r.id === m.sel;
  return h("tr", { class: chosen ? "sel" : null, "aria-rowindex": k + 2, "aria-selected": chosen ? "true" : null },
    h("th", { scope: "row", class: "name" },
      h("button", { type: "button", class: "link", onclick: later(selectConceptScroll, r.id) }, r.n),
      h("span", { class: "preview", text: String(t.def ?? "").replace(/\$|\\(?=[a-zA-Z])/g, "").replace(/\s+/g, " ").slice(0, 160) })),
    h("td", { text: `${r.k}${r.j === 2 ? "" : " (light)"}` }), h("td", { class: "num", text: score }),
    scoreCells(CX.scores[i]!),
    h("td", { text: r.lv === null ? "" : Model.LEVEL_NAMES[r.lv] }),
    h("td", { class: "num", text: r.ap === null ? "not counted" : String(r.ap) }), h("td", { class: "num", text: String(r.rx.length) }),
    h("td", { class: "num", text: r.nb === null ? "" : String(r.nb) }),
    h("td", { text: fieldNames(r.cat) }));
}

function selectConceptScroll(id: string): void {
  assert(id.length > 0, "a concept selection has an id");
  assert(app !== undefined, "the app exists when a concept is selected");
  app.set({ csel: id });
  scrollToId("concept");
}

function scoreCells(values: number[]): HTMLElement[] {
  assert(typeof values !== "symbol", "scoreCells takes a plain values");
  assert(Array.isArray(values), "scores are a list");
  const out: HTMLElement[] = [];
  for (const v of values) out.push(h("td", { class: "num", text: Model.scoreText(v) }));
  return out;
}

function drawConceptRows(): void {
  assert(typeof document === "object", "drawConceptRows runs in a page");
  const wrap = $("concept-wrap");
  const m = conceptModel;
  const { first, last } = viewWindow(wrap, m.order.length);
  const rows = [spacer(15, first)];
  for (let k = first; k < last; k++) rows.push(conceptRow(k, m));
  rows.push(spacer(15, m.order.length - last));
  assert(rows.length === last - first + 2, "the concept window has its rows and two spacers");
  put($("concept-body"), ...rows);
}

function sumValues(rec: Record<string, number>): number {
  assert(typeof rec === "object" && rec !== null, "values come from an object");
  let n = 0;
  for (const v of Object.values(rec)) n += v;
  assert(Number.isFinite(n), "the sum is finite");
  return n;
}

function conceptsIntro(): string {
  assert(typeof document === "object", "conceptsIntro runs in a page");
  const cov = D.coverage.concepts;
  assert(cov.catalog >= 0 && cov.universe >= cov.catalog, "the universe covers the catalog");
  return `${cov.catalog.toLocaleString("en")} concepts from a universe of ${cov.universe.toLocaleString("en")} candidate names (nLab pages, mathlib classes and structures, and the key concepts of the catalog results), merged by name. The full judge assessed ${cov.full}; the light judge assessed the rest and left out ${sumValues(cov.dropped).toLocaleString("en")} that are not concepts (${pairsText(cov.dropped)}).`;
}

function renderConcepts(state: AppState, d: Derived): void {
  const c = d.concepts!;
  assert(c !== undefined, "the concepts view has data");
  $("concepts-intro").textContent = conceptsIntro();
  for (const key of ["cq", "ctag"] as const) { const el = $<HTMLInputElement>(key); if (document.activeElement !== el) el.value = state[key]; }
  $("concept-count").textContent = `${c.counts.shown.toLocaleString("en")} of ${c.counts.concepts.toLocaleString("en")} concepts shown (${c.counts.shownUnknown.toLocaleString("en")} with an unknown aggregate, shown as an interval).`;
  put($("concept-chips"), ...c.filters.map(filterChip));
  $<HTMLButtonElement>("clear-concept-filters").disabled = c.filters.length === 0;
  $("concept-table").setAttribute("aria-rowcount", String(c.order.length + 1));
  conceptModel = { order: c.order, weights: c.weights, ok: c.weightsOk, sel: c.selected.id };
  assert(conceptModel.order === c.order, "the concept model follows the derived order");
  drawConceptRows();
  renderConcept(state, c);
}

function moreText(total: number, shown: number): string {
  assert(typeof total !== "symbol", "moreText takes a plain total");
  assert(total >= shown, "the total covers the shown items");
  return total > shown ? ` and ${total - shown} more` : "";
}

function knownConceptBtn(p: { id: string, name: string, known: boolean }): Kid {
  assert(typeof p !== "symbol", "knownConceptBtn takes a plain p");
  assert(typeof p.id === "string", "a prerequisite has an id");
  return [conceptBtn(p.id, p.name), p.known ? " (known)" : ""];
}

function conceptRefBtn(p: Ref): HTMLElement {
  assert(typeof p !== "symbol", "conceptRefBtn takes a plain p");
  assert(typeof p.id === "string", "a concept reference has an id");
  return conceptBtn(p.id, p.name);
}

function catalogRefBtn(r: Ref): HTMLElement {
  assert(typeof r !== "symbol", "catalogRefBtn takes a plain r");
  assert(typeof r.id === "string", "a result reference has an id");
  return openBtn(r.id, r.name, { view: "catalog" });
}

function conceptFacts(s: ConceptsD["selected"]): [string, Kid][] {
  assert(typeof s !== "symbol", "conceptFacts takes a plain s");
  assert(Array.isArray(s.prerequisites), "prerequisites are a list");
  return [["Prerequisite concepts", s.prerequisites.length ? [commaList(s.prerequisites, knownConceptBtn), h("span", { class: "note", text: ` (${s.prerequisiteBasis})` })] : "none recorded"],
    ["Concepts that need it", s.neededByCount ? [commaList(s.neededBy, conceptRefBtn), moreText(s.neededByCount, s.neededBy.length)] : "none recorded"],
    ["Catalog results that name it", s.resultCount ? [commaList(s.results, catalogRefBtn), moreText(s.resultCount, s.results.length)] : "none"],
    ["arXiv papers that name it (titles and abstracts, to 2020)", s.papers === null ? "not counted: its name is not a safe search phrase" : `${s.papers.toLocaleString("en")}${s.phrases.length ? ` (phrases: ${s.phrases.join("; ")})` : ""}${s.ambiguous ? "; some phrases have other senses, so this is an upper bound" : ""}`],
    ["nLab page", s.nlab ? [h("a", { href: `https://ncatlab.org/nlab/show/${encodeURIComponent(s.nlab.page).replace(/%20/g, "+")}`, rel: "noopener", text: `${s.nlab.page} (online)` }), `; ${s.nlab.backlinks} other pages link to it`] : "none"],
    ["nLab Idea passage (quoted)", s.nlab?.idea ? prose(s.nlab.idea) : null],
    ["mathlib declaration", s.mathlib ? [h("code", { text: s.mathlib.decl }), s.mathlib.verified ? `; ${s.mathlib.module}, line ${s.mathlib.line}; ${s.mathlib.files} files mention it (textual, tc-decl-text/1)` : "; named by the judge, not found in the textual declaration index (it may be in Lean core)"] : "none"],
    ["mathlib doc comment (quoted)", s.mathlib?.doc ?? null],
    ["Effort bands (understand / apply / prove)", bandLabels(s.effort)]];
}

function conceptHead(s: ConceptsD["selected"], state: AppState, depth: number): Kid[] {
  assert(typeof s !== "symbol", "conceptHead takes a plain s");
  assert(depth >= 0, "the depth is an index");
  return [
    h("p", { class: "eyebrow" }, h("span", { text: s.kind }), h("span", { text: s.id }), h("span", { text: s.level ? `${Model.LEVEL_NAMES[Model.LEVELS.indexOf(s.level)]} level` : "level unknown" }), h("span", { text: `${s.assessment} assessment` })),
    h("h2", { id: "concept-name", text: s.name }),
    s.aliases.length ? h("p", { class: "note", text: `Also called: ${s.aliases.join("; ")}.` }) : null,
    s.definition ? h("figure", { class: "inset" }, prose(s.definition), h("figcaption", { class: "note", text: s.definitionBasis === "judge" ? "Definition written by the judge (tc-judge-prompt/1)." : `${s.definitionBasis}.` })) : h("p", { class: "note", text: "No definition text is in the snapshot for this concept." }),
    h("p", { class: "note", text: `arXiv categories (judged): ${s.cats.join(", ") || "unclassified"}.` }),
    h("div", { class: "actions" },
      actionBtn("Show its prerequisite tree", setOn({ view: "tree", troot: s.id })),
      actionBtn("Show its popularity by tag", setOn({ view: "popularity", pkind: "concepts", psel: s.id })),
      actionBtn(s.known ? "Unmark known" : `Mark known (${state.depth})`, later(setKnown, s.id, s.known ? null : depth))),
  ];
}

function renderConcept(state: AppState, c: ConceptsD): void {
  assert(typeof state !== "symbol", "renderConcept takes a plain state");
  const s = c.selected;
  const R = D.concept_rubric;
  const depth = Model.DEPTHS.indexOf(state.depth);
  assert(R.components.length >= Model.CONCEPT_COMPONENTS.length, "the concept rubric has every component");
  const extras: string[][] = [];
  for (const j of Model.CONCEPT_COMPONENTS.keys()) extras.push([String(c.weights[j])]);
  const comp = componentRows(CX.scores[s.i]!, R.components.slice(0, Model.CONCEPT_COMPONENTS.length), R.scale, extras);
  put($("concept"),
    ...conceptHead(s, state, depth),
    h("h3", { text: "Scores" }),
    h("p", null, "Aggregate under the active concept weights: ", h("strong", { class: "num", text: fmt(s.score) }),
      s.score === null ? ` (interval ${num(s.lo, 2)} to ${num(s.hi, 2)}; missing: ${s.missing.join(", ")})` : ` (rank ${s.rank} of the scored concepts)`, `. Confidence ${s.conf}.`),
    table(["Component", "Score", "Weight", "Anchor for this score"], comp),
    s.why ? h("p", null, h("strong", { text: "Why: " }), s.why) : null,
    h("p", { class: "note", text: `${R.confidence.note} Judge: ${D.sources.concepts.judge.model}, ${s.assessment === "full" ? "tc-judge-prompt/1" : "tc-judge-light/1"}, rubric ${R.version}.` }),
    h("h3", { text: "Evidence and measurements" }),
    dl(conceptFacts(s)));
}

function nodeNote(n: TreeNodeT): string {
  assert(typeof n !== "symbol", "nodeNote takes a plain n");
  assert(n.name.length > 0, "a tree node has a name");
  return ` ${n.kind}${n.level ? `, ${Model.LEVEL_NAMES[Model.LEVELS.indexOf(n.level)]}` : ""}${n.edge ? `; ${n.edge}` : ""}${n.known ? "; known" : ""}${n.ref ? "; shown above" : ""}${n.cycle ? "; closes a cycle" : ""}${n.more ? `; ${n.more} more below` : ""} `;
}

function treeItem(n: TreeNodeT, below: HTMLElement[], state: AppState): HTMLElement {
  assert(typeof n !== "symbol", "treeItem takes a plain n");
  assert(Array.isArray(below), "children are a list");
  return h("li", { class: n.known ? "known" : null },
    treeBtn(n.id, n.name), h("span", { class: "note", text: nodeNote(n) }),
    toggleKnownBtn(n.id, state),
    below.length ? h("ul", null, below) : null);
}

function studyItem(n: Tree["study"][number], state: AppState): HTMLElement {
  assert(typeof n !== "symbol", "studyItem takes a plain n");
  assert(n.id.length > 0, "a study item has an id");
  return h("li", null, treeBtn(n.id, n.name), h("span", { class: "note", text: ` ${n.kind}${n.level ? `, ${Model.LEVEL_NAMES[Model.LEVELS.indexOf(n.level)]}` : ""}, ${Model.bandLabel(n.band)} ` }),
    toggleKnownBtn(n.id, state));
}

function renderTree(state: AppState, d: Derived): void {
  assert(typeof state !== "symbol", "renderTree takes a plain state");
  const t = d.tree;
  const rootEl = $<HTMLInputElement>("troot");
  if (!t) { put($("tree-outline"), h("p", { class: "note", text: "No tree: the root is not in this snapshot." })); return; }
  if (document.activeElement !== rootEl) rootEl.value = t.root.name;
  $("tree-summary").textContent = `${t.root.name} (${t.root.kind}): ${t.unique} distinct items to depth ${t.depth}${t.truncated ? `, cut at ${Model.TREE_NODES} nodes` : ""}; ${t.studyCount} unknown (${VisualKit.count(t.results, "result")}, ${VisualKit.count(t.concepts, "concept")}). Results need their judged prerequisite results and their key concepts; concepts need their prerequisite concepts. A count after an item is the number of its prerequisites below the depth.`;
  drawTree(t);
  const lis = new Map<TreeNodeT, HTMLElement>();
  for (const { n } of postOrder(t.root)) {
    const below: HTMLElement[] = [];
    for (const c of n.children) below.push(lis.get(c)!);
    lis.set(n, treeItem(n, below, state));
  }
  assert(lis.has(t.root), "the outline reaches the root");
  put($("tree-outline"), h("ul", { class: "outline" }, lis.get(t.root)!));
  const study: HTMLElement[] = [];
  for (const n of t.study) study.push(studyItem(n, state));
  put($("tree-study"), ...study);
}

type LaidNode = { n: TreeNodeT, depth: number, y: number };
type TreeGeo = { colW: number, rowH: number, P: { l: number, t: number }, labelW: number };

function treeX(depth: number, g: TreeGeo): number {
  assert(typeof depth !== "symbol", "treeX takes a plain depth");
  assert(depth >= 0, "a tree depth is not negative");
  return g.P.l + depth * g.colW + 6;
}

function treeY(y: number, g: TreeGeo): number {
  assert(typeof y !== "symbol", "treeY takes a plain y");
  assert(y >= 0, "a tree row is not negative");
  return g.P.t + y * g.rowH + g.rowH / 2;
}

function layoutTree(t: Tree): { nodes: LaidNode[], ys: Map<TreeNodeT, number>, leaf: number } {
  assert(typeof t !== "symbol", "layoutTree takes a plain t");
  const nodes: LaidNode[] = [];
  const ys = new Map<TreeNodeT, number>();
  let leaf = 0;
  for (const { n, depth } of postOrder(t.root)) {
    const y = n.children.length ? (ys.get(n.children[0]!)! + ys.get(n.children[n.children.length - 1]!)!) / 2 : leaf++;
    nodes.push({ n, depth, y });
    ys.set(n, y);
  }
  assert(nodes.length > 0, "a tree has nodes");
  return { nodes, ys, leaf };
}

function treeMark(x: LaidNode, geo: TreeGeo): SVGElement {
  assert(typeof x !== "symbol", "treeMark takes a plain x");
  const g = svg("g", { class: `tnode${x.n.known ? " known" : ""}${x.n.ref ? " ref" : ""}`, tabindex: 0, role: "button", "aria-label": `${x.n.name}, ${x.n.kind}${x.n.known ? ", known" : ""}: root the tree here` });
  const cx = treeX(x.depth, geo), cy = treeY(x.y, geo);
  assert(Number.isFinite(cx) && Number.isFinite(cy), "a mark has a position");
  g.append(x.n.kind === "result" ? svg("rect", { x: cx - 5, y: cy - 5, width: 10, height: 10 }) : svg("circle", { cx, cy, r: 5 }));
  const label = x.n.name.length > 26 ? `${x.n.name.slice(0, 25)}…` : x.n.name;
  g.append(svg("text", { x: cx + 9, y: cy + 4 }, `${label}${x.n.ref ? " ↑" : ""}${x.n.more ? ` +${x.n.more}` : ""}`));
  g.append(svg("title", {}, `${x.n.name} (${x.n.kind})${x.n.edge ? `: ${x.n.edge}` : ""}`));
  const go = setOn({ troot: x.n.id });
  g.addEventListener("click", go);
  g.addEventListener("keydown", onGraphKey(go));
  return g;
}

function treeEdge(x: LaidNode, c: TreeNodeT, ys: Map<TreeNodeT, number>, geo: TreeGeo): SVGElement {
  assert(typeof x !== "symbol", "treeEdge takes a plain x");
  const x1 = treeX(x.depth, geo) + geo.labelW, y1 = treeY(x.y, geo), x2 = treeX(x.depth + 1, geo) - 6, y2 = treeY(ys.get(c)!, geo);
  const mid = (x1 + x2) / 2;
  assert(Number.isFinite(mid), "an edge has a midpoint");
  return svg("path", { class: c.edge && /formal/.test(c.edge) ? "edge formal" : "edge pre", d: `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}` });
}

function drawTree(t: Tree): void {
  assert(typeof t !== "symbol", "drawTree takes a plain t");
  const chart = $("tree-chart");
  const geo: TreeGeo = { colW: 240, rowH: 22, P: { l: 8, t: 14 }, labelW: 186 };
  const { colW, rowH, P } = geo;
  const { nodes, ys, leaf } = layoutTree(t);
  let depth = 0;
  for (const x of nodes) depth = Math.max(depth, x.depth);
  const W = P.l + colW * (depth + 1) + 40, H = P.t * 2 + rowH * Math.max(1, leaf);
  assert(W > 0 && H > 0, "the tree chart has a size");
  chart.setAttribute("viewBox", `0 0 ${W} ${H}`);
  chart.setAttribute("width", String(W));
  chart.setAttribute("height", String(H));
  const edges = svg("g", { class: "tree-edges" }), marks = svg("g", { class: "tree-nodes" });
  for (const x of nodes) {
    for (const c of x.n.children) edges.append(treeEdge(x, c, ys, geo));
    marks.append(treeMark(x, geo));
  }
  put(chart, edges, marks);
}

function tagSummary(t: PopD["tags"][number]): string {
  assert(typeof t !== "symbol", "tagSummary takes a plain t");
  assert(t.papers >= 0, "a tag counts papers");
  return `${t.id} (${t.kind === "cat" ? "category" : t.kind === "arch" ? "archive" : "group"}, ${t.papers.toLocaleString("en")} papers)`;
}

function tagCard(t: PopD["perTag"][number]): HTMLElement {
  assert(typeof t !== "symbol", "tagCard takes a plain t");
  assert(Array.isArray(t.top), "a tag has a top list");
  return h("section", { class: "card" },
    h("h4", { text: `${t.tag}: ${t.name}` }), h("p", { class: "note", text: `${t.papers.toLocaleString("en")} papers` }),
    t.top.length ? h("ol", null, t.top.map(topItem)) : h("p", { class: "note", text: "No item reaches the threshold here." }));
}

function topItem(x: PopD["perTag"][number]["top"][number]): HTMLElement {
  assert(typeof x !== "symbol", "topItem takes a plain x");
  assert(typeof x.id === "string", "a top item has an id");
  return h("li", null, popBtn(x.id, x.name), h("span", { class: "num note", text: ` ${num(x.value, 2)} (${x.count})` }));
}

function matrixRow(r: PopD["matrix"][number]): Kid[] {
  assert(typeof r !== "symbol", "matrixRow takes a plain r");
  assert(Array.isArray(r.values), "a matrix row has values");
  const cells: string[] = [];
  for (const [j, v] of r.values.entries()) cells.push(`${v === null ? "no data" : num(v, 2)} (${r.counts[j]})`);
  return [popBtn(r.id, r.name), ...cells, `${num(r.allRate, 2)} per 10,000 (${r.all})`];
}

function clearPopularity(): void {
  assert(typeof document === "object", "clearPopularity runs in a page");
  for (const id of ["pop-chart", "pop-tags", "pop-trend", "pop-distinct", "pop-table", "pop-trend-table"]) put($(id));
  assert($("pop-chart").childNodes.length === 0, "the popularity chart is empty");
}

function trendRow(tr: NonNullable<PopD["trend"]>, b: number[], k: number): string[] {
  assert(typeof tr !== "symbol", "trendRow takes a plain tr");
  assert(b.length >= 2, "a bin has two years");
  const cells: string[] = [];
  for (const s of tr.series) cells.push(s.rates[k] === null ? "no data" : num(s.rates[k], 2));
  return [b[0] === b[1] ? String(b[0]) : `${b[0]}-${b[1]}`, ...cells];
}

function distinctRow(x: NonNullable<PopD["distinct"]>[number]): string[] {
  assert(typeof x !== "symbol", "distinctRow takes a plain x");
  assert(typeof x.tag === "string", "a distinct category has a tag");
  return [`${x.tag}: ${x.name}`, String(x.count), num(x.rate, 2), x.lift === null ? "unknown" : num(x.lift, 2)];
}

function distinctBlock(p: PopD): HTMLElement {
  assert(typeof p !== "symbol", "distinctBlock takes a plain p");
  assert(p.distinct === undefined || Array.isArray(p.distinct), "distinct categories are a list or absent");
  return p.distinct?.length ? table(["Category", "Papers", "Rate per 10,000", "Lift"], p.distinct.map(distinctRow))
    : h("p", { class: "note", text: `No category has ${Model.LIFT_MIN} or more papers that name it.` });
}

function renderTrend(p: PopD): void {
  assert(typeof p !== "symbol", "renderTrend takes a plain p");
  assert(typeof document === "object", "renderTrend runs in a page");
  const tr = p.trend;
  $("pop-trend-title").textContent = tr ? `Trend: ${tr.name}` : "Trend";
  const psel = $<HTMLInputElement>("psel");
  if (tr && document.activeElement !== psel) psel.value = tr.name;
  if (!tr) { put($("pop-trend")); put($("pop-trend-table")); put($("pop-distinct")); return; }
  drawTrend(tr);
  const tags: string[] = [];
  for (const s of tr.series) tags.push(s.tag);
  const rows: string[][] = [];
  for (const [k, b] of tr.bins.entries()) rows.push(trendRow(tr, b, k));
  put($("pop-trend-table"), table(["Years", ...tags], rows));
  put($("pop-distinct"), distinctBlock(p));
}

function popMethod(p: PopD): string {
  assert(typeof p !== "symbol", "popMethod takes a plain p");
  assert(p.bin >= 1, "a bin spans at least one year");
  return `Method (tc-popularity/1): a paper names an item when one of its phrases occurs as whole words in the paper's title or abstract (the full judge's phrases, or the concept's name and plural when the light judge marked them safe; for results, the te-use-rule/1 name index). A paper counts once per item and once in each of its tags: each listed category (cross-lists included), its archive and its group. Source: ${D.sources.arxiv.scope}; ${D.sources.arxiv.papers.toLocaleString("en")} papers, year bins of ${p.bin} year${p.bin > 1 ? "s" : ""}. Rates with fewer than 100 papers in a bin show no data. A count is evidence of use in abstracts, not of importance.`;
}

function renderPopularity(state: AppState, d: Derived): void {
  assert(typeof state !== "symbol", "renderPopularity takes a plain state");
  const p = d.popularity;
  const tags = $<HTMLInputElement>("ptags");
  assert(typeof state.ptags === "string", "the tags are text");
  if (document.activeElement !== tags) tags.value = state.ptags;
  if (!p || !p.tags.length) {
    $("pop-summary").textContent = "Choose at least one arXiv tag of the pinned taxonomy.";
    clearPopularity();
    return;
  }
  const kindName = p.kind === "concepts" ? "concept" : "result";
  $("pop-summary").textContent = `${p.named.toLocaleString("en")} ${kindName}s are named by at least one of ${p.allPapers.toLocaleString("en")} arXiv papers from ${p.years[0]} to ${p.years[1]}. Tags: ${p.tags.map(tagSummary).join("; ")}.`;
  $("pop-caption").textContent = `The ${p.matrix.length} ${kindName}s with the highest ${p.metric === "lift" ? "lift" : p.metric} in any selected tag: ${p.unit}`;
  drawPopMatrix(p);
  const tagIds: string[] = [];
  for (const t of p.tags) tagIds.push(t.id);
  put($("pop-table"), table([kindName[0]!.toUpperCase() + kindName.slice(1), ...tagIds, "All papers"], p.matrix.map(matrixRow)));
  put($("pop-tags"), ...p.perTag.map(tagCard));
  renderTrend(p);
  $("pop-method").textContent = popMethod(p);
}

function matrixCells(p: PopD, r: PopD["matrix"][number], y: number, L: number, cw: number, max: number[]): SVGElement[] {
  assert(typeof p !== "symbol", "matrixCells takes a plain p");
  const cells: SVGElement[] = [];
  assert(max.length === p.tags.length, "every tag has a maximum");
  for (const [j, v] of r.values.entries()) {
    const cell = svg("rect", { class: v === null ? "cell nodata" : "cell", x: L + j * cw + 1, y: y + 1, width: cw - 2, height: 20 });
    if (v !== null) cell.setAttribute("fill-opacity", String(Math.min(1, 0.06 + 0.94 * (v / max[j]!))));
    cell.append(svg("title", {}, `${r.name} in ${p.tags[j]!.id}: ${v === null ? "no data" : num(v, 2)} (${VisualKit.count(r.counts[j]!, "paper")})`));
    cells.push(cell);
    if (v !== null) cells.push(svg("text", { class: `cell-label${v / max[j]! > 0.55 ? " on-dark" : ""}`, x: L + j * cw + cw / 2, y: y + 15, "text-anchor": "middle" }, num(v, p.metric === "count" ? 0 : 1)));
  }
  return cells;
}

function columnMaxima(p: PopD): number[] {
  assert(typeof p !== "symbol", "columnMaxima takes a plain p");
  assert(p.tags.length > 0, "a matrix has tags");
  const max: number[] = [];
  for (const j of p.tags.keys()) {
    let top = 1e-9;
    for (const r of p.matrix) top = Math.max(top, r.values[j] ?? 0);
    max.push(top);
  }
  return max;
}

function drawPopMatrix(p: PopD): void {
  assert(typeof p !== "symbol", "drawPopMatrix takes a plain p");
  const chart = $("pop-chart");
  const L = 210, top = 44, cellH = 22;
  const cw = Math.max(62, Math.min(110, ((chart.parentElement?.getBoundingClientRect().width || 640) - L - 8) / p.tags.length));
  const W = L + cw * p.tags.length + 8, H = top + cellH * p.matrix.length + 8;
  assert(cw > 0 && W > 0 && H > 0, "the matrix has a size");
  chart.setAttribute("viewBox", `0 0 ${W} ${H}`);
  chart.setAttribute("width", String(W));
  chart.setAttribute("height", String(H));
  const marks: Node[] = [];
  const max = columnMaxima(p);
  for (const [j, t] of p.tags.entries()) marks.push(svg("text", { class: "tick", x: L + j * cw + cw / 2, y: top - 10, "text-anchor": "middle" }, t.id));
  for (const [k, r] of p.matrix.entries()) {
    const y = top + k * cellH;
    marks.push(svg("text", { class: "tick", x: L - 6, y: y + 15, "text-anchor": "end" }, r.name.length > 30 ? `${r.name.slice(0, 29)}…` : r.name));
    marks.push(...matrixCells(p, r, y, L, cw, max));
  }
  put(chart, ...marks);
}

function trendPath(rates: (number | null)[], geo: TrendGeo): string {
  assert(typeof rates !== "symbol", "trendPath takes a plain rates");
  assert(Array.isArray(rates), "rates are a list");
  let dpath = "", pen = false;
  for (const [k, v] of rates.entries()) {
    if (v === null) { pen = false; continue; }
    dpath += `${pen ? "L" : "M"}${trendX(k, geo).toFixed(1)} ${trendY(v, geo).toFixed(1)}`;
    pen = true;
  }
  return dpath;
}

function byY(a: { y: number }, b: { y: number }): number {
  assert(typeof a !== "symbol", "byY takes a plain a");
  assert(Number.isFinite(a.y) && Number.isFinite(b.y), "label positions are finite");
  return a.y - b.y;
}

function spreadLabels(labels: { y: number, tag: string, cls: string }[], bottom: number): void {
  assert(typeof labels !== "symbol", "spreadLabels takes a plain labels");
  assert(Number.isFinite(bottom), "the label floor is finite");
  labels.sort(byY);
  for (let k = 1; k < labels.length; k++) labels[k]!.y = Math.max(labels[k]!.y, labels[k - 1]!.y + 12);
  for (let k = labels.length - 1; k >= 0; k--) labels[k]!.y = Math.min(labels[k]!.y, (k === labels.length - 1 ? bottom : labels[k + 1]!.y - 12));
}

type TrendGeo = { n: number, W: number, H: number, P: Margin, max: number };

function trendX(k: number, g: TrendGeo): number {
  assert(typeof k !== "symbol", "trendX takes a plain k");
  assert(g.n > 0, "a trend has bins");
  return g.P.l + (g.n === 1 ? 0.5 : k / (g.n - 1)) * (g.W - g.P.l - g.P.r);
}

function trendY(v: number, g: TrendGeo): number {
  assert(typeof v !== "symbol", "trendY takes a plain v");
  assert(g.max > 0, "the trend scale is positive");
  return g.P.t + (1 - v / g.max) * (g.H - g.P.t - g.P.b);
}

function maxRate(series: NonNullable<PopD["trend"]>["series"]): number {
  assert(typeof series !== "symbol", "maxRate takes a plain series");
  assert(Array.isArray(series), "series are a list");
  let max = 1e-9;
  for (const s of series) for (const v of s.rates) if (v !== null) max = Math.max(max, v);
  return max;
}

function lastRateIndex(rates: (number | null)[]): number | undefined {
  assert(typeof rates !== "symbol", "lastRateIndex takes a plain rates");
  assert(Array.isArray(rates), "rates are a list");
  for (let k = rates.length - 1; k >= 0; k--) if (rates[k] !== null) return k;
  return undefined;
}

function trendAxes(tr: NonNullable<PopD["trend"]>, g: TrendGeo): SVGElement[] {
  assert(typeof tr !== "symbol", "trendAxes takes a plain tr");
  const out = [svg("g", { class: "grid" }), svg("g", { class: "tick" })];
  const { n, W, H, P, max } = g;
  assert(n > 0, "a trend has bins");
  for (const f of [0, 0.5, 1]) { out[0]!.append(svg("line", { x1: P.l, x2: W - P.r, y1: trendY(f * max, g), y2: trendY(f * max, g) })); out[1]!.append(svg("text", { x: P.l - 6, y: trendY(f * max, g) + 4, "text-anchor": "end" }, num(f * max, 1))); }
  for (const [k, b] of tr.bins.entries()) if (k % Math.ceil(n / 8) === 0 || k === n - 1) out[1]!.append(svg("text", { x: trendX(k, g), y: H - 8, "text-anchor": "middle" }, String(b[0])));
  return out;
}

function drawTrend(tr: NonNullable<PopD["trend"]>): void {
  assert(typeof tr !== "symbol", "drawTrend takes a plain tr");
  assert(typeof document === "object", "drawTrend runs in a page");
  const chart = $("pop-trend");
  const W = 640, H = 260, P = { l: 48, r: 110, t: 14, b: 28 };
  const geo: TrendGeo = { n: tr.bins.length, W, H, P, max: maxRate(tr.series) };
  const out = trendAxes(tr, geo);
  const labels: { y: number, tag: string, cls: string }[] = [];
  for (const [j, s] of tr.series.entries()) {
    const dpath = trendPath(s.rates, geo);
    if (!dpath) continue;
    const cls = s.tag === "all" ? "all" : `s${j % 6}`;
    out.push(svg("path", { class: `series ${cls}`, d: dpath }));
    const lastK = lastRateIndex(s.rates);
    if (lastK !== undefined) labels.push({ y: trendY(s.rates[lastK]!, geo) + 4, tag: s.tag, cls });
  }
  spreadLabels(labels, H - P.b + 4);
  for (const l of labels) out.push(svg("text", { class: `direct-label ${l.cls}`, x: W - P.r + 6, y: l.y.toFixed(1) }, l.tag));
  out.push(svg("text", { class: "axis-title", x: P.l, y: 10 }, "Papers that name it per 10,000 papers with the tag"));
  put(chart, ...out);
}

function sourceRow([k, v]: [string, unknown]): string[] {
  assert(typeof document === "object", "sourceRow runs in a page");
  const val = v as Record<string, string | undefined>;
  assert(typeof val === "object" && val !== null, "a source is an object");
  const version = val.commit ?? val.revision ?? val.version ?? val.rule ?? "";
  return [k, String(version), val.retrieved ?? val.last_modified ?? val.date ?? "", val.reuse ?? val.licence ?? val.license ?? ""];
}

function judgesText(judges: Dataset["snapshot"]["judges"]): string {
  assert(typeof judges !== "symbol", "judgesText takes a plain judges");
  assert(judges.length > 0, "the snapshot names its judges");
  const out: string[] = [];
  for (const j of judges) out.push(`${j.model}, ${j.provider}: ${j.access} (${j.results.toLocaleString("en")} results)`);
  return out.join("; ");
}

function snapshotBlock(): Kid[] {
  assert(typeof document === "object", "snapshotBlock runs in a page");
  const s = D.snapshot;
  assert(s.judges.length > 0, "the snapshot names its judges");
  return [h("h3", { text: "Snapshot" }),
    dl([["Snapshot", s.id], ["Generated", s.generated_at], ["Evidence cutoff (source freshness)", s.evidence_cutoff], ["Schema", s.schema_version], ["Rubric", s.rubric_version],
      ["Judge prompts", s.prompt_versions.join(", ")], ["Taxonomy", `${s.taxonomy_version} (${s.taxonomy_source})`], ["Source manifest", s.source_manifest], ["Coverage report", s.coverage_report],
      ["Judges", judgesText(s.judges)], ["Rules", s.rules.join(", ")],
      ["Previous snapshot", s.previous ?? "none: this is the first snapshot"], ["Identity map", `${s.identity_map.length} changed identities`]]),
    h("p", { class: "note", text: "The page never refreshes its sources. A refresh is a new snapshot: run python3 viz/theorem-explorer/pipeline/run.py (see AGENTS.md). It keeps the previous snapshot and writes a change report split into source, measurement, judge, rubric and identity changes." }),
    h("h3", { text: "Sources" }),
    table(["Source", "Version", "Retrieved", "Reuse terms"], Object.entries(D.sources).map(sourceRow))];
}

function coverageRow(t: Dataset["coverage"]["named"]["by_type"][number]): string[] {
  assert(typeof t !== "symbol", "coverageRow takes a plain t");
  assert(t.records >= t.scored, "scored results are records");
  return [t.type, String(t.records), String(t.scored), String(t.records - t.scored)];
}

function coverageBlock(): Kid[] {
  assert(typeof document === "object", "coverageBlock runs in a page");
  const cov = D.coverage;
  assert(cov.named.by_type.length > 0, "coverage names result types");
  return [h("h3", { text: "Coverage" }),
    table(["Result type", "Records", "Scored", "Unscored"], cov.named.by_type.map(coverageRow)),
    h("p", { class: "note", text: `${cov.named.records} named records: ${cov.named.scored} scored, ${cov.named.unscored} not results (definitions, topics, open problems), kept but not scored. ${cov.named.second_assessment} have a second assessment. mathlib: ${cov.formal.theorems.toLocaleString("en")} kept theorems, ${cov.formal.linked_to_named} linked to named results, ${cov.formal.unnamed_unscored.toLocaleString("en")} unnamed and unscored (shown in the full build, hidden by default). ${cov.formal.constants.toLocaleString("en")} constants were read; exclusions: ${pairsText(cov.formal.exclusions)}. sorry in the pinned library: ${cov.formal.sorry}.` }),
    h("p", { class: "note", text: `Use records: ${cov.uses["use records"]} (from ${cov.uses.papers.toLocaleString("en")} papers and ${cov.uses.statements.toLocaleString("en")} statements in the dataset; ${cov.uses["papers without year"]} papers have no year). Candidate names: ${cov.candidates}, ${cov.candidate_links} kept as uncertain identities. Prerequisite cycles: ${cov.prerequisite_cycles}.` })];
}

function rubricTable(): HTMLElement {
  const R = D.rubric;
  assert(R.components.length > 0, "the rubric has components");
  assert(R.presets.length > 0, "the rubric has presets");
  const head = ["Component", "Question", "Anchor 0", "Anchor 2", "Anchor 4"];
  for (const p of R.presets) head.push(p.name);
  const rows: string[][] = [];
  for (const [j, c] of R.components.entries()) {
    const row = [c.name, c.question, c.anchors["0"]!, c.anchors["2"]!, c.anchors["4"]!];
    for (const p of R.presets) row.push(String(p.weights[j]));
    rows.push(row);
  }
  return table(head, rows);
}

function rubricBlock(): Kid[] {
  assert(typeof document === "object", "rubricBlock runs in a page");
  const R = D.rubric;
  assert(R.components.length > 0, "the rubric has components");
  return [h("h3", { text: "Rubric" }),
    h("p", { text: R.aggregate }),
    rubricTable(),
    h("p", { class: "note", text: `${R.scale.odd} u: ${R.scale.u}. na: ${R.scale.na}.` }),
    dl([["High confidence", R.confidence.high], ["Medium confidence", R.confidence.medium], ["Low confidence", R.confidence.low], ["Note", R.confidence.note],
      ["Case set", `${R.case_set.id}: ${R.case_set.rule}`], ["Warning", R.case_set.warning]])];
}

function calibrationRow(id: string, d: Derived): Kid[] {
  assert(typeof id !== "symbol", "calibrationRow takes a plain id");
  const i = rowOf(id), r = IX.rows[i];
  assert(r !== undefined, "a calibration case is in the catalog");
  return [openBtn(id, r.n, { view: "catalog" }), r.s, r.s2 ?? "none", fmt(d.weightsOk ? Model.aggregate(IX.scores[i]!, d.weights).v : null), r.c];
}

function sensitivityRow(e: Derived["sensitivity"][number]): Kid[] {
  assert(typeof e !== "symbol", "sensitivityRow takes a plain e");
  assert(typeof e.id === "string", "a sensitivity row has an id");
  return [openBtn(e.id, e.name, { view: "catalog" }), fmt(e.first), fmt(e.second), String(e.rank1 ?? "unknown"), String(e.rank2 ?? "unknown"), String(e.shift ?? "unknown"), e.consistency];
}

function calibrationRows(d: Derived): Kid[][] {
  assert(typeof d !== "symbol", "calibrationRows takes a plain d");
  const rows: Kid[][] = [];
  for (const id of ["nm:union-bound", "nm:pigeonhole-principle", "wd:Q4975963", "wd:Q755991"]) rows.push(calibrationRow(id, d));
  assert(rows.length === 4, "there are four calibration cases");
  return rows;
}

function calibrationBlock(d: Derived): Kid[] {
  assert(typeof d !== "symbol", "calibrationBlock takes a plain d");
  assert(Array.isArray(d.sensitivity), "sensitivity is a list");
  return [h("h3", { text: "Calibration cases" }),
    table(["Result", "Scores", "Second", "Aggregate (active weights)", "Confidence"], calibrationRows(d)),
    h("p", { class: "note", text: "The union bound and the pigeonhole principle test reusable tools, proof simplicity and application effort; Brown representability and Atiyah-Singer test structural significance and research influence. Their ranks are not fixed in advance. They test the rubric, not a universal benchmark." }),
    h("h3", { text: "Rank sensitivity to the second assessment" }),
    table(["Result", "First", "Second", "Rank (first)", "Rank (second)", "Shift", "Consistency"], d.sensitivity.slice(0, 20).map(sensitivityRow)),
    h("p", { class: "note", text: `The ${d.sensitivity.length} results with two assessments, largest rank shift first (20 shown). The rank of the second assessment is among the first assessments of all other results.` })];
}

function learnRuleRow([k, v]: [string, unknown]): HTMLElement[] {
  assert(typeof document === "object", "learnRuleRow runs in a page");
  assert(k.length > 0, "a rule has a name");
  return [h("dt", { text: k.replace("_", " ") }), h("dd", { text: String(v) })];
}

function learnRules(): HTMLElement {
  assert(typeof document === "object", "learnRules runs in a page");
  const rules: [string, unknown][] = [];
  for (const [k, v] of Object.entries(Model.LEARN_RULES)) if (k !== "weights") rules.push([k, v]);
  assert(rules.length > 0, "the learning rules are listed");
  return h("dl", { class: "rules" }, rules.map(learnRuleRow));
}

function renderAbout(_state: AppState, d: Derived): void {
  assert(typeof globalThis === "object", "renderAbout runs with a global scope");
  assert(typeof _state !== "symbol", "renderAbout takes a plain _state");
  const key = d.weights.join(",");
  assert(key.length > 0, "the weights make a key");
  if (aboutDrawn === key) return;
  aboutDrawn = key;
  put($("about"), ...snapshotBlock(), ...coverageBlock(), ...rubricBlock(), ...calibrationBlock(d),
    h("h3", { text: "Learning rules" }), learnRules(),
    h("h3", { text: "Search" }), h("p", { text: Model.SEARCH_HELP }));
}

function render(state: AppState, d: Derived): void {
  assert(typeof globalThis === "object", "render runs with a global scope");
  assert(typeof state !== "symbol", "render takes a plain state");
  assert(typeof state.view === "string", "the state names a view");
  renderCommon(state, d);
  if (state.view === "learn") renderLearn(state, d);
  if (state.view === "catalog") renderCatalog(state, d);
  if (state.view === "compare") renderCompare(state, d);
  if (state.view === "connections") renderConnections(state, d);
  if (state.view === "fields") renderFields(state, d);
  if (state.view === "concepts") renderConcepts(state, d);
  if (state.view === "tree") renderTree(state, d);
  if (state.view === "popularity") renderPopularity(state, d);
  if (state.view === "about") renderAbout(state, d);
  if (["learn", "catalog", "connections"].includes(state.view)) renderResult(state, d);
  if (app) storeProfile();
  typesetProse();
}

function saveResultJson(): void {
  assert(typeof document === "object", "saveResultJson runs in a page");
  const doc = Model.exportJson(app.state, app.derived, D);
  assert(doc !== undefined, "the export has content");
  save(`${Model.SLUG}-results.json`, `${JSON.stringify(doc, null, 2)}\n`, "application/json");
}

function saveTableCsv(): void {
  assert(typeof document === "object", "saveTableCsv runs in a page");
  assert(app !== undefined, "the app exists before a save");
  save(`${Model.SLUG}-table.csv`, Model.csv(app.state, app.derived, D), "text/csv");
}

function conceptsOfState(): ConceptsD {
  assert(typeof document === "object", "conceptsOfState runs in a page");
  const c = Model.derive({ ...app.state, view: "concepts" }, D).concepts!;
  assert(c !== undefined, "the concepts view has data");
  return c;
}

function saveConceptCsv(): void {
  assert(typeof document === "object", "saveConceptCsv runs in a page");
  assert(typeof window === "object", "saveConceptCsv has a window");
  const c = conceptsOfState();
  save(`${Model.SLUG}-concepts.csv`, Model.conceptCsv(app.state, c, D), "text/csv");
}

function copyConceptCsv(): void {
  assert(typeof document === "object", "copyConceptCsv runs in a page");
  assert(typeof window === "object", "copyConceptCsv has a window");
  const c = conceptsOfState();
  copy(Model.conceptCsv(app.state, c, D), "Copied the concept CSV.");
}

function copyTableCsv(): void {
  assert(typeof document === "object", "copyTableCsv runs in a page");
  assert(app !== undefined, "the app exists before a copy");
  copy(Model.csv(app.state, app.derived, D), "Copied the table CSV.");
}

function saveProfileJson(): void {
  assert(typeof document === "object", "saveProfileJson runs in a page");
  assert(app !== undefined, "the app exists before a save");
  save(`${Model.SLUG}-profile.json`, `${JSON.stringify(Model.profileOf(app.state, D), null, 2)}\n`, "application/json");
}

function out(value: unknown): { content: { type: string, text: string }[] } {
  assert(typeof value !== "symbol", "out takes a plain value");
  assert(value !== undefined, "a tool answers with a value");
  return { content: [{ type: "text", text: JSON.stringify(value, null, 2) }] };
}

function resultRecord(id: string): unknown {
  const i = rowOf(Model.migrate(D, id));
  if (i < 0) return { error: `unknown result id ${id}` };
  const st = { ...app.state, sel: IX.rows[i]!.id };
  const d = Model.derive(st, D);
  const x = DET[i]!;
  assert(x !== undefined, "a known result has detail");
  const { path, relations, ...sel } = d.selected;
  return { ...sel, aliases: x.al, explanation: x.why, statement: { conclusion: x.concl, hypotheses: x.hyps, typeclasses: x.cls, declaration: x.sig }, sources: sourceRecords(x.evs), relationCounts: relationCounts(relations) };
}

function sourceRecords(evs: Evidence[]): { claim: string, url: unknown, revision: unknown }[] {
  assert(typeof evs !== "symbol", "sourceRecords takes a plain evs");
  assert(Array.isArray(evs), "evidence is a list");
  const out: { claim: string, url: unknown, revision: unknown }[] = [];
  for (const e of filterEvidence(evs, ["source statement"])) out.push({ claim: e.claim, url: e.url, revision: e.revision });
  return out;
}

function relationCounts(relations: Surface["relations"]): Record<string, number> {
  assert(typeof relations !== "symbol", "relationCounts takes a plain relations");
  assert(typeof relations === "object", "relations are an object");
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(relations)) out[k] = v.count;
  return out;
}

function resultRef(i: number, d: Derived): unknown {
  assert(typeof i !== "symbol", "resultRef takes a plain i");
  assert(i >= 0 && i < IX.rows.length, "a listed result is a catalog row");
  return { id: IX.rows[i]!.id, name: IX.rows[i]!.n, type: IX.rows[i]!.t, score: d.weightsOk ? Model.aggregate(IX.scores[i]!, d.weights).v : null };
}

function resultRefs(d: Derived, limit: number): unknown[] {
  assert(typeof d !== "symbol", "resultRefs takes a plain d");
  assert(Array.isArray(d.order), "the search yields an order");
  const out: unknown[] = [];
  for (const i of d.order.slice(0, limit)) out.push(resultRef(i, d));
  return out;
}

function conceptRefs(c: ConceptsD, limit: number): unknown[] {
  assert(typeof c !== "symbol", "conceptRefs takes a plain c");
  assert(Array.isArray(c.order), "the search yields an order");
  const out: unknown[] = [];
  for (const i of c.order.slice(0, limit)) out.push(conceptRef(i, c));
  return out;
}

function conceptRef(i: number, c: ConceptsD): unknown {
  assert(typeof i !== "symbol", "conceptRef takes a plain i");
  assert(i >= 0 && i < CX.rows.length, "a listed concept is a catalog row");
  return { id: CX.rows[i]!.id, name: CX.rows[i]!.n, kind: CX.rows[i]!.k, assessment: CX.rows[i]!.j === 2 ? "full" : "light", score: c.weightsOk ? Model.aggregate(CX.scores[i]!, c.weights).v : null };
}

async function execGetResult(input: { id?: string } = {}): Promise<unknown> {
  assert(typeof input !== "symbol", "execGetResult takes a plain input");
  assert(input !== null, "a tool input is present");
  return out(resultRecord(String(input.id ?? "")));
}

async function execSearchResults(input: { query?: string, limit?: number } = {}): Promise<unknown> {
  assert(typeof input !== "symbol", "execSearchResults takes a plain input");
  const d = Model.derive({ ...app.state, q: String(input.query ?? "").slice(0, 200), rtype: "all" }, D);
  assert(Array.isArray(d.order), "the search yields an order");
  return out({ count: d.order.length, results: resultRefs(d, input.limit ?? 20) });
}

async function execGetRecommendations(): Promise<unknown> {
  assert(typeof document === "object", "execGetRecommendations runs in a page");
  assert(app !== undefined, "the app exists for a tool call");
  return out(app.derived.learn);
}

async function execGetLearningPath(input: { id?: string } = {}): Promise<unknown> {
  const i = rowOf(Model.migrate(D, String(input.id ?? "")));
  if (i < 0) return out({ error: "unknown result id" });
  assert(i < IX.rows.length, "the path target is a catalog row");
  return out(Model.derive({ ...app.state, sel: IX.rows[i]!.id }, D).selected.path);
}

async function execGetComparison(input: { id?: string } = {}): Promise<unknown> {
  assert(typeof input !== "symbol", "execGetComparison takes a plain input");
  assert(app !== undefined, "the app exists for a tool call");
  return out(Model.comparison(D, IX, String(input.id), app.derived.weights));
}

async function execGetFieldSeries(input: Record<string, unknown> = {}): Promise<unknown> {
  assert(typeof input !== "symbol", "execGetFieldSeries takes a plain input");
  const st = VisualKit.normalize(Model.FIELDS, { ...app.state, fview: input.view ?? app.state.fview, fby: input.by ?? app.state.fby, flevel: input.level ?? app.state.flevel, mode: input.mode ?? app.state.mode }).state;
  assert(typeof st.fview === "string", "the series state has a history view");
  const weights = Model.weightsOf(st);
  const aggregates: Agg[] = [];
  for (const sc of IX.scores) aggregates.push(Model.aggregate(sc, weights));
  return out(Model.history(st, D, IX, aggregates));
}

async function execGetConcept(input: { id?: string } = {}): Promise<unknown> {
  const id = String(input.id ?? "");
  if (!CX.byId.has(id)) return out({ error: `unknown concept id ${id}` });
  assert(id.length > 0, "a known concept has an id");
  return out((Model.derive({ ...app.state, view: "concepts", csel: id, cq: "", cjudge: "all", ckind: "any", ctag: "", clevel: "any", csrc: "any" }, D).concepts!).selected);
}

async function execSearchConcepts(input: { query?: string, limit?: number } = {}): Promise<unknown> {
  assert(typeof input !== "symbol", "execSearchConcepts takes a plain input");
  const c = Model.derive({ ...app.state, view: "concepts", cq: String(input.query ?? "").slice(0, 200), cjudge: "all", ckind: "any", ctag: "", clevel: "any", csrc: "any" }, D).concepts!;
  assert(Array.isArray(c.order), "the search yields an order");
  return out({ count: c.order.length, concepts: conceptRefs(c, input.limit ?? 20) });
}

async function execGetTree(input: { id?: string, depth?: number, show?: string } = {}): Promise<unknown> {
  assert(typeof input !== "symbol", "execGetTree takes a plain input");
  const st = VisualKit.normalize(Model.FIELDS, { ...app.state, view: "tree", troot: String(input.id ?? ""), tdepth: input.depth ?? app.state.tdepth, tshow: input.show ?? app.state.tshow }).state;
  const t = Model.treeOf(st, D, st.troot!);
  assert(typeof st.troot === "string", "the tree state has a root");
  return out(t ?? { error: "unknown result or concept id" });
}

async function execGetTagPopularity(input: Record<string, unknown> = {}): Promise<unknown> {
  assert(typeof input !== "symbol", "execGetTagPopularity takes a plain input");
  const st = VisualKit.normalize(Model.FIELDS, { ...app.state, view: "popularity", ptags: input.tags ?? app.state.ptags, pkind: input.kind ?? app.state.pkind, pmetric: input.metric ?? app.state.pmetric, psel: input.item ?? app.state.psel }).state;
  assert(typeof st.ptags === "string", "the popularity state has tags");
  return out(Model.derive(st, D).popularity);
}

function readTool(name: string, description: string, inputSchema: unknown, execute: (input: never) => Promise<unknown>): Tool {
  assert(name.length > 0 && description.length > 0, "a tool has a name and a description");
  assert(typeof execute === "function", "a tool has an action");
  return { name, description, inputSchema, annotations: { readOnlyHint: true }, execute: execute as Tool["execute"] };
}

function objectSchema(properties: Record<string, unknown>, required?: string[]): unknown {
  assert(typeof properties !== "symbol", "objectSchema takes a plain properties");
  assert(typeof properties === "object", "schema properties are an object");
  return required ? { type: "object", properties, required, additionalProperties: false } : { type: "object", properties, additionalProperties: false };
}

function buildTools(): Tool[] {
  assert(typeof document === "object", "buildTools runs in a page");
  const queryLimit = { query: { type: "string" }, limit: { type: "integer", minimum: 1, maximum: 100 } };
  const idOnly = { id: { type: "string" } };
  const f = Model.FIELDS;
  assert(f.cmp !== undefined && f.fview !== undefined, "the fields name the tool enums");
  return [
    readTool("get_result", "Return one result: scores (0-4, u unknown, na not applicable), the aggregate under the current weights, measurements, statement, sources and relation counts.",
      objectSchema({ id: { type: "string", description: "A result id such as wd:Q755991 or nm:union-bound" } }, ["id"]), execGetResult),
    readTool("search_results", "Search the catalog offline (every word must match the name, aliases, concepts, Lean name, type or categories). Returns ids, names and aggregates in the current sort order.",
      objectSchema(queryLimit, ["query"]), execSearchResults),
    readTool("get_recommendations", "Return the learn-next recommendations for the current profile (interests, depth, reader level, budget, known results), with the priority components.",
      objectSchema({}), execGetRecommendations),
    readTool("get_learning_path", "Return the prerequisite path to a result, with cycles and the count of supported and uncertain edges.",
      objectSchema(idOnly, ["id"]), execGetLearningPath),
    readTool("get_comparison", "Return one comparison case with its calculated guarantees, ranks, exclusions and reference value.",
      objectSchema({ id: { type: "string", enum: f.cmp!.values } }, ["id"]), execGetComparison),
    readTool("get_field_series", "Return one history series (shares and counts per year, or bars or steps) for a history view, category kind, taxonomy level and mode.",
      objectSchema({ view: { type: "string", enum: f.fview!.values }, by: { type: "string", enum: f.fby!.values }, level: { type: "string", enum: f.flevel!.values }, mode: { type: "string", enum: f.mode!.values } }), execGetFieldSeries),
    readTool("get_concept", "Return one concept: kind, scores under the concept rubric (0-4, u unknown, na not applicable), the aggregate under the current concept weights, its definition and its basis, prerequisites, the concepts that need it, the results that name it, nLab, mathlib and arXiv evidence.",
      objectSchema({ id: { type: "string", description: "A concept id such as c:hilbert-space" } }, ["id"]), execGetConcept),
    readTool("search_concepts", "Search the concept catalog offline (every word must match the name, aliases, kind, Lean name, nLab page or categories). Returns ids, names, kinds and aggregates in the current concept sort order.",
      objectSchema(queryLimit, ["query"]), execSearchConcepts),
    readTool("get_prerequisite_tree", "Return the prerequisite tree of a result or a concept (results need their prerequisite results and key concepts; concepts need their prerequisite concepts), with the study order of the unknown items.",
      objectSchema({ id: { type: "string" }, depth: { type: "integer", minimum: 1, maximum: 8 }, show: { type: "string", enum: f.tshow!.values } }, ["id"]), execGetTree),
    readTool("get_tag_popularity", "Return the popularity of concepts or results in arXiv tags (categories, archives or groups): the top items by rate per 10,000 papers, paper count or lift, the top 10 per tag, and one item's trend and most over-represented categories.",
      objectSchema({ tags: { type: "string", description: "Comma-separated arXiv ids, e.g. math.AG,hep-th,cs.LG,q-fin" }, kind: { type: "string", enum: f.pkind!.values }, metric: { type: "string", enum: f.pmetric!.values }, item: { type: "string" } }), execGetTagPopularity),
  ];
}

function deriveState(state: AppState): Derived {
  assert(typeof state !== "symbol", "deriveState takes a plain state");
  assert(D !== undefined, "the dataset is loaded before a derive");
  return Model.derive(state, D);
}

function reportState(state: AppState, d: Derived): ReturnType<typeof Report.report> {
  assert(typeof state !== "symbol", "reportState takes a plain state");
  assert(D !== undefined, "the dataset is loaded before a report");
  return Report.report(state, d, D);
}

function exampleCommand(e: Example): { label: string, run: () => void } {
  assert(typeof e !== "symbol", "exampleCommand takes a plain e");
  assert(e.id.length > 0, "an example has an id");
  return { label: `Example: ${e.label}`, run: setOn(e.state) };
}

function viewCommand(v: string): { label: string, run: () => void } {
  assert(typeof v !== "symbol", "viewCommand takes a plain v");
  assert(v.length > 0, "a view has a name");
  return { label: `View: ${v}`, run: setOn({ view: v }) };
}

function buildCommands(): { label: string, run: () => void }[] {
  assert(typeof document === "object", "buildCommands runs in a page");
  assert(Model.EXAMPLES.length > 0, "the model has examples");
  return [
    ...Model.EXAMPLES.map(exampleCommand),
    ...(Model.FIELDS.view!.values ?? []).map(viewCommand),
    { label: "Save table CSV", run: saveTableCsv },
    { label: "Save selected results JSON", run: saveResultJson },
    { label: "Save concept CSV", run: saveConceptCsv },
    { label: "Save profile JSON", run: saveProfileJson },
  ];
}

function exampleFor(b: Element): Example | undefined {
  assert(typeof b !== "symbol", "exampleFor takes a plain b");
  const id = b.getAttribute("data-example");
  assert(id !== null, "an example button names its example");
  for (const e of Model.EXAMPLES) if (e.id === id) return e;
  return undefined;
}

function bindExamples(): void {
  assert(typeof document === "object", "bindExamples runs in a page");
  assert(typeof window === "object", "bindExamples has a window");
  for (const b of document.querySelectorAll("[data-example]")) {
    const ex = exampleFor(b);
    if (ex) b.addEventListener("click", setOn(ex.state));
  }
}

function applyInput(input: HTMLInputElement, key: string, max: number, trim: boolean, live: boolean): void {
  assert(max > 0, "a field has a length limit");
  assert(key.length > 0, "a field has a state key");
  const patch = { [key]: (trim ? input.value.trim() : input.value).slice(0, max) };
  if (live) app.set(patch, "replace");
  else app.set(patch);
}

function bindLiveText(id: string, key: string): void {
  assert(typeof id !== "symbol", "bindLiveText takes a plain id");
  const input = $<HTMLInputElement>(id);
  assert(input instanceof HTMLInputElement, "a live text field is an input");
  input.addEventListener("input", debounce(later(applyInput, input, key, 200, false, true)));
  input.addEventListener("change", later(applyInput, input, key, 200, false, false));
}

function bindChange(id: string, key: string, max: number, trim: boolean): void {
  assert(typeof id !== "symbol", "bindChange takes a plain id");
  const input = $<HTMLInputElement>(id);
  assert(max > 0, "a field has a length limit");
  input.addEventListener("change", later(applyInput, input, key, max, trim, false));
}

function taxOption(x: string[]): HTMLElement {
  assert(typeof x !== "symbol", "taxOption takes a plain x");
  assert(x.length >= 2, "a taxonomy entry has an id and a name");
  return h("option", { value: x[0], text: x[1] });
}

function fillSelect(id: string, list: string[][], first: string): void {
  assert(first.length > 0, "a filter has a first option");
  assert(Array.isArray(list), "filter options are a list");
  const opts: HTMLElement[] = [h("option", { value: "", text: first })];
  for (const x of list) opts.push(h("option", { value: x[0], text: `${x[0]}: ${x[1]}` }));
  put($(id), ...opts);
}

function applySelect(el: HTMLSelectElement, key: string): void {
  assert(typeof el !== "symbol", "applySelect takes a plain el");
  assert(key.length > 0, "a select has a state key");
  app.set({ [key]: el.value });
}

function fillFilterOptions(): void {
  assert(typeof document === "object", "fillFilterOptions runs in a page");
  assert(TAX.categories.length > 0, "the taxonomy has categories");
  const ladderOpts: HTMLElement[] = [h("option", { value: "", text: "Any area (9)" })];
  for (const lad of Model.ATLAS_LADDERS) ladderOpts.push(h("option", { value: lad, text: lad }));
  put($("f-ladder"), ...ladderOpts);
  const subOpts: HTMLElement[] = [h("option", { value: "", text: "Any subfield (29)" })];
  for (const area of Model.ATLAS_LADDERS) {
    const group = h("optgroup", { label: area });
    for (const sf of Model.ATLAS_SUBFIELDS_BY_AREA[area] ?? []) group.append(h("option", { value: sf, text: sf }));
    subOpts.push(group);
  }
  put($("f-subfield"), ...subOpts);
  fillSelect("f-grp", TAX.groups, "Any group");
  fillSelect("f-arch", TAX.archives, "Any archive");
  fillSelect("f-cat", TAX.categories, "Any category");
  fillSelect("f-acat", TAX.categories, "Any application category");
  for (const key of ["ladder", "subfield", "grp", "arch", "cat", "acat"]) {
    const el = $<HTMLSelectElement>(`f-${key}`);
    el.addEventListener("change", later(applySelect, el, key));
  }
  put($("taxonomy-ids"), ...[...TAX.groups, ...TAX.archives, ...TAX.categories].map(taxOption));
  const names: HTMLElement[] = [];
  for (const r of IX.rows) names.push(h("option", { value: r.n }));
  put($("result-names"), ...names);
}

function indexByName(rows: { n: string, id: string }[], q: string): number {
  assert(q === q.toLowerCase(), "the query is lower case");
  assert(Array.isArray(rows), "rows are a list");
  for (const [i, r] of rows.entries()) if (r.n.toLowerCase() === q || r.id.toLowerCase() === q) return i;
  return -1;
}

function pickResult(): void {
  assert(typeof document === "object", "pickResult runs in a page");
  const input = $<HTMLInputElement>("pick");
  const name = input.value.trim().toLowerCase();
  const i = indexByName(IX.rows, name);
  assert(name.length >= 0, "the name is text");
  if (i >= 0) app.set({ sel: IX.rows[i]!.id });
  else tell(`No result is named "${input.value.slice(0, 60)}". Choose a name from the list.`);
}

function defaultsOf(keys: readonly (keyof typeof Model.FIELDS)[]): Patch {
  assert(typeof keys !== "symbol", "defaultsOf takes a plain keys");
  assert(keys.length > 0, "a reset names fields");
  const out: Patch = {};
  for (const k of keys) out[k] = Model.FIELDS[k].default;
  return out;
}

function clearFilters(): void {
  assert(typeof document === "object", "clearFilters runs in a page");
  assert(typeof window === "object", "clearFilters has a window");
  app.set(defaultsOf(["q", "rtype", "role", "study", "ladder", "subfield", "twin", "grp", "arch", "cat", "acat", "level", "formal", "source", "ev", "cons", "min_hyp", "min_pro", "min_app", "y0", "y1", "incase", "known"]));
}

function clearConceptFilters(): void {
  assert(typeof document === "object", "clearConceptFilters runs in a page");
  assert(typeof window === "object", "clearConceptFilters has a window");
  app.set(defaultsOf(["cq", "cjudge", "ckind", "ctag", "clevel", "csrc"]));
}

function colBox(c: string): HTMLElement {
  assert(typeof c !== "symbol", "colBox takes a plain c");
  assert(c in COLS, "a column box names a column");
  return h("label", null, h("input", { type: "checkbox", value: c, onchange: onColBox }), ` ${componentTitle(c) ?? COLS[c]!.label}`);
}

function onColBox(): void {
  assert(typeof document === "object", "onColBox runs in a page");
  const on: string[] = [];
  for (const x of document.querySelectorAll<HTMLInputElement>("#col-boxes input")) if (x.checked) on.push(x.value);
  assert(on.length <= Model.COLUMNS.length, "no more boxes are checked than columns exist");
  app.set({ cols: on.join(",") });
}

function onTableScroll(): void {
  assert(typeof document === "object", "onTableScroll runs in a page");
  assert(typeof tableFrame === "number", "the frame is a number");
  cancelAnimationFrame(tableFrame);
  tableFrame = requestAnimationFrame(drawRows);
}

function onConceptScroll(): void {
  assert(typeof document === "object", "onConceptScroll runs in a page");
  assert(typeof conceptFrame === "number", "the frame is a number");
  cancelAnimationFrame(conceptFrame);
  conceptFrame = requestAnimationFrame(drawConceptRows);
}

function resetKnown(): void {
  assert(typeof document === "object", "resetKnown runs in a page");
  const [was, wasUnresolved] = [known, unresolvedIds];
  assert(typeof was === "object", "the known results are an object");
  known = {}; unresolvedIds = []; D.profile = { known }; storeProfile(); app.set({}, "replace"); $("profile-status").textContent = "Cleared the known results.";
  app.undoable(`Cleared ${Object.keys(was).length} known results.`, later(restoreKnown, was, wasUnresolved));
}

function restoreKnown(was: Record<string, number>, wasUnresolved: string[]): void {
  assert(typeof was !== "symbol", "restoreKnown takes a plain was");
  assert(typeof was === "object", "the restored results are an object");
  known = was; unresolvedIds = wasUnresolved; D.profile = { known }; storeProfile(); app.set({}, "replace");
  $("profile-status").textContent = "Restored the known results.";
}

async function loadProfileFile(file: HTMLInputElement): Promise<void> {
  assert(typeof file !== "symbol", "loadProfileFile takes a plain file");
  assert(typeof document === "object", "loadProfileFile runs in a page");
  const chosen = file.files?.[0];
  if (!chosen) return;
  try {
    const p = Model.readProfile(await chosen.text(), D);
    known = p.known;
    unresolvedIds = p.unresolved;
    D.profile = { known };
    app.set(p.state);
    tell(`Loaded ${chosen.name}: ${Object.keys(p.known).length} known results${p.migrated ? ` (from snapshot ${p.from}, through the identity map)` : ""}${p.unresolved.length ? `; ${p.unresolved.length} identities not in this snapshot` : ""}.`);
  } catch (e) {
    tell(`${chosen.name} was not loaded: ${e instanceof Error ? e.message : String(e)}`);
  }
  file.value = "";
}

function bindProfile(): void {
  assert(typeof document === "object", "bindProfile runs in a page");
  const file = $<HTMLInputElement>("load-profile");
  assert(file instanceof HTMLInputElement, "the profile loader is an input");
  $("save-csv").addEventListener("click", saveTableCsv);
  $("copy-csv").addEventListener("click", copyTableCsv);
  $("save-profile").addEventListener("click", saveProfileJson);
  $("reset-known").addEventListener("click", resetKnown);
  file.addEventListener("change", later(loadProfileFile, file));
}

function findItem(raw: string, kind: "both" | "concepts" | "results"): string | null {
  assert(typeof raw !== "symbol", "findItem takes a plain raw");
  const q = raw.trim().toLowerCase();
  assert(kind === "both" || kind === "concepts" || kind === "results", "the item kind is known");
  if (kind !== "concepts") { const i = indexByName(IX.rows, q); if (i >= 0) return IX.rows[i]!.id; }
  if (kind !== "results") { const i = indexByName(CX.rows, q); if (i >= 0) return CX.rows[i]!.id; }
  return null;
}

function fillNames(): void {
  assert(typeof document === "object", "fillNames runs in a page");
  if (namesFilled) return;
  namesFilled = true;
  const unique = new Set<string>();
  for (const [i, r] of IX.rows.entries()) if (IX.isResult[i]) unique.add(r.n);
  for (const r of CX.rows) unique.add(r.n);
  const opts = [...unique];
  assert(opts.length > 0, "the name list is not empty");
  for (const id of ["item-names", "pop-names"]) {
    const frag = document.createDocumentFragment();
    for (const n of opts) frag.append(h("option", { value: n }));
    $(id).append(frag);
  }
}

function pickRoot(): void {
  assert(typeof document === "object", "pickRoot runs in a page");
  const input = $<HTMLInputElement>("troot");
  const id = findItem(input.value, "both");
  assert(typeof input.value === "string", "the root field is text");
  if (id) app.set({ troot: id }); else tell(`No result or concept is named "${input.value.slice(0, 60)}". Choose a name from the list.`);
}

function pickPopItem(): void {
  assert(typeof document === "object", "pickPopItem runs in a page");
  const input = $<HTMLInputElement>("psel");
  const id = findItem(input.value, app.state.pkind === "concepts" ? "concepts" : "results");
  assert(typeof input.value === "string", "the item field is text");
  if (id) app.set({ psel: id }); else tell(`No ${app.state.pkind === "concepts" ? "concept" : "result"} is named "${input.value.slice(0, 60)}". Choose a name from the list.`);
}

function tagPresetBtn([label, tags]: string[]): HTMLElement {
  assert(typeof document === "object", "tagPresetBtn runs in a page");
  assert(label !== undefined && tags !== undefined, "a tag set has a label and tags");
  return h("button", { type: "button", class: "button", onclick: setOn({ ptags: tags }), text: label });
}

function bindConcepts(): void {
  assert(typeof document === "object", "bindConcepts runs in a page");
  assert(typeof window === "object", "bindConcepts has a window");
  bindLiveText("cq", "cq");
  bindChange("ctag", "ctag", 40, true);
  bindChange("ptags", "ptags", 200, false);
  $("clear-concept-filters").addEventListener("click", clearConceptFilters);
  $("concept-wrap").addEventListener("scroll", onConceptScroll);
  $("save-concept-csv").addEventListener("click", saveConceptCsv);
  $("copy-concept-csv").addEventListener("click", copyConceptCsv);
  put($("tag-presets"), h("span", { class: "label", text: "Tag sets: " }), ...TAG_SETS.map(tagPresetBtn));
}

function bindPickers(): void {
  assert(typeof document === "object", "bindPickers runs in a page");
  for (const id of ["troot", "psel"]) $(id).addEventListener("focus", fillNames, { once: true });
  $("troot").addEventListener("change", pickRoot);
  $("psel").addEventListener("change", pickPopItem);
  assert(TAG_SETS.length > 0, "tag sets exist");
}

function bindPage(a: VisualKit.App<typeof Model.FIELDS, Derived>): void {
  assert(typeof globalThis === "object", "bindPage runs with a global scope");
  assert(typeof a !== "symbol", "bindPage takes a plain a");
  app = a;
  assert(app === a, "the page binds the app it was given");
  bindExamples();
  bindLiveText("q", "q");
  bindChange("interests", "interests", 200, false);
  fillFilterOptions();
  $("pick").addEventListener("change", pickResult);
  $("clear-filters").addEventListener("click", clearFilters);
  put($("col-boxes"), ...Model.COLUMNS.map(colBox));
  $("table-wrap").addEventListener("scroll", onTableScroll);
  $("search-help").textContent = Model.SEARCH_HELP;
  put($("learn-rules"), ...learnRules().childNodes);
  bindProfile();
  bindConcepts();
  bindPickers();
  setupFormal();
}

function startApp(): void {
  assert(typeof globalThis === "object", "startApp runs with a global scope");
  assert(typeof document === "object", "startApp runs in a page");
  assert(D !== undefined && IX !== undefined, "the data is ready before the app starts");
  app = VisualKit.start({
    slug: Model.SLUG,
    title: document.title,
    summary: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
    schemaVersion: Model.SCHEMA_VERSION,
    fields: Model.FIELDS,
    derive: deriveState,
    render,
    report: reportState,
    tools: buildTools(),
    commands: buildCommands(),
    bind: bindPage,
  });
}

function readStoredProfile(): void {
  assert(typeof document === "object", "readStoredProfile runs in a page");
  assert(typeof window === "object", "readStoredProfile has a window");
  try {
    const saved = localStorage.getItem(PROFILE_KEY);
    if (saved) {
      const p = Model.readProfile(saved, D);
      known = p.known;
      unresolvedIds = p.unresolved;
    }
    storage = storageStep(storage, "read-ok");
  } catch (e) {
    if (e instanceof DOMException) {
      storage = storageStep(storage, "read-failed");
      unresolvedIds = [];
    }
  }
  D.profile = { known };
  try { savedView = localStorage.getItem(VIEW_KEY) ?? ""; } catch { savedView = ""; }
}

async function decodePacks(): Promise<PackState> {
  assert(typeof document === "object", "decodePacks runs in a page");
  assert(typeof window === "object", "decodePacks has a window");
  let pack: PackState = { kind: "loading" };
  try {
    const [core, detail, concepts, popularity] = await Promise.all([decode(D.packs.core), decode(D.packs.detail), decode(D.packs.concepts), decode(D.packs.popularity)]);
    Model.prime(D, "core", core);
    Model.prime(D, "detail", detail);
    Model.prime(D, "concepts", concepts);
    Model.prime(D, "popularity", popularity);
    pack = packStep(pack, { kind: "decoded" });
  } catch (e) {
    pack = packStep(pack, { kind: "decode-failed", reason: String(e) });
  }
  return pack;
}

function restoreSavedView(): void {
  assert(typeof document === "object", "restoreSavedView runs in a page");
  assert(typeof window === "object", "restoreSavedView has a window");
  const restore = $("restore-view");
  if (!savedView || savedView === app.json()) return;
  restore.hidden = false;
  restore.addEventListener("click", later(applySavedView, restore));
}

function applySavedView(restore: HTMLElement): void {
  assert(savedView.length > 0, "a saved view exists to restore");
  assert(restore instanceof HTMLElement, "the restore control is an element");
  try {
    app.load(VisualKit.fromJson(app.spec, savedView), "push");
    tell("Restored the view of your last visit.");
  } catch (e) {
    tell(`The saved view was not restored: ${e instanceof Error ? e.message : String(e)}`);
  }
  restore.hidden = true;
}

export async function startTheoremExplorer(metaUrl: string): Promise<void> {
  assert(typeof globalThis === "object", "main runs with a global scope");
  assert(typeof document === "object", "main runs in a page");
  assert(typeof window === "object", "main has a window");
  const loading = $("loading");
  try {
    const res = await fetch(metaUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    D = Model.parseDataset(await res.json());
  } catch (e) {
    loading.textContent = `Could not load the theorem catalogue metadata: ${String(e)}.`;
    return;
  }
  const early = VisualKit.fromHash(Model.FIELDS, location.hash);
  if (early.notices.length) $("notice").textContent = early.notices.join(" ");
  const pack = await decodePacks();
  if (pack.kind === "failed") {
    loading.textContent = `This browser cannot decode the catalog (it needs DecompressionStream): ${pack.reason}. Use a current Chrome, Edge, Firefox or Safari.`;
    return;
  }
  loading.hidden = true;
  IX = Model.index(D);
  DET = Model.detail(D)!;
  CX = Model.cindex(D)!;
  TAX = D.taxonomy;
  COLS = buildCols();
  readStoredProfile();
  startApp();
  restoreSavedView();
}
