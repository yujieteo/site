// Turns the HTML of an arXiv paper (LaTeXML output) into plain data: headings, paragraphs, displayed equations and
// figure captions, in reading order. Nothing of the page's own markup is kept. Formulas become small trees of MathML
// tags from a fixed list, so the reader can draw them again without putting a stranger's HTML on this site.
//
// The walk uses only a few members of a DOM node, so the tests run it on hand-made nodes without a browser.

export interface Dom {
  readonly nodeType: number;
  readonly nodeValue: string | null;
  readonly childNodes: ArrayLike<Dom>;
  readonly localName?: string;
  getAttribute?(name: string): string | null;
}

export interface MathTree {
  tag: string;
  attrs: Record<string, string>;
  kids: (MathTree | string)[];
}

// A formula in a line of text. "units" counts what the eye has to take in: see mathUnits. "end" is the comma or the
// full stop that the author put at the end of the formula, inside it.
export interface MathRun {
  math: MathTree;
  units: number;
  end: string;
}

export type Run = string | MathRun;

export interface Cell {
  align: "left" | "right" | "center";
  runs: Run[];
}

export interface Row {
  cells: Cell[];
  tag: string;
}

export type Role = "body" | "abstract" | "statement" | "proof" | "caption";

export interface Block {
  kind: "heading" | "label" | "text" | "equation";
  // The id of the nearest element of the paper, for a link to this place in it.
  anchor: string;
  // The outline entry this block is under, or -1 before the first one.
  section: number;
  // The theorem or proof this block is in: "Theorem 1 (Kegel)", "Proof", or "".
  env: string;
  role: Role;
  runs: Run[];
  rows: Row[];
}

export interface Section {
  title: string;
  // 0 is a part, 1 a section, 2 a subsection, and so on.
  level: number;
  block: number;
}

export interface Paper {
  title: string;
  authors: string[];
  blocks: Block[];
  outline: Section[];
}

const TEXT = 3;
const ELEMENT = 1;

// Presentation MathML only. The content MathML and the TeX source that LaTeXML adds as annotations are left out.
const MATH_TAGS = new Set(["math", "mrow", "mi", "mn", "mo", "mtext", "mspace", "ms", "mfrac", "msqrt", "mroot", "mstyle", "merror", "mpadded", "mphantom",
  "menclose", "msub", "msup", "msubsup", "munder", "mover", "munderover", "mmultiscripts", "mprescripts", "none", "mtable", "mtr", "mtd"]);
// No attribute here takes an address or a style, so none can load or run anything.
const MATH_ATTRS = new Set(["display", "mathvariant", "stretchy", "fence", "separator", "lspace", "rspace", "accent", "accentunder", "displaystyle", "scriptlevel",
  "largeop", "movablelimits", "symmetric", "maxsize", "minsize", "linethickness", "width", "height", "depth", "voffset", "columnalign", "rowalign", "columnspan", "rowspan",
  "columnspacing", "rowspacing", "notation", "mathsize", "form"]);
const SCRIPTS = new Set(["msub", "msup", "msubsup", "munder", "mover", "munderover", "mfrac", "msqrt", "mroot", "mmultiscripts", "mtr"]);
// Function application, invisible times, invisible separator, invisible plus, and the zero-width space.
const INVISIBLE = /[\u2061-\u2064\u200b]/g;
const FENCE = /^[()[\]{}⟨⟩|‖,.;]$/;

// Elements whose content is never part of the paper's text.
const SKIP_TAGS = new Set(["script", "style", "nav", "button", "noscript", "template", "dialog", "form", "input", "textarea", "select", "iframe", "object", "embed", "head",
  "header", "footer", "link", "meta", "title", "annotation", "annotation-xml"]);
// Footnotes break a sentence in the middle, so they are left out, with the reference list, the author block and LaTeXML's error marks.
const SKIP_CLASSES = ["ltx_bibliography", "ltx_TOC", "ltx_note", "ltx_dates", "ltx_page_footer", "ltx_page_header", "ltx_page_logo", "ltx_pagination", "ltx_ERROR", "ltx_rdf",
  "ltx_classification", "ltx_keywords", "ltx_acknowledgements", "ltx_index", "ltx_glossary", "ltx_authors", "ltx_role_affiliation", "sr-only"];
const BLOCK_TAGS = new Set(["p", "div", "section", "article", "main", "body", "html", "aside", "li", "ul", "ol", "dl", "dt", "dd", "blockquote", "pre", "table", "thead",
  "tbody", "tfoot", "tr", "td", "th", "figure", "figcaption", "hr", "h1", "h2", "h3", "h4", "h5", "h6"]);
