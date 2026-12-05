// The speed reader for arXiv papers, at /speed-read/. It gets the HTML version of a paper from arxiv.org, or reads a
// saved copy, and shows it one unit at a time at one place on the screen: a word, a formula in a line of text, or a
// displayed equation. src/kit/reader/extract.ts turns the page into data and src/kit/reader/tokens.ts sets the time
// of each unit. This file draws the units and runs the clock.
//
// The paper's own HTML never reaches this page. Formulas are built again from a fixed list of MathML tags.
import { arxivId, htmlUrl } from "../reader/arxiv.ts";
import { extract, type Block, type MathTree, type Paper, type Run } from "../reader/extract.ts";
import { durationMs, locate, nextSentence, pivot, previousSentence, sentenceStart, tokenize, totals, unitMs, type Options, type Token } from "../reader/tokens.ts";

const MATHML = "http://www.w3.org/1998/Math/MathML";
const WPM = { low: 100, high: 1000, step: 25, start: 300 };
// After a start, the first units run slower: the eye needs a moment to settle on the mark.
const RAMP = [1.8, 1.5, 1.3, 1.15];
// A word longer than this is drawn smaller, so it stays inside the stage on a phone.
const WIDE_WORD = 13;
const PLURAL = new Intl.PluralRules("en");

