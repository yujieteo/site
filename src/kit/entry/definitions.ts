// The list on "Definitions that make theorems easy". The build writes a small index of every entry (data/entries.json)
// and the Markdown of each subject (data/md/<subject>.md) next to the page. This draws the list with its filters and
// keeps the filters in the address. Rows materialize lazily in scroll-triggered batches so 13,000+ entries render
// instantaneously. An entry's full text loads from its subject page when the reader first opens it, so the page itself
// stays small. "Copy as notes" fetches the Markdown of only the subjects it needs.
// Unfiltered, entries are ranked globally by understanding and theorem-proving leverage (#1 first). When any filter
// is active, the list automatically switches to order to learn (prerequisites to advanced), with a manual sort toggle.

type Entry = [
  subject: number,
  title: string,
  remember: string,
  kind: number,
  level: number,
  msc: string,
  arxiv: string,
  sources: number,
  mechanism?: number,
  rank?: number,
  learn?: number,
];

interface MasteryStep {
  step: number;
  c3: string;
  name: string;
  role: "apex" | "core";
  n: number;
  lvl: number;
  up: number;
  dn: number;
  cumPct: number;
  why: string;
}

interface AnchorDef {
  step: number;
  code?: string;
  idx: number;
  rank: number;
  c3: string;
  lvl: number;
  role: "apex" | "core";
  title: string;
  n?: number;
  why: string;
}

type Msc3Row = [
  c3: string,
  name: string,
  n: number,
  lvl: number,
  depth: number,
  up: number,
  dn: number,
  apexScore: number,
  apexRank: number,
  incompScore: number,
  incompRank: number,
  ml4: number,
];

interface Msc3Data {
  mastery: MasteryStep[];
  anchors: AnchorDef[];
  codes: Msc3Row[];
}

type DerivGroup = "summit" | "sweet_apex" | "incomp_core" | "substrate" | "orphan";

interface DerivMove {
  id: string;
  title: string;
  recipe: string;
  n: number;
}

interface SummitChild {
  code: string;
  short_name: string;
  n: number;
  proof: string;
  caveat: string;
}

interface TrueSummit {
  code: string;
  branch: string;
  name: string;
  idx: number;
  rank: number;
  c3: string;
  lvl: number;
  title: string;
  slogan?: string;
  plain_idea: string;
  summit_def: string;
  why_true_summit: string;
  n: number;
  sec: number;
  children: SummitChild[];
}

interface DerivParent {
  code: string;
  group: "sweet_apex" | "incomp_core" | "substrate" | "orphan";
  idx: number;
  rank: number;
  c3: string;
  lvl: number;
  short_name: string;
  title: string;
  slogan?: string;
  plain_idea: string;
  core_def: string;
  how_to_use: string;
  moves: DerivMove[];
  engine: string;
  note: string;
  n: number;
  sec: number;
  summit?: { summit_code: string; summit_name: string; proof: string; caveat: string };
  independence?: { verdict: string; independence_proof: string };
}

type DerivRow = [parentIdx: number, secIdx: number, relIdx: number, moveIdx: number, bridge: string];

interface DerivationsData {
  meta: {
    total: number;
    pruned_from?: number;
    macro: Record<string, number>;
    verifier: { n: number; rigorous: number; minor_caveat?: number; partial?: number; invalid: number; polished_fixes?: number };
    orphan_clusters: [tag: string, count: number, kind: "pure" | "applied"][];
  };
  summits: TrueSummit[];
  parents: DerivParent[];
  rels: string[];
  rows: DerivRow[];
}

type GuideMode = "tree" | "anchors" | "mastery" | "all";

const GUIDE_MODES: { key: GuideMode; label: string; desc: string }[] = [
  {
    key: "tree",
    label: "Direct proof map",
    desc: "Two-altitude refereed hierarchy across all 11,492 entries with sloganwise direct proofs (Move → Payoff): 17 True Maximum-Generality Apexes (Condensed/Webbed, Stable ∞-Categories, Higher Connections/Lie Groupoids, Takesaki/Markov, Courant/Dirac, Microlocal Sheaves, Non-Abelian Hodge, Langlands, Kasparov KK/Baum–Connes…) descending into 29 Sweet-Spot Working Apexes, 26 Incompressible Cores, and 8 Foundational Substrates.",
  },
  {
    key: "anchors",
    label: "43 summit & core anchors",
    desc: "All 17 True Maximum-Generality Summit anchors paired with all 26 referee-verified Incompressible Cores. Click any anchor to read it, or click Proofs to open its specialization ladder and sloganwise corollaries.",
  },
  {
    key: "mastery",
    label: "Mastery sequence",
    desc: "20-step top-down compression order across 20 distinct MSC subjects: 10 generative apexes paired with 10 incompressible cores. Click any code to filter the list below.",
  },
  {
    key: "all",
    label: "All 533 sub-subjects",
    desc: "Every substantive three-character MSC2020 sub-subject ranked by three-regime Empirical-Bayes apex power. Toggle incompressibility to surface orthogonal deep cores.",
  },
];

const DERIV_GROUPS: { key: DerivGroup; label: string }[] = [
  { key: "summit", label: "True apexes (17)" },
  { key: "sweet_apex", label: "Sweet-spot apexes (29)" },
  { key: "incomp_core", label: "Incompressible cores (26)" },
  { key: "substrate", label: "Foundations (8)" },
  { key: "orphan", label: "Applied & other" },
];

interface Data {
  subjects: [id: string, title: string][];
  msc: Record<string, string>;
  arxiv: Record<string, string>;
  levels: Record<string, string>;
  mechanisms?: [id: string, name: string, slogan: string][];
  entries: Entry[];
}

interface Row {
  idx: number;
  entry: Entry;
  // The place of the entry among its subject's entries: its h2 on the subject page, and its chunk in the Markdown.
  place: number;
  rank: number;
  learn: number;
  words: string;
  item?: HTMLLIElement;
  details?: HTMLDetailsElement;
  derivLine?: HTMLSpanElement;
  loaded: boolean;
}

const BATCH = 150;
const KINDS = [
  { label: "By definition", title: "True by definition" },
  { label: "Counterexamples", title: "Rules out counterexamples" },
  { label: "Clean statement", title: "Makes the theorem clean to state or prove" },
];
const SOURCES = [
  { key: "nlab", label: "nLab", bit: 1 },
  { key: "wikipedia", label: "Wikipedia", bit: 2 },
  { key: "ts", label: "Papers, ProofWiki, Stacks", bit: 4 },
];
const PLURAL = new Intl.PluralRules("en");

