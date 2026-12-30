import type { Example, Field, Fields, StateOf } from "../kit/kit.ts";
import { assertPackBlob, assertShape, type Shape } from "../kit/parse.ts";
import type { ConceptsPack, CorePack, CoreRow, Dataset, DetailPack, PopularityPack } from "./types.ts";

type Rel = CorePack["relations"][number];
interface Agg { v: number | null, lo: number, hi: number, missing: string[] }
interface Interest { kind: "cat" | "arch" | "grp", idx: number, id: string }
interface Comps { value: number[], relevance: number[], accessibility: number[], future_access: number[], effort_fit: number[] }
interface Learn { i: number, p: number | null, lo: number, hi: number, key: number, comps: Comps, band: string | undefined, shifted: number | null, later: number[], missingPre: number[] }
interface Ctx { agg: Agg[], grp: number, arch: number, cat: number, acat: number, known: Record<string, number>, words: string[], learn: Map<number, Learn> }
function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function sumOf(list: number[]): number {
  assert(list.length >= 0, "the list has a length");
  assert(Array.isArray(list), "the values are a list");
  let total = 0;
  for (const x of list) total += x;
  assert(!Number.isNaN(total), "the sum is a number");
  return total;
}

interface Slot {
  core?: CorePack | null;
  detail?: DetailPack | null;
  concepts?: ConceptsPack | null;
  popularity?: PopularityPack | null;
  index?: Index;
  cindex?: CIndex;
  [name: string]: unknown;
}

const SLUG = "theorem-explorer";
const SCHEMA_VERSION = 1;
const PROFILE_SCHEMA = "te-profile/1";
const EXPORT_SCHEMA = "te-export/1";
const LEARN_RULE = "te-learn/1";

const COMPONENTS = ["eff", "res", "pra", "rea", "hyp", "pro", "app"];
const COMPONENT_NAMES = ["Effectiveness", "Research influence", "Practical impact", "Reach", "Low hypothesis burden", "Proof simplicity", "Application simplicity"];
const PRESETS = { balanced: [25, 25, 20, 15, 5, 5, 5], practitioner: [25, 10, 35, 15, 5, 2, 8], researcher: [25, 35, 10, 15, 5, 7, 3] };
const LEVELS = ["school", "undergrad", "graduate", "research"];
const LEVEL_NAMES = ["school", "undergraduate", "graduate", "research"];
const DEPTHS = ["understand", "apply", "prove"];
const BANDS = ["under 1 hour", "hours", "days", "weeks", "months"];
const RESULT_TYPES = ["theorem", "lemma", "inequality", "identity", "principle", "formula", "criterion", "conjecture-proved", "construction", "classification", "other-result"];
const VIEWS = ["learn", "catalog", "concepts", "compare", "connections", "tree", "fields", "popularity", "about"];
const CASES = ["tail-binomial", "existence-ksat", "union-three", "euler-genus-two"];
const SOURCES = ["any", "mathlib", "wikidata", "wikipedia", "nlab", "theoremsearch", "theoremgraph", "freek100", "overview", "undergrad", "curated", "arxiv"];
const ATLAS_ROLES = ["lodestar", "working_hub", "concrete_anchor", "landmark", "infrastructure", "archive"] as const;
const ATLAS_ROLE_NAMES: Record<string, string> = {
  lodestar: "Lodestar",
  working_hub: "Working Hub",
  concrete_anchor: "Concrete Anchor",
  landmark: "Destination Landmark",
  infrastructure: "Background Infrastructure",
  archive: "Corollary / Archive",
};
const ATLAS_LADDERS = [
  "Analysis & PDE",
  "Functional Analysis, Spectral Theory & Optimization",
  "Probability, Statistics & Dynamics",
  "Geometry & Topology",
  "Algebra & Representation Theory",
  "Algebraic Geometry",
  "Number Theory",
  "Combinatorics & Information",
  "Logic & Category Theory",
] as const;
const ATLAS_SUBFIELDS_BY_AREA: Record<string, readonly string[]> = {
  "Analysis & PDE": [
    "PDE, Sobolev & Regularity",
    "Fluid Mechanics, Continuum Mechanics & Inverse Problems",
    "Ordinary Differential Equations, Integral Equations & Approximation Theory",
    "Harmonic & Fourier Analysis",
    "Measure Theory & Geometric Measure Theory",
    "Complex Analysis & Several Complex Variables",
    "Special Functions & Asymptotic Analysis",
    "Numerical Analysis & Scientific Computing",
  ],
  "Functional Analysis, Spectral Theory & Optimization": [
    "Banach/Hilbert Spaces & Spectral Theory",
    "Operator Algebras & Noncommutative Geometry",
    "Convex Optimization, Operations Research & Duality",
    "Control Theory, Systems & Calculus of Variations",
    "Quantum Information & Quantum Foundations",
    "Integrable Systems, General Relativity & Statistical Mechanics",
  ],
  "Probability, Statistics & Dynamics": [
    "Concentration, Empirical Processes & High-Dim Probability",
    "Mathematical Statistics, Causal Inference & Econometrics",
    "Time Series, Survival Analysis & Information Geometry",
    "Machine Learning Theory, Reinforcement Learning & Computational Statistics",
    "Stochastic Calculus, Martingales & Random Matrices",
    "Percolation, SLE, SPDEs & Interacting Particle Systems",
    "Ergodic Theory & Dynamical Systems",
    "Complex Dynamics, Teichmuller Theory & Billiards",
    "Mathematical Biology, Epidemiology & Chemical Networks",
  ],
  "Geometry & Topology": [
    "Index Theory & Global Analysis",
    "Riemannian, Sub-Riemannian & Symplectic Geometry",
    "Convex, Discrete & Metric Geometry",
    "Projective, Incidence, Finite Geometry & Buildings",
    "Computational Geometry & Topological Data Analysis",
    "Algebraic Topology",
    "Algebraic K-Theory, Motivic & Cyclic Homology",
    "Differential Topology, Surgery & Foliations",
    "Low-Dimensional & Geometric Topology",
    "General Topology & Dimension Theory",
  ],
  "Algebra & Representation Theory": [
    "Group Theory, Semigroups & Geometric Group Theory",
    "Commutative, Noncommutative & Homological Algebra",
    "Multilinear Algebra, Matrix Analysis & Tensor Theory",
    "Order Theory, Lattice Theory & Universal Algebra",
    "Lie Theory & Representation Theory",
    "Quantum Algebra, Hopf Algebras & Tensor Categories",
  ],
  "Algebraic Geometry": [
    "Schemes, Sheaves & Etale / Prismatic Cohomology",
    "Hodge Theory & Complex Algebraic Geometry",
    "Birational Geometry, Curves, Surfaces & Special Varieties",
    "Moduli Spaces, Stacks, GIT & Derived Algebraic Geometry",
    "Intersection Theory, Algebraic Cycles & Enumerative Geometry",
    "Abelian Varieties, Algebraic Groups & Non-Archimedean / Anabelian Geometry",
    "Real Algebraic, Tropical Geometry & Singularity Theory",
  ],
  "Number Theory": [
    "Analytic Number Theory, Sieves & L-Functions",
    "Automorphic Forms, Shimura Varieties & Langlands Program",
    "Algebraic Number Theory, Class Field Theory & Iwasawa Theory",
    "Arithmetic Geometry, Elliptic Curves & p-adic Hodge Theory",
    "Diophantine Approximation, Transcendence & Additive Number Theory",
  ],
  "Combinatorics & Information": [
    "Additive, Extremal & Probabilistic Combinatorics",
    "Design Theory, Hypergraphs & Extremal Set Theory",
    "Algebraic Combinatorics, Matroids & Polytopes",
    "Graph Theory & Combinatorial Optimization",
    "Algorithms, Data Structures & Distributed Computing",
    "Cryptography, Coding Theory & Signal Processing",
    "Information Theory & Computational Complexity",
    "Game Theory, Mathematical Economics & Finance",
  ],
  "Logic & Category Theory": [
    "Category Theory & Homotopical Algebra",
    "Model Theory & Proof Theory",
    "Set Theory, Descriptive Set Theory & Computability",
    "Type Theory, Formal Verification & Logic in CS",
  ],
};
const ATLAS_SUBFIELDS = Object.values(ATLAS_SUBFIELDS_BY_AREA).flat();
const ATLAS_PART_NAMES: Record<number, string> = {
  1: "Part I: Apex Research Spine",
  2: "Part II: Core Working Engines & Twin Pairs",
  3: "Part III: Domain Specialist Library",
  4: "Part IV: Destination Landmarks",
  5: "Part V: Background Infrastructure",
  6: "Part VI: Classical Corollaries & Archive",
};
const SORTS = ["leverage", "atlas_rank", "ts_papers", "score", "learn", "lo", "hi", "name", ...COMPONENTS, "level", "statement", "proof", "dependents", "uses", "year"];
const COLUMNS = ["atlas_rank", "reviewed", "type", "role", "ladder", "subfield", "leverage", "twin", "ts_papers", "score", "interval", ...COMPONENTS, "conf", "formal", "level", "effort", "statement", "proof", "dependents", "uses", "year", "fields"];
const DEFAULT_COLUMNS = "atlas_rank,reviewed,role,ladder,subfield,leverage,twin,ts_papers,score,eff,res,pra,rea,conf,formal,level";
const NO_YEAR = 2100;

const CONCEPT_COMPONENTS = ["uni", "res", "pra", "rea", "lpb", "exa", "cmp"];
const CONCEPT_COMPONENT_NAMES = ["Unifying power", "Research influence", "Practical impact", "Reach", "Low prerequisite burden", "Example accessibility", "Computability"];
const CONCEPT_PRESETS = { balanced: [25, 25, 20, 15, 5, 5, 5], practitioner: [20, 10, 35, 15, 5, 5, 10], researcher: [25, 35, 10, 15, 5, 7, 3] };
const CONCEPT_SORTS = ["score", "lo", "hi", "name", "papers", "results", "backlinks", "files", "level", ...CONCEPT_COMPONENTS];
const CONCEPT_KINDS = ["structure", "space", "object", "map", "property", "construction", "invariant", "number-system", "logic", "relation", "other"];

const PER = 10000;

const LIFT_MIN = 20;

const LEARN_WEIGHTS = { value: 0.35, relevance: 0.25, accessibility: 0.15, future_access: 0.15, effort_fit: 0.1 };

function learnRules() {
  return {
    version: LEARN_RULE,
    weights: LEARN_WEIGHTS,
    formula: "learning_priority = 100 * (0.35 value + 0.25 relevance + 0.15 accessibility + 0.15 future_access + 0.10 effort_fit)",
    value: "The aggregate score under the selected weights, divided by 100. If the aggregate is unknown, value is the score interval divided by 100.",
    relevance: "With no interests (the baseline profile), relevance is 1 for every result. Otherwise it is the best match between the interests and the result's theorem and application categories: the same category 1, the same archive 0.5, the same group 0.25, else 0. An interest that names an archive or a group matches every category in it with 1. A result with no category has unknown relevance (0 to 1).",
    accessibility: "The fraction of the result's prerequisite results that the reader marks as known (at any depth). A result with no recorded prerequisite result has accessibility 1. Prerequisite concepts that are not catalog results are shown, but not counted.",
    future_access: "For each result that the reader does not know, if exactly one of its prerequisite results is unknown, that prerequisite gains the later result's relevance (unknown relevance counts 0). The total is divided by the largest total in the catalog. 0 when no result gains anything.",
    effort_fit: "The judged effort band at the selected depth goes up by one band for each reader level that the result needs above the selected reader level (maximum band 5). Fit is 1 when the band is at most the study budget, else 1 - 0.5 x (band - budget), not below 0. The band x (the depth does not apply) gives an unknown fit.",
    bands: "1 under 1 hour, 2 hours, 3 days, 4 weeks, 5 months: judged bands for a reader at the result's needed level, not measured study times.",
    missing: "An unknown component makes the priority incomplete. The page shows its interval (the unknown components at 0 and at 1) and sorts it by the lower end.",
    known: "A result known at the selected depth or deeper is not recommended. A result known only at a lower depth stays, so a reader can study it more deeply.",
    paths: "A prerequisite path follows the judged prerequisite edges back from the selected result and stops at known results. An edge is supported when an extracted formal reference joins the same two results, else it is a judged (uncertain) edge. A cycle is reported, never broken silently. A path is not a guaranteed curriculum and gives no minimum study time.",
  };
}

const LEARN_RULES = learnRules();

function relPhrases() {
  return {
    "proof-dependency": ["uses in its formal proof", "is used in the formal proof of"],
    "signature-reference": ["uses in its formal statement", "is used in the formal statement of"],
    prerequisite: ["needs first", "is a prerequisite of"],
    "special-case": ["is a special case of", "has as a special case"],
    generalization: ["generalizes", "is generalized by"],
    consequence: ["is a consequence of", "has as a consequence"],
    equivalent: ["is equivalent to", "is equivalent to"],
    "similar-problem": ["addresses a similar problem to", "addresses a similar problem to"],
    "research-influence": ["influenced", "was influenced by"],
    "shared-application": ["is applied in the same paper as", "is applied in the same paper as"],
    "documentation-link": ["links (nLab) to", "is linked (nLab) from"],
    "candidate-identity": ["is possibly the same result as", "is possibly the same result as"],
  } as Record<string, [string, string]>;
}

const REL_PHRASES = relPhrases();
const REL_ORDER = Object.keys(REL_PHRASES);

const SEARCH_HELP = "Search is offline substring matching. Each word must occur in the result's name, aliases, identifier, key concepts, Lean declaration, type or category names. There is no semantic or problem-description search: no local model and no remote API.";

const en = <const V extends readonly string[]>(_key: string, label: string, values: V, def: V[number]): Field<V[number]> => ({ type: "enum", label, values, default: def });

const int = (label: string, def: number, min: number, max: number): Field<number> => ({ type: "integer", label, default: def, min, max, step: 1 });

const str = (label: string, def: string = ""): Field<string> => ({ type: "string", label, default: def });

function resultFields() {
  return {
    view: en("view", "View", VIEWS, "learn"),
    preset: en("preset", "Weights", ["balanced", "practitioner", "researcher", "custom"], "balanced"),
    w_eff: int("Custom weight: effectiveness", 25, 0, 100),
    w_res: int("Custom weight: research influence", 25, 0, 100),
    w_pra: int("Custom weight: practical impact", 20, 0, 100),
    w_rea: int("Custom weight: reach", 15, 0, 100),
    w_hyp: int("Custom weight: low hypothesis burden", 5, 0, 100),
    w_pro: int("Custom weight: proof simplicity", 5, 0, 100),
    w_app: int("Custom weight: application simplicity", 5, 0, 100),
    q: str("Search"),
    sort: en("sort", "Sort by", SORTS, "leverage"),
    dir: en("dir", "Sort direction", ["desc", "asc"], "desc"),
    rtype: en("rtype", "Result type", ["results", "all", ...RESULT_TYPES, "non-results", "unscored"], "results"),
    role: en("role", "Atlas role", ["any", ...ATLAS_ROLES], "any"),
    study: en("study", "Study status", ["any", "reviewed", "frontier", "unreviewed"], "any"),
    ladder: str("Area"),
    subfield: str("Subfield"),
    twin: en("twin", "Qual/Quant twin", ["any", "paired", "qualitative", "quantitative"], "any"),
    grp: str("arXiv group"),
    arch: str("arXiv archive"),
    cat: str("arXiv category"),
    acat: str("Application category"),
    level: en("level", "Needed reader level at most", ["any", ...LEVELS], "any"),
    formal: en("formal", "Formalization", ["any", "formal", "informal"], "any"),
    source: en("source", "Source", SOURCES, "any"),
    ev: en("ev", "Evidence completeness", ["any", "thin", "partial", "broad"], "any"),
    cons: en("cons", "Assessment consistency", ["any", "single", "consistent", "disagreement"], "any"),
    min_hyp: int("Low hypothesis burden at least", 0, 0, 4),
    min_pro: int("Proof simplicity at least", 0, 0, 4),
    min_app: int("Application simplicity at least", 0, 0, 4),
    y0: int("From year (0: no limit)", 0, 0, NO_YEAR),
    y1: int("To year (2100: no limit)", NO_YEAR, 0, NO_YEAR),
    incase: en("incase", "Comparison case", ["any", ...CASES], "any"),
    known: en("known", "Known-result status", ["any", "known", "unknown"], "any"),
    cols: str("Visible columns", DEFAULT_COLUMNS),
    sel: str("Selected result"),
    pins: str("Pinned results"),
    depth: en("depth", "Learning depth", DEPTHS, "understand"),
    reader: en("reader", "Reader level", LEVELS, "undergrad"),
    budget: int("Study budget (effort band)", 3, 1, 5),
    interests: str("Interests (arXiv ids)"),
    cmp: en("cmp", "Comparison case", CASES, "tail-binomial"),
    fview: en("fview", "History", ["application", "influence", "activity", "utility", "formal", "capability", "assessment"], "application"),
    fby: en("fby", "Categories", ["theorem", "application"], "theorem"),
    flevel: en("flevel", "Taxonomy level", ["group", "archive", "category"], "group"),
    mode: en("mode", "Evidence mode", ["historical", "retrospective"], "historical"),
  } satisfies Fields;
}

