import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  ALL_GREEN,
  bayesPosterior,
  computeScore,
  computeSubtreeStats,
  createBayesBelief,
  filterCandidates,
  hardCompatible,
  rankLiveGuesses,
  updateBayesBelief,
  type CompactTree,
  type LiveStrategy,
  type Manifest,
  type TreeFile,
} from "../src/kit/wordle/engine.ts";

const DATA_DIR = join(import.meta.dir, "..", "static", "public", "wordle-solver", "data");

test("Wordle scoring handles duplicate letters and hard-mode rules", () => {
  expect(computeScore("crane", "crane")).toBe(ALL_GREEN);
  expect(computeScore("abide", "speed")).toBe("00101");
  expect(computeScore("abide", "eerie")).toBe("00012");
  expect(computeScore("abbey", "babes")).toBe("11220");
  expect(hardCompatible("carom", "tarse", "02100")).toBe(true);
  expect(hardCompatible("camel", "tarse", "02100")).toBe(false);
  expect(hardCompatible("geese", "eerie", "11000")).toBe(true);
  expect(hardCompatible("crane", "eerie", "11000")).toBe(false);
});

test("live solver splits trap families across all six strategies", () => {
  const candidates = ["batch", "catch", "hatch", "match", "patch", "watch"];
  const allowed = [...candidates, "chomp", "plumb", "chump"];
  const avgRanked = rankLiveGuesses(candidates, allowed, 3, "avg");
  expect(avgRanked.length).toBeGreaterThan(0);
  expect(["chomp", "chump"]).toContain(avgRanked[0]!.guess);
  expect(avgRanked[0]!.expectedRemaining).toBeLessThan(2.5);

  const advCands = ["batch", "hatch", "match", "patch", "watch"];
  const advPool = [...advCands, "wombs"];
  for (const strat of ["bayes", "minimax", "greedy", "weighted", "top3", "uniform", "p3"] as LiveStrategy[]) {
    const res = rankLiveGuesses(advCands, advPool, 3, strat);
    expect(res.length, strat).toBeGreaterThan(0);
    expect(res[0]!.guess, strat).toBe("wombs");
    expect(res[0]!.maxBucket, strat).toBe(2);
  }

  expect(rankLiveGuesses([], advPool)).toEqual([]);
  expect(rankLiveGuesses(["crane"], advPool)).toEqual([
    { guess: "crane", entropy: 0, expectedRemaining: 1, buckets: 1, maxBucket: 1, inCandidates: true },
  ]);
  expect(rankLiveGuesses(["crane", "slate"], advPool, 1)).toEqual([
    { guess: "crane", entropy: 1, expectedRemaining: 1.5, buckets: 2, maxBucket: 1, inCandidates: true },
  ]);
});

test("live solver pre-scoring pool runs deterministically on large candidate sets", () => {
  const nyt3209 = readFileSync(join(DATA_DIR, "words-nyt-3209.txt"), "utf8").trim().split(/\r?\n/);
  const subset = nyt3209.slice(0, 900);
  for (const strat of ["avg", "uniform", "bayes"] as LiveStrategy[]) {
    const first = rankLiveGuesses(subset, subset, 3, strat);
    const second = rankLiveGuesses(subset, subset, 3, strat);
    expect(first.length, strat).toBe(3);
    expect(first, strat).toEqual(second);
  }
});

test("Bayesian opponent belief separates uniform-pattern from greedy adversaries", () => {
  const nyt3209 = readFileSync(join(DATA_DIR, "words-nyt-3209.txt"), "utf8").trim().split(/\r?\n/);
  // Observing 3 repeated 00000 responses on SHUNT strongly favours Greedy / |B|^2 over Uniform (alpha=0)
  let bGreedy = createBayesBelief();
  for (let i = 0; i < 3; i++) bGreedy = updateBayesBelief(bGreedy, nyt3209, "shunt", "00000");
  const pGreedy = bayesPosterior(bGreedy);
  expect(pGreedy.greedy + pGreedy.weighted).toBeGreaterThan(0.95);
  expect(pGreedy.uniform).toBeLessThan(0.01);

  // Observing a singleton pattern on JAMBU strongly favours Uniform pattern (alpha=0)
  let bUnif = createBayesBelief();
  bUnif = updateBayesBelief(bUnif, nyt3209, "jambu", computeScore("jumbo", "jambu"));
  const pUnif = bayesPosterior(bUnif);
  expect(pUnif.uniform).toBeGreaterThan(0.95);
});

