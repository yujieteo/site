import { postOrder } from "../kit/tree.ts";
import * as Model from "./model.ts";
import * as VisualKit from "../kit/kit.ts";
import { type PackState, packStep, type StorageState, storageStep } from "../kit/machines.ts";
import type { Example, Tool } from "../kit/kit.ts";
import * as Report from "./report.ts";
import type { Dataset } from "./types.ts";
import { parseKnown, type PackBlob } from "../kit/parse.ts";
import { decodePack, typesetInlineMath } from "../math.ts";

type Derived = ReturnType<typeof Model.derive>;
type Kid = Node | string | number | boolean | null | undefined | Kid[];
type Surface = Model.Surface;
type Graph = Model.Graph;
type Tree = NonNullable<ReturnType<typeof Model.treeOf>>;
type SProof = NonNullable<Surface["proof"]>;
type Evidence = Model.Index["evidence"][number];
type DNode = { kind: "h" | "c"; id: string; label: string; text: string } | { kind: "s"; k: number; id: string; label: string; text: string };
type ConceptPage = NonNullable<Derived["concept"]>;
type Find = NonNullable<Derived["find"]>;
type Props = Record<string, unknown>;
type Highlight = Surface["highlight"];
type State = Model.AppState;
type Pos = { x: number, y: number, w: number };
type Anchor = { key: string, ci: number, where: string };
type Patch = Partial<Model.AppState>;
type AppT = VisualKit.App<typeof Model.FIELDS, Derived>;

let D: Dataset;
const SVG = "http://www.w3.org/2000/svg";
const PROFILE_KEY = "theorem-learner:known";
const KIND_SHAPE = { concept: "circle", theorem: "square", proof: "diamond", mechanism: "hexagon" };
assert(SVG.startsWith("http://") && PROFILE_KEY.includes(":"), "the page names its namespace and storage key");
const KIND_ORDER: Record<Model.NodeKind, number> = { concept: 0, mechanism: 1, proof: 2, theorem: 3 };

let IX: Model.Index;
let app: AppT;
let known: Record<string, number> = {};
let storage: StorageState = "unknown";
let segKey = 0;
let pop: HTMLElement;
let pinned: Anchor | null = null;
let hoverAnchor: HTMLElement | null = null;
let hideTimer: ReturnType<typeof setTimeout> | undefined;
let showTimer: ReturnType<typeof setTimeout> | undefined;
let quiet = false;
let aboutDrawn = false;

function assert(cond: unknown, msg: string): asserts cond {
  if (msg === "") throw new Error("an assertion needs a message");
  if (!cond) throw new Error(msg);
}

function $<T extends HTMLElement = HTMLElement>(id: string): T {
  assert(typeof id === "string", "an element id is text");
  assert(id !== "", "an element id is not empty");
  return document.getElementById(id) as T;
}

function flatKids(kids: Kid[]): (Node | string | number | true)[] {
  assert(Array.isArray(kids), "kids come as a list");
  const pending: Kid[] = [...kids].reverse(), out: (Node | string | number | true)[] = [];
  while (pending.length > 0) {
    const c = pending.pop();
    if (Array.isArray(c)) pending.push(...[...c].reverse());
    else if (c !== null && c !== undefined && c !== false) out.push(c);
  }
  assert(pending.length === 0, "every kid was visited");
  return out;
}

function h(tag: string, props?: Props | null, ...kids: Kid[]): HTMLElement {
  assert(tag !== "", "an element has a tag");
  assert(Array.isArray(kids), "kids come as a list");
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "class") e.className = String(v);
    else if (k === "text") e.textContent = String(v);
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v as EventListener);
    else e.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of flatKids(kids)) e.append(c instanceof Node ? c : String(c));
  return e;
}

function put(el: Element, ...kids: Kid[]) {
  assert(el instanceof Element, "put fills an element");
  assert(Array.isArray(kids), "kids come as a list");
  const out: (Node | string)[] = [];
  for (const c of flatKids(kids)) out.push(c instanceof Node ? c : String(c));
  el.replaceChildren(...out);
}

function svg(tag: string, attrs: Record<string, string | number>, text?: string): SVGElement {
  assert(tag !== "", "an SVG element has a tag");
  assert(typeof attrs === "object", "attributes are a record");
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  if (text !== undefined) el.textContent = text;
  return el;
}

function table(head: string[], rows: Kid[][]) {
  assert(head.length > 0, "a table has columns");
  assert(Array.isArray(rows), "rows come as a list");
  const heads: HTMLElement[] = [], body: HTMLElement[] = [];
  for (const x of head) heads.push(h("th", { scope: "col", text: x }));
  for (const r of rows) {
    const cells: HTMLElement[] = [];
    for (const [j, c] of r.entries()) cells.push(j === 0 ? h("th", { scope: "row" }, c) : h("td", null, c));
    body.push(h("tr", null, cells));
  }
  return h("div", { class: "table-scroll" }, h("table", { class: "data" }, h("thead", null, h("tr", null, heads)), h("tbody", null, body)));
}

function dl(pairs: [string, Kid][]) {
  assert(Array.isArray(pairs), "pairs come as a list");
  const kids: HTMLElement[][] = [];
  for (const [k, v] of pairs) if (v !== null && v !== undefined && v !== "") kids.push([h("dt", { text: k }), h("dd", null, v)]);
  assert(kids.length <= pairs.length, "no pair is added twice");
  return h("dl", { class: "readout facts" }, kids);
}

function tex(t: string) {
  assert(typeof t === "string", "tex reads text");
  assert(t.length < 1e7, "tex reads bounded text");
  return t.replace(/\$([^$\n]+)\$/g, "\\($1\\)");
}

function typeset() {
  assert(typeof document.querySelectorAll === "function", "the page can be searched");
  const els = [...document.querySelectorAll("[data-math='']")];
  if (!els.length) return;
  for (const el of els) el.setAttribute("data-math", "done");
  typesetInlineMath(els);
}

async function decode(p: PackBlob): Promise<unknown> {
  return decodePack(p);
}

function tell(line: string) {
  assert(typeof line === "string", "a status line is text");
  assert($("export-status") !== null, "the page has a status line");
  $("export-status").textContent = line;
}

function to(patch: Patch, mode?: "push" | "replace") {
  assert(typeof patch === "object", "a patch is a record");
  assert(mode === undefined || mode === "push" || mode === "replace", "a known history mode");
  function act() {
    assert(app !== undefined, "the app is running");
    assert(typeof patch === "object", "a patch is a record");
    app.set(patch, mode);
  }
  return act;
}

function persistKnown(): boolean {
  assert(typeof known === "object", "known marks are a record");
  assert(known !== null, "known marks exist");
  D.profile = { known };
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(known));
    storage = storageStep(storage, "write-ok");
  } catch {
    storage = storageStep(storage, "write-failed");
    return false;
  }
  return true;
}

function setKnown(id: string, depth: number | null) {
  assert(id !== "", "a known mark names an item");
  assert(depth === null || depth >= 0, "a depth is not negative");
  if (depth === null) delete known[id];
  else known[id] = Math.max(known[id] ?? -1, depth);
  persistKnown();
  app.set({}, "replace");
}

function markKnown(id: string, depth: number | null) {
  assert(id !== "", "a known mark names an item");
  assert(depth === null || depth >= 0, "a depth is not negative");
  function act() {
    assert(app !== undefined, "the app is running");
    assert(id !== "", "a known mark names an item");
    setKnown(id, depth);
  }
  return act;
}

function segs(list: Model.Segment[] | null | undefined, where: string) {
  assert(typeof where === "string", "a place is text");
  assert(segKey >= 0, "button keys count up");
  if (!list) return [];
  const out: Kid[] = [];
  for (const x of list) {
    if (typeof x === "string") {
      out.push(x.includes("$") ? h("span", { "data-math": "", text: tex(x) }) : x);
      continue;
    }
    const [text, ci] = x;
    out.push(h("button", { type: "button", class: "cw", "data-ci": ci, "data-where": where, "data-key": `k${segKey++}`, "aria-haspopup": "dialog", "aria-expanded": "false",
      "aria-label": `${text}: concept reminder for ${IX.concepts[ci]!.n}` }, text.includes("$") ? h("span", { "data-math": "", text: tex(text) }) : text));
  }
  return out;
}

function go(id: string, label: string, patch: Patch) {
  assert(id !== "", "a link names its target");
  assert(typeof label === "string", "a link has a label");
  return h("button", { type: "button", class: "link", "data-id": id, onclick: to(patch) }, label);
}

function theoremBtn(id: string, name: string) {
  assert(id !== "", "a theorem link names its target");
  assert(typeof name === "string", "a theorem link has a name");
  return go(id, name, { view: "proof", sel: id, proof: "", step: "", hyp: "" });
}

function conceptBtn(id: string, name: string) {
  assert(id !== "", "a concept link names its target");
  assert(typeof name === "string", "a concept link has a name");
  return go(id, name, { view: "concepts", concept: id });
}

function levelName(level: string | null | undefined) {
  assert(level === null || level === undefined || typeof level === "string", "a level is text");
  assert(Model.LEVELS.length === Model.LEVEL_NAMES.length, "every level has a name");
  return Model.LEVEL_NAMES[Model.LEVELS.indexOf(level ?? "")];
}

function stepNames(list: number[]): string[] {
  assert(Array.isArray(list), "step numbers come as a list");
  assert(list.every(Number.isInteger), "step numbers are integers");
  const out: string[] = [];
  for (const x of list) out.push(`step ${x + 1}`);
  return out;
}

function classes(...names: string[]) {
  assert(Array.isArray(names), "class names come as a list");
  assert(names.length < 20, "class names are few");
  return names.filter(Boolean).join(" ");
}

function stepClass(hl: Highlight, k: number) {
  assert(Number.isInteger(k), "a step is a number");
  assert(hl.mode !== undefined, "a highlight has a mode");
  const lit = hl.steps.includes(k), inp = hl.inputs.includes(k), outp = hl.outputs.includes(k);
  return classes(lit ? "hl" : "", inp ? "input" : "", outp ? "output" : "", hl.mode !== "none" && !lit && !inp && !outp ? "dim" : "");
}

function proofPicker(s: Surface, p: SProof) {
  assert(s.proofs.length > 0, "a picker needs proofs");
  assert(p.slug !== "", "a proof has a slug");
  const buttons: HTMLElement[] = [];
  for (const q of s.proofs) {
    const on = String(q.slug === p.slug);
    buttons.push(h("button", { type: "button", class: "button", "aria-pressed": on, "data-active": on, onclick: to({ proof: q.slug, step: "", hyp: "" }) }, q.name));
  }
  return h("div", { class: "proof-picker", role: "group", "aria-label": `Proofs of ${s.name}` },
    h("span", { class: "label", text: s.proofs.length > 1 ? `${s.proofs.length} proofs:` : "Proof:" }), buttons);
}

function hypItem(state: State, s: Surface, p: SProof, k: number) {
  const hy = s.hypotheses[k]!, hl = s.highlight;
  assert(hy !== undefined, "the hypothesis exists");
  assert(k >= 0, "a hypothesis index is not negative");
  let role: SProof["roles"][number] | undefined;
  for (const r of p.roles) if (!role && r.h === hy.id) role = r;
  const on = hl.hyps.includes(hy.id);
  const off = state.hyp === hy.id;
  const used = role?.unused ? h("span", { class: "note", text: " Not used in this proof." }) : h("span", { class: "note", text: ` Used at ${stepNames(role?.steps ?? []).join(", ")}.` });
  return h("li", { class: classes(on ? "hl" : "", hl.mode !== "none" && !on ? "dim" : "") || null },
    h("button", { type: "button", class: "button chip-btn", "aria-pressed": String(off), "data-active": String(off), "aria-label": `Highlight the steps that use hypothesis ${k + 1}`, onclick: to({ hyp: off ? "" : hy.id, step: "" }) }, `H${k + 1}`),
    " ", h("span", null, segs(hy.seg, `hypothesis ${k + 1}`)),
    role ? h("p", { class: "role" }, h("span", { class: "label", text: "Role: " }), segs(role.why, `the role of hypothesis ${k + 1}`), used) : null);
}

function hypNames(s: Surface, ids: string[]) {
  assert(Array.isArray(ids), "hypothesis ids come as a list");
  assert(Array.isArray(s.hypotheses), "a theorem lists its hypotheses");
  const out: string[] = [];
  for (const id of ids) {
    let at = -1;
    for (const [k, x] of s.hypotheses.entries()) if (at < 0 && x.id === id) at = k;
    out.push(`H${at + 1}`);
  }
  return out;
}

function lemmaLinks(lemmas: SProof["steps"][number]["lemmas"]) {
  assert(Array.isArray(lemmas), "lemmas come as a list");
  assert(lemmas.length > 0, "a citation needs lemmas");
  const out: Kid[] = [];
  for (const [j, l] of lemmas.entries()) out.push([j ? ", " : "", theoremBtn(l.id, l.name)]);
  return h("p", { class: "note" }, "Cites: ", out);
}

function stepItem(state: State, s: Surface, p: SProof, st: SProof["steps"][number]) {
  assert(st.number >= 1, "steps are numbered from one");
  assert(p.steps.includes(st), "the step is a step of the proof");
  const needs = [...hypNames(s, st.hyps), ...stepNames(st.inputs)];
  const gives = st.conclusion ? ["the conclusion"] : stepNames(st.outputs);
  const on = String(state.step === st.id);
  return h("li", { class: stepClass(s.highlight, st.k) || null, id: `step-${st.number}` },
    h("div", { class: "step-head" },
      h("button", { type: "button", class: "button chip-btn", "aria-pressed": on, "data-active": on, "aria-label": `Highlight the inputs and outputs of step ${st.number}`, onclick: to({ step: state.step === st.id ? "" : st.id, hyp: "" }) }, String(st.number)),
      h("span", { class: "step-slogan" }, segs(st.slogan, `step ${st.number}`))),
    h("p", { class: "io note", text: `Needs: ${needs.join(", ") || "nothing earlier"}. Gives: ${gives.join(", ") || "nothing later"}.` }),
    h("details", { class: "arg" }, h("summary", { text: "Full argument" }), h("p", null, segs(st.detail, `step ${st.number}`)), st.lemmas.length ? lemmaLinks(st.lemmas) : null));
}

