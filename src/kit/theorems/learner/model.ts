import type { Example, Field, Fields, StateOf } from "../kit/kit.ts";
import { assertPackBlob, assertShape, type Shape } from "../kit/parse.ts";
import type { CorePack, Dataset } from "./types.ts";

type Segment = string | [string, number];
type Theorem = CorePack["theorems"][number];
type Proof = CorePack["proofs"][number];
type Step = Proof["stp"][number];
type Concept = CorePack["concepts"][number];
type Surface = NonNullable<ReturnType<typeof proofSurface>>;
type NodeKind = "concept" | "proof" | "mechanism" | "theorem";
type Adjacent = { to: string, type: string, label: string, dir: string };

interface GraphGroup {
  type: string;
  dir: string;
  total: number;
  items: { id: string, label: string, kind: NodeKind, edge: string }[];
}

interface GraphNode { id: string; d: number; kind: NodeKind; label: string; open: boolean }
interface GraphEdge { from: string; to: string; type: string; label: string }
interface Graph {
  focus: string | null;
  entry: ReturnType<typeof entryPoints>;
  nodes: GraphNode[];
  edges: GraphEdge[];
  lists: GraphList[];
  open: string[];
}

interface GraphList {
  id: string;
  label: string;
  kind: NodeKind;
  groups: GraphGroup[];
}

interface TreeNode {
  id: string;
  kind: NodeKind;
  name: string;
  level: string | null | undefined;
  band: string;
  known: boolean;
  edge: string | null;
  children: TreeNode[];
  ref: boolean;
  cycle: boolean;
  more: number;
}