const LEVELS: Record<string, number> = { part: 0, chapter: 0, section: 1, appendix: 1, subsection: 2, subsubsection: 3 };
// A theorem-like heading whose text is a claim to remember. Remarks and examples keep the pace of the body.
const STATEMENT = /(?:^|[^\p{L}])(?:main|theorem|lemma|proposition|corollary|definition|conjecture|claim|fact|criterion|axiom|hypothesis|assumption|notation|convention|th[ée]or[èe]me|satz)(?:$|[^\p{L}])/iu;
// Lines between the abstract and the first section that are not prose.
const FRONT_MATTER = /^\s*(?:key\s?words(?: and phrases)?|msc(?:\s?20\d\d)?(?: classification)?|(?:20\d\d )?(?:ams |mathematics )+subject classifications?|pacs|date)\b[\s.:]/i;

function tagOf(node: Dom): string {
  return node.nodeType === ELEMENT ? (node.localName ?? "").toLowerCase() : "";
}

function classesOf(node: Dom): string[] {
  const value = node.getAttribute?.("class") ?? "";
  return value === "" ? [] : value.split(/\s+/);
}

function kidsOf(node: Dom): Dom[] {
  return Array.from(node.childNodes);
}

function textOf(node: Dom): string {
  if (node.nodeType === TEXT) return node.nodeValue ?? "";
  if (node.nodeType !== ELEMENT || SKIP_TAGS.has(tagOf(node))) return "";
  let text = "";
  for (const kid of kidsOf(node)) text += textOf(kid);
  return text;
}

// A no-break space in the paper, as in "Theorem~1", is a plain space here: every unit is on a line of its own anyway,
// and a unit of two words is too wide for a phone. Only a citation keeps its words together.
function spaced(text: string): string {
  return text.replaceAll("\u00a0", " ");
}

function squash(text: string): string {
  return text.replace(/[ \t\n\r\f]+/g, " ");
}

function firstMathChild(node: Dom): MathTree | string | null {
  for (const kid of kidsOf(node)) {
    const tree = mathTree(kid);
    if (tree !== null) return tree;
  }
  return null;
}

function mathAttrs(node: Dom): Record<string, string> {
  const attrs: Record<string, string> = {};
  for (const name of MATH_ATTRS) {
    const value = node.getAttribute?.(name);
    if (value !== null && value !== undefined) attrs[name] = value;
  }
  return attrs;
}

// The MathML of a formula as a tree of allowed tags. An element that is not on the list becomes its text.
export function mathTree(node: Dom): MathTree | string | null {
  if (node.nodeType === TEXT) {
    const text = squash(node.nodeValue ?? "");
    return text.trim() === "" ? null : text;
  }
  if (node.nodeType !== ELEMENT) return null;
  const tag = tagOf(node);
  if (tag === "annotation" || tag === "annotation-xml") return null;
  if (tag === "semantics") return firstMathChild(node);
  if (!MATH_TAGS.has(tag)) {
    const text = squash(textOf(node)).trim();
    return text === "" ? null : { tag: "mtext", attrs: {}, kids: [text] };
  }
  const kids: (MathTree | string)[] = [];
  for (const kid of kidsOf(node)) {
    const tree = mathTree(kid);
    if (tree !== null) kids.push(tree);
  }
  return { tag, attrs: mathAttrs(node), kids };
}

// How much there is to read in a formula. A symbol, a number or a word counts 1, and a bracket or a comma a quarter.
// A sub- or superscript, a fraction, a root and a row of a matrix add a half each, because the eye has to leave the
// line for them.
export function mathUnits(tree: MathTree | string): number {
  if (typeof tree === "string") return 0;
  if (tree.tag === "mphantom") return 0;
  if (tree.tag === "mi" || tree.tag === "mn" || tree.tag === "mo" || tree.tag === "ms") {
    const text = leafText(tree).replace(INVISIBLE, "").trim();
    return text === "" ? 0 : tree.tag === "mo" && FENCE.test(text) ? 0.25 : 1;
  }
  if (tree.tag === "mtext") return leafText(tree).split(/\s+/).filter((word) => word !== "").length;
  let units = SCRIPTS.has(tree.tag) ? 0.5 : 0;
  for (const kid of tree.kids) units += mathUnits(kid);
  return units;
}

function leafText(tree: MathTree | string): string {
  if (typeof tree === "string") return tree;
  let text = "";
  for (const kid of tree.kids) text += leafText(kid);
  return text;
}