function hypsAndSteps(state: State, s: Surface, p: SProof) {
  assert(p.steps.length > 0, "a proof has steps");
  assert(Array.isArray(s.hypotheses), "a theorem lists its hypotheses");
  const hyps: HTMLElement[] = [], steps: HTMLElement[] = [];
  for (let k = 0; k < s.hypotheses.length; k++) hyps.push(hypItem(state, s, p, k));
  for (const st of p.steps) steps.push(stepItem(state, s, p, st));
  return h("div", { class: "proof-text" }, h("h3", { text: "Hypotheses and their roles" }), h("ul", { class: "hyps" }, hyps), h("h3", { text: "Steps" }), h("ol", { class: "steps" }, steps),
    s.conclusion ? h("p", { class: "conclusion" }, h("span", { class: "label", text: "Conclusion: " }), segs(s.conclusion, "the conclusion")) : null);
}

function proofGrid(state: State, s: Surface, p: SProof) {
  assert(p.steps.length > 0, "a proof has steps");
  assert(s.proofs.length > 0, "a proof grid needs proofs");
  return h("div", { class: "proof-grid" }, hypsAndSteps(state, s, p),
    h("figure", { class: "diagram" }, h("div", { class: "card" }, proofDiagram(state, s, p),
      h("p", { class: "note", text: "Dashed lines: a hypothesis used at a step. Solid arrows: a step whose output the next step uses. Select a hypothesis or a step to highlight it." })),
      h("figcaption", { text: `Diagram of the ${p.name} proof` })));
}

function texSpan(text: string) {
  assert(typeof text === "string", "texSpan reads text");
  if (!text.includes("$")) return h("span", { text });
  return h("span", { "data-math": "", text: tex(text) });
}

function richMathKids(text: string): Kid[] {
  assert(typeof text === "string", "richMathKids reads text");
  const maths: string[] = [];
  const safe = text.replace(/\$[^$\n]+\$/g, (m) => `\x00M${maths.push(m) - 1}\x00`);
  const restore = (s: string) => s.replace(/\x00M(\d+)\x00/g, (_, idx) => maths[Number(idx)] ?? "");
  const out: Kid[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(safe)) !== null) {
    if (m.index > last) out.push(texSpan(restore(safe.slice(last, m.index))));
    const tok = m[0];
    if (tok.startsWith("**")) out.push(h("strong", null, texSpan(restore(tok.slice(2, -2)))));
    else if (tok.startsWith("`")) out.push(h("code", { text: restore(tok.slice(1, -1)) }));
    else out.push(h("em", null, texSpan(restore(tok.slice(1, -1)))));
    last = m.index + tok.length;
  }
  if (last < safe.length) out.push(texSpan(restore(safe.slice(last))));
  return out;
}

function atlasBadgesOf(a: NonNullable<Surface["atlas"]>): HTMLElement[] {
  const out: HTMLElement[] = [];
  if (a.rank != null) out.push(h("span", { class: "atlas-badge num", text: `Atlas #${a.rank}` }));
  if (a.roleName) out.push(h("span", { class: `atlas-badge role-${a.role ?? "other"}`, text: a.roleName }));
  if (a.reviewed) out.push(h("span", { class: "atlas-badge role-reviewed", text: "Reviewed" }));
  if (a.area) out.push(h("span", { class: "atlas-badge", text: a.area }));
  if (a.subfield) out.push(h("span", { class: "atlas-badge", text: a.subfield }));
  if (a.roiScore != null) out.push(h("span", { class: "atlas-badge num", text: `ROI ${a.roiScore.toFixed(1)}` }));
  if (a.twinKind || a.twins.length) {
    const label = a.twinKind === "quantitative" ? "Quantitative ↔ Qualitative twin" : a.twinKind === "qualitative" ? "Qualitative ↔ Quantitative twin" : "Paired twin";
    out.push(h("span", { class: `atlas-badge twin-${a.twinKind ?? "paired"}`, text: label }));
  }
  if (a.tsPapers != null && a.tsPapers > 0) {
    out.push(h("span", { class: "atlas-badge num", text: `TS: ${a.tsPapers}p${a.tsCats ? ` / ${a.tsCats}c` : ""}` }));
  }
  return out;
}

function atlasRefList(items: { id: string, name: string, rank: number | null, twinKind?: string | null }[], showKind = false): Kid[] {
  const out: Kid[] = [];
  for (const [j, item] of items.entries()) {
    const tag = showKind ? (item.twinKind === "quantitative" ? " [Quant]" : item.twinKind === "qualitative" ? " [Qual]" : "") : "";
    const label = `${item.rank != null ? `#${item.rank} ` : ""}${item.name}${tag}`;
    out.push([j ? ", " : "", theoremBtn(item.id, label)]);
  }
  return out;
}

function learnerAtlasCard(s: Surface): HTMLElement | null {
  const a = s.atlas;
  if (!a) return null;
  const hasNotes = Boolean(a.noteLead || a.noteBullets.length);
  return h("section", { class: "atlas-card card", "aria-label": "Research Atlas" },
    h("div", { class: "atlas-badges" }, atlasBadgesOf(a)),
    a.partName ? h("p", { class: "note", text: a.partName }) : null,
    a.homonymNote ? h("p", { class: "note" }, h("strong", { text: "Disambiguation: " }), texSpan(a.homonymNote)) : null,
    a.infoGain ? h("p", null, h("strong", { text: "Info Gain (Research ROI): " }), texSpan(a.infoGain)) : null,
    a.whenToPull ? h("p", null, h("strong", { text: "When to pull: " }), texSpan(a.whenToPull)) : null,
    a.overpoweredShortcut ? h("p", null, h("strong", { text: "Overpowered shortcut: " }), texSpan(a.overpoweredShortcut)) : null,
    a.intuition ? h("p", null, h("strong", { text: "Intuition: " }), texSpan(a.intuition)) : null,
    a.twins.length ? h("p", { class: "atlas-twins" }, h("strong", { text: "Qual ↔ Quant twins: " }), atlasRefList(a.twins, true)) : null,
    a.dagUp.length ? h("p", { class: "atlas-twins" }, h("strong", { text: "↑ Abstracted by: " }), atlasRefList(a.dagUp)) : null,
    a.dagDown.length ? h("p", { class: "atlas-twins" }, h("strong", { text: "↓ Subsumes: " }), atlasRefList(a.dagDown)) : null,
    a.dagDrives.length ? h("p", { class: "atlas-twins" }, h("strong", { text: "⇒ Drives: " }), atlasRefList(a.dagDrives)) : null,
    hasNotes ? h("div", { class: "study-notes" },
      h("p", { class: "label", text: a.reviewed ? "Reviewed Q&A study notes" : "Research note" }),
      a.noteLead ? h("p", null, ...richMathKids(a.noteLead)) : null,
      a.noteBullets.length ? h("ul", null, ...a.noteBullets.map((b) => h("li", null, ...richMathKids(b)))) : null) : null,
    h("p", { class: "note" },
      h("a", { href: `/theorem-explorer/#view=catalog&sel=${encodeURIComponent(s.id)}`, text: "Inspect scores & taxonomy in Theorem Explorer →" })));
}

function surfaceParts(state: State, s: Surface): Kid[] {
  assert(s.name !== "", "a theorem has a name");
  assert(Array.isArray(s.proofs), "a theorem lists its proofs");
  const parts: Kid[] = [
    h("p", { class: "eyebrow" }, h("span", { text: s.type }), h("span", { text: `${levelName(s.level)} level` }), h("span", { text: s.id })),
    h("h2", { id: "theorem-name", text: s.name }),
    learnerAtlasCard(s),
    h("p", { class: "statement" }, segs(s.statement, "the statement")),
    s.statementBasis !== "authored" ? h("p", { class: "note", text: `Statement: ${s.statementBasis}. No authored statement or proof is in this snapshot yet.` }) : null,
  ];
  if (!s.proofs.length) {
    parts.push(h("p", { class: "callout", text: s.unknown ? `No proof: ${s.unknown}` : "No proof is authored for this theorem in this snapshot. The proof content is unknown here, not empty." }));
  } else {
    const p = s.proof!;
    parts.push(proofPicker(s, p), h("p", { class: "slogan" }, segs(p.slogan, "the proof slogan")), proofGrid(state, s, p));
  }
  parts.push(disclosures(state, s));
  return parts;
}

function walkRow(p: SProof | null, state: State) {
  assert(state.step !== undefined, "the state names a step");
  assert(p === null || p.steps.length > 0, "a proof has steps");
  const walk = $<HTMLInputElement>("walk");
  $("walk-row").hidden = !p;
  if (!p) return;
  let k = -1;
  for (const [i, st] of p.steps.entries()) if (k < 0 && st.id === state.step) k = i;
  walk.max = String(p.steps.length);
  walk.value = String(k + 1);
  $("walk-value").textContent = k >= 0 ? `step ${k + 1} of ${p.steps.length}` : `the whole proof (${VisualKit.count(p.steps.length, "step")})`;
}

function renderSurface(state: State, d: Derived) {
  segKey = 0;
  const s = d.surface;
  assert(s !== undefined, "the view derives a surface");
  assert(state.view === "proof", "the surface shows in the proof view");
  const pick = $<HTMLInputElement>("pick");
  if (document.activeElement !== pick) pick.value = s.name;
  put($("surface"), ...surfaceParts(state, s));
  walkRow(s.proof, state);
}

function relPhrase(r: Surface["relations"][number]) {
  assert(r.type !== "", "a relation has a type");
  assert(r.dir === "out" || r.dir === "in", "a relation has a direction");
  const map: Record<string, [string, string]> = { "special-case": ["is a special case of", "has as a special case"], generalization: ["generalizes", "is generalized by"], consequence: ["is a consequence of", "has as a consequence"], equivalent: ["is equivalent to", "is equivalent to"] };
  return map[r.type]?.[r.dir === "out" ? 0 : 1] ?? r.type;
}

function otherProofs(s: Surface, p: SProof) {
  assert(s.proofs.length > 0, "a theorem with a proof lists proofs");
  assert(p.slug !== "", "a proof has a slug");
  const out: Kid[] = [];
  const alt: Surface["proofs"] = [];
  for (const q of s.proofs) if (q.slug !== p.slug) alt.push(q);
  for (const [j, q] of alt.entries()) out.push([j ? ", " : "", h("button", { type: "button", class: "link", onclick: to({ proof: q.slug, step: "", hyp: "" }) }, q.name)]);
  return h("p", null, h("strong", { text: "Other proofs of this theorem: " }), alt.length ? out : "none in this snapshot.");
}

function proofMoves(p: SProof) {
  assert(Array.isArray(p.mechanisms), "a proof lists its moves");
  assert(p.id !== "", "a proof has an id");
  const out: Kid[] = [];
  for (const [j, m] of p.mechanisms.entries()) out.push([j ? "; " : "", go(m.id, m.name, { view: "graph", gfocus: m.id, gopen: "" }), ` (${m.slogan.replace(/\.$/, "")}; in ${m.others} other proofs)`]);
  return h("p", null, h("strong", { text: "Proof moves: " }), p.mechanisms.length ? out : "none named.");
}

function relatedLists(s: Surface): Kid[] {
  assert(Array.isArray(s.relations), "a theorem lists relations");
  assert(Array.isArray(s.prerequisites), "a theorem lists prerequisites");
  const rel: Kid[] = [], pre: Kid[] = [];
  for (const [j, r] of s.relations.entries()) rel.push([j ? "; " : "", `${relPhrase(r)} `, theoremBtn(r.id, r.name)]);
  for (const [j, r] of s.prerequisites.entries()) pre.push([j ? ", " : "", theoremBtn(r.id, r.name)]);
  return [s.relations.length ? h("p", null, h("strong", { text: "Related theorems (not proofs): " }), rel) : null,
    s.prerequisites.length ? h("p", null, h("strong", { text: "Judged prerequisites: " }), pre) : null];
}

function alternativesBlock(s: Surface, p: SProof) {
  assert(p.slug !== "", "a proof has a slug");
  assert(s.id !== "", "a theorem has an id");
  return h("details", { class: "more" }, h("summary", { text: "Alternative proofs, mechanisms and connections" }),
    otherProofs(s, p), proofMoves(p), relatedLists(s),
    h("p", null, go(s.id, "Show this theorem in the theory graph", { view: "graph", gfocus: s.id, gopen: p.id }), " · ", go(s.id, "Show its prerequisite tree", { view: "tree", troot: s.id })));
}

function knownControl(state: State, s: Surface) {
  assert(s.id !== "", "a theorem has an id");
  assert(Model.DEPTHS.includes(state.depth), "the depth is a known depth");
  if (known[s.id] === undefined) return h("button", { type: "button", class: "button", onclick: markKnown(s.id, Model.DEPTHS.indexOf(state.depth)) }, `Mark known (${state.depth})`);
  return h("p", null, `Marked known (${Model.DEPTHS[known[s.id]!]}). `, h("button", { type: "button", class: "link", onclick: markKnown(s.id, null) }, "Unmark known"));
}

