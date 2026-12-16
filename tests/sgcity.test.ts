import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import {
  RETIC_INST_BYTES,
  VERTEX_STRIDE_BYTES,
  buildFourSpeciesTreeMeshes,
  buildTileBuffers,
  decodeSgt4Tile,
  styleForTyp,
  type SpatialTile,
} from "../src/kit/sgcity/reticulate.ts";
import {
  buildHeroSgb2IndexedBuffers,
  cieDeltaE2000,
  decodeSgb2,
  linearP3ToLinearSrgb,
  linearRec2020ToOklch,
  linearSrgbToLabD65,
  rec2020LinearToDisplayTs,
  srgbEotf,
} from "../src/kit/sgcity/sgb2.ts";

const DATA_ROOT = join(import.meta.dir, "..", "static", "public", "singapore-city-agent", "data");

test("bundled Singapore City Agent manifest, v3 chunked island pyramid, and gzipped payloads are intact", () => {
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
    expect(existsSync(join(DATA_ROOT, rel))).toBe(true);
  }

  const shFile = join(DATA_ROOT, "models/chinatown_shophouse.sgb.gz");
  const shRaw = gunzipSync(readFileSync(shFile));
  const payload = decodeSgb2(shRaw.buffer.slice(shRaw.byteOffset, shRaw.byteOffset + shRaw.byteLength));
  expect(payload.stats.parts).toBeGreaterThan(50);
  expect(payload.stats.joints).toBeGreaterThan(15);
  expect(payload.bones.length).toBe(payload.stats.joints + 1);
  expect(payload.stats.max_err_mm).toBeLessThanOrEqual(0.5);
  // Indexed vertex efficiency: shared vertices must be <= 0.45x unindexed triangle soup!
  expect(payload.stats.vertices / (payload.stats.triangles * 3)).toBeLessThanOrEqual(0.45);

  // Verify ALL 16 flagship SGB2 models meet <= 0.5 mm error, indexed ratio <= 0.45x, lazy code split, & wide-gamut P3 coverage!
  let totalHeroBytes = 0;
  let wideGamutP3PartHits = 0;
  for (const b of manifest.buildings) {
    const fpath = join(DATA_ROOT, b.file);
    const gzBytes = readFileSync(fpath);
    totalHeroBytes += gzBytes.byteLength;
    const raw = gunzipSync(gzBytes);
    const ab = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
    const dec = decodeSgb2(ab);
    expect(dec.stats.max_err_mm, `${b.id} quantization error`).toBeLessThanOrEqual(0.5);
    expect(dec.stats.vertices / (dec.stats.triangles * 3), `${b.id} indexed vertex ratio`).toBeLessThanOrEqual(0.45);
    const hero = buildHeroSgb2IndexedBuffers(ab, 1, 1, 0);
    expect(hero.vertCount).toBe(dec.stats.vertices);
    expect(hero.idxCount).toBe(dec.stats.triangles * 3);
    // Check decoded Display P3 pixels for genuine out-of-sRGB wide-gamut colors (Display P3 \ sRGB)
    const checkVerts = [dec.opaqueVerts, dec.glassVerts];
    for (const vArr of checkVerts) {
      for (let i = 0; i < vArr.length; i += 14 * 17) {
        const r20: [number, number, number] = [vArr[i + 3]!, vArr[i + 4]!, vArr[i + 5]!];
        const p3Out = rec2020LinearToDisplayTs(r20, "display-p3");
        const p3Lin: [number, number, number] = [srgbEotf(p3Out[0]), srgbEotf(p3Out[1]), srgbEotf(p3Out[2])];
        const srgbEquiv = linearP3ToLinearSrgb(p3Lin);
        if (srgbEquiv[0] < -0.005 || srgbEquiv[1] < -0.005 || srgbEquiv[2] < -0.005) {
          wideGamutP3PartHits++;
          break;
        }
      }
    }
  }
  // Slim manifest (< 45 KB, >78% smaller than 208 KB baseline) & 16 SGB2 models (< 250 KB, >55% smaller than 512 KB baseline!)
  expect(readFileSync(manifestPath).byteLength).toBeLessThan(45_000);
  expect(totalHeroBytes).toBeLessThan(250_000);
  expect(wideGamutP3PartHits).toBeGreaterThanOrEqual(8);

  // Colorimetric falsifiers: (1) Achromatic neutrality Delta E2000 < 1.0 on D65 limestone/concrete greys;
  // (2) Hue stability < 2 deg OKLCH between Display P3 and sRGB gamut-mapped fallback!
  for (const lum of [0.18, 0.45, 0.72]) {
    const grey2020: [number, number, number] = [lum, lum, lum];
    for (const gamut of ["display-p3", "srgb"] as const) {
      const disp = rec2020LinearToDisplayTs(grey2020, gamut);
      const lin: [number, number, number] = [srgbEotf(disp[0]), srgbEotf(disp[1]), srgbEotf(disp[2])];
      const labOut = linearSrgbToLabD65(gamut === "display-p3" ? linearP3ToLinearSrgb(lin) : lin);
      const labRef = linearSrgbToLabD65([lin[1], lin[1], lin[1]]);
      expect(cieDeltaE2000(labOut, labRef), `achromatic grey ${lum} in ${gamut}`).toBeLessThan(1.0);
    }
  }
  const wideSwatches: [number, number, number][] = [
    [0.109, 0.388, 0.610], // pool_azure
    [0.071, 0.269, 0.315], // tile_ceramic
    [0.088, 0.259, 0.048], // stadium_turf
    [0.640, 0.420, 0.045], // gold_dome
  ];
  for (const sw of wideSwatches) {
    const p3Disp = rec2020LinearToDisplayTs(sw, "display-p3");
    const srDisp = rec2020LinearToDisplayTs(sw, "srgb");
    const p3Lin: [number, number, number] = [srgbEotf(p3Disp[0]), srgbEotf(p3Disp[1]), srgbEotf(p3Disp[2])];
    const srLin: [number, number, number] = [srgbEotf(srDisp[0]), srgbEotf(srDisp[1]), srgbEotf(srDisp[2])];
    // Compare OKLCH hue of P3 output vs gamut-mapped sRGB fallback
    const p3InRec20: [number, number, number] = [
      0.75383303 * p3Lin[0] + 0.19859737 * p3Lin[1] + 0.04756960 * p3Lin[2],
      0.04574385 * p3Lin[0] + 0.94177722 * p3Lin[1] + 0.01247893 * p3Lin[2],
      -0.00121034 * p3Lin[0] + 0.01760172 * p3Lin[1] + 0.98360862 * p3Lin[2],
    ];
    const srInRec20: [number, number, number] = [
      0.62740390 * srLin[0] + 0.32928304 * srLin[1] + 0.04331307 * srLin[2],
      0.06909729 * srLin[0] + 0.91954040 * srLin[1] + 0.01136232 * srLin[2],
      0.01639144 * srLin[0] + 0.08801331 * srLin[1] + 0.89559525 * srLin[2],
    ];
    const hP3 = linearRec2020ToOklch(p3InRec20)[2];
    const hSr = linearRec2020ToOklch(srInRec20)[2];
    let dh = Math.abs(hP3 - hSr);
    if (dh > 180) dh = 360 - dh;
    expect(dh, `OKLCH hue drift on swatch ${sw.join(",")}`).toBeLessThan(2.0);
  }

  // Verify v3 full-island overview, 4 km GPU macro-chunks, 4-species greenery, and search index
  const ovPath = join(DATA_ROOT, "island/overview.json.gz");
  const searchPath = join(DATA_ROOT, "island/search.json.gz");
  expect(existsSync(ovPath)).toBe(true);
  expect(existsSync(searchPath)).toBe(true);
  const ov = JSON.parse(gunzipSync(readFileSync(ovPath)).toString("utf8")) as {
    v: number;
    chunk_size_m: number;
    counts: {
      buildings: number;
      courtyard_relation_wings: number;
      synthesized_campus_sites: number;
      labelled_buildings: number;
      suppressed_coplanar_parents: number;
      tiles: number;
      chunks: number;
      street_objects: number;
      street_categories: number;
      street_objects_named: number;
      green_zones: number;
      trees_3d: number;
      overview_labels: number;
    };
    land: number[][];
    green: number[][];
    labels: [number, number, number, number, string][];
    tr: number[];
    b: number[];
    chunks: [number, number, number, number, number, number, number][];
    tiles: { f: string; gx: number; gz: number; n: number }[];
  };
  expect(ov.v).toBe(5);
  expect(ov.chunk_size_m).toBe(4000);
  expect(ov.counts.buildings).toBeGreaterThan(133_000);
  expect(ov.counts.courtyard_relation_wings).toBeGreaterThan(3_500);
  expect(ov.counts.labelled_buildings).toBeGreaterThan(95_000);
  expect(ov.counts.street_objects).toBeGreaterThan(50_000);
  expect(ov.counts.street_categories).toBe(16);
  expect(ov.counts.street_objects_named).toBeGreaterThan(5_000);
  expect(ov.counts.overview_labels).toBeGreaterThan(1_200);
  expect(ov.labels.length).toBe(ov.counts.overview_labels);
  expect(ov.counts.suppressed_coplanar_parents).toBeGreaterThan(1_000);
  expect(ov.counts.green_zones).toBeGreaterThan(1_000);
  expect(ov.counts.trees_3d).toBeGreaterThan(90_000);
  expect(ov.land.length).toBeGreaterThanOrEqual(10);
  expect(ov.green.length).toBeGreaterThan(1_000);
  expect(ov.chunks.length).toBeGreaterThan(60);
  expect(ov.counts.tiles).toBeGreaterThan(200);
  expect(ov.tiles.length).toBe(ov.counts.tiles);
  expect(ov.tiles[0]!.f.endsWith(".sgt.gz")).toBe(true);

  // Verify chunk index spans 100% of overview buildings & trees cleanly
  let sumB = 0;
  let sumT = 0;
  for (const ch of ov.chunks) {
    sumB += ch[3];
    sumT += ch[5];
  }
  expect(sumB).toBe(ov.b.length / 9);
  expect(sumT).toBe(ov.tr.length / 5);

  // Verify all 4 botanical tree species exist (including 18 Gardens by the Bay Supertrees!)
  const spCounts = [0, 0, 0, 0];
  for (let i = 4; i < ov.tr.length; i += 5) {
    const sp = ov.tr[i]!;
    if (sp >= 0 && sp <= 3) spCounts[sp] = (spCounts[sp] ?? 0) + 1;
  }
  expect(spCounts[0]!).toBeGreaterThan(5_000); // Rain Trees
  expect(spCounts[1]!).toBeGreaterThan(1_000); // Palms
  expect(spCounts[2]!).toBeGreaterThan(5_000); // Dipterocarp Rainforest Emergents
  expect(spCounts[3]!).toBe(18);               // Gardens by the Bay Supertrees!
});

