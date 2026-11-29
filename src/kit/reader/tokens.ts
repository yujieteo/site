// Cuts a paper into the units the reader shows one at a time, and gives each its share of time.
//
// A unit is a word, a formula in a line of text, a heading, or a displayed equation. The time of a unit is a weight:
// 1 is the mean time of a word. The reader's words per minute then fix the length of one weight, so that the prose
// passes at the rate the reader chose, with every pause counted. Formulas, headings and equations add time on top.
import type { Block, Paper, Run } from "./extract.ts";

export interface Options {
  // Stop at each displayed equation and wait for the reader. Off: hold the equation for a time set by its size.
  waitAtEquations: boolean;
  // Stop at the end of each section and ask the reader to recall it.
  recall: boolean;
  // Leave out the proofs: a first pass over the statements.
  skipProofs: boolean;
}

export type TokenKind = "word" | "math" | "heading" | "label" | "equation" | "recall";

export interface Token {
  kind: TokenKind;
  // A word or a formula with the punctuation that touches it. For a heading or a label, the whole line.
  parts: Run[];
  block: number;
  // The place of the unit in its block. A place in the paper is a block and this number.
  at: number;
  // Units of one sentence share a number. The reader steps back and forward by sentence.
  sentence: number;
  weight: number;
  stop: boolean;
}

// The most common words of English prose and of mathematical prose. The eye passes them fastest.
const COMMON = new Set(("the of and to a in is that it for as with be by this are on or we an which can from at has have then let such its one there where these also so " +
  "our their was will may thus hence since when between into than more both over under see here now given denote denotes called say").split(" "));
// Words that carry the logic of a statement. Short words are the ones a reader misses at speed, and missing one of
// these turns a claim into its opposite, so they get more time, not less.
const LOGIC = new Set(("not no nor non never none neither cannot if iff only unless except all every each any some exists exist unique implies whenever " +
  "without otherwise either but however although contrary").split(" "));
const ABBREVIATIONS = new Set(["e.g.", "i.e.", "cf.", "resp.", "etc.", "vs.", "fig.", "figs.", "eq.", "eqs.", "sec.", "sect.", "thm.", "prop.", "cor.", "lem.", "def.", "rem.", "ex.",
  "no.", "p.", "pp.", "ch.", "al.", "st.", "dr.", "prof.", "viz.", "ibid.", "loc.", "op.", "approx.", "w.r.t.", "a.e.", "a.s."]);
