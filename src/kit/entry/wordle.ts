// Interactive Wordle decision-tree solver at /wordle-solver/.
// Remakes Jonathan Olson's solver on the 2026 NYT Wordle dictionary (3,209 expanded answers,
// 2,983 core answers, and all 14,855 NYT-accepted words) with pre-computed average, strict
// minimax, and randomised-adversary luck trees in both Normal and Hard Mode, plus a live
// in-browser solver matching every randomness toggle.
import {
  ALL_GREEN,
  bayesPosterior,
  computeSubtreeStats,
  createBayesBelief,
  filterCandidates,
  filterHardAllowed,
  hardCompatible,
  partitionWords,
  rankLiveGuesses,
  updateBayesBelief,
  type AdversaryHypothesis,
  type BayesBelief,
  type CompactTree,
  type DictionaryMeta,
  type LiveStrategy,
  type Manifest,
  type TreeFile,
  type TreeMeta,
} from "../wordle/engine.ts";

const DATA_ROOT = "/wordle-solver/data";
const STATE_NAMES = ["Absent", "Present", "Correct"] as const;
const MAX_INLINE_WORDS = 18;
const MAX_DRAWER_WORDS = 240;

interface ModelInfo {
  id: LiveStrategy;
  label: string;
  desc: string;
}

const MODELS: readonly ModelInfo[] = [
  {
    id: "bayes",
    label: "Adaptive (Bayes)",
    desc: "Learns your adversary locally in your browser via Bayes’ rule across turns and games (Uniform α=0, Linear |B|, Squared |B|², Top-3, Greedy), choosing every next guess to maximise posterior-predictive P(win ≤ 4).",
  },
  {
    id: "avg",
    label: "Average",
    desc: "Standard Wordle (uniform random target word): minimises average guesses across the whole dictionary.",
  },
  {
    id: "minimax",
    label: "Worst-case",
    desc: "Strict minimax adversary: minimises guaranteed maximum guesses, then fewest worst-case leaves.",
  },
  {
    id: "greedy",
    label: "Greedy (4-guess)",
    desc: "Absurdle-style largest-bucket adversary (with random tie-break): forces exact 4-guess wins on the 3,209 and 2,983 lists in both Normal and Hard Mode.",
  },
  {
    id: "weighted",
    label: "Size-weighted",
    desc: "Exact Bellman P(win ≤ 4) trees for |B|² randomness (LAYER 79.6% ≤4 and TALER 77.0% ≤4 in Normal; ALTER 58.9% ≤4 and TALER 58.7% ≤4 in Hard). Note: linear |B|-weighted randomness is mathematically identical to Average mode.",
  },
  {
    id: "top3",
    label: "Top-3 random",
    desc: "Assumes the adversary picks uniformly at random among the 3 largest non-winning buckets each turn.",
  },
  {
    id: "uniform",
    label: "Uniform pattern",
    desc: "Assumes the adversary picks uniformly at random among all non-winning colouring patterns each turn. Exact Bellman P(≤ 4) champion CLAMP hits 99.96% ≤4 (99.70% Hard); mean-optimal JAMBU averages 2.67 guesses (40.3% in 2).",
  },
  {
    id: "p3",
    label: "Max ≤3 wins",
    desc: "Maximises the probability of winning in 3 guesses or fewer while keeping a strict worst-case depth cap.",
  },
];

const HYP_LABELS: readonly { id: AdversaryHypothesis; label: string }[] = [
  { id: "uniform", label: "Uniform α=0" },
  { id: "linear", label: "Linear |B|" },
  { id: "weighted", label: "Squared |B|²" },
  { id: "top3", label: "Top-3" },
  { id: "greedy", label: "Greedy α=∞" },
];

