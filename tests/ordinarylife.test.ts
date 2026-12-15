import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  DEFAULT_ABSTENTION_THRESHOLD,
  applySublation,
  computeCalibrationReport,
  createHegelLineage,
  createLedger,
  queryBiTemporal,
  runSpatialSimulation,
  validateScenarioPack,
} from "../src/kit/ordinarylife/engine/index.ts";
import { WORKBENCH_CSS } from "../src/kit/ordinarylife/ui/workbench.ts";
import { checkCss } from "./style.test.ts";

const DATA_DIR = join(import.meta.dir, "..", "static", "public", "ordinary-life-lab", "data");

test("ordinary-life-lab bundled manifest and packs validate with deterministic SHA-256 digests", () => {
  const manifest = JSON.parse(readFileSync(join(DATA_DIR, "manifest.json"), "utf8")) as {
    packs: { id: string; file: string; baselineSha256: string }[];
  };
  expect(manifest.packs.length).toBe(3);

  for (const entry of manifest.packs) {
    const raw = JSON.parse(readFileSync(join(DATA_DIR, entry.file), "utf8"));
    const checked = validateScenarioPack(raw);
    expect(checked.ok).toBe(true);
    if (!checked.ok) continue;

    const cal = computeCalibrationReport(checked.pack, DEFAULT_ABSTENTION_THRESHOLD);
    expect(cal.autoAcceptAccuracy).toBe(1);
    expect(cal.routedToHistorianCount).toBeGreaterThanOrEqual(2);

    const sim = runSpatialSimulation(checked.pack);
    expect(sim.sha256Digest).toBe(entry.baselineSha256);

    const h = applySublation(
      createHegelLineage(checked.pack),
      checked.pack,
      checked.pack.hegelArc.correctSublationId,
    );
    expect(h.monotonicCoverage).toBe(true);

    const ledger = createLedger(checked.pack);
    expect(queryBiTemporal(ledger, "2099-01-01", "2099-01-01").length).toBe(0);
  }
});

test("ordinary-life-lab adopted CSS obeys Kowalski design-system invariants", () => {
  expect(checkCss("ordinary-life-lab", WORKBENCH_CSS)).toEqual([]);
});
