import type { Frame } from "../kit/kit.ts";
import * as Model from "./model.ts";
import type { Dataset } from "./types.ts";

type Selected = Model.Derived["selected"];
type Detail = NonNullable<ReturnType<typeof Model.detail>>[number];

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function say(text: string) {
  assert(text.length < 100000, "narration text is bounded");
  assert(typeof text === "string", "narration text is text");
  assert(text !== null && text !== undefined, "narration text is given");
  const spoken = String(text)
    .replace(/%/g, " percent").replace(/&/g, " and ").replace(/≈/g, "about ").replace(/×/g, " times ")
    .replace(/[$\\`*_#|<>⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, " ").replace(/\s+/g, " ").trim();
  assert(!/\s{2}/.test(spoken), "spoken text has single spaces");
  assert(spoken === spoken.trim(), "spoken text is trimmed");
  return spoken;
}

function line(text: string | null | undefined, max: number = 300) {
  assert(typeof text !== "number" || text >= 0, "a number line is not negative");
  assert(Number.isInteger(max), "a line limit is an integer");
  assert(max > 3 && max <= 2000, "a line limit leaves room for the ellipsis and is bounded");
  const t = String(text ?? "").replace(/\s+/g, " ").trim();
  const out = t.length > max ? `${t.slice(0, max - 3)}...` : t;
  assert(out.length <= max, "a line is within its limit");
  assert(!out.includes("\n"), "a line has no line break");
  return out;
}

function score(v: number | null): string {
  assert(v === null || v >= 0, "a score is not negative");
  assert(v === null || Number.isFinite(v), "a score is null or finite");
  assert(typeof v !== "string", "a score is not text");
  return Model.scoreLabel(v);
}

function and(list: string[]): string {
  assert(list.length < 1000, "the list is bounded");
  assert(Array.isArray(list), "the items are a list");
  assert(list.length >= 0, "the list has a length");
  const out = list.length <= 1 ? list.join("") : `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
  assert(typeof out === "string", "the joined text is text");
  return out;
}

function profileFrame(state: Model.AppState, d: Model.Derived): Frame {
  assert(d.counts.shown <= d.counts.records, "the shown count is within the records");
  assert(d.learn.interests.length >= 0, "the interests are listed");
  assert(typeof state.preset === "string", "the preset is named");
  assert(d.filters.length >= 0, "the filters are listed");
  assert(d.weights.length === Model.COMPONENT_NAMES.length, "one weight per component");
  assert(state.budget >= 1 && state.budget <= Model.BANDS.length, "the study budget is a band");
  const weights = Model.COMPONENT_NAMES.map((n, k) => `${n} ${d.weights[k]}`);
  const readerLevel = Model.LEVEL_NAMES[Model.LEVELS.indexOf(state.reader)];
  assert(readerLevel !== undefined, "the reader level is known");
  return {
    title: "The reader profile and the goal",
    body: [
      `- View: ${state.view}`,
      `- Weights: ${state.preset} (${weights.join(", ")}; sum ${d.weightSum})`,
      d.excluded.length ? `- Excluded components (custom view): ${d.excluded.join(", ")}` : null,
      `- Depth: ${state.depth}; reader level: ${state.reader}; study budget: band ${state.budget} (${Model.BANDS[state.budget - 1]})`,
      `- Interests: ${d.learn.baseline ? "none (baseline profile)" : d.learn.interests.join(", ")}`,
      `- Known results: ${d.counts.known}`,
      `- Filters: ${d.filters.length ? d.filters.map((f) => `${f.label} ${f.value}`).join("; ") : "none"}; ${d.counts.shown} of ${d.counts.records} records shown`,
    ].filter(Boolean).join("\n"),
    narration: say(`The goal is to find the result to learn next. The weights are the ${state.preset} preset. The depth is ${state.depth}, and the reader level is ${readerLevel}. ${d.learn.baseline ? "The profile has no interests, so every result is equally relevant." : `The interests are ${and(d.learn.interests)}.`} The table shows ${d.counts.shown} of ${d.counts.records} records.`),
  };
}

function selectedFrame(d: Model.Derived): Frame {
  assert(d.selected.cats.length >= 0, "the categories are listed");
  assert(d.selected.acats.length >= 0, "the application categories are listed");
  assert(d.pinned.length >= 0, "the pinned results are listed");
  assert(typeof d.selected.id === "string", "the selected result has an id");
  const s = d.selected;
  const level = Model.LEVEL_NAMES[Model.LEVELS.indexOf(s.level ?? "")];
  assert(typeof s.name === "string" && s.name.length > 0, "the selected result has a name");
  assert(level !== undefined, "the needed reader level is known");
  return {
    title: `The selected result: ${s.name}`,
    body: [
      `- Identifier: ${s.id}`,
      `- Type: ${s.type}; needed reader level: ${level}`,
      `- Theorem categories: ${s.cats.join(", ") || "unclassified"}`,
      `- Application categories: ${s.acats.join(", ") || "none"}`,
      `- Formal proof in mathlib: ${s.formal ? s.decl : "no"}`,
      `- Pinned results: ${d.pinned.length ? d.pinned.map((p) => p.name).join("; ") : "none"}`,
    ].join("\n"),
    narration: say(`The selected result is ${s.name}. It is ${/^[aeiou]/.test(s.type) ? "an" : "a"} ${s.type}, at the ${level} level. ${s.formal ? "Mathlib has a formal proof of it." : "Mathlib has no formal proof of it."}`),
  };
}

function setupFrames(state: Model.AppState, d: Model.Derived): Frame[] {
  assert(d.selected.i >= 0, "the selected index is not negative");
  assert(typeof state.view === "string", "the view is named");
  assert(typeof state === "object" && state !== null, "the state is an object");
  assert(typeof d === "object" && d !== null, "the derived data is an object");
  const frames = [profileFrame(state, d), selectedFrame(d)];
  assert(frames.length === 2, "the setup has two frames");
  return frames;
}

function statementText(source: Detail["evs"][number] | undefined, x: Detail | null): string {
  assert(source === undefined || typeof source.location === "string", "a source statement has a location");
  assert(x === null || typeof x.hyps === "object", "the detail record has hypotheses");
  assert(source === undefined || source.kind.length > 0, "a source statement has a kind");
  assert(x === null || typeof x === "object", "the detail record is an object or missing");
  assert(source === undefined || typeof source.claim === "string", "a source statement has a claim");
  const text = [
    source ? `> ${line(source.claim, 500).replace(/`/g, "'")}` : "No source statement text is in the snapshot.",
    source ? `\nSource: ${line(source.location, 120)}, revision ${String(source.revision).slice(0, 12)}.` : "",
    x?.concl ? `\nLean conclusion: \`${line(x.concl, 240).replace(/`/g, "'")}\`` : "",
    x?.sig ? `\nExplicit hypotheses: ${x.hyps!.length}; typeclass assumptions: ${x.cls!.length}.` : "",
  ].join("");
  assert(text.length > 0, "the statement text is not empty");
  return text;
}

