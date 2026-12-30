interface DatasetFields {
  schema: string;
  snapshot: {
    id: string;
    generated_at: string;
    evidence_cutoff: string;
    schema_version: string;
    rubric_version: string;
    prompt_version: string;
    prompt_versions: [string, string];
    taxonomy_version: string;
    taxonomy_source: string;
    source_manifest: string;
    coverage_report: string;
    judges: ({
      id: string;
      model: string;
      provider: string;
      access: string;
      session?: string;
      results: number;
      transport?: string;
    })[];
    rules: string[];
    identity_map: unknown[];
    previous: string;
  };
  rubric: {
    version: string;
    scale: {
      min: number;
      max: number;
      states: string[];
      u: string;
      na: string;
      odd: string;
    };
    components: ({
      key: string;
      name: string;
      weight: number;
      question: string;
      anchors: Record<string, string>;
    })[];
    presets: ({
      id: string;
      name: string;
      weights: number[];
    })[];
    aggregate: string;
    case_set: {
      id: string;
      rule: string;
      warning: string;
    };
    confidence: {
      high: string;
      medium: string;
      low: string;
      note: string;
    };
  };
  taxonomy: {
    version: string;
    source: string;
    retrieved: string;
    categories: [string, string, string, string][];
    archives: [string, string, string][];
    groups: ([string, string])[];
    aliases: {
      "cs.NA": string;
      "cs.SY": string;
      "math.IT": string;
      "math.MP": string;
      "q-fin.EC": string;
      "stat.TH": string;
    };
  };
  cases: {
    rule: string;
    about: string;
    evaluated: string;
    cutoff: string;
    cases: ({
      id: string;
      title: string;
      goal: string;
      question: string;
      inputs: {
        n?: number;
        p?: number;
        t?: number;
        k?: number;
        m?: number;
        d?: number;
        a?: number;
        b?: number;
        c?: number;
        ab?: number;
        ac?: number;
        bc?: number;
        abc?: number;
        K?: number;
        area_over_pi?: number;
      };
      input_text: string[];
      hypotheses: string[];
      target: string;
      metric: {
        name: string;
        unit: string;
        direction: string;
      };
      reference?: {
        label: string;
        formula: string;
      };
      entries: ({
        result: string;
        formula: string | null;
        tex?: string;
        requires?: string;
        decl?: string | null;
        date?: {
          year: number | null;
          basis: string;
        };
        excluded?: string;
      })[];
      note?: string;
    })[];
  };
  sources: {
    curated: {
      id: string;
      rule: string;
      entries: number;
      about: string;
      reuse: string;
    };
    mathlib: {
      source: string;
      commit: string;
      lean: string;
      extraction_tool: string;
      measurement_rules: string;
      licence: string;
      validation: string;
      constants: number;
      kept: number;
      kinds: {
        theorem: number;
        def: number;
        class: number;
        structure: number;
        inductive: number;
        opaque: number;
      };
      exclusions: {
        "internal-name": number;
        instance: number;
        "auxiliary-recursor": number;
        "structure-field": number;
        constructor: number;
        "deprecated-alias": number;
        recursor: number;
        "equation-lemma": number;
      };
      unmeasured_source: number;
      sorry: number;
    };
    nlab: {
      source: string;
      site: string;
      id: string;
      commit: string;
      date: string;
      rule: string;
      discovered: number;
      reuse: string;
      version: string;
    };
    taxonomy: {
      id: string;
      source: string;
      retrieved: string;
      sha256: string;
      rule: string;
      version: string;
      reuse: string;
      categories: number;
      aliases: number;
      groups: number;
      archives: number;
    };
    theoremgraph: {
      id: string;
      rule: string;
      matching: {
        repo: string;
        revision: string;
        file: string;
        license: string;
        url: string;
        links: number;
      };
      graph: {
        repo: string;
        revision: string;
        license: string;
        url: string;
        viewer: string;
        use: string;
      };
      reuse: string;
    };
    theoremsearch: {
      id: string;
      repo: string;
      url: string;
      revision: string;
      last_modified: string;
      license: string;
      files: {
        "paper.parquet": string;
        "theorem.parquet": string;
      };
      papers: number;
      statements: number;
      scope: string;
      reuse: string;
    };
    wikidata: {
      source: string;
      id: string;
      retrieved: string;
      access: string;
      items: number;
      failures: number;
      fields: string[];
      version: string;
      reuse: string;
    };
    wikipedia: {
      source: string;
      id: string;
      retrieved: string;
      access: string;
      pages: number;
      failures: number;
      fields: string[];
      version: string;
      reuse: string;
    };
    arxiv: {
      id: string;
      source: string;
      generation: string;
      version: string;
      retrieved: string;
      last_modified: string;
      rule: string;
      norm: string;
      papers: number;
      years: [number, number];
      phrases: number;
      reuse: string;
      scope: string;
    };
    concepts: {
      id: string;
      rule: string;
      universe: string;
      judge: {
        id: string;
        model: string;
        provider: string;
        access: string;
        session: string;
      };
      prompts: [string, string];
      rubric: string;
      decl_rule: string;
      reuse: string;
    };
  };
  coverage: {
    named: {
      records: number;
      scored: number;
      unscored: number;
      by_type: ({
        type: string;
        records: number;
        scored: number;
      })[];
      second_assessment: number;
      labels_left_out: number;
      unscored_left_out: number;
    };
    formal: {
      theorems: number;
      linked_to_named: number;
      unnamed_unscored: number;
      kept_by_kind: {
        def: number;
        theorem: number;
        structure: number;
        class: number;
        inductive: number;
        opaque: number;
      };
      constants: number;
      exclusions: {
        "internal-name": number;
        instance: number;
        "auxiliary-recursor": number;
        "structure-field": number;
        constructor: number;
        "deprecated-alias": number;
        recursor: number;
        "equation-lemma": number;
      };
      unmeasured_source: number;
      sorry: number;
    };
    statement_length: {
      passage: number;
      restatement: number;
      none: number;
      lean: number;
    };
    proof_length: {
      "no-formal-proof": number;
      lean: number;
      "no-proof-text": number;
    };
    evidence: {
      thin: number;
      broad: number;
      partial: number;
    };
    uses: {
      statements: number;
      restatements: number;
      "mention only": number;
      "mention application": number;
      "mention influence": number;
      papers: number;
      "papers without year": number;
      "use records": number;
      "indexed names": number;
    };
    activity_unknown_category: number;
    candidates: number;
    candidates_by_source: {
      wikidata: number;
      freek100: number;
      curated: number;
      nlab: number;
      docstring: number;
      overview: number;
      undergrad: number;
      arxiv: number;
    };
    candidate_links: number;
    relations: {
      "proof-dependency": number;
      "signature-reference": number;
      generalization: number;
      prerequisite: number;
      "special-case": number;
      consequence: number;
      equivalent: number;
      "similar-problem": number;
      "research-influence": number;
      "shared-application": number;
      "documentation-link": number;
      "candidate-identity": number;
    };
    prerequisite_cycles: number;
    concepts: {
      universe: number;
      catalog: number;
      folded: number;
      full: number;
      light: number;
      dropped: {
        physics: number;
        field: number;
        reference: number;
        other: number;
        result: number;
        unjudged: number;
        technical: number;
        person: number;
      };
      kinds: {
        space: number;
        map: number;
        construction: number;
        object: number;
        property: number;
        invariant: number;
        structure: number;
        logic: number;
        "number-system": number;
        relation: number;
        other: number;
      };
      with_nlab: number;
      with_mathlib: number;
      mathlib_verified: number;
      with_results: number;
      counted_on_arxiv: number;
      named_on_arxiv: number;
      result_concept_links: number;
      results_with_concepts: number;
      prerequisites_judged: number;
      prerequisites_documented: number;
      levels: {
        graduate: number;
        undergrad: number;
        school: number;
        research: number;
      };
      confidence: {
        high: number;
        medium: number;
        low: number;
      };
    };
  };
  concept_rubric: {
    version: string;
    about: string;
    scale: {
      min: number;
      max: number;
      states: string[];
      u: string;
      na: string;
      odd: string;
    };
    components: ({
      key: string;
      name: string;
      weight: number;
      question: string;
      anchors: Record<string, string>;
    })[];
    presets: ({
      id: string;
      name: string;
      weights: number[];
    })[];
    aggregate: string;
    depths: string;
    confidence: {
      high: string;
      medium: string;
      low: string;
      note: string;
    };
  };
}

