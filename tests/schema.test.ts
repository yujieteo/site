import { expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FEEDS, tables } from "../src/tables.ts";
import { loadNotes, deals, today } from "../src/notes.ts";
import { scoreBets } from "../src/bets.ts";
import { useLifeNotes } from "../src/kit/life.ts";

type SchemaMap = Record<string, [string, string][]>;

function current(): SchemaMap {
  const outDir = mkdtempSync(join(tmpdir(), "schema-test-"));
  try {
    const notes = loadNotes("notes", outDir);
    useLifeNotes({ checks: notes.checks ?? [], products: notes.products ?? [], advice: notes.advice ?? [] });
    const all = tables({ calls: notes.calls ?? [], outcomes: notes.outcomes ?? [], seen: deals(notes.prices ?? [], today()), bets: scoreBets(notes.forecasts ?? []) });
    const out: SchemaMap = {};
    for (const table of all) out[table.name] = table.columns.map((c) => [c.name, c.type]);
    for (const feed of FEEDS) out[feed.name] = feed.columns.map((c) => [c.name, c.type]);
    return out;
  } finally {
    useLifeNotes({ checks: [], products: [], advice: [] });
    rmSync(outDir, { recursive: true, force: true });
  }
}

function checkAppendOnly(baseline: SchemaMap, live: SchemaMap): string[] {
  const problems: string[] = [];
  for (const [name, expected] of Object.entries(baseline)) {
    const actual = live[name];
    if (!actual) {
      problems.push(`${name}: table or feed was removed`);
      continue;
    }
    if (actual.length < expected.length) {
      problems.push(`${name}: column count shrank from ${expected.length} to ${actual.length}`);
      continue;
    }
    for (let i = 0; i < expected.length; i++) {
      const [expName, expType] = expected[i]!;
      const [actName, actType] = actual[i]!;
      if (actName !== expName || actType !== expType) {
        problems.push(`${name}[${i}]: expected [${expName}, ${expType}], got [${actName}, ${actType}]`);
      }
    }
  }
  return problems;
}

test("every deployed table has as_of, and a source or url column", () => {
  for (const [name, columns] of Object.entries(current())) {
    if (FEEDS.some((feed) => feed.name === name)) continue;
    const names = columns.map(([n]) => n);
    expect(names, name).toContain("as_of");
    expect(names.includes("source") || names.includes("url"), `${name} has no source`).toBe(true);
  }
}, 30_000);

test("every table and feed preserves its append-only baseline prefix and column types", () => {
  const baseline = JSON.parse(readFileSync(join(import.meta.dir, "schema-baseline.json"), "utf8")) as SchemaMap;
  const live = current();
  expect(checkAppendOnly(baseline, live)).toEqual([]);
  // Also ensure every current table/feed is tracked in the baseline.
  expect(Object.keys(live).sort()).toEqual(Object.keys(baseline).sort());
}, 30_000);

test("append-only schema check catches deletions, renames and type changes while allowing appended columns", () => {
  const base: SchemaMap = { t: [["id", "string"], ["n", "number"]] };
  expect(checkAppendOnly(base, { t: [["id", "string"], ["n", "number"], ["extra", "date"]] })).toEqual([]);
  expect(checkAppendOnly(base, { t: [["id", "string"]] }).length).toBeGreaterThan(0);
  expect(checkAppendOnly(base, { t: [["id", "string"], ["renamed", "number"]] }).length).toBeGreaterThan(0);
  expect(checkAppendOnly(base, { t: [["id", "string"], ["n", "string"]] }).length).toBeGreaterThan(0);
  expect(checkAppendOnly(base, {}).length).toBeGreaterThan(0);
});