test("bundled 2026 Wordle manifest and exact + adversarial + luck trees verify against their dictionaries", () => {
  const manifest = JSON.parse(readFileSync(join(DATA_DIR, "manifest.json"), "utf8")) as Manifest;
  expect(manifest.guesses).toBe(14855);
  expect(manifest.updatedAt).toBeDefined();
  expect(manifest.dictionaries.length).toBe(4);
  expect(manifest.trees.length).toBe(115);
  expect(manifest.trees.filter((t) => t.exact).length).toBe(29);
  expect(manifest.trees.filter((t) => t.globalOpt).length).toBe(11);
  for (const adv14k of ["all-14855.adv.tarns.json", "all-14855.adv.lants.json", "all-14855.adv.larnt.json"]) {
    const rec = manifest.trees.find((t) => t.file === adv14k);
    expect(rec?.maxDepth).toBe(6);
  }
  expect(manifest.trees.find((t) => t.file === "nyt-2983.adv-hard.slipt.json")?.globalOpt).toBe(true);
  expect(manifest.trees.find((t) => t.file === "nyt-3209.hard.tarse.json")?.globalOpt).toBe(true);
  expect(manifest.trees.find((t) => t.file === "all-14855.hard.tromp.json")?.maxDepth).toBe(12);
  expect(manifest.trees.find((t) => t.file === "all-14855.adv-hard.clamp.json")?.maxDepth).toBe(9);
  expect(manifest.trees.find((t) => t.file === "all-14855.adv-hard.trump.json")?.maxDepth).toBe(9);
  expect(manifest.trees.find((t) => t.file === "all-14855.adv-hard.chomp.json")?.maxDepth).toBe(9);
  expect(manifest.trees.find((t) => t.file === "all-14855.adv-hard.thumb.json")?.maxDepth).toBe(10);

  const allWords = readFileSync(join(DATA_DIR, "words-all-14855.txt"), "utf8").trim().split(/\r?\n/);
  const nyt3209 = readFileSync(join(DATA_DIR, "words-nyt-3209.txt"), "utf8").trim().split(/\r?\n/);
  const nyt2983 = readFileSync(join(DATA_DIR, "words-nyt-2983.txt"), "utf8").trim().split(/\r?\n/);
  const orig2315 = readFileSync(join(DATA_DIR, "words-orig-2315.txt"), "utf8").trim().split(/\r?\n/);
  expect(allWords.length).toBe(14855);
  expect(nyt3209.length).toBe(3209);
  expect(nyt2983.length).toBe(2983);
  expect(orig2315.length).toBe(2315);
  for (const w of ["yahoo", "guano", "balsa", "snafu", "kazoo", "bento", "bloop"]) {
    expect(nyt3209).toContain(w);
  }

  for (const file of [
    "nyt-3209.avg.tarse.json",
    "nyt-3209.adv.rated.json",
    "nyt-3209.hard.tarse.json",
    "nyt-3209.adv-hard.clamp.json",
    "nyt-3209.luck.greedy.layer.json",
    "nyt-3209.luck.greedy.sayer.json",
    "nyt-3209.luck.weighted.layer.json",
    "nyt-3209.luck.weighted.taler.json",
    "nyt-3209.luck.weighted.rated.json",
    "nyt-3209.luck.top3.taler.json",
    "nyt-3209.luck.uniform.clamp.json",
    "nyt-3209.luck.uniform.jambu.json",
    "nyt-3209.luck.uniform.zanja.json",
    "nyt-3209.luck.uniform.salet.json",
    "nyt-3209.luck.p3.trace.json",
    "nyt-3209.luck-hard.greedy.layer.json",
    "nyt-3209.luck-hard.weighted.alter.json",
    "nyt-3209.luck-hard.weighted.ratel.json",
    "nyt-3209.luck-hard.uniform.clamp.json",
    "nyt-3209.luck-hard.uniform.jambu.json",
    "nyt-3209.luck-hard.top3.taler.json",
    "nyt-3209.luck-hard.p3.tarse.json",
  ]) {
    const tf = JSON.parse(readFileSync(join(DATA_DIR, file), "utf8")) as TreeFile;
    const stats = computeSubtreeStats(tf.tree, nyt3209);
    expect(stats.words).toBe(3209);
    expect(stats.total).toBe(tf.total);
    expect(stats.maxDepth).toBe(tf.maxDepth);
    expect(stats.worstCount).toBe(tf.counts[tf.maxDepth - 1]!);
    expect(stats.worstPatterns.size).toBeGreaterThan(0);

    for (const ans of nyt3209) {
      let node: CompactTree = tf.tree;
      let depth = 0;
      const history: { guess: string; pat: string }[] = [];
      while (true) {
        depth++;
        const guess = typeof node === "string" ? node : node[0];
        if (tf.hard) {
          for (const prev of history) {
            expect(hardCompatible(guess, prev.guess, prev.pat)).toBe(true);
          }
        }
        const pat = computeScore(ans, guess);
        if (pat === ALL_GREEN) break;
        expect(typeof node).not.toBe("string");
        const next = (node as [string, Record<string, CompactTree>])[1][pat];
        expect(next).toBeDefined();
        history.push({ guess, pat });
        node = next!;
      }
      expect(depth).toBeLessThanOrEqual(tf.maxDepth);
    }
  }

  const exactAvg3209 = JSON.parse(readFileSync(join(DATA_DIR, "nyt-3209.avg.tarse.json"), "utf8")) as TreeFile;
  expect(exactAvg3209.total).toBe(11412);
  const exactHard3209 = JSON.parse(readFileSync(join(DATA_DIR, "nyt-3209.hard.tarse.json"), "utf8")) as TreeFile;
  expect(exactHard3209.total).toBe(11832);
  expect(exactHard3209.maxDepth).toBe(6);

  const exactHard2983 = JSON.parse(readFileSync(join(DATA_DIR, "nyt-2983.hard.salet.json"), "utf8")) as TreeFile;
  expect(exactHard2983.total).toBe(10807);
  expect(exactHard2983.maxDepth).toBe(6);
  expect(computeSubtreeStats(exactHard2983.tree, nyt2983).total).toBe(10807);

  for (const [file, expectedTotal] of [
    ["orig-2315.avg.tarse.json", 7907],
    ["orig-2315.avg.salet.json", 7917],
    ["orig-2315.hard.salet.json", 8120],
  ] as const) {
    const tf = JSON.parse(readFileSync(join(DATA_DIR, file), "utf8")) as TreeFile;
    const stats = computeSubtreeStats(tf.tree, orig2315);
    expect(stats.words).toBe(2315);
    expect(stats.total).toBe(expectedTotal);
  }

  const advNormal = JSON.parse(readFileSync(join(DATA_DIR, "nyt-3209.adv.rated.json"), "utf8")) as TreeFile;
  expect(advNormal.maxDepth).toBe(5);
  const advHard = JSON.parse(readFileSync(join(DATA_DIR, "nyt-3209.adv-hard.clamp.json"), "utf8")) as TreeFile;
  expect(advHard.maxDepth).toBe(6);
  expect(advHard.counts[5]).toBeLessThanOrEqual(15);
  const luckWeighted = JSON.parse(readFileSync(join(DATA_DIR, "nyt-3209.luck.weighted.layer.json"), "utf8")) as TreeFile;
  expect(luckWeighted.p4).toBeGreaterThan(0.79);
  const luckUniform = JSON.parse(readFileSync(join(DATA_DIR, "nyt-3209.luck.uniform.clamp.json"), "utf8")) as TreeFile;
  expect(luckUniform.p4).toBeGreaterThan(0.999);

  const after1 = filterCandidates(nyt3209, "tarse", computeScore("yahoo", "tarse"));
  expect(after1).toContain("yahoo");
});
