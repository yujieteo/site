import { expect, test } from "bun:test";
import { arxivId, htmlUrl } from "../src/kit/reader/arxiv.ts";
import { extract, mathUnits, type Dom, type MathRun, type MathTree, type Paper } from "../src/kit/reader/extract.ts";
import { boundary, durationMs, locate, nextSentence, pivot, previousSentence, sentenceStart, tokenize, totals, unitMs, type Options, type Token } from "../src/kit/reader/tokens.ts";

// Hand-made nodes with the few members the reader uses, so the tests need no browser. "cls" is the class attribute.
function text(value: string): Dom {
  return { nodeType: 3, nodeValue: value, childNodes: [] };
}

function el(tag: string, attrs: Record<string, string> | string, ...kids: (Dom | string)[]): Dom {
  const map = typeof attrs === "string" ? (attrs === "" ? {} : { class: attrs }) : attrs;
  return { nodeType: 1, nodeValue: null, localName: tag, childNodes: kids.map((kid) => (typeof kid === "string" ? text(kid) : kid)), getAttribute: (name) => map[name] ?? null };
}

// A formula as LaTeXML writes it: presentation MathML, then the content MathML and the TeX source as annotations.
function math(display: "inline" | "block", ...kids: Dom[]): Dom {
  return el("math", { class: "ltx_Math", display, alttext: "x", onclick: "alert(1)", style: "color:red" },
    el("semantics", "", el("mrow", "", ...kids), el("annotation-xml", { encoding: "MathML-Content" }, el("ci", "", "secret")), el("annotation", { encoding: "application/x-tex" }, "\\secret")));
}

const mi = (name: string): Dom => el("mi", "", name);
const mo = (name: string): Dom => el("mo", { stretchy: "false", href: "https://example.invalid/" }, name);

function page(): Dom {
  const filler = Array.from({ length: 160 }, (_, i) => `word${i}`).join(" ");
  return el("article", "ltx_document",
    el("h1", "ltx_title ltx_title_document", "A paper on ", math("inline", mi("G")), "-bundles"),
    el("div", "ltx_authors", el("span", "ltx_creator ltx_role_author", el("span", "ltx_personname", "Ada Lovelace", el("br", ""), "Somewhere"),
      el("span", "ltx_author_notes", el("span", "ltx_contact ltx_role_affiliation", "An institute")))),
    el("div", "ltx_abstract", el("h6", "ltx_title ltx_title_abstract", "Abstract"), el("p", { class: "ltx_p", id: "abstract1.1" }, "We prove a thing. It is not hard.")),
    el("div", "ltx_para", el("p", "ltx_p", el("span", "ltx_text ltx_font_bold", "Keywords: "), "bundles, groups.")),
    el("section", { class: "ltx_section", id: "S1" },
      el("h2", "ltx_title ltx_title_section", el("span", "ltx_tag ltx_tag_section", "1 "), "Introduction"),
      el("div", { class: "ltx_para", id: "S1.p1" },
        el("p", { class: "ltx_p", id: "S1.p1.1" }, "Let ", math("inline", mi("G")), " be a group", el("span", "ltx_note ltx_role_footnote", "A footnote."), ", as in ",
          el("cite", "ltx_cite", "[", el("a", { class: "ltx_ref", href: "#bib1" }, "KS, Sec. 2"), "]"), ". Then we define"),
        el("table", { class: "ltx_equation ltx_eqn_table", id: "S1.E1" }, el("tbody", "", el("tr", "ltx_equation ltx_eqn_row",
          el("td", "ltx_eqn_cell ltx_eqn_center_padleft"),
          el("td", "ltx_eqn_cell ltx_align_right", math("block", mi("x"))),
          el("td", "ltx_eqn_cell ltx_align_left", math("block", mo("="), mi("y"), mo("."))),
          el("td", "ltx_eqn_cell ltx_eqn_center_padright"),
          el("td", "ltx_eqn_cell ltx_eqn_eqno", el("span", "ltx_tag ltx_tag_equation", "(1)"))))),
        el("p", { class: "ltx_p", id: "S1.p1.2" }, filler, ".")),
      el("div", { class: "ltx_theorem ltx_theorem_thm", id: "Thm1" },
        el("h6", "ltx_title ltx_runin ltx_title_theorem", el("span", "ltx_tag ltx_tag_theorem", "Theorem 1"), " (Kegel)", "."),
        el("div", "ltx_para", el("p", { class: "ltx_p", id: "Thm1.p1" }, "Every group is not small."))),
      el("div", "ltx_theorem ltx_theorem_rmk", el("h6", "ltx_title ltx_runin ltx_title_theorem", "Remark 2."), el("div", "ltx_para", el("p", "ltx_p", "This is known."))),
      el("div", "ltx_proof", el("h6", "ltx_title ltx_runin ltx_title_proof", "Proof."), el("div", "ltx_para", el("p", "ltx_p", "It is clear. ∎"))),
      el("ol", "ltx_enumerate", el("li", "ltx_item", el("span", "ltx_tag ltx_tag_item", "(1)"), el("div", "ltx_para", el("p", "ltx_p", "First item.")))),
      el("figure", { class: "ltx_figure", id: "F1" }, el("img", { src: "x.png", onerror: "alert(1)" }),
        el("figcaption", "ltx_caption", el("span", "ltx_tag ltx_tag_figure", "Figure 1: "), "A wheel.")),
      el("script", "", "alert(1)")),
    el("section", "ltx_bibliography", el("h2", "ltx_title ltx_title_bibliography", "References"), el("ul", "", el("li", "ltx_bibitem", "A book."))));
}

