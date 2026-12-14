import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

interface Mechanism {
  id: string;
  name: string;
  tells: string[];
  counters: string[];
}

interface Symptom {
  id: string;
  label: string;
  mechanisms: string[];
  episodes: string[];
}

interface ProvenanceTier {
  id: string;
  label: string;
}

interface Episode {
  id: string;
  code: string;
  series: string;
  title: string;
  date: string;
  mechanism: string;
  secondary?: string;
  winner: string;
  move: string;
  counter: string;
  incident: string;
  tier: string;
}

interface Dataset {
  mechanisms: Mechanism[];
  symptoms: Symptom[];
  provenance_tiers: ProvenanceTier[];
  episodes: Episode[];
}

const root = join(import.meta.dir, "..");
const data = JSON.parse(
  readFileSync(join(root, "posts/yes-minister-bureaucracy/data/index.json"), "utf8"),
) as Dataset;
const postMd = readFileSync(join(root, "posts/yes-minister-bureaucracy/post.md"), "utf8");

test("yes-minister-bureaucracy dataset covers all 38 episodes with valid cross-references", () => {
  expect(data.episodes.length).toBe(38);
  expect(data.mechanisms.length).toBe(7);
  expect(data.symptoms.length).toBe(12);
  expect(data.provenance_tiers.length).toBe(4);

  const mechIds = new Set(data.mechanisms.map((m) => m.id));
  const tierIds = new Set(data.provenance_tiers.map((t) => t.id));
  const epIds = new Set<string>();

  for (const ep of data.episodes) {
    expect(epIds.has(ep.id), `duplicate episode id ${ep.id}`).toBe(false);
    epIds.add(ep.id);
    expect(ep.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(mechIds.has(ep.mechanism), `unknown mechanism ${ep.mechanism}`).toBe(true);
    if (ep.secondary) expect(mechIds.has(ep.secondary), `unknown secondary ${ep.secondary}`).toBe(true);
    expect(tierIds.has(ep.tier), `unknown tier ${ep.tier}`).toBe(true);
  }

  for (const sym of data.symptoms) {
    expect(sym.mechanisms.length).toBeGreaterThan(0);
    for (const m of sym.mechanisms) expect(mechIds.has(m), `symptom ${sym.id} bad mech ${m}`).toBe(true);
    expect(sym.episodes.length).toBeGreaterThan(0);
    for (const e of sym.episodes) expect(epIds.has(e), `symptom ${sym.id} bad ep ${e}`).toBe(true);
  }
});

test("post.md includes every episode title and broadcast date and matches dataset counts", () => {
  for (const ep of data.episodes) {
    expect(postMd, `missing episode title ${ep.title}`).toContain(ep.title);
    expect(postMd, `missing broadcast date ${ep.date} for ${ep.title}`).toContain(`<time datetime="${ep.date}">${ep.date}</time>`);
  }

  const byWinner = data.episodes.reduce<Record<string, number>>((acc, ep) => {
    acc[ep.winner] = (acc[ep.winner] ?? 0) + 1;
    return acc;
  }, {});
  expect(byWinner.humphrey).toBe(25);
  expect(byWinner.hacker).toBe(6);
  expect(byWinner.joint).toBe(4);
  expect(byWinner.split).toBe(2);
  expect(byWinner.draw).toBe(1);

  const byTier = data.episodes.reduce<Record<string, number>>((acc, ep) => {
    acc[ep.tier] = (acc[ep.tier] ?? 0) + 1;
    return acc;
  }, {});
  expect(byTier.T1).toBe(3);
  expect(byTier.T2).toBe(30);
  expect(byTier.T3).toBe(1);
  expect(byTier.T4).toBe(4);
});
