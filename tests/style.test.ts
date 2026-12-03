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
