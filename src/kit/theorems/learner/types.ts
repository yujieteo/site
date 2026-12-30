interface DatasetFields {
  schema: string;
  snapshot: {
    id: string;
    generated_at: string;
    source_snapshot: string;
    evidence_cutoff: string;
    judge: {
      id: string;
      model: string;
      provider: string;
      access: string;
      session: string;
    };
    rules: string[];
  };
  sources: {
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
    concepts: {
      id: string;
      rule: string;
      universe: string;
      judge: string;
      prompts: string[];
      rubric: string;
      decl_rule: string;
      reuse: string;
    };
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
  taxonomy: {
    version: string;
    source: string;
    retrieved: string;
    categories: string[][];
    archives: string[][];
    groups: string[][];
    aliases: {
      "cs.NA": string;
      "cs.SY": string;
      "math.IT": string;
      "math.MP": string;
      "q-fin.EC": string;
      "stat.TH": string;
    };
  };
  coverage: {
    catalog: {
      theorems: number;
      concepts: number;
    };
    learning: {
      theorems_with_proofs: number;
      theorems_unknown: number;
      theorems_without_proofs: number;
      proofs: number;
      steps: number;
      proofs_by_source: {
        authored: number;
        cited: number;
        lean: number;
        web: number;
      };
      proofs_following_lean: number;
      theorems_with_alternatives: number;
      mechanisms: number;
      mechanisms_used: number;
      concepts_with_reminders: number;
      concepts_added: number;
      links: number;
      evidence: number;
      formal_declarations: number;
      verification: {
        authored: number;
        checked_correspondence: number;
        lean_checked: number;
      };
    };
  };
}

import type { PackBlob } from "../kit/parse.ts";

export type CorePack = {
  theorems: ({
    id: string;
    n: string;
    t: string;
    lv: number;
    cat: number[];
    s: string;
    c: string;
    ef: string[];
    al: string[];
    kc: number[];
    pre: number[];
    rel: ([string, number, string])[];
    ev: number[];
    why: string;
    formal: {
      decl: string;
      ev: number;
      sig: string | null;
      concl: string | null;
      hyps: string[] | null;
      difference: string | null;
    } | null;
    pf: number[];
    unk: string | null;
    q: string;
    st: (string | [string, number])[];
    stb: string;
    hy: ({
      id: string;
      seg: (string | [string, number])[];
      c: number | null;
    })[];
    cn: (string | [string, number])[];
    rk?: number | null;
    ap?: number | null;
    area?: string | null;
    sf?: string | null;
    rv?: string | null;
    rl?: string | null;
    roi?: number | null;
    ig?: string | null;
    wtp?: string | null;
    tk?: string | null;
    tw?: string[];
    du?: string[];
    dd?: string[];
    dr?: string[];
    tsp?: number | null;
    tsc?: number | null;
    hn?: string | null;
    op?: string | null;
    intu?: string | null;
    rev?: number | null;
    nl?: string | null;
    nb?: string[];
  })[];
  proofs: ({
    id: string;
    th: number;
    n: string;
    sl: (string | [string, number])[];
    sc: (string | [string, number])[];
    ro: ({
      h: string;
      why: (string | [string, number])[];
      st: number[];
      un: boolean;
    })[];
    stp: ({
      id: string;
      sl: (string | [string, number])[];
      dt: (string | [string, number])[];
      cs: number[];
      lm: number[];
    })[];
    ed: ([number, number])[];
    cl: number;
    cw: Record<string, [string]>;
    me: number[];
    ev: number[];
    src: {
      kind: string;
      decl: string | null;
      follows: boolean | null;
      url: string | null;
      ref: string | null;
      note: string;
    };
    vf: {
      authored: boolean;
      checked: boolean;
      lean: boolean;
    };
  })[];
  mechanisms: ({
    id: string;
    n: string;
    sl: string;
    d: string;
    pf: number[];
  })[];
  evidence: ({
    id: string;
    kind: string;
    status: string;
    source: string;
    url: string | null;
    revision: string | null;
    location?: string | null;
    claim: string;
    reuse?: string;
    note?: string;
    decl?: string;
    file?: string;
    lines?: [number, number];
  })[];
  concepts: ({
    id: string;
    n: string;
    k: string;
    lv: number | null;
    s: string;
    c: string;
    j: number;
    cat: number[];
    pre: number[];
    nl: string | null;
    decl: string | null;
    ap: number | null;
    rx: number[];
    al: string[];
    def: string | null;
    defb: string | null;
    rem?: (string | [string, number])[];
    adef?: (string | [string, number])[];
    ex?: ((string | [string, number])[])[];
    rq?: number[];
    ln?: number[];
    new?: boolean;
  })[];
  links: ({
    id: string;
    from: number;
    to: number;
    type: string;
    steps: ((string | [string, number])[])[];
    why: (string | [string, number])[];
  })[];
};

export interface Dataset extends DatasetFields {
  profile?: { known: Record<string, number> };
  packs: { core: PackBlob; [name: string]: PackBlob };
}