function conceptFields() {
  return {
    cq: str("Concept search"),
    cjudge: en("cjudge", "Concept assessment", ["all", "full", "light"], "all"),
    ckind: en("ckind", "Concept kind", ["any", ...CONCEPT_KINDS], "any"),
    ctag: str("Concept arXiv tag"),
    clevel: en("clevel", "Concept reader level at most", ["any", ...LEVELS], "any"),
    csrc: en("csrc", "Concept source", ["any", "nlab", "mathlib", "results"], "any"),
    csort: en("csort", "Sort concepts by", CONCEPT_SORTS, "score"),
    cdir: en("cdir", "Concept sort direction", ["desc", "asc"], "desc"),
    csel: str("Selected concept"),
    cw_uni: int("Custom concept weight: unifying power", 25, 0, 100),
    cw_res: int("Custom concept weight: research influence", 25, 0, 100),
    cw_pra: int("Custom concept weight: practical impact", 20, 0, 100),
    cw_rea: int("Custom concept weight: reach", 15, 0, 100),
    cw_lpb: int("Custom concept weight: low prerequisite burden", 5, 0, 100),
    cw_exa: int("Custom concept weight: example accessibility", 5, 0, 100),
    cw_cmp: int("Custom concept weight: computability", 5, 0, 100),
  } satisfies Fields;
}

function treeFields() {
  return {
    troot: str("Tree root (a result or concept id)"),
    tdepth: int("Tree depth", 3, 1, 8),
    tshow: en("tshow", "Tree members", ["both", "results", "concepts"], "both"),
    ptags: str("arXiv tags", "math.AG,math.PR,math.CO,hep-th,cs.LG,stat.ME"),
    pkind: en("pkind", "Popularity of", ["concepts", "results"], "concepts"),
    pmetric: en("pmetric", "Popularity measure", ["rate", "count", "lift"], "rate"),
    pn: int("Rows in the tag matrix", 15, 5, 40),
    py0: int("Papers from year (0: no limit)", 0, 0, NO_YEAR),
    py1: int("Papers to year (2100: no limit)", NO_YEAR, 0, NO_YEAR),
    psel: str("Item for the trend"),
  } satisfies Fields;
}

function buildFields() {
  return { ...resultFields(), ...conceptFields(), ...treeFields() } satisfies Fields;
}

const FIELDS = buildFields();

type AppState = StateOf<typeof FIELDS>;

function buildExamples(): Example[] {
  return [
    { id: "atlas-lodestars", label: "Atlas Lodestars across 9 Areas", state: { view: "catalog", role: "lodestar", sort: "atlas_rank", dir: "asc" } },
    { id: "study-frontier", label: "Study frontier (unreviewed Part I)", state: { view: "catalog", study: "frontier", sort: "leverage", dir: "desc" } },
    { id: "reviewed-notes", label: "Reviewed Q&A study notes", state: { view: "catalog", rtype: "all", study: "reviewed", sort: "atlas_rank", dir: "asc" } },
    { id: "calibration", label: "Calibration cases, Researcher weights", state: { view: "catalog", preset: "researcher", rtype: "all", pins: "nm:union-bound,nm:pigeonhole-principle,wd:Q4975963,wd:Q755991", sel: "wd:Q4975963" } },
    { id: "tail-bounds", label: "Tail bounds for 100 coin flips", state: { view: "compare", cmp: "tail-binomial" } },
    { id: "local-lemma", label: "Union bound against the local lemma", state: { view: "compare", cmp: "existence-ksat", preset: "practitioner" } },
    { id: "learn-probability", label: "Learn next: probability, apply depth", state: { view: "learn", interests: "math.PR,stat", depth: "apply", budget: 2 } },
    { id: "azuma-path", label: "Prerequisite path to the Azuma-Hoeffding inequality", state: { view: "connections", sel: "nm:azuma-hoeffding-inequality", depth: "apply" } },
    { id: "atiyah-singer", label: "The Atiyah-Singer index theorem and its relations", state: { view: "connections", sel: "wd:Q755991", reader: "graduate" } },
    { id: "applied-fields", label: "Applications by application category", state: { view: "fields", fby: "application", flevel: "archive" } },
    { id: "no-simplicity", label: "Custom weights without the simplicity components", state: { view: "catalog", preset: "custom", w_eff: 30, w_res: 25, w_pra: 25, w_rea: 20, w_hyp: 0, w_pro: 0, w_app: 0 } },
    { id: "concepts", label: "The concept catalog, most unifying first", state: { view: "concepts", csort: "uni" } },
    { id: "spectral-tree", label: "Prerequisite tree of the spectral theorem", state: { view: "tree", troot: "wd:Q1425077", tdepth: 3 } },
    { id: "tag-popularity", label: "Concept popularity across arXiv tags", state: { view: "popularity", ptags: "math.AG,math.PR,hep-th,cs.LG,q-fin,q-bio", pmetric: "lift" } },
    { id: "sources", label: "Sources, coverage and rubric", state: { view: "about" } },
  ];
}

const EXAMPLES = buildExamples();

const cache = new WeakMap<Dataset, Slot>();

function slot(data: Dataset): Slot {
  assert(typeof data === "object" && data !== null, "the dataset is an object");
  let s = cache.get(data);
  if (!s) cache.set(data, (s = {}));
  assert(s !== undefined, "the slot exists");
  assert(cache.get(data) === s, "the cache holds the slot");
  return s;
}

let gunzip: ((base64: string) => string) | null = null;
function setGunzip(fn: (base64: string) => string) {
  assert(typeof fn === "function", "the decoder is a function");
  assert(fn.length >= 1, "the decoder takes the base64 text");
  gunzip = fn;
}

type PackName = "core" | "detail" | "concepts" | "popularity";
interface PackTypes { core: CorePack, detail: DetailPack, concepts: ConceptsPack, popularity: PopularityPack }

function packShapes(): { [N in PackName]: Shape | "array" } {
  return {
    core: { rows: "array", uses: "array", activity: "object", relations: "array", cycles: "array" },
    detail: "array",
    concepts: { rule: "string", rows: "array", text: "array", rc: "array" },
    popularity: { rule: "string", bin_rule: "string", years: "array", bin: "number", tags: "array", ncat: "number", narch: "number", den: "array", c: "object", r: "object" },
  };
}

const PACK_SHAPES = packShapes();

const DATASET_SHAPE: Shape = { schema: "string", snapshot: "object", rubric: "object", taxonomy: "object", cases: "object", sources: "object", coverage: "object", concept_rubric: "object", packs: "object" };

function parsePack<N extends PackName>(name: N, raw: unknown): PackTypes[N] {
  assert(name in PACK_SHAPES, "the pack name is known");
  assert(raw !== null && raw !== undefined, "the pack is present");
  assertShape<PackTypes[N]>(raw, PACK_SHAPES[name], `pack ${name}`);
  return raw;
}

function parseDataset(raw: unknown): Dataset {
  assert(raw !== null && typeof raw === "object", "the dataset is an object");
  assertShape<Dataset>(raw, DATASET_SHAPE, "dataset");
  assert(typeof raw.packs === "object", "the packs are an object");
  for (const name of new Set([...Object.keys(PACK_SHAPES), ...Object.keys(raw.packs)])) assertPackBlob(raw.packs[name], `dataset.packs.${name}`);
  return raw;
}

function prime(data: Dataset, name: PackName, raw: unknown) {
  assert(name in PACK_SHAPES, "the pack name is known");
  assert(typeof data === "object" && data !== null, "the dataset is an object");
  const s: Record<string, unknown> = slot(data);
  s[name] = parsePack(name, raw);
  assert(s[name] !== undefined, "the pack is stored");
}

function pack<N extends PackName>(data: Dataset, name: N): PackTypes[N] | null {
  assert(name in PACK_SHAPES, "the pack name is known");
  assert(typeof data === "object" && data !== null, "the dataset is an object");
  const s: Record<string, unknown> = slot(data);
  if (s[name] !== undefined) return s[name] as PackTypes[N] | null;
  const p = data.packs?.[name];
  if (!p) return ((s[name] = null) as null);
  if (!gunzip || !("gz" in p)) return null;
  assert(typeof p.gz === "string", "the pack is base64 text");
  const decoded = parsePack(name, JSON.parse(gunzip(p.gz)));
  assert(decoded !== null, "the pack decodes");
  s[name] = decoded;
  return decoded;
}

const core = (data: Dataset) => pack(data, "core");

const detail = (data: Dataset) => pack(data, "detail");

const parseScores = (s: string): number[] => [...s].map((c) => (c === "u" ? -1 : c === "n" ? -2 : Number(c)));

function index(data: Dataset): Index {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof data === "object" && data !== null, "the dataset is an object");
  const s = slot(data);
  if (s.index) return s.index;
  s.index = buildIndex(data);
  assert(s.index.rows.length > 0, "the index has rows");
  return s.index;
}

type Index = ReturnType<typeof buildIndex>;

function buildIndex(data: Dataset) {
  assert(data.taxonomy.archives.length > 0, "the taxonomy has archives");
  assert(data.taxonomy.groups.length > 0, "the taxonomy has groups");
  const c = core(data);
  if (!c) throw new Error("the core pack is not decoded: call setGunzip or prime first");
  const tax = data.taxonomy;
  assert(tax.categories.length > 0, "the taxonomy has categories");
  assert(tax.archives.length > 0 && tax.groups.length > 0, "the taxonomy has archives and groups");
  const archIdx = new Map(tax.archives.map((a, i) => [a[0], i]));
  const grpIdx = new Map(tax.groups.map((g, i) => [g[0], i]));
  const catIdx = new Map(tax.categories.map((k, i) => [k[0], i]));
  const catArch = tax.categories.map((k) => archIdx.get(k[2]) ?? -1);
  const catGrp = tax.categories.map((k) => grpIdx.get(k[3]) ?? -1);
  const archGrp = tax.archives.map((a) => grpIdx.get(a[2]) ?? -1);
  const rows = c.rows;
  assert(rows.length > 0, "the core pack has rows");
  assert(catArch.length === tax.categories.length && catGrp.length === tax.categories.length, "one archive and group per category");
  const byId = new Map(rows.map((r, i) => [r.id, i]));
  assert(byId.size === rows.length, "row ids are unique");
  const scores = rows.map((r) => parseScores(r.s));
  const scores2 = rows.map((r) => (r.s2 ? parseScores(r.s2) : null));
  const isResult = rows.map((r) => !r.t.startsWith("not-a-result"));
  const text = rows.map((r) => [r.q, r.id.toLowerCase(), (r.decl ?? "").toLowerCase(), r.t,
    (r.area ?? r.ladder_v2 ?? r.lad ?? "").toLowerCase(), (r.subfield ?? "").toLowerCase(), (r.rl ?? r.role_v2 ?? "").toLowerCase(),
    (r.info_gain ?? "").toLowerCase(), (r.homonym_note ?? "").toLowerCase(),
    ...[...r.cat, ...r.acat].map((k) => `${tax.categories[k]![0]} ${tax.categories[k]![1]}`.toLowerCase())].join(" "));

  const pre = rows.map((r, i) => [...new Set<number>(r.pre)].filter((j) => j !== i && j >= 0 && j < rows.length));
  assert(text.length === rows.length && pre.length === rows.length, "one text and prerequisite list per row");
  assert(scores.length === rows.length && scores2.length === rows.length, "one score list per row");

  const formalPairs = new Set<string>();

  const relBy: Map<number, Rel[]> = new Map();
  for (const rel of c.relations) {
    if (rel.type === "proof-dependency" || rel.type === "signature-reference") {
      formalPairs.add(`${rel.source}>${rel.target}`);
      formalPairs.add(`${rel.target}>${rel.source}`);
    }
    for (const end of [rel.source, rel.target]) {
      if (!relBy.has(end)) relBy.set(end, []);
      relBy.get(end)!.push(rel);
    }
  }
  const cycleOf = new Map<number, number>();
  c.cycles.forEach((cyc, k) => { for (const i of cyc) cycleOf.set(i, k); });
  const cases = new Map(data.cases.cases.map((k) => [k.id, new Set<string>(k.entries.map((e) => e.result))]));
  assert(isResult.length === rows.length, "one result flag per row");
  assert(relBy.size <= rows.length, "relations are indexed by row");
  assert(cycleOf.size <= rows.length, "cycles are indexed by row");
  assert(c.cycles.length >= 0, "cycles are listed");
  assert(cases.size === data.cases.cases.length, "case ids are unique");
  return { rows, byId, scores, scores2, isResult, text, pre, formalPairs, relBy, cycleOf, catIdx, archIdx, grpIdx, catArch, catGrp, archGrp, cases };
}

function field(state: AppState, key: string): number {
  assert(typeof key === "string" && key.length > 0, "the field has a name");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(key in state, "the state has the field");
  const v = Number((state as Record<string, unknown>)[key]);
  assert(!Number.isNaN(v), "the field is a number");
  return v;
}

function weightsOf(state: AppState): number[] {
  assert(state.preset.length > 0, "the preset has a name");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(typeof state.preset === "string", "the preset is a name");
  if (state.preset === "custom") return COMPONENTS.map((k) => field(state, `w_${k}`));
  const w = (PRESETS as Record<string, number[]>)[state.preset] ?? PRESETS.balanced;
  assert(w.length === COMPONENTS.length, "one weight per component");
  assert(sumOf(w) === 100, "a preset adds up to 100");
  return w;
}

function aggregate(sc: number[], w: number[]): Agg {
  assert(sc.length === COMPONENTS.length, "one score per component");
  assert(w.length === COMPONENTS.length, "one weight per component");
  for (const x of sc) assert(Number.isInteger(x) && x >= -2 && x <= 4, "scores are 0 to 4, unknown or not applicable");
  let lo = 0, hi = 0;

  const missing: string[] = [];
  for (let i = 0; i < 7; i++) {
    if (!w[i]) continue;
    if (sc[i]! >= 0) {
      lo += (w[i]! * sc[i]!) / 4;
      hi += (w[i]! * sc[i]!) / 4;
    } else {
      hi += w[i]!;
      missing.push(`${COMPONENTS[i]} ${sc[i] === -1 ? "u" : "na"}`);
    }
  }
  lo = round(lo, 4);
  hi = round(hi, 4);
  assert(lo <= hi, "the interval is ordered");
  assert(missing.length > 0 || lo === hi, "a complete score has a point interval");
  return { v: missing.length ? null : lo, lo, hi, missing };
}

const round = (x: number, d: number) => Math.round(x * 10 ** d) / 10 ** d;

function consistency(ix: Index, i: number) {
  assert(Number.isInteger(i), "the row index is whole");
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.pre.length === ix.rows.length, "one prerequisite list per row");
  assert(i >= 0 && i < ix.rows.length, "the row index is in range");
  assert(ix.scores.length === ix.rows.length, "one score list per row");
  const a = ix.scores[i]!, b = ix.scores2[i];
  if (!b) return "single";
  let worst = 0;
  for (let k = 0; k < 7; k++) {
    if ((a[k]! < 0) !== (b[k]! < 0)) worst = Math.max(worst, 2);
    else if (a[k]! >= 0) worst = Math.max(worst, Math.abs(a[k]! - b[k]!));
  }
  const va = aggregate(a, PRESETS.balanced).v, vb = aggregate(b, PRESETS.balanced).v;
  assert(worst >= 0 && worst <= 4, "the worst gap is a score gap");
  assert(a.length === b.length, "both assessments score the same components");
  if (worst >= 2 || (va !== null && vb !== null && Math.abs(va - vb) > 5)) return "disagreement";
  return "consistent";
}

function scoreText(x: number): string {
  assert(typeof x === "number", "a score is a number");
  assert(Number.isInteger(x), "a score is a whole number");
  assert(x >= -2 && x <= 4, "a score is in range");
  return x < 0 ? (x === -1 ? "u" : "na") : String(x);
}

function knownOf(data: Dataset): Record<string, number> {
  assert(data !== undefined, "the dataset is given");
  assert(typeof data === "object" && data !== null, "the dataset is an object");
  const known = data.profile?.known ?? {};
  assert(typeof known === "object", "the known results are an object");
  return known;
}

function splitList(list: string): string[] {
  assert(typeof list !== "number", "a list is not a number");
  assert(list === undefined || list === null || typeof list === "string", "a list is text");
  const out = [...new Set(String(list ?? "").split(",").map((x) => x.trim()).filter(Boolean))];
  for (const x of out) assert(x.length > 0 && !x.includes(","), "items are trimmed and not empty");
  return out;
}

function interestsOf(data: Dataset, list: string) {
  assert(list.length >= 0, "the interest list has a length");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(data.taxonomy.archives.length > 0, "the taxonomy has archives");
  assert(data.taxonomy.groups.length > 0, "the taxonomy has groups");
  assert(typeof list === "string", "the interests are text");
  const ix = index(data);

  const ok: Interest[] = [];

  const unresolved: string[] = [];
  for (const raw of splitList(list)) {
    const id = (data.taxonomy.aliases as Record<string, string> | undefined)?.[raw] ?? raw;
    if (ix.catIdx.has(id)) ok.push({ kind: "cat", idx: ix.catIdx.get(id)!, id });
    else if (ix.archIdx.has(id) && !ix.grpIdx.has(id)) ok.push({ kind: "arch", idx: ix.archIdx.get(id)!, id });
    else if (ix.grpIdx.has(id)) ok.push({ kind: "grp", idx: ix.grpIdx.get(id)!, id });
    else unresolved.push(raw);
  }
  assert(ok.length + unresolved.length === splitList(list).length, "every interest resolves or is reported");
  return { ok, unresolved };
}