interface Hit {
  kind: "theorem" | "concept";
  i: number;
  id: string;
  name: string;
  type: string;
  proofs: number;
  decl: string | null;
  rank: number;
  atlasRank?: number | null;
  area?: string | null;
  subfield?: string | null;
  role?: string | null;
  roleName?: string | null;
  roi?: number | null;
  reviewed?: boolean;
  infoGain?: string | null;
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const SLUG = "theorem-learner";
const SCHEMA_VERSION = 1;
const VIEWS = ["proof", "graph", "tree", "concepts", "find", "about"] as const;
const LEVELS = ["school", "undergrad", "graduate", "research"];
const LEVEL_NAMES = ["school", "undergraduate", "graduate", "research"];
const DEPTHS = ["understand", "apply", "prove"] as const;
const BANDS = ["under 1 hour", "hours", "days", "weeks", "months"];
const COMPONENT_NAMES = ["Effectiveness", "Research influence", "Practical impact", "Reach", "Low hypothesis burden", "Proof simplicity", "Application simplicity"];
const CONCEPT_COMPONENT_NAMES = ["Unifying power", "Research influence", "Practical impact", "Reach", "Low prerequisite burden", "Example accessibility", "Computability"];
const PRESETS = { balanced: [25, 25, 20, 15, 5, 5, 5], practitioner: [25, 10, 35, 15, 5, 2, 8], researcher: [25, 35, 10, 15, 5, 7, 3] };
const CONCEPT_PRESETS = { balanced: [25, 25, 20, 15, 5, 5, 5], practitioner: [20, 10, 35, 15, 5, 5, 10], researcher: [25, 35, 10, 15, 5, 7, 3] };
const PAGE = 25;
const DEFAULT_THEOREM = "wd:Q752375";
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

const EDGE_TYPES = {
  defines: { label: "defines", pattern: "solid" },
  "used-at": { label: "used at", pattern: "dotted" },
  supplies: { label: "supplies", pattern: "dash-dot" },
  proves: { label: "proves", pattern: "thick" },
  "special-case-of": { label: "special case of", pattern: "dashed" },
  "occurs-in": { label: "occurs in", pattern: "long-dash" },
};
const GRAPH_CAP = 10;
const TREE_NODES = 300;

function en<const V extends readonly string[]>(key: string, label: string, values: V, def: V[number]): Field<V[number]> {
  assert(key.length > 0 && label.length > 0, "an enum field has a key and a label");
  assert(values.length > 0, "an enum field has values");
  assert(values.includes(def), "the default is one of the values");
  assert(new Set<string>(values).size === values.length, "enum values are unique");
  return { type: "enum", label, values, default: def };
}

function int(label: string, def: number, min: number, max: number): Field<number> {
  assert(label.length > 0, "an integer field has a label");
  assert(Number.isInteger(def) && Number.isInteger(min) && Number.isInteger(max), "integer field bounds are integers");
  assert(min <= max, "the minimum is at most the maximum");
  assert(def >= min && def <= max, "the default is inside the bounds");
  return { type: "integer", label, default: def, min, max, step: 1 };
}

function str(label: string, def: string = ""): Field<string> {
  assert(label.length > 0, "a string field has a label");
  assert(typeof def === "string", "the default is text");
  return { type: "string", label, default: def };
}

const FIELDS = {
  view: en("view", "View", VIEWS, "proof"),
  sel: str("Theorem"),
  proof: str("Proof"),
  step: str("Step"),
  hyp: str("Hypothesis"),
  concept: str("Concept"),
  fq: str("Search"),
  fkind: en("fkind", "Search in", ["all", "theorems", "concepts", "declarations"], "all"),
  farea: str("Area"),
  fsf: str("Subfield"),
  frole: en("frole", "Atlas role", ["any", ...ATLAS_ROLES], "any"),
  fstudy: en("fstudy", "Study status", ["any", "reviewed", "frontier", "unreviewed"], "any"),
  fsort: en("fsort", "Sort by", ["atlas_rank", "roi", "relevance", "name"], "atlas_rank"),
  fpage: int("Search page", 0, 0, 100000),
  gfocus: str("Graph focus"),
  gopen: str("Expanded graph nodes"),
  troot: str("Tree root"),
  tdepth: int("Tree depth", 3, 1, 6),
  tshow: en("tshow", "Tree members", ["both", "results", "concepts"], "both"),
  depth: en("depth", "Learning depth", DEPTHS, "understand"),
  preset: en("preset", "Score weights", ["balanced", "practitioner", "researcher"], "balanced"),
} satisfies Fields;

type AppState = StateOf<typeof FIELDS>;

function makeExamples(): Example[] {
  const examples: Example[] = [
    { id: "extreme-value", label: "Extreme value theorem: compact image", state: { view: "proof", sel: "wd:Q752375", proof: "compact-image" } },
    { id: "atlas-dgnm", label: "Research Atlas #1: De Giorgi-Nash-Moser", state: { view: "proof", sel: "atlas:de-giorgi-nash-moser-regularity-theory" } },
    { id: "study-frontier", label: "Study frontier (unreviewed Part I)", state: { view: "find", fkind: "theorems", fstudy: "frontier", fsort: "roi" } },
    { id: "reviewed-notes", label: "Reviewed Q&A study notes (258)", state: { view: "find", fkind: "theorems", fstudy: "reviewed", fsort: "atlas_rank" } },
    { id: "local-bounds", label: "Extreme value theorem: local bounds, compactness highlighted", state: { view: "proof", sel: "wd:Q752375", proof: "local-bounds", hyp: "h:compact" } },
    { id: "ivt-bisection", label: "Intermediate value theorem: bisection, step 3 selected", state: { view: "proof", sel: "wd:Q245098", proof: "bisection", step: "s:point" } },
    { id: "compact-graph", label: "Theory graph around compact spaces", state: { view: "graph", gfocus: "c:compact-space" } },
    { id: "evt-tree", label: "Prerequisite tree of the extreme value theorem", state: { view: "tree", troot: "wd:Q752375" } },
    { id: "compact-concept", label: "The concept of a compact space", state: { view: "concepts", concept: "c:compact-space" } },
    { id: "search-compact", label: "Search: compact", state: { view: "find", fq: "compact" } },
  ];
  assert(examples.length === 10, "there are ten examples");
  assert(examples[0]!.id === "extreme-value", "the first example is the extreme value theorem");
  assert(new Set(examples.map((e) => e.id)).size === examples.length, "example ids are unique");
  return examples;
}

const EXAMPLES: Example[] = makeExamples();

const cache = new WeakMap<Dataset, Slot>();

interface Slot {
  core?: CorePack | null;
  index?: Index;
  [name: string]: unknown;
}

function slot(data: Dataset): Slot {
  assert(cache instanceof WeakMap, "the cache is a weak map");
  assert(data !== null && typeof data === "object", "a dataset is an object");
  let s = cache.get(data);
  if (!s) cache.set(data, (s = {}));
  assert(cache.get(data) === s, "the slot is cached for the dataset");
  assert(typeof s === "object", "a slot is an object");
  return s;
}

let gunzip: ((base64: string) => string) | null = null;
function setGunzip(fn: (base64: string) => string) {
  assert(fn.length <= 1, "gunzip takes one argument");
  assert(typeof fn === "function", "gunzip is a function");
  gunzip = fn;
  assert(gunzip === fn, "gunzip is installed");
}

const CORE_SHAPE: Shape = { theorems: "array", proofs: "array", mechanisms: "array", evidence: "array", concepts: "array", links: "array" };

const DATASET_SHAPE: Shape = { schema: "string", snapshot: "object", sources: "object", rubric: "object", concept_rubric: "object", taxonomy: "object", coverage: "object", packs: "object" };

function parseCore(raw: unknown): CorePack {
  assert(raw !== undefined, "a pack is given");
  assertShape<CorePack>(raw, CORE_SHAPE, "pack core");
  assert(Array.isArray(raw.theorems) && Array.isArray(raw.proofs), "the core has theorems and proofs");
  assert(Array.isArray(raw.mechanisms) && Array.isArray(raw.evidence), "the core has mechanisms and evidence");
  assert(Array.isArray(raw.concepts) && Array.isArray(raw.links), "the core has concepts and links");
  return raw;
}

function parseDataset(raw: unknown): Dataset {
  assert(raw !== undefined, "a dataset is given");
  assertShape<Dataset>(raw, DATASET_SHAPE, "dataset");
  assert(typeof raw.schema === "string", "the schema is text");
  assert(typeof raw.packs === "object" && raw.packs !== null, "the packs are an object");
  for (const name of new Set(["core", ...Object.keys(raw.packs)])) assertPackBlob(raw.packs[name], `dataset.packs.${name}`);
  assert(raw.packs.core !== undefined, "the dataset has a core pack");
  return raw;
}

function prime(data: Dataset, raw: unknown) {
  assert(raw !== undefined, "a core pack is given");
  assert(typeof slot(data) === "object", "the dataset has a slot");
  assert(data !== null && typeof data === "object", "a dataset is an object");
  const parsed = parseCore(raw);
  slot(data).core = parsed;
  assert(slot(data).core === parsed, "the core is primed");
}

function core(data: Dataset): CorePack | null {
  assert("core" in data.packs, "the dataset has a core pack");
  assert(typeof data.packs.core === "object", "the core pack is an object");
  assert(data !== null && typeof data === "object", "a dataset is an object");
  const s = slot(data);
  if (s.core !== undefined) return s.core;
  if (!gunzip || !("gz" in data.packs.core)) return null;
  s.core = parseCore(JSON.parse(gunzip(data.packs.core.gz)));
  assert(s.core !== undefined && s.core !== null, "the decoded core is kept");
  return s.core ?? null;
}

function index(data: Dataset): Index {
  assert(typeof data.packs === "object", "the dataset has packs");
  assert(data !== null && typeof data === "object", "a dataset is an object");
  const s = slot(data);
  if (s.index) return s.index;
  s.index = buildIndex(data);
  assert(s.index.theorems === s.index.c.theorems, "the index is built from the core");
  return s.index;
}

type Index = ReturnType<typeof buildIndex>;

type RoleUse = { proof: number, steps: number[], unused: boolean };
type ConceptUse = { proof: number, steps: number[] };

function rolesOf(proofs: Proof[]): Map<string, RoleUse[]> {
  assert(proofs.length >= 0, "proofs have a length");
  assert(Array.isArray(proofs), "proofs are a list");
  const roles: Map<string, RoleUse[]> = new Map();
  proofs.forEach((p, pi) => {
    assert(Array.isArray(p.ro), "a proof lists its roles");
    for (const r of p.ro) {
      assert(Array.isArray(r.st), "a role lists its steps");
      const key = `${p.th}/${r.h}`;
      if (!roles.has(key)) roles.set(key, []);
      roles.get(key)!.push({ proof: pi, steps: r.st, unused: r.un });
    }
  });
  assert(roles.size <= proofs.reduce((n, p) => n + p.ro.length, 0), "a role key comes from a proof role");
  assert(roles instanceof Map, "roles are a map");
  return roles;
}

function usesOf(proofs: Proof[]): Map<number, ConceptUse[]> {
  assert(proofs.length >= 0, "proofs have a length");
  assert(Array.isArray(proofs), "proofs are a list");
  const uses: Map<number, ConceptUse[]> = new Map();
  proofs.forEach((p, pi) => {
    assert(Array.isArray(p.stp), "a proof lists its steps");
    p.stp.forEach((st, k) => {
      assert(Array.isArray(st.cs), "a step lists its concepts");
      assert(k >= 0 && k < p.stp.length, "the step number is inside the proof");
      for (const ci of st.cs) {
        if (!uses.has(ci)) uses.set(ci, []);
        const list = uses.get(ci)!;
        const last = list[list.length - 1];
        if (last && last.proof === pi) last.steps.push(k);
        else list.push({ proof: pi, steps: [k] });
      }
    });
  });
  for (const list of uses.values()) assert(list.length > 0 && list[0]!.steps.length > 0, "a used concept has a use with steps");
  assert(uses instanceof Map, "uses are a map");
  assert(uses.size >= 0, "uses have a size");
  return uses;
}

function addEdge(adjacency: Map<string, Adjacent[]>, a: string, b: string, type: string, label: string) {
  assert(adjacency instanceof Map, "adjacency is a map");
  assert(typeof a === "string" && typeof b === "string", "edge ids are text");
  assert(a.length > 0 && b.length > 0, "an edge joins two ids");
  assert(type.length > 0, "an edge has a type");
  assert(typeof label === "string", "an edge has a label");
  if (!adjacency.has(a)) adjacency.set(a, []);
  if (!adjacency.has(b)) adjacency.set(b, []);
  adjacency.get(a)!.push({ to: b, type, label, dir: "out" });
  adjacency.get(b)!.push({ to: a, type, label, dir: "in" });
  assert(adjacency.has(a) && adjacency.has(b), "both ends have adjacency lists");
  assert(adjacency.get(a)!.length > 0 && adjacency.get(b)!.length > 0, "both ends list an edge");
}

function proofEdges(adjacency: Map<string, Adjacent[]>, c: CorePack, p: Proof) {
  assert(adjacency instanceof Map, "adjacency is a map");
  assert(Array.isArray(p.stp) && Array.isArray(p.me), "a proof lists steps and mechanisms");
  const { theorems, concepts, mechanisms } = c;
  assert(p.th >= 0 && p.th < theorems.length, "a proof proves a known theorem");
  addEdge(adjacency, p.id, theorems[p.th]!.id, "proves", EDGE_TYPES.proves.label);
  const usedAt: Map<number, number[]> = new Map();
  const supplied: Map<number, number[]> = new Map();
  p.stp.forEach((st, k) => {
    assert(Array.isArray(st.lm), "a step lists its lemmas");
    for (const ci of st.cs) usedAt.set(ci, [...(usedAt.get(ci) ?? []), k + 1]);
    for (const ti of st.lm) supplied.set(ti, [...(supplied.get(ti) ?? []), k + 1]);
  });
  for (const [ci, ks] of usedAt) {
    assert(ks.length > 0 && ci < concepts.length, "a used concept is known");
    addEdge(adjacency, concepts[ci]!.id, p.id, "used-at", `used at step ${ks.join(", ")}`);
  }
  for (const [ti, ks] of supplied) {
    assert(ks.length > 0 && ti < theorems.length, "a supplying lemma is known");
    addEdge(adjacency, theorems[ti]!.id, p.id, "supplies", `supplies step ${ks.join(", ")}`);
  }
  for (const mi of p.me) {
    assert(mi >= 0 && mi < mechanisms.length, "a mechanism is known");
    addEdge(adjacency, mechanisms[mi]!.id, p.id, "occurs-in", EDGE_TYPES["occurs-in"].label);
  }
}

function adjacencyOf(c: CorePack): Map<string, Adjacent[]> {
  const { theorems, proofs, concepts, links } = c;
  assert(Array.isArray(theorems) && Array.isArray(proofs), "the core lists theorems and proofs");
  assert(Array.isArray(concepts) && Array.isArray(links), "the core lists concepts and links");
  const adjacency: Map<string, Adjacent[]> = new Map();
  const edge = (a: string, b: string, type: string, label: string) => addEdge(adjacency, a, b, type, label);
  concepts.forEach((x, i) => {
    for (const j of new Set([...(x.pre ?? []), ...(x.rq ?? [])])) {
      assert(j >= 0 && j < concepts.length, "a prerequisite concept is known");
      if (j !== i) edge(concepts[j]!.id, x.id, "defines", EDGE_TYPES.defines.label);
    }
  });
  for (const ln of links) {
    assert(ln.from >= 0 && ln.from < concepts.length, "a link starts at a known concept");
    assert(ln.to >= 0 && ln.to < concepts.length, "a link ends at a known concept");
    const special = ln.type === "specializes" ? ln.from : ln.to;
    const general = ln.type === "specializes" ? ln.to : ln.from;
    edge(concepts[special]!.id, concepts[general]!.id, "special-case-of", EDGE_TYPES["special-case-of"].label);
  }
  proofs.forEach((p) => proofEdges(adjacency, c, p));
  theorems.forEach((t) => {
    for (const [type, j, dir] of t.rel) {
      assert(j >= 0 && j < theorems.length, "a related theorem is known");
      if (type === "special-case" && dir === "out") edge(t.id, theorems[j]!.id, "special-case-of", EDGE_TYPES["special-case-of"].label);
      if (type === "generalization" && dir === "in") edge(t.id, theorems[j]!.id, "special-case-of", EDGE_TYPES["special-case-of"].label);
    }
  });
  assert(adjacency.size >= 0, "adjacency is a map");
  assert(adjacency instanceof Map, "adjacency is a map");
  assert(proofs.length === 0 || adjacency.size > 0, "proofs add adjacency");
  return adjacency;
}

function buildIndex(data: Dataset) {
  const c = core(data);
  if (!c) throw new Error("the core pack is not decoded: call setGunzip or prime first");
  const { theorems, proofs, mechanisms, evidence, concepts, links } = c;
  const theoremById = new Map(theorems.map((t, i) => [t.id, i]));
  const conceptById = new Map(concepts.map((x, i) => [x.id, i]));
  const proofById = new Map(proofs.map((p, i) => [p.id, i]));
  const mechanismById = new Map(mechanisms.map((m, i) => [m.id, i]));
  const evidenceById = new Map(evidence.map((e, i) => [e.id, i]));
  assert(theoremById.size <= theorems.length && conceptById.size <= concepts.length, "id maps are not larger than their lists");
  assert(proofById.size <= proofs.length && mechanismById.size <= mechanisms.length, "id maps are not larger than their lists");
  assert(evidenceById.size <= evidence.length, "the evidence map is not larger than its list");
  const proofsByTheorem: number[][] = theorems.map((t) => t.pf);
  const stepsByProof: Step[][] = proofs.map((p) => p.stp);
  const rolesByHypothesis = rolesOf(proofs);
  const proofsByMechanism: number[][] = mechanisms.map((m) => m.pf);
  const usesOfConcept = usesOf(proofs);
  const adjacencyByNode = adjacencyOf(c);
  const conceptText = concepts.map((x) => [x.n, ...(x.al ?? []), x.id, flat(x.rem), flat(x.adef), x.def ?? ""].join(" ").toLowerCase());
  assert(conceptText.length === concepts.length, "every concept has search text");
  assert(proofsByTheorem.length === theorems.length && stepsByProof.length === proofs.length, "per-item lists match their sources");
  assert(proofsByMechanism.length === mechanisms.length, "every mechanism lists its proofs");
  assert(Array.isArray(evidence) && Array.isArray(links), "evidence and links are lists");
  assert(rolesByHypothesis instanceof Map && usesOfConcept instanceof Map, "role and use tables are maps");
  assert(adjacencyByNode instanceof Map, "adjacency is a map");
  assert(core(data) === c, "the core is stable");
  return { c, theorems, proofs, mechanisms, evidence, concepts, links, theoremById, conceptById, proofById, mechanismById, evidenceById,
    proofsByTheorem, stepsByProof, rolesByHypothesis, proofsByMechanism, usesOfConcept, adjacencyByNode, conceptText };
}

function flat(segs: Segment[] | null | undefined) {
  assert(typeof segs !== "string", "segments are not a bare string");
  assert(segs === null || segs === undefined || Array.isArray(segs), "segments are a list or absent");
  if (!segs) return "";
  const text = segs.map((x) => (typeof x === "string" ? x : x[0])).join("");
  assert(typeof text === "string", "flattened segments are text");
  assert(segs.length > 0 || text === "", "no segments give no text");
  return text;
}

function segConcepts(segs: Segment[] | null | undefined): number[] {
  assert(segs === null || segs === undefined || Array.isArray(segs), "segments are a list or absent");
  const found = (segs ?? []).filter((x) => typeof x !== "string").map((x) => x[1]);
  assert(found.length <= (segs ?? []).length, "concept references come from segments");
  assert(found.every(Number.isInteger), "concept references are integers");
  return found;
}

function parseScores(s: string): number[] {
  assert(s.length >= 0, "scores have a length");
  assert(typeof s === "string", "scores are text");
  const scores = [...s].map((ch) => (ch === "u" ? -1 : ch === "n" ? -2 : Number(ch)));
  assert(scores.length === [...s].length, "one score per character");
  return scores;
}

function aggregate(s: string, w: number[]) {
  assert(w.every(Number.isFinite), "weights are finite numbers");
  assert(typeof s === "string", "scores are text");
  assert(w.length === 7, "there are seven weights");
  const sc = parseScores(s);
  let lo = 0, hi = 0;
  const missing: number[] = [];
  for (let i = 0; i < 7; i++) {
    if (!w[i]) continue;
    assert(w[i]! > 0, "a used weight is positive");
    if (sc[i]! >= 0) { lo += (w[i]! * sc[i]!) / 4; hi += (w[i]! * sc[i]!) / 4; } else { hi += w[i]!; missing.push(i); }
  }
  assert(lo <= hi, "the low bound is at most the high bound");
  assert(lo >= 0 && hi >= 0, "bounds are not negative");
  assert(missing.every(Number.isInteger), "missing components are indices");
  assert(missing.length <= 7, "at most seven components are missing");
  return { v: missing.length ? null : round(lo), lo: round(lo), hi: round(hi), missing };
}

function round(x: number) {
  assert(typeof x === "number", "a rounded value is a number");
  assert(Number.isFinite(x), "a rounded value is finite");
  const r = Math.round(x * 100) / 100;
  assert(Math.abs(r - x) <= 0.005 + 1e-9, "rounding moves a value by at most half a cent");
  return r;
}

function theoremIndex(ix: Index, sel: string): number {
  assert(ix.theoremById instanceof Map, "the index maps theorem ids");
  assert(ix.theorems.length > 0, "there are theorems");
  assert(typeof sel === "string", "the selection is text");
  if (sel && ix.theoremById.has(sel)) return ix.theoremById.get(sel)!;
  if (ix.theoremById.has(DEFAULT_THEOREM)) return ix.theoremById.get(DEFAULT_THEOREM)!;
  const k = ix.theorems.findIndex((t) => t.pf.length);
  const result = k >= 0 ? k : 0;
  assert(result >= 0 && result < ix.theorems.length, "the chosen theorem exists");
  return result;
}

function slugOf(id: string) {
  assert(id.length >= 0, "an id has a length");
  assert(typeof id === "string", "an id is text");
  const slug = id.slice(id.lastIndexOf(":") + 1);
  assert(!slug.includes(":"), "a slug has no colon");
  assert(slug.length <= id.length, "a slug is part of its id");
  assert(id.endsWith(slug), "a slug ends its id");
  return slug;
}

interface Highlight { steps: number[]; inputs: number[]; outputs: number[]; hyps: string[]; edges: number[][]; mode: string }

function hypRolesOf(p: Proof) {
  assert(typeof p.id === "string", "a proof has an id");
  assert(Array.isArray(p.ro), "a proof lists its roles");
  return p.ro.map((r) => ({ h: r.h, why: r.why, steps: r.st, unused: r.un }));
}

type HypRole = ReturnType<typeof hypRolesOf>[number];
type HypothesisView = { id: string, seg: Segment[], concept: number | null };

function stepEdges(p: Proof) {
  assert(Array.isArray(p.ed), "a proof lists its edges");
  assert(Array.isArray(p.stp), "a proof lists its steps");
  const n = p.stp.length;
  assert(n >= 0, "a proof has a step count");
  const into: number[][] = Array.from({ length: n }, () => []);
  const outOf: number[][] = Array.from({ length: n }, () => []);
  for (const [a, b] of p.ed) {
    assert(a >= 0 && a < n && b >= 0 && b < n, "a proof edge joins two steps");
    into[b]!.push(a);
    outOf[a]!.push(b);
  }
  assert(into.length === n && outOf.length === n, "every step has edge lists");
  assert(Array.isArray(into[0] ?? []), "edge lists are lists");
  assert(outOf.length === into.length, "in and out lists have the same count");
  return { into, outOf };
}

function highlightOf(state: AppState, t: Theorem, p: Proof, edgesOf: ReturnType<typeof stepEdges>, hypRoles: HypRole[], hypotheses: HypothesisView[], ci: number | undefined, notes: string[]): Highlight {
  assert(Array.isArray(notes), "notes are a list");
  assert(edgesOf.into.length === p.stp.length, "edge lists match the steps");
  assert(edgesOf.outOf.length === p.stp.length, "out lists match the steps");
  assert(ci === undefined || Number.isInteger(ci), "a concept index is an integer");
  assert(hypRoles.length === p.ro.length, "every role is listed");
  const hl: Highlight = { steps: [], inputs: [], outputs: [], hyps: [], edges: [], mode: "none" };
  const stepIdx = p.stp.findIndex((s) => s.id === state.step);
  if (state.step && stepIdx < 0) notes.push(`"${String(state.step).slice(0, 40)}" is not a step of this proof.`);
  if (state.hyp && !hypRoles.some((r) => r.h === state.hyp)) notes.push(`"${String(state.hyp).slice(0, 40)}" is not a hypothesis of ${t.n}.`);
  if (stepIdx >= 0) {
    hl.mode = "step";
    hl.steps = [stepIdx];
    hl.inputs = edgesOf.into[stepIdx]!;
    hl.outputs = edgesOf.outOf[stepIdx]!;
    hl.hyps = hypRoles.filter((r) => r.steps.includes(stepIdx)).map((r) => r.h);
    hl.edges = p.ed.filter((e: number[]) => e[0] === stepIdx || e[1] === stepIdx);
  } else if (state.hyp && hypRoles.some((r) => r.h === state.hyp)) {
    hl.mode = "hypothesis";
    hl.hyps = [state.hyp];
    hl.steps = hypRoles.find((r) => r.h === state.hyp)!.steps;
  } else if (ci !== undefined) {
    hl.mode = "concept";
    hl.steps = p.stp.map((s, k) => (s.cs.includes(ci) ? k : -1)).filter((k) => k >= 0);
    hl.hyps = hypotheses.filter((h) => h.concept === ci || segConcepts(h.seg).includes(ci)).map((h) => h.id);
  }
  assert(["none", "step", "hypothesis", "concept"].includes(hl.mode), "the highlight mode is known");
  assert(hl.steps.every((k) => k >= 0 && k < p.stp.length), "highlighted steps exist");
  assert(hl.mode !== "step" || hl.steps.length === 1, "a step highlight has one step");
  assert(hl.mode !== "hypothesis" || hl.hyps.length === 1, "a hypothesis highlight has one hypothesis");
  assert(hl.mode === "step" || hl.inputs.length === 0, "only a step highlight has inputs");
  assert(hl.mode === "step" || hl.outputs.length === 0, "only a step highlight has outputs");
  assert(hl.mode === "step" || hl.edges.length === 0, "only a step highlight has edges");
  assert(hl.mode !== "none" || hl.steps.length === 0, "no highlight has no steps");
  return hl;
}

function proofOf(ix: Index, t: Theorem, p: Proof, sel: { i: number, slug: string }, edgesOf: ReturnType<typeof stepEdges>, hypRoles: HypRole[]) {
  assert(t.pf.includes(sel.i), "the selected proof belongs to the theorem");
  assert(edgesOf.into.length === p.stp.length, "edge lists match the steps");
  assert(sel.slug.length > 0, "the proof slug is not empty");
  assert(sel.i >= 0 && sel.i < ix.proofs.length, "the selected proof exists");
  assert(ix.proofs[sel.i] === p, "the proof matches its index");
  assert(p.cl >= 0 && p.cl < p.stp.length, "the conclusion is a step of the proof");
  return {
    i: sel.i, id: p.id, slug: sel.slug, name: p.n, slogan: p.sl, scope: p.sc,
    roles: hypRoles,
    steps: p.stp.map((s, k) => ({
      k, number: k + 1, id: s.id, slogan: s.sl, detail: s.dt, concepts: s.cs,
      lemmas: s.lm.map((j) => ({ id: ix.theorems[j]!.id, name: ix.theorems[j]!.n })),
      inputs: edgesOf.into[k]!, outputs: edgesOf.outOf[k]!,
      hyps: hypRoles.filter((r) => r.steps.includes(k)).map((r) => r.h),
      conclusion: k === p.cl,
    })),
    edges: p.ed, conclusion: p.cl,
    conceptWhy: p.cw,
    mechanisms: p.me.map((m) => ({ id: ix.mechanisms[m]!.id, name: ix.mechanisms[m]!.n, slogan: ix.mechanisms[m]!.sl, others: ix.mechanisms[m]!.pf.filter((q) => q !== sel.i).length })),
    evidence: p.ev.map((e) => ix.evidence[e]!),
    source: p.src,
    verification: verification(t, p),
  };
}

function proofSurface(state: AppState, data: Dataset, notes: string[]) {
  assert(typeof state.sel === "string" && typeof state.proof === "string", "the selection is text");
  assert(Array.isArray(notes), "notes are a list");
  const ix = index(data);
  if (state.sel && !ix.theoremById.has(state.sel)) notes.push(`The theorem "${String(state.sel).slice(0, 60)}" is not in this snapshot; the default theorem is shown.`);
  const ti = theoremIndex(ix, state.sel);
  const t = ix.theorems[ti]!;
  assert(t !== undefined, "the chosen theorem exists");
  assert(ti >= 0 && ti < ix.theorems.length, "the theorem index is in range");
  assert(Array.isArray(t.rel) && Array.isArray(t.kc), "a theorem lists relations and key concepts");
  assert(Array.isArray(t.pre) && Array.isArray(t.ev), "a theorem lists prerequisites and evidence");
  assert(Array.isArray(t.pf), "a theorem lists its proofs");
  const proofList = t.pf.map((pi) => ({ i: pi, id: ix.proofs[pi]!.id, slug: slugOf(ix.proofs[pi]!.id), name: ix.proofs[pi]!.n }));
  assert(proofList.length === t.pf.length, "every proof of the theorem is listed");
  let sel = proofList.find((p) => p.slug === state.proof) ?? null;
  if (state.proof && !sel && proofList.length) notes.push(`The proof "${String(state.proof).slice(0, 40)}" is not a proof of ${t.n}; its first proof is shown.`);
  if (!sel) sel = proofList[0] ?? null;
  const hypotheses = (t.hy ?? []).map((h) => ({ id: h.id, seg: h.seg, concept: h.c }));
  let proof = null;
  let hl: Highlight = { steps: [], inputs: [], outputs: [], hyps: [], edges: [], mode: "none" };
  if (sel) {
    const p = ix.proofs[sel.i]!;
    const edgesOf = stepEdges(p);
    const hypRoles = hypRolesOf(p);
    const ci = state.concept ? ix.conceptById.get(state.concept) : undefined;
    hl = highlightOf(state, t, p, edgesOf, hypRoles, hypotheses, ci, notes);
    proof = proofOf(ix, t, p, sel, edgesOf, hypRoles);
  }
  const w = PRESETS[(state.preset as "balanced")] ?? PRESETS.balanced;
  assert(w.length === 7, "a preset has seven weights");
  assert(sel === null || proof !== null, "a selected proof is built");
  assert(hl.mode === "none" || sel !== null, "a highlight needs a selected proof");
  assert(sel === null || t.pf.includes(sel.i), "the selected proof belongs to the theorem");
  assert(hypotheses.length === (t.hy ?? []).length, "every hypothesis is listed");
  const resolveAtlasRef = (cid: string) => {
    const j = ix.theoremById.get(cid);
    if (j === undefined) return { id: cid, name: cid, rank: null, twinKind: null };
    const tr = ix.theorems[j]!;
    return { id: tr.id, name: tr.n, rank: tr.rk ?? null, twinKind: tr.tk ?? null };
  };
  const atlas = t.rk != null || t.rv != null ? {
    rank: t.rk ?? null,
    part: t.ap ?? null,
    partName: t.ap != null ? (ATLAS_PART_NAMES[t.ap] ?? null) : null,
    role: t.rv ?? null,
    roleName: t.rl ?? (t.rv ? (ATLAS_ROLE_NAMES[t.rv] ?? t.rv) : null),
    area: t.area ?? null,
    subfield: t.sf ?? null,
    roiScore: t.roi ?? null,
    infoGain: t.ig ?? null,
    whenToPull: t.wtp ?? null,
    homonymNote: t.hn ?? null,
    overpoweredShortcut: t.op ?? null,
    intuition: t.intu ?? null,
    reviewed: Boolean(t.rev),
    noteLead: t.nl ?? null,
    noteBullets: t.nb ?? [],
    twinKind: t.tk ?? null,
    twins: (t.tw ?? []).map(resolveAtlasRef),
    dagUp: (t.du ?? []).map(resolveAtlasRef),
    dagDown: (t.dd ?? []).map(resolveAtlasRef),
    dagDrives: (t.dr ?? []).map(resolveAtlasRef),
    tsPapers: t.tsp ?? null,
    tsCats: t.tsc ?? null,
  } : null;
  return {
    i: ti, id: t.id, name: t.n, type: t.t, level: LEVELS[t.lv], statement: t.st, statementBasis: t.stb, hypotheses, conclusion: t.cn,
    atlas,
    proofs: proofList, proof, highlight: hl, unknown: t.unk,
    formal: t.formal ? { ...t.formal, evidence: ix.evidence[t.formal.ev]! } : null,
    evidence: t.ev.map((e) => ix.evidence[e]!),
    score: aggregate(t.s, w), scores: t.s, confidence: t.c, effort: t.ef, aliases: t.al, note: t.why,
    prerequisites: t.pre.map((j) => ({ id: ix.theorems[j]!.id, name: ix.theorems[j]!.n })),
    relations: t.rel.map((r) => ({ type: r[0], dir: r[2], id: ix.theorems[r[1]]!.id, name: ix.theorems[r[1]]!.n })),
    keyConcepts: t.kc.map((ci) => ({ id: ix.concepts[ci]!.id, name: ix.concepts[ci]!.n })),
  };
}

function verification(t: Theorem, p: Proof) {
  assert(typeof t.id === "string" && typeof p.id === "string", "theorem and proof have ids");
  assert(t !== undefined && p !== undefined, "verification needs a theorem and a proof");
  assert(p.th !== undefined, "a proof names its theorem");
  assert(typeof p.src.kind === "string", "a proof source has a kind");
  assert(p.vf !== undefined && p.vf !== null, "a proof has verification flags");
  return {
    formalDeclaration: t.formal ? { present: true, decl: t.formal.decl, difference: t.formal.difference } : { present: false },
    authoredExplanation: { present: true, route: p.src.kind === "lean" ? (p.src.follows ? `follows the mathlib proof of ${p.src.decl}` : `differs from the mathlib proof of ${p.src.decl}`) : p.src.kind === "web" ? "from a web source" : "authored" },
    checkedCorrespondence: { present: Boolean(p.vf.checked) },
    leanCheckedProof: { present: Boolean(p.vf.lean) },
  };
}

function reminderOf(data: Dataset, ci: number, surface: Surface | null) {
  assert(surface === null || typeof surface.id === "string", "a surface names a theorem");
  assert(Number.isInteger(ci) && ci >= 0, "a concept index is a non-negative integer");
  const ix = index(data);
  assert(ci < ix.concepts.length, "the concept index is in range");
  const x = ix.concepts[ci];
  assert(x !== undefined, "the concept exists");
  const p = surface?.proof ?? null;
  const why = p ? p.conceptWhy[String(ci)] ?? null : null;
  const usedAt = p ? p.steps.filter((s) => s.concepts.includes(ci)).map((s) => ({ number: s.number, id: s.id, slogan: s.slogan })) : [];
  const hyps = surface ? surface.hypotheses.filter((h) => h.concept === ci || segConcepts(h.seg).includes(ci)).map((h) => h.id) : [];
  assert(p !== null || usedAt.length === 0, "uses at steps need a proof");
  assert(surface !== null || hyps.length === 0, "hypotheses need a surface");
  return {
    i: ci, id: x.id, name: x.n, kind: x.k, level: x.lv === null ? null : LEVELS[x.lv],
    reminder: x.rem ?? null, definition: x.adef ?? (x.def ? [x.def] : null), definitionBasis: x.adef ? "authored" : x.defb ?? null,
    examples: x.ex ?? [], why, usedAt, hyps, proofName: p?.name ?? null,
  };
}

function nodeKind(ix: Index, id: string): NodeKind | null {
  assert(ix.proofById instanceof Map, "the index maps proof ids");
  assert(typeof id === "string", "a node id is text");
  assert(ix.concepts !== undefined, "the index has concepts");
  if (ix.conceptById.has(id)) return "concept";
  if (ix.proofById.has(id)) return "proof";
  if (ix.mechanismById.has(id)) return "mechanism";
  if (ix.theoremById.has(id)) return "theorem";
  return null;
}

function nodeLabel(ix: Index, id: string) {
  assert(ix.theoremById instanceof Map, "the index maps theorem ids");
  assert(typeof id === "string", "a node id is text");
  const k = nodeKind(ix, id);
  assert(k === null || ["concept", "proof", "mechanism", "theorem"].includes(k), "the node kind is known");
  if (k === "concept") return ix.concepts[ix.conceptById.get(id)!]!.n;
  if (k === "theorem") return ix.theorems[ix.theoremById.get(id)!]!.n;
  if (k === "mechanism") return ix.mechanisms[ix.mechanismById.get(id)!]!.n;
  if (k === "proof") {
    const p = ix.proofs[ix.proofById.get(id)!];
    assert(p !== undefined, "the proof exists");
    return `${p.n} (proof of ${ix.theorems[p.th]!.n})`;
  }
  return id;
}

function adjacentGroups(ix: Index, id: string, dist: Map<string, number>, edges: GraphEdge[], seenEdge: Set<string>): GraphGroup[] {
  assert(ix.adjacencyByNode instanceof Map, "the index has adjacency");
  assert(nodeKind(ix, id) !== null, "an expanded node is known");
  assert(dist.get(id)! >= 0, "a distance is not negative");
  assert(dist.has(id), "an expanded node has a distance");
  assert(seenEdge.size === edges.length, "seen edges match listed edges");
  const adj = ix.adjacencyByNode.get(id) ?? [];
  const byType: Map<string, Adjacent[]> = new Map();
  for (const e of adj) {
    const key = `${e.type}:${e.dir}`;
    if (!byType.has(key)) byType.set(key, []);
    byType.get(key)!.push(e);
  }
  const groups: GraphGroup[] = [];
  assert(byType.size <= adj.length, "there are at most as many groups as edges");
  assert(groups.length === 0, "groups start empty");
  for (const [key, list] of byType) {
    const [type, dir] = key.split(":") as [string, string];
    assert(list.length > 0, "a group has members");
    assert(dir === "out" || dir === "in", "a direction is out or in");
    list.sort((a, b) => nodeLabel(ix, a.to).localeCompare(nodeLabel(ix, b.to)));
    groups.push({ type, dir, total: list.length, items: list.map((e) => ({ id: e.to, label: nodeLabel(ix, e.to), kind: nodeKind(ix, e.to)!, edge: e.label })) });
    for (const e of list.slice(0, GRAPH_CAP)) {
      if (!dist.has(e.to)) dist.set(e.to, (dist.get(id) as number) + 1);
      const from = dir === "out" ? id : e.to, to = dir === "out" ? e.to : id;
      const k = `${from}|${to}|${type}`;
      if (!seenEdge.has(k)) { seenEdge.add(k); edges.push({ from, to, type: type!, label: e.label }); }
    }
  }
  assert(groups.length === byType.size, "one group per type and direction");
  assert(edges.length === seenEdge.size, "listed edges stay unique");
  return groups;
}

function graphOf(state: AppState, data: Dataset, notes: string[]): Graph {
  assert(typeof state.gfocus === "string" && typeof state.gopen === "string", "graph state is text");
  assert(Array.isArray(notes), "notes are a list");
  const ix = index(data);
  const entry = entryPoints(ix);
  const focus = state.gfocus && nodeKind(ix, state.gfocus) ? state.gfocus : null;
  if (state.gfocus && !focus) notes.push(`"${String(state.gfocus).slice(0, 60)}" is not a node of the theory graph.`);
  if (!focus) return { focus: null, entry, nodes: [], edges: [], lists: [], open: [] };
  const open = splitList(state.gopen).filter((id) => nodeKind(ix, id));
  const dist: Map<string, number> = new Map([[focus, 0]]);
  const edges: GraphEdge[] = [];
  const seenEdge = new Set<string>();
  const lists: GraphList[] = [];
  for (const id of [focus, ...open.filter((x) => x !== focus)]) {
    if (!dist.has(id)) continue;
    const groups = adjacentGroups(ix, id, dist, edges, seenEdge);
    lists.push({ id, label: nodeLabel(ix, id), kind: nodeKind(ix, id)!, groups });
  }
  const nodes = [...dist].map(([id, d]) => ({ id, d, kind: nodeKind(ix, id)!, label: nodeLabel(ix, id), open: id === focus || open.includes(id) }));
  assert(dist.get(focus) === 0, "the focus is at distance zero");
  assert(nodes.length === dist.size, "every distance is a node");
  assert(lists.length <= open.length + 1, "at most one list per open node and the focus");
  assert(nodes.some(Boolean), "the graph has nodes");
  assert(Array.isArray(entry) && Array.isArray(edges), "entry points and edges are lists");
  assert(edges.length === seenEdge.size, "listed edges stay unique");
  assert(dist.has(focus), "the focus is a node");
  return { focus, entry, nodes, edges, lists, open };
}

function entryPoints(ix: Index) {
  assert(ix.usesOfConcept instanceof Map, "the index counts concept uses");
  assert(Array.isArray(ix.concepts), "the index has concepts");
  const entries = ix.concepts.map((x, i) => ({ i, x, uses: (ix.usesOfConcept.get(i) ?? []).length }))
    .filter((e) => e.uses > 0 && e.x.lv !== null && e.x.lv <= 1)
    .sort((a, b) => Number(Boolean(b.x.rem)) - Number(Boolean(a.x.rem)) || b.uses - a.uses || a.x.n.localeCompare(b.x.n))
    .slice(0, 16).map((e) => ({ id: e.x.id, name: e.x.n, uses: e.uses }));
  assert(entries.length <= 16, "at most sixteen entry points");
  assert(entries.every((e) => e.uses > 0), "an entry point is used in a proof");
  assert(Array.isArray(entries), "entry points are a list");
  return entries;
}

type TreeIndex = ReturnType<typeof index>;

function treeKids(ix: TreeIndex, state: AppState, id: string) {
  assert(ix.theoremById instanceof Map && ix.conceptById instanceof Map, "the index maps ids");
  assert(typeof id === "string", "a node id is text");
  assert(["both", "results", "concepts"].includes(state.tshow), "the tree member filter is known");
  const out: { id: string, edge: string }[] = [];
  if (nodeKind(ix, id) === "theorem") {
    const t = ix.theorems[ix.theoremById.get(id)!];
    assert(t !== undefined, "the theorem exists");
    const pick = id === state.sel && state.proof ? t.pf.find((q) => slugOf(ix.proofs[q]!.id) === state.proof) ?? t.pf[0] : t.pf[0];
    if (pick !== undefined) {
      const p = ix.proofs[pick];
      assert(p !== undefined, "the picked proof exists");
      if (state.tshow !== "concepts") for (const j of new Set<number>(p.stp.flatMap((s) => s.lm))) out.push({ id: ix.theorems[j]!.id, edge: `supplies a step of ${p.n}` });
      if (state.tshow !== "results") for (const ci of new Set([...(t.hy ?? []).flatMap((h) => (h.c !== null ? [h.c] : [])), ...p.stp.flatMap((s) => s.cs)])) out.push({ id: ix.concepts[ci]!.id, edge: `used in ${p.n}` });
    } else if (state.tshow !== "results") for (const ci of t.kc) out.push({ id: ix.concepts[ci]!.id, edge: "key concept" });
    if (state.tshow !== "concepts") for (const j of t.pre) out.push({ id: ix.theorems[j]!.id, edge: "judged prerequisite" });
  } else if (state.tshow !== "results") {
    const x = ix.concepts[ix.conceptById.get(id)!];
    assert(x !== undefined, "the concept exists");
    for (const j of x.rq ?? x.pre) out.push({ id: ix.concepts[j]!.id, edge: x.rq ? "used in its definition (authored)" : "catalog prerequisite" });
  }
  const seen = new Set();
  const kids = out.filter((e) => e.id !== id && !seen.has(e.id) && seen.add(e.id));
  assert(kids.length <= out.length, "filtering does not add children");
  assert(Array.isArray(kids), "children are a list");
  assert(kids.every((e) => e.id !== id), "a node is not its own child");
  return kids;
}

type Frame = { node: TreeNode, id: string, ch: { id: string, edge: string }[], depth: number, at: number };

interface TreeWalk {
  ix: Index;
  state: AppState;
  known: Record<string, unknown>;
  depthIdx: number;
  expanded: Set<string>;
  onStack: Set<string>;
  study: TreeNode[];
  count: number;
}

function enterNode(w: TreeWalk, id: string, depth: number, edge: string | null): { node: TreeNode, frame: Frame | null } {
  assert(Number.isInteger(depth), "depth is an integer");
  assert(edge === null || edge.length > 0, "an edge label is not empty");
  assert(w.depthIdx >= 0 && w.depthIdx < DEPTHS.length, "the learning depth is known");
  assert(depth >= 0, "depth is not negative");
  assert(depth <= w.state.tdepth, "a node is never deeper than the tree depth");
  const { ix, state } = w;
  w.count++;
  const kind = nodeKind(ix, id)!;
  assert(kind === "theorem" || kind === "concept", "tree nodes are theorems or concepts");
  const rec: Theorem | Concept = kind === "theorem" ? ix.theorems[ix.theoremById.get(id)!]! : ix.concepts[ix.conceptById.get(id)!]!;
  assert(rec !== undefined, "the record exists");
  const node: TreeNode = { id, kind, name: rec.n, level: rec.lv === null ? null : LEVELS[rec.lv], band: "ef" in rec ? rec.ef[w.depthIdx] ?? "x" : "x", known: id in w.known, edge, children: [], ref: false, cycle: false, more: 0 };
  if (w.onStack.has(id)) { node.cycle = true; return { node, frame: null }; }
  if (w.expanded.has(id)) { node.ref = true; return { node, frame: null }; }
  w.expanded.add(id);
  const ch = treeKids(ix, state, id);
  if (node.known && depth > 0) { node.more = ch.length; return { node, frame: null }; }
  if (depth >= state.tdepth) { node.more = ch.length; w.study.push(node); return { node, frame: null }; }
  w.onStack.add(id);
  return { node, frame: { node, id, ch, depth, at: 0 } };
}

function walkTree(w: TreeWalk, rootId: string) {
  assert(nodeKind(w.ix, rootId) !== null, "the root is known");
  assert(w.study.length === 0, "a walk starts with no study nodes");
  assert(w.count === 0, "a walk starts with no nodes");
  assert(w.expanded.size === 0 && w.onStack.size === 0, "a walk starts empty");
  const first = enterNode(w, rootId, 0, null);
  const root = first.node;
  const frames = first.frame ? [first.frame] : [];
  let truncated = false;
  for (let f = frames[frames.length - 1]; f !== undefined; f = frames[frames.length - 1]) {
    assert(f.at >= 0 && f.at <= f.ch.length, "a frame position is inside its children");
    const c = f.ch[f.at];
    if (c === undefined) {
      w.onStack.delete(f.id);
      if (!f.node.known) w.study.push(f.node);
      frames.pop();
    } else if (w.count >= TREE_NODES) {
      truncated = true;
      f.node.more = f.ch.length - f.node.children.length;
      f.at = f.ch.length;
    } else {
      f.at++;
      const child = enterNode(w, c.id, f.depth + 1, c.edge);
      f.node.children.push(child.node);
      if (child.frame) frames.push(child.frame);
    }
  }
  assert(frames.length === 0, "every frame is closed");
  assert(w.onStack.size === 0, "no node stays on the stack");
  return { root, truncated };
}

function treeOf(state: AppState, data: Dataset, rootId: string, notes: string[]) {
  assert(state.tdepth >= 1, "the tree depth is positive");
  assert(Array.isArray(notes), "notes are a list");
  assert(typeof rootId === "string", "the root id is text");
  const ix = index(data);
  const known = data.profile?.known ?? {};
  const k0 = nodeKind(ix, rootId);
  if (k0 !== "theorem" && k0 !== "concept") { notes.push(`The tree root "${String(rootId).slice(0, 60)}" is neither a theorem nor a concept.`); return null; }
  const walk: TreeWalk = { ix, state, known, depthIdx: DEPTHS.indexOf(state.depth), expanded: new Set(), onStack: new Set(), study: [], count: 0 };
  const { root, truncated } = walkTree(walk, rootId);
  assert(root.id === rootId, "the tree root is the requested node");
  assert(root.edge === null, "the root has no edge label");
  assert(typeof truncated === "boolean", "truncation is a flag");
  assert(walk.count >= 1, "the root is counted");
  assert(!truncated || walk.count >= TREE_NODES, "a truncated tree reached the node limit");
  assert(walk.expanded.has(rootId), "the root is expanded");
  assert(walk.study.length <= walk.count, "study nodes are among the visited nodes");
  return { root, unique: walk.expanded.size, truncated, depth: state.tdepth, study: walk.study.map((n) => ({ id: n.id, kind: n.kind, name: n.name, level: n.level, band: n.band })) };
}

function findOf(state: AppState, data: Dataset) {
  assert(typeof state.fq === "string", "the query is text");
  assert(state.fpage >= 0, "the search page is not negative");
  assert(["all", "theorems", "concepts", "declarations"].includes(state.fkind), "the search kind is known");
  const ix = index(data);
  const words = String(state.fq).toLowerCase().split(/\s+/).filter(Boolean);
  const hasAtlasFilter = Boolean(state.farea || state.fsf || state.frole !== "any" || state.fstudy !== "any");
  const hits: Hit[] = [];
  if (words.length || hasAtlasFilter || state.fkind === "theorems") {
    if (state.fkind === "all" || state.fkind === "theorems" || state.fkind === "declarations") {
      ix.theorems.forEach((t, i) => {
        if (state.farea && (t.area ?? "") !== state.farea) return;
        if (state.fsf && (t.sf ?? "") !== state.fsf) return;
        if (state.frole !== "any" && t.rv !== state.frole) return;
        if (state.fstudy === "reviewed" && !t.rev) return;
        if (state.fstudy === "frontier" && !(t.ap === 1 && !t.rev)) return;
        if (state.fstudy === "unreviewed" && !(t.rk != null && !t.rev)) return;
        const hay = state.fkind === "declarations" ? `${t.formal?.decl ?? ""} ${t.q.split(" ").filter((w: string) => w.includes(".")).join(" ")}`.toLowerCase() : t.q;
        if (words.length && !words.every((w) => hay.includes(w))) return;
        hits.push({
          kind: "theorem", i, id: t.id, name: t.n, type: t.t, proofs: t.pf.length, decl: t.formal?.decl ?? null,
          rank: t.pf.length ? 0 : 1,
          atlasRank: t.rk ?? null, area: t.area ?? null, subfield: t.sf ?? null,
          role: t.rv ?? null, roleName: t.rl ?? null, roi: t.roi ?? null,
          reviewed: Boolean(t.rev), infoGain: t.ig ?? null,
        });
      });
    }
    if (words.length && !hasAtlasFilter && (state.fkind === "all" || state.fkind === "concepts")) {
      ix.concepts.forEach((x, i) => {
        if (words.every((w) => ix.conceptText[i]!.includes(w))) hits.push({ kind: "concept", i, id: x.id, name: x.n, type: x.k, proofs: (ix.usesOfConcept.get(i) ?? []).length, decl: x.decl, rank: x.rem ? 0 : 1 });
      });
    }
  }
  const sortMode = state.fsort;
  hits.sort((a, b) => {
    if (sortMode === "atlas_rank") {
      const ra = a.atlasRank ?? 1e9, rb = b.atlasRank ?? 1e9;
      if (ra !== rb) return ra - rb;
    } else if (sortMode === "roi") {
      const ra = a.roi ?? -1, rb = b.roi ?? -1;
      if (ra !== rb) return rb - ra;
      const ka = a.atlasRank ?? 1e9, kb = b.atlasRank ?? 1e9;
      if (ka !== kb) return ka - kb;
    } else if (sortMode === "name") {
      return a.name.localeCompare(b.name) || a.i - b.i;
    }
    return a.rank - b.rank || Number(!a.name.toLowerCase().startsWith(words[0] ?? "")) - Number(!b.name.toLowerCase().startsWith(words[0] ?? "")) || (a.atlasRank ?? 1e9) - (b.atlasRank ?? 1e9) || a.name.localeCompare(b.name) || a.i - b.i;
  });
  const pages = Math.max(1, Math.ceil(hits.length / PAGE));
  const page = Math.min(state.fpage, pages - 1);
  assert(page >= 0 && page < pages, "the page is inside the page count");
  assert(pages * PAGE >= hits.length, "the pages hold every hit");
  const items = hits.slice(page * PAGE, page * PAGE + PAGE);
  assert(items.length <= PAGE, "a page holds at most one page of hits");
  assert(page * PAGE <= hits.length || hits.length === 0, "the page starts inside the hits");
  assert(items.length === Math.min(PAGE, Math.max(0, hits.length - page * PAGE)), "the page holds the expected hits");
  return { query: state.fq, kind: state.fkind, hasAtlasFilter, total: hits.length, page, pages, size: PAGE, items };
}

function conceptLinkOf(ix: Index, li: number) {
  assert(Number.isInteger(li), "a link index is an integer");
  assert(li >= 0 && li < ix.links.length, "a link index is in range");
  const ln = ix.links[li]!;
  assert(ln.to >= 0 && ln.to < ix.concepts.length, "a link ends at a known concept");
  return { id: ln.id, type: ln.type, to: { id: ix.concepts[ln.to]!.id, name: ix.concepts[ln.to]!.n }, steps: ln.steps, why: ln.why };
}

function conceptUses(ix: Index, ci: number) {
  assert(Number.isInteger(ci), "a concept index is an integer");
  assert(ci >= 0 && ci < ix.concepts.length, "the concept index is in range");
  const uses = (ix.usesOfConcept.get(ci) ?? []).map((u) => {
    const p = ix.proofs[u.proof];
    assert(p !== undefined, "a use names a known proof");
    assert(u.steps.every((k) => k >= 0 && k < p.stp.length), "use steps are steps of the proof");
    return { proof: p.id, slug: slugOf(p.id), name: p.n, theorem: ix.theorems[p.th]!.id, theoremName: ix.theorems[p.th]!.n, steps: u.steps.map((k) => ({ number: k + 1, id: p.stp[k]!.id, slogan: p.stp[k]!.sl })), why: p.cw[String(ci)] ?? null };
  });
  assert(uses.length === (ix.usesOfConcept.get(ci) ?? []).length, "one use entry per proof");
  return uses;
}

function conceptPage(state: AppState, data: Dataset, notes: string[]) {
  assert(typeof state.concept === "string", "the concept is text");
  assert(Array.isArray(notes), "notes are a list");
  const ix = index(data);
  let ci = state.concept ? ix.conceptById.get(state.concept) : undefined;
  if (state.concept && ci === undefined) notes.push(`The concept "${String(state.concept).slice(0, 60)}" is not in this snapshot.`);
  if (ci === undefined) ci = ix.conceptById.get("c:compact-space") ?? 0;
  assert(ci >= 0 && ci < ix.concepts.length, "the concept index is in range");
  const x = ix.concepts[ci]!;
  assert(x !== undefined, "the concept exists");
  const w = CONCEPT_PRESETS[(state.preset as "balanced")] ?? CONCEPT_PRESETS.balanced;
  assert(w.length === 7, "a preset has seven weights");
  const linkOf = (li: number) => conceptLinkOf(ix, li);
  const incoming = ix.links.map((ln, li) => (ln.to === ci ? li : -1)).filter((li) => li >= 0)
    .map((li) => ({ ...linkOf(li), from: { id: ix.concepts[ix.links[li]!.from]!.id, name: ix.concepts[ix.links[li]!.from]!.n } }));
  const uses = conceptUses(ix, ci);
  assert(Array.isArray(incoming) && Array.isArray(uses), "incoming links and uses are lists");
  assert(x.id === ix.concepts[ci]!.id, "the page describes the chosen concept");
  assert(Array.isArray(x.pre), "a concept lists its prerequisites");
  assert(w.every(Number.isFinite), "preset weights are finite");
  return {
    ...reminderOf(data, ci, null), aliases: x.al, assessment: x.j === 2 ? "full" : x.j === 1 ? "light" : "added by a theorem file",
    catalogDefinition: x.def, catalogBasis: x.defb, score: aggregate(x.s, w), scores: x.s, confidence: x.c,
    requires: (x.rq ?? x.pre).map((j) => ({ id: ix.concepts[j]!.id, name: ix.concepts[j]!.n })), requiresBasis: x.rq ? "authored" : "catalog",
    links: (x.ln ?? []).map(linkOf), incoming, uses,
    neededBy: (ix.adjacencyByNode.get(x.id) ?? []).filter((e) => e.type === "defines" && e.dir === "out").slice(0, 30).map((e) => ({ id: e.to, name: nodeLabel(ix, e.to) })),
    nlab: x.nl, mathlib: x.decl, papers: x.ap,
  };
}

function splitList(list: string) {
  assert(list === undefined || list === null || typeof list === "string", "a list is text or absent");
  const items = [...new Set(String(list ?? "").split(",").map((x) => x.trim()).filter(Boolean))];
  assert(items.every((x) => x.length > 0 && !x.includes(",")), "list items are non-empty and have no comma");
  assert(new Set(items).size === items.length, "list items are unique");
  return items;
}

function derive(state: AppState, data: Dataset) {
  assert(typeof state.troot === "string", "the tree root is text");
  assert(VIEWS.includes(state.view), "the view is known");
  const notes: string[] = [];
  const ix = index(data);
  const surface = proofSurface(state, data, notes);
  const ci = state.concept ? ix.conceptById.get(state.concept) : undefined;
  if (state.concept && ci === undefined && state.view !== "concepts") notes.push(`The concept "${String(state.concept).slice(0, 60)}" is not in this snapshot.`);
  const cov = data.coverage.learning;
  assert(cov !== undefined, "the coverage has learning counts");
  assert(typeof cov.theorems_with_proofs === "number", "the proof count is a number");
  assert(typeof cov.concepts_with_reminders === "number", "the reminder count is a number");
  assert(Array.isArray(notes), "notes are a list");
  assert(surface.id.length > 0, "the surface names a theorem");
  assert(surface.i >= 0 && surface.i < ix.theorems.length, "the surface theorem is in range");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  return {
    snapshot: data.snapshot.id,
    surface,
    reminder: ci !== undefined ? reminderOf(data, ci, surface) : null,
    graph: state.view === "graph" ? graphOf(state, data, notes) : null,
    tree: state.view === "tree" ? treeOf(state, data, state.troot && nodeKind(ix, state.troot) ? state.troot : surface.id, notes) : null,
    concept: state.view === "concepts" ? conceptPage(state, data, notes) : null,
    find: state.view === "find" ? findOf(state, data) : null,
    counts: { theorems: ix.theorems.length, withProofs: cov.theorems_with_proofs, proofs: ix.proofs.length, concepts: ix.concepts.length, reminders: cov.concepts_with_reminders, mechanisms: ix.mechanisms.length },
    notes,
  };
}

function scoreLabel(v: number | null) {
  assert(v === null || Number.isFinite(v), "a score is unknown or finite");
  const label = v === null ? "unknown" : (Math.round(v * 100) / 100).toFixed(2).replace(/\.?0+$/, "");
  assert(label.length > 0, "a score label is not empty");
  assert(v !== null || label === "unknown", "an unknown score is labelled unknown");
  return label;
}

function bandLabel(band: string) {
  assert(typeof band === "string" && band.length > 0, "a band is non-empty text");
  const label = band === "x" ? "does not apply" : `band ${band} (${BANDS[Number(band) - 1]})`;
  assert(label.length > 0, "a band label is not empty");
  assert(band === "x" || label.startsWith("band "), "a band label names its band");
  return label;
}

export {
  setGunzip, parseDataset, SLUG, SCHEMA_VERSION, FIELDS, EXAMPLES, VIEWS, LEVELS, LEVEL_NAMES, DEPTHS, COMPONENT_NAMES, CONCEPT_COMPONENT_NAMES,
  ATLAS_ROLES, ATLAS_ROLE_NAMES, ATLAS_LADDERS, ATLAS_SUBFIELDS_BY_AREA, ATLAS_SUBFIELDS, ATLAS_PART_NAMES,
  EDGE_TYPES, TREE_NODES, prime, index, flat, segConcepts, proofSurface, reminderOf, graphOf, treeOf, findOf, conceptPage, nodeLabel,
  verification, slugOf, scoreLabel, bandLabel, derive,
};

export type { NodeKind, Graph, GraphNode, AppState, Index, Segment, Surface, TreeNode };
