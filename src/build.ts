import { relative, resolve, sep } from "node:path";
import { cpSync, existsSync, mkdirSync, renameSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { apiPage, callsPage, dealsPage, errorPage, homePage, minuteCrypticPage, notFoundPage, ordinaryLifeLabPage, paperPage, postPage, readerPage, sectionPage, sgCityAgentPage, wordlePage } from "./pages.ts";
import { SITE, deals, loadNotes, notesGuide, today, type Note } from "./notes.ts";
import { POST_TABLES, postApi, sitemapXml, writeApi, writeManifest } from "./api.ts";
import { headCommit } from "./blame.ts";
import { checkBets, scoreBets } from "./bets.ts";
import { tables, type Table } from "./tables.ts";
import { figureKinds, figures, footnoteHtml, footnotes, headings, linkPapers, loadPapers, parsePost, textVersion, type Paper, type Post } from "./post.ts";
import { FIGURE_KINDS } from "./figures.ts";
import { useLifeNotes } from "./kit/life.ts";

function loadPosts(dir: string, drafts: boolean): Post[] {
  const posts: Post[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const slug = entry.name;
    const post = parsePost(slug, readFileSync(`${dir}/${slug}/post.md`, "utf8"));
    if (drafts || !post.draft) posts.push(post);
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

function renderBody(post: Post): { html: string; toc: ReturnType<typeof headings> } {
  const split = footnotes(post.source);
  const withFigures = figures(split.body, post.slug);
  const html = footnoteHtml(Bun.markdown.html(withFigures, { headings: { ids: true } }), split.notes);
  return { html, toc: headings(html) };
}

async function buildAssets(out: string): Promise<void> {
  cpSync("static/fonts", `${out}/fonts`, { recursive: true });
  cpSync("static/public", out, { recursive: true });
  // The comments hold the sources of the rules. They stay in static/ for people who edit the CSS; readers do not download them.
  const css = readFileSync("static/kowalski.css", "utf8") + readFileSync("static/style.css", "utf8");
  writeFileSync(`${out}/style.css`, css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*\n/g, "\n"));
  const entrypoints = ["src/kit/entry/kit.ts", "src/kit/entry/reader.ts", "src/kit/entry/wordle.ts", "src/kit/entry/sgcity.ts", "src/kit/entry/ordinarylife.ts", "src/kit/entry/cryptic.ts"];
  for (const kind of FIGURE_KINDS) entrypoints.push(`src/kit/entry/${kind}.ts`);
  const built = await Bun.build({ entrypoints, outdir: `${out}/kit`, root: "src/kit/entry", minify: true, splitting: true, target: "browser" });
  if (!built.success) throw new Error("the kit did not build");
  // Self-contained same-origin Web Worker (classic + iOS Safari compatible under strict CSP default-src 'self')
  const builtWorker = await Bun.build({
    entrypoints: ["src/kit/entry/sgcity-worker.ts"],
    outdir: `${out}/kit`,
    root: "src/kit/entry",
    minify: true,
    splitting: false,
    target: "browser",
  });
  if (!builtWorker.success) throw new Error("the sgcity worker did not build");
}

async function main(): Promise<void> {
  let drafts = false;
  let out = "dist";
  let postsDir = "posts";
  const args = Bun.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--drafts") drafts = true;
    else if (arg === "--out" || arg === "--posts") {
      const value = args[++i];
      if (!value || value.startsWith("--")) throw new Error(`${arg} needs a directory`);
      if (arg === "--out") out = value;
      else postsDir = value;
    } else throw new Error(`unknown option: ${arg}`);
  }
  const posts = loadPosts(postsDir, drafts);
  const outside = (from: string, to: string) => {
    const path = relative(resolve(from), resolve(to));
    return path === ".." || path.startsWith(`..${sep}`);
  };
  if (!outside(out, postsDir) || !outside(postsDir, out)) throw new Error("--out and --posts must be separate directories");
  if (existsSync(out) && readdirSync(out).length > 0) {
    const manifest = `${out}/api/manifest.json`;
    if (!existsSync(manifest) || JSON.parse(readFileSync(manifest, "utf8")).site !== SITE) {
      throw new Error(`refusing to clear ${out}: choose an empty directory or a previous site build`);
    }
  }
  mkdirSync(out, { recursive: true });
  const staging = `${out}/.site-build`;
  mkdirSync(staging);
  try {
    await renderSite(staging, postsDir, posts);
    for (const name of readdirSync(out)) {
      if (name !== ".site-build") rmSync(`${out}/${name}`, { recursive: true, force: true });
    }
    for (const name of readdirSync(staging)) renameSync(`${staging}/${name}`, `${out}/${name}`);
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
  console.log(`built ${posts.length} post(s) into ${out}`);
}

async function renderSite(out: string, postsDir: string, posts: Post[]): Promise<void> {
  await buildAssets(out);
  // The notes come first: the Singapore prices post draws its product checks, products and advice from them.
  const notes = loadNotes("notes", out);
  useLifeNotes({ checks: notes.checks ?? [], products: notes.products ?? [], advice: notes.advice ?? [] });
  const all = writeNotes(out, notes);
  const builtDay = headCommit().at.slice(0, 10);
  writeFileSync(`${out}/index.html`, homePage(posts));
  mkdirSync(`${out}/errdocs`, { recursive: true });
  writeFileSync(`${out}/errdocs/404.html`, notFoundPage());
  writeFileSync(`${out}/errdocs/err.html`, errorPage());
  mkdirSync(`${out}/speed-read`, { recursive: true });
  writeFileSync(`${out}/speed-read/index.html`, readerPage());
  mkdirSync(`${out}/wordle-solver`, { recursive: true });
  writeFileSync(`${out}/wordle-solver/index.html`, wordlePage());
  mkdirSync(`${out}/singapore-city-agent`, { recursive: true });
  writeFileSync(`${out}/singapore-city-agent/index.html`, sgCityAgentPage());
  mkdirSync(`${out}/ordinary-life-lab`, { recursive: true });
  writeFileSync(`${out}/ordinary-life-lab/index.html`, ordinaryLifeLabPage());
  mkdirSync(`${out}/minute-cryptic`, { recursive: true });
  writeFileSync(`${out}/minute-cryptic/index.html`, minuteCrypticPage());
  const sitemapEntries: { path: string; lastmod: string }[] = [
    { path: "/", lastmod: builtDay },
    { path: "/api/", lastmod: builtDay },
    { path: "/calls/", lastmod: builtDay },
    { path: "/deals/", lastmod: builtDay },
    { path: "/speed-read/", lastmod: builtDay },
    { path: "/wordle-solver/", lastmod: builtDay },
    { path: "/singapore-city-agent/", lastmod: builtDay },
    { path: "/ordinary-life-lab/", lastmod: builtDay },
    { path: "/minute-cryptic/", lastmod: builtDay },
    { path: "/hanabi/", lastmod: builtDay },
    { path: "/singapore-errands/", lastmod: builtDay },
    { path: "/tampines-errands/", lastmod: builtDay },
  ];
  const apis = posts.map((post) => {
    const papers = loadPapers(`${postsDir}/${post.slug}/papers`, post);
    post.source = linkPapers(post, papers);
    const tablesOf = all.filter((table) => POST_TABLES[post.slug]?.includes(table.name));
    const api = postApi(post, postsDir);
    const lastmod = api.asOf >= post.date ? api.asOf : post.date;
    const sectionIds = writePost(out, post, postsDir, tablesOf);
    sitemapEntries.push({ path: `/essays/${post.slug}/`, lastmod });
    for (const id of sectionIds) sitemapEntries.push({ path: `/essays/${post.slug}/${id}/`, lastmod });
    for (const paper of papers) {
      writePaper(out, post, paper);
      sitemapEntries.push({ path: `/essays/${post.slug}/${paper.slug}/`, lastmod });
    }
    // A post's data/ folder holds files its figures load, such as the index of a long list.
    if (existsSync(`${postsDir}/${post.slug}/data`)) cpSync(`${postsDir}/${post.slug}/data`, `${out}/essays/${post.slug}/data`, { recursive: true });
    return api;
  });
  writeApi(out, apis, all);
  writeFileSync(`${out}/api/index.html`, apiPage(apis, all));
  writeFileSync(`${out}/sitemap.xml`, sitemapXml(sitemapEntries));
  writeManifest(out, apis, all);
  writeGzipStatic(out);
}

const GZIP_EXT = /\.(?:html|css|js|json|txt|md|xml|svg|opml)$/i;
const GZIP_MIN_BYTES = 2048;

// Emit deterministic .gz siblings for OpenBSD httpd's `gzip-static` directive.
// Runs after writeManifest so /api/manifest.json only lists canonical uncompressed paths.
function writeGzipStatic(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) {
      writeGzipStatic(path);
      continue;
    }
    if (!entry.isFile() || !GZIP_EXT.test(entry.name) || existsSync(`${path}.gz`)) continue;
    if (statSync(path).size < GZIP_MIN_BYTES) continue;
    const raw = readFileSync(path);
    const gz = gzipSync(raw, { level: 6 });
    if (gz.length >= raw.length * 0.9) continue;
    // Zero RFC 1952 MTIME (bytes 4..7) and set OS byte (9) to 0xff (unknown) for cross-OS determinism.
    gz[4] = 0;
    gz[5] = 0;
    gz[6] = 0;
    gz[7] = 0;
    gz[9] = 0xff;
    writeFileSync(`${path}.gz`, gz);
  }
}