function relevance(ix: Index, i: number, interests: Interest[]) {
  assert(Number.isInteger(i), "the row index is whole");
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.isResult.length === ix.rows.length, "one result flag per row");
  assert(i >= 0 && i < ix.rows.length, "the row index is in range");
  assert(Array.isArray(interests), "the interests are a list");
  if (!interests.length) return 1;
  const r = ix.rows[i]!;
  const cats = [...r.cat, ...r.acat];
  if (!cats.length) return null;
  let best = 0;
  for (const c of cats) {
    for (const it of interests) {
      let m = 0;
      if (it.kind === "cat") m = c === it.idx ? 1 : ix.catArch[c] === ix.catArch[it.idx] ? 0.5 : ix.catGrp[c] === ix.catGrp[it.idx] ? 0.25 : 0;
      else if (it.kind === "arch") m = ix.catArch[c] === it.idx ? 1 : ix.catGrp[c] === ix.archGrp[it.idx] ? 0.25 : 0;
      else m = ix.catGrp[c] === it.idx ? 1 : 0;
      if (m > best) best = m;
    }
  }
  assert(best >= 0 && best <= 1, "relevance is between 0 and 1");
  return best;
}

function activeFilters(state: AppState) {
  assert(typeof state.q === "string", "the search is text");
  assert(state.sort.length > 0, "the sort key is named");
  assert(state.budget >= 1 && state.budget <= 5, "the study budget is a band");
  assert(typeof state === "object" && state !== null, "the state is an object");

  const out: { key: keyof typeof FIELDS, label: string, value: string }[] = [];
  for (const key of ["q", "rtype", "role", "study", "ladder", "subfield", "twin", "grp", "arch", "cat", "acat", "level", "formal", "source", "ev", "cons", "min_hyp", "min_pro", "min_app", "y0", "y1", "incase", "known"] as const) {
    const f = FIELDS[key];
    const v = (state as Record<string, unknown>)[key];
    if (v !== f.default) out.push({ key, label: f.label, value: String(v) });
  }
  for (const x of out) assert(x.label.length > 0, "every active filter has a label");
  return out;
}

function passes(state: AppState, ix: Index, i: number, ctx: Ctx) {
  assert(Number.isInteger(i), "the row index is whole");
  assert(ctx.learn instanceof Map, "learning records are keyed by row");
  assert(ix.isResult.length === ix.rows.length, "one result flag per row");
  assert(ix.text.length === ix.rows.length, "one text per row");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(i >= 0 && i < ix.rows.length, "the row index is in range");
  assert(ctx.agg.length === ix.rows.length, "one aggregate per row");
  const r = ix.rows[i]!;
  const t = state.rtype;
  if (t === "results" && !ix.isResult[i] && !(state.study === "reviewed" && r.rev)) return false;
  if (t === "non-results" && ix.isResult[i]) return false;
  if (RESULT_TYPES.includes(t) && r.t !== t) return false;
  if (t === "unscored" && ctx.agg[i]!.v !== null) return false;
  if (state.role !== "any" && r.role_v2 !== state.role) return false;
  if (state.study === "reviewed" && !r.rev) return false;
  if (state.study === "frontier" && !(r.atlas_part === 1 && !r.rev)) return false;
  if (state.study === "unreviewed" && !(r.rk != null && !r.rev)) return false;
  if (state.ladder && (r.area ?? r.ladder_v2 ?? r.lad ?? "") !== state.ladder) return false;
  if (state.subfield && (r.subfield ?? "") !== state.subfield) return false;
  if (state.twin === "paired" && !(r.twin_cids && r.twin_cids.length > 0)) return false;
  if ((state.twin === "qualitative" || state.twin === "quantitative") && r.twin_kind !== state.twin) return false;
  if (ctx.grp >= 0 && !r.cat.some((c) => ix.catGrp[c] === ctx.grp)) return false;
  if (ctx.arch >= 0 && !r.cat.some((c) => ix.catArch[c] === ctx.arch)) return false;
  if (ctx.cat >= 0 && !r.cat.includes(ctx.cat)) return false;
  if (ctx.acat >= 0 && !r.acat.includes(ctx.acat)) return false;
  if (state.level !== "any" && r.lv > LEVELS.indexOf(state.level)) return false;
  if (state.formal === "formal" && !r.f) return false;
  if (state.formal === "informal" && r.f) return false;
  if (state.source !== "any" && !sourceMatch(r, state.source)) return false;
  if (state.ev !== "any" && r.ev !== state.ev) return false;
  if (state.cons !== "any" && consistency(ix, i) !== state.cons) return false;
  const sc = ix.scores[i]!;
  if (state.min_hyp > 0 && !(sc[4]! >= state.min_hyp)) return false;
  if (state.min_pro > 0 && !(sc[5]! >= state.min_pro)) return false;
  if (state.min_app > 0 && !(sc[6]! >= state.min_app)) return false;
  if ((state.y0 > 0 || state.y1 < NO_YEAR) && !(r.yr !== null && r.yr >= state.y0 && r.yr <= state.y1)) return false;
  if (state.incase !== "any" && !ix.cases.get(state.incase)?.has(r.id)) return false;
  if (state.known !== "any" && (r.id in ctx.known) !== (state.known === "known")) return false;
  for (const w of ctx.words) assert(w.length > 0, "search words are not empty");
  if (ctx.words.length && !ctx.words.every((w) => ix.text[i]!.includes(w))) return false;
  return true;
}

function sourceMatch(r: CoreRow, source: string) {
  assert(SOURCES.includes(source), "the source is known");
  assert(Array.isArray(r.src) && Array.isArray(r.evk), "the row lists its sources");
  if (source === "mathlib") return r.f === 1 || r.src.includes("docstring");
  if (source === "wikipedia") return r.evk.includes("wikipedia");
  if (source === "theoremsearch") return r.evk.includes("uses") || r.evk.includes("restatement");
  if (source === "theoremgraph") return r.evk.includes("theoremgraph");
  return r.src.includes(source);
}

function sortKey(sort: string, ix: Index, i: number, ctx: Ctx) {
  assert(Number.isInteger(i), "the row index is whole");
  assert(ctx.agg.length === ix.rows.length, "one aggregate per row");
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.scores.length === ix.rows.length, "one score list per row");
  assert(SORTS.includes(sort), "the sort key is known");
  assert(i >= 0 && i < ix.rows.length, "the row index is in range");
  const r = ix.rows[i]!;
  const a = ctx.agg[i]!;
  switch (sort) {
    case "leverage": return r.roi_score ?? r.pl ?? null;
    case "atlas_rank": return r.rk ?? null;
    case "ts_papers": return r.ts_papers ?? null;
    case "score": return a.v;
    case "lo": return a.lo;
    case "hi": return a.hi;
    case "learn": return ctx.learn.get(i)?.key ?? null;
    case "level": return r.lv;
    case "statement": return r.st;
    case "proof": return r.sp;
    case "dependents": return r.dep;
    case "uses": return r.ua + r.ui;
    case "year": return r.yr;
    default: {
      const k = COMPONENTS.indexOf(sort);
      assert(k < COMPONENTS.length, "the component index is in range");
      return k >= 0 && ix.scores[i]![k]! >= 0 ? ix.scores[i]![k]! : null;
    }
  }
}

function futureGain(ix: Index, rel: (number | null)[], isKnown: (j: number) => boolean) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.isResult.length === ix.rows.length, "one result flag per row");
  assert(ix.pre.length === ix.rows.length, "one prerequisite list per row");
  const n = ix.rows.length;
  assert(rel.length === n, "one relevance per row");
  const fa = new Float64Array(n);
  const later: number[][] = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) {
    if (!ix.isResult[i] || isKnown(i)) continue;
    const missing = ix.pre[i]!.filter((j) => !isKnown(j));
    if (missing.length !== 1) continue;
    fa[missing[0]!] = fa[missing[0]!]! + (rel[i] ?? 0);
    later[missing[0]!]!.push(i);
  }
  const faMax = Math.max(0, ...fa);
  assert(faMax >= 0, "the largest future gain is not negative");
  return { fa, later, faMax };
}

function effortFit(state: AppState, r: CoreRow, depth: number, reader: number) {
  assert(Number.isInteger(reader), "the reader index is whole");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(r.ef.length === DEPTHS.length, "one effort band per depth");
  const band = r.ef[depth];
  assert(depth >= 0 && depth < DEPTHS.length, "the depth index is known");
  assert(band !== undefined, "the row has an effort band at this depth");
  let fit: number[] = [0, 1];
  let shifted: number | null = null;
  if (band !== "x") {
    shifted = Math.min(5, Number(band) + Math.max(0, r.lv - reader));
    const f = shifted <= state.budget ? 1 : Math.max(0, 1 - 0.5 * (shifted - state.budget));
    fit = [f, f];
  }
  assert(fit[0]! <= fit[1]!, "the fit interval is ordered");
  return { band, fit, shifted };
}

function learnRecord(state: AppState, ix: Index, agg: Agg[], i: number, gain: ReturnType<typeof futureGain>, rel: (number | null)[], depth: number, reader: number, isKnown: (j: number) => boolean): Learn {
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.pre.length === ix.rows.length, "one prerequisite list per row");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  assert(state.budget >= 1 && state.budget <= 5, "the study budget is a band");
  const r = ix.rows[i]!;
  const a = agg[i]!;
  assert(a.lo <= a.hi, "the score interval is ordered");
  const value = a.v !== null ? [a.v / 100, a.v / 100] : [a.lo / 100, a.hi / 100];
  const ri = rel[i] ?? null;
  const relevanceI = ri === null ? [0, 1] : [ri, ri];
  const pre = ix.pre[i]!;
  const acc = pre.length ? pre.filter(isKnown).length / pre.length : 1;
  const future = gain.faMax > 0 ? gain.fa[i]! / gain.faMax : 0;
  assert(acc >= 0 && acc <= 1, "accessibility is between 0 and 1");
  assert(future >= 0 && future <= 1, "future access is between 0 and 1");
  const { band, fit, shifted } = effortFit(state, r, depth, reader);
  const comps: Comps = { value, relevance: relevanceI, accessibility: [acc, acc], future_access: [future, future], effort_fit: fit };
  let lo = 0, hi = 0;
  for (const [k, w] of Object.entries(LEARN_WEIGHTS)) {
    lo += w * comps[k as keyof Comps][0]!;
    hi += w * comps[k as keyof Comps][1]!;
  }
  lo = round(100 * lo, 2);
  hi = round(100 * hi, 2);
  assert(lo <= hi, "the priority interval is ordered");
  assert(lo >= 0 && hi <= 100, "the priority is between 0 and 100");
  return { i, p: lo === hi ? lo : null, lo, hi, key: lo, comps, band, shifted, later: gain.later[i]!, missingPre: pre.filter((j) => !isKnown(j)) };
}

function learning(state: AppState, data: Dataset, ix: Index, agg: Agg[]) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.isResult.length === ix.rows.length, "one result flag per row");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(state.budget >= 1 && state.budget <= 5, "the study budget is a band");
  const known = knownOf(data);
  const depth = DEPTHS.indexOf(state.depth);
  const reader = LEVELS.indexOf(state.reader);
  assert(depth >= 0, "the learning depth is known");
  assert(reader >= 0, "the reader level is known");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  const { ok: interests, unresolved } = interestsOf(data, state.interests);
  const n = ix.rows.length;
  const rel = ix.rows.map((_, i) => relevance(ix, i, interests));
  const isKnown = (j: number) => ix.rows[j]!.id in known;
  const gain = futureGain(ix, rel, isKnown);
  const out: Map<number, Learn> = new Map();
  let excludedKnown = 0;
  for (let i = 0; i < n; i++) {
    if (!ix.isResult[i]) continue;
    const r = ix.rows[i]!;
    if (r.id in known && known[r.id]! >= depth) {
      excludedKnown++;
      continue;
    }
    out.set(i, learnRecord(state, ix, agg, i, gain, rel, depth, reader, isKnown));
  }
  assert(out.size + excludedKnown <= n, "every learner row is kept or excluded");
  assert(excludedKnown >= 0, "the excluded count is not negative");
  return { out, interests, unresolved, excludedKnown, rel };
}

function compsText(rec: Learn) {
  assert(typeof rec.comps === "object", "the record has components");
  assert(rec.lo <= rec.hi, "the priority interval is ordered");
  assert(rec.later.length >= 0, "later results are listed");
  assert(Object.keys(rec.comps).length === Object.keys(LEARN_WEIGHTS).length, "one component per learning weight");

  const out: Record<string, number[]> = {};
  for (const [k, v] of Object.entries(rec.comps)) {
    assert(v.length === 2, "a component is an interval");
    out[k] = [round(v[0]!, 3), round(v[1]!, 3)];
  }
  assert(Object.keys(out).length === Object.keys(rec.comps).length, "every component is rounded");
  return out;
}

function prerequisitePath(data: Dataset, ix: Index, target: number) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.formalPairs instanceof Set, "formal pairs are indexed");
  assert(typeof data === "object" && data !== null, "the dataset is an object");
  assert(target >= 0 && target < ix.rows.length, "the target row is in range");
  assert(ix.pre.length === ix.rows.length, "one prerequisite list per row");
  const known = knownOf(data);

  const order: number[] = [];
  const colour = new Map<number, number>();

  const cycles: number[][] = [];

  const edges: { from: number, to: number, supported: boolean }[] = [];

  const knownStops: number[] = [];

  colour.set(target, 1);
  const frames = [{ i: target, path: [] as number[], at: 0 }];
  for (let f = frames[frames.length - 1]; f !== undefined; f = frames[frames.length - 1]) {
    const pre = ix.pre[f.i]!;
    if (f.at >= pre.length) {
      colour.set(f.i, 2);
      order.push(f.i);
      frames.pop();
      continue;
    }
    const j = pre[f.at++]!;
    edges.push({ from: j, to: f.i, supported: ix.formalPairs.has(`${f.i}>${j}`) });
    if (ix.rows[j]!.id in known) {
      if (!knownStops.includes(j)) knownStops.push(j);
      continue;
    }
    const c = colour.get(j);
    if (c === 1) cycles.push([...f.path.slice(f.path.indexOf(j)), f.i].filter((x, k, a) => a.indexOf(x) === k));
    else if (c === undefined) {
      colour.set(j, 1);
      frames.push({ i: j, path: [...f.path, f.i], at: 0 });
    }
  }
  assert(order.length <= ix.rows.length, "the path visits each row once");
  assert(order[order.length - 1] === target, "the path ends at the target");
  assert(frames.length === 0, "every frame is closed");
  return { order, cycles, edges, knownStops };
}

interface Relation { id: string, dir: string, phrase: string, other: string, name: string, status: string, evidence: string[], note: string | null }

function relationsOf(ix: Index, i: number) {
  assert(Number.isInteger(i), "the row index is whole");
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.relBy instanceof Map, "relations are indexed by row");
  assert(i >= 0 && i < ix.rows.length, "the row index is in range");

  const groups: Record<string, Relation[]> = {};
  for (const rel of ix.relBy.get(i) ?? []) {
    const out = rel.source === i;
    const other = out ? rel.target : rel.source;
    (groups[rel.type] ??= []).push({ id: rel.id, dir: out ? "to" : "from", phrase: REL_PHRASES[rel.type]?.[out ? 0 : 1] ?? rel.type, other: ix.rows[other]!.id, name: ix.rows[other]!.n, status: rel.status, evidence: rel.evidence, note: rel.note ?? null });
  }
  for (const g of Object.values(groups)) assert(g.length > 0, "a relation group is not empty");
  return groups;
}

function logChoose(n: number, k: number) {
  assert(n >= 0, "n is not negative");
  assert(Number.isInteger(n) && Number.isInteger(k), "n and k are whole numbers");
  assert(k >= 0 && k <= n, "k is between 0 and n");
  let s = 0;
  for (let j = 1; j <= k; j++) s += Math.log(n - k + j) - Math.log(j);
  assert(Number.isFinite(s), "the logarithm is finite");
  return s;
}

function sig(x: number, d: number = 4): string {
  assert(Number.isInteger(d), "the precision is whole");
  assert(typeof x === "number", "the value is a number");
  assert(d >= 1 && d <= 100, "the precision is valid");
  return Number.isInteger(x) ? String(x) : Number(x.toPrecision(d)).toString();
}

interface Vars { n: number, p: number, t: number, k: number, m: number, d: number, a: number, b: number, c: number, ab: number, ac: number, bc: number, abc: number, K: number, area_over_pi: number }
interface CmpEntry {
  result: string, i: number, name: string, score: Agg | null, year: number | null, date: string | null, decl: string | null, requires: string | null, tex: string | null,
  formula?: string, value: number | null, text: string | null, steps: string | null, meets: boolean | null,
  threshold?: { op: string, value: number } | null, excluded: string | null | undefined, rank?: number | undefined,
}