const ALL: Options = { waitAtEquations: true, recall: true, skipProofs: false };

function words(tokens: Token[]): string[] {
  return tokens.map((token) => (token.kind === "equation" ? "<equation>" : token.kind === "recall" ? "<recall>" : token.parts.map((part) => (typeof part === "string" ? part : "<math>")).join("")));
}

function trees(node: MathTree | string, found: MathTree[] = []): MathTree[] {
  if (typeof node === "string") return found;
  found.push(node);
  for (const kid of node.kids) trees(kid, found);
  return found;
}

test("an arXiv number is found in a link, a file name or bare text", () => {
  expect(arxivId("https://arxiv.org/abs/2506.20028")).toBe("2506.20028");
  expect(arxivId("https://arxiv.org/pdf/2402.07343v3.pdf")).toBe("2402.07343v3");
  expect(arxivId(" arXiv:2101.04419 ")).toBe("2101.04419");
  expect(arxivId("https://arxiv.org/html/math/0211159v1")).toBe("math/0211159v1");
  expect(arxivId("hep-th/9901001")).toBe("hep-th/9901001");
  expect(arxivId("math.AG/0601001")).toBe("math.AG/0601001");
  expect(arxivId("https://arxiv.org/abs/cond-mat.mes-hall/0501001")).toBe("cond-mat.mes-hall/0501001");
  expect(arxivId("https://arxiv.org/abs/cond-mat.stat-mech/0501001v2")).toBe("cond-mat.stat-mech/0501001v2");
  expect(arxivId("physics.chem-ph/0501001")).toBe("physics.chem-ph/0501001");
  expect(arxivId("0704.0001")).toBe("0704.0001");
  expect(arxivId("the entropy formula")).toBeNull();
  expect(arxivId("12345.123456")).toBeNull();
  expect(htmlUrl("2506.20028")).toBe("https://arxiv.org/html/2506.20028");
});

test("the paper becomes headings, paragraphs and equations, without its footnotes, references and scripts", () => {
  const paper = extract(page());
  expect(paper.title).toBe("A paper on G-bundles");
  expect(paper.authors).toEqual(["Ada Lovelace"]);
  expect(paper.outline.map((section) => [section.title, section.level])).toEqual([["Abstract", 1], ["1 Introduction", 1]]);
  const shape = paper.blocks.map((block) => `${block.kind}/${block.role}/${block.env}`);
  expect(shape).toEqual([
    "heading/abstract/", "text/abstract/", "heading/body/", "text/body/", "equation/body/", "text/body/",
    "label/statement/Theorem 1 (Kegel)", "text/statement/Theorem 1 (Kegel)", "label/body/Remark 2", "text/body/Remark 2", "label/proof/Proof", "text/proof/Proof",
    "text/body/", "label/body/", "text/caption/Figure 1",
  ]);
  const all = JSON.stringify(paper);
  for (const gone of ["footnote", "Keywords", "A book", "alert", "secret", "Somewhere", "institute", "example.invalid", "color:red"]) expect(all).not.toContain(gone);
  // The citation is one unit, the list number joins its paragraph, and each block knows its place in the paper.
  const intro = paper.blocks[3];
  expect(intro?.anchor).toBe("S1.p1.1");
  expect(intro?.runs.filter((run) => typeof run === "string").join("|")).toBe("Let | be a group, as in [KS,\u00a0Sec.\u00a02]. Then we define");
  expect(paper.blocks[12]?.runs).toEqual(["(1) First item."]);
  expect(paper.blocks[4]?.anchor).toBe("S1.E1");
  expect(paper.blocks[4]?.rows).toHaveLength(1);
  expect(paper.blocks[4]?.rows[0]?.tag).toBe("(1)");
  expect(paper.blocks[4]?.rows[0]?.cells.map((cell) => cell.align)).toEqual(["right", "left"]);
});