function scoresBlock(state: State, s: Surface) {
  assert(s.scores !== undefined, "a theorem has scores");
  assert(s.effort.length >= 3, "a theorem has three study bands");
  const comp: string[][] = [];
  for (const [k, n] of Model.COMPONENT_NAMES.entries()) comp.push([n, s.scores[k] === "n" ? "na" : String(s.scores[k])]);
  return h("details", { class: "more" }, h("summary", { text: "Scores and study estimates" }),
    h("p", null, `Aggregate under the ${state.preset} weights: `, h("strong", { class: "num", text: Model.scoreLabel(s.score.v) }), s.score.v === null ? ` (interval ${s.score.lo} to ${s.score.hi})` : "", `. Confidence ${s.confidence}. These are judged scores from the Theorem Explorer (te-rubric/1).`),
    table(["Component", "Score (0 to 4)"], comp),
    h("p", { class: "note", text: `Study estimate (judged band) to understand: ${Model.bandLabel(s.effort[0]!)}; to apply: ${Model.bandLabel(s.effort[1]!)}; to prove: ${Model.bandLabel(s.effort[2]!)}.` }),
    knownControl(state, s));
}

function disclosures(state: State, s: Surface) {
  assert(s.id !== "", "a theorem has an id");
  assert(Array.isArray(s.evidence), "a theorem lists evidence");
  const p = s.proof;
  const out: Kid[] = [];
  if (p) {
    out.push(h("details", { class: "more" }, h("summary", { text: "Scope and cases" }), h("p", null, segs(p.scope, "the scope"))), alternativesBlock(s, p), evidenceBlock(s, p));
  } else {
    out.push(h("details", { class: "more" }, h("summary", { text: "Evidence and sources" }), evidenceList(s.evidence), formalBlock(s.formal)));
  }
  out.push(scoresBlock(state, s));
  if (s.note) out.push(h("details", { class: "more" }, h("summary", { text: "Catalog note (Theorem Explorer judge)" }), h("p", { "data-math": "", text: tex(s.note) })));
  return out;
}

function formalBlock(f: Surface["formal"]) {
  assert(f === null || f === undefined || typeof f.decl === "string", "a formal record names a declaration");
  assert(f === null || f === undefined || f.evidence !== undefined, "a formal record has evidence");
  if (!f) return h("p", { class: "note", text: "Formal declaration: none linked in the pinned mathlib." });
  const e = f.evidence;
  return dl([["Formal declaration", h("code", { text: f.decl })],
    ["Location", e.file ? [`${e.file}, lines ${e.lines![0]}-${e.lines![1]}, mathlib commit ${String(e.revision).slice(0, 12)} `, e.url ? h("a", { href: e.url, rel: "noopener", text: "(online)" }) : null] : `mathlib commit ${String(e.revision).slice(0, 12)}; location not recorded`],
    ["Difference from the statement above", f.difference ?? (f.difference === null ? "none recorded" : null)],
    ["Lean signature", f.sig ? h("pre", { class: "lean", text: f.sig }) : null]]);
}

function evidenceItem(e: Evidence) {
  assert(typeof e.kind === "string", "evidence has a kind");
  assert(typeof e.status === "string", "evidence has a status");
  return h("li", null, h("strong", { text: `${e.kind} (${e.status})` }), `: ${String(e.claim ?? "").replace(/\s+/g, " ").slice(0, 300)} `,
    h("span", { class: "note", text: [e.location, e.revision ? `revision ${String(e.revision).slice(0, 12)}` : null, e.reuse ? `reuse ${e.reuse}` : null].filter(Boolean).join("; ") }), " ",
    e.url ? h("a", { href: e.url, rel: "noopener", text: "Link (online)" }) : null);
}

function evidenceList(evs: Evidence[]) {
  assert(Array.isArray(evs), "evidence comes as a list");
  assert(evs.length < 1e6, "evidence is bounded");
  const items: HTMLElement[] = [];
  for (const e of evs) items.push(evidenceItem(e));
  return h("ul", { class: "evidence" }, items);
}

function sourceText(src: SProof["source"]) {
  assert(typeof src.kind === "string", "a source has a kind");
  assert(src.note === undefined || typeof src.note === "string" || src.note === null, "a source note is text");
  const note = src.note ? ` (${src.note})` : "";
  if (src.kind === "lean") return `mathlib declaration ${src.decl}: ${src.follows ? "the proof follows its route" : "the proof takes another route"}${note}`;
  if (src.kind === "web") return `web page ${src.url}${note}`;
  if (src.kind === "cited") return `published proof: ${src.ref}${note}`;
  return `authored${src.note ? `: ${src.note}` : ""}`;
}

function evidenceBlock(s: Surface, p: SProof) {
  const v = p.verification;
  const src = p.source;
  assert(v !== undefined, "a proof has verification");
  assert(src !== undefined, "a proof has a source");
  return h("details", { class: "more" }, h("summary", { text: "Evidence and verification" }),
    table(["Status", "For this proof", "Meaning"], [
      ["Formal declaration", v.formalDeclaration.present ? `yes: ${v.formalDeclaration.decl}` : "no", "A declaration of the theorem exists in the pinned mathlib. It does not check this explanation."],
      ["Authored explanation", `yes: ${v.authoredExplanation.route}`, "A person or the judge model wrote these steps."],
      ["Checked correspondence", v.checkedCorrespondence.present ? "yes" : "no", "A review confirmed that the steps match the formal proof."],
      ["Lean-checked proof", v.leanCheckedProof.present ? "yes" : "no", "Lean checked this specific proof artifact. No explanation here is a Lean artifact."]]),
    h("p", null, h("strong", { text: "Source of the proof: " }), sourceText(src), src.url && src.kind !== "web" ? [" ", h("a", { href: src.url, rel: "noopener", text: "(online)" })] : null),
    formalBlock(s.formal),
    s.formal && s.formal.difference ? h("p", { class: "callout", text: `The formal declaration differs from the statement: ${s.formal.difference}` }) : null,
    h("h4", { text: "Evidence records" }), evidenceList([...p.evidence, ...s.evidence]));
}

function stepLayers(p: SProof): number[] {
  const n = p.steps.length;
  assert(n > 0, "a proof has steps");
  assert(p.edges.length < n * n, "edges join distinct steps");
  const layer = Array<number>(n).fill(1);
  for (let pass = 0; pass < n; pass++) for (const [a, b] of p.edges) layer[b] = Math.max(layer[b]!, layer[a]! + 1);
  return layer;
}

function diagramRows(s: Surface, p: SProof): DNode[][] {
  assert(Array.isArray(s.hypotheses), "a theorem lists its hypotheses");
  assert(p.steps.length > 0, "a proof has steps");
  const layer = stepLayers(p);
  const rows: DNode[][] = [[]];
  for (const [k, hy] of s.hypotheses.entries()) rows[0]!.push({ kind: "h", id: hy.id, label: `H${k + 1}`, text: Model.flat(hy.seg) });
  const maxL = Math.max(1, ...layer);
  for (let L = 1; L <= maxL; L++) {
    const row: DNode[] = [];
    for (const st of p.steps) if (layer[st.k] === L) row.push({ kind: "s", k: st.k, id: st.id, label: String(st.number), text: Model.flat(st.slogan) });
    rows.push(row);
  }
  rows.push([{ kind: "c", id: "conclusion", label: "∴", text: "Conclusion" }]);
  return rows;
}

function nodeKey(node: DNode) {
  assert(node.id !== "", "a node has an id");
  assert(node.kind === "s" || node.kind === "h" || node.kind === "c", "a node has a known kind");
  return node.kind === "s" ? `s${node.k}` : node.kind === "h" ? `h${node.id}` : "c";
}

const W = 340, rowH = 64, boxH = 46, gap = 8, P = 6;

function layoutRows(rows: DNode[][]) {
  assert(rows.length >= 2, "a diagram has at least a hypothesis row and a conclusion row");
  assert(rows[rows.length - 1]!.length === 1, "the last row is the conclusion");
  const pos: Map<string, Pos> = new Map();
  for (const [r, row] of rows.entries()) {
    const m = Math.max(1, row.length);
    const w = (W - P * 2 - gap * (m - 1)) / m;
    for (const [j, node] of row.entries()) pos.set(nodeKey(node), { x: P + j * (w + gap), y: P + r * rowH, w });
  }
  return pos;
}

function arrowEdge(pos: Map<string, Pos>, a: string, b: string, cls: string) {
  const A = pos.get(a)!, B = pos.get(b)!;
  assert(A !== undefined, "the edge starts at a node");
  assert(B !== undefined, "the edge ends at a node");
  const x1 = A.x + A.w / 2, y1 = A.y + boxH, x2 = B.x + B.w / 2, y2 = B.y;
  return svg("path", { class: cls, d: `M${x1.toFixed(1)} ${y1}C${x1.toFixed(1)} ${(y1 + y2) / 2} ${x2.toFixed(1)} ${(y1 + y2) / 2} ${x2.toFixed(1)} ${y2 - 2}`, "marker-end": "url(#arrow)" });
}

function roleClass(hl: Highlight, h0: string, k: number) {
  assert(typeof h0 === "string", "a role names a hypothesis");
  assert(Number.isInteger(k), "a role names a step");
  return `role${hl.hyps.includes(h0) && (hl.steps.includes(k) || hl.mode === "hypothesis") ? " hl" : hl.mode !== "none" ? " dim" : ""}`;
}

function flowClass(hl: Highlight, a: number, b: number) {
  assert(Number.isInteger(a), "a flow starts at a step");
  assert(Number.isInteger(b), "a flow ends at a step");
  let lit = hl.mode === "hypothesis" && hl.steps.includes(a) && hl.steps.includes(b);
  for (const e of hl.edges) if (e[0] === a && e[1] === b) lit = true;
  return `flow${lit ? " hl" : hl.mode !== "none" ? " dim" : ""}`;
}

function diagramEdges(p: SProof, hl: Highlight, pos: Map<string, Pos>) {
  assert(pos.size > 0, "the diagram has nodes");
  assert(Array.isArray(p.roles), "a proof lists roles");
  const eg = svg("g", { class: "edges" });
  for (const r of p.roles) for (const k of r.steps) eg.append(arrowEdge(pos, `h${r.h}`, `s${k}`, roleClass(hl, r.h, k)));
  for (const [a, b] of p.edges) eg.append(arrowEdge(pos, `s${a}`, `s${b}`, flowClass(hl, a, b)));
  eg.append(arrowEdge(pos, `s${p.conclusion}`, "c", "flow"));
  return eg;
}

function wrapLines(text: string, chars: number) {
  assert(chars >= 6, "a line holds at least six characters");
  assert(typeof text === "string", "node text is text");
  const words = text.replace(/\$[^$]*\$/g, "…").split(/\s+/);
  const lines = [""];
  for (const w of words) {
    if ((lines[lines.length - 1] + " " + w).trim().length > chars) {
      if (lines.length === 2) { lines[1] += "…"; break; }
      lines.push(w);
    } else lines[lines.length - 1] = (lines[lines.length - 1] + " " + w).trim();
  }
  return lines;
}

function activate(el: Element, act: () => void) {
  assert(typeof act === "function", "an action is a function");
  assert(el instanceof Element, "an action binds to an element");
  el.addEventListener("click", act);
  el.addEventListener("keydown", onActivateKey(act));
}

function onActivateKey(act: () => void) {
  assert(typeof act === "function", "an action is a function");
  assert(act.length === 0, "an action takes no argument");
  function onKey(ev: Event) {
    assert(ev.type === "keydown", "this reads keydown");
    assert(typeof (ev as KeyboardEvent).key === "string", "a key event names its key");
    const k = (ev as KeyboardEvent).key;
    if (k === "Enter" || k === " ") { ev.preventDefault(); act(); }
  }
  return onKey;
}

function nodeAction(state: State, node: DNode) {
  assert(node.kind !== "c", "the conclusion node has no action");
  assert(node.id !== "", "a node has an id");
  function act() {
    assert(app !== undefined, "the app is running");
    assert(node.kind !== "c", "the conclusion node has no action");
    app.set(node.kind === "h" ? { hyp: state.hyp === node.id ? "" : node.id, step: "" } : { step: state.step === node.id ? "" : node.id, hyp: "" });
  }
  return act;
}

function nodeClass(node: DNode, hl: Highlight, p: SProof) {
  assert(node.kind === "s" || node.kind === "h" || node.kind === "c", "a node has a known kind");
  assert(hl.mode !== undefined, "a highlight has a mode");
  const on = node.kind === "s" ? hl.steps.includes(node.k) : node.kind === "h" ? hl.hyps.includes(node.id) : false;
  const io = node.kind === "s" && (hl.inputs.includes(node.k) ? " input" : hl.outputs.includes(node.k) ? " output" : "");
  const dim = hl.mode !== "none" && !on && !io && node.kind !== "c";
  return `pnode ${node.kind}${on ? " hl" : ""}${io || ""}${dim ? " dim" : ""}${node.kind === "s" && node.k === p.conclusion ? " concl" : ""}`;
}

function diagramNode(state: State, p: SProof, hl: Highlight, node: DNode, P0: Pos) {
  assert(P0.w > 0, "a node box has a width");
  assert(node.text !== undefined, "a node has text");
  const g = svg("g", { class: nodeClass(node, hl, p) });
  g.append(svg("rect", { x: P0.x.toFixed(1), y: P0.y, width: P0.w.toFixed(1), height: boxH, rx: node.kind === "h" ? 14 : 4 }));
  const lines = wrapLines(node.text, Math.max(6, Math.floor((P0.w - 26) / 6.2)));
  g.append(svg("text", { class: "badge", x: (P0.x + 6).toFixed(1), y: P0.y + 18 }, node.label));
  for (const [j, t] of lines.entries()) g.append(svg("text", { x: (P0.x + 22).toFixed(1), y: P0.y + 18 + j * 14 }, t));
  g.append(svg("title", {}, `${node.label}: ${node.text}`));
  if (node.kind !== "c") {
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", node.kind === "h" ? `Hypothesis ${node.label}: highlight the steps that use it` : `Step ${node.label}: highlight its inputs and outputs`);
    activate(g, nodeAction(state, node));
  }
  return g;
}