// The site's stylesheet has a size budget, and the server's policy blocks <style> blocks, so the reader brings its own
// rules as a constructed stylesheet. --rd-size is the size of a word; --rd-mark is where the eye rests, from the left.
const RULES = `
.rd { --rd-size: clamp(1.75rem, 7vw, 2.5rem); --rd-mark: 38%; }
.rd [hidden] { display: none !important; }
.rd .button { min-height: var(--tap); padding: 8px 14px; font-size: var(--small); }
.rd-load { display: grid; gap: 8px; margin: 0 0 8px; }
.rd-load > label { font-size: var(--small); color: var(--muted); }
.rd-row { display: flex; gap: 8px; }
.rd-row input { flex: 1 1 auto; min-width: 0; min-height: var(--tap); padding: 8px 12px; font: 16px/1.5 var(--sans); color: var(--ink); background: var(--card); border: 1px solid var(--gray7); border-radius: var(--radius); }
.rd-row input:focus-visible, .rd-stage:focus-visible, .rd-outline button:focus-visible { outline: 2px solid transparent; box-shadow: var(--focus-ring); }
.rd-file { font-size: var(--small); color: var(--muted); }
.rd-file button { margin: 0; padding: 0; font: inherit; color: var(--ink); background: none; border: 0; cursor: pointer; text-decoration: underline 0.08em var(--underline); text-underline-position: from-font; }
.rd-status { min-height: 1.5em; font-size: var(--small); line-height: var(--leading); color: var(--muted); }
.rd-status[data-bad] { color: var(--ink); }
.rd-load[data-over] .rd-row input { border-color: var(--ink); }
.rd-title { margin: 32px 0 4px; font-weight: 600; overflow-wrap: anywhere; }
.rd-by, .rd-stats { font-size: var(--small); line-height: var(--leading); color: var(--muted); }
.rd-stage { display: grid; grid-template-rows: auto minmax(0, 1fr) auto; min-height: 13rem; margin: 20px 0 8px; padding: 12px 16px; overflow: hidden; cursor: pointer;
  background: var(--card); border-radius: 12px; box-shadow: inset 0 0 0 1px var(--card-edge); touch-action: manipulation; user-select: none; -webkit-user-select: none; }
.rd-env, .rd-hint { min-height: 1.5em; overflow: hidden; font-size: 0.75rem; line-height: 1.5; color: var(--muted); text-align: center; white-space: nowrap; text-overflow: ellipsis; }
.rd-focus { position: relative; display: flex; align-items: center; justify-content: center; min-width: 0; padding: 16px 0; }
.rd-focus::before, .rd-focus::after { content: ""; position: absolute; left: calc(var(--rd-mark) + 0.28 * var(--rd-size)); width: 2px; height: 8px; margin-left: -1px; background: var(--gray7); }
.rd-focus::before { top: 2px; }
.rd-focus::after { bottom: 2px; }
.rd-focus:not([data-kind=word], [data-kind=math])::before, .rd-focus:not([data-kind=word], [data-kind=math])::after { display: none; }
.rd-word { display: grid; grid-template-columns: var(--rd-mark) auto minmax(0, 1fr); width: 100%; font-size: var(--rd-size); font-weight: 500; line-height: 1.3; white-space: pre; }
.rd-word > :first-child { text-align: right; }
.rd-word > b { font-weight: inherit; color: var(--series-2); }
.rd-math { position: relative; font-size: calc(0.8 * var(--rd-size)); font-weight: 500; line-height: 1.4; white-space: nowrap; }
.rd-math[data-on-mark] { left: calc(var(--rd-mark) + 0.28 * var(--rd-size) - 50%); }
.rd-eq { max-width: 100%; overflow-x: auto; font-size: 1.25rem; line-height: 1.5; }
.rd .rd-eq table { display: table; width: auto; margin: 0 auto; border-collapse: collapse; font-size: inherit; }
.rd .rd-eq td { padding: 0.3em 0.15em; border: 0; white-space: nowrap; vertical-align: baseline; }
.rd-eq td[data-align=left] { text-align: left; }
.rd-eq td[data-align=right] { text-align: right; }
.rd-eq td[data-align=center] { text-align: center; }
.rd .rd-eq td.rd-tag { padding-left: 1em; font-size: 0.7em; color: var(--muted); text-align: right; }
.rd-line { max-width: 100%; text-align: center; text-wrap: balance; overflow-wrap: anywhere; }
.rd-line[data-kind=heading] { font-size: 1.375rem; font-weight: 600; line-height: 1.35; }
.rd-line[data-kind=label] { font-size: 1.25rem; font-weight: 550; line-height: 1.35; }
.rd-line[data-kind=recall] { max-width: 30em; line-height: var(--leading-prose); }
.rd-line[data-kind=recall] b { display: block; margin-bottom: 6px; font-weight: 550; }
.rd-progress { display: block; width: 100%; height: var(--tap); margin: 0; accent-color: var(--ink); touch-action: pan-y; }
.rd-place { margin-bottom: 12px; font-size: var(--small); color: var(--muted); text-align: center; font-variant-numeric: tabular-nums; }
.rd-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; }
.rd-play { min-width: 6.5rem; }
.rd-speed { display: inline-flex; align-items: center; gap: 8px; font-size: var(--small); font-variant-numeric: tabular-nums; }
.rd-speed output { min-width: 4.5em; text-align: center; }
.rd-break { flex-basis: 100%; height: 0; }
.rd-options { display: grid; gap: 4px; margin-top: 20px; font-size: var(--small); }
.rd-options label { display: flex; align-items: center; gap: 10px; min-height: var(--tap); cursor: pointer; }
.rd-options input { flex: none; width: 18px; height: 18px; margin: 0; accent-color: var(--ink); }
.rd-context { margin-top: 20px; padding: 16px 20px; background: var(--chip); border-radius: var(--radius); box-shadow: inset 0 0 0 1px var(--line); }
.rd-context p { line-height: var(--leading-prose); color: var(--muted); overflow-wrap: anywhere; }
.rd-context p + p { margin-top: 12px; font-size: var(--small); }
.rd-context span[data-i] { cursor: pointer; border-radius: 3px; }
.rd-context span[data-in] { color: var(--ink); }
.rd-context span[data-now] { background: var(--select); box-shadow: 0 0 0 2px var(--select); }
.rd-outline { margin-top: 20px; font-size: var(--small); }
.rd-outline summary { min-height: var(--tap); display: flex; align-items: center; cursor: pointer; color: var(--muted); }
.rd-outline ol { list-style: none; margin: 0; padding: 0; }
.rd-outline li[data-level="2"] { padding-left: 16px; }
.rd-outline button { display: block; width: 100%; min-height: var(--tap); margin: 0; padding: 8px 0; font: inherit; line-height: var(--leading); color: var(--ink); text-align: left; background: none; border: 0; border-top: 1px solid var(--line); cursor: pointer; overflow-wrap: anywhere; }
.rd-outline button[data-here] { font-weight: 550; }
@media (max-width: 560px) { .rd-stage { padding: 12px; } .rd-context { padding: 12px; } }
`;

interface Saved {
  wpm: number;
  waitAtEquations: boolean;
  recall: boolean;
  skipProofs: boolean;
}

function make<K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className !== "") node.className = className;
  if (text !== "") node.textContent = text;
  return node;
}

function button(label: string, className = "button"): HTMLButtonElement {
  const node = make("button", className, label);
  node.type = "button";
  return node;
}