test("a formula keeps only presentation MathML from the fixed list", () => {
  const paper = extract(page());
  const formulas: MathRun[] = [];
  for (const block of paper.blocks) {
    for (const run of block.runs) if (typeof run !== "string") formulas.push(run);
    for (const row of block.rows) for (const cell of row.cells) for (const run of cell.runs) if (typeof run !== "string") formulas.push(run);
  }
  expect(formulas).toHaveLength(3);
  const allowed = new Set(["math", "mrow", "mi", "mo"]);
  for (const formula of formulas) {
    for (const node of trees(formula.math)) {
      expect(allowed.has(node.tag)).toBe(true);
      for (const name of Object.keys(node.attrs)) expect(["stretchy"]).toContain(name);
    }
  }
  // "= y." ends its sentence inside the formula.
  expect(formulas.map((formula) => formula.end)).toEqual(["", "", "."]);
  const unknown = extract(el("p", "", el("math", "", el("mrow", "", el("maction", "", el("img", { src: "x" }), "tap"), el("mi", "", "x")))));
  expect(JSON.stringify(unknown.blocks[0]?.runs)).toContain('{"tag":"mtext","attrs":{},"kids":["tap"]}');
});

test("a formula counts its symbols, with less for brackets and nothing for what is not seen", () => {
  const tree = (tag: string, ...kids: (MathTree | string)[]): MathTree => ({ tag, attrs: {}, kids });
  expect(mathUnits(tree("mi", "G"))).toBe(1);
  // Γ(G), with the function application sign that LaTeXML puts between.
  expect(mathUnits(tree("mrow", tree("mi", "Γ"), tree("mo", "\u2061"), tree("mo", "("), tree("mi", "G"), tree("mo", ")")))).toBe(2.5);
  expect(mathUnits(tree("msup", tree("mi", "x"), tree("mn", "2")))).toBe(2.5);
  expect(mathUnits(tree("mtext", "the number of loops"))).toBe(4);
  expect(mathUnits(tree("mphantom", tree("mi", "x")))).toBe(0);
});

test("the eye rests left of the middle of a word", () => {
  expect(pivot("a")).toBe(0);
  expect(pivot("of")).toBe(1);
  expect(pivot("group")).toBe(1);
  expect(pivot("finite")).toBe(2);
  expect(pivot("properties")).toBe(3);
  expect(pivot("noncommutative")).toBe(4);
  // Opening punctuation does not move the letter.
  expect(pivot("(finite)")).toBe(3);
  expect(pivot("—")).toBe(0);
});

test("a full stop ends a sentence, but not after an abbreviation, an initial or a list number", () => {
  expect(boundary("groups.", "As")).toBe("sentence");
  expect(boundary("groups.)", undefined)).toBe("sentence");
  expect(boundary("why?", "Because")).toBe("sentence");
  expect(boundary("e.g.", "the")).toBe("");
  expect(boundary("cf.", "Section")).toBe("");
  expect(boundary("J.", "Smith")).toBe("");
  expect(boundary("2.", "The")).toBe("");
  expect(boundary("resp.", "right")).toBe("");
  expect(boundary("byproduct,", "we")).toBe("clause");
  expect(boundary("follows:", "the")).toBe("clause");
  expect(boundary("group", "is")).toBe("");
});