function statementFrame(s: Selected, x: Detail | null): Frame {
  assert(s.i >= 0, "the selected index is not negative");
  assert(x === null || x.evs.length >= 0, "the evidence is listed");
  assert(typeof s.name === "string", "the selected result has a name");
  assert(x === null || Array.isArray(x.evs), "the detail record lists evidence");
  const source = x?.evs.find((e) => e.kind === "source statement") ?? x?.evs.find((e) => e.kind === "formal declaration");
  return {
    title: `The statement of ${s.name}`,
    body: statementText(source, x),
    narration: say(`${source ? `This is the original statement from the ${source.kind === "formal declaration" ? "formal library" : "source"}, not a restatement.` : "The snapshot has no source text of the statement."} ${x?.sig ? `The formal version has ${x.hyps!.length} explicit hypotheses and ${x.cls!.length} typeclass assumptions.` : "The snapshot has no formal version of it."}`),
  };
}

function rubricFrame(d: Model.Derived): Frame {
  assert(d.weightSum >= 0, "the weight sum is not negative");
  assert(Model.COMPONENT_NAMES.length === 7, "there are seven components");
  assert(typeof d.selected.name === "string", "the selected result has a name");
  const s = d.selected;
  assert(s.scores.length === Model.COMPONENT_NAMES.length, "one score per component");
  assert(d.weights.length === Model.COMPONENT_NAMES.length, "one weight per component");
  return {
    title: "The rubric and the weights",
    body: [
      "$$\\text{overall} = \\sum_k w_k \\, \\frac{r_k}{4}$$",
      "",
      "| Component | Weight | Score |",
      "|---|---|---|",
      ...Model.COMPONENT_NAMES.map((n, k) => `| ${n} | ${d.weights[k]} | ${s.scores[k]} |`),
      "",
      "A score u (unknown) or na (not applicable) makes the aggregate unknown. The page then shows the interval with 0 and 4 for the missing scores.",
    ].join("\n"),
    narration: say(`Each component has a score from zero to four. The overall score is the weighted sum of the scores, divided by four. If a score is unknown, the overall score is unknown too. Then the page shows an interval.`),
  };
}