function proofDiagram(state: State, s: Surface, p: SProof) {
  const hl = s.highlight;
  const n = p.steps.length;
  assert(n > 0, "a proof has steps");
  assert(s.name !== "", "a theorem has a name");
  const rows = diagramRows(s, p);
  const H = P * 2 + rows.length * rowH - (rowH - boxH);
  const pos = layoutRows(rows);
  const out = svg("svg", { class: "chart pdiag", viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": `Diagram of the ${p.name} proof of ${s.name}: ${n} steps; the step list gives the same structure as text` });
  const defs = svg("defs", {}), ng = svg("g", { class: "nodes" });
  const eg = diagramEdges(p, hl, pos);
  out.append(defs, eg, ng);
  const marker = svg("marker", { id: "arrow", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" });
  defs.append(marker);
  marker.append(svg("path", { d: "M0 0L10 5L0 10z", class: "arrowhead" }));
  for (const row of rows) for (const node of row) ng.append(diagramNode(state, p, hl, node, pos.get(nodeKey(node))!));
  return out;
}

function reminderHead(r: ReturnType<typeof Model.reminderOf>) {
  assert(r.name !== "", "a reminder names its concept");
  assert(typeof r.kind === "string", "a reminder has a kind");
  return h("p", { class: "rem-name" }, h("strong", { text: r.name }), h("span", { class: "note", text: ` ${r.kind}${r.level ? `, ${levelName(r.level)}` : ""}` }));
}

function usedAtLinks(r: ReturnType<typeof Model.reminderOf>) {
  assert(Array.isArray(r.usedAt), "a reminder lists its steps");
  assert(Array.isArray(r.hyps), "a reminder lists its hypotheses");
  const out: Kid[] = [];
  for (const [j, u] of r.usedAt.entries()) out.push([j ? "; " : "", h("a", { href: `#step-${u.number}`, onclick: scrollToStep(u.number) }, `step ${u.number}`)]);
  return h("p", null, h("span", { class: "label", text: "Used at " }), r.usedAt.length ? out : "no step of this proof", r.hyps.length ? `; hypotheses ${r.hyps.join(", ")}` : "");
}

function scrollToStep(number: number) {
  assert(Number.isInteger(number), "a step number is an integer");
  assert(number >= 1, "steps are numbered from one");
  function scroll(ev: Event) {
    assert(ev.type === "click", "this reads click");
    assert(number >= 1, "steps are numbered from one");
    ev.preventDefault();
    $(`step-${number}`)?.scrollIntoView({ block: "center" });
  }
  return scroll;
}

function reminderActions(r: ReturnType<typeof Model.reminderOf>) {
  assert(r.id !== "", "a reminder names its concept");
  assert(typeof app.state.concept === "string", "the state names a concept");
  const on = app.state.concept === r.id;
  return h("div", { class: "actions" },
    h("button", { type: "button", class: "button", onclick: toggleConcept(r.id) }, on ? "Stop highlighting" : "Highlight its steps"),
    h("button", { type: "button", class: "button", onclick: openConceptAndClose(r.id) }, "Open the concept page"),
    h("button", { type: "button", class: "button close", "aria-label": "Close the reminder (Escape)", onclick: closeAndFocus }, "Close"));
}

function toggleConcept(id: string) {
  assert(id !== "", "a concept id is not empty");
  assert(typeof id === "string", "a concept id is text");
  function act() {
    assert(app !== undefined, "the app is running");
    assert(id !== "", "a concept id is not empty");
    app.set({ concept: app.state.concept === id ? "" : id, step: "", hyp: "" }, "replace");
  }
  return act;
}

function openConceptAndClose(id: string) {
  assert(id !== "", "a concept id is not empty");
  assert(typeof id === "string", "a concept id is text");
  function act() {
    assert(app !== undefined, "the app is running");
    assert(id !== "", "a concept id is not empty");
    closePop(false);
    app.set({ view: "concepts", concept: id });
  }
  return act;
}

function closeAndFocus() {
  assert(pop !== undefined, "the reminder box exists");
  assert(typeof closePop === "function", "the close routine exists");
  closePop(true);
}

function reminderContent(ci: number, where: string, expanded: boolean) {
  assert(Number.isInteger(ci), "a concept index is an integer");
  assert(typeof where === "string", "a place is text");
  const r = Model.reminderOf(D, ci, app.derived.surface);
  const def = r.definition;
  const head = reminderHead(r);
  const shortText = r.reminder ? h("p", null, segsPlain(r.reminder)) : def ? h("p", null, segsPlain(def, 220)) : h("p", { class: "note", text: "No reminder is written for this concept yet." });
  if (!expanded) return [head, shortText, h("p", { class: "note", text: "Click, tap or press Enter to pin the full reminder." })];
  const why = r.why ? segsPlain(r.why) : r.proofName ? `The ${r.proofName} proof marks it without a note.` : "No proof is selected.";
  const examples: HTMLElement[] = [];
  for (const e of r.examples) examples.push(h("li", null, segsPlain(e)));
  return [head,
    r.reminder ? h("p", null, h("span", { class: "label", text: "In short " }), segsPlain(r.reminder)) : null,
    h("p", null, h("span", { class: "label", text: "Definition " }), def ? segsPlain(def) : "no definition text in this snapshot", r.definitionBasis && r.definitionBasis !== "authored" ? h("span", { class: "note", text: ` (${r.definitionBasis})` }) : null),
    h("p", null, h("span", { class: "label", text: "Why here " }), why, h("span", { class: "note", text: ` (at ${where})` })),
    usedAtLinks(r),
    r.examples.length ? h("details", null, h("summary", { text: "Examples" }), h("ul", null, examples)) : null,
    reminderActions(r)];
}

function segsPlain(sg: Model.Segment[], max?: number) {
  assert(Array.isArray(sg), "segments come as a list");
  assert(max === undefined || max > 1, "a limit leaves room for the ellipsis");
  let t = Model.flat(sg);
  if (max && t.length > max) t = `${t.slice(0, max - 1)}…`;
  return t.includes("$") ? h("span", { "data-math": "", text: tex(t) }) : t;
}

function place(anchor: Element) {
  assert(pop !== undefined, "the reminder box exists");
  assert(anchor instanceof Element, "a reminder is placed at an element");
  const r = anchor.getBoundingClientRect();
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  pop.style.maxWidth = `${Math.min(360, vw - 16)}px`;
  pop.style.left = "8px";
  pop.style.top = "0px";
  const pw = pop.offsetWidth, ph = pop.offsetHeight;
  const left = Math.min(Math.max(8, r.left), vw - pw - 8);
  let top = r.bottom + 6;
  if (top + ph > vh - 8) top = Math.max(8, r.top - ph - 6);
  if (top + ph > vh - 8) top = Math.max(8, vh - ph - 8);
  pop.style.left = `${Math.max(8, left)}px`;
  pop.style.top = `${top}px`;
}

function collapseAll() {
  assert(pop !== undefined, "the reminder box exists");
  assert(document.body !== null, "the page has a body");
  for (const b of document.querySelectorAll(".cw[aria-expanded='true']")) b.setAttribute("aria-expanded", "false");
}

function openPop(anchor: HTMLElement, expanded: boolean) {
  assert(anchor instanceof HTMLElement, "a reminder opens at an element");
  assert(pop !== undefined, "the reminder box exists");
  clearTimeout(hideTimer);
  const ci = Number(anchor.getAttribute("data-ci")), where = anchor.getAttribute("data-where") ?? "";
  put(pop, ...reminderContent(ci, where, expanded));
  pop.hidden = false;
  pop.className = expanded ? "reminder pinned" : "reminder";
  pop.setAttribute("role", expanded ? "dialog" : "tooltip");
  pop.setAttribute("aria-label", `Reminder: ${IX.concepts[ci]!.n}`);
  collapseAll();
  if (expanded) anchor.setAttribute("aria-expanded", "true");
  place(anchor);
  typeset();
}

function closePop(refocus: boolean) {
  assert(typeof refocus === "boolean", "refocus is a flag");
  assert(pop !== undefined, "the reminder box exists");
  const key = pinned?.key;
  pinned = null;
  hoverAnchor = null;
  pop.hidden = true;
  collapseAll();
  if (refocus && key) {
    quiet = true;
    (document.querySelector(`.cw[data-key="${key}"]`) as HTMLElement | null)?.focus();
    quiet = false;
  }
}

function pin(b: HTMLElement) {
  assert(b instanceof HTMLElement, "a reminder pins at an element");
  assert(pop !== undefined, "the reminder box exists");
  if (pinned && pinned.key === b.getAttribute("data-key")) { closePop(true); return; }
  pinned = { key: b.getAttribute("data-key") ?? "", ci: Number(b.getAttribute("data-ci")), where: b.getAttribute("data-where") ?? "" };
  openPop(b, true);
  (pop.querySelector("button") as HTMLElement | null)?.focus({ preventScroll: true });
}

function wordOf(ev: Event) {
  assert(ev.target !== null, "an event has a target");
  assert(typeof ev.type === "string", "an event has a type");
  return (ev.target as Element).closest?.<HTMLElement>(".cw");
}

function onMouseOver(ev: MouseEvent) {
  assert(ev.type === "mouseover", "this reads mouseover");
  assert(typeof showHover === "function", "the hover routine exists");
  const b = wordOf(ev);
  if (b && !pinned) {
    clearTimeout(hideTimer);
    clearTimeout(showTimer);
    hoverAnchor = b;
    showTimer = setTimeout(showHover(b), 180);
  }
}

function showHover(b: HTMLElement) {
  assert(b instanceof HTMLElement, "a hover shows at an element");
  assert(typeof openPop === "function", "the open routine exists");
  function show() {
    assert(b instanceof HTMLElement, "a hover shows at an element");
    assert(pop !== undefined, "the reminder box exists");
    if (hoverAnchor === b && !pinned) openPop(b, false);
  }
  return show;
}

function hideSoon() {
  assert(pop !== undefined, "the reminder box exists");
  assert(typeof pop.hidden === "boolean", "the box can hide");
  if (!pinned) { pop.hidden = true; hoverAnchor = null; }
}

function onMouseOut(ev: MouseEvent) {
  assert(ev.type === "mouseout", "this reads mouseout");
  assert(typeof hideSoon === "function", "the hide routine exists");
  const b = wordOf(ev);
  if (b && !pinned) { clearTimeout(showTimer); hideTimer = setTimeout(hideSoon, 250); }
}

function onPopLeave() {
  assert(pop !== undefined, "the reminder box exists");
  assert(typeof hideSoon === "function", "the hide routine exists");
  if (!pinned) hideTimer = setTimeout(hideQuiet, 250);
}

function hideQuiet() {
  assert(pop !== undefined, "the reminder box exists");
  assert(typeof pop.hidden === "boolean", "the box can hide");
  if (!pinned) pop.hidden = true;
}

function onFocusIn(ev: FocusEvent) {
  assert(ev.type === "focusin", "this reads focusin");
  assert(pop !== undefined, "the reminder box exists");
  const b = wordOf(ev);
  if (b && !pinned && !quiet) openPop(b, false);
  else if (!b && !pinned && !pop.contains(ev.target as Node)) pop.hidden = true;
}

function onClick(ev: MouseEvent) {
  assert(ev.type === "click", "this reads click");
  assert(pop !== undefined, "the reminder box exists");
  const b = wordOf(ev);
  if (b) { ev.preventDefault(); pin(b); return; }
  if (pinned && !pop.contains(ev.target as Node)) closePop(false);
}

function onKeydown(ev: KeyboardEvent) {
  assert(ev.type === "keydown", "this reads keydown");
  assert(pop !== undefined, "the reminder box exists");
  if (ev.key !== "Escape" || pop.hidden) return;
  ev.stopPropagation();
  if (pinned) closePop(true);
  else { pop.hidden = true; hoverAnchor = null; }
}

function replacePop() {
  assert(pop !== undefined, "the reminder box exists");
  assert(pinned === null || pinned.key !== "", "a pinned reminder has a key");
  if (pinned) { const b = document.querySelector<HTMLElement>(`.cw[data-key="${pinned.key}"]`); if (b) place(b); } else pop.hidden = true;
}

function bindPopover() {
  pop = $("reminder");
  assert(pop !== null, "the page has a reminder box");
  assert(pinned === null, "no reminder starts pinned");
  document.addEventListener("mouseover", onMouseOver);
  document.addEventListener("mouseout", onMouseOut);
  pop.addEventListener("mouseenter", cancelHide);
  pop.addEventListener("mouseleave", onPopLeave);
  document.addEventListener("focusin", onFocusIn);
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKeydown, true);
  window.addEventListener("resize", replacePop);
  window.addEventListener("scroll", replacePop, { passive: true });
}

function cancelHide() {
  assert(pop !== undefined, "the reminder box exists");
  assert(typeof clearTimeout === "function", "timers exist");
  clearTimeout(hideTimer);
}

function repin() {
  assert(pinned === null || typeof pinned.key === "string", "a pinned reminder has a key");
  assert(pop !== undefined, "the reminder box exists");
  if (!pinned) return;
  const b = document.querySelector<HTMLElement>(`.cw[data-key="${pinned.key}"]`);
  if (!b) { closePop(false); return; }
  openPop(b, true);
}

function entryList(g: Graph) {
  assert(g.entry.length >= 0, "the entry list is a list");
  assert(!g.focus, "entry points show only without a focus");
  const items: HTMLElement[] = [];
  for (const e of g.entry) items.push(h("li", null, go(e.id, e.name, { gfocus: e.id, gopen: "" }), h("span", { class: "note", text: ` used in ${VisualKit.count(e.uses, "proof")}` })));
  return [h("h3", { text: "Start with a basic concept" }), h("ul", { class: "entry" }, items)];
}

function collapseTo(g: Graph, id: string) {
  assert(id !== "", "a collapse names a node");
  assert(Array.isArray(g.open), "a graph lists its open nodes");
  const rest: string[] = [];
  for (const x of g.open) if (x !== id) rest.push(x);
  return rest.join(",");
}

function expandTo(g: Graph, id: string) {
  assert(id !== "", "an expand names a node");
  assert(Array.isArray(g.open), "a graph lists its open nodes");
  return [...new Set([...g.open, id])].join(",").slice(0, 1000);
}

function openBtnFor(id: string, kind: string, label: string) {
  assert(id !== "", "an open button names a node");
  assert(typeof kind === "string", "a node has a kind");
  if (kind === "theorem") return h("button", { type: "button", class: "button", onclick: to({ view: "proof", sel: id, proof: "", step: "", hyp: "" }) }, "Open the theorem");
  if (kind === "concept") return h("button", { type: "button", class: "button", onclick: to({ view: "concepts", concept: id }) }, "Open the concept");
  if (kind === "proof") {
    const p = IX.proofs[IX.proofById.get(id)!];
    return h("button", { type: "button", class: "button", onclick: to({ view: "proof", sel: IX.theorems[p!.th]!.id, proof: Model.slugOf(id), step: "", hyp: "" }) }, "Open the proof");
  }
  return h("span", { class: "note", text: label ? "" : "" });
}

function edgeGroup(g: Graph, gr: Graph["lists"][number]["groups"][number]) {
  assert(gr.total >= 0, "a group counts its items");
  assert(Array.isArray(gr.items), "a group lists its items");
  const items: HTMLElement[] = [];
  for (const it of gr.items) items.push(h("li", null, h("button", { type: "button", class: "link", onclick: to({ gopen: expandTo(g, it.id) }) }, it.label), h("span", { class: "note", text: ` ${it.kind}; ${it.edge}` })));
  return h("details", { open: gr.total <= 12 ? true : null },
    h("summary", { text: `${gr.dir === "out" ? "" : "← "}${Model.EDGE_TYPES[gr.type as keyof typeof Model.EDGE_TYPES].label}${gr.dir === "out" ? " →" : ""} (${gr.total})` }),
    h("ul", { class: "edge-list" }, items));
}

function graphList(g: Graph, l: Graph["lists"][number]) {
  assert(l.id !== "", "a list names its node");
  assert(Array.isArray(l.groups), "a list has groups");
  const groups: HTMLElement[] = [];
  for (const gr of l.groups) groups.push(edgeGroup(g, gr));
  const other = l.id !== g.focus;
  return h("section", { class: "card" },
    h("h3", null, `${l.kind}: `, l.label),
    h("div", { class: "actions" },
      other ? h("button", { type: "button", class: "button", onclick: to({ gfocus: l.id, gopen: "" }) }, "Make it the focus") : null,
      other ? h("button", { type: "button", class: "button", onclick: to({ gopen: collapseTo(g, l.id) }) }, "Collapse") : null,
      openBtnFor(l.id, l.kind, l.label)),
    l.groups.length ? groups : h("p", { class: "note", text: "No edge in this snapshot." }));
}

function renderGraph(state: State, g: Graph) {
  assert(state.view === "graph", "the graph shows in the graph view");
  assert(Array.isArray(g.nodes), "a graph lists its nodes");
  const gpick = $<HTMLInputElement>("gpick");
  if (document.activeElement !== gpick) gpick.value = g.focus ? Model.nodeLabel(IX, g.focus) : "";
  put($("graph-entry"), g.focus ? null : entryList(g));
  $("graph-figure").hidden = !g.focus;
  if (!g.focus) { put($("graph-lists")); return; }
  drawGraph(g);
  put($("graph-legend"), legend());
  const lists: HTMLElement[] = [];
  for (const l of g.lists) lists.push(graphList(g, l));
  put($("graph-lists"), lists);
}

function swatch(width: number, height: number, inner: SVGElement) {
  assert(width > 0, "a swatch has a width");
  assert(height > 0, "a swatch has a height");
  const s = svg("svg", { width, height, "aria-hidden": "true" });
  s.append(inner);
  return s;
}

function legend() {
  assert(Object.keys(Model.EDGE_TYPES).length > 0, "there are edge types");
  assert(Object.keys(KIND_SHAPE).length > 0, "there are node kinds");
  const edges: HTMLElement[] = [], kinds: HTMLElement[] = [];
  for (const [k, v] of Object.entries(Model.EDGE_TYPES)) edges.push(h("span", { class: "legend-item" }, swatch(40, 10, svg("line", { class: `gedge ${k}`, x1: 0, y1: 5, x2: 40, y2: 5 })), ` ${v.label}`));
  for (const k of Object.keys(KIND_SHAPE)) kinds.push(h("span", { class: "legend-item" }, swatch(14, 14, shape(k, 7, 7, 5)), ` ${k}`));
  return [h("div", { class: "legend-row" }, edges), h("div", { class: "legend-row" }, kinds)];
}

function shape(kind: string, x: number, y: number, r: number) {
  assert(r > 0, "a shape has a radius");
  assert(Number.isFinite(x) && Number.isFinite(y), "a shape has a place");
  if (kind === "theorem") return svg("rect", { class: `gnode-shape ${kind}`, x: x - r, y: y - r, width: 2 * r, height: 2 * r });
  if (kind === "proof") return svg("path", { class: `gnode-shape ${kind}`, d: `M${x} ${y - r - 1}L${x + r + 1} ${y}L${x} ${y + r + 1}L${x - r - 1} ${y}z` });
  if (kind === "mechanism") {
    const pts: string[] = [];
    for (let k = 0; k < 6; k++) pts.push(`${(x + r * Math.cos((Math.PI / 3) * k)).toFixed(1)},${(y + r * Math.sin((Math.PI / 3) * k)).toFixed(1)}`);
    return svg("polygon", { class: `gnode-shape ${kind}`, points: pts.join(" ") });
  }
  return svg("circle", { class: `gnode-shape ${kind}`, cx: x, cy: y, r });
}

function compareNodes(a: Model.GraphNode, b: Model.GraphNode) {
  assert(a.kind in KIND_ORDER, "the first node has a known kind");
  assert(b.kind in KIND_ORDER, "the second node has a known kind");
  return KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.label.localeCompare(b.label);
}

function compareColumns(a: [number, Model.GraphNode[]], b: [number, Model.GraphNode[]]) {
  assert(Number.isInteger(a[0]), "the first column is a number");
  assert(Number.isInteger(b[0]), "the second column is a number");
  return a[0] - b[0];
}

const colW = 250, gRowH = 24, gP = 10;

function graphLayout(g: Graph) {
  assert(Array.isArray(g.nodes), "a graph lists its nodes");
  assert(Array.isArray(g.edges), "a graph lists its edges");
  const cols: Map<number, Model.GraphNode[]> = new Map();
  for (const n of g.nodes) { if (!cols.has(n.d)) cols.set(n.d, []); cols.get(n.d)!.push(n); }
  let maxRows = 1;
  const pos: Map<string, { x: number, y: number }> = new Map();
  for (const [d, list] of [...cols].sort(compareColumns)) {
    list.sort(compareNodes);
    maxRows = Math.max(maxRows, list.length);
    for (const [k, n] of list.entries()) pos.set(n.id, { x: gP + 8 + d * colW, y: gP + 10 + k * gRowH });
  }
  return { pos, W: gP * 2 + colW * cols.size + 60, H: gP * 2 + gRowH * maxRows + 10 };
}

function edgePath(A: { x: number, y: number }, B: { x: number, y: number }) {
  assert(Number.isFinite(A.x) && Number.isFinite(A.y), "the start has a place");
  assert(Number.isFinite(B.x) && Number.isFinite(B.y), "the end has a place");
  const x1 = A.x + (A.x < B.x ? 190 : 0), x2 = B.x + (A.x < B.x ? -6 : 190);
  const same = Math.abs(A.x - B.x) < 1;
  const d = same ? `M${A.x - 6} ${A.y}C${A.x - 40} ${A.y} ${B.x - 40} ${B.y} ${B.x - 6} ${B.y}` : `M${x1} ${A.y}C${(x1 + x2) / 2} ${A.y} ${(x1 + x2) / 2} ${B.y} ${x2} ${B.y}`;
  return { d, same, mid: (x1 + x2) / 2 };
}

function graphEdges(g: Graph, pos: Map<string, { x: number, y: number }>) {
  assert(Array.isArray(g.edges), "a graph lists its edges");
  assert(pos.size > 0, "the graph has places");
  const eg = svg("g", {});
  for (const e of g.edges) {
    const A = pos.get(e.from), B = pos.get(e.to);
    if (!A || !B) continue;
    const { d, same, mid } = edgePath(A, B);
    const path = svg("path", { class: `gedge ${e.type}`, d });
    path.append(svg("title", {}, `${Model.nodeLabel(IX, e.from)} ${e.label} ${Model.nodeLabel(IX, e.to)}`));
    eg.append(path);
    if (!same) eg.append(svg("text", { class: "gedge-label", x: mid.toFixed(1), y: ((A.y + B.y) / 2 - 3).toFixed(1), "text-anchor": "middle" }, e.label.length > 22 ? `${e.label.slice(0, 21)}…` : e.label));
  }
  return eg;
}

function graphNodeAction(g: Graph, n: Model.GraphNode) {
  assert(n.id !== "", "a node has an id");
  assert(Array.isArray(g.open), "a graph lists its open nodes");
  function act() {
    assert(app !== undefined, "the app is running");
    assert(n.id !== "", "a node has an id");
    app.set({ gopen: n.id === g.focus ? g.open.join(",") : (n.open ? collapseTo(g, n.id) : [...g.open, n.id].join(",")).slice(0, 1000) });
  }
  return act;
}

function graphNodes(g: Graph, pos: Map<string, { x: number, y: number }>) {
  assert(Array.isArray(g.nodes), "a graph lists its nodes");
  assert(pos.size > 0, "the graph has places");
  const ng = svg("g", {});
  for (const n of g.nodes) {
    const P0 = pos.get(n.id)!;
    const gr = svg("g", { class: `gnode ${n.kind}${n.id === g.focus ? " focus" : ""}${n.open ? " open" : ""}`, tabindex: 0, role: "button", "aria-label": `${n.kind} ${n.label}: ${n.open ? "expanded" : "expand its neighbours"}` });
    gr.append(shape(n.kind, P0.x, P0.y, 6));
    gr.append(svg("text", { x: P0.x + 12, y: P0.y + 4 }, n.label.length > 28 ? `${n.label.slice(0, 27)}…` : n.label));
    gr.append(svg("title", {}, `${n.kind}: ${n.label}`));
    activate(gr, graphNodeAction(g, n));
    ng.append(gr);
  }
  return ng;
}

function sizeChart(chart: HTMLElement, w: number, ht: number) {
  assert(w > 0, "a chart has a width");
  assert(ht > 0, "a chart has a height");
  chart.setAttribute("viewBox", `0 0 ${w} ${ht}`);
  chart.setAttribute("width", String(w));
  chart.setAttribute("height", String(ht));
}

function drawGraph(g: Graph) {
  const chart = $("graph-chart");
  assert(chart !== null, "the page has a graph chart");
  assert(g.focus, "the graph has a focus");
  const { pos, W: gw, H: gh } = graphLayout(g);
  sizeChart(chart, gw, gh);
  put(chart, graphEdges(g, pos), graphNodes(g, pos));
}

function treeSuffix(n: Model.TreeNode) {
  assert(typeof n.kind === "string", "a tree node has a kind");
  assert(n.more === undefined || n.more >= 0, "a count of more is not negative");
  return ` ${n.kind}${n.level ? `, ${levelName(n.level)}` : ""}${n.edge ? `; ${n.edge}` : ""}${n.known ? "; known" : ""}${n.ref ? "; shown above" : ""}${n.cycle ? "; closes a cycle" : ""}${n.more ? `; ${n.more} more below` : ""} `;
}

function treeItem(state: State, n: Model.TreeNode, below: HTMLElement[]): HTMLElement {
  assert(n.id !== "", "a tree node has an id");
  assert(Array.isArray(below), "children come as a list");
  return h("li", { class: n.known ? "known" : null },
    h("button", { type: "button", class: "link", onclick: to({ troot: n.id }) }, n.name),
    h("span", { class: "note", text: treeSuffix(n) }),
    h("button", { type: "button", class: "button", onclick: markKnown(n.id, n.id in known ? null : Model.DEPTHS.indexOf(state.depth)) }, n.id in known ? "Unmark known" : `Mark known (${state.depth})`),
    below.length ? h("ul", null, below) : null);
}

function studyItem(state: State, n: Tree["study"][number]) {
  assert(n.id !== "", "a study item has an id");
  assert(Model.DEPTHS.includes(state.depth), "the depth is a known depth");
  return h("li", null, h("button", { type: "button", class: "link", onclick: to(n.kind === "theorem" ? { view: "proof", sel: n.id, proof: "", step: "", hyp: "" } : { view: "concepts", concept: n.id }) }, n.name),
    h("span", { class: "note", text: ` ${n.kind}, ${Model.bandLabel(n.band)} ` }), h("button", { type: "button", class: "button", onclick: markKnown(n.id, Model.DEPTHS.indexOf(state.depth)) }, `Mark known (${state.depth})`));
}

function treeSummary(t: Tree) {
  assert(t.root.name !== "", "a tree root has a name");
  assert(t.unique >= 1, "a tree has at least its root");
  return `${t.root.name} (${t.root.kind}): ${t.unique} distinct items to depth ${t.depth}${t.truncated ? `, cut at ${Model.TREE_NODES} nodes` : ""}; ${t.study.length} not marked known. A theorem needs the lemmas and concepts of its proof and its judged prerequisites; a concept needs the concepts of its definition.`;
}

function renderTree(state: State, t: Tree | null) {
  assert(state.view === "tree", "the tree shows in the tree view");
  assert(t === null || t.root !== undefined, "a tree has a root");
  if (!t) { put($("tree-outline"), h("p", { class: "note", text: "No tree: the root is not in this snapshot." })); return; }
  const troot = $<HTMLInputElement>("troot");
  if (document.activeElement !== troot) troot.value = t.root.name;
  $("tree-summary").textContent = treeSummary(t);
  drawTree(t);
  const lis = new Map<Model.TreeNode, HTMLElement>();
  for (const { n } of postOrder(t.root)) {
    const below: HTMLElement[] = [];
    for (const c of n.children) below.push(lis.get(c)!);
    lis.set(n, treeItem(state, n, below));
  }
  put($("tree-outline"), h("ul", { class: "outline" }, lis.get(t.root)!));
  const study: HTMLElement[] = [];
  for (const n of t.study) study.push(studyItem(state, n));
  put($("tree-study"), ...study);
}

const tColW = 240, tRowH = 22, tP = { l: 8, t: 14 }, labelW = 186;

function treeLayout(t: Tree) {
  assert(t.root.name !== "", "a tree root has a name");
  assert(t.unique >= 1, "a tree has at least its root");
  const nodes: { n: Model.TreeNode, depth: number, y: number }[] = [];
  const ys = new Map<Model.TreeNode, number>();
  let leaf = 0;
  for (const { n, depth } of postOrder(t.root)) {
    const y = n.children.length ? (ys.get(n.children[0]!)! + ys.get(n.children[n.children.length - 1]!)!) / 2 : leaf++;
    ys.set(n, y);
    nodes.push({ n, depth, y });
  }
  return { nodes, ys, leaf };
}

function treeNode(x: { n: Model.TreeNode, depth: number, y: number }, cx: number, cy: number) {
  assert(x.n.name !== "", "a tree node has a name");
  assert(Number.isFinite(cx) && Number.isFinite(cy), "a tree node has a place");
  const g = svg("g", { class: `tnode${x.n.known ? " known" : ""}${x.n.ref ? " ref" : ""}`, tabindex: 0, role: "button", "aria-label": `${x.n.name}, ${x.n.kind}: root the tree here` });
  g.append(x.n.kind === "theorem" ? svg("rect", { x: cx - 5, y: cy - 5, width: 10, height: 10 }) : svg("circle", { cx, cy, r: 5 }));
  g.append(svg("text", { x: cx + 9, y: cy + 4 }, `${x.n.name.length > 26 ? `${x.n.name.slice(0, 25)}…` : x.n.name}${x.n.ref ? " ↑" : ""}${x.n.more ? ` +${x.n.more}` : ""}`));
  g.append(svg("title", {}, `${x.n.name} (${x.n.kind})${x.n.edge ? `: ${x.n.edge}` : ""}`));
  activate(g, to({ troot: x.n.id }));
  return g;
}

function treeX(dp: number) {
  assert(Number.isInteger(dp), "a depth is an integer");
  assert(dp >= 0, "a depth is not negative");
  return tP.l + dp * tColW + 6;
}

function treeY(y: number) {
  assert(Number.isFinite(y), "a row is a number");
  assert(y >= 0, "a row is not negative");
  return tP.t + y * tRowH + tRowH / 2;
}

function drawTree(t: Tree) {
  const chart = $("tree-chart");
  assert(chart !== null, "the page has a tree chart");
  assert(t.unique >= 1, "a tree has at least its root");
  const { nodes, ys, leaf } = treeLayout(t);
  let depth = 0;
  for (const x of nodes) depth = Math.max(depth, x.depth);
  sizeChart(chart, tP.l + tColW * (depth + 1) + 40, tP.t * 2 + tRowH * Math.max(1, leaf));
  const eg = svg("g", {}), ng = svg("g", {});
  for (const x of nodes) {
    for (const c of x.n.children) {
      const x1 = treeX(x.depth) + labelW, y1 = treeY(x.y), x2 = treeX(x.depth + 1) - 6, y2 = treeY(ys.get(c)!), mid = (x1 + x2) / 2;
      eg.append(svg("path", { class: "tedge", d: `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}` }));
    }
    ng.append(treeNode(x, treeX(x.depth), treeY(x.y)));
  }
  put(chart, eg, ng);
}

type Link = ConceptPage["links"][number] & { from?: { id: string; name: string } };

function linkTitle(c: ConceptPage, ln: Link, incoming: boolean): Kid[] {
  assert(ln.type !== "", "a link has a type");
  assert(typeof incoming === "boolean", "a link has a direction");
  if (incoming) return ln.type === "specializes" ? [conceptBtn(ln.from!.id, ln.from!.name), " is a special case of ", c.name] : [c.name, " is a special case of ", conceptBtn(ln.from!.id, ln.from!.name)];
  return ln.type === "specializes" ? [c.name, " is a special case of ", conceptBtn(ln.to.id, ln.to.name)] : [c.name, " generalizes ", conceptBtn(ln.to.id, ln.to.name)];
}

function linkCard(c: ConceptPage, ln: Link, incoming: boolean) {
  assert(Array.isArray(ln.steps), "a link lists its steps");
  assert(c.name !== "", "a concept has a name");
  const items: HTMLElement[] = [];
  for (const [k, st] of ln.steps.entries()) items.push(h("li", null, segs(st, `step ${k + 1} of the link`)));
  return h("div", { class: "lift card" }, h("p", null, h("strong", null, linkTitle(c, ln, incoming))),
    h("ol", { class: "lift-steps" }, items),
    ln.why?.length ? h("p", { class: "note" }, segs(ln.why, "the link")) : null);
}

function conceptLinks(c: ConceptPage): Kid {
  assert(Array.isArray(c.links), "a concept lists its links");
  assert(Array.isArray(c.incoming), "a concept lists its incoming links");
  if (!c.links.length && !c.incoming.length) return h("p", { class: "note", text: "No generality link is written for this concept yet." });
  const out: HTMLElement[][] = [[], []];
  for (const ln of c.links) out[0]!.push(linkCard(c, ln, false));
  for (const ln of c.incoming) out[1]!.push(linkCard(c, ln as Link, true));
  return out;
}

function conceptNames(list: { id: string, name: string }[]) {
  assert(Array.isArray(list), "concept names come as a list");
  assert(list.length < 1e6, "concept names are bounded");
  const out: Kid[] = [];
  for (const [j, r] of list.entries()) out.push([j ? ", " : "", conceptBtn(r.id, r.name)]);
  return out;
}

function stepNumbers(steps: { number: number }[]) {
  assert(Array.isArray(steps), "steps come as a list");
  assert(steps.length > 0, "a use names a step");
  const out: number[] = [];
  for (const st of steps) out.push(st.number);
  return out.join(", ");
}

function usesList(c: ConceptPage) {
  assert(Array.isArray(c.uses), "a concept lists its uses");
  assert(c.id !== "", "a concept has an id");
  const items: HTMLElement[] = [];
  for (const u of c.uses.slice(0, 40)) {
    items.push(h("li", null,
      h("button", { type: "button", class: "link", onclick: to({ view: "proof", sel: u.theorem, proof: u.slug, step: u.steps[0]!.id, hyp: "", concept: c.id }) }, `${u.theoremName}: ${u.name}`),
      h("span", { class: "note", text: ` at step ${stepNumbers(u.steps)}` }), u.why ? h("span", { class: "note" }, ". Why there: ", segsPlain(u.why)) : null));
  }
  return h("ul", { class: "uses" }, items);
}

function conceptScores(state: State, c: ConceptPage) {
  assert(c.scores !== undefined, "a concept has scores");
  assert(c.id !== "", "a concept has an id");
  const comp: string[][] = [];
  for (const [k, n] of Model.CONCEPT_COMPONENT_NAMES.entries()) comp.push([n, c.scores[k] === "u" ? "u" : c.scores[k] === "n" ? "na" : String(c.scores[k])]);
  return h("details", { class: "more" }, h("summary", { text: "Scores and catalog evidence" }),
    h("p", null, `Aggregate (tc-rubric/1, ${state.preset} weights): `, h("strong", { text: Model.scoreLabel(c.score.v) }), c.score.v === null ? ` (interval ${c.score.lo} to ${c.score.hi})` : "", `; ${c.assessment} assessment; confidence ${c.confidence}.`),
    table(["Component", "Score"], comp),
    dl([["Catalog definition text", c.catalogDefinition ? `${c.catalogDefinition} (${c.catalogBasis})` : null], ["nLab page", c.nlab], ["mathlib declaration", c.mathlib ? h("code", { text: c.mathlib }) : null], ["arXiv papers that name it (to 2020)", c.papers === null ? null : String(c.papers)]]));
}

function conceptExamples(c: ConceptPage): Kid {
  assert(Array.isArray(c.examples), "a concept lists its examples");
  assert(c.id !== "", "a concept has an id");
  if (!c.examples.length) return null;
  const items: HTMLElement[] = [];
  for (const [k, e] of c.examples.entries()) items.push(h("li", null, segs(e, `example ${k + 1}`)));
  return [h("h3", { text: "Examples" }), h("ul", null, items)];
}

function conceptBody(state: State, c: ConceptPage): Kid[] {
  assert(c.name !== "", "a concept has a name");
  assert(Array.isArray(c.requires), "a concept lists what it requires");
  return [
    h("p", { class: "eyebrow" }, h("span", { text: c.kind }), h("span", { text: c.level ? `${levelName(c.level)} level` : "level unknown" }), h("span", { text: c.id })),
    h("h2", { id: "concept-name", text: c.name }),
    c.aliases.length ? h("p", { class: "note", text: `Also called: ${c.aliases.join("; ")}.` }) : null,
    c.reminder ? h("p", { class: "slogan" }, segs(c.reminder, "the reminder")) : h("p", { class: "note", text: "No reminder is written for this concept yet." }),
    h("h3", { text: "Definition" }),
    c.definition ? h("p", null, segs(c.definition, "the definition"), c.definitionBasis !== "authored" ? h("span", { class: "note", text: ` (${c.definitionBasis})` }) : null) : h("p", { class: "note", text: "No definition text in this snapshot." }),
    conceptExamples(c),
    h("h3", { text: "It is defined from" }),
    c.requires.length ? h("p", null, conceptNames(c.requires), h("span", { class: "note", text: ` (${c.requiresBasis})` })) : h("p", { class: "note", text: "No requirement recorded." }),
    h("h3", { text: "More general and more special" }),
    conceptLinks(c),
    h("h3", { text: `Used in proofs (${c.uses.length})` }),
    c.uses.length ? usesList(c) : h("p", { class: "note", text: "No authored proof marks this concept yet." }),
    c.neededBy.length ? [h("h3", { text: "Concepts defined from it" }), h("p", null, conceptNames(c.neededBy))] : null,
    h("p", null, go(c.id, "Show it in the theory graph", { view: "graph", gfocus: c.id, gopen: "" }), " · ", go(c.id, "Show its prerequisite tree", { view: "tree", troot: c.id })),
    conceptScores(state, c)];
}

function renderConcept(state: State, c: ConceptPage) {
  assert(state.view === "concepts", "the concept shows in the concepts view");
  assert(c.id !== "", "a concept has an id");
  segKey = 0;
  const cpick = $<HTMLInputElement>("cpick");
  if (document.activeElement !== cpick) cpick.value = c.name;
  put($("concept-page"), ...conceptBody(state, c));
}

function findItem(it: Find["items"][number]) {
  assert(it.id !== "", "a result has an id");
  assert(it.kind === "theorem" || it.kind === "concept", "a result is a theorem or a concept");
  const badges: HTMLElement[] = [];
  if (it.atlasRank != null) badges.push(h("span", { class: "atlas-badge num", text: `#${it.atlasRank}` }));
  if (it.roleName) badges.push(h("span", { class: `atlas-badge role-${it.role ?? "other"}`, text: it.roleName }));
  if (it.reviewed) badges.push(h("span", { class: "atlas-badge role-reviewed", text: "Reviewed" }));
  if (it.area) badges.push(h("span", { class: "atlas-badge", text: it.subfield ? `${it.area} · ${it.subfield}` : it.area }));
  if (it.roi != null) badges.push(h("span", { class: "atlas-badge num", text: `ROI ${it.roi.toFixed(1)}` }));
  return h("li", { class: "find-item" },
    h("div", { class: "find-head" },
      it.kind === "theorem" ? theoremBtn(it.id, it.name) : conceptBtn(it.id, it.name),
      h("span", { class: "note", text: ` ${it.kind}, ${it.type}${it.kind === "theorem" ? `, ${VisualKit.count(it.proofs, "proof")}` : `, used in ${VisualKit.count(it.proofs, "proof")}`}${it.decl ? `, ${it.decl}` : ""}` })),
    badges.length ? h("div", { class: "atlas-badges" }, badges) : null,
    it.infoGain ? h("p", { class: "note find-ig" }, texSpan(it.infoGain)) : null);
}

function renderFind(state: State, f: Find) {
  assert(state.view === "find", "the search shows in the find view");
  assert(f.pages >= 0, "a search has a page count");
  const fq = $<HTMLInputElement>("fq");
  if (document.activeElement !== fq) fq.value = state.fq;
  $<HTMLSelectElement>("f-area").value = state.farea;
  $<HTMLSelectElement>("f-sf").value = state.fsf;
  $("find-count").textContent = (f.query || f.hasAtlasFilter || state.fkind === "theorems")
    ? `${f.total.toLocaleString("en")} results; page ${f.page + 1} of ${f.pages}, ${f.size} per page.`
    : "Type a word or pick a Research Atlas filter (Area, Subfield, Role, Study status) to browse.";
  const items: HTMLElement[] = [];
  for (const it of f.items) items.push(findItem(it));
  put($("find-results"), ...items);
  $<HTMLButtonElement>("find-prev").disabled = f.page <= 0;
  $<HTMLButtonElement>("find-next").disabled = f.page >= f.pages - 1;
}

function coverageRows(): string[][] {
  const L = D.coverage.learning;
  assert(L !== undefined, "the snapshot has learning coverage");
  assert(D.coverage.catalog !== undefined, "the snapshot has catalog coverage");
  const bySource: string[] = [];
  for (const [k, v] of Object.entries(L.proofs_by_source)) bySource.push(`${k} ${v}`);
  return [
    ["Theorems in the catalog", String(D.coverage.catalog.theorems)], ["Theorems with authored proofs", String(L.theorems_with_proofs)], ["Theorems without a proof here (unknown)", String(L.theorems_without_proofs)],
    ["Proofs", String(L.proofs)], ["Proof steps", String(L.steps)], ["Theorems with alternative proofs", String(L.theorems_with_alternatives)],
    ["Proofs by source", bySource.join(", ")], ["Proofs that follow the mathlib route", String(L.proofs_following_lean)],
    ["Mechanisms (used)", `${L.mechanisms} (${L.mechanisms_used})`], ["Concepts (with authored reminders)", `${D.coverage.catalog.concepts} (${L.concepts_with_reminders})`],
    ["Concept generality links", String(L.links)], ["Evidence records (formal declarations)", `${L.evidence} (${L.formal_declarations})`]];
}

function sourceRows(): string[][] {
  assert(D.sources !== undefined, "the snapshot lists its sources");
  assert(typeof D.sources === "object", "sources are a record");
  const rows: string[][] = [];
  for (const [k, v] of Object.entries<Record<string, unknown>>(D.sources)) rows.push([k, String(v.commit ?? v.revision ?? v.version ?? v.rule ?? ""), String(v.reuse ?? v.licence ?? v.license ?? "")]);
  return rows;
}

function renderAbout() {
  assert(typeof aboutDrawn === "boolean", "the about flag is a flag");
  assert(D.coverage !== undefined, "the snapshot has coverage");
  if (aboutDrawn) return;
  aboutDrawn = true;
  const L = D.coverage.learning, s = D.snapshot;
  put($("about"),
    h("h3", { text: "Snapshot" }),
    dl([["Snapshot", s.id], ["Generated", s.generated_at], ["Source catalog", `${s.source_snapshot} (Theorem Explorer)`], ["Evidence cutoff", s.evidence_cutoff], ["Schema", D.schema], ["Rules", s.rules.join(", ")]]),
    h("p", { class: "note", text: "The page never refreshes its sources. The authored learning data (data/learning/) is separate from the refreshed source catalog, so a source refresh never overwrites a proof explanation (see AGENTS.md)." }),
    h("h3", { text: "Coverage" }),
    table(["Item", "Count"], coverageRows()),
    h("h3", { text: "Verification statuses" }),
    table(["Status", "Meaning", "Proofs"], [
      ["Formal declaration", "A declaration exists in the pinned mathlib library. It is evidence about the theorem, not about an explanation.", "per theorem"],
      ["Authored explanation", "A person or the judge model supplied the proof explanation.", String(L.verification.authored)],
      ["Checked correspondence", "Review confirmed that the explanation matches the formal proof.", String(L.verification.checked_correspondence)],
      ["Lean-checked proof", "Lean checked this specific proof artifact.", String(L.verification.lean_checked)]]),
    h("p", { class: "note", text: "A declaration match never marks an alternative proof as Lean-checked. Hypothesis roles are authored for each proof and never inferred from dependency edges." }),
    h("h3", { text: "Sources" }),
    table(["Source", "Version", "Reuse"], sourceRows()));
}

function render(state: State, d: Derived) {
  assert(Model.VIEWS.includes(state.view), "the state names a known view");
  assert(d !== undefined, "the view derives values");
  for (const v of Model.VIEWS) $(`view-${v}`).hidden = state.view !== v;
  if (state.view !== "proof" && pinned) closePop(false);
  if (state.view === "proof") renderSurface(state, d);
  if (state.view === "graph" && d.graph) renderGraph(state, d.graph);
  if (state.view === "tree") renderTree(state, d.tree);
  if (state.view === "concepts" && d.concept) renderConcept(state, d.concept);
  if (state.view === "find" && d.find) renderFind(state, d.find);
  if (state.view === "about") renderAbout();
  $("known-line").textContent = `${VisualKit.count(Object.keys(known).length, "item")} marked known${storage !== "unavailable" ? ", kept in this browser" : "; local storage is not available, so the marks last only while this tab is open"}.`;
  typeset();
  repin();
}

function out(value: unknown) {
  assert(value !== undefined, "a tool answers with a value");
  assert(typeof JSON.stringify(value) === "string", "a tool answer is JSON");
  return { content: [{ type: "text", text: JSON.stringify(value, null, 2) }] };
}

function plainSegs(sg: Model.Segment[] | null | undefined) {
  assert(sg === null || sg === undefined || Array.isArray(sg), "segments come as a list");
  assert(typeof Model.flat === "function", "the model flattens segments");
  return Model.flat(sg);
}

function stepIds(p: SProof, ks: number[]) {
  assert(Array.isArray(ks), "steps come as a list");
  assert(ks.length <= p.steps.length * p.steps.length, "step lists are short");
  const ids: string[] = [];
  for (const k of ks) ids.push(p.steps[k]!.id);
  return ids;
}

function idsOf(list: { id: string }[]) {
  assert(Array.isArray(list), "records come as a list");
  assert(list.length < 1e6, "records are bounded");
  const out: string[] = [];
  for (const x of list) out.push(x.id);
  return out;
}

function conceptIds(ks: number[]) {
  assert(Array.isArray(ks), "concept indexes come as a list");
  assert(IX !== undefined, "the index is built");
  const out: string[] = [];
  for (const c of ks) out.push(IX.concepts[c]!.id);
  return out;
}

function proofPart(s: Surface, p: SProof | null) {
  assert(p === null || p.steps.length > 0, "a proof has steps");
  assert(Array.isArray(s.hypotheses), "a theorem lists its hypotheses");
  if (!p) return null;
  const roles: object[] = [], steps: object[] = [];
  for (const r of p.roles) roles.push({ hypothesis: r.h, why: plainSegs(r.why), steps: stepIds(p, r.steps), unused: r.unused });
  for (const st of p.steps) steps.push({ id: st.id, slogan: plainSegs(st.slogan), detail: plainSegs(st.detail), inputs: stepIds(p, st.inputs), outputs: stepIds(p, st.outputs), hypotheses: st.hyps, concepts: conceptIds(st.concepts), lemmas: idsOf(st.lemmas) });
  return { id: p.id, name: p.name, slogan: plainSegs(p.slogan), scope: plainSegs(p.scope), roles, steps, conclusionStep: p.steps[p.conclusion]!.id, mechanisms: idsOf(p.mechanisms), source: p.source, verification: p.verification };
}

function slugsOf(list: { slug: string }[]) {
  assert(Array.isArray(list), "proofs come as a list");
  assert(list.length < 1e6, "proofs are bounded");
  const out: string[] = [];
  for (const q of list) out.push(q.slug);
  return out;
}

function proofRecord(s: Surface) {
  assert(s.id !== "", "a theorem has an id");
  assert(Array.isArray(s.proofs), "a theorem lists its proofs");
  const hyps: object[] = [];
  for (const x of s.hypotheses) hyps.push({ id: x.id, text: plainSegs(x.seg) });
  return {
    theorem: { id: s.id, name: s.name, statement: plainSegs(s.statement), hypotheses: hyps, conclusion: s.conclusion ? plainSegs(s.conclusion) : null, proofs: slugsOf(s.proofs), formal: s.formal ? { decl: s.formal.decl, difference: s.formal.difference } : null },
    proof: proofPart(s, s.proof),
    unknown: s.unknown,
  };
}

async function getProof(input: { theorem?: string, proof?: string } = {}) {
  assert(typeof input === "object", "tool input is a record");
  assert(IX !== undefined, "the index is built");
  if (!IX.theoremById.has(String(input.theorem))) return out({ error: `unknown theorem id ${input.theorem}` });
  return out(proofRecord(Model.proofSurface(VisualKit.normalize(Model.FIELDS, { sel: input.theorem, proof: input.proof ?? "" }).state, D, [])));
}

async function searchTool(input: { query?: string, kind?: string, page?: number } = {}) {
  assert(typeof input === "object", "tool input is a record");
  assert(IX !== undefined, "the index is built");
  return out(Model.findOf(VisualKit.normalize(Model.FIELDS, { fq: String(input.query ?? "").slice(0, 200), fkind: input.kind ?? "all", fpage: input.page ?? 0 }).state, D));
}

function plainAll(list: Model.Segment[][]) {
  assert(Array.isArray(list), "segment lists come as a list");
  assert(list.length < 1e6, "segment lists are bounded");
  const out: string[] = [];
  for (const x of list) out.push(plainSegs(x));
  return out;
}

function conceptRecord(c: ConceptPage) {
  assert(c.id !== "", "a concept has an id");
  assert(Array.isArray(c.links), "a concept lists its links");
  const links: object[] = [], incoming: object[] = [], uses: object[] = [];
  for (const l of c.links) links.push({ type: l.type, to: l.to.id, steps: plainAll(l.steps), why: plainSegs(l.why) });
  for (const l of c.incoming) incoming.push({ type: l.type, from: l.from.id });
  for (const u of c.uses) uses.push({ proof: u.proof, steps: idsOf(u.steps), why: u.why ? plainSegs(u.why) : null });
  return { ...c, reminder: c.reminder ? plainSegs(c.reminder) : null, definition: c.definition ? plainSegs(c.definition) : null, examples: plainAll(c.examples), links, incoming, uses };
}

async function getConcept(input: { id?: string } = {}) {
  assert(typeof input === "object", "tool input is a record");
  assert(IX !== undefined, "the index is built");
  if (!IX.conceptById.has(String(input.id))) return out({ error: `unknown concept id ${input.id}` });
  const c = Model.conceptPage(VisualKit.normalize(Model.FIELDS, { view: "concepts", concept: input.id }).state, D, []);
  return out(conceptRecord(c));
}

async function getNeighbourhood(input: { focus?: string, expand?: string } = {}) {
  assert(typeof input === "object", "tool input is a record");
  assert(IX !== undefined, "the index is built");
  return out(Model.graphOf(VisualKit.normalize(Model.FIELDS, { view: "graph", gfocus: String(input.focus ?? ""), gopen: String(input.expand ?? "").slice(0, 1000) }).state, D, []));
}

async function getTree(input: { id?: string, depth?: number } = {}) {
  assert(typeof input === "object", "tool input is a record");
  assert(IX !== undefined, "the index is built");
  return out(Model.treeOf(VisualKit.normalize(Model.FIELDS, { view: "tree", tdepth: input.depth ?? 3 }).state, D, String(input.id ?? ""), []) ?? { error: "unknown theorem or concept id" });
}

function tools(): Tool[] {
  assert(IX !== undefined, "the index is built");
  assert(Model.FIELDS.fkind !== undefined, "the search kind field exists");
  return [
    { name: "get_proof", description: "Return a theorem's exact statement, hypotheses and conclusion, and one of its proofs: slogan, scope, hypothesis roles with their steps, steps with inputs, outputs, concepts and lemmas, mechanisms, source and the four verification statuses.",
      inputSchema: { type: "object", properties: { theorem: { type: "string", description: "A theorem id such as wd:Q752375" }, proof: { type: "string", description: "A proof slug; the first proof when left out" } }, required: ["theorem"], additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute: getProof },
    { name: "search", description: "Search theorems (names, aliases, statements, Lean declarations, modules) and concepts (names, aliases, reminders) offline. Every word must match. Returns 10 results per page with the total count.",
      inputSchema: { type: "object", properties: { query: { type: "string" }, kind: { type: "string", enum: Model.FIELDS.fkind!.values }, page: { type: "integer", minimum: 0 } }, required: ["query"], additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute: searchTool },
    { name: "get_concept", description: "Return a concept: reminder, definition and its basis, examples, the concepts it is defined from, its generality links with their steps, and the proofs and steps that use it.",
      inputSchema: { type: "object", properties: { id: { type: "string", description: "A concept id such as c:compact-space" } }, required: ["id"], additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute: getConcept },
    { name: "get_graph_neighbourhood", description: "Return the theory-graph neighbourhood of a node (concept, theorem, proof or mechanism) and of any expanded nodes: nodes, typed edges (defines, used at, supplies, proves, special case of, occurs in) and the full neighbour lists.",
      inputSchema: { type: "object", properties: { focus: { type: "string" }, expand: { type: "string", description: "Comma-separated node ids to expand" } }, required: ["focus"], additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute: getNeighbourhood },
    { name: "get_prerequisite_tree", description: "Return the prerequisite tree of a theorem or a concept, with a study order of the items not marked known.",
      inputSchema: { type: "object", properties: { id: { type: "string" }, depth: { type: "integer", minimum: 1, maximum: 6 } }, required: ["id"], additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute: getTree },
  ];
}

function fillList(list: string, names: string[]) {
  assert(list !== "", "a list has an id");
  assert(Array.isArray(names), "names come as a list");
  const frag = document.createDocumentFragment();
  for (const n of new Set(names)) frag.append(h("option", { value: n }));
  $(list).append(frag);
}

function matchId(list: { id: string, n: string }[], q: string, lowerId: boolean) {
  assert(Array.isArray(list), "records come as a list");
  assert(q === q.toLowerCase(), "the query is lower case");
  for (const x of list) if (x.n.toLowerCase() === q || (lowerId ? x.id.toLowerCase() : x.id) === q) return x.id;
  return null;
}

function findId(raw: string, kinds: string[]) {
  assert(typeof raw === "string", "a typed name is text");
  assert(kinds.length > 0, "a search names its kinds");
  const q = raw.trim().toLowerCase();
  if (kinds.includes("theorem")) { const t = matchId(IX.theorems, q, true); if (t) return t; }
  if (kinds.includes("concept")) { const c = matchId(IX.concepts, q, true); if (c) return c; }
  if (kinds.includes("mechanism")) { const m = matchId(IX.mechanisms, q, false); if (m) return m; }
  return null;
}

function miss(v: string) {
  assert(typeof v === "string", "a typed name is text");
  assert(v.length >= 0, "a typed name has a length");
  tell(`Nothing is named "${v.slice(0, 60)}". Choose a name from the list.`);
}

function names(list: { n: string }[]) {
  assert(Array.isArray(list), "records come as a list");
  assert(list.length < 1e6, "records are bounded");
  const out: string[] = [];
  for (const x of list) out.push(x.n);
  return out;
}

function onceFill(filled: Record<string, boolean>, key: string, list: string, all: () => string[]) {
  assert(key in filled, "the fill flag exists");
  assert(list !== "", "a list has an id");
  function fill() {
    assert(key in filled, "the fill flag exists");
    assert(typeof all === "function", "the names come from a function");
    if (!filled[key]) { filled[key] = true; fillList(list, all()); }
  }
  return fill;
}

function allNodeNames() {
  assert(IX !== undefined, "the index is built");
  assert(Array.isArray(IX.mechanisms), "the index lists mechanisms");
  return [...names(IX.theorems), ...names(IX.concepts), ...names(IX.mechanisms)];
}

function theoremNames() {
  assert(IX !== undefined, "the index is built");
  assert(Array.isArray(IX.theorems), "the index lists theorems");
  return names(IX.theorems);
}

function conceptNameList() {
  assert(IX !== undefined, "the index is built");
  assert(Array.isArray(IX.concepts), "the index lists concepts");
  return names(IX.concepts);
}

function bindFills() {
  assert(IX !== undefined, "the index is built");
  assert(document.body !== null, "the page has a body");
  const filled = { theorems: false, concepts: false, nodes: false };
  $("pick").addEventListener("focus", onceFill(filled, "theorems", "theorem-names", theoremNames));
  $("cpick").addEventListener("focus", onceFill(filled, "concepts", "concept-names", conceptNameList));
  for (const id of ["gpick", "troot"]) $(id).addEventListener("focus", onceFill(filled, "nodes", "node-names", allNodeNames));
  const areaOpts: HTMLElement[] = [h("option", { value: "", text: "Any area (9)" })];
  for (const area of Model.ATLAS_LADDERS) areaOpts.push(h("option", { value: area, text: area }));
  put($("f-area"), ...areaOpts);
  const sfOpts: HTMLElement[] = [h("option", { value: "", text: "Any subfield (29)" })];
  for (const area of Model.ATLAS_LADDERS) {
    const group = h("optgroup", { label: area });
    for (const sf of Model.ATLAS_SUBFIELDS_BY_AREA[area] ?? []) group.append(h("option", { value: sf, text: sf }));
    sfOpts.push(group);
  }
  put($("f-sf"), ...sfOpts);
}

function bindPick(a: AppT, id: string, kinds: string[], found: (hit: string) => Patch) {
  assert(id !== "", "a picker has an id");
  assert(kinds.length > 0, "a picker names its kinds");
  function onChange() {
    assert(a !== undefined, "the app exists");
    assert(typeof found === "function", "a picker maps a hit to a patch");
    const hit = findId($<HTMLInputElement>(id).value, kinds);
    if (hit) a.set(found(hit));
    else miss($<HTMLInputElement>(id).value);
  }
  $(id).addEventListener("change", onChange);
}

function pickTheorem(hit: string): Patch {
  assert(hit !== "", "a hit names an item");
  assert(typeof hit === "string", "a hit is text");
  return { sel: hit, proof: "", step: "", hyp: "", concept: "" };
}

function pickConcept(hit: string): Patch {
  assert(hit !== "", "a hit names an item");
  assert(typeof hit === "string", "a hit is text");
  return { concept: hit };
}

function pickFocus(hit: string): Patch {
  assert(hit !== "", "a hit names an item");
  assert(typeof hit === "string", "a hit is text");
  return { gfocus: hit, gopen: "" };
}

function pickRoot(hit: string): Patch {
  assert(hit !== "", "a hit names an item");
  assert(typeof hit === "string", "a hit is text");
  return { troot: hit };
}

function bindPickers(a: AppT) {
  assert(a !== undefined, "the app exists");
  assert(IX !== undefined, "the index is built");
  bindPick(a, "pick", ["theorem"], pickTheorem);
  bindPick(a, "cpick", ["concept"], pickConcept);
  bindPick(a, "gpick", ["concept", "theorem", "mechanism"], pickFocus);
  bindPick(a, "troot", ["theorem", "concept"], pickRoot);
  $("graph-reset").addEventListener("click", to({ gopen: "" }));
}

function bindWalk(a: AppT) {
  assert(a !== undefined, "the app exists");
  assert($("walk") !== null, "the page has a walk slider");
  function onInput() {
    assert(a.derived !== undefined, "the app derives values");
    assert(typeof a.set === "function", "the app sets state");
    const p = a.derived.surface.proof;
    if (!p) return;
    const k = Number($<HTMLInputElement>("walk").value);
    a.set({ step: k > 0 ? p.steps[k - 1]!.id : "", hyp: "", concept: "" }, "replace");
  }
  $("walk").addEventListener("input", onInput);
}

function bindFind(a: AppT) {
  assert(a !== undefined, "the app exists");
  assert($("fq") !== null, "the page has a search box");
  let timer: ReturnType<typeof setTimeout> | undefined;
  function typed() {
    assert(typeof a.set === "function", "the app sets state");
    assert($("fq") !== null, "the page has a search box");
    a.set({ fq: $<HTMLInputElement>("fq").value.slice(0, 200), fpage: 0 }, "replace");
  }
  function onInput() {
    assert(typeof typed === "function", "the search runs after a pause");
    assert(a !== undefined, "the app exists");
    clearTimeout(timer);
    timer = setTimeout(typed, 200);
  }
  function onChange() {
    assert(typeof a.set === "function", "the app sets state");
    assert($("fq") !== null, "the page has a search box");
    a.set({ fq: $<HTMLInputElement>("fq").value.slice(0, 200), fpage: 0 });
  }
  function turn(delta: number) {
    assert(delta === 1 || delta === -1, "a page turn is one page");
    assert(typeof a.set === "function", "the app sets state");
    return function page() {
      assert(Number.isInteger(a.state.fpage), "the page is an integer");
      assert(delta === 1 || delta === -1, "a page turn is one page");
      a.set({ fpage: delta < 0 ? Math.max(0, a.state.fpage - 1) : a.state.fpage + 1 });
    };
  }
  $("fq").addEventListener("input", onInput);
  $("fq").addEventListener("change", onChange);
  $("f-area").addEventListener("change", () => a.set({ farea: $<HTMLSelectElement>("f-area").value, fpage: 0 }));
  $("f-sf").addEventListener("change", () => a.set({ fsf: $<HTMLSelectElement>("f-sf").value, fpage: 0 }));
  const presets: Record<string, Patch> = {
    frontier: { view: "find", fkind: "theorems", farea: "", fsf: "", frole: "any", fstudy: "frontier", fsort: "roi", fq: "", fpage: 0 },
    reviewed: { view: "find", fkind: "theorems", farea: "", fsf: "", frole: "any", fstudy: "reviewed", fsort: "atlas_rank", fq: "", fpage: 0 },
    pde: { view: "find", fkind: "theorems", farea: "Analysis & PDE", fsf: "PDE, Sobolev & Regularity", frole: "any", fstudy: "any", fsort: "atlas_rank", fq: "", fpage: 0 },
    lodestars: { view: "find", fkind: "theorems", farea: "", fsf: "", frole: "lodestar", fstudy: "any", fsort: "atlas_rank", fq: "", fpage: 0 },
    clear: { farea: "", fsf: "", frole: "any", fstudy: "any", fsort: "atlas_rank", fq: "", fpage: 0 },
  };
  for (const btn of document.querySelectorAll("[data-find-preset]")) {
    const key = btn.getAttribute("data-find-preset");
    if (key && presets[key]) btn.addEventListener("click", to(presets[key]!));
  }
  $("find-prev").addEventListener("click", turn(-1));
  $("find-next").addEventListener("click", turn(1));
}

function restoreKnown(was: Record<string, number>) {
  assert(typeof was === "object", "known marks are a record");
  assert(was !== null, "known marks exist");
  function undo() {
    assert(app !== undefined, "the app is running");
    assert(typeof was === "object", "known marks are a record");
    known = was;
    persistKnownQuiet();
    app.set({}, "replace");
  }
  return undo;
}

function persistKnownQuiet() {
  assert(typeof known === "object", "known marks are a record");
  assert(known !== null, "known marks exist");
  D.profile = { known };
  try { localStorage.setItem(PROFILE_KEY, JSON.stringify(known)); } catch { storage = storageStep(storage, "write-failed"); }
}

function resetKnown(a: AppT) {
  assert(a !== undefined, "the app exists");
  assert(typeof known === "object", "known marks are a record");
  const was = known;
  known = {}; D.profile = { known }; try { localStorage.setItem(PROFILE_KEY, "{}"); } catch { storage = storageStep(storage, "write-failed"); } a.set({}, "replace");
  a.undoable(`Cleared ${VisualKit.count(Object.keys(was).length, "item")} marked known.`, restoreKnown(was));
}

function bindApp(a: AppT) {
  assert(a !== undefined, "the app exists");
  assert(IX !== undefined, "the index is built");
  app = a;
  bindFills();
  bindPickers(a);
  bindWalk(a);
  bindFind(a);
  function onReset() {
    assert(a !== undefined, "the app exists");
    assert(typeof resetKnown === "function", "the reset routine exists");
    resetKnown(a);
  }
  $("reset-known").addEventListener("click", onReset);
}

function openCommands() {
  assert(Model.EXAMPLES.length > 0, "the model has examples");
  assert(Model.VIEWS.length > 0, "the model has views");
  const cmds: { label: string, run: () => void }[] = [];
  for (const e of Model.EXAMPLES as Example[]) cmds.push({ label: `Example: ${e.label}`, run: to(e.state) });
  for (const v of Model.VIEWS) cmds.push({ label: `View: ${v}`, run: to({ view: v }) });
  return cmds;
}

function deriveState(state: State) {
  assert(state.view !== undefined, "the state names a view");
  assert(D.profile !== undefined, "the profile is set");
  return Model.derive(state, D);
}

function reportState(state: State, d: Derived) {
  assert(state.view !== undefined, "the state names a view");
  assert(d !== undefined, "the view derives values");
  return Report.report(state, d, D);
}

function startApp() {
  assert(IX !== undefined, "the index is built");
  assert(D.profile !== undefined, "the profile is set");
  app = VisualKit.start({
    slug: Model.SLUG,
    title: document.title,
    summary: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
    schemaVersion: Model.SCHEMA_VERSION,
    fields: Model.FIELDS,
    derive: deriveState,
    render,
    report: reportState,
    tools: tools(),
    commands: openCommands(),
    bind: bindApp,
  });
}

async function loadPack(): Promise<boolean> {
  assert(D.packs.core !== undefined, "the dataset names its core pack");
  assert(D.packs !== undefined, "the dataset names its packs");
  let pack: PackState = { kind: "loading" };
  try {
    Model.prime(D, await decode(D.packs.core));
    pack = packStep(pack, { kind: "decoded" });
  } catch (e) {
    pack = packStep(pack, { kind: "decode-failed", reason: String(e) });
  }
  if (pack.kind === "failed") {
    $("loading").textContent = `This browser cannot decode the data (it needs DecompressionStream): ${pack.reason}. Use a current Chrome, Edge, Firefox or Safari.`;
    return false;
  }
  $("loading").hidden = true;
  return true;
}

function loadKnown() {
  assert(typeof PROFILE_KEY === "string", "the profile key is text");
  assert(storage === "unknown", "storage starts unknown");
  try { known = parseKnown(JSON.parse(localStorage.getItem(PROFILE_KEY) ?? "{}")); storage = storageStep(storage, "read-ok"); } catch { storage = storageStep(storage, "read-failed"); known = {}; }
  D.profile = { known };
}

export async function startTheoremLearner(metaUrl: string) {
  assert(known !== null, "known marks exist");
  try {
    const res = await fetch(metaUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    D = Model.parseDataset(await res.json());
  } catch (e) {
    $("loading").textContent = `Could not load the theorem learner metadata: ${String(e)}.`;
    return;
  }
  assert(D.packs !== undefined, "the dataset names its packs");
  const early = VisualKit.fromHash(Model.FIELDS, location.hash);
  if (early.notices.length) $("notice").textContent = early.notices.join(" ");
  if (!await loadPack()) return;
  IX = Model.index(D);
  loadKnown();
  bindPopover();
  startApp();
}