test("the units keep a formula with its punctuation and count sentences across an equation", () => {
  const paper = extract(page());
  const tokens = tokenize(paper, ALL);
  const seen = words(tokens);
  expect(seen.slice(0, 9)).toEqual(["Abstract", "We", "prove", "a", "thing.", "It", "is", "not", "hard."]);
  expect(seen.slice(9, 22)).toEqual(["1 Introduction", "Let", "<math>", "be", "a", "group,", "as", "in", "[KS,\u00a0Sec.\u00a02].", "Then", "we", "define", "<equation>"]);
  const at = (text: string): Token => tokens[seen.indexOf(text)] as Token;
  // Two sentences in the abstract. The words that lead to the equation share its sentence; its full stop ends it.
  expect(at("We").sentence).toBe(at("thing.").sentence);
  expect(at("It").sentence).toBe(at("We").sentence + 1);
  expect(at("define").sentence).toBe(at("<equation>").sentence);
  expect(at("word0").sentence).toBe(at("<equation>").sentence + 1);
  expect(at("Then").sentence).toBe(at("Let").sentence + 1);
  // The equation waits for the reader. A section of 150 words or more ends with a recall, the abstract does not.
  expect(at("<equation>").stop).toBe(true);
  expect(seen.filter((word) => word === "<recall>")).toHaveLength(1);
  expect(seen[seen.length - 1]).toBe("<recall>");
  expect(tokens[tokens.length - 1]?.parts).toEqual(["1 Introduction"]);
  const quiet = tokenize(paper, { waitAtEquations: false, recall: false, skipProofs: true });
  expect(quiet.some((token) => token.stop)).toBe(false);
  expect(words(quiet)).not.toContain("Proof");
  expect(words(quiet)).not.toContain("clear.");
  expect(words(quiet)).toContain("known.");
});

test("time follows the word: pauses at punctuation, more for logic words and statements, less for common words", () => {
  const paper = extract(page());
  const tokens = tokenize(paper, ALL);
  const seen = words(tokens);
  const weight = (text: string): number => (tokens[seen.indexOf(text)] as Token).weight;
  expect(weight("thing.")).toBeGreaterThan(weight("prove") + 1);
  expect(weight("group,")).toBeGreaterThan(weight("thing.") - 1.2 + 0.4);
  expect(weight("hard.")).toBeGreaterThan(weight("thing."));
  // "not" and "is" are both short. The one that carries the logic stays longer than a five-letter word.
  expect(weight("not")).toBeGreaterThan(weight("prove"));
  expect(weight("is")).toBeLessThan(weight("prove"));
  expect(weight("a")).toBeLessThan(weight("thing.") - 1.2);
  // The same word in a theorem runs a quarter slower than in a remark.
  expect(weight("Every")).toBeCloseTo(1.25 * 1.25, 5);
  expect(weight("This")).toBeLessThan(1);
  // A paragraph that runs into an equation has no long pause at its end.
  expect(weight("define")).toBeLessThan(weight("prove") + 0.3);
});

test("the chosen words per minute is the true rate of the prose", () => {
  const paper = extract(page());
  const tokens = tokenize(paper, ALL);
  for (const wpm of [200, 300, 450]) {
    const unit = unitMs(tokens, wpm);
    const prose = tokens.filter((token) => token.kind === "word");
    const ms = prose.reduce((sum, token) => sum + durationMs(token, unit), 0);
    expect(prose.length / (ms / 60000)).toBeCloseTo(wpm, 6);
  }
  const sum = totals(tokens, 300);
  expect(sum.words).toBe(tokens.filter((token) => token.kind === "word").length);
  expect(sum.equations).toBe(1);
  expect(sum.stops).toBe(2);
  expect(sum.minutes).toBeGreaterThan(sum.words / 300);
  // No unit is shorter than three frames, however fast.
  expect(durationMs({ kind: "word", parts: ["a"], block: 0, at: 0, sentence: 0, weight: 0.7, stop: false }, unitMs(tokens, 1000))).toBe(50);
});

test("the reader moves by sentence and finds its place again after the options change", () => {
  const paper: Paper = extract(page());
  const tokens = tokenize(paper, ALL);
  const seen = words(tokens);
  const it = seen.indexOf("It");
  const hard = seen.indexOf("hard.");
  expect(sentenceStart(tokens, hard)).toBe(it);
  expect(previousSentence(tokens, hard)).toBe(it);
  expect(previousSentence(tokens, it)).toBe(seen.indexOf("We"));
  expect(previousSentence(tokens, it + 1)).toBe(seen.indexOf("We"));
  expect(nextSentence(tokens, seen.indexOf("We"))).toBe(it);
  expect(nextSentence(tokens, tokens.length - 1)).toBe(tokens.length - 1);
  // The reader is in the remark. With the proofs left out, the place is still the same word.
  const known = tokens[seen.indexOf("known.")] as Token;
  const quiet = tokenize(paper, { ...ALL, skipProofs: true });
  expect(words(quiet)[locate(quiet, known.block, known.at)]).toBe("known.");
  // A place inside a proof that is now left out moves to the next unit that is still there.
  const clear = tokens[seen.indexOf("clear.")] as Token;
  expect(words(quiet)[locate(quiet, clear.block, clear.at)]).toBe("(1)");
});