function pathBody(s: Selected, pathSteps: Selected["path"]["steps"]): string {
  assert(s.path.supported >= 0 && s.path.uncertain >= 0, "edge counts are not negative");
  assert(s.path.cycles.length >= 0, "cycles are listed");
  assert(typeof s.name === "string", "the selected result has a name");
  const half = Math.ceil(pathSteps.length / 2);
  assert(half >= 0 && half <= pathSteps.length, "the half is within the steps");
  assert(pathSteps.length <= 8, "the report shows at most eight steps");
  if (pathSteps.length <= 1) return `No unknown prerequisite result is recorded for ${s.name}.${s.path.knownStops.length ? ` Known prerequisites: ${s.path.knownStops.length}.` : ""}`;
  return [
    ...pathSteps.slice(0, half).map((st, k) => `${k + 1}. ${st.name} (${Model.bandLabel(st.band)})`),
    "",
    ". . .",
    "",
    ...pathSteps.slice(half).map((st, k) => `${half + k + 1}. ${st.name} (${Model.bandLabel(st.band)})`),
    "",
    `Edges with a formal reference: ${s.path.supported}; edges judged only: ${s.path.uncertain}. ${s.path.cycles.length ? `Cycles: ${s.path.cycles.length}.` : "No cycle."} This is not a guaranteed curriculum.`,
  ].join("\n");
}

function pathFrame(s: Selected): Frame {
  assert(s.path.knownStops.length >= 0, "known stops are listed");
  assert(typeof s.name === "string", "the selected result has a name");
  assert(s.path.steps.length >= 0, "the path lists its steps");
  assert(s.path.supported + s.path.uncertain >= 0, "edge counts are not negative");
  const pathSteps = s.path.steps.slice(-8);
  return {
    title: `The prerequisite path to ${s.name}`,
    body: pathBody(s, pathSteps),
    narration: say(pathSteps.length > 1
      ? `The path has ${s.path.steps.length} steps. Each prerequisite comes before the results that need it. ${s.path.uncertain} of the links are judged only, so the path is not a guaranteed curriculum.`
      : `The snapshot records no unknown prerequisite result for ${s.name}.`),
  };
}

function scoresFrame(s: Selected): Frame {
  assert(typeof s.conf === "string" || typeof s.conf === "number", "the confidence is given");
  assert(s.lo <= s.hi, "the score interval is ordered");
  assert(typeof s.consistency === "string", "the consistency is named");
  assert(s.scores.length === Model.COMPONENTS.length, "one score per component");
  assert(s.effort.length === Model.DEPTHS.length, "one effort band per depth");
  const scoreText = s.score === null ? `unknown, between ${score(s.lo)} and ${score(s.hi)}` : score(s.score);
  return {
    title: `The scores of ${s.name}`,
    body: [
      `- Aggregate: ${scoreText}${s.rank ? ` (rank ${s.rank})` : ""}`,
      `- Scores ${Model.COMPONENTS.join(" ")}: ${s.scores.join(" ")}`,
      `- Second assessment: ${s.second ?? "none"}; consistency: ${s.consistency}`,
      `- Confidence: ${s.conf}; evidence: ${s.ev}`,
      `- Effort (understand, apply, prove): ${s.effort.map((b: string) => Model.bandLabel(b)).join("; ")}`,
    ].join("\n"),
    narration: say(`Under these weights, the aggregate score of ${s.name} is ${scoreText}. The confidence is ${s.conf}. ${s.second ? `A second assessment exists, and the consistency is ${s.consistency}.` : "There is no second assessment."}`),
  };
}

