import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  ALL_GREEN,
  computeScore,
  computeSubtreeStats,
  filterCandidates,
  hardCompatible,
  rankLiveGuesses,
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
  for (const strat of ["minimax", "greedy", "weighted", "top3", "uniform", "p3"] as LiveStrategy[]) {
    const res = rankLiveGuesses(advCands, advPool, 3, strat);
    expect(res.length, strat).toBeGreaterThan(0);
    expect(res[0]!.guess, strat).toBe("wombs");
    expect(res[0]!.maxBucket, strat).toBe(2);
  }
});

test("bundled 2026 Wordle manifest and average + adversarial + luck trees verify against their dictionaries", () => {
  const manifest = JSON.parse(readFileSync(join(DATA_DIR, "manifest.json"), "utf8")) as Manifest;
  expect(manifest.guesses).toBe(14855);
  expect(manifest.trees.length).toBe(94);

  const allWords = readFileSync(join(DATA_DIR, "words-all-14855.txt"), "utf8").trim().split(/\r?\n/);
  const nyt3209 = readFileSync(join(DATA_DIR, "words-nyt-3209.txt"), "utf8").trim().split(/\r?\n/);
  expect(allWords.length).toBe(14855);
  expect(nyt3209.length).toBe(3209);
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
    "nyt-3209.luck.weighted.taler.json",
    "nyt-3209.luck.weighted.layer.json",
    "nyt-3209.luck.weighted.rated.json",
    "nyt-3209.luck.top3.taler.json",
    "nyt-3209.luck.uniform.jambu.json",
    "nyt-3209.luck.uniform.zanja.json",
    "nyt-3209.luck.uniform.salet.json",
    "nyt-3209.luck.p3.trace.json",
    "nyt-3209.luck-hard.greedy.layer.json",
    "nyt-3209.luck-hard.weighted.ratel.json",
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

  const advNormal = JSON.parse(readFileSync(join(DATA_DIR, "nyt-3209.adv.rated.json"), "utf8")) as TreeFile;
  expect(advNormal.maxDepth).toBe(5);
  const advHard = JSON.parse(readFileSync(join(DATA_DIR, "nyt-3209.adv-hard.clamp.json"), "utf8")) as TreeFile;
  expect(advHard.maxDepth).toBe(6);
  expect(advHard.counts[5]).toBeLessThanOrEqual(15);
  const luckWeighted = JSON.parse(readFileSync(join(DATA_DIR, "nyt-3209.luck.weighted.taler.json"), "utf8")) as TreeFile;
  expect(luckWeighted.maxDepth).toBe(5);

  const after1 = filterCandidates(nyt3209, "tarse", computeScore("yahoo", "tarse"));
  expect(after1).toContain("yahoo");
});
