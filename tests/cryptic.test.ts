import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { createInitialState, recordReview, selectNextClue, simulateCompression } from "../src/kit/cryptic/fire.ts";
import { SYLLABUS_NODES, decodeCompactCorpus, type CompactCorpusFile } from "../src/kit/cryptic/schema.ts";
import { WORKBENCH_CSS } from "../src/kit/cryptic/ui.ts";
import { verifyKnowledgeGraph } from "../src/kit/cryptic/verify.ts";
import { checkCss } from "./style.test.ts";

const DATA_DIR = join(import.meta.dir, "..", "static", "public", "minute-cryptic", "data");

test("minute-cryptic bundled 10,000-clue Guardian corpus validates with full syllabus coverage", () => {
  expect(verifyKnowledgeGraph()).toEqual([]);
  const gz = readFileSync(join(DATA_DIR, "clues.json.gz"));
  const compact = JSON.parse(gunzipSync(gz).toString("utf8")) as CompactCorpusFile;
  const clues = decodeCompactCorpus(compact);

  expect(clues.length).toBe(10_000);
  expect(new Set(clues.map((c) => c.node)).size).toBe(SYLLABUS_NODES.length);
  expect(clues.filter((c) => c.proven).length).toBeGreaterThan(4000);

  const bench = simulateCompression(clues.slice(0, 400), 90);
  expect(bench.compressionRatio).toBeGreaterThan(1.2);

  const s0 = createInitialState();
  const picked = selectNextClue(s0, clues, Date.UTC(2026, 11, 16));
  const after = recordReview(s0, picked.clue, { passed: true, quality: 1 }, Date.UTC(2026, 11, 16));
  expect(after.nextState.cluesExplored).toBe(1);
});

test("minute-cryptic adopted CSS obeys Kowalski design-system invariants", () => {
  expect(checkCss("minute-cryptic", WORKBENCH_CSS)).toEqual([]);
});