const RULES = `
.ws { --ws-absent: var(--muted); --ws-present: #8f6b0c; --ws-correct: var(--grass); display: grid; gap: 16px; margin: 24px 0 36px; }
.ws [hidden] { display: none !important; }
.ws .button { min-height: var(--tap); padding: 8px 12px; font-size: var(--small); }
.ws-panel { padding: 18px 20px; background: var(--card); border-radius: 12px; box-shadow: inset 0 0 0 1px var(--card-edge); }
.ws-head { display: grid; gap: 12px; }
.ws-section { display: grid; gap: 6px; }
.ws-section + .ws-section { padding-top: 12px; border-top: 1px solid var(--line); }
.ws-section-label { font-size: 0.75rem; font-weight: 550; color: var(--muted); letter-spacing: 0.02em; text-transform: uppercase; }
.ws-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.ws-bar .button { min-height: 36px; padding: 6px 11px; font-size: 0.8125rem; }
.ws-note { font-size: var(--small); line-height: var(--leading); color: var(--muted); }
.ws-starter-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
.ws-starter { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; width: 100%; min-height: 38px; padding: 6px 10px; text-align: left;
  background: var(--gray1); border: 1px solid var(--gray3); border-radius: var(--radius); color: var(--ink); cursor: pointer;
  transition: transform var(--press-duration) var(--ease-out), background-color var(--fade-duration), border-color var(--fade-duration); }
.ws-starter::after { width: 100%; height: 100%; }
.ws-starter-word { font: 600 0.875rem/1.3 var(--mono); letter-spacing: 0.05em; text-transform: uppercase; }
.ws-starter-stat { font-size: 0.75rem; color: var(--muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.ws-starter[data-active=true] { background: var(--gray3); border-color: var(--gray7); }
.ws-starter:focus-visible, .ws-tile:focus-visible, .ws-opt:focus-visible, .ws-custom input:focus-visible, .ws-word-chip:focus-visible { outline: 2px solid transparent; box-shadow: var(--focus-ring); }
.ws-custom { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.ws-custom label { font-size: var(--small); color: var(--muted); }
.ws-custom input { width: 7.5em; min-height: var(--tap); padding: 8px 10px; font: 600 16px/1.3 var(--mono); letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--ink); background: var(--bg); border: 1px solid var(--gray7); border-radius: var(--radius); }
.ws-custom-err { width: 100%; font-size: var(--small); color: var(--series-2); }
.ws-status { font-size: var(--small); color: var(--muted); }
.ws-chain { display: grid; gap: 14px; }
.ws-step { display: grid; gap: 12px; padding: 18px 20px; background: var(--card); border-radius: 12px; box-shadow: inset 0 0 0 1px var(--card-edge); }
.ws-step[data-solved=true] { background: var(--chip); box-shadow: inset 0 0 0 1px var(--line); }
.ws-step-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.ws-step-label { font-size: var(--small); font-weight: 550; color: var(--muted); font-variant-numeric: tabular-nums; }
.ws-step-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.ws-link-btn { margin: 0; padding: 4px 8px; font: 500 0.8125rem/1.3 var(--sans); color: var(--muted); background: none; border: 1px solid transparent; border-radius: var(--radius); cursor: pointer;
  transition: transform var(--press-duration) var(--ease-out), background-color var(--fade-duration), color var(--fade-duration); }
.ws-link-btn::after { width: max(100%, var(--tap)); height: max(100%, var(--tap)); }
.ws-tiles { display: flex; justify-content: center; gap: 8px; }
.ws-tile { width: 58px; height: 58px; padding: 0; display: inline-flex; align-items: center; justify-content: center;
  font: 700 1.625rem/1 var(--sans); letter-spacing: 0.02em; text-transform: uppercase; color: #fff;
  background: var(--ws-absent); border: 0; border-radius: var(--radius); cursor: pointer;
  transition: transform var(--press-duration) var(--ease-out), background-color var(--fade-duration); }
.ws-tile::after { width: 100%; height: 100%; }
.ws-tile[data-s="0"] { background: var(--ws-absent); }
.ws-tile[data-s="1"] { background: var(--ws-present); }
.ws-tile[data-s="2"] { background: var(--ws-correct); }
.ws-tile[data-locked=true] { cursor: default; }
.ws-stats { text-align: center; font-size: var(--small); line-height: var(--leading); color: var(--muted); font-variant-numeric: tabular-nums; }
.ws-hint { text-align: center; font-size: 0.8125rem; color: var(--muted); }
.ws-opts-wrap { display: grid; gap: 8px; }
.ws-opts { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; }
.ws-opt { display: inline-flex; align-items: center; gap: 2px; padding: 4px 5px; background: var(--bg); border: 1px solid var(--line); border-radius: 5px; cursor: pointer; opacity: 0.56;
  transition: transform var(--press-duration) var(--ease-out), opacity var(--fade-duration), border-color var(--fade-duration); }
.ws-opt::after { width: 100%; height: 100%; }
.ws-opt[data-worst=true] { opacity: 0.78; border-bottom: 2px solid var(--ink); }
.ws-opt[data-active=true] { opacity: 1; border-color: var(--ink); box-shadow: 0 0 0 1px var(--ink); background: var(--card); }
.ws-pip { width: 10px; height: 10px; border-radius: 2px; background: var(--ws-absent); display: block; }
.ws-pip[data-s="0"] { background: var(--ws-absent); }
.ws-pip[data-s="1"] { background: var(--ws-present); }
.ws-pip[data-s="2"] { background: var(--ws-correct); }
.ws-opts-more { justify-self: center; }
.ws-override { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; padding: 10px 12px; background: var(--chip); border-radius: var(--radius); }
.ws-override input { width: 7.5em; min-height: 36px; padding: 6px 8px; font: 600 16px/1.2 var(--mono); letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--ink); background: var(--card); border: 1px solid var(--gray7); border-radius: var(--radius); }
.ws-words { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.ws-word-chip { margin: 0; padding: 4px 8px; font: 500 0.8125rem/1.3 var(--mono); letter-spacing: 0.05em; text-transform: uppercase;
  color: var(--ink); background: var(--chip); border: 1px solid var(--line); border-radius: 4px; cursor: pointer;
  transition: transform var(--press-duration) var(--ease-out), background-color var(--fade-duration); }
.ws-word-chip::after { width: 100%; height: 100%; }
.ws-drawer { font-size: var(--small); color: var(--muted); }
.ws-drawer summary { cursor: pointer; text-align: center; padding: 4px 0; user-select: none; -webkit-user-select: none; }
.ws-drawer-body { margin-top: 10px; }
.ws-deadend { display: grid; justify-items: center; gap: 10px; padding: 16px; text-align: center; background: var(--chip); border-radius: var(--radius); box-shadow: inset 0 0 0 1px var(--line); }
.ws-deadend p { font-size: var(--small); color: var(--muted); }
.ws-legend { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px 18px; font-size: 0.8125rem; color: var(--muted); padding-top: 8px; border-top: 1px solid var(--line); }
.ws-bayes { display: grid; gap: 8px; padding: 12px 14px; background: var(--chip); border-radius: var(--radius); box-shadow: inset 0 0 0 1px var(--line); }
.ws-bayes-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.ws-bayes-title { font-size: 0.8125rem; font-weight: 550; color: var(--ink); font-variant-numeric: tabular-nums; }
.ws-bayes-pills { display: flex; flex-wrap: wrap; gap: 6px; }
.ws-bayes-pill { display: inline-flex; align-items: baseline; gap: 5px; padding: 3px 8px; font-size: 0.75rem; font-variant-numeric: tabular-nums;
  background: var(--bg); border: 1px solid var(--line); border-radius: 5px; color: var(--muted); }
.ws-bayes-pill[data-lead=true] { border-color: var(--ink); color: var(--ink); font-weight: 600; background: var(--card); }
.ws-legend-item { display: inline-flex; align-items: center; gap: 6px; }
.ws-swatch { width: 12px; height: 12px; border-radius: 3px; display: inline-block; }
.ws-swatch[data-s="0"] { background: var(--ws-absent); }
.ws-swatch[data-s="1"] { background: var(--ws-present); }
.ws-swatch[data-s="2"] { background: var(--ws-correct); }
.ws-swatch-worst { width: 16px; height: 10px; border-radius: 2px; border: 1px solid var(--line); border-bottom: 2px solid var(--ink); background: var(--bg); display: inline-block; }
@media (hover: hover) and (pointer: fine) {
  .ws-starter:not([data-active=true]):hover { background: var(--gray2); border-color: var(--gray4); }
  .ws-opt:not([data-active=true]):hover { opacity: 0.94; border-color: var(--underline-hover); }
  .ws-link-btn:hover { color: var(--ink); background: var(--gray2); }
  .ws-word-chip:hover { background: var(--gray3); }
}
@media (max-width: 600px) {
  .ws-panel, .ws-step { padding: 14px; }
  .ws-starter-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ws-tile { width: 52px; height: 52px; font-size: 1.375rem; }
}
`;