function caseFormulas(): Record<string, { calc(v: Vars): number, steps(v: Vars): string, threshold?: { op: string, value: number } }> {
  return {
    markov: { calc: (v) => (v.n * v.p) / (v.n * v.p + v.t), steps: (v) => `${v.n * v.p} / ${v.n * v.p + v.t}` },
    chebyshev: { calc: (v) => (v.n * v.p * (1 - v.p)) / v.t ** 2, steps: (v) => `${sig(v.n * v.p * (1 - v.p))} / ${v.t}^2` },
    chernoff_kl: {
      calc: (v) => {
        const a = v.p + v.t / v.n;
        const kl = a * Math.log(a / v.p) + (1 - a) * Math.log((1 - a) / (1 - v.p));
        return Math.exp(-v.n * kl);
      },
      steps: (v) => {
        const a = v.p + v.t / v.n;
        const kl = a * Math.log(a / v.p) + (1 - a) * Math.log((1 - a) / (1 - v.p));
        return `D(${sig(a)} || ${v.p}) = ${sig(kl, 5)}; exp(-${v.n} x ${sig(kl, 5)})`;
      },
    },
    hoeffding: { calc: (v) => Math.exp((-2 * v.t ** 2) / v.n), steps: (v) => `exp(-2 x ${v.t}^2 / ${v.n}) = exp(-${sig((2 * v.t ** 2) / v.n)})` },
    azuma: {
      calc: (v) => Math.exp(-(v.t ** 2) / (2 * v.n * Math.max(v.p, 1 - v.p) ** 2)),
      steps: (v) => `c = ${Math.max(v.p, 1 - v.p)}; exp(-${v.t}^2 / (2 x ${v.n} x ${Math.max(v.p, 1 - v.p)}^2)) = exp(-${sig(v.t ** 2 / (2 * v.n * Math.max(v.p, 1 - v.p) ** 2))})`,
    },
    binomial_tail: {
      calc: (v) => {
        let s = 0;
        for (let k = Math.ceil(v.n * v.p + v.t); k <= v.n; k++) s += Math.exp(logChoose(v.n, k) + k * Math.log(v.p) + (v.n - k) * Math.log(1 - v.p));
        return s;
      },
      steps: (v) => `sum over k from ${Math.ceil(v.n * v.p + v.t)} to ${v.n} of C(${v.n}, k) ${v.p}^k ${sig(1 - v.p)}^(${v.n} - k)`,
    },
    union_condition: { calc: (v) => v.m * 2 ** -v.k, steps: (v) => `${v.m} x 2^-${v.k}`, threshold: { op: "<", value: 1 } },
    lll_symmetric: { calc: (v) => Math.E * 2 ** -v.k * (v.d + 1), steps: (v) => `e x 2^-${v.k} x (${v.d} + 1)`, threshold: { op: "<=", value: 1 } },
    union_sum3: { calc: (v) => v.a + v.b + v.c, steps: (v) => `${v.a} + ${v.b} + ${v.c}` },
    inclusion_exclusion3: {
      calc: (v) => v.a + v.b + v.c - v.ab - v.ac - v.bc + v.abc,
      steps: (v) => `${v.a} + ${v.b} + ${v.c} - ${v.ab} - ${v.ac} - ${v.bc} + ${v.abc}`,
    },
    gauss_bonnet: { calc: (v) => (v.K * v.area_over_pi) / 2, steps: (v) => `(${v.K}) x ${v.area_over_pi} pi / (2 pi)` },
  };
}

const CASE_FORMULAS = caseFormulas();

function comparison(data: Dataset, ix: Index, id: string, w: number[]) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.scores.length === ix.rows.length, "one score list per row");
  assert(ix.isResult.length === ix.rows.length, "one result flag per row");
  assert(data.cases.cases.length > 0, "the dataset has cases");
  assert(w.length === COMPONENTS.length, "one weight per component");
  const k = data.cases.cases.find((c) => c.id === id) ?? data.cases.cases[0]!;
  const dir = k.metric.direction;
  assert(dir === "lower" || dir === "higher" || dir === "none", "the metric direction is known");
  const inputs = k.inputs as Vars;
  assert(inputs !== null && typeof inputs === "object", "the case has inputs");
  assert(k.entries.length > 0, "the case has entries");
  assert(Object.keys(CASE_FORMULAS).length > 0, "the formulas are listed");
  const entries: CmpEntry[] = k.entries.map((e) => {
    const i = ix.byId.get(e.result) ?? -1;
    const base = { result: e.result, i, name: i >= 0 ? ix.rows[i]!.n : e.result, score: i >= 0 ? aggregate(ix.scores[i]!, w) : null, year: e.date?.year ?? null, date: e.date?.basis ?? null, decl: e.decl ?? null, requires: e.requires ?? null, tex: e.tex ?? null };
    if (!e.formula) return { ...base, excluded: e.excluded, value: null, text: null, steps: null, meets: null };
    const f = CASE_FORMULAS[e.formula]!;
    assert(f !== undefined, "the case formula exists");
    assert(typeof f.calc === "function" && typeof f.steps === "function", "a formula calculates and explains");
    const value = f.calc(inputs);
    assert(typeof value === "number", "a formula gives a number");
    const meets = f.threshold ? (f.threshold.op === "<" ? value < f.threshold.value : value <= f.threshold.value) : null;
    return { ...base, formula: e.formula, value: round(value, 10), text: sig(value), steps: f.steps(inputs), threshold: f.threshold ?? null, meets, excluded: null };
  });
  const ranked = entries.filter((e) => e.value !== null);
  if (dir !== "none") {
    ranked.sort((a, b) => (dir === "lower" ? a.value! - b.value! : b.value! - a.value!) || a.name.localeCompare(b.name));

    ranked.forEach((e, r) => { e.rank = r > 0 && ranked[r - 1]!.value === e.value ? ranked[r - 1]!.rank : r + 1; });
  }
  for (const e of ranked) assert(Number.isFinite(e.value), "every ranked value is finite");
  assert(entries.length === k.entries.length, "one entry per case entry");
  for (const e of ranked) assert(e.rank === undefined || e.rank >= 1, "ranks start at 1");
  assert(ranked.length <= entries.length, "the ranking has no extra entries");
  const values = new Set(ranked.map((e) => e.value));
  const ref = k.reference ? { label: k.reference.label, value: round(CASE_FORMULAS[k.reference.formula]!.calc(inputs), 10), text: sig(CASE_FORMULAS[k.reference.formula]!.calc(inputs)), steps: CASE_FORMULAS[k.reference.formula]!.steps(inputs) } : null;
  return {
    id: k.id, title: k.title, goal: k.goal, question: k.question, inputs: k.input_text, hypotheses: k.hypotheses, target: k.target,
    metric: k.metric, cutoff: data.cases.cutoff, evaluated: data.cases.evaluated, entries, reference: ref,
    best: dir !== "none" && ranked.length ? ranked[0]!.result : null,
    dominance: dir === "none" || values.size <= 1 ? "none: the results give the same value or the metric has no direction" : "calculated: the rank follows the metric on these inputs only",
    note: k.note ?? null,
  };
}

function keyAt(ix: Index, level: string, c: number): number {
  assert(Number.isInteger(c), "the category index is whole");
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.catGrp.length === ix.catArch.length, "one group per category");
  assert(["group", "archive", "category"].includes(level), "the taxonomy level is known");
  assert(c >= 0 && c < ix.catArch.length, "the category index is in range");
  return level === "category" ? c : level === "archive" ? ix.catArch[c]! : ix.catGrp[c]!;
}

function keyName(data: Dataset, level: string, k: number): string {
  assert(typeof level === "string", "the level is a name");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(data.taxonomy.archives.length > 0, "the taxonomy has archives");
  assert(data.taxonomy.groups.length > 0, "the taxonomy has groups");
  assert(["group", "archive", "category"].includes(level), "the taxonomy level is known");
  assert(Number.isInteger(k) && k >= -1, "the key is a taxonomy index or unclassified");
  if (k === -1) return "unclassified";
  const t = data.taxonomy;
  return (level === "category" ? t.categories[k]![0] : level === "archive" ? t.archives[k]![0] : t.groups[k]![0]);
}

function series(data: Dataset, ix: Index, level: string, records: [number, number[], number][], years: number[]) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(years.length >= 0, "the years are listed");
  assert(["group", "archive", "category"].includes(level), "the taxonomy level is known");
  for (const r of records) assert(r[2] >= 0, "record weights are not negative");

  const table: Map<number, Map<number, number>> = new Map(years.map((y) => [y, new Map()]));
  for (const [year, cats, weight] of records) {
    const row = table.get(year);
    if (!row) continue;
    const unique = [...new Set(cats)];
    if (!unique.length) {
      row.set(-1, (row.get(-1) ?? 0) + weight);
      continue;
    }
    for (const c of unique) {
      const key = keyAt(ix, level, c);
      row.set(key, (row.get(key) ?? 0) + weight / unique.length);
    }
  }
  return shape(data, level, table, years);
}

function shape(data: Dataset, level: string, table: Map<number, Map<number, number>>, years: number[]) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(data.taxonomy.archives.length > 0, "the taxonomy has archives");
  assert(years.length >= 0, "the years are listed");
  assert(table.size === years.length, "one table row per year");
  assert(["group", "archive", "category"].includes(level), "the taxonomy level is known");

  const totals: Map<number, number> = new Map();
  for (const row of table.values()) for (const [k, v] of row) if (k !== -1) totals.set(k, (totals.get(k) ?? 0) + v);
  const top = [...totals].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 8).map(([k]) => k);
  const keys = [...top.map((k) => keyName(data, level, k)), "other", "unclassified"];
  const counts = years.map((y) => {
    const row = table.get(y)!;
    const cells = top.map((k) => row.get(k) ?? 0);
    let other = 0;
    for (const [k, v] of row) if (k !== -1 && !top.includes(k)) other += v;
    return [...cells, other, row.get(-1) ?? 0].map((v) => round(v, 4));
  });
  const total = counts.map((c) => round(sumOf(c), 4));
  const shares = counts.map((c, j) => (total[j]! > 0 ? c.map((v) => round((100 * v) / total[j]!, 2)) : null));
  for (const c of counts) assert(c.length === keys.length, "one count per key");
  assert(total.length === years.length && shares.length === years.length, "one total and share per year");
  return { years, keys, counts, total, shares };
}

interface HistoryHead { f: string, level: string, basis: string, tags: string, years: number[] }

function historyYears(state: AppState, data: Dataset, c: CorePack): number[] {
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(c.uses.length > 0, "the core pack lists uses");
  const cutoffYear = Number(String(data.snapshot.evidence_cutoff).slice(0, 4));
  const allYears = [...c.uses.map((u) => u[1]), ...Object.keys(c.activity).map(Number)].filter((y): y is number => y !== null);
  assert(Number.isFinite(cutoffYear), "the evidence cutoff starts with a year");
  assert(allYears.length > 0, "the core pack has dated records");
  const first = Math.max(state.y0 || 0, Math.min(...allYears));
  const last = Math.min(state.y1, cutoffYear);
  assert(Number.isFinite(first) && Number.isFinite(last), "the year range is finite");
  const years: number[] = [];
  for (let y = first; y <= last; y++) years.push(y);
  assert(years.length === Math.max(0, last - first + 1), "one entry per year");
  return years;
}

function historyBasis(state: AppState): string {
  assert(state.mode.length > 0, "the evidence mode is named");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(state.mode === "historical" || state.mode === "retrospective", "the evidence mode is known");
  return state.mode === "historical"
    ? "Historical mode: each year counts only use records whose source document has that publication year or earlier. The use classification and the categories come from the current snapshot (the only one); no later document enters an earlier year."
    : "Retrospective mode: current evidence about past results. The current scores and classifications apply to every year.";
}

function historyTags(state: AppState): string {
  assert(state.fby.length > 0, "the category source is named");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(state.fby === "theorem" || state.fby === "application", "the category source is known");
  return state.fby === "theorem"
    ? "Theorem categories: inferred by the judge for each result (inferred theorem tags)."
    : "Application categories: the arXiv categories of the paper that holds the use passage (original paper tags).";
}

function utilityNote(state: AppState, excluded: number): string | null {
  assert(state.fview.length > 0, "the history view is named");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(Number.isInteger(excluded), "the excluded count is whole");
  assert(excluded >= 0, "the excluded count is not negative");
  assert(state.fview === "utility" || excluded === 0, "only the utility view excludes records");
  if (state.fview === "utility" && state.mode === "historical") return "No data in historical mode: the snapshot has no reconstructed evidence set, so past scores are unknown. Switch to retrospective mode to weight past uses with current scores.";
  return state.fview === "utility" ? `Experimental. ${excluded} use records have an unknown aggregate score and are left out.` : null;
}

function useRecords(state: AppState, c: CorePack, ix: Index, agg: Agg[]) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  assert(c.uses.length > 0, "the core pack lists uses");
  const f = state.fview;
  assert(f === "application" || f === "influence" || f === "utility", "a use view");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  const want = f === "application" ? [0] : f === "influence" ? [1] : [0, 1];
  const recs: [number, number[], number][] = [];
  let excluded = 0;
  for (const u of c.uses) {
    if (!want.includes(u[2]) || u[1] === null) continue;
    let weight = 1;
    if (f === "utility") {
      const v = agg[u[0]]!.v;
      if (state.mode === "historical" || v === null) { excluded++; continue; }
      weight = v / 100;
    }
    recs.push([u[1], state.fby === "theorem" ? ix.rows[u[0]]!.cat : u[3], weight]);
  }
  assert(recs.length + excluded <= c.uses.length, "records and exclusions come from the uses");
  assert(excluded === 0 || f === "utility", "only the utility view excludes records");
  return { recs, excluded };
}

function historyUses(state: AppState, data: Dataset, ix: Index, agg: Agg[], head: HistoryHead) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  assert(head.years.length >= 0, "the head lists the years");
  assert(head.level.length > 0, "the head names a level");
  const { f, level, basis, tags, years } = head;
  const c = core(data)!;
  assert(c !== null, "the core pack is decoded");
  assert(years.length > 0 || c.uses.length >= 0, "the years are listed");
  const undated = c.uses.filter((u) => u[1] === null).length;
  const { recs, excluded } = useRecords(state, c, ix, agg);
  const s = series(data, ix, level, recs, years);
  const label = f === "application" ? "Documented application share" : f === "influence" ? "Documented research-influence share" : "Utility-weighted share (experimental)";
  const unit = f === "utility" ? "use records weighted by the aggregate score / 100 under the selected weights" : "use records (one result, one paper, one use type), 1/k to each of k categories";
  const note = utilityNote(state, excluded);
  assert(s.counts.length === years.length, "one count row per year");
  return { view: f, label, unit, basis, tags, level, undated, ...s, note, records: recs.length };
}

function historyActivity(data: Dataset, ix: Index, head: HistoryHead) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(head.years.length >= 0, "the head lists the years");
  assert(head.level.length > 0, "the head names a level");
  assert(head.basis.length > 0 && head.tags.length > 0, "the head carries its notes");
  const { f, level, basis, years } = head;
  const c = core(data)!;
  assert(c !== null, "the core pack is decoded");
  assert(f === "activity", "the activity view");
  const table = new Map<number, Map<number, number>>(years.map((y) => [y, new Map()]));
  for (const [y, cell] of Object.entries(c.activity)) {
    const row = table.get(Number(y));
    if (!row) continue;
    for (const [k, v] of Object.entries(cell)) {
      const key = Number(k) === -1 ? -1 : keyAt(ix, level, Number(k));
      row.set(key, (row.get(key) ?? 0) + v);
    }
  }
  assert(table.size === years.length, "one table row per year");
  return { view: f, label: "Research-activity share", unit: "papers in the TheoremSearch dataset, 1/k to each of their k listed arXiv categories (a separate denominator from theorem uses)", basis, tags: "Paper categories: the arXiv categories of each paper (source-assigned).", level, undated: data.coverage.uses["papers without year"] ?? 0, ...shape(data, level, table, years), note: null };
}

function formalCells(ix: Index, level: string): Map<number, number[]> {
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.isResult.length === ix.rows.length, "one result flag per row");
  assert(ix.scores.length === ix.rows.length, "one score list per row");
  assert(["group", "archive", "category"].includes(level), "the taxonomy level is known");
  const by: Map<number, number[]> = new Map();
  ix.rows.forEach((r, i) => {
    if (!ix.isResult[i]) return;
    const unique = [...new Set<number>(r.cat.map((k) => keyAt(ix, level, k)))];
    const keys = unique.length ? unique : [-1];
    for (const k of keys) {
      const cell = by.get(k) ?? [0, 0, 0];
      cell[0]! += 1 / keys.length;
      if (r.f) { cell[1]! += 1 / keys.length; cell[2]! += (r.dep ?? 0) / keys.length; }
      by.set(k, cell);
    }
  });
  assert(by.size > 0, "some result has a category key");
  return by;
}