function count(n: number, one: string, many: string): string {
  return `${n.toLocaleString("en-US")} ${PLURAL.select(n) === "one" ? one : many}`;
}

function minutes(value: number): string {
  if (value < 1) return "under 1 min";
  if (value < 90) return `${Math.round(value)} min`;
  return `${Math.floor(value / 60)} h ${Math.round(value % 60)} min`;
}

// Storage can be off, full or blocked. The reader works without it.
function stored<T>(key: string): T | null {
  try {
    const text = localStorage.getItem(key);
    return text === null ? null : (JSON.parse(text) as T);
  } catch {
    return null;
  }
}

function store(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Nothing to do: the place or the options are not kept this time.
  }
}

function mathNode(tree: MathTree | string): Node {
  if (typeof tree === "string") return document.createTextNode(tree);
  const node = document.createElementNS(MATHML, tree.tag);
  for (const [name, value] of Object.entries(tree.attrs)) node.setAttribute(name, value);
  for (const kid of tree.kids) node.append(mathNode(kid));
  return node;
}

function runNodes(runs: Run[], display = false): Node[] {
  return runs.map((run) => {
    if (typeof run === "string") return document.createTextNode(run);
    const node = mathNode(run.math);
    if (display && node instanceof Element) node.setAttribute("displaystyle", "true");
    return node;
  });
}

function computeAheadWeights(tokens: readonly Token[]): Float64Array<ArrayBuffer> {
  const ahead = new Float64Array(tokens.length + 1);
  for (let i = tokens.length - 1; i >= 0; i--) {
    const token = tokens[i];
    ahead[i] = (ahead[i + 1] ?? 0) + (token === undefined || token.stop ? 0 : token.weight);
  }
  return ahead;
}

function buildEquationNode(block: Block | undefined): HTMLElement {
  const node = make("div", "rd-eq");
  const table = make("table");
  for (const line of block?.rows ?? []) {
    const tr = make("tr");
    for (const cell of line.cells) {
      const td = make("td");
      td.dataset.align = cell.align;
      td.append(...runNodes(cell.runs, true));
      tr.append(td);
    }
    if (line.tag !== "") tr.append(make("td", "rd-tag", line.tag));
    table.append(tr);
  }
  node.append(table);
  return node;
}

function buildLineNode(token: Token): HTMLElement {
  const node = make("div", "rd-line");
  node.dataset.kind = token.kind;
  if (token.kind === "recall") {
    node.append(
      make("b", "", `End of “${String(token.parts[0] ?? "")}”`),
      document.createTextNode("Look away and say its main point in your own words. Then go on."),
    );
  } else {
    node.append(...runNodes(token.parts));
  }
  return node;
}

function buildContextParagraph(
  tokens: readonly Token[],
  blockIndex: number,
  activeIndex: number,
  activeSentence: number,
): HTMLElement {
  const text = make("p");
  for (let i = locate(tokens as Token[], blockIndex, 0); i < tokens.length && tokens[i]?.block === blockIndex; i++) {
    const item = tokens[i];
    if (item === undefined || (item.kind !== "word" && item.kind !== "math")) continue;
    const span = make("span");
    span.dataset.i = String(i);
    span.append(...runNodes(item.parts));
    span.toggleAttribute("data-in", item.sentence === activeSentence);
    span.toggleAttribute("data-now", i === activeIndex);
    text.append(span, document.createTextNode(" "));
  }
  return text;
}

function buildContextFooter(paperId: string, anchor: string): HTMLElement {
  const foot = make("p");
  foot.append(document.createTextNode("Click a word to go on from it."));
  if (paperId !== "") {
    const link = make("a", "", "Open this place in the paper ↗");
    link.href = `${htmlUrl(paperId)}#${encodeURIComponent(anchor)}`;
    link.rel = "noopener noreferrer";
    link.target = "_blank";
    foot.append(document.createTextNode(" "), link);
  }
  return foot;
}

function parseArticleRoot(html: string): HTMLElement {
  // Only the article is parsed. The rest of an arXiv page is its menus, and this site's policy would refuse each of
  // their inline scripts and report it in the console.
  const from = html.search(/<article[\s>]/i);
  const to = html.lastIndexOf("</article>");
  const slice = from >= 0 && to > from ? html.slice(from, to + "</article>".length) : html;
  const page = new DOMParser().parseFromString(slice, "text/html");
  return (
    page.querySelector<HTMLElement>("article.ltx_document") ??
    page.querySelector<HTMLElement>(".ltx_page_content, .ltx_page_main") ??
    page.querySelector<HTMLElement>("article, main") ??
    page.body
  );
}