interface StepState {
  guess: string;
  pattern: string | null;
  treeNode: CompactTree | null;
  overrideOpen: boolean;
  expandedOpts: boolean;
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = "",
  text = "",
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className !== "") node.className = className;
  if (text !== "") node.textContent = text;
  return node;
}

function btn(label: string, className = "button"): HTMLButtonElement {
  const b = el("button", className, label);
  b.type = "button";
  return b;
}

function cycleDigit(pattern: string, index: number): string {
  const cur = Number(pattern[index] ?? "0");
  const next = (cur + 1) % 3;
  return pattern.slice(0, index) + String(next) + pattern.slice(index + 1);
}

function setDigit(pattern: string, index: number, val: number): string {
  return pattern.slice(0, index) + String(val) + pattern.slice(index + 1);
}

function describePattern(pat: string): string {
  return pat
    .split("")
    .map((d) => STATE_NAMES[Number(d) ?? 0] ?? "Absent")
    .join(", ");
}

function treeModel(t: TreeMeta): LiveStrategy {
  if (t.group === "avg" || t.group === "hard") return "avg";
  if (t.group === "adv" || t.group === "adv-hard") return "minimax";
  if (t.file.includes(".greedy.")) return "greedy";
  if (t.file.includes(".weighted.")) return "weighted";
  if (t.file.includes(".top3.")) return "top3";
  if (t.file.includes(".uniform.")) return "uniform";
  if (t.file.includes(".p3.")) return "p3";
  return "weighted";
}

function isModelId(value: string | null): value is LiveStrategy {
  return MODELS.some((m) => m.id === value);
}

function getModelInfo(id: LiveStrategy): ModelInfo {
  return MODELS.find((m) => m.id === id) ?? MODELS[0]!;
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
  return (await res.json()) as T;
}

async function fetchWords(url: string): Promise<string[]> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
  const text = await res.text();
  return text
    .split(/\r?\n/)
    .map((w) => w.trim().toLowerCase())
    .filter((w) => w.length === 5);
}