function historyFormal(data: Dataset, ix: Index, head: HistoryHead) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(head.years.length >= 0, "the head lists the years");
  assert(head.level.length > 0, "the head names a level");
  assert(head.basis.length > 0 && head.tags.length > 0, "the head carries its notes");
  const { f, level, tags } = head;
  assert(f === "formal", "the formal view");
  const by = formalCells(ix, level);
  const bars = [...by].map(([k, v]) => ({ key: keyName(data, level, k), results: round(v[0]!, 2), formal: round(v[1]!, 2), dependents: round(v[2]!, 2), share: v[0] ? round((100 * v[1]!) / v[0], 1) : null }))
    .sort((a, b) => b.results - a.results || a.key.localeCompare(b.key));
  assert(bars.length === by.size, "one bar per key");
  return { view: f, label: "Formal-library activity", unit: "named results with a linked mathlib declaration, and the direct dependents of those declarations in the pinned library", basis: `One snapshot (mathlib ${String(data.sources.mathlib.commit).slice(0, 12)}): no change series yet. A later snapshot adds the changes.`, tags, level, bars, note: "The snapshot has no formalization dates, so the view shows the current state, not a timeline." };
}

function capabilitySteps(cmp: ReturnType<typeof comparison>, dir: string) {
  assert(cmp.entries.length > 0, "the case has entries");
  assert(typeof cmp.title === "string", "the case has a title");
  const dated = cmp.entries.filter((e) => e.value !== null && e.year !== null);
  const steps: { year: number, value: number | null, text: string | null, by: string }[] = [];
  assert(dir === "lower" || dir === "higher" || dir === "none", "the metric direction is known");
  if (dir === "none") return steps;
  const ys = [...new Set<number>(dated.map((e) => e.year!))].sort((a, b) => a - b);
  for (const y of ys) {
    const avail = dated.filter((e) => e.year! <= y);
    const best = avail.reduce<CmpEntry | null>((b, e) => (!b || (dir === "lower" ? e.value! < b.value! : e.value! > b.value!) ? e : b), null)!;
    assert(best !== null, "a dated entry exists for each step year");
    steps.push({ year: y, value: best.value, text: best.text, by: best.name });
  }
  assert(steps.length === ys.length, "one step per dated year");
  return steps;
}

function historyCapability(state: AppState, data: Dataset, ix: Index, head: HistoryHead) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(data.cases.cases.length > 0, "the dataset has cases");
  assert(head.years.length >= 0, "the head lists the years");
  assert(head.level.length > 0, "the head names a level");
  assert(head.basis.length > 0 && head.tags.length > 0, "the head carries its notes");
  const { f, level, tags } = head;
  assert(f === "capability", "the capability view");
  const cmp = comparison(data, ix, state.cmp, weightsOf(state));
  const dir = cmp.metric.direction;
  const undatedEntries = cmp.entries.filter((e) => e.value !== null && e.year === null).map((e) => e.name);
  const steps = capabilitySteps(cmp, dir);
  return { view: f, label: `Capability: ${cmp.title}`, unit: cmp.metric.name, basis: "Each step uses only the results with a dated original publication by that year. The dates are judge-supplied citations, labelled in the case.", tags, level, steps, undatedEntries, direction: dir, note: dir === "none" ? "This case has no metric direction, so it has no capability curve." : null };
}

function historyChanges(data: Dataset, ix: Index, head: HistoryHead) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(head.years.length >= 0, "the head lists the years");
  assert(head.level.length > 0, "the head names a level");
  assert(head.basis.length > 0 && head.tags.length > 0, "the head carries its notes");
  const { f, level, tags } = head;
  assert(f === "assessment", "the assessment view");
  const changes: { id: string, name: string, first: string, second: string | null, components: string[], consistency: string }[] = [];
  for (let i = 0; i < ix.rows.length; i++) {
    const b = ix.scores2[i];
    if (!b) continue;
    const a = ix.scores[i]!;
    assert(a.length === COMPONENTS.length && b.length === COMPONENTS.length, "both assessments score every component");
    const diff = COMPONENTS.filter((_, k) => a[k] !== b[k]);
    changes.push({ id: ix.rows[i]!.id, name: ix.rows[i]!.n, first: ix.rows[i]!.s, second: ix.rows[i]!.s2, components: diff, consistency: consistency(ix, i) });
  }
  return { view: f, label: "Assessment history", unit: "recorded assessments", basis: `One snapshot (${data.snapshot.id}); previous snapshot: none. The second assessment of the same snapshot is the only recorded change.`, tags, level, changes, note: "Cause of each change: the second assessment re-read the same evidence (a judge change within one rubric version)." };
}

function history(state: AppState, data: Dataset, ix: Index, agg: Agg[]) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const c = core(data)!;
  assert(c !== null, "the core pack is decoded");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  const head: HistoryHead = { f: state.fview, level: state.flevel, basis: historyBasis(state), tags: historyTags(state), years: historyYears(state, data, c) };
  const f = head.f;
  if (f === "application" || f === "influence" || f === "utility") return historyUses(state, data, ix, agg, head);
  if (f === "activity") return historyActivity(data, ix, head);
  if (f === "formal") return historyFormal(data, ix, head);
  if (f === "capability") return historyCapability(state, data, ix, head);
  return historyChanges(data, ix, head);
}

function conceptPack(data: Dataset) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof data === "object" && data !== null, "the dataset is an object");
  return pack(data, "concepts");
}

function popularityPack(data: Dataset) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof data === "object" && data !== null, "the dataset is an object");
  return pack(data, "popularity");
}

type CIndex = NonNullable<ReturnType<typeof buildCIndex>>;

function cindex(data: Dataset): CIndex | null {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof data === "object" && data !== null, "the dataset is an object");
  const s = slot(data);
  if (s.cindex) return s.cindex;
  const built = buildCIndex(data);
  if (!built) return null;
  assert(built.rows.length > 0, "the concept index has rows");
  s.cindex = built;
  return built;
}

function buildCIndex(data: Dataset) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(data.taxonomy.archives.length > 0, "the taxonomy has archives");
  assert(data.taxonomy.groups.length > 0, "the taxonomy has groups");
  const cp = conceptPack(data);
  if (!cp) return null;
  const ix = index(data);
  const rows = cp.rows;
  assert(cp.text.length === rows.length, "one text record per concept");
  assert(cp.rc.length === ix.rows.length, "one concept list per result");
  const byId = new Map(rows.map((r, i) => [r.id, i]));
  assert(byId.size === rows.length, "concept ids are unique");
  const scores = rows.map((r) => parseScores(r.s));
  const text = rows.map((r) => [r.q, r.id.toLowerCase(), ...r.cat.map((k) => data.taxonomy.categories[k]![0].toLowerCase())].join(" "));

  const needs: number[][] = rows.map(() => []);
  rows.forEach((r, i) => { for (const j of r.pre) if (j !== i) needs[j]!.push(i); });
  assert(needs.length === rows.length && text.length === rows.length, "one need list and text per concept");
  return { rows, byId, scores, text, texts: cp.text, rc: cp.rc, needs, ix };
}

function conceptWeightsOf(state: AppState): number[] {
  assert(state.preset.length > 0, "the preset has a name");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(typeof state.preset === "string", "the preset is a name");
  if (state.preset === "custom") return CONCEPT_COMPONENTS.map((k) => field(state, `cw_${k}`));
  const w = (CONCEPT_PRESETS as Record<string, number[]>)[state.preset] ?? CONCEPT_PRESETS.balanced;
  assert(w.length === CONCEPT_COMPONENTS.length, "one weight per concept component");
  assert(sumOf(w) === 100, "a preset adds up to 100");
  return w;
}

function tagOf(data: Dataset, raw: string): Interest | null {
  assert(raw.trim() === raw, "the tag has no spaces around it");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(data.taxonomy.archives.length > 0, "the taxonomy has archives");
  assert(data.taxonomy.groups.length > 0, "the taxonomy has groups");
  assert(typeof raw === "string" && raw.length > 0, "the tag is text");
  const ix = index(data);
  const id = (data.taxonomy.aliases as Record<string, string> | undefined)?.[raw] ?? raw;
  if (ix.catIdx.has(id)) return { kind: "cat", idx: ix.catIdx.get(id)!, id };
  if (ix.grpIdx.has(id)) return { kind: "grp", idx: ix.grpIdx.get(id)!, id };
  if (ix.archIdx.has(id)) return { kind: "arch", idx: ix.archIdx.get(id)!, id };
  return null;
}

function underTag(ix: Index, cats: number[], tag: Interest): boolean {
  assert(ix.rows.length > 0, "the index has rows");
  assert(tag.idx >= 0, "the tag index is not negative");
  assert(ix.catGrp.length === ix.catArch.length, "one group per category");
  assert(Array.isArray(cats), "the categories are a list");
  assert(tag.kind === "cat" || tag.kind === "arch" || tag.kind === "grp", "the tag kind is known");
  return cats.some((c) => (tag.kind === "cat" ? c === tag.idx : tag.kind === "arch" ? ix.catArch[c] === tag.idx : ix.catGrp[c] === tag.idx));
}

function conceptAggregates(state: AppState, cx: CIndex, notes: string[]) {
  assert(cx.rows.length > 0, "the concept index has rows");
  assert(cx.scores.length === cx.rows.length, "one score list per concept");
  assert(cx.text.length === cx.rows.length, "one text per concept");
  assert(Array.isArray(notes), "notes are a list");
  const w = conceptWeightsOf(state);
  assert(w.length === CONCEPT_COMPONENTS.length, "one weight per concept component");
  const sum = sumOf(w);
  const ok = sum === 100;
  if (!ok && state.view === "concepts") notes.push(`The custom concept weights add up to ${sum}, not 100. Every concept aggregate is unknown until they add up to 100.`);
  const agg = cx.scores.map((sc): Agg => (ok ? aggregate(sc, w) : { v: null, lo: 0, hi: 100, missing: ["weights"] }));
  assert(agg.length === cx.rows.length, "one aggregate per concept");
  return { w, sum, ok, agg };
}

function conceptFilter(state: AppState, cx: CIndex, tag: Interest | null): number[] {
  assert(cx.rows.length > 0, "the concept index has rows");
  assert(cx.text.length === cx.rows.length, "one text per concept");
  assert(cx.byId.size === cx.rows.length, "concept ids are unique");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const words = String(state.cq).toLowerCase().split(/\s+/).filter(Boolean);
  const order: number[] = [];
  for (let i = 0; i < cx.rows.length; i++) {
    const r = cx.rows[i]!;
    if (state.cjudge === "full" && r.j !== 2) continue;
    if (state.cjudge === "light" && r.j !== 1) continue;
    if (state.ckind !== "any" && r.k !== state.ckind) continue;
    if (state.ctag && (!tag || !underTag(cx.ix, r.cat, tag))) continue;
    if (state.clevel !== "any" && !(r.lv !== null && r.lv <= LEVELS.indexOf(state.clevel))) continue;
    if (state.csrc === "nlab" && r.nl === null) continue;
    if (state.csrc === "mathlib" && r.decl === null) continue;
    if (state.csrc === "results" && !r.rx.length) continue;
    if (words.length && !words.every((x) => cx.text[i]!.includes(x))) continue;
    order.push(i);
  }
  assert(order.length <= cx.rows.length, "the filter keeps at most every concept");
  return order;
}

function conceptKey(state: AppState, cx: CIndex, agg: Agg[], i: number): number | null {
  assert(Number.isInteger(i), "the concept index is whole");
  assert(cx.rows.length > 0, "the concept index has rows");
  assert(cx.scores.length === cx.rows.length, "one score list per concept");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(cx.text.length === cx.rows.length, "one text per concept");
  assert(i >= 0 && i < cx.rows.length, "the concept index is in range");
  assert(agg.length === cx.rows.length, "one aggregate per concept");
  const r = cx.rows[i]!, a = agg[i]!;
  switch (state.csort) {
    case "score": return a.v;
    case "lo": return a.lo;
    case "hi": return a.hi;
    case "papers": return r.ap;
    case "results": return r.rx.length;
    case "backlinks": return r.nb;
    case "files": return r.mf;
    case "level": return r.lv;
    case "name": return null;
    default: {
      const k = CONCEPT_COMPONENTS.indexOf(state.csort);
      assert(k >= 0, "the concept sort is a component");
      return cx.scores[i]![k]! >= 0 ? cx.scores[i]![k]! : null;
    }
  }
}

function sortConcepts(state: AppState, cx: CIndex, agg: Agg[], order: number[]): void {
  assert(cx.rows.length > 0, "the concept index has rows");
  assert(cx.scores.length === cx.rows.length, "one score list per concept");
  assert(cx.byId.size === cx.rows.length, "concept ids are unique");
  assert(Array.isArray(order), "the order is a list");
  assert(agg.length === cx.rows.length, "one aggregate per concept");
  assert(state.cdir === "asc" || state.cdir === "desc", "the sort direction is known");
  const sign = state.cdir === "asc" ? 1 : -1;
  const keys = new Map(order.map((i) => [i, conceptKey(state, cx, agg, i)]));
  if (state.csort === "name") order.sort((a, b) => sign * cx.rows[a]!.n.localeCompare(cx.rows[b]!.n) || a - b);
  else order.sort((a, b) => {
    const ka = keys.get(a)!, kb = keys.get(b)!;
    if (ka === null && kb !== null) return 1;
    if (kb === null && ka !== null) return -1;
    if (ka !== null && kb !== null && ka !== kb) return sign * (ka - kb);

    return cx.rows[b]!.j - cx.rows[a]!.j || (cx.rows[b]!.ap ?? -1) - (cx.rows[a]!.ap ?? -1) || cx.rows[a]!.n.localeCompare(cx.rows[b]!.n) || a - b;
  });
  assert(keys.size === order.length, "sorting keeps every concept");
}

function conceptsOf(state: AppState, data: Dataset, notes: string[]) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(Array.isArray(notes), "notes are a list");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const cx = cindex(data);
  if (!cx) return null;
  const { w, sum, ok, agg } = conceptAggregates(state, cx, notes);
  const tag = state.ctag ? tagOf(data, state.ctag) : null;
  if (state.ctag && !tag) notes.push(`The concept tag "${String(state.ctag).slice(0, 40)}" is not in the pinned taxonomy, so the filter matches nothing.`);
  const known = knownOf(data);
  const order = conceptFilter(state, cx, tag);
  sortConcepts(state, cx, agg, order);
  let sel = state.csel ? cx.byId.get(state.csel) ?? -1 : -1;
  if (state.csel && sel < 0) notes.push(`The concept "${String(state.csel).slice(0, 60)}" is not in this snapshot.`);
  if (sel < 0) sel = order[0] ?? 0;
  assert(sel >= 0 && sel < cx.rows.length, "the selected concept is in range");
  assert(order.length <= cx.rows.length, "the order lists each concept at most once");
  assert(agg.length === cx.rows.length, "one aggregate per concept");
  const filters = (["cq", "cjudge", "ckind", "ctag", "clevel", "csrc"] as const).filter((k) => state[k] !== FIELDS[k].default).map((k) => ({ key: k, label: FIELDS[k].label, value: String(state[k]) }));
  return {
    weights: w, weightSum: sum, weightsOk: ok, order, filters,
    counts: { concepts: cx.rows.length, full: cx.rows.filter((r) => r.j === 2).length, shown: order.length, shownUnknown: order.filter((i) => agg[i]!.v === null).length, known: Object.keys(known).filter((id) => cx.byId.has(id)).length },
    selected: conceptOf(data, cx, agg, sel),
    top: order.slice(0, 10).map((i) => ({ id: cx.rows[i]!.id, name: cx.rows[i]!.n, score: agg[i]!.v, lo: agg[i]!.lo, hi: agg[i]!.hi })),
  };
}

function conceptOf(data: Dataset, cx: CIndex, agg: Agg[], i: number) {
  assert(Number.isInteger(i), "the concept index is whole");
  assert(cx.scores.length === cx.rows.length, "one score list per concept");
  assert(cx.needs.length === cx.rows.length, "one need list per concept");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(i >= 0 && i < cx.rows.length, "the concept index is in range");
  assert(agg.length === cx.rows.length, "one aggregate per concept");
  assert(cx.texts.length === cx.rows.length, "one text record per concept");
  const r = cx.rows[i]!, t = cx.texts[i]!;
  const tax = data.taxonomy;
  const known = knownOf(data);
  const a = agg[i]!;
  return {
    i, id: r.id, name: r.n, kind: r.k, assessment: r.j === 2 ? "full" : "light", scores: cx.scores[i]!.map(scoreText), score: a.v, lo: a.lo, hi: a.hi, missing: a.missing,
    rank: a.v === null ? null : 1 + agg.filter((b) => b.v !== null && b.v > a.v!).length,
    conf: r.c, level: r.lv === null ? null : LEVELS[r.lv], effort: r.ef, cats: r.cat.map((k) => tax.categories[k]![0]),
    definition: t.def, definitionBasis: t.defb, aliases: t.al, why: t.why, phrases: t.pat, ambiguous: Boolean(r.amb),
    prerequisites: r.pre.map((j) => ({ id: cx.rows[j]!.id, name: cx.rows[j]!.n, known: cx.rows[j]!.id in known })), prerequisiteBasis: r.pk,
    neededBy: cx.needs[i]!.slice(0, 40).map((j) => ({ id: cx.rows[j]!.id, name: cx.rows[j]!.n })), neededByCount: cx.needs[i]!.length,
    results: r.rx.slice(0, 40).map((j) => ({ id: cx.ix.rows[j]!.id, name: cx.ix.rows[j]!.n })), resultCount: r.rx.length,
    mathlib: r.decl ? { decl: r.decl, verified: Boolean(r.dv), files: r.mf, doc: t.doc, module: r.mod, line: r.ln } : null,
    nlab: r.nl ? { page: r.nl, id: r.np, backlinks: r.nb, idea: t.idea } : null,
    papers: r.ap, known: r.id in known ? DEPTHS[known[r.id]!] : null,
  };
}

