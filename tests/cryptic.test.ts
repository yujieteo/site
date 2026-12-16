import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createInitialState, recordReview, selectNextClue, simulateCompression } from "../src/kit/cryptic/fire.ts";
import { SETTERS, SYLLABUS_NODES, type CorpusFile } from "../src/kit/cryptic/schema.ts";
import { WORKBENCH_CSS } from "../src/kit/cryptic/ui.ts";
import { verifyClue, verifyKnowledgeGraph } from "../src/kit/cryptic/verify.ts";
import { checkCss } from "./style.test.ts";

const CORPUS_PATH = join(import.meta.dir, "..", "static", "public", "minute-cryptic", "data", "clues.json");

test("minute-cryptic bundled Guardian corpus passes Ximenean AST & DAG verification", () => {
  const corpus = JSON.parse(readFileSync(CORPUS_PATH, "utf8")) as CorpusFile;
  expect(verifyKnowledgeGraph()).toEqual([]);
  expect(corpus.clues.flatMap(verifyClue)).toEqual([]);
  expect(corpus.clues.length).toBe(192);
  expect(new Set(corpus.clues.map((c) => c.node)).size).toBe(SYLLABUS_NODES.length);
  expect(new Set(corpus.clues.map((c) => c.setter)).size).toBe(SETTERS.length);

  const bench = simulateCompression(corpus.clues, 90);
  expect(bench.compressionRatio).toBeGreaterThan(1.2);

  const s0 = createInitialState();
  const picked = selectNextClue(s0, corpus.clues, Date.UTC(2026, 11, 16));
  const after = recordReview(s0, picked.clue, { passed: true, quality: 1 }, Date.UTC(2026, 11, 16));
  expect(after.nextState.cluesExplored).toBe(1);
});

test("minute-cryptic adopted CSS obeys Kowalski design-system invariants", () => {
  expect(checkCss("minute-cryptic", WORKBENCH_CSS)).toEqual([]);
});
