import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import temml from "temml";
import * as ExplorerModel from "../src/kit/theorems/explorer/model.ts";
import * as LearnerModel from "../src/kit/theorems/learner/model.ts";
import * as VisualKit from "../src/kit/theorems/kit/kit.ts";
import { checkCss } from "./style.test.ts";

const ROOT = join(import.meta.dir, "..");

function sha256(buf: Buffer): string {
  return createHash("sha256").update(buf).digest("hex");
}

function readGzJson(rel: string): unknown {
  return JSON.parse(gunzipSync(readFileSync(join(ROOT, rel))).toString("utf8"));
}

test("theorem-explorer manifest, packs, model index, and default derive succeed", () => {
  const manifest = JSON.parse(
    readFileSync(join(ROOT, "static/public/theorem-explorer/data/manifest.json"), "utf8"),
  ) as {
    counts: { records: number; scored: number; concepts: number };
    meta: { path: string; bytes: number; sha256: string };
    packs: Record<string, { path: string; bytes: number; sha256: string }>;
  };

  const metaBytes = readFileSync(join(ROOT, "static/public", manifest.meta.path));
  expect(metaBytes.length).toBe(manifest.meta.bytes);
  expect(sha256(metaBytes)).toBe(manifest.meta.sha256);

  const dataset = ExplorerModel.parseDataset(JSON.parse(metaBytes.toString("utf8")));
  for (const name of ["core", "detail", "concepts", "popularity"] as const) {
    const entry = manifest.packs[name];
    expect(entry).toBeDefined();
    const raw = readFileSync(join(ROOT, "static/public", entry!.path));
    expect(raw.length).toBe(entry!.bytes);
    expect(sha256(raw)).toBe(entry!.sha256);
    ExplorerModel.prime(dataset, name, JSON.parse(gunzipSync(raw).toString("utf8")));
  }

  const ix = ExplorerModel.index(dataset);
  expect(ix.rows.length).toBe(manifest.counts.records);
  const derived = ExplorerModel.derive(VisualKit.defaults(ExplorerModel.FIELDS), dataset);
  expect(derived.counts.records).toBe(manifest.counts.records);
  expect(derived.learn.recs.length).toBeGreaterThan(0);
}, 30_000);

test("theorem-learner manifest, core pack, model index, and default proof derive succeed", () => {
  const manifest = JSON.parse(
    readFileSync(join(ROOT, "static/public/theorem-learner/data/manifest.json"), "utf8"),
  ) as {
    counts: { theorems: number; theoremsWithProofs: number; proofs: number; steps: number; concepts: number };
    meta: { path: string; bytes: number; sha256: string };
    packs: Record<string, { path: string; bytes: number; sha256: string }>;
  };

  const metaBytes = readFileSync(join(ROOT, "static/public", manifest.meta.path));
  expect(metaBytes.length).toBe(manifest.meta.bytes);
  expect(sha256(metaBytes)).toBe(manifest.meta.sha256);

  const coreEntry = manifest.packs.core;
  expect(coreEntry).toBeDefined();
  const coreRaw = readFileSync(join(ROOT, "static/public", coreEntry!.path));
  expect(coreRaw.length).toBe(coreEntry!.bytes);
  expect(sha256(coreRaw)).toBe(coreEntry!.sha256);

  const dataset = LearnerModel.parseDataset(JSON.parse(metaBytes.toString("utf8")));
  LearnerModel.prime(dataset, readGzJson(`static/public${coreEntry!.path}`));

  const ix = LearnerModel.index(dataset);
  expect(ix.theorems.length).toBe(manifest.counts.theorems);
  expect(ix.concepts.length).toBe(manifest.counts.concepts);
  const derived = LearnerModel.derive(VisualKit.defaults(LearnerModel.FIELDS), dataset);
  expect(derived.surface.name.length).toBeGreaterThan(0);
  expect(derived.surface.proof).not.toBeNull();
}, 30_000);

test("theorems stylesheets satisfy Kowalski CSS invariants and Temml produces CSP-safe MathML", () => {
  for (const rel of [
    "static/public/theorems/theorems.css",
    "static/public/theorem-explorer/app.css",
    "static/public/theorem-learner/app.css",
  ]) {
    expect(checkCss(rel, readFileSync(join(ROOT, rel), "utf8"))).toEqual([]);
  }
  const mml = temml.renderToString("\\mathbb{R}^d \\to \\mathcal{F},\\; \\int_0^\\infty \\frac{\\operatorname{tr}(A)}{\\sqrt{1+x^2}}\\,dx", {
    throwOnError: false,
  });
  expect(mml).toContain("<math");
  expect(mml).not.toMatch(/\bstyle=/i);
});