// The punctuation mark that closes a formula, when its last visible symbol is one.
function mathEnd(tree: MathTree | string): string {
  if (typeof tree === "string") return "";
  if (tree.tag === "mo") {
    const text = leafText(tree).trim();
    return /^[.,;:]$/.test(text) ? text : "";
  }
  if (tree.tag !== "math" && tree.tag !== "mrow" && tree.tag !== "mstyle" && tree.tag !== "mtd" && tree.tag !== "mtr" && tree.tag !== "mtable") return "";
  for (let i = tree.kids.length - 1; i >= 0; i--) {
    const kid = tree.kids[i];
    if (kid === undefined || typeof kid === "string") continue;
    if (mathUnits(kid) === 0) continue;
    return mathEnd(kid);
  }
  return "";
}

function mathRun(node: Dom): MathRun | null {
  const tree = mathTree(node);
  if (tree === null || typeof tree === "string") return null;
  // Every formula is drawn in text style here. The reader sets the display style on the stage.
  delete tree.attrs.display;
  return { math: tree, units: mathUnits(tree), end: mathEnd(tree) };
}

function push(runs: Run[], run: Run): void {
  const last = runs[runs.length - 1];
  if (typeof run === "string" && typeof last === "string") runs[runs.length - 1] = squash(last + run);
  else runs.push(typeof run === "string" ? squash(run) : run);
}

function trimRuns(runs: Run[]): Run[] {
  const out = [...runs];
  const first = out[0];
  if (typeof first === "string") out[0] = first.replace(/^ +/, "");
  const last = out[out.length - 1];
  if (typeof last === "string") out[out.length - 1] = last.replace(/ +$/, "");
  return out.filter((run) => run !== "");
}

function plain(runs: Run[]): string {
  let text = "";
  for (const run of runs) text += typeof run === "string" ? run : leafText(run.math).replace(INVISIBLE, "");
  return squash(text).trim();
}

// The text and formulas inside an element, as one line. Used for headings, captions and the cells of an equation.
function inline(node: Dom, runs: Run[]): void {
  if (node.nodeType === TEXT) {
    push(runs, spaced(node.nodeValue ?? ""));
    return;
  }
  if (node.nodeType !== ELEMENT) return;
  const tag = tagOf(node);
  if (SKIP_TAGS.has(tag)) return;
  if (classesOf(node).some((name) => SKIP_CLASSES.includes(name))) return;
  if (tag === "svg" || tag === "img") {
    // A drawing inside an equation, such as a commutative diagram.
    push(runs, " [picture: see the paper] ");
    return;
  }
  if (tag === "math") {
    const run = mathRun(node);
    if (run !== null) runs.push(run);
    return;
  }
  if (tag === "cite") {
    // A citation stays one unit: "[KS, Sec. 2]" is not three words.
    push(runs, squash(textOf(node)).trim().replaceAll(" ", "\u00a0"));
    return;
  }
  if (tag === "br") push(runs, " ");
  const block = BLOCK_TAGS.has(tag);
  if (block) push(runs, " ");
  for (const kid of kidsOf(node)) inline(kid, runs);
  if (block) push(runs, " ");
}

function isEquationTable(tag: string, classes: string[]): boolean {
  return tag === "table" && (classes.includes("ltx_equation") || classes.includes("ltx_equationgroup") || classes.includes("ltx_eqn_table"));
}

function isSkippedClass(classes: readonly string[]): boolean {
  return classes.some((name) => SKIP_CLASSES.includes(name));
}

function isOpaqueMedia(tag: string, classes: readonly string[]): boolean {
  return tag === "svg" || tag === "img" || tag === "picture" || tag === "canvas" || tag === "video" || tag === "table" || classes.includes("ltx_tabular");
}

function isRunInHeading(classes: readonly string[]): boolean {
  return classes.includes("ltx_title_theorem") || classes.includes("ltx_title_proof") || classes.includes("ltx_title_paragraph") || classes.includes("ltx_title_subparagraph");
}

function headingLevel(classes: readonly string[], tag: string): number {
  let level = classes.includes("ltx_title_abstract") ? 1 : -1;
  for (const name of classes) {
    const found = LEVELS[name.replace("ltx_title_", "")];
    if (name.startsWith("ltx_title_") && found !== undefined) level = found;
  }
  if (level >= 0) return level;
  return /^h[1-6]$/.test(tag) ? Math.max(1, Number(tag[1]) - 1) : 4;
}

