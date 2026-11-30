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
