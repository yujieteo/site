import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic Kowalski design-system invariants from static/kowalski.css:
// 1. Light-only site: no prefers-color-scheme media queries.
// 2. Strong ease-out only: no ease-in / ease-in-out and no bare ease-out (use var(--ease-out)).
// 3. UI animations and transitions stay at or under 300 ms.
// 4. :hover styles live only inside @media (hover: hover) and (pointer: fine).
export function checkCss(name: string, raw: string): string[] {
  const css = raw.replace(/\/\*[\s\S]*?\*\//g, "");
  const problems: string[] = [];
  if (/prefers-color-scheme/.test(css)) problems.push(`${name}: prefers-color-scheme is forbidden (site is light-only)`);
  if (/\bease-in(?:-out)?\b/.test(css)) problems.push(`${name}: ease-in / ease-in-out is forbidden on UI`);
  if (/(?<![-\w])ease-out\b/.test(css)) problems.push(`${name}: bare ease-out is forbidden (use var(--ease-out))`);
  for (const m of css.matchAll(/(?:transition(?:-duration)?|animation(?:-duration)?)\s*:[^;{}]+/g)) {
    for (const d of m[0].matchAll(/(\d+(?:\.\d+)?)(ms|s)\b/g)) {
      const ms = d[2] === "s" ? Number(d[1]) * 1000 : Number(d[1]);
      if (ms > 300) problems.push(`${name}: duration ${ms}ms exceeds 300ms UI limit`);
    }
  }
  let depth = 0;
  let hoverGuardDepth = -1;
  let buf = "";
  for (let i = 0; i < css.length; i++) {
    const ch = css[i] ?? "";
    if (ch === "{") {
      const header = buf.trim();
      depth++;
      if (/^@media\b/i.test(header) && /\(hover:\s*hover\)/.test(header) && /\(pointer:\s*fine\)/.test(header)) {
        hoverGuardDepth = depth;
      } else if (/:hover\b/.test(header) && hoverGuardDepth < 0) {
        problems.push(`${name}: unguarded :hover outside @media (hover: hover) and (pointer: fine): ${header.slice(0, 60)}`);
      }
      buf = "";
    } else if (ch === "}") {
      if (depth === hoverGuardDepth) hoverGuardDepth = -1;
      depth = Math.max(0, depth - 1);
      buf = "";
    } else if (ch === ";") {
      buf = "";
    } else {
      buf += ch;
    }
  }
  return problems;
}

test("owned CSS and constructed stylesheets uphold Kowalski design invariants", () => {
  const root = join(import.meta.dir, "..");
  const problems: string[] = [];
  const cssFiles = [
    "static/kowalski.css",
    "static/style.css",
    ...[...new Bun.Glob("static/public/*/*.css").scanSync(root)].filter((f) => !f.startsWith("static/public/hanabi/")),
  ];
  for (const file of cssFiles) {
    problems.push(...checkCss(file, readFileSync(join(root, file), "utf8")));
  }
  for (const entry of new Bun.Glob("src/kit/entry/*.ts").scanSync(root)) {
    const source = readFileSync(join(root, entry), "utf8");
    const match = /const RULES = `([\s\S]*?)`;/.exec(source);
    if (match?.[1]) problems.push(...checkCss(`${entry} (RULES)`, match[1]));
  }
  expect(problems).toEqual([]);
});

test("checkCss catches dark mode, bad easing, slow transitions and unguarded hover", () => {
  expect(checkCss("x", "@media (prefers-color-scheme: dark) { body { color: #fff; } }").length).toBe(1);
  expect(checkCss("x", ".a { transition: opacity 150ms ease-in; }").length).toBe(1);
  expect(checkCss("x", ".a { transition: opacity 150ms ease-out; }").length).toBe(1);
  expect(checkCss("x", ".a { transition: opacity 450ms var(--ease-out); }").length).toBe(1);
  expect(checkCss("x", ".a:hover { color: red; }").length).toBe(1);
  expect(checkCss("x", "@media (hover: hover) and (pointer: fine) { .a:hover { color: red; } } .b { transition: transform 150ms var(--ease-out); }")).toEqual([]);
});

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(a: string, b: string): number {
  const l1 = relativeLuminance(hexToRgb(a));
  const l2 = relativeLuminance(hexToRgb(b));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

test("kowalski.css text tokens meet WCAG contrast floors on every surface", () => {
  const css = readFileSync(join(import.meta.dir, "..", "static/kowalski.css"), "utf8");
  const token = (name: string): string => {
    const m = new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{3,6})\\b`).exec(css);
    if (!m?.[1]) throw new Error(`missing --${name} token in static/kowalski.css`);
    return m[1];
  };
  const ink = token("ink");
  const muted = token("muted");
  for (const surface of ["bg", "chip", "hover", "card"]) {
    const bg = token(surface);
    expect(contrastRatio(ink, bg), `--ink on --${surface}`).toBeGreaterThanOrEqual(7.0);
    expect(contrastRatio(muted, bg), `--muted on --${surface}`).toBeGreaterThanOrEqual(6.5);
  }
});