function blockEnvRole(classes: readonly string[]): Role | null {
  if (classes.includes("ltx_theorem")) return "statement";
  if (classes.includes("ltx_proof")) return "proof";
  if (classes.includes("ltx_abstract")) return "abstract";
  return null;
}

function equationRow(tr: Dom): Row | null {
  const row: Row = { cells: [], tag: "" };
  for (const cell of kidsOf(tr)) {
    const cellTag = tagOf(cell);
    if (cellTag !== "td" && cellTag !== "th") continue;
    const classes = classesOf(cell);
    if (classes.includes("ltx_eqn_center_padleft") || classes.includes("ltx_eqn_center_padright")) continue;
    const runs: Run[] = [];
    inline(cell, runs);
    const trimmed = trimRuns(runs);
    if (classes.includes("ltx_eqn_eqno")) {
      row.tag = plain(trimmed);
      continue;
    }
    if (trimmed.length === 0) continue;
    const align = classes.includes("ltx_align_right") ? "right" : classes.includes("ltx_align_left") ? "left" : "center";
    row.cells.push({ align, runs: trimmed });
  }
  return row.cells.length > 0 ? row : null;
}

function equationRows(table: Dom): Row[] {
  const rows: Row[] = [];
  const visit = (node: Dom): void => {
    for (const kid of kidsOf(node)) {
      if (tagOf(kid) === "tr") {
        const row = equationRow(kid);
        if (row !== null) rows.push(row);
      } else if (kid.nodeType === ELEMENT) {
        visit(kid);
      }
    }
  };
  visit(table);
  return rows;
}

interface Env {
  label: string;
  role: Role;
}