interface Item { kind: "r" | "c", i: number }
interface Kid extends Item { edge: string }
interface TreeNode { kind: string, id: string, name: string, level: string | null | undefined, band: string, known: boolean, edge: string | null, children: TreeNode[], ref: boolean, cycle: boolean, more: number }

function itemOf(data: Dataset, id: string): Item | null {
  assert(id.length >= 0, "the id has a length");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(data.taxonomy.archives.length > 0, "the taxonomy has archives");
  assert(typeof id === "string", "the id is text");
  const ix = index(data), cx = cindex(data);
  const r = ix.byId.get(migrate(data, id));
  if (r !== undefined) return { kind: "r", i: r };
  const c = cx?.byId.get(id);
  return c !== undefined ? { kind: "c", i: c } : null;
}

const TREE_NODES = 400;

type TreeIndex = ReturnType<typeof index>;
type TreeConcepts = NonNullable<ReturnType<typeof cindex>>;

function treeInfo(ix: TreeIndex, cx: TreeConcepts, known: Record<string, number>, depthIdx: number, it: Item) {
  assert(Number.isInteger(it.i), "the item index is whole");
  assert(ix.rows.length > 0, "the index has rows");
  assert(cx.rows.length > 0, "the concept index has rows");
  assert(typeof known === "object", "the known results are an object");
  const r: { id: string, n: string, lv: number | null, ef: string[] } = it.kind === "r" ? ix.rows[it.i]! : cx.rows[it.i]!;
  assert(it.kind === "r" || it.kind === "c", "the item kind is known");
  assert(depthIdx >= 0 && depthIdx < DEPTHS.length, "the depth index is known");
  const lv = r.lv ?? null;
  return { kind: it.kind === "r" ? "result" : "concept", id: r.id, name: r.n, level: lv === null ? null : LEVELS[lv], band: r.ef ? r.ef[depthIdx] ?? "x" : "x", known: r.id in known };
}

function treeKids(ix: TreeIndex, cx: TreeConcepts, show: string, it: Item) {
  assert(Number.isInteger(it.i), "the item index is whole");
  assert(ix.rows.length > 0, "the index has rows");
  assert(cx.rows.length > 0, "the concept index has rows");
  assert(cx.needs.length === cx.rows.length, "one need list per concept");
  assert(["both", "results", "concepts"].includes(show), "the tree members are known");
  assert(it.i >= 0, "the item index is not negative");
  const out: Kid[] = [];
  if (it.kind === "r") {
    if (show !== "concepts") for (const j of ix.pre[it.i]!) out.push({ kind: "r", i: j, edge: ix.formalPairs.has(`${it.i}>${j}`) ? "judged, formal reference" : "judged" });
    if (show !== "results") for (const j of cx.rc[it.i] ?? []) out.push({ kind: "c", i: j, edge: "key concept" });
  } else if (show !== "results") {
    for (const j of cx.rows[it.i]!.pre) out.push({ kind: "c", i: j, edge: cx.rows[it.i]!.pk });
  }
  for (const k of out) assert(k.i >= 0, "every child index is valid");
  return out;
}

interface TreeRun {
  ix: TreeIndex, cx: TreeConcepts, known: Record<string, number>, depthIdx: number, show: string, tdepth: number,
  expanded: Set<string>, onStack: Set<string>, study: TreeNode[], nodes: number, maxDepth: number,
}
type TreeFrame = { node: TreeNode, k: string, ch: Kid[], depth: number, at: number };

function treeEnter(run: TreeRun, it: Item, depth: number, edge: string | null): { node: TreeNode, frame: TreeFrame | null } {
  assert(run.ix.rows.length > 0, "the index has rows");
  assert(run.cx.rows.length > 0, "the concept index has rows");
  assert(run.nodes >= 0, "the node count is not negative");
  assert(depth >= 0 && depth <= run.tdepth, "the depth is within the tree depth");
  assert(it.kind === "r" || it.kind === "c", "the item kind is known");
  run.nodes++;
  run.maxDepth = Math.max(run.maxDepth, depth);
  const node: TreeNode = { ...treeInfo(run.ix, run.cx, run.known, run.depthIdx, it), edge, children: [], ref: false, cycle: false, more: 0 };
  const k = `${it.kind}${it.i}`;
  if (run.onStack.has(k)) { node.cycle = true; return { node, frame: null }; }
  if (run.expanded.has(k)) { node.ref = true; return { node, frame: null }; }
  run.expanded.add(k);
  const ch = treeKids(run.ix, run.cx, run.show, it);
  if (node.known && depth > 0) { node.more = ch.length; return { node, frame: null }; }
  if (depth >= run.tdepth) { node.more = ch.length; if (!node.known) run.study.push(node); return { node, frame: null }; }
  run.onStack.add(k);
  return { node, frame: { node, k, ch, depth, at: 0 } };
}

function treeWalk(run: TreeRun, root: Item) {
  assert(run.ix.rows.length > 0, "the index has rows");
  assert(run.cx.rows.length > 0, "the concept index has rows");
  assert(root.i >= 0, "the root index is not negative");
  assert(run.nodes === 0, "the walk starts empty");
  assert(run.onStack.size === 0, "the stack starts empty");
  let truncated = false;
  const first = treeEnter(run, root, 0, null);
  const frames = first.frame ? [first.frame] : [];
  for (let f = frames[frames.length - 1]; f !== undefined; f = frames[frames.length - 1]) {
    const c = f.ch[f.at];
    if (c === undefined) {
      run.onStack.delete(f.k);
      if (!f.node.known) run.study.push(f.node);
      frames.pop();
    } else if (run.nodes >= TREE_NODES) {
      truncated = true;
      f.node.more = f.ch.length - f.node.children.length;
      f.at = f.ch.length;
    } else {
      f.at++;
      const child = treeEnter(run, c, f.depth + 1, c.edge);
      f.node.children.push(child.node);
      if (child.frame) frames.push(child.frame);
    }
  }
  assert(frames.length === 0, "every frame is closed");
  assert(run.onStack.size === 0, "no node is left on the stack");
  return { tree: first.node, truncated };
}

function treeOf(state: AppState, data: Dataset, rootId: string) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const ix = index(data), cx = cindex(data);
  assert(typeof rootId === "string", "the root id is text");
  assert(state.tdepth >= 1, "the tree depth is positive");
  const root = itemOf(data, rootId);
  if (!root || !cx) return null;
  const show = state.tshow;
  const run: TreeRun = { ix, cx, known: knownOf(data), depthIdx: DEPTHS.indexOf(state.depth), show, tdepth: state.tdepth, expanded: new Set(), onStack: new Set(), study: [], nodes: 0, maxDepth: 0 };
  const { tree, truncated } = treeWalk(run, root);
  const flat = run.study.map((n) => ({ kind: n.kind, id: n.id, name: n.name, level: n.level, band: n.band }));
  assert(run.nodes >= 1, "the tree has a root");
  assert(run.expanded.size <= run.nodes, "each expanded node was entered");
  return {
    root: tree, nodes: run.nodes, unique: run.expanded.size, maxDepth: run.maxDepth, truncated, depth: state.tdepth, show,
    study: flat, studyCount: flat.length,
    results: flat.filter((n) => n.kind === "result").length, concepts: flat.filter((n) => n.kind === "concept").length,
    knownStops: [...run.expanded].length - flat.length,
  };
}

function popTags(data: Dataset, list: string) {
  assert(list.length >= 0, "the tag list has a length");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(data.taxonomy.archives.length > 0, "the taxonomy has archives");
  assert(data.taxonomy.groups.length > 0, "the taxonomy has groups");
  assert(typeof list === "string", "the tag list is text");
  const pp = popularityPack(data)!;
  assert(pp !== null, "the popularity pack is decoded");
  const ok: { id: string, kind: string, idx: number, name: string }[] = [], unresolved: string[] = [];
  for (const raw of splitList(list)) {
    const t = tagOf(data, raw);
    if (!t) { unresolved.push(raw); continue; }
    const base = t.kind === "cat" ? 0 : t.kind === "arch" ? pp.ncat : pp.ncat + pp.narch;
    ok.push({ id: t.id, kind: t.kind, idx: base + t.idx, name: t.kind === "cat" ? data.taxonomy.categories[t.idx]![1] : t.kind === "arch" ? data.taxonomy.archives[t.idx]![1] : data.taxonomy.groups[t.idx]![1] });
  }
  assert(ok.length + unresolved.length === splitList(list).length, "every tag resolves or is reported");
  return { ok: ok.slice(0, 12), unresolved };
}

type PopItems = PopularityPack["c"];
type PopTag = { id: string, kind: string, idx: number, name: string };
type PopCell = { i: number, counts: number[], all: number, m: (number | null)[] };
interface PopSpan { y0: number, y1: number, from: number, to: number, b0: number, b1: number, all: number }

function rowWindow(scrollTop: number, clientHeight: number, count: number, row: number) {
  assert(count >= 0 && row > 0, "a window covers a count of rows of a positive height");
  const first = Math.min(count, Math.max(0, Math.floor(scrollTop / row) - 10));
  const last = Math.min(count, first + Math.ceil((clientHeight || 600) / row) + 20);
  assert(first >= 0 && first <= last, "the window starts at row zero or later and never passes its end");
  return { first, last };
}

function popSpan(state: AppState, pp: PopularityPack): PopSpan {
  assert(Number.isInteger(pp.bin), "the bin width is whole");
  assert(pp.years.length === 2 && pp.years[0] <= pp.years[1], "the pack covers a year range");
  assert(pp.bin >= 1, "the bin width is positive");
  assert(pp.tags.length > 0, "the pack lists tags");
  assert(pp.ncat > 0 && pp.narch > 0, "the pack counts categories and archives");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const [y0, y1] = pp.years;
  const from = Math.max(y0, state.py0 || y0), to = Math.min(y1, state.py1);
  const b0 = Math.floor((from - y0) / pp.bin), b1 = Math.max(b0 - 1, Math.floor((to - y0) / pp.bin));
  assert(pp.bin > 0, "the bin width is positive");
  assert(pp.tags.length > 0, "the pack lists the all-papers tag");
  return { y0, y1, from, to, b0, b1, all: pp.tags.length - 1 };
}

function popDen(pp: PopularityPack, tags: PopTag[], span: PopSpan): Map<number, number> {
  assert(pp.years.length === 2 && pp.years[0] <= pp.years[1], "the pack covers a year range");
  assert(pp.bin >= 1, "the bin width is positive");
  assert(pp.tags.length > 0, "the pack lists tags");
  assert(span.b0 <= span.b1 + 1, "the bin range is ordered");
  assert(span.all >= 0, "the all-papers tag exists");
  const want = [...tags.map((t) => t.idx), span.all];
  assert(want.length === tags.length + 1, "one denominator per tag and one for all papers");
  assert(Number.isInteger(span.b0) && Number.isInteger(span.b1), "the bin range is whole bins");
  return new Map(want.map((t) => [t, sumOf((pp.den[t] ?? []).slice(span.b0, span.b1 + 1))]));
}

function popRows(items: PopItems, tags: PopTag[], span: PopSpan) {
  assert(span.b0 <= span.b1 + 1, "the bin range is ordered");
  assert(span.all >= 0, "the all-papers tag exists");
  assert(span.y0 <= span.y1, "the year range is ordered");
  assert(typeof items === "object", "the items are a table");
  const rowsOut: { i: number, counts: number[], all: number }[] = [];
  for (const [key, flat] of Object.entries(items)) {
    if (!flat.length) continue;
    assert(flat.length % 3 === 0, "popularity records are triples");
    const counts = tags.map(() => 0);
    let tot = 0;
    for (let k = 0; k < flat.length; k += 3) {
      const t = flat[k], b = flat[k + 1];
      if (b! < span.b0 || b! > span.b1) continue;
      if (t === span.all) tot += flat[k + 2]!;
      else { const j = tags.findIndex((g) => g.idx === t); if (j >= 0) counts[j]! += flat[k + 2]!; }
    }
    if (tot) rowsOut.push({ i: Number(key), counts, all: tot });
  }
  for (const r of rowsOut) assert(r.counts.length === tags.length, "one count per tag");
  return rowsOut;
}

function popMetricOf(state: AppState, den: Map<number, number>, allDen: number) {
  assert(typeof state.pmetric === "string", "the measure is named");
  assert(allDen >= 0, "the all-papers denominator is not negative");
  assert(den.size > 0, "denominators are listed");
  assert(["rate", "count", "lift"].includes(state.pmetric), "the popularity measure is known");
  return (n: number, t: number, itemAll: number): number | null => {
    const d = den.get(t)!;
    assert(d !== undefined, "the tag has a denominator");
    if (state.pmetric === "count") return n;
    if (!d) return null;
    const rate = (PER * n) / d;
    if (state.pmetric === "rate") return round(rate, 3);
    if (n < LIFT_MIN || !itemAll || !allDen) return null;
    return round(rate / ((PER * itemAll) / allDen), 3);
  };
}

function popBest(r: PopCell): number {
  assert(Array.isArray(r.m), "values are a list");
  assert(r.m.length >= 0, "values are listed");
  assert(r.m.length === r.counts.length, "one value per tag");
  return Math.max(-1, ...r.m.filter((v): v is number => v !== null));
}

function popTrend(pp: PopularityPack, tags: PopTag[], span: PopSpan, flat: number[], name: { id: string, n: string }) {
  assert(pp.years.length === 2 && pp.years[0] <= pp.years[1], "the pack covers a year range");
  assert(pp.bin >= 1, "the bin width is positive");
  assert(pp.tags.length > 0, "the pack lists tags");
  assert(span.b0 <= span.b1 + 1, "the bin range is ordered");
  assert(span.all >= 0, "the all-papers tag exists");
  const bins: number[] = [];
  for (let b = span.b0; b <= span.b1; b++) bins.push(b);
  assert(flat.length % 3 === 0, "popularity records are triples");
  const series = [...tags, { id: "all", idx: span.all, name: "all papers" }].map((t) => ({
    tag: t.id,
    rates: bins.map((b) => {
      const d = pp.den[t.idx]?.[b] ?? 0;
      let n = 0;
      for (let k = 0; k < flat.length; k += 3) if (flat[k] === t.idx && flat[k + 1] === b) n += flat[k + 2]!;
      return d >= 100 ? round((PER * n) / d, 3) : null;
    }),
  }));
  assert(series.length === tags.length + 1, "one series per tag and one for all papers");
  return { id: name.id, name: name.n, bins: bins.map((b) => [span.y0 + b * pp.bin, Math.min(span.y1, span.y0 + (b + 1) * pp.bin - 1)]), series };
}

function popDistinct(data: Dataset, pp: PopularityPack, span: PopSpan, flat: number[], allDen: number) {
  assert(pp.years.length === 2 && pp.years[0] <= pp.years[1], "the pack covers a year range");
  assert(pp.bin >= 1, "the bin width is positive");
  assert(pp.tags.length > 0, "the pack lists tags");
  assert(span.b0 <= span.b1 + 1, "the bin range is ordered");
  assert(span.all >= 0, "the all-papers tag exists");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  const byTag = new Map<number, number>();
  let tot = 0;
  assert(flat.length % 3 === 0, "popularity records are triples");
  for (let k = 0; k < flat.length; k += 3) {
    if (flat[k + 1]! < span.b0 || flat[k + 1]! > span.b1) continue;
    if (flat[k] === span.all) tot += flat[k + 2]!;
    else if (flat[k]! < pp.ncat) byTag.set(flat[k]!, (byTag.get(flat[k]!) ?? 0) + flat[k + 2]!);
  }
  return [...byTag].filter(([, n]) => n >= LIFT_MIN).map(([t, n]) => {
    const d = sumOf((pp.den[t] ?? []).slice(span.b0, span.b1 + 1));
    const rate = d ? (PER * n) / d : 0;
    return { tag: pp.tags[t], name: data.taxonomy.categories[t]![1], count: n, rate: round(rate, 3), lift: tot && allDen ? round(rate / ((PER * tot) / allDen), 3) : null };
  }).sort((a, b) => (b.lift ?? 0) - (a.lift ?? 0) || b.count - a.count).slice(0, 12);
}

function popRanking(state: AppState, tags: PopTag[], rowsOut: { i: number, counts: number[], all: number }[], den: Map<number, number>, allDen: number) {
  assert(allDen >= 0, "the all-papers denominator is not negative");
  assert(den.size > 0, "denominators are listed");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const metric = popMetricOf(state, den, allDen);
  const cells: PopCell[] = rowsOut.map((r) => ({ ...r, m: r.counts.map((n, j) => metric(n, tags[j]!.idx, r.all)) }));
  const ranked = cells.filter((r) => popBest(r) > 0).sort((a, b) => popBest(b) - popBest(a) || b.all - a.all || a.i - b.i);
  assert(cells.length === rowsOut.length, "one cell per row");
  return { cells, ranked };
}