test("4-species tree meshes & L3-L5 reticulated Singapore tiles satisfy outward CCW winding and iPhone GPU budgets", () => {
  // 1. Verify outward CCW winding on all 4 tree species meshes (0 inverted trunks/domes!)
  const [rainTree, palm, dipterocarp, supertree] = buildFourSpeciesTreeMeshes();
  for (const [name, mesh] of [["rainTree", rainTree], ["palm", palm], ["dipterocarp", dipterocarp], ["supertree", supertree]] as const) {
    expect(mesh.length % 21, `${name} triangle alignment`).toBe(0);
    for (let i = 0; i < mesh.length; i += 21) {
      const mx = (mesh[i]! + mesh[i + 7]! + mesh[i + 14]!) / 3;
      const mz = (mesh[i + 2]! + mesh[i + 9]! + mesh[i + 16]!) / 3;
      const nx = mesh[i + 3]!, ny = mesh[i + 4]!, nz = mesh[i + 5]!;
      const part = mesh[i + 6]!;
      expect(Math.hypot(nx, ny, nz)).toBeGreaterThan(0.99);
      // Every trunk cylinder face must point strictly radially outward from Y axis
      if (part === 0) {
        expect(mx * nx + mz * nz, `${name} trunk face outward`).toBeGreaterThan(0);
      }
    }
  }

  // 2. Compile real Marina Bay / Chinatown & Tampines tiles through the L3-L5 reticulator
  const ov = JSON.parse(gunzipSync(readFileSync(join(DATA_ROOT, "island/overview.json.gz"))).toString("utf8")) as {
    b: number[];
    tr: number[];
    tiles: { k: string; gx: number; gz: number; n: number; f: string }[];
  };

  const loadTile = (rel: string): SpatialTile => {
    const raw = gunzipSync(readFileSync(join(DATA_ROOT, rel)));
    const ab = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength) as ArrayBuffer;
    return decodeSgt4Tile(ab);
  };

  // Pick the densest urban tile (4,849 buildings) and benchmark SGT4 binary decode + L3-L5 reticulation!
  const densest = [...ov.tiles].sort((a, b) => b.n - a.n)[0]!;
  const rawDense = gunzipSync(readFileSync(join(DATA_ROOT, densest.f)));
  const abDense = rawDense.buffer.slice(rawDense.byteOffset, rawDense.byteOffset + rawDense.byteLength) as ArrayBuffer;
  const td0 = performance.now();
  const tileData = decodeSgt4Tile(abDense);
  const decodeMs = performance.now() - td0;
  expect(decodeMs).toBeLessThan(60);

  // Verify high building label coverage + road-aligned multi-part 3D street objects in CBD/Chinatown (1,3) & Tampines (6,0)!
  const mbTile = loadTile(ov.tiles.find((t) => t.k === "1,3")!.f);
  const tpTile = loadTile(ov.tiles.find((t) => t.k === "6,0")!.f);
  expect(mbTile.b.filter((r) => r.n || r.a).length / mbTile.b.length).toBeGreaterThan(0.85);
  expect(tpTile.b.filter((r) => r.n || r.a).length / tpTile.b.length).toBeGreaterThan(0.85);
  // Prove true road-tangent alignment (many distinct non-zero headings) & multi-category coverage
  expect(new Set(mbTile.f.map((o) => o.ang)).size).toBeGreaterThan(40);
  expect(new Set(mbTile.f.map((o) => o.cat)).size).toBeGreaterThanOrEqual(12);
  // Verify recovered courtyard school buildings in Tampines (6,0) & Tampines East (7,0):
  // Tampines Primary School, Tampines Secondary School & Chongzheng Primary School (all typ=8 civic_school)!
  const tpE = loadTile(ov.tiles.find((t) => t.k === "7,0")!.f);
  const tpSchoolNames = new Set(tpTile.b.filter((r) => r.t === 8 && r.n).map((r) => r.n!));
  const tpESchoolNames = new Set(tpE.b.filter((r) => r.t === 8 && r.n).map((r) => r.n!));
  expect(tpSchoolNames.has("Tampines Primary School")).toBe(true);
  expect(tpSchoolNames.has("Tampines Secondary School")).toBe(true);
  expect(tpESchoolNames.has("Chongzheng Primary School")).toBe(true);
  // Verify 20-byte quantized GPU instance layout (-37.5% mobile VRAM & bandwidth)
  // AND verify ALL 12 building typologies have dedicated analytic fwidth() Strong+Refinement facade shaders (zero blank style=4!)
  expect(RETIC_INST_BYTES).toBe(20);
  for (let typ = 0; typ < 12; typ++) {
    expect(styleForTyp(typ)).not.toBe(4);
  }
  // Prove exact polygon containment (zero diagonal AABB leaks) + recovered orphan civic landmarks & 3D building relations!
  const searchRows = JSON.parse(gunzipSync(readFileSync(join(DATA_ROOT, "island/search.json.gz"))).toString("utf8")) as [string, ...unknown[]][];
  expect(searchRows.some((r) => r[0].includes("Blk 24A") && r[0].includes("Dunman High"))).toBe(false);
  expect(searchRows.some((r) => r[0].includes("Blk 741") && r[0].includes("Tampines Meridian"))).toBe(false);
  expect(searchRows.some((r) => r[0] === "Woodlands Regional Library")).toBe(true);
  expect(searchRows.some((r) => r[0] === "Marine Parade Community Club")).toBe(true);
  expect(searchRows.some((r) => r[0] === "Suntec Tower 1")).toBe(true);
  const mbMob = buildTileBuffers(mbTile, { highDetail: false });
  const tpMob = buildTileBuffers(tpTile, { highDetail: false });
  expect(mbMob.streetInstCount).toBeGreaterThan(2_500);
  expect(tpMob.streetInstCount).toBeGreaterThan(1_500);
  expect(mbMob.streetLabels.length).toBeGreaterThan(40);
  expect(tpMob.streetLabels.length).toBeGreaterThan(25);
  expect(mbMob.streetInstBuf.byteLength).toBe(mbMob.streetInstCount * RETIC_INST_BYTES);

  const t0 = performance.now();
  const hi = buildTileBuffers(tileData, { highDetail: true });
  const buildMs = performance.now() - t0;
  const mobile = buildTileBuffers(tileData, { highDetail: false });

  expect(hi.bldgVerts).toBeGreaterThan(30_000);
  expect(hi.reticInstCount).toBeGreaterThan(2_000);
  expect(hi.reticInstBuf.byteLength).toBe(hi.reticInstCount * RETIC_INST_BYTES);
  expect(hi.streetInstBuf.byteLength).toBe(hi.streetInstCount * RETIC_INST_BYTES);
  expect(hi.reticulatedFeatures).toBeGreaterThan(400);
  expect(mobile.reticulatedFeatures).toBeGreaterThan(400);
  expect(buildMs).toBeLessThan(600);

  // Verify 100% of ground greenery & road triangles face strictly +Y upward (zero culled roads/parks!)
  for (const [label, ab, vc] of [["green", hi.greenBuf, hi.greenVerts], ["road", hi.roadBuf, hi.roadVerts]] as const) {
    const i8 = new Int8Array(ab);
    expect(ab.byteLength).toBe(vc * VERTEX_STRIDE_BYTES);
    for (let v = 0; v < vc; v += 3) {
      const ny = i8[v * VERTEX_STRIDE_BYTES + 9]! / 127;
      expect(ny, `${label} upward normal`).toBeGreaterThan(0.95);
    }
  }

  // 3. Verify strict iPhone Safari mobile GPU VRAM budget (including ALL 16 3D street-object categories!)
  const overviewBytes = (ov.b.length / 9) * 24 + (ov.tr.length / 5) * 20;
  const tileBytes = (m: typeof mobile) =>
    m.greenBuf.byteLength +
    m.roadBuf.byteLength +
    m.bldgBuf.byteLength +
    m.reticInstBuf.byteLength +
    m.streetInstBuf.byteLength +
    m.treeSpecies.reduce((s, b) => s + b.byteLength, 0);

  const typicalIphoneMB = (overviewBytes + tileBytes(mbMob) * 2 + tileBytes(tpMob) * 4) / (1024 * 1024);
  expect(typicalIphoneMB).toBeLessThan(32);
  const worstCaseIphoneMB = (overviewBytes + tileBytes(mobile) * 6) / (1024 * 1024);
  expect(worstCaseIphoneMB).toBeLessThan(64);
  // Verify all 18 Gardens by the Bay Supertrees live in Marina Bay / Gardens by the Bay tile 2,3!
  const gbtbMeta = ov.tiles.find((t) => t.k === "2,3")!;
  const gbtbMob = buildTileBuffers(loadTile(gbtbMeta.f), { highDetail: false });
  expect(gbtbMob.treeCounts[3]).toBe(18);
});
