import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

const DATA_ROOT = join(import.meta.dir, "..", "static", "public", "singapore-city-agent", "data");

test("bundled Singapore City Agent manifest and gzipped WebGL payloads are intact", () => {
  const manifestPath = join(DATA_ROOT, "manifest.json");
  expect(existsSync(manifestPath)).toBe(true);
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as {
    buildings: { id: string; file: string; parts: number; joints: number }[];
    districts: { id: string; file: string; parts: number }[];
    hierarchy: { key: string; file: string }[];
    skills: { id: string; file: string; gates: { function_test: boolean; form_check: boolean; replay_check: boolean } }[];
    comparisons: { id: string; tiers: { file: string }[] }[];
    streets: { id: string; variants: { file: string }[] }[];
  };

  expect(manifest.buildings.length).toBe(16);
  expect(manifest.districts.length).toBe(2);
  expect(manifest.hierarchy.length).toBe(7);
  expect(manifest.skills.length).toBe(10);
  expect(manifest.comparisons.length).toBe(3);
  expect(manifest.streets.length).toBe(16);

  for (const sk of manifest.skills) {
    expect(sk.gates.function_test).toBe(true);
    expect(sk.gates.form_check).toBe(true);
    expect(sk.gates.replay_check).toBe(true);
  }

  const allFiles = [
    ...manifest.buildings.map((b) => b.file),
    ...manifest.districts.map((d) => d.file),
    ...manifest.hierarchy.map((h) => h.file),
    ...manifest.skills.map((s) => s.file),
    ...manifest.comparisons.flatMap((c) => c.tiers.map((t) => t.file)),
    ...manifest.streets.flatMap((s) => s.variants.map((v) => v.file)),
  ];

  for (const rel of allFiles) {
    const full = join(DATA_ROOT, rel);
    expect(existsSync(full)).toBe(true);
  }

  // Spot-check gzip decompression & URDF bone schema on Pagoda Street Shophouse
  const shFile = join(DATA_ROOT, "models/chinatown_shophouse.bld.json.gz");
  const payload = JSON.parse(gunzipSync(readFileSync(shFile)).toString("utf8")) as {
    stats: { parts: number; joints: number; triangles: number };
    bones: unknown[];
    parts: unknown[];
  };
  expect(payload.stats.parts).toBeGreaterThan(50);
  expect(payload.stats.joints).toBeGreaterThan(15);
  expect(payload.bones.length).toBe(payload.stats.joints + 1);
  expect(payload.parts.length).toBe(payload.stats.parts);

  // Verify full-island Singapore overview, search index, and sample 2 km spatial tile
  const ovPath = join(DATA_ROOT, "island/overview.json.gz");
  const searchPath = join(DATA_ROOT, "island/search.json.gz");
  expect(existsSync(ovPath)).toBe(true);
  expect(existsSync(searchPath)).toBe(true);
  const ov = JSON.parse(gunzipSync(readFileSync(ovPath)).toString("utf8")) as {
    v: number;
    counts: {
      buildings: number;
      suppressed_coplanar_parents: number;
      tiles: number;
      street_objects: number;
      green_zones: number;
      trees_3d: number;
    };
    land: number[][];
    green: number[][];
    tr: number[];
    tiles: { f: string }[];
  };
  expect(ov.v).toBeGreaterThanOrEqual(2);
  expect(ov.counts.buildings).toBeGreaterThan(100_000);
  expect(ov.counts.suppressed_coplanar_parents).toBeGreaterThan(1_000);
  expect(ov.counts.green_zones).toBeGreaterThan(1_000);
  expect(ov.counts.trees_3d).toBeGreaterThan(50_000);
  expect(ov.land.length).toBeGreaterThanOrEqual(10);
  expect(ov.green.length).toBeGreaterThan(1_000);
  expect(ov.tr.length).toBeGreaterThan(100_000);
  expect(ov.counts.tiles).toBeGreaterThan(200);
  expect(ov.tiles.length).toBe(ov.counts.tiles);
  expect(existsSync(join(DATA_ROOT, ov.tiles[0]!.f))).toBe(true);
});