function popPerTag(tags: PopTag[], cells: PopCell[], den: Map<number, number>, names: (i: number) => { id: string, n: string }) {
  assert(den.size > 0, "denominators are listed");
  assert(typeof names === "function", "names are looked up by index");
  for (const r of cells) assert(r.m.length === tags.length, "one value per tag");
  return tags.map((t, j) => ({
    tag: t.id, name: t.name, papers: den.get(t.idx) ?? 0,
    top: cells.filter((r) => r.m[j] !== null && r.m[j]! > 0).sort((a, b) => b.m[j]! - a.m[j]! || b.counts[j]! - a.counts[j]! || a.i - b.i).slice(0, 10)
      .map((r) => ({ id: names(r.i).id, name: names(r.i).n, value: r.m[j], count: r.counts[j] })),
  }));
}

function popUnit(state: AppState): string {
  assert(PER > 0 && LIFT_MIN > 0, "the popularity constants are positive");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(["rate", "count", "lift"].includes(state.pmetric), "the popularity measure is known");
  return state.pmetric === "rate" ? `papers that name it per ${PER.toLocaleString("en")} papers with the tag` : state.pmetric === "count" ? "papers that name it" : `rate in the tag / rate in all papers (at least ${LIFT_MIN} papers)`;
}

function popularityOf(state: AppState, data: Dataset, notes: string[]) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(Array.isArray(notes), "notes are a list");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const pp = popularityPack(data);
  const cx = cindex(data);
  if (!pp || !cx) return null;
  const ix = index(data);
  const { ok: tags, unresolved } = popTags(data, state.ptags);
  if (unresolved.length) notes.push(`These arXiv tags are not in the pinned taxonomy and are ignored: ${unresolved.join(", ")}.`);
  const span = popSpan(state, pp);
  const den = popDen(pp, tags, span);
  const items = state.pkind === "concepts" ? pp.c : pp.r;
  const names = (i: number): { id: string, n: string } => (state.pkind === "concepts" ? cx.rows[i]! : ix.rows[i]!);
  const rowsOut = popRows(items, tags, span);
  const allDen = den.get(span.all)!;
  const { cells, ranked } = popRanking(state, tags, rowsOut, den, allDen);
  const describe = (r: PopCell) => ({ i: r.i, id: names(r.i).id, name: names(r.i).n, counts: r.counts, values: r.m, all: r.all, allRate: allDen ? round((PER * r.all) / allDen, 3) : null });
  const matrix = ranked.slice(0, state.pn).map(describe);
  const perTag = popPerTag(tags, cells, den, names);
  const lookup = state.pkind === "concepts" ? cx.byId : ix.byId;
  let sel = state.psel ? lookup.get(state.psel) ?? -1 : -1;
  if (state.psel && sel < 0) notes.push(`"${String(state.psel).slice(0, 60)}" has no popularity record of this kind; the matrix's first row is shown instead.`);
  if (sel < 0 || !items[sel]) sel = matrix[0]?.i ?? -1;
  const flat = sel >= 0 ? items[sel] ?? [] : [];
  const trend = sel >= 0 ? popTrend(pp, tags, span, flat, names(sel)) : null;
  const distinct = sel >= 0 ? popDistinct(data, pp, span, flat, allDen) : null;
  assert(ranked.length <= cells.length, "the ranking is part of the cells");
  assert(matrix.length <= state.pn, "the matrix has at most the requested rows");
  assert(perTag.length === tags.length, "one list per tag");
  assert(rowsOut.length === cells.length, "one cell per row");
  assert(trend === null || trend.series.length === tags.length + 1, "the trend has a series per tag and one for all papers");
  return {
    kind: state.pkind, metric: state.pmetric, unit: popUnit(state),
    tags: tags.map((t) => ({ id: t.id, kind: t.kind, name: t.name, papers: den.get(t.idx) ?? 0 })),
    years: [span.from, span.to], data: pp.years, bin: pp.bin, allPapers: allDen, named: rowsOut.length, matrix, perTag, trend, distinct,
  };
}

function aggregatesOf(state: AppState, ix: Index, notes: string[]) {
  assert(ix.byId.size === ix.rows.length, "row ids are unique");
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.scores.length === ix.rows.length, "one score list per row");
  assert(Array.isArray(notes), "notes are a list");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const w = weightsOf(state);
  assert(w.length === COMPONENTS.length, "one weight per component");
  const sum = sumOf(w);
  const weightsOk = sum === 100;
  if (!weightsOk) notes.push(`The custom weights add up to ${sum}, not 100. Every aggregate score is unknown until they add up to 100.`);
  const agg = ix.scores.map((sc): Agg => (weightsOk ? aggregate(sc, w) : { v: null, lo: 0, hi: 100, missing: ["weights"] }));
  assert(agg.length === ix.rows.length, "one aggregate per row");
  return { w, sum, weightsOk, agg };
}

function contextOf(state: AppState, data: Dataset, ix: Index, agg: Agg[], learn: ReturnType<typeof learning>, notes: string[]): Ctx {
  assert(ix.rows.length > 0, "the index has rows");
  assert(Array.isArray(notes), "notes are a list");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const lookup = (id: string, m: Map<string, number>, what: string) => {
    if (!id) return -1;
    const v = m.get((data.taxonomy.aliases as Record<string, string> | undefined)?.[id] ?? id);
    if (v === undefined) { notes.push(`${what} "${id.slice(0, 40)}" is not in the pinned taxonomy, so the filter matches nothing.`); return -2; }
    return v;
  };
  assert(agg.length === ix.rows.length, "one aggregate per row");
  return {
    agg, learn: learn.out, known: knownOf(data),
    grp: lookup(state.grp, ix.grpIdx, "The group"), arch: lookup(state.arch, ix.archIdx, "The archive"),
    cat: lookup(state.cat, ix.catIdx, "The category"), acat: lookup(state.acat, ix.catIdx, "The application category"),
    words: String(state.q).toLowerCase().split(/\s+/).filter(Boolean),
  };
}

function orderOf(state: AppState, ix: Index, ctx: Ctx): number[] {
  assert(ctx.agg.length === ix.rows.length, "one aggregate per row");
  assert(ctx.words.length >= 0, "search words are listed");
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.isResult.length === ix.rows.length, "one result flag per row");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const agg = ctx.agg;
  const order: number[] = [];
  for (let i = 0; i < ix.rows.length; i++) if (passes(state, ix, i, ctx)) order.push(i);
  assert(state.dir === "asc" || state.dir === "desc", "the sort direction is known");
  const sign = state.dir === "asc" ? 1 : -1;
  const keys = new Map(order.map((i) => [i, sortKey(state.sort, ix, i, ctx)]));
  order.sort((a, b) => {
    const ka = keys.get(a)!, kb = keys.get(b)!;
    if (ka === null && kb !== null) return 1;
    if (kb === null && ka !== null) return -1;
    if (ka !== null && kb !== null && ka !== kb) return sign * (ka - kb);

    return (ix.rows[a]!.rk ?? 999999) - (ix.rows[b]!.rk ?? 999999) || agg[b]!.hi - agg[a]!.hi || (ix.rows[b]!.roi_score ?? ix.rows[b]!.pl ?? -1) - (ix.rows[a]!.roi_score ?? ix.rows[a]!.pl ?? -1) || ix.rows[a]!.n.localeCompare(ix.rows[b]!.n) || a - b;
  });
  if (state.sort === "name") order.sort((a, b) => sign * ix.rows[a]!.n.localeCompare(ix.rows[b]!.n) || a - b);
  assert(order.length <= ix.rows.length, "the order lists each row at most once");
  return order;
}

function countsOf(data: Dataset, ix: Index, agg: Agg[], order: number[]) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.isResult.length === ix.rows.length, "one result flag per row");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  const knownMap = knownOf(data);
  assert(order.length <= ix.rows.length, "the order lists each row at most once");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  return {
    records: ix.rows.length,
    results: ix.isResult.filter(Boolean).length,
    shown: order.length,
    shownUnknown: order.filter((i) => agg[i]!.v === null).length,
    known: Object.keys(knownMap).filter((id) => ix.byId.has(id)).length,
    knownConcepts: Object.keys(knownMap).filter((id) => cindex(data)?.byId.has(id)).length,
    formalUnnamed: data.coverage.formal.unnamed_unscored,
  };
}

function recommendations(data: Dataset, ix: Index, agg: Agg[], order: number[], learn: ReturnType<typeof learning>) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(Array.isArray(order), "the order is a list");
  const knownMap = knownOf(data);
  const recIdx = order.filter((i) => learn.out.has(i)).sort((a, b) => learn.out.get(b)!.key - learn.out.get(a)!.key || learn.out.get(b)!.hi - learn.out.get(a)!.hi || (ix.rows[b]!.pl ?? -1) - (ix.rows[a]!.pl ?? -1) || ix.rows[a]!.n.localeCompare(ix.rows[b]!.n) || a - b);
  const recs = recIdx.slice(0, 25).map((i) => {
    const rec = learn.out.get(i)!;
    const r = ix.rows[i]!;
    assert(rec.lo <= rec.hi, "the priority interval is ordered");
    return {
      i, id: r.id, name: r.n, type: r.t, p: rec.p, lo: rec.lo, hi: rec.hi, complete: rec.p !== null, comps: compsText(rec),
      score: agg[i]!.v, scoreLo: agg[i]!.lo, scoreHi: agg[i]!.hi, band: rec.band, shifted: rec.shifted, level: LEVELS[r.lv],
      missing: rec.missingPre.map((j) => ({ id: ix.rows[j]!.id, name: ix.rows[j]!.n })),
      later: rec.later.slice(0, 6).map((j) => ({ id: ix.rows[j]!.id, name: ix.rows[j]!.n })), laterCount: rec.later.length,
      knownDepth: r.id in knownMap ? DEPTHS[knownMap[r.id]!] : null,
    };
  });
  assert(recs.length <= 25, "at most 25 recommendations");
  return { recIdx, recs };
}

function pinsOf(state: AppState, data: Dataset, ix: Index, agg: Agg[], notes: string[]) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  assert(Array.isArray(notes), "notes are a list");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const pins = splitList(state.pins).map((id) => ({ id, i: ix.byId.get(migrate(data, id)) ?? -1 }));
  const unresolvedPins = pins.filter((p) => p.i < 0).map((p) => p.id);
  if (unresolvedPins.length) notes.push(`These pinned results are not in this snapshot: ${unresolvedPins.join(", ")}.`);
  const pinned = pins.filter((p) => p.i >= 0).map((p) => rowSummary(ix, agg, p.i));
  assert(pinned.length + unresolvedPins.length === pins.length, "every pin resolves or is reported");
  return pinned;
}

function learnSummary(state: AppState, learn: ReturnType<typeof learning>, recIdx: number[], recs: ReturnType<typeof recommendations>["recs"]) {
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(state.budget >= 1 && state.budget <= 5, "the study budget is a band");
  assert(Array.isArray(recIdx), "the candidates are a list");
  assert(recs.length <= recIdx.length, "the shown recommendations come from the candidates");
  return {
    baseline: !learn.interests.length, interests: learn.interests.map((x) => x.id), depth: state.depth, reader: state.reader, budget: state.budget,
    excludedKnown: learn.excludedKnown, candidates: recIdx.length, incomplete: recIdx.filter((i) => learn.out.get(i)!.p === null).length, recs,
  };
}

function derive(state: AppState, data: Dataset) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(data.cases.cases.length > 0, "the dataset has cases");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(state.budget >= 1 && state.budget <= 5, "the study budget is a band");
  const ix = index(data);
  const notes: string[] = [];
  const { w, sum, weightsOk, agg } = aggregatesOf(state, ix, notes);
  const learn = learning(state, data, ix, agg);
  if (learn.unresolved.length) notes.push(`These interests are not arXiv ids of the pinned taxonomy and are ignored: ${learn.unresolved.join(", ")}.`);
  const ctx = contextOf(state, data, ix, agg, learn, notes);
  const order = orderOf(state, ix, ctx);
  const counts = countsOf(data, ix, agg, order);
  const { recIdx, recs } = recommendations(data, ix, agg, order, learn);
  let selIdx = state.sel ? ix.byId.get(migrate(data, state.sel)) ?? -1 : -1;
  if (state.sel && selIdx < 0) notes.push(`The result "${state.sel.slice(0, 60)}" is not in this snapshot.`);
  if (selIdx < 0) selIdx = recs[0]?.i ?? order[0] ?? 0;
  assert(selIdx >= 0 && selIdx < ix.rows.length, "the selected row is in range");
  const selected = selectedOf(state, data, ix, agg, learn, selIdx);
  if (state.view === "tree" && state.troot && !itemOf(data, state.troot)) notes.push(`The tree root "${String(state.troot).slice(0, 60)}" is neither a result nor a concept of this snapshot; the selected result is the root instead.`);
  const pinned = pinsOf(state, data, ix, agg, notes);
  assert(order.length === counts.shown, "the shown count matches the order");
  assert(recs.length <= recIdx.length, "the shown recommendations come from the candidates");
  assert(selected.i === selIdx, "the selected summary is for the selected row");
  assert(w.length === COMPONENTS.length, "one weight per component");
  assert(counts.shownUnknown <= counts.shown, "the unknown count is within the shown count");
  return {
    snapshot: data.snapshot.id,
    weights: w, weightSum: sum, weightsOk, preset: state.preset,
    excluded: COMPONENTS.filter((_, k) => w[k] === 0),
    filters: activeFilters(state),
    counts,
    order,
    learn: learnSummary(state, learn, recIdx, recs),
    selected,
    pinned,
    compare: comparison(data, ix, state.cmp, w),
    fields: history(state, data, ix, agg),
    sensitivity: sensitivity(ix, agg, w, weightsOk),
    concepts: state.view === "concepts" ? conceptsOf(state, data, notes) : null,
    tree: state.view === "tree" ? treeOf(state, data, state.troot && itemOf(data, state.troot) ? state.troot : selected.id) : null,
    popularity: state.view === "popularity" ? popularityOf(state, data, notes) : null,
    notes,
  };
}

function migrate(data: Dataset, id: string): string {
  assert(id.length >= 0, "the id has a length");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(typeof id === "string", "the id is text");
  assert(Array.isArray(data.snapshot.identity_map ?? []), "the identity map is a list");
  const m = (data.snapshot.identity_map ?? []).find((e): e is { from: string, to: string } => (e as { from?: string }).from === id);
  return m ? m.to : id;
}

function rowSummary(ix: Index, agg: Agg[], i: number) {
  assert(Number.isInteger(i), "the row index is whole");
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.scores.length === ix.rows.length, "one score list per row");
  assert(ix.isResult.length === ix.rows.length, "one result flag per row");
  assert(i >= 0 && i < ix.rows.length, "the row index is in range");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  const r = ix.rows[i]!;
  const a = agg[i]!;
  return { i, id: r.id, name: r.n, type: r.t, scores: ix.scores[i]!.map(scoreText), score: a.v, lo: a.lo, hi: a.hi, missing: a.missing, conf: r.c, ev: r.ev, consistency: consistency(ix, i), level: LEVELS[r.lv], formal: Boolean(r.f), decl: r.decl, effort: r.ef };
}