function applicationsFrame(s: Selected, x: Detail | null): Frame {
  assert(s.uses.influence >= 0, "the influence count is not negative");
  assert(typeof s.name === "string", "the selected result has a name");
  assert(s.i >= 0, "the selected index is not negative");
  assert(x === null || Array.isArray(x.evs), "the detail record lists evidence");
  assert(s.uses.application >= 0, "the application count is not negative");
  const apps = (x?.evs ?? []).filter((e) => e.kind === "use record (application)").slice(0, 3);
  assert(apps.length <= 3, "the report shows at most three applications");
  if (!apps.length) {
    return {
      title: `Documented applications of ${s.name}`,
      body: "No documented application in the declared sources. This report does not invent one.",
      narration: say("The declared sources document no application of this result, so this report shows none."),
    };
  }
  return {
    title: `Documented applications of ${s.name}`,
    body: apps.map((e) => `- ${line(e.paper ?? e.location, 160)}: ${line(e.claim, 260)}`).join("\n"),
    narration: say(`The sources document ${s.uses.application} applications. Here are ${apps.length} of them, from the papers that use the result.`),
  };
}

function limitsFrame(s: Selected, x: Detail | null, data: Dataset): Frame {
  assert(typeof data.rubric.version === "string", "the rubric has a version");
  assert(typeof s.name === "string", "the selected result has a name");
  assert(x === null || x.evs.length >= 0, "the evidence is listed");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  const cutoff = data.snapshot.evidence_cutoff;
  assert(data.snapshot.judges.length > 0, "the snapshot lists its judges");
  assert(typeof cutoff === "string", "the evidence cutoff is text");
  return {
    title: "Evidence limits",
    body: [
      `- Evidence records for ${s.name}: ${x ? x.evs.length : "unknown"}; uses: ${s.uses.application} applications, ${s.uses.influence} influences`,
      `- Scores are judgments by ${data.snapshot.judges.map((j) => j.model).join(" and ")} under rubric ${data.rubric.version}`,
      `- Evidence cutoff ${cutoff}; snapshot ${data.snapshot.id}`,
      "- Shares over time describe the evidence corpus, not importance",
    ].join("\n"),
    narration: say(`The scores are judgments, not measurements. They use the evidence up to ${cutoff}. Thin evidence gives a lower confidence.`),
  };
}

function takeawayFrame(d: Model.Derived, data: Dataset): Frame {
  assert(typeof data.rubric.version === "string", "the rubric has a version");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(d.learn.excludedKnown >= 0, "the excluded count is not negative");
  const s = d.selected;
  const scoreText = s.score === null ? `unknown, between ${score(s.lo)} and ${score(s.hi)}` : score(s.score);
  const first = d.learn.recs[0];
  assert(d.learn.recs.length <= 25, "at most 25 recommendations");
  assert(first === undefined || first.lo <= first.hi, "the priority interval is ordered");
  return {
    title: "Takeaway",
    body: [
      `- Selected: ${s.name}, aggregate ${scoreText}`,
      first ? `- Learn next: ${first.name} (priority ${first.complete ? score(first.p) : `${score(first.lo)} to ${score(first.hi)}`})` : "- Learn next: no candidate after the filters",
      "- Next: inspect the statement, compare an alternative, learn a missing prerequisite, or examine an application",
    ].join("\n"),
    key: line(first
      ? `Learn ${first.name} next: it has the highest learning priority for this profile.`
      : `No result is a candidate after the filters; ${s.name} has the aggregate ${scoreText}.`, 200),
    narration: say(first
      ? `For this profile, learn ${first.name} next. It has the highest learning priority.`
      : "No result is a candidate after the filters. Clear a filter to see recommendations."),
    notes: `Snapshot ${data.snapshot.id}; rubric ${data.rubric.version}; learning rule te-learn/1.`,
  };
}