// The site's stylesheet has a size budget, and the server's policy blocks <style> blocks, so the list brings its own
// rules as a constructed stylesheet.
const RULES = `
.defs-tools { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 8px; }
.defs-tools input[type=search] { flex: 1 1 100%; width: auto; min-width: 0; }
.defs-tools select { flex: 1 1 200px; min-width: 0; max-width: 100%; text-overflow: ellipsis; }
.defs-tools .button { font-size: var(--small); }
.defs-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; vertical-align: 0.05em; flex: none; }
.defs-k0 { background: var(--blue); } .defs-k1 { background: var(--orange); } .defs-k2 { background: var(--violet); }
.defs-kind[data-active=false] .defs-dot { opacity: 0.3; }
.defs-count { margin: 8px 0 4px; font-size: var(--small); color: var(--ink); }
.defs-order { margin: 0 0 16px; font-size: var(--small); color: var(--muted); }
.defs-mech-note { margin: -8px 0 16px; font-size: var(--small); color: var(--ink); }
.defs-pick { margin: 0 0 16px; padding: 8px 12px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--chip); }
.defs-pick-label { margin: 0 0 4px; font-size: var(--small); color: var(--muted); }
.defs-list { list-style: none; padding: 0; margin: 0; }
.defs-list > li { border-bottom: 1px solid var(--line); content-visibility: auto; contain-intrinsic-size: auto 72px; }
.defs-list > li.defs-subject { border-bottom: 0; padding: 28px 0 6px; font-weight: 550; contain-intrinsic-size: auto 56px; }
.defs-rank { font-variant-numeric: tabular-nums; color: var(--muted); font-weight: 450; margin-right: 6px; }
.defs-sort-group { display: inline-flex; gap: 4px; }
.defs-sort[data-active=true] { background: var(--gray3); border-color: var(--gray7); color: var(--ink); }
.defs-sort[data-active=false] { color: var(--muted); }
.defs-list summary, .defs-pick summary { list-style: none; cursor: pointer; padding: 10px 0; display: grid; grid-template-columns: 14px 1fr; column-gap: 6px; }
.defs-list summary::-webkit-details-marker, .defs-pick summary::-webkit-details-marker { display: none; }
.defs-list summary .defs-dot, .defs-pick summary .defs-dot { grid-column: 1; margin-top: 0.55em; }
.defs-list summary b, .defs-pick summary b { grid-column: 2; font-weight: 550; }
.defs-list summary span:not(.defs-dot), .defs-pick summary span:not(.defs-dot) { grid-column: 2; font-size: var(--small); line-height: var(--leading); color: var(--muted); }
.defs-body { padding: 0 0 16px 20px; }
.defs-more-wrap { margin: 16px 0 8px; }
.defs-notes { width: 100%; min-height: 160px; font: 12px/1.5 ui-monospace, monospace; }
.defs-start { margin: 0 0 16px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--chip); padding: 10px 12px; }
.defs-start > summary { list-style: none; cursor: pointer; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px; font-size: var(--small); font-weight: 550; color: var(--ink); }
.defs-start > summary::-webkit-details-marker { display: none; }
.defs-start-sub { font-weight: 400; color: var(--muted); }
.defs-start-body { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--line); }
.defs-guide-bar { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 0 0 8px; }
.defs-guide-modes { display: inline-flex; flex-wrap: wrap; gap: 4px; }
.defs-guide-desc { margin: 0 0 8px; font-size: var(--small); line-height: var(--leading); color: var(--muted); }
.defs-guide-list { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--line); }
.defs-guide-list > li { border-bottom: 1px solid var(--line); }
.defs-guide-list > li.defs-guide-head { padding: 8px 6px 4px; font-size: var(--code); font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; background: var(--chip); }
.defs-guide-row { width: 100%; margin: 0; padding: 8px 6px; background: transparent; border: 0; border-radius: 4px; color: var(--ink); font: var(--small)/var(--leading) var(--sans); text-align: left; cursor: pointer; display: flex; flex-direction: column; gap: 2px; transition: transform var(--press-duration) var(--ease-out), background-color var(--fade-duration); }
@media (hover: hover) and (pointer: fine) { .defs-guide-row:hover { background: var(--hover); } }
.defs-guide-row[data-active=true] { background: var(--gray3); }
.defs-guide-row:focus-visible { outline: 2px solid transparent; box-shadow: var(--focus-ring); }
.defs-guide-top { width: 100%; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; }
.defs-guide-left { display: flex; align-items: baseline; gap: 8px; min-width: 0; flex: 1 1 240px; }
.defs-guide-rk { font-family: var(--mono); font-size: var(--code); font-variant-numeric: tabular-nums; color: var(--muted); min-width: 28px; flex: none; }
.defs-guide-code { font-family: var(--mono); font-size: var(--code); font-weight: 600; color: var(--ink); flex: none; }
.defs-guide-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.defs-guide-name-wrap { font-weight: 500; }
.defs-guide-meta { font-family: var(--mono); font-size: var(--code); font-variant-numeric: tabular-nums; color: var(--muted); white-space: nowrap; flex: none; }
.defs-guide-why { padding-left: 36px; font-size: var(--small); line-height: var(--leading); color: var(--muted); }
.defs-guide-foot { margin-top: 8px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.defs-guide-links { display: inline-flex; flex-wrap: wrap; gap: 10px; font-size: var(--code); color: var(--muted); }
.defs-guide-links a { color: var(--blue); text-decoration: underline; text-underline-offset: 2px; }
.defs-deriv-bar { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; margin: 0 0 8px; }
.defs-deriv-note { margin: 0 0 8px; font-size: var(--code); line-height: var(--leading); color: var(--muted); }
.defs-deriv-row-wrap { display: flex; align-items: flex-start; gap: 6px; }
.defs-deriv-row-wrap > .defs-guide-row { flex: 1 1 auto; min-width: 0; }
.defs-deriv-anchor-btn { flex: none; margin: 6px 4px 0 0; font-size: var(--code); padding: 2px 7px; }
.defs-deriv-line { grid-column: 2; font-size: var(--code); line-height: var(--leading); color: var(--ink); margin-top: 3px; padding: 4px 8px; border-left: 2px solid var(--blue); background: var(--chip); border-radius: 0 4px 4px 0; }
.defs-deriv-tag { font-family: var(--mono); font-weight: 600; color: var(--blue); margin-right: 6px; }
.defs-hub-card { margin: 0 0 16px; padding: 12px 14px; border: 1px solid var(--gray7); border-left: 4px solid var(--blue); border-radius: var(--radius); background: var(--chip); }
.defs-hub-top { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
.defs-hub-title { margin: 0; font-size: 1rem; font-weight: 600; color: var(--ink); }
.defs-hub-actions { display: inline-flex; flex-wrap: wrap; gap: 6px; }
.defs-hub-idea { margin: 0 0 8px; font-size: var(--small); line-height: var(--leading); color: var(--ink); }
.defs-hub-def { margin: 0 0 8px; padding: 7px 10px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--bg); font-size: var(--small); line-height: var(--leading); color: var(--ink); }
.defs-hub-habit { margin: 0 0 10px; font-size: var(--small); line-height: var(--leading); color: var(--muted); }
.defs-hub-lbl { font-family: var(--mono); font-size: var(--code); font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); display: block; margin-bottom: 2px; }
.defs-move-bar { display: flex; flex-wrap: wrap; gap: 5px; margin: 0 0 8px; }
.defs-move-recipe { margin: 0; padding: 7px 10px; border-left: 3px solid var(--blue); background: var(--bg); border-radius: 0 4px 4px 0; font-size: var(--small); line-height: var(--leading); color: var(--ink); }
.defs-ladder { list-style: none; padding: 0; margin: 8px 0 0; border-top: 1px solid var(--line); }
.defs-ladder > li { border-bottom: 1px solid var(--line); padding: 7px 0; }
.defs-ladder-top { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px; margin-bottom: 3px; }
.defs-ladder-proof { margin: 0 0 2px; font-size: var(--small); line-height: var(--leading); color: var(--ink); }
.defs-ladder-caveat { margin: 0; font-size: var(--code); line-height: var(--leading); color: var(--muted); }
.defs-parent-banner { margin: 0 0 8px; padding: 6px 9px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--bg); font-size: var(--code); line-height: var(--leading); color: var(--ink); }
.defs [hidden] { display: none !important; }
`;

function count(n: number, one: string, many: string): string {
  return `${n.toLocaleString("en-US")} ${PLURAL.select(n) === "one" ? one : many}`;
}

function make<K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className !== "") node.className = className;
  if (text !== "") node.textContent = text;
  return node;
}