import type { PackBlob } from "../kit/parse.ts";

export interface CoreRow {
  id: string;
  n: string;
  t: string;
  jd: number;
  pv: number;
  s: string;
  c: string;
  s2: string | null;
  c2: string | null;
  jd2: number | null;
  pv2: number | null;
  cat: number[];
  acat: number[];
  lv: number;
  ef: string[];
  src: string[];
  f: number;
  decl: string | null;
  st: number | null;
  stb: string;
  sp: number | null;
  spb: string;
  pu: number | null;
  hy: number | null;
  nd: number | null;
  ncl: number | null;
  dep: number | null;
  ax: number[];
  sorry?: number | null;
  pre: number[];
  cyc: number | null;
  ua: number;
  ui: number;
  rs: number;
  tg: number;
  yr: number | null;
  ev: string;
  evk: string[];
  q: string;
  pl?: number | null;
  rk?: number | null;
  rl?: string | null;
  lad?: string | null;
  area?: string | null;
  subfield?: string | null;
  role_v2?: string | null;
  ladder_v2?: string | null;
  atlas_part?: number | null;
  roi_score?: number | null;
  info_gain?: string | null;
  when_to_pull?: string | null;
  twin_kind?: string | null;
  twin_cids?: string[];
  dag_up?: string[];
  dag_down?: string[];
  dag_drives?: string[];
  ts_papers?: number | null;
  ts_cats?: number | null;
  homonym_note?: string | null;
  rev?: number | null;
}