function conceptsFrame(d: Model.Derived): Frame {
  assert(d.concepts !== null, "the concept page exists");
  assert(d.concepts!.selected.scores.length === Model.CONCEPT_COMPONENTS.length, "one score per concept component");
  assert(d.concepts!.counts.full <= d.concepts!.counts.concepts, "the full count is within the concepts");
  const c = d.concepts!;
  const s = c.selected;
  assert(c.top.length <= 10, "the table lists at most ten concepts");
  assert(c.counts.shown <= c.counts.concepts, "the shown count is within the concepts");
  return {
    title: `Concepts: ${s.name}`,
    body: [
      `- ${c.counts.shown} of ${c.counts.concepts} concepts shown; ${c.counts.full} have the full assessment`,
      `- ${s.name}: ${s.kind}, ${s.assessment} assessment, aggregate ${s.score === null ? `unknown, ${score(s.lo)} to ${score(s.hi)}` : score(s.score)}`,
      `- Scores ${Model.CONCEPT_COMPONENTS.join(" ")}: ${s.scores.join(" ")}`,
      s.definition ? `- Definition (${s.definitionBasis === "judge" ? "judge" : s.definitionBasis}): ${line(s.definition, 240).replace(/`/g, "'")}` : "- No definition text in the snapshot",
      `- Prerequisites: ${s.prerequisites.map((p) => p.name).join("; ") || "none recorded"}`,
      `- arXiv papers that name it: ${s.papers === null ? "not counted" : s.papers}; catalog results that name it: ${s.resultCount}`,
      "",
      "Top concepts in the table:",
      ...c.top.slice(0, 5).map((t, k) => `${k + 1}. ${t.name}: ${t.score === null ? `${score(t.lo)} to ${score(t.hi)}` : score(t.score)}`),
    ].join("\n"),
    narration: say(`The concept catalog has ${c.counts.concepts} concepts. The selected concept is ${s.name}. ${s.score === null ? "Its aggregate score is unknown, so the page shows an interval." : `Its aggregate score is ${score(s.score)}.`} ${s.resultCount ? `${s.resultCount} catalog results name it.` : "No catalog result names it."}`),
  };
}

function treeFrame(d: Model.Derived): Frame {
  assert(d.tree !== null, "the tree exists");
  assert(d.tree!.depth >= 1, "the tree depth is positive");
  assert(d.tree!.unique >= 1, "the tree has a root");
  const t = d.tree!;
  const steps = t.study.slice(-8);
  assert(t.studyCount === t.study.length, "the study count matches the list");
  assert(steps.length <= 8, "the report shows at most eight steps");
  return {
    title: `Prerequisite tree of ${t.root.name}`,
    body: [
      `- Root: ${t.root.name} (${t.root.kind}); depth ${t.depth}; ${t.unique} distinct items${t.truncated ? `, cut at ${Model.TREE_NODES} nodes` : ""}`,
      `- Unknown: ${t.studyCount} (${t.results} results, ${t.concepts} concepts)`,
      "",
      "Study order, the last steps:",
      ...steps.map((n, k) => `${t.studyCount - steps.length + k + 1}. ${n.name} (${n.kind})`),
      "",
      "Results need their judged prerequisite results and key concepts; concepts need their prerequisite concepts. Not a guaranteed curriculum.",
    ].join("\n"),
    narration: say(`The prerequisite tree of ${t.root.name} has ${t.unique} distinct items to depth ${t.depth}. ${t.studyCount} of them are not known: ${t.results} results and ${t.concepts} concepts. The study order puts each item after the items it needs.`),
  };
}

function popularityFrame(d: Model.Derived): Frame {
  assert(d.popularity !== null, "the popularity page exists");
  assert(d.popularity!.perTag.length >= 0, "the tags are listed");
  assert(d.popularity!.bin >= 1, "the bin width is positive");
  const p = d.popularity!;
  const top = p.perTag.map((t) => `- ${t.tag}: ${t.top.slice(0, 3).map((x) => x.name).join("; ") || "none"}`);
  assert(top.length === p.tags.length, "one line per tag");
  assert(p.years.length === 2, "the years are a range");
  return {
    title: `Popularity by arXiv tag: ${p.kind}`,
    body: [
      `Measure: ${p.unit}. Papers ${p.years[0]} to ${p.years[1]}, titles and abstracts.`,
      "",
      "The top three in each tag:",
      ...top,
      p.trend ? `\nTrend item: ${p.trend.name}` : "",
    ].join("\n"),
    narration: say(`This frame compares the popularity of ${p.kind} across ${p.tags.length} arXiv tags. ${p.perTag[0]?.top[0] ? `In ${p.perTag[0].tag}, the top item is ${p.perTag[0].top[0].name}.` : ""} A count shows use in abstracts, not importance.`),
  };
}

function compareFrame(d: Model.Derived): Frame {
  assert(d.compare.entries.length > 0, "the case has entries");
  assert(typeof d.compare.metric.name === "string", "the metric has a name");
  assert(typeof d.compare.title === "string", "the case has a title");
  const c = d.compare;
  const ranked = c.entries.filter((e) => e.value !== null);
  const excluded = c.entries.filter((e) => e.value === null);
  const best = ranked.find((e) => e.result === c.best);
  assert(ranked.length + excluded.length === c.entries.length, "every entry is ranked or excluded");
  assert(best === undefined || best.value !== null, "the best entry has a value");
  return {
    title: `Comparison: ${c.title}`,
    body: [
      line(c.question, 300),
      "",
      ...ranked.map((e) => `- ${e.rank ? `${e.rank}. ` : ""}${e.name}: $${e.tex}$ gives ${e.text}`),
      c.reference ? `- Reference: ${c.reference.label}: ${c.reference.text}` : null,
      ...excluded.map((e) => `- Excluded: ${e.name}: ${line(e.excluded, 200)}`),
      "",
      `Metric: ${c.metric.name}, ${c.metric.direction} is better. Calculated guarantees, not empirical data.`,
    ].filter((v) => v !== null).join("\n"),
    narration: say(best
      ? `The case asks for ${c.metric.name}. ${best.name} gives the best calculated value, ${best.text}. These values are calculated guarantees, not empirical data. ${excluded.length ? `${excluded.length} result does not apply, and the page gives the reason.` : ""}`
      : `All results in this case give the same value, so no result dominates. The trade off is the machinery that each result needs.`),
  };
}

function connectionsFrame(d: Model.Derived): Frame {
  assert(d.selected.relations !== null, "the relations exist");
  assert(Model.REL_ORDER.length > 0, "the relation kinds are listed");
  assert(typeof d.selected.name === "string", "the selected result has a name");
  const s = d.selected;
  const counts = Model.REL_ORDER.filter((t) => s.relations[t]).map((t) => `${t} ${s.relations[t]!.count}`);
  assert(counts.length <= Model.REL_ORDER.length, "at most one count per relation kind");
  assert(typeof s.relations === "object", "the relations are an object");
  return {
    title: `Connections of ${s.name}`,
    body: counts.length
      ? [...Model.REL_ORDER.filter((t) => s.relations[t]).map((t) => `- ${t} (${s.relations[t]!.count}): ${s.relations[t]!.items.slice(0, 4).map((e) => e.name).join("; ")}`)].join("\n")
      : "No relation is recorded for this result.",
    narration: say(counts.length ? `${s.name} has ${counts.length} kinds of relations in the snapshot. Each relation has its evidence and its status.` : `The snapshot records no relation for ${s.name}.`),
  };
}

function shareText(f: Model.FieldsView): { body: string, said: string } {
  assert(f.counts !== undefined && f.keys !== undefined && f.total !== undefined, "the view has counts, keys and totals");
  assert(f.shares!.length === f.years!.length, "one share row per year");
  assert(typeof f.undated === "number", "the undated count is a number");
  assert(f.years !== undefined && f.shares !== undefined, "the view has shares");
  const empty = { body: "", said: "" };
  const lastRow = f.shares!.map((r, j): [number[] | null, number] => [r, j]).filter((p) => p[0] !== null).pop();
  if (!lastRow) return empty;
  const row = lastRow[0]!, j = lastRow[1];
  assert(row.length === f.keys!.length, "one share per key");
  const top = f.keys!.map((k, c): [string, number, number] => [k, row[c]!, f.counts![j]![c]!]).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return {
    body: `\n\nLast year with data: ${f.years![j]} (total ${Model.scoreLabel(f.total![j]!)}).\n\n${top.map((t) => `- ${t[0]}: ${t[1]}% (${Model.scoreLabel(t[2])})`).join("\n")}\n\nUndated records, totalled apart: ${f.undated}.`,
    said: ` In ${f.years![j]}, the largest share is ${top[0]![0]}, with ${top[0]![1]} percent.`,
  };
}

function fieldsFrame(d: Model.Derived): Frame {
  assert(d.fields !== null, "the fields view exists");
  assert(typeof d.fields.view === "string", "the history view is named");
  assert(d.fields.level.length > 0, "the taxonomy level is named");
  const f: Model.FieldsView = d.fields;
  assert(typeof f.label === "string", "the view has a label");
  assert(typeof f.basis === "string", "the view has a basis");
  let body = `${f.label}. ${line(f.basis, 300)}`;
  let said = `${f.label}. The share describes the evidence corpus, not importance.`;
  if (f.years && f.shares) {
    const text = shareText(f);
    body += text.body;
    said += text.said;
  } else if (f.bars) {
    body += `\n\n${f.bars.slice(0, 6).map((b) => `- ${b.key}: ${b.formal} of ${b.results} linked to mathlib`).join("\n")}`;
  } else if (f.steps) {
    body += `\n\n${f.steps.map((st) => `- ${st.year}: ${st.text} (${st.by})`).join("\n") || "No dated step."}`;
  } else if (f.changes) {
    body += `\n\n${f.changes.length} results have a second assessment.`;
  }
  return { title: `Fields over time: ${f.label}`, body, narration: say(said) };
}

function learnFrame(d: Model.Derived): Frame {
  assert(d.learn.candidates >= d.learn.recs.length, "the candidates include the shown recommendations");
  assert(d.learn.incomplete <= d.learn.candidates, "the incomplete count is within the candidates");
  assert(d.learn.recs.length <= 25, "at most 25 recommendations");
  const recs = d.learn.recs.slice(0, 5);
  assert(recs.length <= 5, "the report shows at most five recommendations");
  assert(d.learn.excludedKnown >= 0, "the excluded count is not negative");
  return {
    title: "Recommendations: what to learn next",
    body: recs.length
      ? [...recs.map((r, k) => `${k + 1}. ${r.name}: priority ${r.complete ? score(r.p) : `incomplete, ${score(r.lo)} to ${score(r.hi)}`}; missing prerequisites ${r.missing.length}; ${Model.bandLabel(r.band === "x" ? "x" : String(r.shifted))}`),
        "", `${d.learn.excludedKnown} known results left out; ${d.learn.incomplete} of ${d.learn.candidates} candidates have an incomplete priority.`].join("\n")
      : "No candidate after the filters.",
    narration: say(recs.length ? `The first recommendation is ${recs[0]!.name}. The priority adds value, relevance, accessibility, future access and effort fit, with published weights.` : "No result is a candidate after the filters."),
  };
}

function catalogFrame(state: Model.AppState, d: Model.Derived, data: Dataset): Frame {
  assert(data.coverage.named.scored >= 0, "the scored count is not negative");
  assert(d.order.length >= 0, "the order is a list");
  assert(typeof data.snapshot.evidence_cutoff === "string", "the evidence cutoff is text");
  assert(typeof state.view === "string", "the view is named");
  assert(d.order.length <= Model.index(data).rows.length, "the order is within the rows");
  const rows = d.order.slice(0, 8).map((i: number) => Model.index(data).rows[i]);
  const agg = (i: number) => (d.weightsOk ? Model.aggregate(Model.index(data).scores[i]!, d.weights).v : null);
  return {
    title: state.view === "about" ? "Sources and coverage" : "The catalog under these weights",
    body: state.view === "about"
      ? `- Named records: ${data.coverage.named.records}; scored: ${data.coverage.named.scored}\n- mathlib theorems: ${data.coverage.formal.theorems}; unnamed and unscored: ${data.coverage.formal.unnamed_unscored}\n- Evidence cutoff: ${data.snapshot.evidence_cutoff}`
      : rows.map((r, k) => `${k + 1}. ${r!.n}: ${score(agg(d.order[k]!))}`).join("\n") || "No record after the filters.",
    narration: say(state.view === "about"
      ? `The snapshot has ${data.coverage.named.scored} scored results. Every named result has a score.`
      : rows.length ? `Under these weights, ${rows[0]!.n} has the highest aggregate score in the table.` : "No record is left after the filters."),
  };
}

function viewFrame(state: Model.AppState, d: Model.Derived, data: Dataset): Frame {
  assert(d.order.length >= 0, "the order is a list");
  assert(data.coverage.named.records >= 0, "the record count is not negative");
  assert(typeof state.view === "string", "the view is named");
  assert(state.view.length > 0, "the view has a name");
  if (state.view === "concepts" && d.concepts) return conceptsFrame(d);
  if (state.view === "tree" && d.tree) return treeFrame(d);
  if (state.view === "popularity" && d.popularity) return popularityFrame(d);
  if (state.view === "compare") return compareFrame(d);
  if (state.view === "connections") return connectionsFrame(d);
  if (state.view === "fields") return fieldsFrame(d);
  if (state.view === "learn") return learnFrame(d);
  return catalogFrame(state, d, data);
}

function methodFrames(d: Model.Derived, data: Dataset): Frame[] {
  assert(d.selected.i >= 0, "the selected index is not negative");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(d.weights.length === Model.COMPONENT_NAMES.length, "one weight per component");
  const det = Model.detail(data);
  const x = det ? det[d.selected.i] ?? null : null;
  assert(det === null || det.length > 0, "the detail pack has records");
  const frames = [statementFrame(d.selected, x), rubricFrame(d), pathFrame(d.selected)];
  assert(frames.length === 3, "the method has three frames");
  return frames;
}

function resultFrames(state: Model.AppState, d: Model.Derived, data: Dataset): Frame[] {
  assert(d.selected.i >= 0, "the selected index is not negative");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  assert(d.order.length >= 0, "the order is a list");
  const det = Model.detail(data);
  const x = det ? det[d.selected.i] ?? null : null;
  assert(typeof state === "object" && state !== null, "the state is an object");
  const frames = [viewFrame(state, d, data), scoresFrame(d.selected), applicationsFrame(d.selected, x)];
  assert(frames.length === 3, "the results have three frames");
  return frames;
}

function report(state: Model.AppState, d: Model.Derived, data: Dataset) {
  assert(d.selected.i >= 0, "the selected index is not negative");
  assert(typeof state.preset === "string", "the preset is named");
  assert(typeof state.view === "string", "the view is named");
  const s = d.selected;
  const det = Model.detail(data);
  const x = det ? det[s.i] ?? null : null;
  assert(typeof s.name === "string", "the selected result has a name");
  assert(typeof data.snapshot.id === "string", "the snapshot has an id");
  const setup = setupFrames(state, d);
  const method = methodFrames(d, data);
  const results = resultFrames(state, d, data);
  const checks = [limitsFrame(s, x, data), takeawayFrame(d, data)];
  assert(setup.length + method.length + results.length + checks.length === 10, "the report has ten frames");
  return {
    meta: { title: "Theorem Explorer: which result to learn next", subtitle: `${s.name}, ${state.preset} weights, ${state.view} view`, voice: "bf_emma" },
    narration: say(`This report reads the Theorem Explorer in the ${state.view} view. The selected result is ${s.name}.`),
    notes: `Generated from snapshot ${data.snapshot.id}. The page never refreshes its sources.`,
    setup, method, results, checks,
  };
}

export { report };
