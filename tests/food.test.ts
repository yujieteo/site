import { describe, expect, test } from "bun:test";
import { countLine, findRows, foodFigure, listRows, mapSvg, markers, pickHtml, spreadSvg } from "../src/kit/food.ts";

describe("food helpers", () => {
  test("listRows sorts by cuisine, rating, and cost with headings and pagination", () => {
    const byCuisine = listRows({ sort: "cuisine", group: "meal", cuisine: "all", shown: 10 });
    expect(byCuisine.total).toBeGreaterThan(10);
    expect(byCuisine.html).toContain('<li class="food-group">');
    expect(byCuisine.html).toContain("food-item");
    expect(byCuisine.html).not.toContain(' style="');

    const byRating = listRows({ sort: "rating", group: "meal", cuisine: "all", shown: 15 });
    expect(byRating.total).toBe(byCuisine.total);
    expect(byRating.html).toContain("Google ratings");

    const byCost = listRows({ sort: "cost", group: "meal", cuisine: "all", shown: 10 });
    expect(byCost.total).toBe(byCuisine.total);
    expect(byCost.html).not.toContain('<li class="food-group">');

    const filtered = listRows({ sort: "cuisine", group: "drink", cuisine: "all", shown: 50 });
    expect(filtered.total).toBeGreaterThan(0);
    expect(filtered.total).toBeLessThan(byCuisine.total);
  });

  test("findRows filters by words, kind, cuisine, and budget", () => {
    const all = findRows({ words: "", kind: "all", budget: 0, cuisine: "all", shown: 20 });
    const budgeted = findRows({ words: "", kind: "all", budget: 5, cuisine: "all", shown: 50 });
    const hawkers = findRows({ words: "", kind: "h", budget: 0, cuisine: "all", shown: 20 });
    const empty = findRows({ words: "zzzz-no-match", kind: "all", budget: 0, cuisine: "all", shown: 20 });

    expect(all.total).toBeGreaterThan(hawkers.total);
    expect(budgeted.total).toBeGreaterThan(0);
    expect(budgeted.total).toBeLessThan(all.total);
    expect(budgeted.html).not.toContain("No menu checked");
    expect(empty.total).toBe(0);
    expect(empty.html).toBe("");
  });

  test("countLine handles zero, partial, and complete counts", () => {
    expect(countLine(30, 0)).toContain("Nothing matches");
    expect(countLine(30, 50)).toBe("Showing 30 of 50.");
    expect(countLine(30, 12)).toBe("Showing 12 of 12.");
  });

  test("spreadSvg and mapSvg emit valid SVG without inline style attributes", () => {
    const spread = spreadSvg(640);
    expect(spread).toStartWith("<svg ");
    expect(spread).toEndWith("</svg>");
    expect(spread).toContain("Hawker meals:");
    expect(spread).toContain("Snacks and desserts:");
    expect(spread).not.toContain(' style="');

    const placeholder = mapSvg(640, "all", "all", false);
    expect(placeholder).toStartWith("<svg ");
    expect(placeholder).toContain('fill="var(--chip)"');

    const fullAll = mapSvg(640, "all", "all", true);
    expect(fullAll).toContain('role="group"');
    expect(fullAll).toContain("Zoom to Central");
    expect(fullAll).not.toContain(' style="');

    const zoomed = mapSvg(640, "central", "h", true);
    expect(zoomed).toContain("MRT");
    expect(zoomed).not.toContain("Zoom to Central");
  });

  test("markers and pickHtml group places deterministically", () => {
    const areaMarkers = markers(640, "all", "all");
    expect(areaMarkers.length).toBe(5);
    expect(areaMarkers.every((m) => m.area !== "" && m.points.length > 0)).toBe(true);

    const centralMarkers = markers(640, "central", "all");
    expect(centralMarkers.length).toBeGreaterThan(0);
    expect(centralMarkers.every((m) => m.area === "")).toBe(true);

    const html = pickHtml(centralMarkers[0]!);
    expect(html).toContain('<ul class="food-picks">');
    expect(html).toContain("google.com/maps/search/");
  });

  test("foodFigure renders all supported views and rejects unknown views", () => {
    for (const view of ["list", "spread", "map", "cuisine", "find", "backed"]) {
      const html = foodFigure(view, `f-${view}`, 640);
      expect(html.length).toBeGreaterThan(50);
      expect(html).not.toContain(' style="');
    }
    expect(() => foodFigure("unknown", "f-bad", 640)).toThrow('unknown food view "unknown"');
  });
});
