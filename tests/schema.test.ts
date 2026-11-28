import { expect, test } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FEEDS, tables } from "../src/tables.ts";
import { loadNotes, deals, today } from "../src/notes.ts";
import { scoreBets } from "../src/bets.ts";
import { useLifeNotes } from "../src/kit/life.ts";

function current(): Record<string, [string, string][]> {
  const outDir = mkdtempSync(join(tmpdir(), "schema-test-"));
  try {
    const notes = loadNotes("notes", outDir);
    useLifeNotes({ checks: notes.checks ?? [], products: notes.products ?? [], advice: notes.advice ?? [] });
    const all = tables({ calls: notes.calls ?? [], outcomes: notes.outcomes ?? [], seen: deals(notes.prices ?? [], today()), bets: scoreBets(notes.forecasts ?? []) });
    const out: Record<string, [string, string][]> = {};
    for (const table of all) out[table.name] = table.columns.map((c) => [c.name, c.type]);
    for (const feed of FEEDS) out[feed.name] = feed.columns.map((c) => [c.name, c.type]);
    return out;
  } finally {
    useLifeNotes({ checks: [], products: [], advice: [] });
    rmSync(outDir, { recursive: true, force: true });
  }
}

test("every deployed table has as_of, and a source or url column", () => {
  for (const [name, columns] of Object.entries(current())) {
    if (FEEDS.some((feed) => feed.name === name)) continue;
    const names = columns.map(([n]) => n);
    expect(names, name).toContain("as_of");
    expect(names.includes("source") || names.includes("url"), `${name} has no source`).toBe(true);
  }
});