export type CorePack = {
  rows: CoreRow[];
  uses: [number, number | null, number, number[]][];
  activity: Record<string, Record<string, number>>;
  relations: ({
    id: string;
    type: string;
    source: number;
    target: number;
    status: string;
    evidence: string[];
    note?: string;
  })[];
  cycles: number[][];
};

export type DetailPack = ({
  al: string[];
  why: string;
  why2: string | null;
  cn: string[];
  wd: string | null;
  sig: string | null;
  concl: string | null;
  hyps: string[] | null;
  cls: string[] | null;
  mod: string | null;
  decls: string[];
  ndecls: number;
  evs: ({
    id: string;
    kind: string;
    explicit: boolean;
    url: string;
    revision: string | number;
    location: string;
    claim: string;
    dates: {
      revision?: string;
      observed: string;
      publication?: string;
      formalization?: string;
      mathematical?: string;
    };
    method: string;
    reuse: string;
    paper?: string;
  })[];
  rs: ({
    label: string;
    body: string;
    paper: string;
  })[];
  list: string | null;
  nl?: string | null;
  nb?: string[];
  op?: string | null;
  intu?: string | null;
})[];

export type ConceptsPack = {
  rule: string;
  rows: ConceptRow[];
  text: ConceptText[];
  rc: number[][];
};
interface ConceptRow {
    id: string;
    n: string;
    k: string;
    s: string;
    c: string;
    j: number;
    cat: number[];
    lv: number;
    ef: string[];
    pre: number[];
    pk: string;
    decl: string | null;
    dv: number;
    mf: number | null;
    mod: string | null;
    ln: number | null;
    nl: string | null;
    np: number | null;
    nb: number | null;
    rx: number[];
    amb: number;
    ap: number | null;
    q: string;
  }

interface ConceptText {
    def: string | null;
    defb: string | null;
    al: string[];
    why: string | null;
    pat: string[];
    idea: string | null;
    doc: string | null;
  }

export type PopularityPack = {
  rule: string;
  bin_rule: string;
  years: [number, number];
  bin: number;
  tags: string[];
  ncat: number;
  narch: number;
  den: number[][];
  c: Record<string, number[]>;
  r: Record<string, number[]>;
};

export interface Dataset extends DatasetFields {
  profile?: { known?: Record<string, number> };
  packs: { core: PackBlob; detail: PackBlob; concepts: PackBlob; popularity: PackBlob; [name: string]: PackBlob };
}
