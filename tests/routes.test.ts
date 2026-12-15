import { afterAll, beforeAll, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FEEDS } from "../src/tables.ts";

let buildA = "";
let buildB = "";

beforeAll(async () => {
  buildA = mkdtempSync(join(tmpdir(), "site-routes-a-"));
  buildB = mkdtempSync(join(tmpdir(), "site-routes-b-"));
  await Promise.all([buildInto(buildA), buildInto(buildB)]);
}, 60_000);

afterAll(() => {
  if (buildA) rmSync(buildA, { recursive: true, force: true });
  if (buildB) rmSync(buildB, { recursive: true, force: true });
}, 30_000);

interface RouteBaseline {
  pages: string[];
  posts: string[];
  sections: string[];
  tables: string[];
  live_tables: string[];
}

function sha256(file: string): string {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

async function buildInto(out: string): Promise<void> {
  const proc = Bun.spawn([process.execPath, "src/build.ts", "--out", out], { stdout: "pipe", stderr: "pipe" });
  const [exitCode, stdout, stderr] = await Promise.all([
    proc.exited,
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
  ]);
  if (exitCode !== 0) {
    throw new Error(`build failed: ${stderr || stdout}`);
  }
}

function routeToFile(out: string, route: string): string {
  const rel = route.startsWith("/") ? route.slice(1) : route;
  return route.endsWith("/") ? join(out, rel, "index.html") : join(out, rel);
}

function collectRoutes(out: string): RouteBaseline {
  const manifest = JSON.parse(readFileSync(join(out, "api/manifest.json"), "utf8")) as {
    files: { path: string; format: string }[];
  };
  const dp = JSON.parse(readFileSync(join(out, "api/datapackage.json"), "utf8")) as {
    resources: { name: string; path: string }[];
  };
  const slugs = readdirSync(join(out, "essays"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const pages = [
    "/",
    "/api/",
    "/api/datapackage.json",
    "/api/manifest.json",
    "/api/notes.txt",
    "/atom.xml",
    "/calls/",
    "/deals/",
    "/hanabi/",
    "/llms.txt",
    "/minute-cryptic/",
    "/ordinary-life-lab/",
    "/robots.txt",
    "/singapore-city-agent/",
    "/singapore-errands/",
    "/sitemap.xml",
    "/speed-read/",
    "/tampines-errands/",
    "/wordle-solver/",
  ].filter((route) => existsSync(routeToFile(out, route))).sort();

  const posts: string[] = [];
  const htmlSections: string[] = [];
  for (const slug of slugs) {
    for (const candidate of [
      `/essays/${slug}/`,
      `/essays/${slug}/index.md`,
      `/api/${slug}/index.txt`,
      `/api/${slug}/whole-post.txt`,
    ]) {
      if (existsSync(routeToFile(out, candidate))) posts.push(candidate);
    }
    for (const entry of readdirSync(join(out, "essays", slug), { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name === "data") continue;
      if (existsSync(join("posts", slug, "papers", `${entry.name}.md`))) continue;
      htmlSections.push(`/essays/${slug}/${entry.name}/`);
    }
  }
  posts.sort();

  const apiH2Sections = manifest.files
    .filter((f) => f.format === "text; Markdown section" && !f.path.endsWith("/whole-post.txt") && !f.path.includes("--"))
    .map((f) => f.path);

  const sections = [...htmlSections, ...apiH2Sections].sort();
  const tables = dp.resources
    .filter((r) => !r.path.startsWith("http"))
    .map((r) => `/api/${r.path}`)
    .sort();
  const live_tables = FEEDS.map((f) => f.path).sort();

  return { pages, posts, sections, tables, live_tables };
}

function checkAppendOnlyRoutes(baseline: RouteBaseline, live: RouteBaseline): string[] {
  const problems: string[] = [];
  for (const group of ["pages", "posts", "sections", "tables", "live_tables"] as const) {
    const liveSet = new Set(live[group]);
    for (const route of baseline[group]) {
      if (!liveSet.has(route)) problems.push(`${group}: removed or renamed route ${route}`);
    }
  }
  return problems;
}

test("append-only URI/route baseline is preserved and tracked on a fresh build", () => {
  const baseline = JSON.parse(readFileSync(join(import.meta.dir, "routes-baseline.json"), "utf8")) as RouteBaseline;
  const live = collectRoutes(buildA);
  expect(checkAppendOnlyRoutes(baseline, live)).toEqual([]);
  // Also ensure every current route is recorded in the baseline.
  expect(live).toEqual(baseline);
  // And verify every non-remote baseline route exists as a built file.
  for (const group of ["pages", "posts", "sections", "tables"] as const) {
    for (const route of baseline[group]) {
      expect(existsSync(routeToFile(buildA, route)), `missing built file for ${route}`).toBe(true);
    }
  }
});

test("append-only route check catches deletions and renames while allowing additions", () => {
  const base: RouteBaseline = {
    pages: ["/", "/atom.xml"],
    posts: ["/essays/a/"],
    sections: ["/api/a/intro.txt"],
    tables: ["/api/prices.txt"],
    live_tables: ["https://teoyujie.org/reading.txt"],
  };
  const added: RouteBaseline = {
    pages: ["/", "/atom.xml", "/sitemap.xml"],
    posts: ["/essays/a/", "/essays/b/"],
    sections: ["/api/a/intro.txt", "/api/b/intro.txt"],
    tables: ["/api/prices.txt", "/api/deals.txt"],
    live_tables: ["https://teoyujie.org/reading.txt"],
  };
  expect(checkAppendOnlyRoutes(base, added)).toEqual([]);
  expect(checkAppendOnlyRoutes(base, { ...base, posts: ["/essays/renamed/"] }).length).toBeGreaterThan(0);
  expect(checkAppendOnlyRoutes(base, { ...base, sections: [] }).length).toBeGreaterThan(0);
  expect(checkAppendOnlyRoutes(base, { ...base, tables: [] }).length).toBeGreaterThan(0);
});

test("two clean builds of the same checkout yield identical manifest and machine-interface hashes", () => {
  for (const rel of ["api/manifest.json", "api/datapackage.json", "atom.xml", "sitemap.xml", "llms.txt"]) {
    expect(sha256(join(buildA, rel)), rel).toBe(sha256(join(buildB, rel)));
  }
});

test("cold-URL discovery works from / and deep essays without knowing /llms.txt", () => {
  const home = readFileSync(join(buildA, "index.html"), "utf8");
  expect(home).toContain('<link rel="canonical" href="https://teoyujie.org/">');
  expect(home).toContain('<link rel="alternate" type="application/atom+xml" title="Posts" href="/atom.xml">');
  expect(home).toContain('<link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml">');
  expect(home).toContain('<link rel="describedby" type="application/json" title="Data Package" href="/api/datapackage.json">');

  const sgFood = readFileSync(join(buildA, "essays/singapore-food/index.html"), "utf8");
  expect(sgFood).toContain('<link rel="canonical" href="https://teoyujie.org/essays/singapore-food/">');
  expect(sgFood).toContain('<link rel="alternate" type="text/markdown" title="Plain text" href="/essays/singapore-food/index.md">');
  expect(sgFood).toContain('<link rel="alternate" type="text/plain" title="Section index" href="/api/singapore-food/index.txt">');
  expect(sgFood).toContain('<link rel="alternate" type="text/tab-separated-values" title="Singapore food places, ranked" href="/api/singapore-food/places.txt">');
  expect(sgFood).toContain("<noscript>");
  expect(sgFood).toContain('href="/api/singapore-food/places.txt"');
  expect(sgFood).toContain('href="/essays/singapore-food/data/ranked.json"');

  const robots = readFileSync(join(buildA, "robots.txt"), "utf8");
  expect(robots).toContain("Sitemap: https://teoyujie.org/sitemap.xml");
});
