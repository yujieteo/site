import { expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

const ROOT = join(import.meta.dir, "..");

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—");
}

function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function wordCount(text: string): number {
  const m = text.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu);
  return m ? m.length : 0;
}

function splitSentences(text: string): string[] {
  const guarded = text
    .replace(/\b(e\.g|i\.e|vs|Dr|Mr|Mrs|Ms|St|Rev|Prof|No|Fig|Eq|al)\./g, "$1<DOT>")
    .replace(/\b([A-Z])\.\s+(?=[A-Z]\.)/g, "$1<DOT> ")
    .replace(/\b([A-Z])\.(?=\s+[A-Z][a-z])/g, "$1<DOT>")
    .replace(/(\d)\.(\d)/g, "$1<DOT>$2")
    .replace(/\.([a-z]{2,4})\b/g, "<DOT>$1");
  return guarded
    .split(/(?<=[.!?])\s+(?=[A-Z“"‘'0-9])/)
    .map((s) => s.replace(/<DOT>/g, ".").trim())
    .filter((s) => wordCount(s) >= 3);
}

function maxParenWords(text: string): number {
  let max = 0;
  for (const m of text.matchAll(/\(([^()]{1,1000})\)/g)) {
    const w = wordCount(m[1] ?? "");
    if (w > max) max = w;
  }
  return max;
}

function fmt(n: number): string {
  return n.toLocaleString("en-US");
}

const BANNED_ABOVE_THE_FOLD = [
  /\bbsdk_v\d+\b/i,
  /\bSGT\d+\b/,
  /\bRGBA32F\b/,
  /\bURDF\b/,
  /\bFIRe\b/,
  /\bMabillon\b/,
  /\bWriTrace\b/,
  /\bHegel-Machine\b/i,
  /\bRealHDR\b/,
  /\bCoSTA\b/,
  /\bzero-pruning\b/i,
  /\bminisum\b/i,
  /\bepistemic workbench\b/i,
  /\bbi-temporal\b/i,
  /\breticulation\b/i,
];

const US_SPELLING =
  /\b(optimize[ds]?|optimizing|color[s]?|colored|coloring|minimize[ds]?|minimizing|maximize[ds]?|maximizing|analyze[ds]?|analyzing|quantize[ds]?|quantizing|labeled|labeling|modeled|modeling|summarize[ds]?|summarizing)\b/i;

test("homepage cards, interactive tool leads, spelling, and manifest counts uphold house prose invariants", () => {
  const out = mkdtempSync(join(tmpdir(), "site-prose-"));
  try {
    const built = Bun.spawnSync([process.execPath, "src/build.ts", "--drafts", "--out", out], {
      cwd: ROOT,
      stdout: "pipe",
      stderr: "pipe",
    });
    expect(built.exitCode).toBe(0);

    const problems: string[] = [];

    // 1. Homepage cards: concise, scannable, no internal jargon or long parentheticals.
    const indexHtml = readFileSync(join(out, "index.html"), "utf8");
    const cards = [...indexHtml.matchAll(/<li><a href="([^"]+)"><h3>([^<]+)<\/h3><span[^>]*>([^<]+)<\/span><p>([\s\S]*?)<\/p><\/a><\/li>/g)];
    expect(cards.length).toBeGreaterThan(10);
    for (const m of cards) {
      const href = m[1] ?? "";
      const summary = stripTags(m[4] ?? "");
      const words = wordCount(summary);
      if (words > 42) problems.push(`index.html card ${href}: summary is ${words} words (max 42)`);
      const paren = maxParenWords(summary);
      if (paren > 10) problems.push(`index.html card ${href}: parenthetical is ${paren} words (max 10)`);
      for (const s of splitSentences(summary)) {
        if (wordCount(s) > 36) problems.push(`index.html card ${href}: sentence is ${wordCount(s)} words (max 36): "${s.slice(0, 70)}..."`);
      }
      for (const rx of BANNED_ABOVE_THE_FOLD) {
        if (rx.test(summary)) problems.push(`index.html card ${href}: internal jargon ${rx} belongs below the fold`);
      }
    }

    // 2. Interactive tool pages: plain-English lead above the first <h2>, consistent UK/SG spelling.
    const toolPages = [
      "speed-read/index.html",
      "wordle-solver/index.html",
      "singapore-city-agent/index.html",
      "ordinary-life-lab/index.html",
      "minute-cryptic/index.html",
    ];
    for (const rel of toolPages) {
      const html = readFileSync(join(out, rel), "utf8");
      const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? html)
        .replace(/<script[\s\S]*?<\/script>/g, " ")
        .replace(/<noscript[\s\S]*?<\/noscript>/g, " ")
        .replace(/<pre[\s\S]*?<\/pre>/g, " ");

      const beforeH2 = main.split(/<h2\b/i)[0] ?? main;
      const leadPs = [...beforeH2.matchAll(/<p(?![^>]*class="meta)[^>]*>([\s\S]*?)<\/p>/g)].map((m) => stripTags(m[1] ?? ""));
      if (leadPs.length === 0) {
        problems.push(`${rel}: missing plain-English lead paragraph above the interactive tool`);
      }
      for (const p of leadPs) {
        const paren = maxParenWords(p);
        if (paren > 12) problems.push(`${rel}: lead parenthetical is ${paren} words (max 12)`);
        for (const s of splitSentences(p)) {
          if (wordCount(s) > 38) problems.push(`${rel}: lead sentence is ${wordCount(s)} words (max 38): "${s.slice(0, 70)}..."`);
        }
        for (const rx of BANNED_ABOVE_THE_FOLD) {
          if (rx.test(p)) problems.push(`${rel}: lead contains internal jargon ${rx}`);
        }
      }

      const proseOnly = main
        .replace(/<code[\s\S]*?<\/code>/g, " ")
        .replace(/<table[\s\S]*?<\/table>/g, " ");
      const plain = stripTags(proseOnly);
      const us = plain.match(US_SPELLING);
      if (us) problems.push(`${rel}: US spelling "${us[0]}" (use UK/Singapore spelling)`);
    }

    // 3. Manifest-to-page numeric parity (prevents stale counts across homepage, tool pages, and /api/).
    const apiHtml = readFileSync(join(out, "api/index.html"), "utf8");
    const sgCityHtml = readFileSync(join(out, "singapore-city-agent/index.html"), "utf8");
    const wordleHtml = readFileSync(join(out, "wordle-solver/index.html"), "utf8");
    const crypticHtml = readFileSync(join(out, "minute-cryptic/index.html"), "utf8");

    const sgOverview = JSON.parse(
      gunzipSync(readFileSync(join(ROOT, "static/public/singapore-city-agent/data/island/overview.json.gz"))).toString("utf8"),
    ) as { counts: { buildings: number; labelled_buildings: number; tiles: number; street_objects: number; trees_3d: number } };
    const sgManifest = JSON.parse(
      readFileSync(join(ROOT, "static/public/singapore-city-agent/data/manifest.json"), "utf8"),
    ) as { summary_metrics: { buildings_count: number } };

    for (const [label, html] of [
      ["index.html", indexHtml],
      ["singapore-city-agent/index.html", sgCityHtml],
      ["api/index.html", apiHtml],
    ] as const) {
      if (!html.includes(fmt(sgOverview.counts.buildings))) {
        problems.push(`${label}: missing current Singapore building count ${fmt(sgOverview.counts.buildings)}`);
      }
      if (!html.includes(String(sgManifest.summary_metrics.buildings_count))) {
        problems.push(`${label}: missing detailed landmark count ${sgManifest.summary_metrics.buildings_count}`);
      }
    }
    for (const n of [sgOverview.counts.labelled_buildings, sgOverview.counts.tiles, sgOverview.counts.street_objects, sgOverview.counts.trees_3d]) {
      if (!sgCityHtml.includes(fmt(n))) {
        problems.push(`singapore-city-agent/index.html: missing manifest count ${fmt(n)}`);
      }
    }

    const wordleManifest = JSON.parse(
      readFileSync(join(ROOT, "static/public/wordle-solver/data/manifest.json"), "utf8"),
    ) as { guesses: number; updatedAt: string; trees: unknown[] };
    const wordleDate = wordleManifest.updatedAt.slice(0, 10);
    for (const [label, html] of [
      ["wordle-solver/index.html", wordleHtml],
      ["api/index.html", apiHtml],
    ] as const) {
      if (!html.includes(String(wordleManifest.trees.length))) {
        problems.push(`${label}: missing current Wordle tree count ${wordleManifest.trees.length}`);
      }
      if (!html.includes(wordleDate)) {
        problems.push(`${label}: missing current Wordle update date ${wordleDate}`);
      }
      if (!html.includes(fmt(wordleManifest.guesses))) {
        problems.push(`${label}: missing Wordle valid guess count ${fmt(wordleManifest.guesses)}`);
      }
    }

    const crypticManifest = JSON.parse(
      readFileSync(join(ROOT, "static/public/minute-cryptic/data/manifest.json"), "utf8"),
    ) as { totalClues: number; mechanicallyProven: number; setterCount: number };
    for (const [label, html] of [
      ["minute-cryptic/index.html", crypticHtml],
      ["api/index.html", apiHtml],
    ] as const) {
      for (const n of [crypticManifest.totalClues, crypticManifest.mechanicallyProven, crypticManifest.setterCount]) {
        if (!html.includes(fmt(n))) {
          problems.push(`${label}: missing cryptic manifest count ${fmt(n)}`);
        }
      }
    }

    expect(problems).toEqual([]);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}, 30_000);