export function extract(root: Dom): Paper {
  const paper: Paper = { title: "", authors: [], blocks: [], outline: [] };
  const envs: Env[] = [{ label: "", role: "body" }];
  let anchor = "";
  let runs: Run[] = [];
  let runsAnchor = "";
  // The number of a list item, "(1)" or "2.", waits here for the paragraph it belongs to.
  let itemTag = "";

  const env = (): Env => envs[envs.length - 1] ?? { label: "", role: "body" };
  const add = (kind: Block["kind"], content: Run[], rows: Row[], at: string): void => {
    paper.blocks.push({ kind, anchor: at, section: paper.outline.length - 1, env: env().label, role: env().role, runs: content, rows });
  };
  const flush = (): void => {
    const content = trimRuns(runs);
    runs = [];
    if (content.length === 0) return;
    if (itemTag !== "") {
      content.unshift(`${itemTag} `);
      if (typeof content[1] === "string") content.splice(0, 2, `${itemTag} ${content[1]}`);
      itemTag = "";
    }
    if (paper.outline.length <= 1 && env().role === "body" && FRONT_MATTER.test(plain(content))) return;
    add("text", content, [], runsAnchor);
  };
  const within = (next: Env, node: Dom): void => {
    flush();
    envs.push(next);
    for (const kid of kidsOf(node)) visit(kid);
    flush();
    envs.pop();
  };

  function heading(node: Dom, classes: string[], tag: string): void {
    const content: Run[] = [];
    inline(node, content);
    const line = trimRuns(content);
    const text = plain(line);
    if (classes.includes("ltx_title_document")) {
      if (paper.title === "") paper.title = text;
      return;
    }
    if (text === "") return;
    flush();
    if (isRunInHeading(classes)) {
      // A run-in heading: "Theorem 1 (Kegel)." or "Proof." It names what follows until the theorem or the proof ends.
      const label = text.replace(/[.:]\s*$/, "");
      const current = env();
      if (envs.length > 1 && current.label === "") {
        current.label = label;
        if (current.role === "statement" && !STATEMENT.test(label)) current.role = "body";
      }
      add("label", [label], [], anchor);
      return;
    }
    paper.outline.push({ title: text, level: headingLevel(classes, tag), block: paper.blocks.length });
    add("heading", line, [], anchor);
  }

  function visitMath(node: Dom, id: string): void {
    const run = mathRun(node);
    if (run === null) return;
    if (node.getAttribute?.("display") === "block") {
      flush();
      add("equation", [], [{ cells: [{ align: "center", runs: [run] }], tag: "" }], id || anchor);
      return;
    }
    if (runs.length === 0) runsAnchor = anchor;
    runs.push(run);
  }

  function visitBlock(node: Dom, classes: string[], id: string): void {
    const outer = anchor;
    if (id !== "") anchor = id;
    const role = blockEnvRole(classes);
    if (role !== null) within({ label: "", role }, node);
    else {
      flush();
      for (const kid of kidsOf(node)) visit(kid);
      flush();
    }
    anchor = outer;
  }

  function visit(node: Dom): void {
    if (node.nodeType === TEXT) {
      if (runs.length === 0) runsAnchor = anchor;
      push(runs, spaced(node.nodeValue ?? ""));
      return;
    }
    if (node.nodeType !== ELEMENT) return;
    const tag = tagOf(node);
    if (SKIP_TAGS.has(tag)) return;
    const classes = classesOf(node);
    if (classes.includes("ltx_authors")) {
      collectAuthors(node, paper.authors);
      return;
    }
    if (isSkippedClass(classes)) return;
    if (classes.includes("ltx_tag_item")) {
      // A bullet says nothing. A number or a letter does: "(2)" is what the text refers to later.
      const text = squash(textOf(node)).trim();
      itemTag = /[\p{L}\p{N}]/u.test(text) ? text : "";
      return;
    }
    const id = node.getAttribute?.("id") ?? "";
    if (tag === "math") {
      visitMath(node, id);
      return;
    }
    if (isEquationTable(tag, classes)) {
      flush();
      const rows = equationRows(node);
      if (rows.length > 0) add("equation", [], rows, id || anchor);
      return;
    }
    if (tag === "figure" || classes.includes("ltx_float")) {
      flush();
      figure(node, id || anchor);
      return;
    }
    if (isOpaqueMedia(tag, classes)) {
      // A drawing or a table of data cannot be read a word at a time. The reader names it and links to the paper.
      flush();
      add("label", [tag === "table" || classes.includes("ltx_tabular") ? "Table: see the paper" : "Picture: see the paper"], [], id || anchor);
      return;
    }
    if (/^h[1-6]$/.test(tag) || classes.includes("ltx_title")) {
      heading(node, classes, tag);
      return;
    }
    if (tag === "cite") {
      if (runs.length === 0) runsAnchor = anchor;
      push(runs, squash(textOf(node)).trim().replaceAll(" ", "\u00a0"));
      return;
    }
    if (tag === "br") {
      push(runs, " ");
      return;
    }
    if (!BLOCK_TAGS.has(tag)) {
      for (const kid of kidsOf(node)) visit(kid);
      return;
    }
    visitBlock(node, classes, id);
  }

  // A figure gives its number and its caption. The picture itself stays in the paper.
  function figure(node: Dom, at: string): void {
    const caption = find(node, (kid) => tagOf(kid) === "figcaption" || classesOf(kid).includes("ltx_caption"));
    if (caption === null) {
      add("label", ["Figure: see the paper"], [], at);
      return;
    }
    const tagNode = find(caption, (kid) => classesOf(kid).includes("ltx_tag"));
    const label = tagNode === null ? "Figure" : squash(textOf(tagNode)).trim().replace(/[.:]\s*$/, "");
    add("label", [label], [], at);
    const content: Run[] = [];
    for (const kid of kidsOf(caption)) if (kid !== tagNode) inline(kid, content);
    const line = trimRuns(content);
    if (line.length === 0) return;
    envs.push({ label, role: "caption" });
    add("text", line, [], at);
    envs.pop();
  }

  visit(root);
  flush();
  return paper;
}

function find(node: Dom, test: (node: Dom) => boolean): Dom | null {
  for (const kid of kidsOf(node)) {
    if (kid.nodeType !== ELEMENT) continue;
    if (test(kid)) return kid;
    const deeper = find(kid, test);
    if (deeper !== null) return deeper;
  }
  return null;
}

function collectAuthors(node: Dom, authors: string[]): void {
  for (const kid of kidsOf(node)) {
    if (kid.nodeType !== ELEMENT) continue;
    if (classesOf(kid).includes("ltx_personname")) {
      const name = squash(personName(kid).text).trim().replace(/[,;]$/, "");
      if (name !== "" && !authors.includes(name)) authors.push(name);
    } else collectAuthors(kid, authors);
  }
}

// The name is the text before the first line break. Some papers put the address and the email after it.
function personName(node: Dom): { text: string; done: boolean } {
  let text = "";
  for (const kid of kidsOf(node)) {
    if (kid.nodeType === TEXT) text += kid.nodeValue ?? "";
    if (kid.nodeType !== ELEMENT) continue;
    const tag = tagOf(kid);
    if (tag === "br") return { text, done: true };
    if (SKIP_TAGS.has(tag) || tag === "math" || tag === "sup" || classesOf(kid).some((name) => SKIP_CLASSES.includes(name))) continue;
    const inner = personName(kid);
    text += inner.text;
    if (inner.done) return { text, done: true };
  }
  return { text, done: false };
}