function buildLoadForm() {
  const form = make("form", "rd-load");
  const label = make("label", "", "arXiv link or number");
  label.htmlFor = "rd-input";
  const input = make("input");
  input.id = "rd-input";
  input.type = "text";
  input.inputMode = "url";
  input.placeholder = "arxiv.org/abs/2506.20028";
  input.autocomplete = "off";
  input.spellcheck = false;
  input.setAttribute("autocapitalize", "none");
  const read = make("button", "button", "Read");
  read.type = "submit";
  const row = make("div", "rd-row");
  row.append(input, read);
  const fileLine = make("p", "rd-file", "Or ");
  const pick = button("open a saved copy of the paper's HTML page", "");
  const file = make("input");
  file.type = "file";
  file.accept = ".html,.htm,text/html";
  file.hidden = true;
  fileLine.append(pick, document.createTextNode("."), file);
  const status = make("p", "rd-status");
  status.setAttribute("role", "status");
  form.append(label, row, fileLine, status);
  return { form, input, read, pick, file, status };
}

function buildPaperView() {
  const view = make("section", "rd-paper");
  view.hidden = true;
  view.setAttribute("aria-label", "Paper");
  const title = make("h2", "rd-title");
  const by = make("p", "rd-by");
  const stats = make("p", "rd-stats");
  const stage = make("div", "rd-stage");
  stage.tabIndex = 0;
  stage.setAttribute("role", "button");
  stage.setAttribute("aria-label", "Reader. Press to start or stop.");
  const envLine = make("p", "rd-env");
  const focus = make("div", "rd-focus");
  // The text here changes several times a second. A screen reader gets the paragraph under the stage, not this.
  focus.setAttribute("aria-hidden", "true");
  const hint = make("p", "rd-hint");
  stage.append(envLine, focus, hint);

  const word = make("div", "rd-word");
  const before = document.createTextNode("");
  const mark = document.createTextNode("");
  const after = document.createTextNode("");
  const left = make("span");
  const middle = make("b");
  const right = make("span");
  left.append(before);
  middle.append(mark);
  right.append(after);
  word.append(left, middle, right);

  const progress = make("input", "rd-progress");
  progress.type = "range";
  progress.min = "0";
  progress.step = "1";
  progress.setAttribute("aria-label", "Place in the paper");
  const place = make("p", "rd-place");
  const bar = make("div", "rd-bar");
  const back = button("← Sentence");
  const play = button("Start", "button rd-play");
  const forward = button("Sentence →");
  const slower = button("−");
  slower.setAttribute("aria-label", "Slower");
  const faster = button("+");
  faster.setAttribute("aria-label", "Faster");
  const rate = make("output");
  const speed = make("span", "rd-speed");
  speed.append(slower, rate, faster);
  bar.append(back, play, forward, make("span", "rd-break"), speed);

  const context = make("div", "rd-context");
  context.hidden = true;

  const options = make("div", "rd-options");
  options.setAttribute("role", "group");
  options.setAttribute("aria-label", "Options");
  const addCheck = (text: string): HTMLInputElement => {
    const node = make("input");
    node.type = "checkbox";
    const wrap = make("label");
    wrap.append(node, document.createTextNode(text));
    options.append(wrap);
    return node;
  };
  const waitBox = addCheck("Stop at each displayed equation and wait for me");
  const recallBox = addCheck("Stop at the end of each section and ask me to recall it");
  const proofsBox = addCheck("Skip the proofs (a first pass over the statements)");

  const outline = make("details", "rd-outline");
  const outlineHead = make("summary");
  const outlineList = make("ol");
  outline.append(outlineHead, outlineList);

  view.append(title, by, stats, stage, progress, place, bar, context, options, outline);
  return {
    view, title, by, stats, stage, envLine, focus, hint, word, before, mark, after,
    progress, place, back, play, forward, slower, faster, rate, context,
    waitBox, recallBox, proofsBox, outline, outlineHead, outlineList,
  };
}