// The pages and tables drawn from the notes. The tables go to writeApi with the rest of the API.
function writeNotes(out: string, notes: Record<string, Note[]>): ReturnType<typeof tables> {
  const seen = deals(notes.prices ?? [], today());
  mkdirSync(`${out}/api`, { recursive: true });
  writeFileSync(`${out}/api/notes.txt`, notesGuide());
  mkdirSync(`${out}/deals`, { recursive: true });
  writeFileSync(`${out}/deals/index.html`, dealsPage(seen));
  mkdirSync(`${out}/calls`, { recursive: true });
  writeFileSync(`${out}/calls/index.html`, callsPage(notes.calls ?? [], notes.outcomes ?? []));
  // The bets live at /forecasters.html (built by the server from api/bets.txt); /forecasts/ 301-redirects there in httpd.conf.
  checkBets(notes.forecasts ?? []);
  return tables({ calls: notes.calls ?? [], outcomes: notes.outcomes ?? [], seen, bets: scoreBets(notes.forecasts ?? []) });
}

function writePost(out: string, post: Post, postsDir: string, tablesOf: readonly Table[]): string[] {
  const body = renderBody(post);
  const kinds = figureKinds(post.source);
  const dir = `${out}/essays/${post.slug}`;
  mkdirSync(dir, { recursive: true });
  const sectionIds: string[] = [];
  if (post.split) {
    const split = splitSections(body.html, post.slug);
    writeFileSync(`${dir}/index.html`, postPage(post, split.main, headings(split.main), kinds, tablesOf));
    split.sections.forEach((section, i) => {
      sectionIds.push(section.id);
      mkdirSync(`${dir}/${section.id}`, { recursive: true });
      const mdPath = existsSync(`${postsDir}/${post.slug}/data/md/${section.id}.md`) ? `/essays/${post.slug}/data/md/${section.id}.md` : undefined;
      writeFileSync(`${dir}/${section.id}/index.html`, sectionPage(post, section.id, section.title, section.html, split.sections[i - 1], split.sections[i + 1], mdPath));
    });
  } else {
    writeFileSync(`${dir}/index.html`, postPage(post, body.html, body.toc, kinds, tablesOf));
  }
  writeFileSync(`${dir}/index.md`, textVersion(post));
  return sectionIds;
}