const CLOSERS = /[)\]"'”’»]+$/;
const OPENERS = /^[([“"'‘«]+/;
const SPACE = /[ \t\n\r\f]+/;
// A word longer than this breaks after a hyphen or a slash, so it fits on a phone.
const LONG_WORD = 18;
// At the end of a section with at least this many words, the reader asks for a recall.
const RECALL_WORDS = 150;
const STATEMENT_PACE = 1.25;

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

// A word without the punctuation around it.
function core(text: string): string {
  return text.replace(/[)\]"'”’».,;:!?]+$/, "").replace(OPENERS, "");
}

// The letter the eye should rest on: left of the middle, where a word is recognised fastest (the optimal viewing
// position). The answer counts characters from the start of the text, opening punctuation included.
export function pivot(text: string): number {
  const chars = Array.from(text);
  let lead = 0;
  while (lead < chars.length && !/[\p{L}\p{N}]/u.test(chars[lead] ?? "")) lead++;
  let end = chars.length;
  while (end > lead && !/[\p{L}\p{N}]/u.test(chars[end - 1] ?? "")) end--;
  const length = end - lead;
  if (length <= 0) return Math.floor((chars.length - 1) / 2);
  return lead + (length <= 1 ? 0 : Math.min(4, Math.floor((length + 2) / 4)));
}

// "sentence": the word ends a sentence. "clause": it ends with a comma, a semicolon, a colon or a dash.
export function boundary(text: string, next: Run | undefined): "sentence" | "clause" | "" {
  const word = text.replace(CLOSERS, "");
  if (/[!?]$/.test(word)) return "sentence";
  if (/[,;:—–]$/.test(word)) return "clause";
  if (!word.endsWith(".")) return "";
  const lower = word.replace(OPENERS, "").toLowerCase();
  // An abbreviation, an initial such as "J.", or the number of a list item such as "2." does not end a sentence.
  if (ABBREVIATIONS.has(lower) || /^\p{L}\.$/u.test(lower) || /^(?:\d+|[ivx]+)\.$/.test(lower)) return "";
  if (typeof next === "string" && /^\p{Ll}/u.test(next.replace(OPENERS, ""))) return "";
  return "sentence";
}

function pause(kind: "sentence" | "clause" | ""): number {
  return kind === "sentence" ? 1.2 : kind === "clause" ? 0.5 : 0;
}

function wordWeight(text: string): number {
  // A citation is a pointer, not content: "[12]" or "[KS24, Sec. 2]".
  if (/^\(?\[[^\]]*\]\)?$/.test(text.replace(/[.,;:!?]+$/, ""))) return 0.8;
  const bare = core(text);
  const length = Array.from(bare).length;
  let weight = clamp(0.7 + 0.06 * length, 0.8, 1.6);
  const lower = bare.toLowerCase();
  if (LOGIC.has(lower)) weight = Math.max(weight, 1) * 1.25;
  else if (COMMON.has(lower)) weight *= 0.85;
  if (/\d/.test(bare)) weight *= 1.2;
  return weight;
}

// Pieces of a line that have no space between them stay together: a formula and its comma, or "G" and "-bundle".
function atoms(runs: Run[]): Run[][] {
  const out: Run[][] = [];
  let current: Run[] = [];
  const close = (): void => {
    if (current.length > 0) out.push(current);
    current = [];
  };
  for (const run of runs) {
    if (typeof run !== "string") {
      current.push(run);
      continue;
    }
    if (SPACE.test(run.slice(0, 1))) close();
    const words = run.split(SPACE).filter((word) => word !== "");
    words.forEach((word, i) => {
      if (i > 0) close();
      current.push(word);
    });
    if (SPACE.test(run.slice(-1))) close();
  }
  close();
  // A mark that stands alone, such as a full stop after a formula with a space between, joins its neighbour.
  const joined: Run[][] = [];
  let opener: Run[] = [];
  for (const atom of out) {
    const text = atom.every((part) => typeof part === "string") ? atom.join("") : "x";
    const last = joined[joined.length - 1];
    if (/^[)\]}.,;:!?"'”’»]+$/.test(text) && last !== undefined && opener.length === 0) last.push(...atom);
    else if (/^[([{“‘«]+$/.test(text)) opener.push(...atom);
    else {
      joined.push([...opener, ...atom]);
      opener = [];
    }
  }
  if (opener.length > 0) joined.push(opener);
  return joined;
}

function splitLong(word: string): string[] {
  if (Array.from(word).length <= LONG_WORD) return [word];
  const pieces = word.split(/(?<=[-/\u2010\u2013])(?=.{3})/u).filter((piece) => piece !== "");
  const out: string[] = [];
  for (const piece of pieces) {
    const last = out[out.length - 1];
    if (last !== undefined && Array.from(last).length + Array.from(piece).length <= LONG_WORD) out[out.length - 1] = last + piece;
    else out.push(piece);
  }
  return out;
}

function lastText(parts: Run[]): string {
  const last = parts[parts.length - 1];
  return typeof last === "string" ? last : "";
}

function blockUnits(block: Block): number {
  let units = 0;
  for (const row of block.rows) for (const cell of row.cells) for (const run of cell.runs) units += typeof run === "string" ? run.split(SPACE).filter((w) => w !== "").length : run.units;
  return units + 0.5 * Math.max(0, block.rows.length - 1);
}

function equationEnd(block: Block): "sentence" | "clause" | "" {
  const row = block.rows[block.rows.length - 1];
  const cell = row?.cells[row.cells.length - 1];
  const run = cell?.runs[cell.runs.length - 1];
  if (run === undefined) return "";
  const end = typeof run === "string" ? run.trim().slice(-1) : run.end;
  return end === "." ? "sentence" : /^[,;:]$/.test(end) ? "clause" : "";
}

export function tokenize(paper: Paper, options: Options): Token[] {
  const tokens: Token[] = [];
  let sentence = 0;
  // Whether a unit already has the current sentence number.
  let used = false;
  const begin = (): void => {
    if (used) sentence++;
    used = false;
  };
  const put = (token: Token): void => {
    tokens.push(token);
    used = true;
  };
  const alone = (token: Token): void => {
    begin();
    put(token);
    begin();
  };
  // The section of level 0 or 1 that is open, and the words read in it so far.
  let open = -1;
  let words = 0;

  const closeSection = (lastBlock: number): void => {
    const section = paper.outline[open];
    if (options.recall && section !== undefined && words >= RECALL_WORDS && !/^abstract$/i.test(section.title)) {
      begin();
      alone({ kind: "recall", parts: [section.title], block: lastBlock, at: Number.MAX_SAFE_INTEGER, sentence, weight: 0, stop: true });
    }
    words = 0;
  };

  paper.blocks.forEach((block, index) => {
    if (options.skipProofs && block.role === "proof") return;
    const pace = block.role === "statement" ? STATEMENT_PACE : 1;
    if (block.kind === "heading") {
      const section = paper.outline[block.section];
      if (section !== undefined && section.level <= 1) {
        if (open >= 0) closeSection(index - 1);
        open = block.section;
      }
      const count = atoms(block.runs).length;
      begin();
      alone({ kind: "heading", parts: block.runs, block: index, at: 0, sentence, weight: clamp(2.5 + 0.35 * count, 3, 6), stop: false });
      return;
    }
    if (block.kind === "label") {
      begin();
      alone({ kind: "label", parts: block.runs, block: index, at: 0, sentence, weight: 2.5, stop: false });
      return;
    }
    if (block.kind === "equation") {
      const units = blockUnits(block);
      const end = equationEnd(block);
      // An equation belongs to the sentence around it: the words that lead to it and the words after it, up to a full stop.
      put({ kind: "equation", parts: [], block: index, at: 0, sentence, weight: clamp(3 + 0.9 * units, 5, 40) * pace, stop: options.waitAtEquations });
      if (end === "sentence") begin();
      return;
    }
    const groups = atoms(block.runs);
    // A paragraph that runs into an equation does not end there: no long pause, and the sentence goes on.
    const leadsIn = paper.blocks[index + 1]?.kind === "equation";
    const blockEnd = leadsIn ? 0 : 1.5;
    let at = 0;
    groups.forEach((group, g) => {
      const next = groups[g + 1]?.[0];
      const last = g === groups.length - 1;
      if (group.every((part) => typeof part === "string")) {
        const pieces = splitLong(group.join(""));
        pieces.forEach((piece, p) => {
          const final = p === pieces.length - 1;
          const kind = final ? boundary(piece, next) : "";
          const rest = final && last ? Math.max(pause(kind), blockEnd) : pause(kind);
          put({ kind: "word", parts: [piece], block: index, at: at++, sentence, weight: (wordWeight(piece) + rest) * pace, stop: false });
          words++;
          if (kind === "sentence") begin();
        });
        return;
      }
      let units = 0;
      let end = "";
      for (const part of group) {
        if (typeof part === "string") units += 0.5;
        else {
          units += part.units;
          end = part.end;
        }
      }
      const tail = lastText(group);
      const kind = tail !== "" ? boundary(tail, next) : end === "." && !(typeof next === "string" && /^\p{Ll}/u.test(next)) ? "sentence" : /^[,;:]$/.test(end) ? "clause" : "";
      const rest = last ? Math.max(pause(kind), blockEnd) : pause(kind);
      put({ kind: "math", parts: group, block: index, at: at++, sentence, weight: (clamp(0.8 + 0.6 * units, 1.4, 14) + rest) * pace, stop: false });
      if (kind === "sentence") begin();
    });
    if (!leadsIn) begin();
  });
  if (open >= 0) closeSection(paper.blocks.length - 1);
  return tokens;
}

// The length of one weight, in milliseconds, so that the words pass at the chosen rate with their pauses counted.
export function unitMs(tokens: Token[], wpm: number): number {
  let count = 0;
  let weight = 0;
  for (const token of tokens) {
    if (token.kind !== "word") continue;
    count++;
    weight += token.weight;
  }
  return 60000 / (wpm * (count === 0 ? 1 : weight / count));
}

// A unit stays on the screen for at least three frames of a 60 Hz display.
export const SHORTEST_MS = 50;

export function durationMs(token: Token, unit: number): number {
  return Math.max(SHORTEST_MS, token.weight * unit);
}

export interface Totals {
  words: number;
  formulas: number;
  equations: number;
  stops: number;
  // The time of everything that does not wait for the reader.
  minutes: number;
}

export function totals(tokens: Token[], wpm: number): Totals {
  const unit = unitMs(tokens, wpm);
  const sum: Totals = { words: 0, formulas: 0, equations: 0, stops: 0, minutes: 0 };
  let ms = 0;
  for (const token of tokens) {
    if (token.kind === "word") sum.words++;
    if (token.kind === "math") sum.formulas++;
    if (token.kind === "equation") sum.equations++;
    if (token.stop) sum.stops++;
    else ms += durationMs(token, unit);
  }
  sum.minutes = ms / 60000;
  return sum;
}

// The first unit at or after a place in the paper. A change of options makes a new list of units; this finds the
// reader's place in it.
export function locate(tokens: Token[], block: number, at: number): number {
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token !== undefined && (token.block > block || (token.block === block && token.at >= at))) return i;
  }
  return Math.max(0, tokens.length - 1);
}

export function sentenceStart(tokens: Token[], index: number): number {
  let i = clamp(index, 0, tokens.length - 1);
  const sentence = tokens[i]?.sentence;
  while (i > 0 && tokens[i - 1]?.sentence === sentence) i--;
  return i;
}

// Where "back" goes: the start of this sentence, or of the one before when the reader is already at the start.
export function previousSentence(tokens: Token[], index: number): number {
  const start = sentenceStart(tokens, index);
  if (index - start > 1 || start === 0) return start;
  return sentenceStart(tokens, start - 1);
}

export function nextSentence(tokens: Token[], index: number): number {
  const sentence = tokens[index]?.sentence;
  let i = index;
  while (i < tokens.length - 1 && tokens[i]?.sentence === sentence) i++;
  return i;
}
