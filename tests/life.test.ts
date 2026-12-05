import { describe, expect, test } from "bun:test";
import { adviceRows, checkRows, lifeFigure, lifeIds, lifeText, productRows, slug, useLifeNotes } from "../src/kit/life.ts";

describe("life helpers", () => {
  test("slug normalises names consistently", () => {
    expect(slug("Bills & Housing")).toBe("bills-housing");
    expect(slug("  Hen Eggs (Per 10)  ")).toBe("hen-eggs-per-10");
  });

  test("lifeFigure, row exporters, lifeIds, and lifeText produce deterministic output", () => {
    useLifeNotes({ checks: [], products: [], advice: [] });

    const html = lifeFigure("life-test");
    expect(html).toContain('<ol class="life-cats"');
    expect(html).toContain("life-spark");
    expect(html).toContain("life-cells");
    expect(html).toContain("life-months");
    expect(html).toContain("data-css=");
    expect(html).not.toContain(' style="');

    const products = productRows();
    const checks = checkRows();
    const advice = adviceRows();
    expect(products.length).toBeGreaterThan(100);
    expect(checks.length).toBeGreaterThan(20);
    expect(advice.length).toBeGreaterThan(20);

    const ids = lifeIds([]);
    expect(ids.products.size).toBeGreaterThan(50);
    expect(ids.checks.size).toBeGreaterThan(20);
    expect(ids.advice.size).toBe(12);

    const text = lifeText().join("\n");
    expect(text).toContain("### Food at home");
    expect(text).toContain("| Item | Cheapest | Dearest | Gap | Years it held |");
  });
});
