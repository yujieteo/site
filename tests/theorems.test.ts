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

  // Research Atlas invariants: 9 areas, 29 subfields, 6 empirical roles, Research ROI, twins, lineage, TS telemetry, zero "no hidden".
  const atlasRows = ix.rows.filter((r) => r.rk != null);
  expect(atlasRows.length).toBe(2352);
  const areas = new Set(atlasRows.map((r) => r.area ?? r.ladder_v2));
  const subfields = new Set(atlasRows.map((r) => r.subfield));
  const roles = new Set(atlasRows.map((r) => r.role_v2));
  expect(areas.size).toBe(9);
  expect(subfields.size).toBe(29);
  for (const area of ExplorerModel.ATLAS_LADDERS) expect(areas.has(area)).toBe(true);
  for (const sf of ExplorerModel.ATLAS_SUBFIELDS) expect(subfields.has(sf)).toBe(true);
  for (const role of ExplorerModel.ATLAS_ROLES) expect(roles.has(role)).toBe(true);
  expect(atlasRows.every((r) => typeof r.roi_score === "number" && typeof r.info_gain === "string" && r.info_gain.length > 0 && typeof r.subfield === "string" && r.subfield.length > 0)).toBe(true);
  for (const r of atlasRows) {
    for (const cid of [...(r.twin_cids ?? []), ...(r.dag_up ?? []), ...(r.dag_down ?? []), ...(r.dag_drives ?? [])]) {
      expect(ix.byId.has(cid), `unresolved lineage cid ${cid}`).toBe(true);
    }
  }
  const base = VisualKit.defaults(ExplorerModel.FIELDS);
  const lodestars = ExplorerModel.derive({ ...base, view: "catalog", role: "lodestar", sort: "atlas_rank", dir: "asc" }, dataset);
  expect(lodestars.order.length).toBeGreaterThan(45);
  expect(ix.rows[lodestars.order[0]!]!.rk).toBe(1);
  expect(lodestars.selected.atlas?.infoGain?.length).toBeGreaterThan(10);
  const paired = ExplorerModel.derive({ ...base, view: "catalog", twin: "paired" }, dataset);
  expect(paired.order.length).toBeGreaterThan(400);
  const measure = ExplorerModel.derive({ ...base, view: "catalog", ladder: "Analysis & PDE", subfield: "Measure Theory & Geometric Measure Theory" }, dataset);
  expect(measure.order.length).toBeGreaterThan(200);
  const specFn = ExplorerModel.derive({ ...base, view: "catalog", ladder: "Analysis & PDE", subfield: "Special Functions & Asymptotic Analysis" }, dataset);
  expect(specFn.order.length).toBeGreaterThan(50);
  const modelProof = ExplorerModel.derive({ ...base, view: "catalog", ladder: "Logic & Category Theory", subfield: "Model Theory & Proof Theory" }, dataset);
  expect(modelProof.order.length).toBeGreaterThan(70);
  const setDstComp = ExplorerModel.derive({ ...base, view: "catalog", ladder: "Logic & Category Theory", subfield: "Set Theory, Descriptive Set Theory & Computability" }, dataset);
  expect(setDstComp.order.length).toBeGreaterThan(60);
  const numAnal = ExplorerModel.derive({ ...base, view: "catalog", ladder: "Analysis & PDE", subfield: "Numerical Analysis & Scientific Computing" }, dataset);
  expect(numAnal.order.length).toBeGreaterThan(25);
  const qInfo = ExplorerModel.derive({ ...base, view: "catalog", ladder: "Functional Analysis, Spectral Theory & Optimization", subfield: "Quantum Information & Mathematical Physics" }, dataset);
  expect(qInfo.order.length).toBeGreaterThan(75);
  const infoCcGt = ExplorerModel.derive({ ...base, view: "catalog", ladder: "Combinatorics & Information", subfield: "Information Theory, Complexity & Game Theory" }, dataset);
  expect(infoCcGt.order.length).toBeGreaterThan(60);
  const lowDimGt = ExplorerModel.derive({ ...base, view: "catalog", ladder: "Geometry & Topology", subfield: "Low-Dimensional & Geometric Topology" }, dataset);
  expect(lowDimGt.order.length).toBeGreaterThan(55);
  const groupGgt = ExplorerModel.derive({ ...base, view: "catalog", ladder: "Algebra & Representation Theory", subfield: "Group Theory & Geometric Group Theory" }, dataset);
  expect(groupGgt.order.length).toBeGreaterThan(60);
  const spectral = ix.rows.find((r) => r.n.toLowerCase() === "spectral theorem");
  expect(spectral?.area).toBe("Functional Analysis, Spectral Theory & Optimization");
  expect(spectral?.subfield).toBe("Banach/Hilbert Spaces, Spectral Theory & Operator Algebras");
  expect(ix.rows.some((r) => r.n.toLowerCase().includes("fefferman") && r.n.toLowerCase().includes("peller"))).toBe(true);
  expect(ix.rows.some((r) => r.n.toLowerCase().includes("david-journe"))).toBe(true);
  expect(ix.rows.some((r) => r.n.toLowerCase().includes("roe's coarse index"))).toBe(true);
  expect(ix.rows.some((r) => r.n.toLowerCase().includes("aleksandrov-bakelman-pucci") && r.n.toLowerCase().includes("krylov-safonov"))).toBe(true);
  expect(ix.rows.some((r) => r.n.toLowerCase().includes("leray-schauder") && r.n.toLowerCase().includes("rabinowitz"))).toBe(true);
  expect(ix.rows.some((r) => r.n.toLowerCase().includes("campanato") && r.n.toLowerCase().includes("gehring"))).toBe(true);

  // Study status + Q&A notes parity in Theorem Explorer.
  const reviewedRows = ExplorerModel.derive({ ...base, view: "catalog", study: "reviewed", sort: "atlas_rank", dir: "asc" }, dataset);
  expect(reviewedRows.order.length).toBe(254);
  expect(reviewedRows.selected.atlas?.reviewed).toBe(true);
  const frontierRows = ExplorerModel.derive({ ...base, view: "catalog", study: "frontier", sort: "leverage", dir: "desc" }, dataset);
  expect(frontierRows.order.length).toBeGreaterThan(300);
  expect(frontierRows.order.every((i) => ix.rows[i]!.atlas_part === 1 && !ix.rows[i]!.rev)).toBe(true);

  // Hygiene: zero "no hidden" across explorer core & detail packs.
  for (const rel of ["static/public/theorem-explorer/data/core.json.gz", "static/public/theorem-explorer/data/detail.json.gz"]) {
    const raw = gunzipSync(readFileSync(join(ROOT, rel))).toString("utf8");
    expect(raw.toLowerCase()).not.toContain("no hidden");
  }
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
  const base = VisualKit.defaults(LearnerModel.FIELDS);
  const derived = LearnerModel.derive(base, dataset);
  expect(derived.surface.name.length).toBeGreaterThan(0);
  expect(derived.surface.proof).not.toBeNull();

  // Full Research Atlas + Reviewed Q&A notes parity in Theorem Learner.
  const atlasThms = ix.theorems.filter((t) => t.rk != null);
  expect(atlasThms.length).toBe(2352);
  expect(atlasThms.filter((t) => t.rev === 1).length).toBe(254);
  expect(new Set(atlasThms.map((t) => t.area)).size).toBe(9);
  expect(new Set(atlasThms.map((t) => t.sf)).size).toBe(29);
  const dgnm = LearnerModel.derive({ ...base, view: "proof", sel: "atlas:de-giorgi-nash-moser-regularity-theory" }, dataset);
  expect(dgnm.surface.atlas?.rank).toBe(1);
  expect(dgnm.surface.atlas?.reviewed).toBe(true);
  expect((dgnm.surface.atlas?.noteBullets.length ?? 0)).toBeGreaterThan(2);
  expect((dgnm.surface.atlas?.twins.length ?? 0)).toBeGreaterThan(0);
  const findReviewed = LearnerModel.derive({ ...base, view: "find", fkind: "theorems", fstudy: "reviewed", fsort: "atlas_rank" }, dataset);
  expect(findReviewed.find?.total).toBe(254);
  expect(findReviewed.find?.items[0]?.atlasRank).toBe(1);
  const findFrontier = LearnerModel.derive({ ...base, view: "find", fkind: "theorems", fstudy: "frontier", fsort: "roi" }, dataset);
  expect(findFrontier.find?.total ?? 0).toBeGreaterThan(300);
  const findPde = LearnerModel.derive({ ...base, view: "find", fkind: "theorems", farea: "Analysis & PDE", fsf: "PDE, Sobolev & Regularity" }, dataset);
  expect(findPde.find?.total).toBeGreaterThanOrEqual(45);
  const rawLearner = gunzipSync(coreRaw).toString("utf8");
  expect(rawLearner.toLowerCase()).not.toContain("no hidden");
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