// Promote headings inside a split section by one level (h3->h2, h4->h3, ...) because the section's h2 becomes h1.
function promoteHeadings(html: string): string {
  return html.replace(/<(\/?)h([3-6])(?=[\s>])/g, (_m, slash: string, level: string) => `<${slash}h${Number(level) - 1}`);
}

// A long post can be too big for one page. With "split: true", each h2 section that holds h3 entries moves to
// /essays/<slug>/<section id>/, and the main page keeps the other sections and lists the moved ones in their place.
// Every link to an id is rewritten to the page that now holds that id. The text version and the API still have the whole post.
function splitSections(html: string, slug: string): { main: string; sections: { id: string; title: string; html: string }[] } {
  const main: string[] = [];
  const sections: { id: string; title: string; html: string; count: number }[] = [];
  let listAt = -1;
  for (const chunk of html.split(/(?=<h2 id=")/)) {
    const head = /^<h2 id="([^"]+)">(.*?)<\/h2>/.exec(chunk);
    const count = (chunk.match(/<h3[\s>]/g) ?? []).length;
    if (head === null || count === 0) {
      main.push(chunk);
      continue;
    }
    if (listAt < 0) listAt = main.length;
    sections.push({ id: head[1] ?? "", title: head[2] ?? "", html: chunk.slice(head[0].length), count });
  }
  // The page each id lives on: "" is the main page.
  const page = new Map<string, string>();
  for (const id of main.join("").matchAll(/\sid="([^"]+)"/g)) page.set(id[1] ?? "", "");
  for (const section of sections) for (const id of section.html.matchAll(/\sid="([^"]+)"/g)) page.set(id[1] ?? "", section.id);
  const relink = (text: string, here: string) =>
    text.replace(/href="#([^"]+)"/g, (link, id: string) => {
      const there = page.get(id);
      if (there === undefined || there === here) return link;
      return `href="/essays/${slug}/${there === "" ? "" : `${there}/`}#${id}"`;
    });
  const items = sections.map((s) => `<li><a href="/essays/${slug}/${s.id}/">${s.title}</a> <span class="muted">· ${s.count} ${s.count === 1 ? "entry" : "entries"}</span></li>`);
  const list = `<h2 id="sections">Sections</h2>\n<ol>${items.join("")}</ol>\n`;
  if (sections.length > 0) main.splice(listAt, 0, list);
  return { main: relink(main.join(""), ""), sections: sections.map((s) => ({ id: s.id, title: s.title, html: promoteHeadings(relink(s.html, s.id)) })) };
}

function writePaper(out: string, post: Post, paper: Paper): void {
  const dir = `${out}/essays/${post.slug}/${paper.slug}`;
  mkdirSync(dir, { recursive: true });
  const html = Bun.markdown.html(paper.source, { headings: { ids: true } });
  writeFileSync(`${dir}/index.html`, paperPage(post, paper, html));
}

await main();