async function mountWordle(root: HTMLElement): Promise<void> {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(RULES);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

  root.replaceChildren();
  const app = el("div", "ws");
  const loading = el("p", "ws-status", "Loading 2026 Wordle dictionaries…");
  app.append(loading);
  root.append(app);

  let manifest: Manifest;
  try {
    manifest = await fetchJson<Manifest>(`${DATA_ROOT}/manifest.json`);
  } catch {
    loading.textContent = "Could not load the solver manifest. Reload to try again.";
    return;
  }

  const wordCache = new Map<string, string[]>();
  const wordSetCache = new Map<string, Set<string>>();
  const treeCache = new Map<string, TreeFile>();

  async function loadDictWords(dictId: string): Promise<string[]> {
    const cached = wordCache.get(dictId);
    if (cached) return cached;
    const meta = manifest.dictionaries.find((d) => d.id === dictId);
    if (!meta) throw new Error(`Unknown dictionary ${dictId}`);
    const words = await fetchWords(`${DATA_ROOT}/${meta.file}`);
    wordCache.set(dictId, words);
    wordSetCache.set(dictId, new Set(words));
    return words;
  }

  async function loadAllGuesses(): Promise<string[]> {
    return loadDictWords("all-14855");
  }

  async function loadTree(meta: TreeMeta): Promise<TreeFile> {
    const cached = treeCache.get(meta.file);
    if (cached) return cached;
    const data = await fetchJson<TreeFile>(`${DATA_ROOT}/${meta.file}`);
    treeCache.set(meta.file, data);
    return data;
  }

  // State
  let activeDictId = "nyt-3209";
  let activeTreeMeta: TreeMeta | null = null;
  let hardMode = false;
  let strategy: LiveStrategy = "avg";
  let customError = "";
  let busyMessage = "";
  let steps: StepState[] = [];
  let sessionBelief: BayesBelief = createBayesBelief();

  function computeLiveBelief(): BayesBelief {
    const baseWords = wordCache.get(activeDictId);
    if (!baseWords) return sessionBelief;
    let b = sessionBelief;
    let cands: readonly string[] = baseWords;
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i]!;
      if (s.pattern === null || s.pattern === ALL_GREEN) break;
      b = updateBayesBelief(b, cands, s.guess, s.pattern);
      cands = filterCandidates(cands, s.guess, s.pattern);
    }
    return b;
  }

  function recommendedBayesStarter(dictId: string, useHard: boolean, belief: BayesBelief): string {
    if (belief.turns === 0) return dictId === "all-14855" ? "tares" : "layer";
    const post = bayesPosterior(belief);
    let top: AdversaryHypothesis = "uniform";
    for (const h of HYP_LABELS) {
      if (post[h.id] > post[top]) top = h.id;
    }
    if (post[top] < 0.55) return dictId === "all-14855" ? "serai" : "shunt";
    if (top === "uniform") return dictId === "all-14855" ? "wizzo" : "clamp";
    if (top === "greedy") return dictId === "all-14855" ? (useHard ? "chomp" : "aloes") : "layer";
    if (top === "weighted") return dictId === "all-14855" ? (useHard ? "chomp" : "lares") : useHard ? "alter" : "layer";
    if (top === "top3") return dictId === "all-14855" ? "tares" : "taler";
    return dictId === "all-14855" ? (useHard ? "cramp" : "salet") : "tarse";
  }

  const params = new URLSearchParams(window.location.search);
  const qDict = params.get("dict");
  if (qDict && manifest.dictionaries.some((d) => d.id === qDict)) {
    activeDictId = qDict;
  }
  const qWord = params.get("word")?.trim().toLowerCase() ?? "";
  const qGroup = params.get("group");
  const qModel = params.get("model");
  const qHard = params.get("hard");
  const qTree = params.get("tree");

  const panel = el("section", "ws-panel");
  const chainEl = el("div", "ws-chain");
  app.replaceChildren(panel, chainEl);

  function getDictMeta(id: string): DictionaryMeta {
    return manifest.dictionaries.find((d) => d.id === id) ?? manifest.dictionaries[0]!;
  }

  function matchingTrees(dictId: string, useHard: boolean, useModel: LiveStrategy): TreeMeta[] {
    return manifest.trees.filter(
      (t) => t.dict === dictId && t.hard === useHard && treeModel(t) === useModel,
    );
  }

  function updateUrl(): void {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("dict", activeDictId);
      url.searchParams.set("model", strategy);
      url.searchParams.set("hard", hardMode ? "1" : "0");
      const first = steps[0]?.guess;
      if (first) url.searchParams.set("word", first);
      else url.searchParams.delete("word");
      url.searchParams.delete("group");
      url.searchParams.delete("tree");
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history errors in restricted frames
    }
  }

  async function selectTree(meta: TreeMeta): Promise<void> {
    customError = "";
    busyMessage = `Loading ${meta.word.toUpperCase()} tree…`;
    render();
    try {
      const [, treeFile] = await Promise.all([loadDictWords(meta.dict), loadTree(meta)]);
      activeDictId = meta.dict;
      activeTreeMeta = meta;
      hardMode = meta.hard;
      strategy = treeModel(meta);
      steps = [
        {
          guess: meta.word,
          pattern: null,
          treeNode: treeFile.tree,
          overrideOpen: false,
          expandedOpts: false,
        },
      ];
      busyMessage = "";
      updateUrl();
      render();
    } catch {
      busyMessage = "Could not load that decision tree. Reload to try again.";
      render();
    }
  }

  async function startCustomWord(rawWord: string, useHard: boolean, useStrategy: LiveStrategy): Promise<void> {
    const word = rawWord.trim().toLowerCase();
    if (!/^[a-z]{5}$/.test(word)) {
      customError = "Enter a 5-letter English word.";
      render();
      return;
    }
    busyMessage = "Checking dictionary…";
    render();
    await Promise.all([loadAllGuesses(), loadDictWords(activeDictId)]);
    const allSet = wordSetCache.get("all-14855")!;
    if (!allSet.has(word)) {
      busyMessage = "";
      customError = `${word.toUpperCase()} is not in the 14,855-word NYT Wordle dictionary.`;
      render();
      return;
    }
    const exactMatch = matchingTrees(activeDictId, useHard, useStrategy).find((t) => t.word === word);
    if (exactMatch) {
      await selectTree(exactMatch);
      return;
    }
    customError = "";
    busyMessage = "";
    activeTreeMeta = null;
    hardMode = useHard;
    strategy = useStrategy;
    steps = [
      {
        guess: word,
        pattern: null,
        treeNode: null,
        overrideOpen: false,
        expandedOpts: false,
      },
    ];
    updateUrl();
    render();
  }

  async function selectConfig(dictId: string, useHard: boolean, useModel: LiveStrategy): Promise<void> {
    activeDictId = dictId;
    hardMode = useHard;
    strategy = useModel;
    customError = "";
    if (useModel === "bayes") {
      await startCustomWord(recommendedBayesStarter(dictId, useHard, sessionBelief), useHard, "bayes");
      return;
    }
    const trees = matchingTrees(dictId, useHard, useModel);
    if (trees.length > 0) {
      await selectTree(trees[0]!);
      return;
    }
    // No pre-computed tree for this exact (dict, hard, model) combo (e.g. 14,855 Hard + Size-weighted):
    // start seamlessly in live mode using the best starter for that dict + hard mode.
    const fallbackStarter =
      manifest.trees.find((t) => t.dict === dictId && t.hard === useHard)?.word ??
      (dictId === "all-14855" ? "tares" : "taler");
    await startCustomWord(fallbackStarter, useHard, useModel);
  }

  async function widenToAllWords(): Promise<void> {
    busyMessage = "Widening to all 14,855 NYT valid words…";
    render();
    await loadAllGuesses();
    activeDictId = "all-14855";
    activeTreeMeta = null;
    const preserved = steps.map((s) => ({ guess: s.guess, pattern: s.pattern }));
    steps = [];
    let cands = wordCache.get("all-14855")!;
    const allGuesses = cands;
    const history: { guess: string; pattern: string }[] = [];

    for (let i = 0; i < preserved.length; i++) {
      const st = preserved[i]!;
      steps.push({
        guess: st.guess,
        pattern: st.pattern,
        treeNode: null,
        overrideOpen: false,
        expandedOpts: false,
      });
      if (st.pattern !== null && st.pattern !== ALL_GREEN) {
        cands = filterCandidates(cands, st.guess, st.pattern);
        history.push({ guess: st.guess, pattern: st.pattern });
      } else {
        break;
      }
    }
    const last = steps[steps.length - 1];
    if (last && last.pattern !== null && last.pattern !== ALL_GREEN && cands.length > 0) {
      const allowed = hardMode ? filterHardAllowed(allGuesses, history) : allGuesses;
      const liveOpts =
        strategy === "bayes"
          ? { bayesWeights: bayesPosterior(computeLiveBelief()), remainingGuesses: Math.max(1, 4 - history.length) }
          : undefined;
      const next = rankLiveGuesses(cands, allowed, 1, strategy, liveOpts)[0];
      if (next) {
        steps.push({
          guess: next.guess,
          pattern: cands.length === 1 ? ALL_GREEN : null,
          treeNode: null,
          overrideOpen: false,
          expandedOpts: false,
        });
      }
    }
    busyMessage = "";
    updateUrl();
    render();
  }

  async function applyPatternAt(stepIndex: number, pattern: string): Promise<void> {
    const step = steps[stepIndex];
    if (!step) return;
    step.pattern = pattern;
    steps = steps.slice(0, stepIndex + 1);

    if (pattern === ALL_GREEN) {
      render();
      return;
    }

    const baseWords = await loadDictWords(activeDictId);
    let cands = baseWords;
    const history: { guess: string; pattern: string }[] = [];
    for (let i = 0; i <= stepIndex; i++) {
      const s = steps[i]!;
      if (s.pattern === null) break;
      cands = filterCandidates(cands, s.guess, s.pattern);
      history.push({ guess: s.guess, pattern: s.pattern });
    }

    if (cands.length === 0) {
      if (activeDictId !== "all-14855") {
        await loadAllGuesses();
      }
      render();
      return;
    }

    if (step.treeNode !== null && typeof step.treeNode !== "string") {
      const child = step.treeNode[1][pattern];
      if (child !== undefined) {
        const isLeaf = typeof child === "string";
        steps.push({
          guess: isLeaf ? child : child[0],
          pattern: isLeaf ? ALL_GREEN : null,
          treeNode: child,
          overrideOpen: false,
          expandedOpts: false,
        });
        render();
        return;
      }
    }

    if (cands.length === 1) {
      steps.push({
        guess: cands[0]!,
        pattern: ALL_GREEN,
        treeNode: null,
        overrideOpen: false,
        expandedOpts: false,
      });
      render();
      return;
    }

    const allGuesses = await loadAllGuesses();
    const allowed = hardMode ? filterHardAllowed(allGuesses, history) : allGuesses;
    const liveOpts =
      strategy === "bayes"
        ? { bayesWeights: bayesPosterior(computeLiveBelief()), remainingGuesses: Math.max(1, 4 - history.length) }
        : undefined;
    const best = rankLiveGuesses(cands, allowed, 1, strategy, liveOpts)[0];
    if (best) {
      steps.push({
        guess: best.guess,
        pattern: null,
        treeNode: null,
        overrideOpen: false,
        expandedOpts: false,
      });
    }
    render();
  }

  async function overrideStepWord(stepIndex: number, rawWord: string): Promise<string | null> {
    const word = rawWord.trim().toLowerCase();
    if (!/^[a-z]{5}$/.test(word)) return "Enter a 5-letter word.";
    await loadAllGuesses();
    if (!wordSetCache.get("all-14855")!.has(word)) {
      return `${word.toUpperCase()} is not in the 14,855-word NYT dictionary.`;
    }
    if (hardMode) {
      for (let i = 0; i < stepIndex; i++) {
        const prev = steps[i]!;
        if (prev.pattern && !hardCompatible(word, prev.guess, prev.pattern)) {
          return `${word.toUpperCase()} breaks Hard Mode from ${prev.guess.toUpperCase()}.`;
        }
      }
    }
    if (stepIndex === 0) {
      await startCustomWord(word, hardMode, strategy);
      return null;
    }
    activeTreeMeta = null;
    steps = steps.slice(0, stepIndex + 1);
    steps[stepIndex] = {
      guess: word,
      pattern: null,
      treeNode: null,
      overrideOpen: false,
      expandedOpts: false,
    };
    render();
    return null;
  }

  function starterStat(t: TreeMeta): string {
    const m = treeModel(t);
    if (m === "avg") return `${t.avg.toFixed(2)} avg`;
    if (m === "minimax") return `max ${t.maxDepth} (${t.counts[t.maxDepth - 1] ?? 0})`;
    if (m === "greedy") return t.dict === "all-14855" ? `5 greedy` : `4 greedy`;
    if (typeof t.p4 === "number") return `${(t.p4 * 100).toFixed(t.p4 >= 0.99 ? 2 : 1)}% ≤4`;
    if ((m === "uniform" || m === "weighted") && typeof t.stochExp === "number") return `${t.stochExp.toFixed(2)} exp`;
    if (m === "p3") {
      const p3 = (((t.counts[0] ?? 0) + (t.counts[1] ?? 0) + (t.counts[2] ?? 0)) / t.words) * 100;
      return `${p3.toFixed(1)}% ≤3`;
    }
    return `max ${t.maxDepth} · ${t.avg.toFixed(2)}`;
  }

  function renderPanel(): void {
    const head = el("div", "ws-head");

    // 1. Dictionary selector
    const dictSec = el("div", "ws-section");
    dictSec.append(el("div", "ws-section-label", "Dictionary"));
    const dictBar = el("div", "ws-bar");
    for (const d of manifest.dictionaries) {
      const b = btn(`${d.label} (${d.words.toLocaleString("en-US")})`);
      b.dataset.active = String(d.id === activeDictId);
      b.addEventListener("click", () => {
        if (d.id !== activeDictId) void selectConfig(d.id, hardMode, strategy);
      });
      dictBar.append(b);
    }
    dictSec.append(dictBar);
    const dm = getDictMeta(activeDictId);
    const diffText =
      dm.id === "nyt-3209"
        ? " · +894 answers over Jonathan Olson’s 2022 list"
        : dm.id === "all-14855"
          ? " · every NYT-accepted 5-letter word can be the answer"
          : "";
    dictSec.append(
      el(
        "p",
        "ws-note",
        `${dm.note} (${dm.words.toLocaleString("en-US")} answers, ${manifest.guesses.toLocaleString("en-US")} valid guesses${diffText}.)`,
      ),
    );
    head.append(dictSec);

    // 2. Rules + Adversary / Randomness toggles
    const modeSec = el("div", "ws-section");
    modeSec.append(el("div", "ws-section-label", "Rules & adversary randomness"));
    const modeBar = el("div", "ws-bar");

    const normalBtn = btn("Normal");
    normalBtn.dataset.active = String(!hardMode);
    normalBtn.addEventListener("click", () => {
      if (hardMode) void selectConfig(activeDictId, false, strategy);
    });
    const hardBtn = btn("Hard mode");
    hardBtn.dataset.active = String(hardMode);
    hardBtn.addEventListener("click", () => {
      if (!hardMode) void selectConfig(activeDictId, true, strategy);
    });
    modeBar.append(normalBtn, hardBtn);

    for (const m of MODELS) {
      const mb = btn(m.label);
      mb.dataset.active = String(strategy === m.id);
      mb.title = m.desc;
      mb.addEventListener("click", () => {
        if (strategy !== m.id || activeTreeMeta === null) {
          void selectConfig(activeDictId, hardMode, m.id);
        }
      });
      modeBar.append(mb);
    }
    modeSec.append(modeBar);

    const activeInfo = getModelInfo(strategy);
    const trees = matchingTrees(activeDictId, hardMode, strategy);
    const liveHint =
      strategy !== "bayes" && trees.length === 0
        ? " Using live in-browser solver for this combination."
        : "";
    modeSec.append(el("p", "ws-note", `${activeInfo.desc}${liveHint}`));

    if (strategy === "bayes") {
      const liveBelief = computeLiveBelief();
      const post = bayesPosterior(liveBelief);
      let leadId: AdversaryHypothesis = "uniform";
      for (const h of HYP_LABELS) {
        if (post[h.id] > post[leadId]) leadId = h.id;
      }
      const box = el("div", "ws-bayes");
      const top = el("div", "ws-bayes-top");
      const titleText =
        liveBelief.turns === 0
          ? "Live adversary belief (uniform prior — enter tile colours to calibrate)"
          : `Live adversary belief (${liveBelief.turns} turn${liveBelief.turns === 1 ? "" : "s"} observed locally)`;
      top.append(el("div", "ws-bayes-title", titleText));
      const actions = el("div", "ws-bar");
      const nextGameBtn = btn("New game (keep belief)");
      nextGameBtn.addEventListener("click", () => {
        const committed = computeLiveBelief();
        sessionBelief = {
          logL: { ...committed.logL },
          turns: committed.turns,
          games: committed.games + (committed.turns > sessionBelief.turns ? 1 : 0),
        };
        const nextStarter = recommendedBayesStarter(activeDictId, hardMode, sessionBelief);
        void startCustomWord(nextStarter, hardMode, "bayes");
      });
      const resetBeliefBtn = btn("Reset belief");
      resetBeliefBtn.addEventListener("click", () => {
        sessionBelief = createBayesBelief();
        const nextStarter = recommendedBayesStarter(activeDictId, hardMode, sessionBelief);
        void startCustomWord(nextStarter, hardMode, "bayes");
      });
      actions.append(nextGameBtn, resetBeliefBtn);
      top.append(actions);
      box.append(top);

      const pills = el("div", "ws-bayes-pills");
      for (const h of HYP_LABELS) {
        const pct = post[h.id] * 100;
        const pctStr = pct > 0 && pct < 0.5 ? "<1%" : `${pct.toFixed(0)}%`;
        const pill = el("span", "ws-bayes-pill", `${h.label}: ${pctStr}`);
        pill.dataset.lead = String(liveBelief.turns > 0 && h.id === leadId);
        pills.append(pill);
      }
      box.append(pills);
      modeSec.append(box);
    }
    head.append(modeSec);

    // 3. Matching pre-computed starters + custom word
    const startSec = el("div", "ws-section");
    if (strategy === "bayes") {
      startSec.append(
        el(
          "div",
          "ws-section-label",
          `Diagnostic & adaptive starters (${hardMode ? "Hard" : "Normal"} · Adaptive Bayes)`,
        ),
      );
      const probeList: readonly { word: string; note: string }[] =
        activeDictId === "all-14855"
          ? [
              { word: "tares", note: "balanced" },
              { word: "serai", note: "KL probe" },
              { word: "wizzo", note: "α=0 sniper" },
              { word: "lares", note: "|B|² opt" },
              { word: "chomp", note: "hard safe" },
              { word: "salet", note: "linear |B|" },
            ]
          : [
              { word: "layer", note: "best all-round" },
              { word: "shunt", note: "KL α-probe" },
              { word: "clamp", note: "99.96% α=0" },
              { word: "jambu", note: "40% in 2 (α=0)" },
              { word: "taler", note: "max 5 / |B|²" },
              { word: "solus", note: "dict probe" },
            ];
      const list = el("div", "ws-starter-list");
      for (const p of probeList) {
        const sb = el("button", "ws-starter");
        sb.type = "button";
        sb.dataset.active = String(steps[0]?.guess === p.word);
        sb.append(el("span", "ws-starter-word", p.word), el("span", "ws-starter-stat", p.note));
        sb.addEventListener("click", () => {
          void startCustomWord(p.word, hardMode, "bayes");
        });
        list.append(sb);
      }
      startSec.append(list);
    } else if (trees.length > 0) {
      startSec.append(
        el(
          "div",
          "ws-section-label",
          `Pre-computed starters (${hardMode ? "Hard" : "Normal"} · ${activeInfo.label})`,
        ),
      );
      const list = el("div", "ws-starter-list");
      for (const t of trees) {
        const sb = el("button", "ws-starter");
        sb.type = "button";
        sb.dataset.active = String(activeTreeMeta !== null && activeTreeMeta.file === t.file);
        sb.title = `${t.word.toUpperCase()}: max ${t.maxDepth} (${t.counts[t.maxDepth - 1] ?? 0} worst-case words), ${t.avg.toFixed(4)} avg, dist ${t.counts.join("/")}`;
        sb.append(
          el("span", "ws-starter-word", t.word),
          el("span", "ws-starter-stat", starterStat(t)),
        );
        sb.addEventListener("click", () => {
          void selectTree(t);
        });
        list.append(sb);
      }
      startSec.append(list);
    }

    const customForm = el("form", "ws-custom");
    const customLabel = el("label", "", "Or start with any word:");
    const inputId = "ws-custom-start";
    customLabel.htmlFor = inputId;
    const input = el("input");
    input.id = inputId;
    input.type = "text";
    input.maxLength = 5;
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = "ADIEU";
    if (!activeTreeMeta && steps[0]) input.value = steps[0].guess.toUpperCase();

    const goBtn = btn("Use word");
    goBtn.type = "submit";
    customForm.addEventListener("submit", (e) => {
      e.preventDefault();
      void startCustomWord(input.value, hardMode, strategy);
    });
    customForm.append(customLabel, input, goBtn);
    if (customError !== "") {
      customForm.append(el("div", "ws-custom-err", customError));
    }
    startSec.append(customForm);
    head.append(startSec);

    // 4. Legend
    const legend = el("div", "ws-legend");
    for (let s = 0; s < 3; s++) {
      const item = el("span", "ws-legend-item");
      const sw = el("span", "ws-swatch");
      sw.dataset.s = String(s);
      item.append(sw, document.createTextNode(`${STATE_NAMES[s]} (${s})`));
      legend.append(item);
    }
    const worstItem = el("span", "ws-legend-item");
    worstItem.append(el("span", "ws-swatch-worst"), document.createTextNode("Worst-case branch"));
    legend.append(worstItem);
    head.append(legend);

    panel.replaceChildren(head);
  }

  function renderChain(): void {
    chainEl.replaceChildren();
    if (busyMessage !== "") {
      chainEl.append(el("p", "ws-status", busyMessage));
      return;
    }
    const baseWords = wordCache.get(activeDictId);
    if (!baseWords || steps.length === 0) return;

    const advMode = strategy !== "avg";
    const modelLabel = getModelInfo(strategy).label.toLowerCase();
    let candidates = baseWords;
    const history: { guess: string; pattern: string }[] = [];

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i]!;
      const stepCandidates = candidates;
      const isSolvedLeaf =
        (step.treeNode !== null && typeof step.treeNode === "string") ||
        (stepCandidates.length === 1 && stepCandidates[0] === step.guess);
      const isSolvedNow = step.pattern === ALL_GREEN || isSolvedLeaf;

      const card = el("section", "ws-step");
      card.dataset.solved = String(isSolvedNow);

      const top = el("div", "ws-step-top");
      const tags: string[] = [];
      if (advMode) tags.push(modelLabel);
      if (hardMode) tags.push("hard mode");
      if (step.treeNode === null) tags.push("live");
      const suffix = tags.length > 0 ? ` · ${tags.join(" · ")}` : "";
      const labelText = isSolvedNow
        ? `Solved in ${i + 1}${suffix}`
        : `Guess ${i + 1}${suffix}`;
      top.append(el("div", "ws-step-label", labelText));

      const actions = el("div", "ws-step-actions");
      if (!isSolvedLeaf) {
        const changeBtn = el("button", "ws-link-btn", step.overrideOpen ? "Cancel" : "Change word");
        changeBtn.type = "button";
        changeBtn.addEventListener("click", () => {
          step.overrideOpen = !step.overrideOpen;
          renderChain();
        });
        actions.append(changeBtn);
      }
      if (i === 0 && (step.pattern !== null || steps.length > 1)) {
        const resetBtn = el("button", "ws-link-btn", "Reset");
        resetBtn.type = "button";
        resetBtn.addEventListener("click", () => {
          steps = [
            {
              guess: step.guess,
              pattern: null,
              treeNode: step.treeNode,
              overrideOpen: false,
              expandedOpts: false,
            },
          ];
          renderChain();
        });
        actions.append(resetBtn);
      }
      top.append(actions);
      card.append(top);

      if (step.overrideOpen) {
        const ovForm = el("form", "ws-override");
        const ovInput = el("input");
        ovInput.type = "text";
        ovInput.maxLength = 5;
        ovInput.autocomplete = "off";
        ovInput.spellcheck = false;
        ovInput.value = step.guess.toUpperCase();
        ovInput.setAttribute("aria-label", `Word for guess ${i + 1}`);
        const ovBtn = btn("Set word");
        ovBtn.type = "submit";
        const ovErr = el("span", "ws-custom-err");
        ovForm.addEventListener("submit", (e) => {
          e.preventDefault();
          void overrideStepWord(i, ovInput.value).then((err) => {
            if (err) ovErr.textContent = err;
          });
        });
        ovForm.append(ovInput, ovBtn, ovErr);
        card.append(ovForm);
      }

      const displayPattern = isSolvedLeaf ? ALL_GREEN : (step.pattern ?? "00000");
      const tilesRow = el("div", "ws-tiles");
      for (let pos = 0; pos < 5; pos++) {
        const ch = step.guess[pos] ?? "";
        const digit = displayPattern[pos] ?? "0";
        const tile = el("button", "ws-tile", ch);
        tile.type = "button";
        tile.dataset.s = digit;
        tile.dataset.locked = String(isSolvedLeaf);
        tile.setAttribute(
          "aria-label",
          `Letter ${pos + 1}: ${ch.toUpperCase()}, ${STATE_NAMES[Number(digit)] ?? "Absent"}${isSolvedLeaf ? "" : ". Click to cycle colour."}`,
        );
        if (!isSolvedLeaf) {
          tile.addEventListener("click", () => {
            const base = step.pattern ?? "00000";
            void applyPatternAt(i, cycleDigit(base, pos));
          });
          tile.addEventListener("keydown", (e) => {
            const key = e.key.toLowerCase();
            let val: number | null = null;
            if (key === "0" || key === "b") val = 0;
            else if (key === "1" || key === "y") val = 1;
            else if (key === "2" || key === "g") val = 2;
            if (val !== null) {
              e.preventDefault();
              const base = step.pattern ?? "00000";
              void applyPatternAt(i, setDigit(base, pos, val));
              const nextTile = tilesRow.children[pos + 1] as HTMLElement | undefined;
              nextTile?.focus();
            }
          });
        }
        tilesRow.append(tile);
      }
      card.append(tilesRow);

      const partitions = partitionWords(stepCandidates, step.guess);
      const sortedPatterns = [...partitions.keys()].sort();
      let worstPatterns = new Set<string>();

      if (isSolvedLeaf) {
        card.append(el("div", "ws-stats", `Solved — ${step.guess.toUpperCase()} is the only remaining match.`));
      } else if (step.treeNode !== null) {
        const st = computeSubtreeStats(step.treeNode, stepCandidates);
        worstPatterns = st.worstPatterns;
        const avgLabel = i === 0 ? "total avg" : "avg left";
        if (advMode) {
          card.append(
            el(
              "div",
              "ws-stats",
              `max ${st.maxDepth} ${i === 0 ? "worst case" : "left"} (${st.worstCount.toLocaleString("en-US")} at depth ${st.maxDepth}) · ${st.avg.toFixed(2)} ${avgLabel} · ${stepCandidates.length.toLocaleString("en-US")} words · ${sortedPatterns.length} colourings`,
            ),
          );
        } else {
          card.append(
            el(
              "div",
              "ws-stats",
              `${st.avg.toFixed(2)} ${avgLabel} · ${stepCandidates.length.toLocaleString("en-US")} words · ${sortedPatterns.length} colourings · max ${st.maxDepth}`,
            ),
          );
        }
      } else {
        let maxB = 0;
        for (const [pat, list] of partitions) {
          if (pat !== ALL_GREEN && list.length > maxB) maxB = list.length;
        }
        for (const [pat, list] of partitions) {
          if (pat !== ALL_GREEN && list.length === maxB) worstPatterns.add(pat);
        }
        card.append(
          el(
            "div",
            "ws-stats",
            `${stepCandidates.length.toLocaleString("en-US")} remaining words · ${sortedPatterns.length} colourings · largest bucket ${maxB.toLocaleString("en-US")}`,
          ),
        );
      }

      if (!isSolvedLeaf && step.pattern === null) {
        card.append(
          el(
            "div",
            "ws-hint",
            "Click the tiles above to match your Wordle result, or pick a colouring below.",
          ),
        );
      }

      if (!isSolvedLeaf && sortedPatterns.length > 0) {
        const optsWrap = el("div", "ws-opts-wrap");
        const optsGrid = el("div", "ws-opts");
        const limit = step.expandedOpts || sortedPatterns.length <= 72 ? sortedPatterns.length : 54;
        const treeChildren =
          step.treeNode !== null && typeof step.treeNode !== "string" ? step.treeNode[1] : null;

        for (let pIdx = 0; pIdx < limit; pIdx++) {
          const pat = sortedPatterns[pIdx]!;
          const bucket = partitions.get(pat) ?? [];
          const opt = el("button", "ws-opt");
          opt.type = "button";
          opt.dataset.active = String(step.pattern === pat);
          const isWorst = pat !== ALL_GREEN && worstPatterns.has(pat);
          if (isWorst) opt.dataset.worst = "true";

          let nextLabel = "";
          if (pat === ALL_GREEN) {
            nextLabel = " → solved";
          } else if (treeChildren && treeChildren[pat] !== undefined) {
            const child = treeChildren[pat]!;
            const nextWord = typeof child === "string" ? child : child[0];
            nextLabel = ` → ${nextWord.toUpperCase()}`;
          } else if (bucket.length === 1) {
            nextLabel = ` → ${bucket[0]!.toUpperCase()}`;
          }
          const worstSuffix = isWorst ? " · worst-case branch" : "";
          const summary = `${describePattern(pat)} · ${bucket.length} ${bucket.length === 1 ? "word" : "words"}${nextLabel}${worstSuffix}`;
          opt.title = summary;
          opt.setAttribute("aria-label", summary);

          for (let k = 0; k < 5; k++) {
            const pip = el("span", "ws-pip");
            pip.dataset.s = pat[k] ?? "0";
            opt.append(pip);
          }
          opt.addEventListener("click", () => {
            void applyPatternAt(i, pat);
          });
          optsGrid.append(opt);
        }
        optsWrap.append(optsGrid);

        if (sortedPatterns.length > 72) {
          const toggle = el(
            "button",
            "ws-link-btn ws-opts-more",
            step.expandedOpts
              ? "Show fewer colourings"
              : `Show all ${sortedPatterns.length} colourings`,
          );
          toggle.type = "button";
          toggle.addEventListener("click", () => {
            step.expandedOpts = !step.expandedOpts;
            renderChain();
          });
          optsWrap.append(toggle);
        }
        card.append(optsWrap);
      }

      if (!isSolvedLeaf && stepCandidates.length > 1) {
        if (stepCandidates.length <= MAX_INLINE_WORDS) {
          const wordsBox = el("div", "ws-words");
          for (const w of stepCandidates) {
            const chip = el("button", "ws-word-chip", w);
            chip.type = "button";
            chip.title = `Guess ${w.toUpperCase()}`;
            chip.addEventListener("click", () => {
              void overrideStepWord(i, w);
            });
            wordsBox.append(chip);
          }
          card.append(wordsBox);
        } else {
          const drawer = el("details", "ws-drawer");
          const sum = el(
            "summary",
            "",
            `Remaining words (${stepCandidates.length.toLocaleString("en-US")})`,
          );
          const body = el("div", "ws-drawer-body");
          const wordsBox = el("div", "ws-words");
          const shown = stepCandidates.slice(0, MAX_DRAWER_WORDS);
          for (const w of shown) {
            const chip = el("button", "ws-word-chip", w);
            chip.type = "button";
            chip.addEventListener("click", () => {
              void overrideStepWord(i, w);
            });
            wordsBox.append(chip);
          }
          body.append(wordsBox);
          if (stepCandidates.length > MAX_DRAWER_WORDS) {
            body.append(
              el(
                "p",
                "ws-hint",
                `Showing first ${MAX_DRAWER_WORDS} of ${stepCandidates.length.toLocaleString("en-US")} words.`,
              ),
            );
          }
          drawer.append(sum, body);
          card.append(drawer);
        }
      }

      chainEl.append(card);

      if (step.pattern !== null && step.pattern !== ALL_GREEN) {
        candidates = filterCandidates(stepCandidates, step.guess, step.pattern);
        history.push({ guess: step.guess, pattern: step.pattern });

        if (candidates.length === 0) {
          const dead = el("div", "ws-deadend");
          const allWords = wordCache.get("all-14855");
          let widerCount = 0;
          if (activeDictId !== "all-14855" && allWords) {
            let wider = allWords;
            for (const h of history) wider = filterCandidates(wider, h.guess, h.pattern);
            widerCount = wider.length;
          }
          if (widerCount > 0) {
            dead.append(
              el(
                "p",
                "",
                `No match in ${getDictMeta(activeDictId).label} (${getDictMeta(activeDictId).words.toLocaleString("en-US")} words), but ${widerCount.toLocaleString("en-US")} ${widerCount === 1 ? "word matches" : "words match"} in all 14,855 NYT valid words.`,
              ),
            );
            const widenBtn = btn(`Widen to all 14,855 NYT words (${widerCount})`);
            widenBtn.addEventListener("click", () => {
              void widenToAllWords();
            });
            dead.append(widenBtn);
          } else {
            dead.append(
              el(
                "p",
                "",
                "No word in the 14,855-word NYT dictionary matches these tile colours. Check the colours above.",
              ),
            );
          }
          chainEl.append(dead);
          break;
        }
      } else {
        break;
      }
    }
  }

  function render(): void {
    renderPanel();
    renderChain();
  }

  // Resolve initial state from URL params (?dict=...&model=...&hard=1&word=... or legacy ?group=...)
  if (qTree) {
    const byFile = manifest.trees.find((t) => t.file === qTree);
    if (byFile) {
      await selectTree(byFile);
      return;
    }
  }

  let initHard = qHard === "1" || qHard === "true" || qGroup === "hard" || qGroup === "adv-hard" || qGroup === "luck-hard";
  let initModel: LiveStrategy = "avg";
  if (isModelId(qModel)) {
    initModel = qModel;
  } else if (qGroup === "adv" || qGroup === "adv-hard") {
    initModel = "minimax";
  } else if (qGroup === "luck" || qGroup === "luck-hard") {
    initModel = "weighted";
  }

  if (qWord) {
    const exact = matchingTrees(activeDictId, initHard, initModel).find((t) => t.word === qWord);
    if (exact) {
      await selectTree(exact);
    } else {
      await startCustomWord(qWord, initHard, initModel);
    }
  } else {
    await selectConfig(activeDictId, initHard, initModel);
  }
}

const root = document.getElementById("wordle-solver");
if (root !== null) {
  void mountWordle(root);
}