function selectedOf(state: AppState, data: Dataset, ix: Index, agg: Agg[], learn: ReturnType<typeof learning>, i: number) {
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.scores.length === ix.rows.length, "one score list per row");
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(i >= 0 && i < ix.rows.length, "the row index is in range");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  const r = ix.rows[i]!;
  const path = prerequisitePath(data, ix, i);
  const rels = relationsOf(ix, i);

  const relations: Record<string, { count: number, items: Relation[] }> = {};
  for (const [type, list] of Object.entries(rels)) relations[type] = { count: list.length, items: list.slice(0, 40) };
  const rec = learn.out.get(i);
  const tax = data.taxonomy;
  assert(DEPTHS.includes(state.depth), "the learning depth is known");
  assert(path.order.length > 0, "the path has the selected row");
  assert(path.order[path.order.length - 1] === i, "the path ends at the selected row");
  assert(agg[i]!.lo <= agg[i]!.hi, "the score interval is ordered");
  assert(r.lv >= 0 && r.lv < LEVELS.length, "the reader level is known");
  assert(tax.categories.length > 0, "the taxonomy has categories");
  return {
    ...rowSummary(ix, agg, i),
    atlas: r.rk != null || r.role_v2 != null ? {
      rank: r.rk ?? null,
      part: r.atlas_part ?? null,
      partName: r.atlas_part != null ? (ATLAS_PART_NAMES[r.atlas_part] ?? null) : null,
      role: r.role_v2 ?? null,
      roleName: r.rl ?? (r.role_v2 ? (ATLAS_ROLE_NAMES[r.role_v2] ?? r.role_v2) : null),
      ladder: r.area ?? r.ladder_v2 ?? r.lad ?? null,
      subfield: r.subfield ?? null,
      roiScore: r.roi_score ?? r.pl ?? null,
      infoGain: r.info_gain ?? null,
      whenToPull: r.when_to_pull ?? null,
      twinKind: r.twin_kind ?? null,
      twins: (r.twin_cids ?? []).map((cid) => {
        const j = ix.byId.get(cid);
        if (j === undefined) return { id: cid, name: cid, rank: null, twinKind: null };
        const tr = ix.rows[j]!;
        return { id: tr.id, name: tr.n, rank: tr.rk ?? null, twinKind: tr.twin_kind ?? null };
      }),
      dagUp: (r.dag_up ?? []).map((cid) => {
        const j = ix.byId.get(cid);
        if (j === undefined) return { id: cid, name: cid, rank: null };
        const tr = ix.rows[j]!;
        return { id: tr.id, name: tr.n, rank: tr.rk ?? null };
      }),
      dagDown: (r.dag_down ?? []).map((cid) => {
        const j = ix.byId.get(cid);
        if (j === undefined) return { id: cid, name: cid, rank: null };
        const tr = ix.rows[j]!;
        return { id: tr.id, name: tr.n, rank: tr.rk ?? null };
      }),
      dagDrives: (r.dag_drives ?? []).map((cid) => {
        const j = ix.byId.get(cid);
        if (j === undefined) return { id: cid, name: cid, rank: null };
        const tr = ix.rows[j]!;
        return { id: tr.id, name: tr.n, rank: tr.rk ?? null };
      }),
      tsPapers: r.ts_papers ?? null,
      tsCats: r.ts_cats ?? null,
      homonymNote: r.homonym_note ?? null,
      reviewed: Boolean(r.rev),
    } : null,
    second: r.s2, conf2: r.c2,
    cats: r.cat.map((k) => tax.categories[k]![0]), acats: r.acat.map((k) => tax.categories[k]![0]),
    sources: r.src, evidenceKinds: r.evk,
    measures: { statement: r.st, statementBasis: r.stb, proof: r.sp, proofBasis: r.spb, proofTerm: r.pu, hypotheses: r.hy, dataArguments: r.nd, typeclasses: r.ncl, dependents: r.dep, axioms: r.ax, sorry: r.sorry ?? null },
    uses: { application: r.ua, influence: r.ui, restatements: r.rs, theoremgraph: r.tg }, year: r.yr,
    learning: rec ? { p: rec.p, lo: rec.lo, hi: rec.hi, comps: compsText(rec), band: rec.band, shifted: rec.shifted } : null,
    path: {
      steps: path.order.map((j) => ({ id: ix.rows[j]!.id, name: ix.rows[j]!.n, band: ix.rows[j]!.ef[DEPTHS.indexOf(state.depth)], level: LEVELS[ix.rows[j]!.lv], cycle: ix.cycleOf.has(j) })),
      cycles: path.cycles.map((c) => c.map((j) => ix.rows[j]!.id)),
      uncertain: path.edges.filter((e) => !e.supported).length, supported: path.edges.filter((e) => e.supported).length,
      knownStops: path.knownStops.map((j) => ix.rows[j]!.id),
    },
    relations,
    inCases: data.cases.cases.filter((k) => ix.cases.get(k.id)!.has(r.id)).map((k) => k.id),
    rank: agg[i]!.v === null ? null : 1 + agg.filter((a) => a.v !== null && a.v > agg[i]!.v!).length,
  };
}

interface Sens { id: string, name: string, first: number | null, second: number | null, rank1: number | null, rank2: number | null, consistency: string, shift: number | null }

function sensitivity(ix: Index, agg: Agg[], w: number[], ok: boolean): Sens[] {
  assert(ix.rows.length > 0, "the index has rows");
  assert(ix.scores.length === ix.rows.length, "one score list per row");
  assert(ix.isResult.length === ix.rows.length, "one result flag per row");
  assert(agg.length === ix.rows.length, "one aggregate per row");
  assert(w.length === COMPONENTS.length, "one weight per component");
  if (!ok) return [];
  const known = agg.filter((a) => a.v !== null).map((a) => a.v!).sort((a, b) => b - a);
  const rankOf = (v: number, self: number) => {
    assert(Number.isFinite(v) && Number.isFinite(self), "ranks compare finite scores");
    let lo = 0, hi = known.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (known[m]! > v) lo = m + 1; else hi = m; }

    return 1 + lo - (self > v ? 1 : 0);
  };
  const out: Sens[] = [];
  assert(known.length <= agg.length, "known scores come from the aggregates");
  for (let i = 0; i < ix.rows.length; i++) {
    const s2 = ix.scores2[i];
    if (!s2) continue;
    const a = agg[i]!.v, b = aggregate(s2, w).v;
    out.push({ id: ix.rows[i]!.id, name: ix.rows[i]!.n, first: a, second: b, rank1: a === null ? null : rankOf(a, a), rank2: b === null || a === null ? null : rankOf(b, a), consistency: consistency(ix, i), shift: null });
  }
  for (const e of out) e.shift = e.rank1 !== null && e.rank2 !== null ? e.rank2 - e.rank1 : null;
  for (const e of out) assert(e.rank1 === null || e.rank1 >= 1, "ranks start at 1");
  return out.sort((x, y) => Math.abs(y.shift ?? 0) - Math.abs(x.shift ?? 0) || x.name.localeCompare(y.name));
}

function csvCell(v: unknown) {
  assert(typeof v !== "function" && typeof v !== "symbol", "a cell is plain data");
  if (v === null || v === undefined) return "";
  if (typeof v === "number") return String(v);
  let s = String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  assert(typeof s === "string", "a cell becomes text");
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

type Derived = ReturnType<typeof derive>;

interface FieldsView {
  view: string, label: string, unit: string, basis: string, tags: string, level: string, note: string | null, undated?: number,
  years?: number[], keys?: string[], counts?: number[][], total?: number[], shares?: (number[] | null)[], records?: number,
  bars?: { key: string, results: number, formal: number, dependents: number, share: number | null }[],
  steps?: { year: number, value: number | null, text: string | null, by: string }[], undatedEntries?: string[], direction?: string,
  changes?: { id: string, name: string, first: string, second: string | null, components: string[], consistency: string }[],
}

function csv(state: AppState, d: Derived, data: Dataset) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(d.weights.length === COMPONENTS.length, "one weight per component");
  assert(Array.isArray(d.order), "the order is a list");
  const ix = index(data);
  const tax = data.taxonomy;
  const wtext = COMPONENTS.map((k, j) => `${k} ${d.weights[j]}`).join("; ");
  const head = ["id", "name", "type", "atlas_rank", "role_v2", "area", "subfield", "roi_score", "twin_kind", "ts_papers", "ts_cats", "overall", "interval_low", "interval_high", "missing", "weights", ...COMPONENTS, "confidence", "evidence", "consistency", "theorem_categories", "application_categories", "reader_level", "formal", "declaration", "sources", "link"];
  const lines = [head.join(",")];
  for (const i of d.order) {
    assert(i >= 0 && i < ix.rows.length, "the listed row is in range");
    const r = ix.rows[i]!;
    assert(r.lv >= 0 && r.lv < LEVELS.length, "the reader level is known");
    const a: { v: number | null, lo: number | null, hi: number | null, missing: string[] } = d.weightsOk ? aggregate(ix.scores[i]!, d.weights) : { v: null, lo: null, hi: null, missing: ["weights"] };
    const link = r.decl ? `https://github.com/leanprover-community/mathlib4/search?q=${encodeURIComponent(r.decl)}` : r.id.startsWith("wd:") ? `https://www.wikidata.org/wiki/${r.id.slice(3)}` : r.id.startsWith("nl:") ? "https://ncatlab.org/nlab/" : "";
    lines.push([r.id, r.n, r.t, r.rk ?? "", r.role_v2 ?? "", r.area ?? r.ladder_v2 ?? r.lad ?? "", r.subfield ?? "", r.roi_score ?? r.pl ?? "", r.twin_kind ?? "", r.ts_papers ?? "", r.ts_cats ?? "", a.v === null ? "unknown" : a.v, a.lo, a.hi, a.missing.join("; ") || "none", wtext, ...ix.scores[i]!.map(scoreText), r.c, r.ev, consistency(ix, i),
      r.cat.map((k) => tax.categories[k]![0]).join("; ") || "unclassified", r.acat.map((k) => tax.categories[k]![0]).join("; ") || "unclassified",
      LEVELS[r.lv], r.f ? "yes" : "no", r.decl ?? "", r.src.join("; "), link].map(csvCell).join(","));
  }
  assert(lines.length === d.order.length + 1, "one line per listed row and a header");
  assert(head.length === 16 + COMPONENTS.length + 10, "the header names every column");
  return `${lines.join("\r\n")}\r\n`;
}

function conceptCsv(state: AppState, c: NonNullable<Derived["concepts"]>, data: Dataset) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(typeof state === "object" && state !== null, "the state is an object");
  const cx = cindex(data)!;
  assert(cx !== null, "the concept index is built");
  assert(c.weights.length === CONCEPT_COMPONENTS.length, "one weight per concept component");
  const tax = data.taxonomy;
  const head = ["id", "name", "kind", "assessment", "overall", "interval_low", "interval_high", ...CONCEPT_COMPONENTS, "confidence", "reader_level", "arxiv_categories", "arxiv_papers", "results_naming_it", "nlab_page", "nlab_backlinks", "mathlib", "mathlib_files"];
  const lines = [head.join(",")];
  for (const i of c.order) {
    assert(i >= 0 && i < cx.rows.length, "the listed concept is in range");
    const r = cx.rows[i]!;
    assert(r.j === 1 || r.j === 2, "the concept assessment is light or full");
    const a: { v: number | null, lo: number | null, hi: number | null } = c.weightsOk ? aggregate(cx.scores[i]!, c.weights) : { v: null, lo: null, hi: null };
    lines.push([r.id, r.n, r.k, r.j === 2 ? "full" : "light", a.v === null ? "unknown" : a.v, a.lo, a.hi, ...cx.scores[i]!.map(scoreText), r.c, r.lv === null ? "" : LEVELS[r.lv],
      r.cat.map((k) => tax.categories[k]![0]).join("; "), r.ap ?? "", r.rx.length, r.nl ?? "", r.nb ?? "", r.decl ?? "", r.mf ?? ""].map(csvCell).join(","));
  }
  assert(lines.length === c.order.length + 1, "one line per listed concept and a header");
  assert(head.length === 7 + CONCEPT_COMPONENTS.length + 9, "the header names every column");
  return `${lines.join("\r\n")}\r\n`;
}

function profileOf(state: AppState, data: Dataset) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(state.budget >= 1 && state.budget <= 5, "the study budget is a band");
  assert(typeof state.preset === "string", "the preset is a name");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  return { schema: PROFILE_SCHEMA, snapshot: data.snapshot.id, known: { ...knownOf(data) }, interests: state.interests, stance: state.preset, depth: state.depth, reader: state.reader, budget: state.budget, weights: weightsOf(state) };
}

function readProfile(json: string, data: Dataset) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(typeof json === "string", "the profile is text");

  let parsed: unknown;
  try { parsed = JSON.parse(json); } catch { throw new Error("The file is not JSON."); }
  let doc = parsed as Record<string, unknown> | null;
  if (doc && doc.schema === EXPORT_SCHEMA) doc = doc.profile as Record<string, unknown> | null;
  if (!doc || typeof doc !== "object" || doc.schema !== PROFILE_SCHEMA) throw new Error(`The file is not a ${PROFILE_SCHEMA} profile or a ${EXPORT_SCHEMA} export.`);
  if (!doc.known || typeof doc.known !== "object" || Array.isArray(doc.known)) throw new Error("The profile has no known-results object.");
  const ix = index(data);
  assert(doc.schema === PROFILE_SCHEMA, "the document is a profile");
  assert(typeof doc.known === "object", "the profile has a known-results object");

  const known: Record<string, number> = {};

  const unresolved: string[] = [];
  for (const [id, depth] of Object.entries(doc.known)) {
    if (typeof depth !== "number" || !Number.isInteger(depth) || depth < 0 || depth > 2) throw new Error(`The depth of ${id.slice(0, 40)} is not 0, 1 or 2.`);
    const now = migrate(data, id);
    if (ix.byId.has(now) || cindex(data)?.byId.has(now)) known[now] = Math.max(known[now] ?? 0, depth);
    else unresolved.push(id);
  }

  const state: Record<string, unknown> = {};
  if (typeof doc.interests === "string") state.interests = doc.interests;
  if (typeof doc.depth === "string") state.depth = doc.depth;
  if (typeof doc.reader === "string") state.reader = doc.reader;
  if (typeof doc.budget === "number" && Number.isInteger(doc.budget)) state.budget = doc.budget;
  if (typeof doc.stance === "string") state.preset = doc.stance;
  const weights = doc.weights;
  if (doc.stance === "custom" && Array.isArray(weights)) COMPONENTS.forEach((k, j) => { state[`w_${k}`] = weights[j]; });
  for (const x of Object.values(known)) assert(x >= 0 && x <= 2, "known depths are 0 to 2");
  assert(Object.keys(known).length + unresolved.length >= 0, "known and unresolved ids are listed");
  assert(state.budget === undefined || typeof state.budget === "number", "a budget is a number");
  return { known, state, unresolved, from: doc.snapshot ?? null, migrated: doc.snapshot !== data.snapshot.id };
}

function exportJson(state: AppState, d: Derived, data: Dataset) {
  assert(data.taxonomy.categories.length > 0, "the taxonomy has categories");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(d.weights.length === COMPONENTS.length, "one weight per component");
  const det = detail(data);
  if (!det) return null;
  const ix = index(data);
  const ids = [...new Set([d.selected.i, ...d.pinned.map((p) => p.i)])];
  const tax = data.taxonomy;
  const records = ids.map((i) => {
    const r = ix.rows[i]!, x = det[i]!;
    assert(i >= 0 && i < ix.rows.length, "the exported row is in range");
    assert(x !== undefined, "the detail pack has the row");
    assert(data.snapshot.judges[r.jd] !== undefined, "the first judge is listed");
    return {
      id: r.id, name: r.n, type: r.t, aliases: x.al, arxiv_categories: r.cat.map((k) => tax.categories[k]![0]), application_categories: r.acat.map((k) => tax.categories[k]![0]),
      statement: { declaration: x.sig, conclusion: x.concl, hypotheses: x.hyps, typeclasses: x.cls, module: x.mod, declarations: x.decls, restatements: x.rs },
      evidence: x.evs, relations: Object.values(relationsOf(ix, i)).flat(),
      assessments: [{ judge: data.snapshot.judges[r.jd]!.id, prompt: data.snapshot.prompt_versions[r.pv], scores: r.s, confidence: r.c, explanation: x.why }, ...(r.s2 ? [{ judge: data.snapshot.judges[r.jd2!]!.id, prompt: data.snapshot.prompt_versions[r.pv2!], pass: 2, scores: r.s2, confidence: r.c2, explanation: x.why2 }] : [])],
      aggregate: aggregate(ix.scores[i]!, d.weights), consistency: consistency(ix, i), measures: d.selected.i === i ? d.selected.measures : null,
      learning: { level: LEVELS[r.lv], effort: Object.fromEntries(DEPTHS.map((k, j) => [k, r.ef[j]])), prerequisites: ix.pre[i]!.map((j) => ix.rows[j]!.id), concepts: x.cn },
    };
  });
  const counts = d.counts;
  assert(records.length === ids.length, "one record per exported id");
  assert(ids.includes(d.selected.i), "the selected result is exported");
  assert(det.length === ix.rows.length, "one detail record per row");
  return {
    schema: EXPORT_SCHEMA, snapshot: data.snapshot, rubric_version: data.rubric.version, learn_rule: LEARN_RULE,
    view: { state, weights: d.weights, excluded: d.excluded, filters: d.filters, shown: counts.shown },
    profile: profileOf(state, data), records,
    path: d.selected.path,
  };
}

function scoreLabel(v: number | null): string {
  assert(v === null || Number.isFinite(v), "a score is null or finite");
  assert(v === null || v >= 0, "a score is not negative");
  return v === null ? "unknown" : (Math.round(v * 100) / 100).toFixed(2).replace(/\.?0+$/, "");
}

function bandLabel(band: string | undefined): string {
  assert(band === undefined || typeof band === "string", "a band is text");
  assert(band === "x" || Number(band) >= 1, "a band is x or a number from 1");
  return band === "x" ? "does not apply" : `band ${band} (${BANDS[Number(band) - 1]})`;
}

export type { AppState, Derived, FieldsView };

export {
  setGunzip, SLUG, SCHEMA_VERSION, FIELDS, EXAMPLES, COMPONENTS, COMPONENT_NAMES, PRESETS, LEVELS, LEVEL_NAMES, DEPTHS, BANDS, COLUMNS, ATLAS_ROLES, ATLAS_ROLE_NAMES, ATLAS_LADDERS, ATLAS_SUBFIELDS_BY_AREA, ATLAS_SUBFIELDS, ATLAS_PART_NAMES, LEARN_WEIGHTS, LEARN_RULES, SEARCH_HELP, REL_ORDER, CASE_FORMULAS, PROFILE_SCHEMA, EXPORT_SCHEMA, CONCEPT_COMPONENTS, CONCEPT_COMPONENT_NAMES, CONCEPT_PRESETS, LIFT_MIN, TREE_NODES,
  popularityPack, rowWindow, cindex, treeOf, conceptCsv,
  derive, parseDataset, prime, core, detail, index, aggregate, weightsOf, comparison, history,
  prerequisitePath, csv, csvCell, profileOf, readProfile, exportJson, splitList, scoreLabel, bandLabel, scoreText, migrate,
};
