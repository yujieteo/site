import { expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

test("a failed rebuild preserves the last preview and unrelated directories", () => {
  const dir = mkdtempSync(join(tmpdir(), "site-build-"));
  try {
    const posts = join(dir, "posts");
    const source = join(posts, "example");
    const preview = join(dir, "preview");
    const build = (out: string) => Bun.spawnSync([process.execPath, "src/build.ts", "--posts", posts, "--out", out]);
    mkdirSync(source, { recursive: true });
    const text = ["---", "title: Example", "date: 2026-01-01", "summary: Example post", "---", "## Introduction", "Example body", ""].join("\r\n");
    const postFile = join(source, "post.md");
    writeFileSync(postFile, text);
    expect(build(source).exitCode).toBe(1);
    expect(readFileSync(postFile, "utf8")).toBe(text);
    expect(build(preview).exitCode).toBe(0);
    const page = join(preview, "essays/example/index.html");
    const previous = readFileSync(page, "utf8");
    expect(previous).toContain("Example body");
    writeFileSync(postFile, text + "::figure kind=unknown\n");
    expect(build(preview).exitCode).toBe(1);
    expect(readFileSync(page, "utf8")).toBe(previous);
    expect(existsSync(join(preview, ".site-build"))).toBe(false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}, 30_000);

// Release checks on a full build of the site. The paths below are served by the server's own jobs, not built here:
// see etc/httpd.conf in the server repo.
const SERVER_PATHS = ["/reading.html", "/reading.txt", "/forecasters.html", "/forecasters.txt", "/forecasters.xml", "/feed.xml", "/feeds-manifest.json", "/edmw.xml",
  "/singapore-policy-actionables.html", "/singapore-policy-actionables.txt", "/singapore-policy-actionables.xml", "/contact.gpg", "/health.txt"];

test("the built site passes the release checks", () => {
  const out = mkdtempSync(join(tmpdir(), "site-release-"));
  try {
    const built = Bun.spawnSync([process.execPath, "src/build.ts", "--out", out]);
    expect(built.exitCode).toBe(0);
    const allPages = [...new Bun.Glob("**/*.html").scanSync(out)];
    const ids = new Map<string, Set<string>>();
    const html = new Map<string, string>();
    const problems: string[] = [];
    for (const page of allPages) {
      const text = readFileSync(join(out, page), "utf8");
      // Strict CSP (script-src 'self'; style-src 'self'): no inline styles, scripts or event handlers.
      if (/\sstyle\s*=/i.test(text)) problems.push(`${page}: inline style attribute violates strict CSP`);
      if (/<style[\s>]/i.test(text)) problems.push(`${page}: inline <style> block violates strict CSP`);
      if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(text)) problems.push(`${page}: inline <script> violates strict CSP`);
      if (/\son[a-z]+\s*=/i.test(text)) problems.push(`${page}: inline event handler violates strict CSP`);
      if (!/<meta name="viewport" content="[^"]+">/i.test(text)) problems.push(`${page}: missing viewport meta`);
      if (!/<meta name="description" content="[^"]+">/i.test(text)) problems.push(`${page}: missing description meta`);
      if (/\[\^\w+\]/.test(text)) problems.push(`${page}: unresolved footnote marker`);
      if (/::figure\s+kind=/.test(text)) problems.push(`${page}: unexpanded ::figure directive`);
      for (const m of text.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
        if (!/rel="[^"]*noopener/i.test(m[0])) problems.push(`${page}: target="_blank" link missing rel="noopener"`);
      }
      for (const m of text.matchAll(/<button\b[^>]*>/gi)) {
        if (!/\btype=/i.test(m[0])) problems.push(`${page}: <button> missing explicit type attribute`);
      }
      for (const m of text.matchAll(/<img\b[^>]*>/gi)) {
        if (!/\balt=/i.test(m[0])) problems.push(`${page}: <img> missing alt attribute`);
      }
      if (/\ssrc="http:\/\//i.test(text)) problems.push(`${page}: mixed-content http:// src`);
      if (page.startsWith("errdocs/")) continue;
      html.set(page, text);
      const pageIds = new Set<string>();
      for (const m of text.matchAll(/\sid="([^"]+)"/g)) {
        const id = m[1] ?? "";
        if (pageIds.has(id)) problems.push(`${page}: duplicate id "${id}"`);
        pageIds.add(id);
      }
      ids.set(page, pageIds);
    }
    for (const [page, text] of html) {
      if ((text.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push(`${page}: needs exactly one h1`);
      if (!/<html lang="[a-z]/.test(text)) problems.push(`${page}: no lang`);
      if (!/<title>[^<]+<\/title>/.test(text)) problems.push(`${page}: no title`);
      const isSplitSection = text.includes('<p class="meta muted">Part of <a href=');
      const headingHtml = text
        .replace(/<section class="summary"[\s\S]*?<\/section>/g, "")
        .replace(/<nav class="toc"[\s\S]*?<\/nav>/g, "");
      let prevHeading = 0;
      for (const m of headingHtml.matchAll(/<h([1-6])[\s>]/g)) {
        const level = Number(m[1]);
        if (prevHeading > 0 && level > prevHeading + 1 && !(isSplitSection && prevHeading === 1 && level === 3)) {
          problems.push(`${page}: skipped heading level h${prevHeading} -> h${level}`);
        }
        prevHeading = level;
      }
      for (const m of text.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
        const link = (m[1] ?? "").replaceAll("&amp;", "&");
        if (/^(?:[a-z]+:|\/\/)/i.test(link)) continue;
        const [path = "", fragment] = link.split("#");
        const base = `/${page}`.replace(/[^/]*$/, "");
        const target = path === "" ? `/${page}` : new URL(path, `https://site${base}`).pathname;
        if (target === "/f" || target.startsWith("/f/")) {
          problems.push(`${page}: private /f/ leak in link ${link}`);
          continue;
        }
        if (SERVER_PATHS.includes(target)) continue;
        const file = target.endsWith("/") ? `${target}index.html` : target;
        if (!existsSync(join(out, decodeURIComponent(file)))) {
          problems.push(`${page}: broken link ${link}`);
          continue;
        }
        if (fragment && file.endsWith(".html") && !ids.get(file.slice(1))?.has(decodeURIComponent(fragment))) problems.push(`${page}: no id for ${link}`);
      }
    }
    // Verify definitions.ts's entry selector matches every built subject page of definitions-that-make-theorems-easy.
    const defsScript = readFileSync(join(import.meta.dir, "..", "src/kit/entry/definitions.ts"), "utf8");
    const entryTag = defsScript.match(/querySelectorAll\("article (h[1-6])"\)/)?.[1];
    if (!entryTag) {
      problems.push("definitions.ts: missing article heading selector for loading entries");
    } else {
      const index = JSON.parse(readFileSync(join(out, "essays/definitions-that-make-theorems-easy/data/entries.json"), "utf8")) as {
        subjects: [string, string][];
        entries: [number, ...unknown[]][];
      };
      const expectedCounts = new Map<number, number>();
      for (const entry of index.entries) expectedCounts.set(entry[0], (expectedCounts.get(entry[0]) ?? 0) + 1);
      const headingPattern = new RegExp(`<${entryTag}[\\s>]`, "g");
      index.subjects.forEach(([subjectSlug], subjectIndex) => {
        const subjectHtml = html.get(`essays/definitions-that-make-theorems-easy/${subjectSlug}/index.html`) ?? "";
        const articleHtml = subjectHtml.match(/<article>([\s\S]*?)<\/article>/)?.[1] ?? "";
        const actual = (articleHtml.match(headingPattern) ?? []).length;
        const expected = expectedCounts.get(subjectIndex) ?? 0;
        if (actual !== expected) {
          problems.push(`definitions-that-make-theorems-easy/${subjectSlug}: found ${actual} <${entryTag}> headings, expected ${expected}`);
        }
      });
    }
    // Verify gzip-static siblings exist for key assets and decompress identically.
    for (const rel of ["style.css", "api/manifest.json", "index.html"]) {
      const gzPath = join(out, `${rel}.gz`);
      if (!existsSync(gzPath)) {
        problems.push(`${rel}: missing gzip-static sibling ${rel}.gz`);
      } else {
        const raw = readFileSync(join(out, rel));
        const unzipped = gunzipSync(readFileSync(gzPath));
        if (!unzipped.equals(raw)) problems.push(`${rel}.gz: decompressed bytes differ from ${rel}`);
      }
    }

    // Verify total built size stays safely under server/sbin/deploy-only's extracted-size cap (85% headroom).
    const sumBytes = (dir: string): number => {
      let total = 0;
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, entry.name);
        total += entry.isDirectory() ? sumBytes(p) : statSync(p).size;
      }
      return total;
    };
    const root = join(import.meta.dir, "..");
    const serverDeploy = join(root, "..", "server", "sbin", "deploy-only");
    let deployCapBytes = 512 * 1024 * 1024;
    if (existsSync(serverDeploy)) {
      const m = /-gt\s+(\d+)/.exec(readFileSync(serverDeploy, "utf8"));
      if (m?.[1]) deployCapBytes = Number(m[1]) * 1024;
    }
    const builtBytes = sumBytes(out);
    if (builtBytes > deployCapBytes * 0.85) {
      problems.push(`built site is ${(builtBytes / 1048576).toFixed(1)} MiB, exceeding 85% of deploy-only's ${(deployCapBytes / 1048576).toFixed(0)} MiB cap`);
    }

    // When the sibling server repo is present, verify httpd.conf stays aligned with SERVER_PATHS and gzip-static.
    const serverHttpd = join(root, "..", "server", "etc", "httpd.conf");
    if (existsSync(serverHttpd)) {
      const httpd = readFileSync(serverHttpd, "utf8");
      if (!/^\s*gzip-static\b/m.test(httpd)) problems.push("server/etc/httpd.conf: missing gzip-static directive");
      for (const sp of SERVER_PATHS) {
        if (!httpd.includes(`"${sp}"`)) problems.push(`server/etc/httpd.conf: missing location for SERVER_PATHS entry ${sp}`);
      }
    }

    expect(problems).toEqual([]);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}, 60_000);

test("number columns line up on the right, and only number columns", async () => {
  const { markTables } = await import("../src/pages.ts");
  const table = "<table><thead><tr><th>Good</th><th>Miss</th><th>Lag</th><th>Month</th></tr></thead><tbody>" +
    "<tr><td>Eggs</td><td>2.49% → 2.25%</td><td>9 months</td><td>2026-12</td></tr><tr><td>Rice</td><td>S$1,404</td><td></td><td>2027-01</td></tr></tbody></table>";
  expect(markTables(table)).toBe("<table tabindex=\"0\"><thead><tr><th>Good</th><th class=\"num\">Miss</th><th>Lag</th><th>Month</th></tr></thead><tbody>" +
    "<tr><td>Eggs</td><td class=\"num\">2.49% → 2.25%</td><td>9 months</td><td>2026-12</td></tr><tr><td>Rice</td><td class=\"num\">S$1,404</td><td></td><td>2027-01</td></tr></tbody></table>");
  const call = "The CPI for bread in 2026-12 will be between 103.5 and 106.0.";
  expect(markTables(`<table><tr><th>Call</th><th>Outcome</th></tr><tr><td>${call}</td><td>open</td></tr></table>`))
    .toBe(`<table tabindex="0"><tr><th class="long">Call</th><th>Outcome</th></tr><tr><td class="long">${call}</td><td>open</td></tr></table>`);
});

test("a section file that would overwrite a table stops the build", async () => {
  const { checkApiPaths } = await import("../src/api.ts");
  const post = { slug: "tampines-food" } as Parameters<typeof checkApiPaths>[0][number]["post"];
  const table = { path: "api/tampines-food/places.txt" } as Parameters<typeof checkApiPaths>[1][number];
  const part = (file: string) => ({ file, label: file, depth: 2 as const, text: "" });
  expect(() => checkApiPaths([{ post, asOf: "2026-11-25", parts: [part("places.txt")] }], [table])).toThrow("is also a table");
  expect(() => checkApiPaths([{ post, asOf: "2026-11-25", parts: [part("menus.txt")] }], [table])).not.toThrow();
});

test("a good with no good-deal price has an empty cell and is never a good deal", async () => {
  const { deals, priceRows } = await import("../src/notes.ts");
  const diesel = priceRows().find((row) => row.id === "diesel-per-litre");
  expect(diesel?.deal).toBeNull();
  const note = { id: "diesel-per-litre", points: 0, text: "Diesel", fields: { price: "0.01", shop: "Shop", date: "2026-11-25", url: "https://example.invalid/" } };
  expect(deals([note], "2026-11-25")[0]?.good).toBe(false);
});

test("bundled hanabi-tutor stays in portable mode for strict CSP", async () => {
  const modeFile = join(import.meta.dir, "..", "static", "public", "hanabi", "engine-mode.js");
  expect(readFileSync(modeFile, "utf8")).toContain('export const engineMode = "portable";');
  const mod = (await import(modeFile)) as { engineMode?: unknown };
  expect(mod.engineMode).toBe("portable");
});

test("parsePost rejects invalid slugs, dates, unknown keys, YAML lists and bad flags", async () => {
  const { parsePost } = await import("../src/post.ts");
  const valid = "---\ntitle: Good\ndate: 2026-11-29\nsummary: One line.\n---\nBody\n";
  expect(parsePost("good-slug", valid).date).toBe("2026-11-29");
  expect(() => parsePost("Bad_Slug", valid)).toThrow("slug");
  expect(() => parsePost("bad-date", valid.replace("2026-11-29", "2026-02-30"))).toThrow("real YYYY-MM-DD");
  expect(() => parsePost("bad-date-fmt", valid.replace("2026-11-29", "Nov 29, 2026"))).toThrow("real YYYY-MM-DD");
  expect(() => parsePost("unknown-key", valid.replace("summary:", "tags: math\nsummary:"))).toThrow('unknown front matter key "tags"');
  expect(() => parsePost("yaml-list", "---\ntitle: Bad\ndate: 2026-11-29\nsummary:\n  - item\n---\nBody\n")).toThrow("malformed front matter line");
  expect(() => parsePost("bad-split", valid.replace("summary:", "split: yes\nsummary:"))).toThrow("split must be true or false");
});

test("owned client scripts do not emit inline style attributes or inject style/script tags", () => {
  const root = join(import.meta.dir, "..");
  const files = [
    ...[...new Bun.Glob("src/**/*.ts").scanSync(root)],
    ...[...new Bun.Glob("static/public/**/*.js").scanSync(root)].filter((f) => !f.startsWith("static/public/hanabi/")),
  ];
  const problems: string[] = [];
  for (const file of files) {
    const text = readFileSync(join(root, file), "utf8");
    if (/createElement\s*\(\s*["'`]\s*(?:style|script)\s*["'`]\s*\)/.test(text)) problems.push(`${file}: injects <style> or <script>`);
    if (/<[a-z][^>]*\sstyle\s*=\s*["'`]/i.test(text)) problems.push(`${file}: embeds inline style attribute in HTML string`);
  }
  expect(problems).toEqual([]);
});

test("scripts/deploy.sh probes every listed top-level page and static app", () => {
  const root = join(import.meta.dir, "..");
  const deploy = readFileSync(join(root, "scripts/deploy.sh"), "utf8");
  const probed = new Set((deploy.match(/^pages=\(([^)]+)\)/m)?.[1] ?? "").trim().split(/\s+/));
  const pagesTs = readFileSync(join(root, "src/pages.ts"), "utf8");
  const pagesBlock = pagesTs.match(/const PAGES:[\s\S]*?\n\];/)?.[0] ?? "";
  const listed = [...pagesBlock.matchAll(/href:\s*"(\/[^"]+\/)"/g)].map((m) => m[1] ?? "");
  const staticApps = [...new Bun.Glob("static/public/*/index.html").scanSync(root)].map((p) => `/${p.split("/")[2]}/`);
  const missing = [...new Set([...listed, ...staticApps])].filter((path) => !probed.has(path));
  expect(missing).toEqual([]);
});

test("source and content files contain no local machine or agent session paths", () => {
  const root = join(import.meta.dir, "..");
  const pattern = /(?:\/private\/tmp\/claude-[^\s"'`]+|claude\.ai\/code\/session_[^\s"'`]+|(?<![a-zA-Z0-9.-])\/Users\/[a-zA-Z0-9_-]+\/|(?<![a-zA-Z0-9.-])\/home\/[a-zA-Z0-9_-]+\/)/g;
  const leaks: string[] = [];
  for (const dir of ["src", "posts", "scripts", "prompts", "notes", "research"]) {
    for (const file of new Bun.Glob(`${dir}/**/*`).scanSync(root)) {
      if (/\.(?:wasm|woff2|gz|png|jpg|jpeg|webp|pdf|xlsx|zip|json|jsonl|pyc)$/.test(file) || file.includes("__pycache__")) continue;
      let text: string;
      try {
        text = readFileSync(join(root, file), "utf8");
      } catch {
        continue;
      }
      for (const m of text.matchAll(pattern)) {
        const before = text.slice(Math.max(0, m.index - 50), m.index);
        if (/https?:\/\/[^\s]*$/.test(before)) continue;
        leaks.push(`${file}: ${m[0]}`);
      }
    }
  }
  expect(leaks).toEqual([]);
});

test("src/api.ts FIGURE_DATA paths exist on disk", () => {
  const root = join(import.meta.dir, "..");
  const apiSrc = readFileSync(join(root, "src/api.ts"), "utf8");
  const block = apiSrc.match(/const FIGURE_DATA:[\s\S]*?\n\};/)?.[0] ?? "";
  const paths = [...block.matchAll(/"((?:src|notes)\/[^"]+)"/g)].map((m) => m[1] ?? "");
  expect(paths.length).toBeGreaterThan(0);
  expect(paths.filter((p) => !existsSync(join(root, p)))).toEqual([]);
});

test("post-build check-leaks catches synthetic /f/ leaks and broken internal links", async () => {
  const { checkBuiltSite } = await import("../scripts/check-leaks.ts");
  const dir = mkdtempSync(join(tmpdir(), "site-leak-test-"));
  try {
    writeFileSync(join(dir, "index.html"), '<!doctype html><html lang="en"><body><a href="/">Home</a><a href="https://teoyujie.org/forecasters.txt">Forecasters</a></body></html>');
    writeFileSync(join(dir, "robots.txt"), "User-agent: *\nAllow: /\n");
    writeFileSync(join(dir, "sitemap.xml"), '<urlset><url><loc>https://teoyujie.org/</loc></url></urlset>');
    expect(checkBuiltSite(dir).problems).toEqual([]);

    // Synthetic /f/ leaks in HTML, robots.txt, and sitemap.xml plus a broken internal link.
    writeFileSync(join(dir, "index.html"), '<!doctype html><html lang="en"><body><a href="/f/deadbeef/secret.pdf">Secret</a><a href="/missing/">Missing</a></body></html>');
    writeFileSync(join(dir, "robots.txt"), "User-agent: *\nDisallow: /f/\n");
    writeFileSync(join(dir, "sitemap.xml"), '<urlset><url><loc>https://teoyujie.org/f/deadbeef/</loc></url></urlset>');
    const res = checkBuiltSite(dir);
    expect(res.problems.some((p) => p.includes("index.html") && p.includes("/f/"))).toBe(true);
    expect(res.problems.some((p) => p.includes("robots.txt") && p.includes("/f/"))).toBe(true);
    expect(res.problems.some((p) => p.includes("sitemap.xml") && p.includes("/f/"))).toBe(true);
    expect(res.problems.some((p) => p.includes("broken internal link /missing/"))).toBe(true);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}, 30_000);