function wire(box: HTMLElement): void {
  const { form, input, read, pick, file, status } = buildLoadForm();
  const {
    view, title, by, stats, stage, envLine, focus, hint, word, before, mark, after,
    progress, place, back, play, forward, slower, faster, rate, context,
    waitBox, recallBox, proofsBox, outline, outlineHead, outlineList,
  } = buildPaperView();

  box.replaceChildren(form, view);
  box.classList.add("rd");

  // The state.
  const saved = stored<Partial<Saved>>("reader:options") ?? {};
  let wpm = typeof saved.wpm === "number" && saved.wpm >= WPM.low && saved.wpm <= WPM.high ? saved.wpm : WPM.start;
  const settings: Options = { waitAtEquations: saved.waitAtEquations !== false, recall: saved.recall !== false, skipProofs: saved.skipProofs === true };
  waitBox.checked = settings.waitAtEquations;
  recallBox.checked = settings.recall;
  proofsBox.checked = settings.skipProofs;
  let paper: Paper | null = null;
  let paperId = "";
  let paperKey = "";
  let tokens: Token[] = [];
  // ahead[i] is the weight of the units from i to the end that do not wait for the reader.
  let ahead = new Float64Array(1);
  let shownPercent = -1;
  let unit = 0;
  let index = 0;
  let playing = false;
  // The reader is at a stop and the next start goes on to the next unit.
  let waiting = false;
  // The next start begins at this unit, not at the start of its sentence.
  let exact = true;
  let due = 0;
  let ramp = 0;
  let frame = 0;
  let lastSave = 0;
  let lock: { release(): Promise<void> } | null = null;
  let blocked = false;
  const sectionButtons = new Map<number, HTMLButtonElement>();

  document.addEventListener("securitypolicyviolation", (event) => {
    if (event.blockedURI.startsWith("https://arxiv.org")) blocked = true;
  });

  function say(text: string, bad = false): void {
    status.textContent = text;
    status.toggleAttribute("data-bad", bad);
  }

  function saveOptions(): void {
    store("reader:options", { wpm, ...settings } satisfies Saved);
  }

  function savePlace(): void {
    const token = tokens[index];
    if (token === undefined || paperKey === "") return;
    store(`reader:place:${paperKey}`, { block: token.block, at: token.at });
    lastSave = performance.now();
  }

  function adopt(next: Token[]): void {
    tokens = next;
    unit = unitMs(tokens, wpm);
    ahead = computeAheadWeights(tokens);
    progress.max = String(Math.max(0, tokens.length - 1));
  }

  // Drawing.
  function blockOf(token: Token): Block | undefined {
    return paper?.blocks[token.block];
  }

  function fit(node: HTMLElement, onMark: boolean): void {
    node.style.fontSize = "";
    node.removeAttribute("data-on-mark");
    const room = focus.clientWidth;
    const width = node.scrollWidth;
    if (width > room && room > 0) {
      const size = Number.parseFloat(getComputedStyle(node).fontSize);
      // Never under half size: past that, a wide equation scrolls sideways inside the stage.
      node.style.fontSize = `${Math.max(size * 0.5, ((size * room) / width) * 0.98)}px`;
    } else if (onMark && width <= room * 0.7) node.setAttribute("data-on-mark", "");
  }

  function drawWord(token: Token): void {
    const text = String(token.parts[0] ?? "");
    const chars = Array.from(text);
    const at = pivot(text);
    before.data = chars.slice(0, at).join("");
    mark.data = chars[at] ?? "";
    after.data = chars.slice(at + 1).join("");
    word.style.fontSize = chars.length > WIDE_WORD ? `calc(var(--rd-size) * ${(WIDE_WORD / chars.length).toFixed(3)})` : "";
    if (word.parentNode !== focus) focus.replaceChildren(word);
  }

  function drawToken(token: Token, block: Block | undefined): void {
    if (token.kind === "word") {
      drawWord(token);
    } else if (token.kind === "math") {
      const node = make("div", "rd-math");
      node.append(...runNodes(token.parts));
      focus.replaceChildren(node);
      fit(node, true);
    } else if (token.kind === "equation") {
      const node = buildEquationNode(block);
      focus.replaceChildren(node);
      fit(node, false);
    } else {
      focus.replaceChildren(buildLineNode(token));
    }
  }

  function draw(): void {
    const token = tokens[index];
    if (token === undefined || paper === null) return;
    const block = blockOf(token);
    focus.dataset.kind = token.kind;
    drawToken(token, block);
    const section = block === undefined ? undefined : paper.outline[block.section];
    // Above the unit: the section and the theorem or proof it is in. A heading does not repeat itself there.
    const where = token.kind === "recall" ? [] : [token.kind === "heading" ? "" : (section?.title ?? ""), token.kind === "label" ? "" : (block?.env ?? "")].filter((part) => part !== "");
    const line = where.join(" · ");
    if (envLine.textContent !== line) envLine.textContent = line;
    progress.value = String(index);
    const percent = Math.round((index / Math.max(1, tokens.length - 1)) * 100);
    if (percent !== shownPercent) drawPlace();
  }

  function drawPlace(): void {
    const token = tokens[index];
    if (token === undefined) return;
    shownPercent = Math.round((index / Math.max(1, tokens.length - 1)) * 100);
    place.textContent = `${shownPercent}% · ${minutes(((ahead[index] ?? 0) * unit) / 60000)} left at ${wpm} words a minute`;
    const here = blockOf(token)?.section ?? -1;
    for (const [section, node] of sectionButtons) node.toggleAttribute("data-here", section === here);
  }

  function drawStats(): void {
    const sum = totals(tokens, wpm);
    const parts = [count(sum.words, "word", "words"), count(sum.formulas, "formula in the text", "formulas in the text"), count(sum.equations, "displayed equation", "displayed equations")];
    const stops = sum.stops === 0 ? "" : `, plus your time at ${count(sum.stops, "stop", "stops")}`;
    stats.textContent = `${parts.join(" · ")}. About ${minutes(sum.minutes)} at ${wpm} words a minute${stops}.`;
    rate.textContent = `${wpm} wpm`;
    slower.disabled = wpm <= WPM.low;
    faster.disabled = wpm >= WPM.high;
  }

  // The paragraph around the reader's place, shown when the clock is stopped. It gives back what one word at a time
  // takes away: the reader can look back, and click a word to go on from it.
  function drawContext(): void {
    const token = tokens[index];
    if (token === undefined || paper === null || playing) {
      context.hidden = true;
      return;
    }
    // At an equation, the words that lead to it.
    let blockIndex = token.block;
    if (token.kind === "equation") {
      while (blockIndex > 0 && paper.blocks[blockIndex]?.kind === "equation") blockIndex--;
    }
    const block = paper.blocks[blockIndex];
    if (block === undefined || block.kind !== "text" || token.kind === "recall" || (settings.skipProofs && block.role === "proof")) {
      context.hidden = true;
      return;
    }
    context.replaceChildren(
      buildContextParagraph(tokens, blockIndex, index, token.sentence),
      buildContextFooter(paperId, block.anchor),
    );
    context.hidden = false;
  }

  function drawState(): void {
    const token = tokens[index];
    const atEnd = index >= tokens.length - 1;
    play.textContent = playing ? "Pause" : waiting && !atEnd ? "Go on" : index === 0 ? "Start" : atEnd ? "Read again" : "Resume";
    hint.textContent = playing ? "" : atEnd && index > 0 ? "End of the paper." : waiting && token?.kind === "equation" ? "Take your time. Space or a tap goes on." : waiting ? "Space or a tap goes on." : "Space or a tap starts.";
    drawPlace();
    drawContext();
  }

  // The clock.
  async function holdScreen(): Promise<void> {
    try {
      const wake = (navigator as Navigator & { wakeLock?: { request(type: "screen"): Promise<{ release(): Promise<void> }> } }).wakeLock;
      if (wake && lock === null) lock = await wake.request("screen");
    } catch {
      lock = null;
    }
  }

  function freeScreen(): void {
    void lock?.release().catch(() => undefined);
    lock = null;
  }

  // Sets the time at which the unit on the screen gives way to the next. In a run, the time counts from when this
  // unit was due, not from the frame that drew it, so the frames do not add up to a slower rate than the reader chose.
  function arm(fresh: boolean): void {
    const token = tokens[index];
    if (token === undefined) return;
    const slow = RAMP[RAMP.length - ramp] ?? 1;
    if (ramp > 0) ramp--;
    const now = performance.now();
    due = (fresh || now - due > 250 ? now : due) + durationMs(token, unit) * slow;
  }

  function stop(): void {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(frame);
    freeScreen();
    savePlace();
    drawState();
  }

  function tick(now: number): void {
    if (!playing) return;
    if (now >= due) {
      if (index >= tokens.length - 1) {
        waiting = false;
        stop();
        return;
      }
      index++;
      draw();
      const token = tokens[index];
      if (token?.stop) {
        waiting = true;
        exact = true;
        stop();
        return;
      }
      arm(false);
      if (now - lastSave > 5000) savePlace();
    }
    frame = requestAnimationFrame(tick);
  }

  function start(): void {
    if (tokens.length === 0 || playing) return;
    if (index >= tokens.length - 1) index = 0;
    else if (waiting) index++;
    else if (!exact) index = sentenceStart(tokens, index);
    waiting = false;
    exact = false;
    draw();
    const token = tokens[index];
    if (token?.stop) {
      // The unit after a stop is a stop too: two equations in a row.
      waiting = true;
      exact = true;
      drawState();
      return;
    }
    playing = true;
    ramp = RAMP.length;
    arm(true);
    void holdScreen();
    drawState();
    frame = requestAnimationFrame(tick);
  }

  function toggle(): void {
    if (playing) stop();
    else start();
  }

  // A jump keeps the clock running if it was running.
  function go(to: number): void {
    if (tokens.length === 0) return;
    index = Math.min(tokens.length - 1, Math.max(0, to));
    waiting = tokens[index]?.stop === true;
    exact = true;
    draw();
    if (playing) {
      if (waiting) stop();
      else {
        ramp = 2;
        arm(true);
      }
    }
    if (!playing) {
      savePlace();
      drawState();
    }
  }

  function setSpeed(next: number): void {
    wpm = Math.min(WPM.high, Math.max(WPM.low, Math.round(next / WPM.step) * WPM.step));
    unit = unitMs(tokens, wpm);
    saveOptions();
    drawStats();
    drawPlace();
  }

  function retokenize(): void {
    if (paper === null) return;
    const token = tokens[index];
    stop();
    adopt(tokenize(paper, settings));
    index = token === undefined ? 0 : locate(tokens, token.block, token.at);
    waiting = tokens[index]?.stop === true;
    exact = true;
    draw();
    drawStats();
    drawState();
  }

  function rebuildOutline(next: Paper): void {
    sectionButtons.clear();
    outlineList.replaceChildren();
    next.outline.forEach((section, i) => {
      if (section.level > 2) return;
      const item = make("li");
      item.dataset.level = String(Math.max(1, section.level));
      const jump = button(section.title, "");
      jump.addEventListener("click", () => {
        go(locate(tokens, section.block, 0));
        // The stage takes the focus, so that Space starts the reader and does not press this button again.
        stage.focus({ preventScroll: true });
        stage.scrollIntoView({ block: "nearest" });
      });
      item.append(jump);
      outlineList.append(item);
      sectionButtons.set(i, jump);
    });
    outlineHead.textContent = `Outline: ${count(sectionButtons.size, "section", "sections")}. Read it first.`;
    outline.hidden = sectionButtons.size === 0;
  }

  // Loading.
  function show(next: Paper, id: string, name: string): void {
    stop();
    paper = next;
    paperId = id;
    paperKey = id !== "" ? id.replace(/v\d+$/, "") : name;
    title.textContent = next.title || name || "Paper";
    by.textContent = next.authors.join(", ");
    by.hidden = next.authors.length === 0;
    adopt(tokenize(next, settings));
    const kept = stored<{ block: number; at: number }>(`reader:place:${paperKey}`);
    index = kept !== null && Number.isInteger(kept.block) && Number.isInteger(kept.at) ? locate(tokens, kept.block, kept.at) : 0;
    waiting = tokens[index]?.stop === true;
    exact = true;

    rebuildOutline(next);
    view.hidden = false;
    draw();
    drawStats();
    drawState();
    say(index > 0 ? "You are back at the place where you stopped." : "");
  }

  function open(html: string, id: string, name: string): boolean {
    const next = extract(parseArticleRoot(html));
    const prose = next.blocks.filter((block) => block.kind === "text").length;
    if (prose < 3) return false;
    show(next, id, name);
    return true;
  }

  const SAVED_COPY = "Open the paper's HTML page on arxiv.org, save it with your browser (Ctrl+S, “Web Page, HTML Only”), and open the saved file here.";

  async function load(id: string): Promise<void> {
    say("Getting the paper from arXiv…");
    read.disabled = true;
    blocked = false;
    try {
      const answer = await fetch(htmlUrl(id), { credentials: "omit", referrerPolicy: "no-referrer" });
      if (answer.status === 404) {
        say(`arXiv has no HTML version of ${id}. It makes one only for papers sent as TeX, and not for all of them.`, true);
        return;
      }
      if (!answer.ok) {
        say(`arXiv answered ${answer.status}. Try again later.`, true);
        return;
      }
      const html = await answer.text();
      say("Reading the page…");
      await new Promise((done) => setTimeout(done, 0));
      if (!open(html, id, id)) {
        say("That page has no paper text I can read.", true);
        return;
      }
      const address = new URL(location.href);
      address.searchParams.set("arxiv", id);
      history.replaceState(null, "", address);
    } catch {
      // The policy report can arrive a moment after the request fails.
      await new Promise((done) => setTimeout(done, 100));
      say(blocked ? `This site's server does not let the page get papers from arxiv.org yet. ${SAVED_COPY}` : `The page could not reach arxiv.org. Check the connection and try again. ${SAVED_COPY}`, true);
    } finally {
      read.disabled = false;
    }
  }

  async function loadFile(chosen: File): Promise<void> {
    say("Reading the file…");
    try {
      const html = await chosen.text();
      const id = arxivId(chosen.name) ?? "";
      if (!open(html, id, chosen.name.replace(/\.html?$/i, ""))) say("That file has no paper text I can read. It must be the HTML page of the paper, not the abstract page or the PDF.", true);
    } catch {
      say("The file could not be read.", true);
    }
  }

  function handleKeydown(event: KeyboardEvent): void {
    if (paper === null || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("input, textarea, select, a, [contenteditable]")) return;
    const onButton = target?.closest("button, [role=button], summary") ?? null;
    if (event.key === " " || (event.key === "Enter" && onButton === stage)) {
      // A focused button takes its own Space, except the stage, which is the reader.
      if (onButton !== null && onButton !== stage) return;
      event.preventDefault();
      toggle();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(previousSentence(tokens, index));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(nextSentence(tokens, index));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSpeed(wpm + WPM.step);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setSpeed(wpm - WPM.step);
    }
  }

  function bindControls(): void {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const id = arxivId(input.value);
      if (id === null) {
        say("That is not an arXiv link or number. A number looks like 2506.20028 or math/0211159.", true);
        return;
      }
      void load(id);
    });
    pick.addEventListener("click", () => file.click());
    file.addEventListener("change", () => {
      const chosen = file.files?.[0];
      if (chosen) void loadFile(chosen);
      file.value = "";
    });
    form.addEventListener("dragover", (event) => {
      event.preventDefault();
      form.toggleAttribute("data-over", true);
    });
    form.addEventListener("dragleave", () => form.toggleAttribute("data-over", false));
    form.addEventListener("drop", (event) => {
      event.preventDefault();
      form.toggleAttribute("data-over", false);
      const dropped = event.dataTransfer?.files[0];
      if (dropped) void loadFile(dropped);
    });

    stage.addEventListener("click", toggle);
    play.addEventListener("click", toggle);
    back.addEventListener("click", () => go(previousSentence(tokens, index)));
    forward.addEventListener("click", () => go(nextSentence(tokens, index)));
    slower.addEventListener("click", () => setSpeed(wpm - WPM.step));
    faster.addEventListener("click", () => setSpeed(wpm + WPM.step));
    progress.addEventListener("input", () => {
      stop();
      go(sentenceStart(tokens, Number(progress.value)));
    });
    context.addEventListener("click", (event) => {
      const span = event.target instanceof Element ? event.target.closest<HTMLElement>("span[data-i]") : null;
      if (span) go(Number(span.dataset.i));
    });
    for (const [node, key] of [[waitBox, "waitAtEquations"], [recallBox, "recall"], [proofsBox, "skipProofs"]] as const) {
      node.addEventListener("change", () => {
        settings[key] = node.checked;
        saveOptions();
        retokenize();
      });
    }

    document.addEventListener("keydown", handleKeydown);
    // A hidden tab gets no frames, so the clock stops with it.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
    });
    window.addEventListener("pagehide", savePlace);
    window.addEventListener("resize", () => {
      if (!playing) draw();
    });
  }

  bindControls();

  const asked = arxivId(new URLSearchParams(location.search).get("arxiv") ?? "");
  if (asked !== null) {
    input.value = asked;
    void load(asked);
  }
}

const sheet = new CSSStyleSheet();
sheet.replaceSync(RULES);
document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
const box = document.getElementById("reader");
if (box) wire(box);

export {};