// The line to remember an entry by may hold x_1, x^2, f_{*} or f^{!}. The Markdown of an entry already has these as
// <sub> and <sup>; the list gets plain text, so it applies the same rules here (they match `script` in the build of
// the entries). The marks \x01 to \x04 stand for the tags until the text is split into nodes.
function scripted(text: string | undefined): (Node | string)[] {
  if (!text) return [];
  if (!text.includes("_") && !text.includes("^")) return [text];
  const marked = text
    .replace(/(?<![\w\\])_([A-Za-z][^_]*?[A-Za-z.])_(?![\w])/g, "$1")
    .replace(/_\{([^{}]*)\}/g, "\x01$1\x02")
    .replace(/\^\{([^{}]*)\}/g, "\x03$1\x04")
    .replace(/(?<=[^\s_(])_([A-Za-z0-9•∞]+)/g, "\x01$1\x02")
    .replaceAll("^∞", "\x03∞\x04")
    .replace(/(?<=[^\s^(])\^(\((?:[^()\x01-\x04]|\([^()\x01-\x04]*\))*\)|[^\s,.;:/()[\]\x01-\x04]+)/g, "\x03$1\x04");
  return marked.split(/(\x01[^\x02]*\x02|\x03[^\x04]*\x04)/).filter((part) => part !== "").map((part) => {
    if (part.startsWith("\x01")) return make("sub", "", part.slice(1, -1));
    if (part.startsWith("\x03")) return make("sup", "", part.slice(1, -1));
    return part;
  });
}

function option(value: string, label: string): HTMLOptionElement {
  const node = make("option", "", label);
  node.value = value;
  return node;
}

function clean(text: string): string {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/['’]/g, "").replace(/\s+/g, " ");
}

// The Markdown escapes <, > and & as HTML entities for the page. Notes are plain Markdown, so they get the characters back.
function unescape(text: string): string {
  return text.replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&amp;", "&");
}

function tally(values: string[]): Map<string, number> {
  const found = new Map<string, number>();
  for (const v of values) found.set(v, (found.get(v) ?? 0) + 1);
  return found;
}

function mscCodes(entry: Entry): string[] {
  const codes: string[] = [];
  for (const code of entry[5].split(" ")) for (const part of [code.slice(0, 2), code.slice(0, 3)]) if (!codes.includes(part)) codes.push(part);
  return codes;
}

async function wire(figure: HTMLElement): Promise<void> {
  const box = figure.querySelector<HTMLElement>(".defs");
  const base = figure.dataset.data ?? "";
  if (!box || base === "") return;
  const post = base.replace(/data\/$/, "");
  let data: Data;
  let msc3Data: Msc3Data | null = null;
  const DATA_VER = "20261221-slogans2";
  try {
    const [answer, msc3Ans] = await Promise.all([
      fetch(`${base}entries.json?v=${DATA_VER}`),
      fetch(`${base}msc3.json?v=${DATA_VER}`).catch(() => null),
    ]);
    if (!answer.ok) throw new Error(String(answer.status));
    data = (await answer.json()) as Data;
    if (msc3Ans && msc3Ans.ok) {
      msc3Data = (await msc3Ans.json()) as Msc3Data;
    }
  } catch {
    const wait = box.querySelector(".defs-wait");
    if (wait) wait.textContent = "The list did not load. Every entry is also on its subject page, listed under Sections below.";
    return;
  }

  // The controls.
  const tools = make("div", "defs-tools");
  const search = make("input");
  search.type = "search";
  search.placeholder = `Search ${data.entries.length.toLocaleString("en-US")} entries: prime, stack, 54D30, math.GN…`;
  search.setAttribute("aria-label", "Search the entries");
  search.autocomplete = "off";
  const msc = make("select");
  msc.setAttribute("aria-label", "MSC2020 subject");
  msc.append(option("", "All MSC subjects"));
  const mscCount = tally(data.entries.flatMap(mscCodes));
  for (const code of Object.keys(data.msc).sort()) {
    const n = mscCount.get(code) ?? 0;
    if (n === 0) continue;
    const label = code.length === 2 ? `${code} ${data.msc[code]} (${n})` : ` ${code} ${data.msc[code]} (${n})`;
    msc.append(option(code, label));
  }
  const arxiv = make("select");
  arxiv.setAttribute("aria-label", "arXiv category");
  arxiv.append(option("", "All arXiv categories"));
  const arxivCount = tally(data.entries.flatMap((e) => e[6].split(" ")));
  for (const cat of Object.keys(data.arxiv).sort()) arxiv.append(option(cat, `${cat} ${data.arxiv[cat]} (${arxivCount.get(cat) ?? 0})`));
  const level = make("select");
  level.setAttribute("aria-label", "Level");
  level.append(option("", "All levels"));
  const levelCount = tally(data.entries.map((e) => String(e[4])));
  for (const [n, name] of Object.entries(data.levels)) level.append(option(n, `${n} ${name} (${levelCount.get(n) ?? 0})`));
  const source = make("select");
  source.setAttribute("aria-label", "Source");
  source.append(option("", "All sources"));
  for (const s of SOURCES) source.append(option(s.key, s.label));
  const mechanisms = data.mechanisms ?? [];
  const mech = make("select");
  mech.setAttribute("aria-label", "Unifying mechanism");
  mech.append(option("", "All unifying mechanisms"));
  const mechCount = tally(data.entries.map((e) => (e[8] === undefined ? "" : mechanisms[e[8]]?.[0] ?? "")).filter((id) => id !== ""));
  for (const [id, name] of mechanisms) {
    const n = mechCount.get(id) ?? 0;
    if (n === 0) continue;
    mech.append(option(id, `${name} (${n})`));
  }
  const kinds = KINDS.map((k, i) => {
    const button = make("button", "button defs-kind");
    button.type = "button";
    button.title = k.title;
    button.append(make("span", `defs-dot defs-k${i}`), document.createTextNode(k.label));
    return button;
  });
  const sortGroup = make("span", "defs-sort-group");
  sortGroup.setAttribute("role", "group");
  sortGroup.setAttribute("aria-label", "Sort order");
  const sortRankBtn = make("button", "button defs-sort", "Rank");
  sortRankBtn.type = "button";
  sortRankBtn.title = "Sort by maximal understanding and theorem-proving leverage (#1 first)";
  const sortLearnBtn = make("button", "button defs-sort", "Order to learn");
  sortLearnBtn.type = "button";
  sortLearnBtn.title = "Sort in order to learn (prerequisites to advanced)";
  sortGroup.append(sortRankBtn, sortLearnBtn);
  const random = make("button", "button", "Random");
  random.type = "button";
  const copy = make("button", "button", "Copy as notes");
  copy.type = "button";
  copy.title = "Copy the matching entries, in the current display order, as Markdown notes";
  tools.append(search, ...(mechanisms.length > 0 ? [mech] : []), msc, arxiv, level, source, ...kinds, sortGroup, random, copy);
  const shown = make("p", "defs-count");
  shown.setAttribute("aria-live", "polite");
  const order = make("p", "defs-order", "");
  const mechNote = make("p", "defs-mech-note");
  mechNote.hidden = true;
  const notes = make("textarea", "defs-notes");
  notes.hidden = true;
  notes.readOnly = true;
  notes.setAttribute("aria-label", "Notes to copy");
  const pickBox = make("div", "defs-pick");
  pickBox.hidden = true;

  // Lightweight JS index; DOM rows materialize lazily in BATCH-sized slices.
  const list = make("ol", "defs-list");
  const moreWrap = make("div", "defs-more-wrap");
  const moreBtn = make("button", "button", "Show more");
  moreBtn.type = "button";
  moreWrap.append(moreBtn);
  moreWrap.hidden = true;

  const detailsToRow = new WeakMap<HTMLDetailsElement, Row>();
  const rows: Row[] = [];
  const places = new Map<number, number>();
  for (let i = 0; i < data.entries.length; i++) {
    const entry = data.entries[i]!;
    const subject = entry[0];
    const place = places.get(subject) ?? 0;
    places.set(subject, place + 1);
    const rank = entry[9] ?? i + 1;
    const learn = entry[10] ?? i + 1;
    const subjTitle = data.subjects[subject]?.[1] ?? "";
    const mechName = entry[8] === undefined ? "" : mechanisms[entry[8]]?.[1] ?? "";
    const words = clean(`${entry[1]} ${entry[2]} ${entry[5]} ${entry[6]} ${subjTitle} ${mechName} #${rank}`);
    rows.push({ idx: i, entry, place, rank, learn, words, loaded: false });
  }
  const startDetails = make("details", "defs-start");
  const startSummary = make("summary");
  startSummary.append(
    document.createTextNode("Top-down mastery: 17 true apexes, 29 sweet-spot apexes & 26 cores"),
    make("span", "defs-start-sub", msc3Data ? `17 true apexes · 29 sweet-spot · 26 cores · ${data.entries.length.toLocaleString("en-US")} slogan proofs` : ""),
  );
  const startBody = make("div", "defs-start-body");
  const guideBar = make("div", "defs-guide-bar");
  const guideModes = make("span", "defs-guide-modes");
  guideModes.setAttribute("role", "group");
  guideModes.setAttribute("aria-label", "Top-down mastery view");
  const guideBtns = GUIDE_MODES.map((gm) => {
    const b = make("button", "button defs-sort", gm.label);
    b.type = "button";
    b.dataset.guide = gm.key;
    return b;
  });
  guideModes.append(...guideBtns);
  const incompBtn = make("button", "button defs-sort", "Sort by incompressibility");
  incompBtn.type = "button";
  incompBtn.title = "Rank all 533 sub-subjects by orthogonal incompressibility relative to the top 10 generative apexes";
  const jointBtn = make("button", "button defs-sort", "+ Include joint secondary");
  jointBtn.type = "button";
  jointBtn.title = "Also include entries where the selected node is the secondary joint-synthesis parent";
  jointBtn.hidden = true;
  guideBar.append(guideModes, incompBtn, jointBtn);
  const guideDesc = make("p", "defs-guide-desc");
  const derivBar = make("div", "defs-deriv-bar");
  derivBar.setAttribute("role", "group");
  derivBar.setAttribute("aria-label", "Derivation tree tier");
  derivBar.hidden = true;
  const derivGroupBtns = DERIV_GROUPS.map((dg) => {
    const b = make("button", "button defs-sort", dg.label);
    b.type = "button";
    b.dataset.dgroup = dg.key;
    return b;
  });
  derivBar.append(...derivGroupBtns);
  const derivNote = make("p", "defs-deriv-note");
  derivNote.hidden = true;
  const guideList = make("ol", "defs-guide-list");
  const guideFoot = make("div", "defs-guide-foot");
  const guideMoreBtn = make("button", "button", "Show all");
  guideMoreBtn.type = "button";
  const guideClearBtn = make("button", "button", "Clear filter");
  guideClearBtn.type = "button";
  guideClearBtn.hidden = true;
  const guideLinks = make("span", "defs-guide-links");
  const handbookPdf = make("a", "", "True & Sweet-Spot Apexes + Cores Handbook PDF");
  handbookPdf.href = `${base}all-46-apexes-and-cores.pdf`;
  const shortlistPdf = make("a", "", "Refereed Master Shortlist PDF");
  shortlistPdf.href = `${base}master-shortlist-13539-audit.pdf`;
  const compendiumPdf = make("a", "", "Full Direct-Proofs Compendium PDF");
  compendiumPdf.href = `${base}complete-apexes-cores-proofs-and-corollaries.pdf`;
  guideLinks.append(handbookPdf, document.createTextNode("·"), shortlistPdf, document.createTextNode("·"), compendiumPdf);
  guideFoot.append(guideMoreBtn, guideClearBtn, guideLinks);
  startBody.append(guideBar, guideDesc, derivBar, derivNote, guideList, guideFoot);
  startDetails.append(startSummary, startBody);
  startDetails.hidden = msc3Data === null;

  const hubCard = make("section", "defs-hub-card");
  hubCard.setAttribute("aria-label", "Selected concept hub guide");
  hubCard.hidden = true;

  box.replaceChildren(startDetails, hubCard, tools, shown, order, mechNote, notes, pickBox, list, moreWrap);

  let derivData: DerivationsData | null = null;
  let derivLoading = false;
  let derivError = false;
  let derivParentMap = new Map<string, number>();
  let summitMap = new Map<string, TrueSummit>();

  function extractOrphanTag(why: string): string {
    const m = /^\[([a-z0-9][a-z0-9_\-/ ]*)\]/i.exec(why.trim());
    return m?.[1] ? m[1].trim().toLowerCase() : "untagged";
  }

  async function ensureDerivations(): Promise<void> {
    if (derivData || derivLoading) return;
    derivLoading = true;
    derivError = false;
    renderGuide();
    try {
      const res = await fetch(`${base}derivations.json?v=${DATA_VER}`);
      if (!res.ok) throw new Error(String(res.status));
      derivData = (await res.json()) as DerivationsData;
      derivParentMap = new Map(derivData.parents.map((p, i) => [p.code, i]));
      summitMap = new Map((derivData.summits ?? []).map((s) => [s.code, s]));
      // Sync initial derivGroup once data is known
      if (activeDeriv !== "") {
        if (summitMap.has(activeDeriv)) derivGroup = "summit";
        else if (activeDeriv === "ORPHAN" || activeDeriv.startsWith("tag:")) derivGroup = "orphan";
        else {
          const pIdx = derivParentMap.get(activeDeriv);
          const p = pIdx !== undefined ? derivData.parents[pIdx] : undefined;
          if (p) derivGroup = p.group;
        }
      }
      // Update group button labels with exact loaded totals
      const countsByGroup = new Map<DerivGroup, number>();
      const nodesByGroup = new Map<DerivGroup, number>();
      countsByGroup.set("summit", (derivData.summits ?? []).reduce((a, s) => a + s.n, 0));
      nodesByGroup.set("summit", (derivData.summits ?? []).length);
      for (const p of derivData.parents) {
        countsByGroup.set(p.group, (countsByGroup.get(p.group) ?? 0) + p.n);
        nodesByGroup.set(p.group, (nodesByGroup.get(p.group) ?? 0) + 1);
      }
      const shortLabels: Record<DerivGroup, string> = {
        summit: "True apexes",
        sweet_apex: "Sweet-spot apexes",
        incomp_core: "Incompressible cores",
        substrate: "Foundations",
        orphan: "Applied & other",
      };
      derivGroupBtns.forEach((b) => {
        const g = b.dataset.dgroup as DerivGroup;
        const tot = countsByGroup.get(g) ?? 0;
        const cnt = nodesByGroup.get(g) ?? 0;
        b.textContent = g === "orphan" ? `${shortLabels[g]} (${tot.toLocaleString("en-US")})` : `${shortLabels[g]} (${cnt} · ${tot.toLocaleString("en-US")})`;
      });
    } catch {
      derivError = true;
    } finally {
      derivLoading = false;
      apply();
    }
  }

  function paintDerivLine(row: Row): void {
    const line = row.derivLine;
    if (!line) return;
    if (!derivData) {
      line.hidden = true;
      return;
    }
    const d = derivData.rows[row.idx];
    if (!d) {
      line.hidden = true;
      return;
    }
    const parent = derivData.parents[d[0]];
    const pCode = parent?.code ?? "";
    const sCode = d[1] >= 0 ? derivData.parents[d[1]]?.code ?? "" : "";
    const rel = derivData.rels[d[2]] ?? "";
    const moveObj = parent && d[3] >= 0 ? parent.moves?.[d[3]] : undefined;
    const moveLabel = moveObj ? ` · ${moveObj.title}` : "";
    const tagTxt = sCode !== "" ? `${pCode} + ${sCode}${moveLabel} [${rel}]` : `${pCode}${moveLabel} [${rel}]`;
    line.replaceChildren(make("span", "defs-deriv-tag", tagTxt), ...scripted(d[4] ?? ""));
    line.hidden = false;
  }

  function buildDetails(row: Row): HTMLDetailsElement {
    const entry = row.entry;
    const subjTitle = data.subjects[entry[0]]?.[1] ?? "";
    const details = make("details");
    const summary = make("summary");
    const titleEl = make("b");
    titleEl.append(make("span", "defs-rank", `#${row.rank}`), document.createTextNode(entry[1]));
    const remember = make("span");
    remember.append(...scripted(entry[2]));
    const derivLine = make("span", "defs-deriv-line");
    derivLine.hidden = true;
    row.derivLine = derivLine;
    paintDerivLine(row);
    summary.append(
      make("span", `defs-dot defs-k${entry[3]}`),
      titleEl,
      remember,
      derivLine,
      make("span", "", `${subjTitle} · MSC ${entry[5].replaceAll(" ", ", ")} · ${entry[6].replaceAll(" ", ", ")} · Level ${entry[4]}`),
    );
    details.append(summary, make("div", "defs-body"));
    detailsToRow.set(details, row);
    return details;
  }

  function materialize(row: Row): HTMLLIElement {
    if (row.item) {
      paintDerivLine(row);
      return row.item;
    }
    const item = make("li");
    const details = buildDetails(row);
    item.append(details);
    row.item = item;
    row.details = details;
    return item;
  }

  // The filters and optional manual sort override, read from and written to the address.
  const params = new URLSearchParams(location.search);
  search.value = params.get("q") ?? "";
  for (const [select, key] of [[mech, "mech"], [msc, "msc"], [arxiv, "arxiv"], [level, "level"], [source, "src"]] as const) {
    const value = params.get(key) ?? "";
    if ([...select.options].some((o) => o.value === value)) select.value = value;
  }
  const initSort = params.get("sort");
  let manualSort: "" | "rank" | "learn" = initSort === "rank" || initSort === "learn" ? initSort : "";
  const initGuide = params.get("guide");
  let activeDeriv = params.get("deriv") ?? "";
  let activeMove = params.get("move") ?? "";
  let includeJoint = params.get("joint") === "1";
  let derivGroup: DerivGroup = "summit";
  let guideMode: GuideMode =
    initGuide === "mastery" || initGuide === "anchors" || initGuide === "tree" || initGuide === "all"
      ? initGuide
      : "tree";
  if (activeDeriv === "ORPHAN" || activeDeriv.startsWith("tag:")) derivGroup = "orphan";
  else if (activeDeriv.startsWith("T")) derivGroup = "summit";
  let incompOnly = params.get("incomp") === "1";
  let guideExpanded = false;
  let allLimit = 10;
  let activeAnchorIdx = -1;
  startDetails.open = (msc.value === "" && search.value.trim() === "" && mech.value === "") || activeDeriv !== "";

  function selectHub(code: string): void {
    if (activeDeriv === code) {
      activeDeriv = "";
      activeMove = "";
    } else {
      activeDeriv = code;
      activeMove = "";
      if (summitMap.has(code)) derivGroup = "summit";
      else if (code === "ORPHAN" || code.startsWith("tag:")) derivGroup = "orphan";
      else {
        const pIdx = derivParentMap.get(code);
        const p = pIdx !== undefined ? derivData?.parents[pIdx] : undefined;
        if (p) derivGroup = p.group;
      }
    }
    manualSort = "";
    apply();
  }

  function renderHubCard(): void {
    if (!derivData || activeDeriv === "" || activeDeriv.startsWith("tag:")) {
      hubCard.hidden = true;
      hubCard.replaceChildren();
      return;
    }
    // Case 1: True Maximum-Generality Summit (T1..T18)
    const summit = summitMap.get(activeDeriv);
    if (summit) {
      const top = make("div", "defs-hub-top");
      const title = make("h3", "defs-hub-title");
      const secStr = summit.sec > 0 ? ` · +${summit.sec} joint` : "";
      title.textContent = `${summit.code} · True Apex: ${summit.name} (${summit.n.toLocaleString("en-US")} direct${secStr})`;
      const actions = make("span", "defs-hub-actions");
      if (summit.idx >= 0) {
        const openBtn = make("button", "button defs-sort", "Open summit anchor");
        openBtn.type = "button";
        openBtn.addEventListener("click", () => openEntryInPick(summit.idx, `${summit.code} True Summit anchor (#${summit.rank} · MSC ${summit.c3}):`));
        actions.append(openBtn);
      }
      const jBtn = make("button", "button defs-sort", includeJoint ? "Showing primary + joint" : "+ Include joint secondary");
      jBtn.type = "button";
      jBtn.dataset.active = String(includeJoint);
      jBtn.setAttribute("aria-pressed", String(includeJoint));
      jBtn.addEventListener("click", () => {
        includeJoint = !includeJoint;
        apply();
      });
      actions.append(jBtn);
      const clrBtn = make("button", "button", "Clear apex");
      clrBtn.type = "button";
      clrBtn.addEventListener("click", () => {
        activeDeriv = "";
        activeMove = "";
        includeJoint = false;
        manualSort = "";
        apply();
      });
      actions.append(clrBtn);
      top.append(title, actions);

      const piecesS: Node[] = [top];
      if (summit.slogan) {
        const slBox = make("p", "defs-parent-banner");
        slBox.append(make("strong", "", "Slogan: "), ...scripted(summit.slogan));
        piecesS.push(slBox);
      }
      const ideaP = make("p", "defs-hub-idea");
      ideaP.append(make("span", "defs-hub-lbl", "Summit conceptual picture"), ...scripted(summit.plain_idea));
      const defBox = make("p", "defs-hub-def");
      defBox.append(make("span", "defs-hub-lbl", "True maximum-generality definition"), ...scripted(summit.summit_def));
      const whyP = make("p", "defs-hub-habit");
      whyP.append(make("strong", "", "Why this is the true summit: "), ...scripted(summit.why_true_summit));

      const ladderHead = make("span", "defs-hub-lbl", `Specialization ladder (${summit.children.length} sweet-spot working ${summit.children.length === 1 ? "apex" : "apexes"} — click any to view its Proof Moves):`);
      const ladder = make("ul", "defs-ladder");
      for (const ch of summit.children) {
        const li = make("li");
        const lTop = make("div", "defs-ladder-top");
        const chBtn = make("button", "button defs-sort", `↘ ${ch.code} · ${ch.short_name} (${ch.n} direct)`);
        chBtn.type = "button";
        chBtn.addEventListener("click", () => selectHub(ch.code));
        lTop.append(chBtn);
        const lProof = make("p", "defs-ladder-proof");
        lProof.append(make("strong", "", "Specialization proof: "), ...scripted(ch.proof));
        const lCav = make("p", "defs-ladder-caveat");
        lCav.append(make("strong", "", "Honest caveat: "), ...scripted(ch.caveat));
        li.append(lTop, lProof, lCav);
        ladder.append(li);
      }
      piecesS.push(ideaP, defBox, whyP, ladderHead, ladder);
      hubCard.replaceChildren(...piecesS);
      hubCard.hidden = false;
      return;
    }

    // Case 2: Sweet-Spot Working Apex, Incompressible Core, or Foundational Substrate
    const pIdx = derivParentMap.get(activeDeriv);
    const parent = pIdx !== undefined ? derivData.parents[pIdx] : undefined;
    if (!parent) {
      hubCard.hidden = true;
      hubCard.replaceChildren();
      return;
    }
    const top = make("div", "defs-hub-top");
    const title = make("h3", "defs-hub-title");
    const secStr = parent.sec > 0 ? ` · +${parent.sec} joint` : "";
    const tierPrefix = parent.group === "sweet_apex" ? "Sweet-Spot Apex" : parent.group === "incomp_core" ? "Incompressible Core" : parent.group === "substrate" ? "Foundational Substrate" : "Domain";
    title.textContent = `${parent.code} · ${tierPrefix}: ${parent.short_name} (${parent.n.toLocaleString("en-US")} direct${secStr})`;
    const actions = make("span", "defs-hub-actions");
    if (parent.summit) {
      const upBtn = make("button", "button defs-sort", `↑ True apex: ${parent.summit.summit_code}`);
      upBtn.type = "button";
      upBtn.title = `Jump up to True Summit ${parent.summit.summit_code}: ${parent.summit.summit_name}`;
      upBtn.addEventListener("click", () => selectHub(parent.summit!.summit_code));
      actions.append(upBtn);
    }
    if (parent.idx >= 0) {
      const openBtn = make("button", "button defs-sort", "Open anchor definition");
      openBtn.type = "button";
      openBtn.addEventListener("click", () => openEntryInPick(parent.idx, `${parent.code} anchor (#${parent.rank} · MSC ${parent.c3}):`));
      actions.append(openBtn);
    }
    if (parent.code !== "ORPHAN") {
      const jBtn = make("button", "button defs-sort", includeJoint ? "Showing primary + joint" : "+ Include joint secondary");
      jBtn.type = "button";
      jBtn.dataset.active = String(includeJoint);
      jBtn.setAttribute("aria-pressed", String(includeJoint));
      jBtn.addEventListener("click", () => {
        includeJoint = !includeJoint;
        apply();
      });
      actions.append(jBtn);
    }
    const clrBtn = make("button", "button", "Clear hub");
    clrBtn.type = "button";
    clrBtn.addEventListener("click", () => {
      activeDeriv = "";
      activeMove = "";
      includeJoint = false;
      manualSort = "";
      apply();
    });
    actions.append(clrBtn);
    top.append(title, actions);

    const pieces: Node[] = [top];
    if (parent.summit) {
      const supBox = make("p", "defs-parent-banner");
      supBox.append(
        make("strong", "", `Specializes ${parent.summit.summit_code} (${parent.summit.summit_name}): `),
        ...scripted(parent.summit.proof),
        document.createTextNode(" — "),
        make("em", "", `Caveat: ${parent.summit.caveat}`),
      );
      pieces.push(supBox);
    } else if (parent.independence) {
      const indBox = make("p", "defs-parent-banner");
      indBox.append(
        make("strong", "", `Why incompressible (${parent.independence.verdict}): `),
        ...scripted(parent.independence.independence_proof),
      );
      pieces.push(indBox);
    }

    if (parent.slogan) {
      const slP = make("p", "defs-hub-habit");
      slP.append(make("strong", "", "Slogan: "), ...scripted(parent.slogan));
      pieces.push(slP);
    }
    const ideaP = make("p", "defs-hub-idea");
    ideaP.append(make("span", "defs-hub-lbl", "Conceptual picture"), ...scripted(parent.plain_idea));
    const defBox = make("p", "defs-hub-def");
    defBox.append(make("span", "defs-hub-lbl", "Working definition to apply"), ...scripted(parent.core_def));
    const habitP = make("p", "defs-hub-habit");
    habitP.append(make("strong", "", "How to prove corollaries from this: "), ...scripted(parent.how_to_use));
    pieces.push(ideaP, defBox, habitP);

    if (parent.moves.length > 0) {
      const mBar = make("div", "defs-move-bar");
      mBar.setAttribute("role", "group");
      mBar.setAttribute("aria-label", "Filter by proof move");
      const allBtn = make("button", "button defs-sort", `All moves (${parent.n})`);
      allBtn.type = "button";
      allBtn.dataset.active = String(activeMove === "");
      allBtn.setAttribute("aria-pressed", String(activeMove === ""));
      allBtn.addEventListener("click", () => {
        activeMove = "";
        apply();
      });
      mBar.append(allBtn);
      let activeMoveObj: DerivMove | undefined;
      for (let i = 0; i < parent.moves.length; i++) {
        const mv = parent.moves[i]!;
        const on = activeMove === mv.id;
        if (on) activeMoveObj = mv;
        const mb = make("button", "button defs-sort", `${i + 1}. ${mv.title} (${mv.n})`);
        mb.type = "button";
        mb.dataset.active = String(on);
        mb.setAttribute("aria-pressed", String(on));
        mb.addEventListener("click", () => {
          activeMove = activeMove === mv.id ? "" : mv.id;
          apply();
        });
        mBar.append(mb);
      }
      pieces.push(mBar);
      if (activeMoveObj) {
        const recP = make("p", "defs-move-recipe");
        recP.append(make("strong", "", `Proof recipe — ${activeMoveObj.title}: `), ...scripted(activeMoveObj.recipe));
        pieces.push(recP);
      }
    }
    hubCard.replaceChildren(...pieces);
    hubCard.hidden = false;
  }

  function openEntryInPick(idx: number, label: string): void {
    const row = rows[idx];
    if (!row) return;
    activeAnchorIdx = idx;
    renderGuide();
    const details = buildDetails(row);
    details.open = true;
    pickBox.replaceChildren(make("p", "defs-pick-label", label), details);
    pickBox.hidden = false;
    void loadInto(row, details);
    pickBox.scrollIntoView({ block: "nearest" });
  }

  function openAnchorEntry(anchor: AnchorDef): void {
    const roleLabel = anchor.role === "apex" ? "Unifying apex" : "Incompressible core";
    openEntryInPick(anchor.idx, `Anchor #${anchor.step} (${roleLabel} · MSC ${anchor.c3}):`);
  }

  function matchesDeriv(idx: number): boolean {
    if (activeDeriv === "" || !derivData) return true;
    const d = derivData.rows[idx];
    if (!d) return false;
    if (activeDeriv.startsWith("tag:")) {
      const wantTag = activeDeriv.slice(4);
      const orpIdx = derivParentMap.get("ORPHAN") ?? -1;
      return d[0] === orpIdx && extractOrphanTag(d[4]) === wantTag;
    }
    const summit = summitMap.get(activeDeriv);
    if (summit) {
      const childIdxs = new Set(summit.children.map((c) => derivParentMap.get(c.code)).filter((x): x is number => x !== undefined));
      return childIdxs.has(d[0]) || (includeJoint && childIdxs.has(d[1]));
    }
    const wantIdx = derivParentMap.get(activeDeriv);
    if (wantIdx === undefined) return true;
    const matchesPrimary = d[0] === wantIdx;
    const matchesSec = includeJoint && d[1] === wantIdx;
    if (!matchesPrimary && !matchesSec) return false;
    if (activeMove !== "") {
      const parent = derivData.parents[wantIdx];
      const wantMoveIdx = parent?.moves.findIndex((m) => m.id === activeMove) ?? -1;
      if (wantMoveIdx >= 0) return matchesPrimary && d[3] === wantMoveIdx;
    }
    return true;
  }

  function renderGuide(): void {
    if (!msc3Data) return;
    guideBtns.forEach((b) => {
      const on = b.dataset.guide === guideMode;
      b.dataset.active = String(on);
      b.setAttribute("aria-pressed", String(on));
    });
    incompBtn.hidden = guideMode !== "all";
    incompBtn.dataset.active = String(incompOnly);
    incompBtn.setAttribute("aria-pressed", String(incompOnly));
    const canJoint = guideMode === "tree" && activeDeriv !== "" && !activeDeriv.startsWith("tag:") && !activeDeriv.startsWith("pillar:") && activeDeriv !== "ORPHAN";
    jointBtn.hidden = !canJoint;
    jointBtn.dataset.active = String(includeJoint);
    jointBtn.setAttribute("aria-pressed", String(includeJoint));
    derivBar.hidden = guideMode !== "tree";
    derivGroupBtns.forEach((b) => {
      const on = b.dataset.dgroup === derivGroup;
      b.dataset.active = String(on);
      b.setAttribute("aria-pressed", String(on));
    });
    const metaMode = GUIDE_MODES.find((g) => g.key === guideMode) ?? GUIDE_MODES[0]!;
    guideDesc.textContent = metaMode.desc;
    guideClearBtn.hidden = msc.value === "" && activeDeriv === "";
    guideClearBtn.textContent = activeDeriv !== "" && msc.value !== "" ? "Clear MSC & tree filters" : activeDeriv !== "" ? "Clear tree filter" : "Clear MSC filter";

    if (guideMode === "tree" && derivData) {
      const v = derivData.meta.verifier;
      const cav = v.minor_caveat ?? v.partial ?? 0;
      const pctRig = ((100 * v.rigorous) / v.n).toFixed(1);
      const fixes = v.polished_fixes ? ` (${v.polished_fixes} high-impact bridges audited & polished)` : "";
      derivNote.textContent = `Direct-proof audit (final independent check, n=${v.n} across Spectral Measures & top hubs): ${v.rigorous}/${v.n} (${pctRig}%) rigorous & accessible · ${cav}/${v.n} minor technical nuance · ${v.invalid}/${v.n} invalid${fixes}.`;
      derivNote.hidden = false;
    } else {
      derivNote.hidden = true;
    }

    const frag = document.createDocumentFragment();
    if (guideMode === "mastery") {
      const apexes = msc3Data.mastery.filter((s) => s.role === "apex");
      const cores = msc3Data.mastery.filter((s) => s.role === "core");
      const groups: [string, MasteryStep[]][] = [
        [`Generative apexes (${apexes.length})`, guideExpanded ? apexes : apexes.slice(0, 5)],
        [`Incompressible cores (${cores.length})`, guideExpanded ? cores : cores.slice(0, 5)],
      ];
      for (const [heading, items] of groups) {
        frag.append(make("li", "defs-guide-head", heading));
        for (const step of items) {
          const li = make("li");
          const btn = make("button", "defs-guide-row");
          btn.type = "button";
          btn.dataset.active = String(msc.value === step.c3);
          const top = make("span", "defs-guide-top");
          const left = make("span", "defs-guide-left");
          left.append(
            make("span", "defs-guide-rk", `#${step.step}`),
            make("span", "defs-guide-code", step.c3),
            make("span", "defs-guide-name", step.name),
          );
          const right = make("span", "defs-guide-meta", `${step.up}→${step.dn} subjs · L${step.lvl.toFixed(1)} · ${step.n}e`);
          right.title = `Synthesises ${step.up} upstream subjects and feeds ${step.dn} downstream subjects`;
          top.append(left, right);
          btn.append(top, make("span", "defs-guide-why", step.why));
          btn.addEventListener("click", () => {
            msc.value = msc.value === step.c3 ? "" : step.c3;
            manualSort = "";
            apply();
          });
          li.append(btn);
          frag.append(li);
        }
      }
      guideMoreBtn.hidden = false;
      guideMoreBtn.textContent = guideExpanded ? "Show top 5 of each tier" : `Show all ${msc3Data.mastery.length} sub-subjects`;
    } else if (guideMode === "anchors") {
      const apexes = msc3Data.anchors.filter((a) => a.role === "apex");
      const cores = msc3Data.anchors.filter((a) => a.role === "core");
      const groups: [string, AnchorDef[]][] = [
        [`Unifying apex definitions (${apexes.length})`, guideExpanded ? apexes : apexes.slice(0, 5)],
        [`Incompressible core definitions (${cores.length})`, guideExpanded ? cores : cores.slice(0, 5)],
      ];
      for (const [heading, items] of groups) {
        frag.append(make("li", "defs-guide-head", heading));
        for (const a of items) {
          const li = make("li");
          const wrap = make("div", "defs-deriv-row-wrap");
          const btn = make("button", "defs-guide-row");
          btn.type = "button";
          btn.dataset.active = String(activeAnchorIdx === a.idx);
          const top = make("span", "defs-guide-top");
          const left = make("span", "defs-guide-left");
          left.append(
            make("span", "defs-guide-rk", a.code ? a.code : `#${a.step}`),
            make("span", "defs-guide-code", a.c3),
            make("span", "defs-guide-name-wrap", a.title),
          );
          const nPart = a.n ? `${a.n} cor · ` : "";
          const right = make("span", "defs-guide-meta", `${nPart}rank #${a.rank} · L${a.lvl}`);
          top.append(left, right);
          btn.append(top, make("span", "defs-guide-why", a.why));
          btn.addEventListener("click", () => openAnchorEntry(a));
          wrap.append(btn);
          if (a.code) {
            const corBtn = make("button", "button defs-deriv-anchor-btn", "Proofs");
            corBtn.type = "button";
            corBtn.title = `Show conceptual guide and all direct corollaries of ${a.code}`;
            corBtn.addEventListener("click", () => {
              guideMode = "tree";
              selectHub(a.code!);
              hubCard.scrollIntoView({ block: "nearest" });
            });
            wrap.append(corBtn);
          }
          li.append(wrap);
          frag.append(li);
        }
      }
      guideMoreBtn.hidden = false;
      guideMoreBtn.textContent = guideExpanded ? "Show top 5 of each tier" : `Show all ${msc3Data.anchors.length} anchor definitions`;
    } else if (guideMode === "tree") {
      if (derivLoading) {
        frag.append(make("li", "defs-guide-head", "Loading direct-proof map…"));
        guideMoreBtn.hidden = true;
      } else if (derivError || !derivData) {
        frag.append(make("li", "defs-guide-head", "Could not load derivations.json."));
        guideMoreBtn.hidden = true;
      } else if (derivGroup === "summit") {
        const summits = derivData.summits ?? [];
        const visibleSummits = guideExpanded ? summits : summits.slice(0, 10);
        for (let i = 0; i < visibleSummits.length; i++) {
          const s = visibleSummits[i]!;
          const li = make("li");
          const wrap = make("div", "defs-deriv-row-wrap");
          const btn = make("button", "defs-guide-row");
          btn.type = "button";
          btn.dataset.active = String(activeDeriv === s.code);
          const top = make("span", "defs-guide-top");
          const left = make("span", "defs-guide-left");
          left.append(
            make("span", "defs-guide-rk", `#${i + 1}`),
            make("span", "defs-guide-code", s.code),
            make("span", "defs-guide-name-wrap", s.name),
          );
          const kidsStr = s.children.map((c) => c.code).join(", ");
          top.append(left, make("span", "defs-guide-meta", `${s.n.toLocaleString("en-US")} direct · ↘ ${kidsStr}`));
          btn.append(top, make("span", "defs-guide-why", s.slogan || s.plain_idea));
          btn.addEventListener("click", () => {
            selectHub(s.code);
            if (activeDeriv !== "") hubCard.scrollIntoView({ block: "nearest" });
          });
          wrap.append(btn);
          if (s.idx >= 0) {
            const openBtn = make("button", "button defs-deriv-anchor-btn", "Anchor");
            openBtn.type = "button";
            openBtn.title = `Open True Summit anchor ${s.code} (#${s.rank})`;
            openBtn.addEventListener("click", () => openEntryInPick(s.idx, `${s.code} True Summit anchor (#${s.rank} · MSC ${s.c3}):`));
            wrap.append(openBtn);
          }
          li.append(wrap);
          frag.append(li);
        }
        guideMoreBtn.hidden = summits.length <= 10;
        guideMoreBtn.textContent = guideExpanded ? "Show top 10 true apexes" : `Show all ${summits.length} true maximum-generality apexes`;
      } else if (derivGroup !== "orphan") {
        const nodes = derivData.parents
          .filter((p) => p.group === derivGroup)
          .sort((a, b) => b.n - a.n || b.sec - a.sec);
        const visibleNodes = guideExpanded ? nodes : nodes.slice(0, 10);
        for (let i = 0; i < visibleNodes.length; i++) {
          const node = visibleNodes[i]!;
          const li = make("li");
          const wrap = make("div", "defs-deriv-row-wrap");
          const btn = make("button", "defs-guide-row");
          btn.type = "button";
          btn.dataset.active = String(activeDeriv === node.code);
          const top = make("span", "defs-guide-top");
          const left = make("span", "defs-guide-left");
          left.append(
            make("span", "defs-guide-rk", `#${i + 1}`),
            make("span", "defs-guide-code", node.code),
            make("span", "defs-guide-name-wrap", `${node.short_name} — ${node.title}`),
          );
          const summitPart = node.summit ? ` · ↘ ${node.summit.summit_code}` : "";
          const rkPart = node.rank > 0 ? ` · #${node.rank} ${node.c3}` : "";
          top.append(left, make("span", "defs-guide-meta", `${node.n.toLocaleString("en-US")} direct${summitPart}${rkPart}`));
          const whyText = node.slogan || node.plain_idea;
          const whyLine = node.independence ? `${whyText} [${node.independence.verdict}]` : whyText;
          btn.append(top, make("span", "defs-guide-why", whyLine));
          btn.addEventListener("click", () => {
            selectHub(node.code);
            if (activeDeriv !== "") hubCard.scrollIntoView({ block: "nearest" });
          });
          wrap.append(btn);
          if (node.idx >= 0) {
            const openBtn = make("button", "button defs-deriv-anchor-btn", "Anchor");
            openBtn.type = "button";
            openBtn.title = `Open anchor definition ${node.code} (#${node.rank})`;
            openBtn.addEventListener("click", () => openEntryInPick(node.idx, `${node.code} anchor (#${node.rank} · MSC ${node.c3}):`));
            wrap.append(openBtn);
          }
          li.append(wrap);
          frag.append(li);
        }
        guideMoreBtn.hidden = nodes.length <= 10;
        guideMoreBtn.textContent = guideExpanded ? "Show top 10" : `Show all ${nodes.length} hubs in this tier`;
      } else {
        const orpNode = derivData.parents.find((p) => p.code === "ORPHAN");
        if (orpNode) {
          const liAll = make("li");
          const btnAll = make("button", "defs-guide-row");
          btnAll.type = "button";
          btnAll.dataset.active = String(activeDeriv === "ORPHAN");
          const topAll = make("span", "defs-guide-top");
          const leftAll = make("span", "defs-guide-left");
          leftAll.append(make("span", "defs-guide-code", "ALL"), make("span", "defs-guide-name-wrap", `All ${orpNode.n.toLocaleString("en-US")} applied, physical & narrow entries`));
          topAll.append(leftAll, make("span", "defs-guide-meta", `${((100 * orpNode.n) / derivData.meta.total).toFixed(1)}%`));
          btnAll.append(topAll, make("span", "defs-guide-why", orpNode.plain_idea));
          btnAll.addEventListener("click", () => selectHub("ORPHAN"));
          liAll.append(btnAll);
          frag.append(liAll);
        }
        const pureClusters = derivData.meta.orphan_clusters.filter((c) => c[2] === "pure");
        const appliedClusters = derivData.meta.orphan_clusters.filter((c) => c[2] === "applied");
        const groups: [string, [string, number, "pure" | "applied"][]][] = [
          [`Applied, physical & engineering domains (${appliedClusters.length} clusters)`, guideExpanded ? appliedClusters : appliedClusters.slice(0, 8)],
          [`Remaining specialized pure-math pockets (${pureClusters.length} clusters)`, guideExpanded ? pureClusters : pureClusters.slice(0, 6)],
        ];
        for (const [heading, items] of groups) {
          frag.append(make("li", "defs-guide-head", heading));
          for (const [tag, cnt] of items) {
            const key = `tag:${tag}`;
            const li = make("li");
            const btn = make("button", "defs-guide-row");
            btn.type = "button";
            btn.dataset.active = String(activeDeriv === key);
            const top = make("span", "defs-guide-top");
            const left = make("span", "defs-guide-left");
            left.append(make("span", "defs-guide-code", `[${tag}]`), make("span", "defs-guide-name", tag.replaceAll("-", " ")));
            top.append(left, make("span", "defs-guide-meta", `${cnt} entries`));
            btn.append(top);
            btn.addEventListener("click", () => selectHub(key));
            li.append(btn);
            frag.append(li);
          }
        }
        guideMoreBtn.hidden = false;
        guideMoreBtn.textContent = guideExpanded ? "Show compact cluster view" : "Show all 40 domain clusters";
      }
    } else {
      const rankIdx = incompOnly ? 10 : 8;
      const scoreIdx = incompOnly ? 9 : 7;
      const pool = [...msc3Data.codes].sort((a, b) => (a[rankIdx] as number) - (b[rankIdx] as number));
      const items = pool.slice(0, allLimit);
      for (const r of items) {
        const c3 = r[0];
        const li = make("li");
        const btn = make("button", "defs-guide-row");
        btn.type = "button";
        btn.dataset.active = String(msc.value === c3);
        const top = make("span", "defs-guide-top");
        const left = make("span", "defs-guide-left");
        left.append(
          make("span", "defs-guide-rk", `#${r[rankIdx]}`),
          make("span", "defs-guide-code", c3),
          make("span", "defs-guide-name", r[1]),
        );
        const sc = (r[scoreIdx] as number).toFixed(1);
        const metaText = incompOnly
          ? `incomp ${sc} · L${r[3].toFixed(1)} · d${r[4].toFixed(2)} · ${r[2]}e`
          : `apex ${sc} · ${r[5]}→${r[6]} subjs · L${r[3].toFixed(1)} · ${r[2]}e`;
        top.append(left, make("span", "defs-guide-meta", metaText));
        btn.append(top);
        btn.addEventListener("click", () => {
          msc.value = msc.value === c3 ? "" : c3;
          manualSort = "";
          apply();
        });
        li.append(btn);
        frag.append(li);
      }
      const total = pool.length;
      guideMoreBtn.hidden = total <= 10;
      guideMoreBtn.textContent = allLimit >= total ? "Show top 10" : allLimit < 30 ? `Show top 30 of ${total}` : `Show all ${total}`;
    }
    guideList.replaceChildren(frag);
  }

  guideBtns.forEach((b) =>
    b.addEventListener("click", () => {
      guideMode = (b.dataset.guide as GuideMode) ?? "mastery";
      guideExpanded = false;
      allLimit = 10;
      if (guideMode === "tree" && !derivData) {
        void ensureDerivations();
      } else {
        apply();
      }
    }),
  );
  derivGroupBtns.forEach((b) =>
    b.addEventListener("click", () => {
      derivGroup = (b.dataset.dgroup as DerivGroup) ?? "summit";
      guideExpanded = false;
      renderGuide();
    }),
  );
  jointBtn.addEventListener("click", () => {
    includeJoint = !includeJoint;
    apply();
  });
  incompBtn.addEventListener("click", () => {
    incompOnly = !incompOnly;
    allLimit = 10;
    renderGuide();
    syncUrl();
  });
  guideMoreBtn.addEventListener("click", () => {
    if (!msc3Data) return;
    if (guideMode === "all") {
      const total = msc3Data.codes.length;
      allLimit = allLimit >= total ? 10 : allLimit < 30 ? 30 : total;
    } else {
      guideExpanded = !guideExpanded;
    }
    renderGuide();
  });
  guideClearBtn.addEventListener("click", () => {
    msc.value = "";
    activeDeriv = "";
    activeMove = "";
    includeJoint = false;
    manualSort = "";
    apply();
  });
  const hide = params.get("hide") ?? "";
  const off = new Set(hide === "" ? [] : hide.split(",").map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < KINDS.length));
  function paintKinds(): void {
    kinds.forEach((button, i) => {
      button.dataset.active = String(!off.has(i));
      button.setAttribute("aria-pressed", String(!off.has(i)));
    });
  }
  paintKinds();

  let currentVisible: Row[] = [];
  let activeSort: "rank" | "learn" = "rank";
  let renderedCount = 0;
  let lastRenderedLevel = -1;
  let showLevelHeads = false;

  function visible(): Row[] {
    return currentVisible;
  }

  function isFiltered(): boolean {
    return (
      search.value.trim() !== "" ||
      mech.value !== "" ||
      msc.value !== "" ||
      arxiv.value !== "" ||
      level.value !== "" ||
      source.value !== "" ||
      activeDeriv !== "" ||
      off.size > 0
    );
  }

  function paintSort(): void {
    sortRankBtn.dataset.active = String(activeSort === "rank");
    sortRankBtn.setAttribute("aria-pressed", String(activeSort === "rank"));
    sortLearnBtn.dataset.active = String(activeSort === "learn");
    sortLearnBtn.setAttribute("aria-pressed", String(activeSort === "learn"));
  }

  function renderMore(): void {
    if (renderedCount >= currentVisible.length) {
      moreWrap.hidden = true;
      return;
    }
    const end = Math.min(currentVisible.length, renderedCount + BATCH);
    const frag = document.createDocumentFragment();
    for (let i = renderedCount; i < end; i++) {
      const row = currentVisible[i]!;
      if (showLevelHeads && row.entry[4] !== lastRenderedLevel) {
        lastRenderedLevel = row.entry[4];
        const lvName = data.levels[String(lastRenderedLevel)] ?? "";
        frag.append(make("li", "defs-subject", `Level ${lastRenderedLevel} — ${lvName}`));
      }
      frag.append(materialize(row));
    }
    list.append(frag);
    renderedCount = end;
    if (renderedCount < currentVisible.length) {
      moreBtn.textContent = `Show more (${renderedCount.toLocaleString("en-US")} of ${currentVisible.length.toLocaleString("en-US")} shown)`;
      moreWrap.hidden = false;
    } else {
      moreWrap.hidden = true;
    }
  }

  moreBtn.addEventListener("click", renderMore);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) renderMore();
      },
      { rootMargin: "600px" },
    );
    io.observe(moreBtn);
  }

  function syncUrl(): void {
    const next = new URLSearchParams();
    if (search.value.trim() !== "") next.set("q", search.value.trim());
    if (mech.value !== "") next.set("mech", mech.value);
    if (msc.value !== "") next.set("msc", msc.value);
    if (arxiv.value !== "") next.set("arxiv", arxiv.value);
    if (level.value !== "") next.set("level", level.value);
    if (source.value !== "") next.set("src", source.value);
    if (off.size > 0) next.set("hide", [...off].sort().join(","));
    if (manualSort !== "") next.set("sort", manualSort);
    if (guideMode !== "tree") next.set("guide", guideMode);
    if (activeDeriv !== "") next.set("deriv", activeDeriv);
    if (activeMove !== "" && activeDeriv !== "") next.set("move", activeMove);
    if (includeJoint && activeDeriv !== "") next.set("joint", "1");
    if (incompOnly && guideMode === "all") next.set("incomp", "1");
    const query = next.toString();
    history.replaceState(null, "", `${location.pathname}${query === "" ? "" : `?${query}`}${location.hash}`);
  }

  function apply(): void {
    const words = clean(search.value).split(" ").filter((w) => w !== "");
    const bit = SOURCES.find((s) => s.key === source.value)?.bit ?? 0;
    const mechIdx = mech.value === "" ? -1 : mechanisms.findIndex(([id]) => id === mech.value);
    const filtered = isFiltered();
    activeSort = manualSort !== "" ? manualSort : filtered ? "learn" : "rank";
    activeAnchorIdx = -1;
    paintSort();
    renderGuide();
    renderHubCard();

    const openSubjects = new Set<number>();
    const matched: Row[] = [];
    for (const row of rows) {
      const e = row.entry;
      const show = !off.has(e[3]) && (mechIdx < 0 || e[8] === mechIdx) && (level.value === "" || String(e[4]) === level.value) && (bit === 0 || (e[7] & bit) !== 0)
        && (msc.value === "" || mscCodes(e).includes(msc.value)) && (arxiv.value === "" || e[6].split(" ").includes(arxiv.value))
        && matchesDeriv(row.idx)
        && words.every((w) => row.words.includes(w));
      if (show) {
        matched.push(row);
        openSubjects.add(e[0]);
      }
    }

    if (activeSort === "rank") {
      matched.sort((a, b) => a.rank - b.rank);
    } else {
      matched.sort((a, b) => a.learn - b.learn);
    }
    currentVisible = matched;
    renderedCount = 0;
    lastRenderedLevel = -1;
    showLevelHeads = activeSort === "learn" && new Set(matched.map((r) => r.entry[4])).size > 1;
    pickBox.hidden = true;
    pickBox.replaceChildren();
    list.replaceChildren();
    renderMore();

    const n = matched.length;
    shown.textContent = n === rows.length ? `All ${count(n, "entry", "entries")}.` : `${count(n, "entry", "entries")} of ${rows.length.toLocaleString("en-US")} match, in ${count(openSubjects.size, "subject", "subjects")}.`;
    if (activeSort === "rank") {
      order.textContent = filtered
        ? "Sorted by Rank (maximal understanding and theorem-proving leverage). Switch to Order to learn for prerequisite sequence."
        : "Ranked globally by maximal understanding and theorem-proving leverage (#1 first). Filtering automatically switches to order to learn.";
    } else {
      order.textContent = filtered
        ? "Sorted in order to learn (prerequisites to advanced) because a filter is active. Switch to Rank to sort by leverage."
        : "Sorted in order to learn (prerequisites to advanced). Switch to Rank to sort by leverage.";
    }
    const activeMech = mechIdx >= 0 ? mechanisms[mechIdx] : undefined;
    if (activeMech) {
      mechNote.replaceChildren(make("strong", "", `${activeMech[1]}: `), document.createTextNode(activeMech[2]));
      mechNote.hidden = false;
    } else {
      mechNote.hidden = true;
    }
    copy.disabled = n === 0;
    random.disabled = n === 0;
    syncUrl();
  }

  let typing: ReturnType<typeof setTimeout> | undefined;
  search.addEventListener("input", () => {
    clearTimeout(typing);
    typing = setTimeout(() => {
      manualSort = "";
      apply();
    }, 120);
  });
  for (const select of [mech, msc, arxiv, level, source]) {
    select.addEventListener("change", () => {
      manualSort = "";
      apply();
    });
  }
  kinds.forEach((button, i) =>
    button.addEventListener("click", () => {
      if (off.has(i)) off.delete(i);
      else off.add(i);
      manualSort = "";
      paintKinds();
      apply();
    }),
  );
  sortRankBtn.addEventListener("click", () => {
    manualSort = isFiltered() ? "rank" : "";
    apply();
  });
  sortLearnBtn.addEventListener("click", () => {
    manualSort = isFiltered() ? "" : "learn";
    apply();
  });

  // An entry's full text: the h2 at its place on the subject page and everything up to the next h2.
  const pages = new Map<number, Promise<Document>>();
  function subjectPage(subject: number): Promise<Document> {
    let page = pages.get(subject);
    if (page === undefined) {
      page = fetch(`${post}${data.subjects[subject]?.[0] ?? ""}/`).then(async (answer) => {
        if (!answer.ok) throw new Error(String(answer.status));
        return new DOMParser().parseFromString(await answer.text(), "text/html");
      });
      page.catch(() => pages.delete(subject));
      pages.set(subject, page);
    }
    return page;
  }

  async function loadInto(row: Row, details: HTMLDetailsElement): Promise<void> {
    const body = details.querySelector<HTMLElement>(".defs-body");
    if (!body || body.dataset.loaded === "true") return;
    body.dataset.loaded = "true";
    const href = `${post}${data.subjects[row.entry[0]]?.[0] ?? ""}/`;
    body.replaceChildren(make("p", "muted", "Loading…"));
    try {
      const page = await subjectPage(row.entry[0]);
      const head = page.querySelectorAll("article h2")[row.place];
      if (!head) throw new Error("no entry");
      const parts: Node[] = [];
      for (let node = head.nextElementSibling; node && !/^(H2|NAV)$/.test(node.tagName); node = node.nextElementSibling) parts.push(document.importNode(node, true));
      const link = make("a", "", "Open on its subject page");
      link.href = `${href}#${head.id}`;
      const foot = make("p", "muted");
      foot.append(link);
      body.replaceChildren(...parts, foot);
      row.loaded = true;
    } catch {
      body.dataset.loaded = "false";
      const link = make("a", "", "its subject page");
      link.href = href;
      const p = make("p", "muted", "This entry did not load. Read it on ");
      p.append(link, document.createTextNode("."));
      body.replaceChildren(p);
    }
  }

  function handleToggle(event: Event): void {
    const details = event.target;
    if (!(details instanceof HTMLDetailsElement) || !details.open) return;
    const row = detailsToRow.get(details);
    if (row) void loadInto(row, details);
  }
  list.addEventListener("toggle", handleToggle, true);
  pickBox.addEventListener("toggle", handleToggle, true);

  random.addEventListener("click", () => {
    const pool = visible();
    const idx = Math.floor(Math.random() * pool.length);
    const row = pool[idx];
    if (!row) return;
    if (idx < renderedCount && row.details) {
      pickBox.hidden = true;
      pickBox.replaceChildren();
      row.details.open = true;
      void loadInto(row, row.details);
      row.details.scrollIntoView({ block: "start" });
      return;
    }
    const details = buildDetails(row);
    details.open = true;
    pickBox.replaceChildren(make("p", "defs-pick-label", "Random pick from matching entries:"), details);
    pickBox.hidden = false;
    void loadInto(row, details);
    pickBox.scrollIntoView({ block: "start" });
  });

  // Notes: the Markdown of each matching entry, in the current display order.
  const markdown = new Map<number, Promise<string[]>>();
  function subjectNotes(subject: number): Promise<string[]> {
    let chunks = markdown.get(subject);
    if (chunks === undefined) {
      chunks = fetch(`${base}md/${data.subjects[subject]?.[0] ?? ""}.md`).then(async (answer) => {
        if (!answer.ok) throw new Error(String(answer.status));
        return unescape(await answer.text()).split(/\n(?=### )/).map((chunk) => chunk.trim());
      });
      chunks.catch(() => markdown.delete(subject));
      markdown.set(subject, chunks);
    }
    return chunks;
  }

  function describe(): string {
    const parts: string[] = [];
    if (search.value.trim() !== "") parts.push(`search "${search.value.trim()}"`);
    if (activeDeriv !== "") parts.push(`derivation ${activeDeriv}${includeJoint ? " (+joint)" : ""}`);
    for (const select of [mech, msc, arxiv, level, source]) if (select.value !== "") parts.push((select.selectedOptions[0]?.textContent ?? "").replace(/\s*\(\d+\)$/, "").trim());
    if (off.size > 0) parts.push(`kinds: ${KINDS.filter((_, i) => !off.has(i)).map((k) => k.title).join(", ")}`);
    return parts.length === 0 ? "all entries" : parts.join("; ");
  }

  copy.addEventListener("click", async () => {
    const pool = visible();
    const label = copy.textContent;
    copy.disabled = true;
    copy.textContent = "Preparing…";
    try {
      const subjects = [...new Set(pool.map((row) => row.entry[0]))];
      const chunks = new Map<number, string[]>();
      await Promise.all(subjects.map(async (s) => chunks.set(s, await subjectNotes(s))));
      const lines = [`# Definitions that make theorems easy`, "", `${count(pool.length, "entry", "entries")}: ${describe()} (${activeSort === "rank" ? "ranked by understanding and proof leverage" : "in order to learn"}).`, `From ${location.href}`, ""];
      for (const row of pool) {
        lines.push(chunks.get(row.entry[0])?.[row.place] ?? `### ${row.entry[1]}`, "");
      }
      const text = `${lines.join("\n").trim()}\n`;
      try {
        await navigator.clipboard.writeText(text);
        notes.hidden = true;
        copy.textContent = `Copied ${count(pool.length, "entry", "entries")}`;
      } catch {
        notes.value = text;
        notes.hidden = false;
        notes.select();
        copy.textContent = "Select all and copy below";
      }
    } catch {
      copy.textContent = "Could not load the notes";
    }
    setTimeout(() => {
      copy.textContent = label;
      copy.disabled = visible().length === 0;
    }, 2500);
  });

  void ensureDerivations();
  apply();
}

const sheet = new CSSStyleSheet();
sheet.replaceSync(RULES);
document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
for (const figure of document.querySelectorAll<HTMLElement>("figure[data-kind=definitions]")) void wire(figure);

export {};
