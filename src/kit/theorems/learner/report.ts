import type { Frame } from "../kit/kit.ts";
import * as Model from "./model.ts";
import type { Dataset } from "./types.ts";

type Surface = ReturnType<typeof Model.derive>["surface"];
type Proof = Surface["proof"];

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function say(text: string) {
  assert(typeof text === "string", "narration text is text");
  assert(text !== null && text !== undefined, "narration text is given");
  const spoken = String(text)
    .replace(/\$[^$]*\$/g, " ").replace(/%/g, " percent").replace(/&/g, " and ").replace(/[≤]/g, " at most ").replace(/[≥]/g, " at least ")
    .replace(/[$\\`*_#|<>{}^]/g, " ").replace(/\s+/g, " ").trim();
  assert(!/\s{2}/.test(spoken), "spoken text has single spaces");
  assert(spoken === spoken.trim(), "spoken text is trimmed");
  return spoken;
}

function line(text: string | null | undefined, max: number = 400) {
  assert(max <= 2000, "a line limit is bounded");
  assert(max > 3, "a line limit leaves room for the ellipsis");
  assert(Number.isInteger(max), "a line limit is an integer");
  const t = String(text ?? "").replace(/\s+/g, " ").trim();
  const out = t.length > max ? `${t.slice(0, max - 3)}...` : t;
  assert(out.length <= max, "a line is within its limit");
  assert(!out.includes("\n"), "a line has no line break");
  return out;
}

function txt(sg: Model.Segment[] | null | undefined) {
  assert(sg === null || sg === undefined || Array.isArray(sg), "segments are a list or absent");
  const out = line(Model.flat(sg));
  assert(out.length <= 400, "text is within the default line limit");
  return out;
}

function hypNameOf(s: Surface, id: string) {
  assert(id.length > 0, "a hypothesis id is not empty");
  assert(typeof id === "string", "a hypothesis id is text");
  assert(Array.isArray(s.hypotheses), "the surface lists hypotheses");
  const name = `H${s.hypotheses.findIndex((x) => x.id === id) + 1}`;
  assert(name.length >= 2, "a hypothesis name has a number");
  return name;
}

function conceptFrame(data: Dataset, s: Surface, ci: number): Frame {
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(Array.isArray(s.hypotheses), "the surface lists hypotheses");
  assert(Number.isInteger(ci) && ci >= 0, "a concept index is a non-negative integer");
  assert(s.proof !== null, "concept reminders follow a proof");
  const r = Model.reminderOf(data, ci, s);
  assert(r.i === ci, "the reminder describes the requested concept");
  assert(Array.isArray(r.usedAt) && Array.isArray(r.hyps), "a reminder lists uses and hypotheses");
  return {
    title: `Concept reminder: ${r.name}`,
    body: [r.reminder ? `**In short.** ${txt(r.reminder)}` : null, r.definition ? `**Definition.** ${txt(r.definition)}` : null,
      r.why ? `**Why here.** ${txt(r.why)}` : null, `**Used at:** ${r.usedAt.length ? r.usedAt.map((u) => `step ${u.number}`).join(", ") : "no step"}${r.hyps.length ? `; hypotheses ${r.hyps.map((id) => hypNameOf(s, id)).join(", ")}` : ""}.`].filter(Boolean).join("\n\n"),
    narration: say(`${r.name}. ${r.reminder ? Model.flat(r.reminder) : ""} ${r.why ? `In this proof: ${Model.flat(r.why)}` : ""}`),
  };
}

function setupFrames(data: Dataset, s: Surface): Frame[] {
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(typeof s.id === "string", "the surface names a theorem");
  const p = s.proof;
  assert(Array.isArray(s.hypotheses), "the surface lists hypotheses");
  assert(typeof s.name === "string" && s.name.length > 0, "the theorem has a name");
  const setup: Frame[] = [{
    title: `${s.name}: the statement`,
    body: [txt(s.statement), "", s.statementBasis === "authored" ? `Type: ${s.type}; level: ${s.level}.` : `Statement basis: ${s.statementBasis}.`, p ? `Selected proof: ${p.name}.` : "No proof is authored for this theorem in this snapshot."].join("\n"),
    narration: say(`The theorem is ${s.name}. ${p ? `This deck follows the proof called ${p.name}.` : "No proof is written for it here, so this deck shows only its statement and evidence."}`),
  }];
  const conceptIds = p ? [...new Set([...s.hypotheses.flatMap((h) => (h.concept !== null ? [h.concept] : [])), ...p.steps.flatMap((st) => st.concepts)])].slice(0, 8) : [];
  assert(conceptIds.length <= 8, "at most eight concept reminders");
  assert(p !== null || conceptIds.length === 0, "concept reminders need a proof");
  for (const ci of conceptIds) setup.push(conceptFrame(data, s, ci));
  assert(setup[0]!.title.endsWith("the statement"), "the statement frame comes first");
  assert(setup.length === conceptIds.length + 1, "one frame per concept after the statement");
  return setup;
}

function hypothesesFrame(s: Surface, p: NonNullable<Proof>): Frame {
  assert(typeof p.name === "string", "a proof has a name");
  assert(Array.isArray(p.steps), "a proof lists its steps");
  assert(Array.isArray(p.roles), "the proof lists hypothesis roles");
  assert(s.hypotheses.length >= 0, "the surface lists hypotheses");
  const body = s.hypotheses.map((h, k) => {
    const r = p.roles.find((x) => x.h === h.id);
    return `- **H${k + 1}.** ${txt(h.seg)} ${r ? (r.unused ? "Not used in this proof." : `Role: ${txt(r.why)} Used at ${r.steps.map((x) => `step ${x + 1}`).join(", ")}.`) : ""}`;
  }).join("\n") || "The statement has no separate hypotheses.";
  assert(body.length > 0, "the hypotheses frame has a body");
  return {
    title: "Hypotheses and their roles",
    body,
    narration: say(`The theorem has ${s.hypotheses.length} hypotheses. Each one supplies something to particular steps of the proof.`),
  };
}

function stepFrame(s: Surface, st: NonNullable<Proof>["steps"][number]): Frame {
  assert(Array.isArray(st.hyps) && Array.isArray(st.lemmas), "a step lists hypotheses and lemmas");
  assert(Array.isArray(s.hypotheses), "the surface lists hypotheses");
  assert(typeof st.id === "string", "a step has an id");
  assert(st.number >= 1, "step numbers start at one");
  assert(Array.isArray(st.inputs) && Array.isArray(st.outputs), "a step lists its inputs and outputs");
  const inputs = [...st.hyps.map((id) => hypNameOf(s, id)), ...st.inputs.map((x) => `step ${x + 1}`)];
  const output = st.conclusion ? "the conclusion" : st.outputs.map((x) => `step ${x + 1}`).join(", ") || "nothing later";
  assert(output.length > 0, "a step names its output");
  return {
    title: `Step ${st.number}: ${line(Model.flat(st.slogan), 90)}`,
    body: [`**${txt(st.slogan)}**`, "", `- Inputs: ${inputs.join(", ") || "none"}`, `- Output: goes to ${output}`, st.lemmas.length ? `- Cites: ${st.lemmas.map((l) => l.name).join("; ")}` : null].filter((x) => x !== null).join("\n"),
    narration: say(Model.flat(st.slogan)),
    notes: line(Model.flat(st.detail), 900),
  };
}

function methodFrames(s: Surface): Frame[] {
  assert(typeof s.name === "string", "the theorem has a name");
  const p = s.proof;
  if (!p) return [];
  assert(p.steps.length > 0, "a proof has steps");
  const method: Frame[] = [hypothesesFrame(s, p)];
  for (const st of p.steps) method.push(stepFrame(s, st));
  assert(method.length === p.steps.length + 1, "one frame per step after the hypotheses");
  assert(method[0]!.title === "Hypotheses and their roles", "the hypotheses frame comes first");
  assert(p.conclusion >= 0 && p.conclusion < p.steps.length, "the conclusion is a step");
  return method;
}

function relatedFrame(s: Surface, p: NonNullable<Proof>): Frame {
  assert(typeof p.slug === "string", "a proof has a slug");
  assert(Array.isArray(p.mechanisms), "a proof lists its mechanisms");
  assert(Array.isArray(s.proofs), "the surface lists proofs");
  assert(Array.isArray(s.relations), "the surface lists relations");
  const alt = s.proofs.filter((q) => q.slug !== p.slug);
  assert(alt.length <= s.proofs.length, "alternatives are a subset of the proofs");
  return {
    title: "Alternative proofs and theory connections",
    body: [`- Other proofs: ${alt.length ? alt.map((q) => q.name).join("; ") : "none in this snapshot"}`,
      `- Proof moves: ${p.mechanisms.map((m) => `${m.name} (in ${m.others} other proofs)`).join("; ") || "none named"}`,
      s.relations.length ? `- Related theorems (not proofs): ${s.relations.slice(0, 6).map((r) => r.name).join("; ")}` : null,
      `- Lemmas cited: ${[...new Set(p.steps.flatMap((st) => st.lemmas.map((l) => l.name)))].join("; ") || "none"}`].filter(Boolean).join("\n"),
    narration: say(alt.length ? `The theorem has ${alt.length + 1} proofs here. The others are ${alt.map((q) => q.name).join(" and ")}.` : "This snapshot has one proof of the theorem."),
  };
}

function resultFrames(s: Surface): Frame[] {
  assert(typeof s.statement !== "undefined", "the theorem has a statement");
  const p = s.proof;
  assert(typeof s.name === "string", "the theorem has a name");
  const results: Frame[] = [{
    title: "Conclusion",
    body: s.conclusion ? txt(s.conclusion) : txt(s.statement),
    narration: say(p ? `Step ${p.conclusion + 1} gives the conclusion of the theorem.` : "The conclusion is the statement above."),
  }];
  if (p) results.push(relatedFrame(s, p));
  assert(results.length === (p ? 2 : 1), "results have a conclusion and, with a proof, connections");
  assert(results[0]!.title === "Conclusion", "the conclusion comes first");
  return results;
}

function evidenceFrame(s: Surface, p: Proof): Frame {
  assert(s.formal === null || typeof s.formal.decl === "string", "a formal link names its declaration");
  assert(p === null || typeof p.name === "string", "a proof has a name");
  const v = p ? p.verification : null;
  assert(v === null || typeof v.authoredExplanation.route === "string", "an authored explanation has a route");
  assert(p === null || p.source !== undefined, "a proof has a source");
  const body = [
    `- Formal declaration: ${s.formal ? `${s.formal.decl}${s.formal.evidence?.file ? ` (${s.formal.evidence.file}, lines ${s.formal.evidence.lines![0]}-${s.formal.evidence.lines![1]}, mathlib ${String(s.formal.evidence.revision).slice(0, 12)})` : ""}` : "none linked"}`,
    s.formal?.difference ? `- Difference from the statement: ${line(s.formal.difference, 300)}` : null,
    v ? `- Authored explanation: yes, ${v.authoredExplanation.route}` : "- Authored explanation: none",
    `- Checked correspondence: ${v?.checkedCorrespondence.present ? "yes" : "no"}`,
    `- Lean-checked proof: ${v?.leanCheckedProof.present ? "yes" : "no"}`,
    p && p.source.kind === "cited" ? `- Published proof: ${line(p.source.ref, 300)}` : null,
    p && p.source.kind === "web" ? `- Web source: ${p.source.url}` : null,
  ].filter(Boolean).join("\n");
  assert(body.includes("Formal declaration"), "the evidence frame names the formal declaration");
  assert(body.split("\n").length >= 4, "the evidence frame lists its four mandatory facts");
  return {
    title: "Evidence and verification status",
    body,
    narration: say(`The formal declaration is evidence about the theorem, not about this explanation. ${v ? "These steps are an authored explanation; no review has checked them against the formal proof, and Lean has not checked them." : ""}`),
  };
}

function takeawayFrame(data: Dataset, s: Surface, p: Proof): Frame {
  assert(typeof s.name === "string", "the theorem has a name");
  assert(p === null || p.steps.length > 0, "a proof has steps");
  const ix = Model.index(data);
  assert(ix.proofs.length >= 0, "the index lists proofs");
  assert(typeof data.schema === "string", "the dataset has a schema");
  return {
    title: "Takeaway",
    body: p ? p.steps.map((st) => `${st.number}. ${txt(st.slogan)}`).join("\n") : txt(s.statement),
    key: line(p ? `${s.name} by ${p.name}: ${Model.flat(p.slogan)}` : `${s.name}: ${Model.flat(s.statement)}`, 200),
    narration: say(p ? `To remember the proof, read the slogans in order. ${Model.flat(p.slogan)}` : `Remember the statement of ${s.name}.`),
    notes: `Snapshot ${data.snapshot.id}; schema ${data.schema}; ${ix.proofs.length} proofs in the snapshot.`,
  };
}

function report(_state: Model.AppState, d: ReturnType<typeof Model.derive>, data: Dataset) {
  assert(d !== null && typeof d === "object", "a derived state is given");
  assert(data !== null && typeof data === "object", "a dataset is given");
  const s = d.surface;
  const p = s.proof;
  assert(s !== null && typeof s === "object", "the derived state has a surface");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  const setup = setupFrames(data, s);
  const method = methodFrames(s);
  const results = resultFrames(s);
  const checks: Frame[] = [evidenceFrame(s, p), takeawayFrame(data, s, p)];
  assert(setup.length >= 1 && results.length >= 1, "setup and results are not empty");
  assert(checks.length === 2, "there are two closing frames");
  assert(checks[0]!.title === "Evidence and verification status", "evidence comes first in the checks");
  assert(checks[1]!.title === "Takeaway", "the takeaway closes the deck");
  assert(p !== null || method.length === 0, "a deck without a proof has no method frames");
  return {
    meta: { title: "Theorem Learner: proofs from concepts to results", subtitle: p ? `${s.name}: ${p.name}` : s.name, voice: "bf_emma" },
    narration: say(`This deck teaches ${s.name}${p ? ` through the proof called ${p.name}` : ""}.`),
    notes: `Generated from snapshot ${data.snapshot.id}. The page never refreshes its sources.`,
    setup, method, results, checks,
  };
}

export { report };
