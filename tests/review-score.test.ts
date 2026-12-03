import { expect, test } from "bun:test";
import { floorBand, reviewFloor } from "../src/kit/review-score.ts";

test("same rounded stars, different evidence", () => {
  const small = reviewFloor(4.8, 21, 1876)!;
  const large = reviewFloor(4.8, 22206, 1876)!;
  expect(small).toBeLessThan(large);
  expect(large).toBeLessThan(4.75);
  expect(reviewFloor(4.8, null, 1876)).toBeUndefined();
  expect(reviewFloor(1, 3, 1876)).toBe(1);
  expect(reviewFloor(4.8, 21, 1876, 4)!).toBeLessThan(small);
  expect(reviewFloor(4.8, 21, 1)!).toBeGreaterThan(small);
  expect(floorBand(large)).toBeLessThanOrEqual(large);
});

test("the least favourable endpoint distribution respects one-sided coverage", () => {
  for (const p of [0.1, 0.5, 0.9]) {
    let failure = 0;
    let choose = 1;
    for (let k = 0; k <= 20; k++) {
      const rounded = Math.round(10 * (1 + 4 * k / 20)) / 10;
      if (reviewFloor(rounded, 20, 10)! > 1 + 4 * p) failure += choose * p ** k * (1 - p) ** (20 - k);
      choose *= (20 - k) / (k + 1);
    }
    expect(failure).toBeLessThanOrEqual(0.05 / 10);
  }
});

import { rankCuisinePeers, type ReviewPeer } from "../src/kit/review-score.ts";

test("cuisine ranking excludes self, counts missing peers and balances the venue mix", () => {
  const make = (kind: string, stars?: number, cuisine = 1): ReviewPeer => ({
    kind, cuisine, named: 0, rating: stars ? { stars, reviews: 10000 } : undefined,
  });
  const rows = [make("r", 4.5), make("r", 4.9), make("h", 2), make("h"), make("h"), make("h"), make("h", 2, 2), make("r", 5, 0)];
  rankCuisinePeers(rows, 12116, 0, 1, 0);
  expect(rows[0]!.comparison).toEqual({ total: 5, rated: 2, wins: 1, losses: 1, adjusted: 23 });
  expect(rows[6]!.comparison).toBeUndefined();
  expect(rows[7]!.comparison).toBeUndefined();
  const before = rows[0]!.interval!;
  rankCuisinePeers(rows, 12116, 0, 1, 0.05);
  expect(rows[0]!.interval![0]).toBeLessThan(before[0]);
  expect(rows[0]!.interval![1]).toBeGreaterThan(before[1]);
});

test("reviewFloor rejects non-finite blockSize and family", () => {
  expect(reviewFloor(4.8, 500, 1000, Number.NaN)).toBeUndefined();
  expect(reviewFloor(4.8, 500, 1000, Number.POSITIVE_INFINITY)).toBeUndefined();
  expect(reviewFloor(4.8, 500, Number.NaN, 1)).toBeUndefined();
  expect(reviewFloor(4.8, 500, Number.POSITIVE_INFINITY, 1)).toBeUndefined();
});

test("observed-only mode keeps blockSize 1 and non-zero peer scores without extrapolating", () => {
  const make = (kind: string, stars?: number): ReviewPeer => ({
    kind, cuisine: 1, named: 0, rating: stars ? { stars, reviews: 10000 } : undefined,
  });
  const rows = [make("r", 4.5), make("r", 4.9), make("h", 2), make("h"), make("h"), make("h")];
  rankCuisinePeers(rows, 12116, 0, 1, 0, false);
  expect(rows[0]!.reviewScore).toBeGreaterThan(4);
  expect(rows[0]!.comparison).toEqual({ total: 5, rated: 2, wins: 1, losses: 1, adjusted: 20 });
});
