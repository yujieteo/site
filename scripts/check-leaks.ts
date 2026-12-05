#!/usr/bin/env bun
// Post-build privacy and link hygiene check.
// Fails if any private /f/ path leaks into sitemap.xml, feeds, robots.txt, JSON/text APIs,
// or public HTML pages, or if any internal link or #fragment target is broken.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const SERVER_PATHS = new Set([
  "/reading.html",
  "/reading.txt",
  "/forecasters.html",
  "/forecasters.txt",
  "/forecasters.xml",
  "/feed.xml",
  "/feeds-manifest.json",
  "/edmw.xml",
  "/singapore-policy-actionables.html",
  "/singapore-policy-actionables.txt",
  "/singapore-policy-actionables.xml",
  "/contact.gpg",
  "/health.txt",
]);

const TEXT_EXT = /\.(?:html|xml|json|txt|md|opml|js|css)$/i;
const STRICT_INDEX_FILES = new Set([
  "sitemap.xml",
  "atom.xml",
  "robots.txt",
  "llms.txt",
  "api/manifest.json",
  "api/datapackage.json",
]);

const STRICT_F_RE = /(?:https?:\/\/(?:www\.)?teoyujie\.org\/f|(?<![a-zA-Z0-9._-])\/f)(?:\/[^\s"'<>)\]]*)?(?=$|[\s"'<>)\]])/gi;
const ABS_SITE_F_RE = /https?:\/\/(?:www\.)?teoyujie\.org\/f(?:\/[^\s"'<>)\]]*)?(?=$|[\s"'<>)\]])/gi;
const ATTR_F_RE = /\b(?:href|src|action|data-href)\s*=\s*["']\s*(?:https?:\/\/(?:www\.)?teoyujie\.org)?\/f(?:\/[^"']*)?["']/gi;
const REL_F_SEGMENT_RE = /(?:^|[\s"'(\[=,:;>])\/f\/[a-zA-Z0-9._-]+/g;

export interface CheckResult {
  filesScanned: number;
  linksChecked: number;
  problems: string[];
}

export function checkBuiltSite(outDir: string): CheckResult {
  const problems: string[] = [];
  let filesScanned = 0;
  let linksChecked = 0;

  if (existsSync(join(outDir, "f"))) {
    problems.push("dist/f: private /f/ directory must not exist in built output");
  }

  const allFiles = [...new Bun.Glob("**/*").scanSync({ cwd: outDir, onlyFiles: true })].sort();
  const htmlFiles = new Map<string, string>();
  const ids = new Map<string, Set<string>>();

  for (const rel of allFiles) {
    if (!TEXT_EXT.test(rel)) continue;
    filesScanned++;
    const text = readFileSync(join(outDir, rel), "utf8");

    if (STRICT_INDEX_FILES.has(rel)) {
      for (const m of text.matchAll(STRICT_F_RE)) {
        problems.push(`${rel}: private /f/ leak (${m[0].trim()})`);
      }
    } else {
      for (const m of text.matchAll(ABS_SITE_F_RE)) {
        problems.push(`${rel}: private /f/ URL leak (${m[0]})`);
      }
      for (const m of text.matchAll(ATTR_F_RE)) {
        problems.push(`${rel}: private /f/ attribute leak (${m[0]})`);
      }
      for (const m of text.matchAll(REL_F_SEGMENT_RE)) {
        problems.push(`${rel}: private /f/ path leak (${m[0].trim()})`);
      }
    }

    if (rel.endsWith(".html")) {
      htmlFiles.set(rel, text);
      const pageIds = new Set<string>();
      for (const m of text.matchAll(/\sid="([^"]+)"/g)) {
        const id = m[1];
        if (id) pageIds.add(id);
      }
      ids.set(rel, pageIds);
    }
  }

  for (const [page, text] of htmlFiles) {
    for (const m of text.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const link = (m[1] ?? "").replaceAll("&amp;", "&");
      if (/^(?:[a-z]+:|\/\/)/i.test(link)) continue;
      linksChecked++;
      const [pathPart = "", fragment] = link.split("#");
      const base = `/${page}`.replace(/[^/]*$/, "");
      const target = pathPart === "" ? `/${page}` : new URL(pathPart, `https://teoyujie.org${base}`).pathname;
      if (target === "/f" || target.startsWith("/f/")) {
        problems.push(`${page}: private /f/ leak in link ${link}`);
        continue;
      }
      if (SERVER_PATHS.has(target)) continue;
      const file = target.endsWith("/") ? `${target}index.html` : target;
      const decoded = decodeURIComponent(file);
      if (!existsSync(join(outDir, decoded))) {
        problems.push(`${page}: broken internal link ${link}`);
        continue;
      }
      if (fragment && decoded.endsWith(".html") && !ids.get(decoded.slice(1))?.has(decodeURIComponent(fragment))) {
        problems.push(`${page}: missing anchor #${fragment} for ${link}`);
      }
    }
  }

  return { filesScanned, linksChecked, problems };
}

if (import.meta.main) {
  const outDir = Bun.argv[2];
  if (!outDir) {
    console.error("usage: bun scripts/check-leaks.ts <built-dir>");
    process.exit(2);
  }
  const res = checkBuiltSite(outDir);
  if (res.problems.length > 0) {
    for (const p of res.problems) console.error(`FAIL ${p}`);
    console.error(`check-leaks: ${res.problems.length} problem(s) found`);
    process.exit(1);
  }
  console.log(`check-leaks: ${res.filesScanned} files scanned, ${res.linksChecked} internal links checked, 0 /f/ leaks, 0 broken links`);
}
