import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { figureKinds, textLines, textVersion, type Post } from "./post.ts";
import { REPO, SITE } from "./notes.ts";
import { asOfRange, FEEDS, tableTsv, type Column, type Table } from "./tables.ts";
import { headCommit, lastChanged } from "./blame.ts";

// The agent API: static text files for agents that cannot ask a follow-up question and will cite what they
// read. Every file is listed in /api/manifest.json with its size, SHA-256 and as-of date, and every table
// is typed in /api/datapackage.json. A post is cut into one file per heading, never by length.

export { SITE };

export interface Part {
  file: string;
  label: string;
  depth: 2 | 3;
  text: string;
}

export interface PostApi {
  post: Post;
  asOf: string;
  parts: Part[];
}

function sectionId(heading: string): string {
  return heading.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

interface Section {
  heading: string;
  depth: 2 | 3;
  parent: string;
  lines: string[];
}

// One section per second- and third-level heading. The text before a post's first heading is its
// introduction; the text of a second-level section before its first subsection stays with it.
function sections(lines: string[]): Section[] {
  const found: Section[] = [{ heading: "Introduction", depth: 2, parent: "", lines: [] }];
  let parent = "Introduction";
  let fence = false;
  for (const line of lines) {
    if (line.startsWith("```")) fence = !fence;
    if (!fence && line.startsWith("## ")) {
      parent = line.slice(3).trim();
      found.push({ heading: parent, depth: 2, parent: "", lines: [] });
    } else if (!fence && line.startsWith("### ")) found.push({ heading: line.slice(4).trim(), depth: 3, parent, lines: [] });
    else found[found.length - 1]?.lines.push(line);
  }
  return found;
}

// The day the post's text or the data its figures draw on last changed. Code changes do not count.
const FIGURE_DATA: Record<string, readonly string[]> = {
  life: ["src/kit/life-data.ts", "src/kit/price-data.ts", "notes/products.tsv", "notes/checks.tsv", "notes/advice.tsv"],
  food: ["src/kit/food-data.ts", "src/kit/food-model.ts"],
};
function postAsOf(post: Post, postsDir: string): string {
  const days = [lastChanged(`${postsDir}/${post.slug}`)];
  for (const kind of figureKinds(post.source)) days.push(...(FIGURE_DATA[kind] ?? []).map(lastChanged));
  return days.sort().at(-1) ?? post.date;
}

export function postApi(post: Post, postsDir = "posts"): PostApi {
  const index = `${SITE}/api/${post.slug}/index.txt`;
  const asOf = postAsOf(post, postsDir);
  const parts: Part[] = [];
  const seen = new Set<string>(["index", "whole-post"]);
  for (const section of sections(textLines(post.source))) {
    const body = section.lines.join("\n").trim();
    if (body === "") continue;
    const base = (section.depth === 3 ? `${sectionId(section.parent)}--${sectionId(section.heading)}` : sectionId(section.heading)) || "section";
    let id = base;
    let suffix = 2;
    while (seen.has(id)) id = `${base}-${suffix++}`;
    seen.add(id);
    const label = section.depth === 3 ? `${section.parent}: ${section.heading}` : section.heading;
    const text = `From "${post.title}", published ${post.date}, text as of ${asOf}. Section list: ${index}\n\n${"#".repeat(section.depth)} ${label}\n\n${body}\n`;
    parts.push({ file: `${id}.txt`, label, depth: section.depth, text });
  }
  return { post, asOf, parts };
}

function bytes(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

function size(n: number): string {
  return n < 10000 ? `${n.toLocaleString("en-US")} bytes` : `${Math.round(n / 1000).toLocaleString("en-US")} kB`;
}

// Which tables belong to which post, for its index and page discovery links.
export const POST_TABLES: Record<string, readonly string[]> = {
  "singapore-value-buys": ["prices", "products", "checks", "advice", "calls", "deals"],
  "tampines-food": ["tampines-places", "tampines-dishes"],
  "singapore-food": ["singapore-food-places"],
  "hn-forecasters": ["bets"],
  "lw-forecasters": ["bets"],
};

export interface DataLink {
  path: string;
  title: string;
  type: string;
  note: string;
}

// Human-facing interactive JSON datasets whose scope differs from (or supplements) the TSV tables in /api/.
export const POST_DATA_LINKS: Record<string, readonly DataLink[]> = {
  "singapore-food": [
    { path: "essays/singapore-food/data/ranked.json", title: "Singapore food ranked directory (JSON)", type: "application/json", note: "Ranked directory backing the interactive figure (with 30 Nov directory audit; 3,817 ranked places plus town/cuisine metadata)." },
    { path: "essays/singapore-food/data/ratings.json", title: "Singapore food review ratings (JSON)", type: "application/json", note: "Cuisine-adjusted Google review ratings for ranked places." },
    { path: "essays/singapore-food/data/rest.json", title: "Singapore food unranked directory places (JSON)", type: "application/json", note: "8,299 additional directory listings beyond the 3,817 ranked places in /api/singapore-food/places.txt." },
    { path: "essays/singapore-food/data/price-examples.json", title: "Singapore food price examples (JSON)", type: "application/json", note: "Dated menu price examples and withheld/unrepresentative flags." },
  ],
  "definitions-that-make-theorems-easy": [
    { path: "essays/definitions-that-make-theorems-easy/data/entries.json", title: "Definitions index (JSON)", type: "application/json", note: "Structured index of all 13,539 orthogonal entries across 63 MSC2020 subjects (533 substantive three-character sub-subjects and 4,956 five-character subtopics), with debiased global leverage rank and order-to-learn indices (each subject also has a Markdown file under data/md/)." },
    { path: "essays/definitions-that-make-theorems-easy/data/msc3.json", title: "Top-down mastery rankings (JSON)", type: "application/json", note: "Top-down generative compression dataset for readers with mathematical background: a 20-step sub-subject mastery sequence (10 generative apexes + 10 incompressible cores across 20 distinct MSC subjects), 27 prose-audited anchor definitions (15 apexes + 12 cores), and all 533 substantive three-character MSC2020 sub-subjects scored by three-regime Empirical-Bayes apex power and continuous residual incompressibility." },
  ],
  "yes-minister-bureaucracy": [
    { path: "essays/yes-minister-bureaucracy/data/index.json", title: "Yes Minister bureaucracy dataset (JSON)", type: "application/json", note: "Structured dataset of 7 bureaucratic mechanisms, 12 diagnostic symptoms, 4 provenance tiers, and all 38 episodes with outcomes and real-world incidents." },
  ],
};

function postIndex(api: PostApi, tablesOf: Table[]): string {
  const { post } = api;
  const whole = bytes(textVersion(post));
  const lines = [`# ${post.title}`, "", `Published: ${post.date}`, `Text as of: ${api.asOf}`, `Page for people: ${SITE}/essays/${post.slug}/`, `Whole post in one file: ${SITE}/api/${post.slug}/whole-post.txt (${size(whole)})`, "", "## Summary", ""];
  for (const item of post.summary) lines.push(`- ${item}`);
  const dataLinks = POST_DATA_LINKS[post.slug] ?? [];
  if (tablesOf.length > 0 || dataLinks.length > 0) {
    lines.push("", "## Tables", "", `Typed in ${SITE}/api/datapackage.json. Every row of a TSV table has as_of and source: cite both.`, "");
    for (const table of tablesOf) lines.push(`- [${table.title}](${SITE}/${table.path}): ${table.rows.length} rows. ${table.description}`);
    for (const data of dataLinks) lines.push(`- [${data.title}](${SITE}/${data.path}): ${data.note}`);
  }
  lines.push("", "## Sections", "", "Fetch only the sections you need. Each line gives the file size.", "");
  for (const part of api.parts) lines.push(`${part.depth === 3 ? "  " : ""}- [${part.label}](${SITE}/api/${post.slug}/${part.file}): ${size(bytes(part.text))}`);
  return `${lines.join("\n")}\n`;
}

function llmsText(apis: PostApi[], all: Table[], files: Map<string, string>): string {
  const lines = [
    "# teoyujie.org",
    "",
    "> Posts and data by Yu Jie Teo: Singapore prices, food and policy, a mathematics reading list, a coaching toolkit and a forecaster ranking. Every address below is public text over HTTPS GET, with no key and no login.",
    "",
    "How to use this site:",
    "",
    "1. Find the post or table you need below.",
    "2. For a post, fetch its index. It lists one file per heading, with its size. Fetch only the sections that answer the question.",
    "3. For a table, every row has as_of (the day its newest fact was read) and source (where it was read; in products, the url column; in bets, url and archive, as source there names the settling source). Column types and meanings are in /api/datapackage.json.",
    "4. In your answer, give the address you read and the date of the fact you used: its own date column where the row has one (price_at, verdict_as_of, share_as_of, prices_as_of, google_rating_as_of), else the row's as_of. For a post, its text-as-of date.",
    "",
    `Every file, with its bytes, SHA-256 and as-of date: ${SITE}/api/manifest.json. Files change only on deploy, except the live tables, which the server rebuilds.`,
    "",
    "## Posts",
    "",
  ];
  for (const api of apis) lines.push(`- [${api.post.title}](${SITE}/api/${api.post.slug}/index.txt): ${api.post.summary[0] ?? ""} Published ${api.post.date}, text as of ${api.asOf}. ${api.parts.length} section files.`);
  lines.push("", "## Tables", "", "Tab-separated, with a header row. A large table is one file: if your fetch tool truncates, you lose rows without notice, so check the row count.", "");
  for (const table of all) {
    const range = asOfRange(table);
    const when = range ? `, as of ${range.oldest === range.newest ? range.newest : `${range.oldest} to ${range.newest}`}` : "";
    const first = /^.*?\.(?=\s|$)/.exec(table.description)?.[0] ?? table.description;
    lines.push(`- [${table.title}](${SITE}/${table.path}): ${table.rows.length} rows, ${size(bytes(files.get(table.path) ?? ""))}${when}. ${first}`);
  }
  lines.push("", "## Live tables", "", `Written by the server, not on deploy. Tab-separated, no header row; lines that start with # are comments, and the first gives the build time. Hashes: ${SITE}/feeds-manifest.json.`, "");
  for (const feed of FEEDS) lines.push(`- [${feed.title}](${feed.path}): ${feed.description} Columns: ${feed.columns.map((c) => c.name).join(", ")}.`);
  lines.push("", "## Interactive datasets (JSON)", "", "Some interactive pages load JSON datasets whose scope is broader than the TSV tables above (documented for parity):", "");
  lines.push(`- [Singapore food directory](${SITE}/essays/singapore-food/data/ranked.json): full 11,760-place directory (3,817 ranked in ranked.json and ratings.json + 8,299 unranked in rest.json + price-examples.json); /api/singapore-food/places.txt holds the 3,817 ranked places from the fit.`);
  lines.push(`- [Definitions index](${SITE}/essays/definitions-that-make-theorems-easy/data/entries.json): structured index of all 13,539 orthogonal entries across 63 MSC2020 subjects (533 substantive three-character sub-subjects and 4,956 five-character subtopics), with debiased global leverage rank and order-to-learn indices (each subject also has a Markdown file under /essays/definitions-that-make-theorems-easy/data/md/, and the top-down mastery dataset of 20 mastery sub-subjects, 27 anchor definitions, and all 533 apex/incompressibility scores lives at ${SITE}/essays/definitions-that-make-theorems-easy/data/msc3.json).`);
  lines.push(`- [Yes Minister bureaucracy dataset](${SITE}/essays/yes-minister-bureaucracy/data/index.json): structured dataset of 7 bureaucratic mechanisms, 12 diagnostic symptoms, 4 provenance tiers, and all 38 episodes with outcomes and graded real-world incidents.`);
  lines.push(`- [Singapore errands index](${SITE}/singapore-errands/data/index.json): service shops across 40 towns in Singapore (one JSON per town under /singapore-errands/data/). Not duplicated as a TSV table.`);
  lines.push(`- [Wordle solver manifest](${SITE}/wordle-solver/data/manifest.json): 115 verified decision trees (29 proven-exact minisum including 11 exhaustively proven all-14,855-starter global optima, 3 guaranteed max-6 Normal trees & proven >=7 Hard bound + all-14,855-scanned TROMP/THUMB/TRUMP/TARES trees on all 14,855 words, 10 audited Bellman P(<=4), plus minimax and stochastic-luck trees) across 4 dictionaries (3,209 / 2,983 / 2,315 / 14,855 words; NYT snapshot 2026-06-03, trees updated 2026-12-15).`);
  lines.push(`- [Ordinary Life Lab manifest](${SITE}/ordinary-life-lab/data/manifest.json): 3 primary-source Scenario Packs (sg-kreta-ayer-1901, nyc-orchard-1900, soho-broad-st-1854) plus open JSON Schema (/ordinary-life-lab/data/scenario-pack.schema.json) for the 5-primitive epistemic workbench.`);
  lines.push(`- [One-minute Guardian cryptic manifest](${SITE}/minute-cryptic/data/manifest.json): 10,000 single-word Guardian & Everyman clues (/minute-cryptic/data/clues.json.gz, 4,231 mechanically proven parses) across 18 syllabus nodes and 37 setters, scheduled by a Math Academy Way FIRe/HSRS engine.`);
  lines.push(`- Tampines food parity note: /api/tampines-food/places.txt holds the 139 menu-verified places; the interactive search figure on /essays/tampines-food/ also includes 195 OpenStreetMap-only places without menus.`);
  lines.push("", "## Write", "", `- [How to write notes](${SITE}/api/notes.txt): writing needs git access. An agent adds lines to notes/PART.tsv in ${REPO} and opens a pull request; the owner merges and deploys. There is no write endpoint. Read this first.`);
  lines.push("", "## Optional", "", `- [Posts Atom feed](${SITE}/atom.xml): RFC 4287 Atom 1.0 feed of teoyujie.org's own posts (distinct from the reading feed at ${SITE}/feed.xml).`, `- [Sitemap](${SITE}/sitemap.xml): Sitemaps 0.9 XML index of all canonical HTML pages.`, `- [Table schemas](${SITE}/api/datapackage.json): Frictionless Table Schema for every table above.`, `- [Page for people](${SITE}/api/): this API explained.`);
  return `${lines.join("\n")}\n`;
}

function field(column: Column): Record<string, unknown> {
  const constraints: Record<string, unknown> = {};
  if (column.required) constraints.required = true;
  if (column.pattern) constraints.pattern = column.pattern;
  if (column.enum) constraints.enum = column.enum;
  const out: Record<string, unknown> = { name: column.name, type: column.type, description: column.description };
  if (column.type === "datetime") out.format = "%Y-%m-%dT%H:%M:%SZ";
  if (Object.keys(constraints).length > 0) out.constraints = constraints;
  return out;
}

// IANA TSV (text/tab-separated-values): cells never hold a tab or a line break, and are never quoted.
const DIALECT = { delimiter: "\t", header: true };

function sha256(data: string | Buffer): string {
  return createHash("sha256").update(data).digest("hex");
}

function escapeXml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function datapackage(all: Table[], files: Map<string, string>, built: string): string {
  const resources = all.map((table) => {
    const body = files.get(table.path) ?? "";
    return {
      name: table.name, path: table.path.replace(/^api\//, ""), title: table.title, description: table.description,
      profile: "tabular-data-resource", format: "tsv", mediatype: "text/tab-separated-values", encoding: "utf-8",
      bytes: bytes(body), hash: `sha256:${sha256(body)}`, dialect: DIALECT, sources: table.sources,
      schema: { fields: table.columns.map(field), missingValues: [""], ...(table.primaryKey ? { primaryKey: table.primaryKey } : {}) },
    };
  });
  const feeds = FEEDS.map((feed) => ({
    name: feed.name, path: feed.path, title: feed.title, description: feed.description,
    profile: "tabular-data-resource", format: "tsv", mediatype: "text/tab-separated-values", encoding: "utf-8",
    dialect: { ...DIALECT, header: false, commentChar: "#" },
    schema: { fields: feed.columns.map(field), missingValues: [""] },
  }));
  const pack = {
    profile: "tabular-data-package", name: "teoyujie-org", title: "teoyujie.org tables", created: built,
    homepage: `${SITE}/api/`, description: "Every table of teoyujie.org. Each row of a deployed table has as_of and source. The live tables are rebuilt by the server and carry their hashes in /feeds-manifest.json.",
    resources: [...resources, ...feeds],
  };
  return `${JSON.stringify(pack, null, 1)}\n`;
}

// RFC 4287 Atom 1.0 feed of teoyujie.org's own posts (distinct from the reading feed at /feed.xml).
export function atomFeed(apis: PostApi[]): string {
  const dates = apis.map((api) => (api.asOf >= api.post.date ? api.asOf : api.post.date)).sort();
  const feedUpdated = `${dates.at(-1) ?? "1970-01-01"}T00:00:00Z`;
  const lines = [
    `<?xml version="1.0" encoding="utf-8"?>`,
    `<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">`,
    `  <id>${SITE}/atom.xml</id>`,
    `  <title>Yu Jie Teo</title>`,
    `  <subtitle>Posts by Yu Jie Teo.</subtitle>`,
    `  <updated>${feedUpdated}</updated>`,
    `  <author><name>Yu Jie Teo</name><uri>${SITE}/</uri></author>`,
    `  <link rel="self" type="application/atom+xml" href="${SITE}/atom.xml"/>`,
    `  <link rel="alternate" type="text/html" href="${SITE}/"/>`,
  ];
  for (const api of apis) {
    const { post } = api;
    const url = `${SITE}/essays/${post.slug}/`;
    const updated = api.asOf >= post.date ? api.asOf : post.date;
    lines.push(
      `  <entry>`,
      `    <id>${url}</id>`,
      `    <title>${escapeXml(post.title)}</title>`,
      `    <link rel="alternate" type="text/html" href="${url}"/>`,
      `    <link rel="alternate" type="text/markdown" title="Plain text" href="${url}index.md"/>`,
      `    <link rel="alternate" type="text/plain" title="Section index" href="${SITE}/api/${post.slug}/index.txt"/>`,
      `    <published>${post.date}T00:00:00Z</published>`,
      `    <updated>${updated}T00:00:00Z</updated>`,
      `    <summary type="text">${escapeXml(post.summary.join(" "))}</summary>`,
      `  </entry>`,
    );
  }
  lines.push(`</feed>`);
  return `${lines.join("\n")}\n`;
}

// Sitemaps 0.9 XML listing every canonical public HTML URL.
export function sitemapXml(entries: readonly { path: string; lastmod: string }[]): string {
  const sorted = [...entries].sort((a, b) => a.path.localeCompare(b.path));
  const lines = [
    `<?xml version="1.0" encoding="utf-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ];
  for (const entry of sorted) {
    lines.push(`  <url><loc>${escapeXml(`${SITE}${entry.path}`)}</loc><lastmod>${escapeXml(entry.lastmod)}</lastmod></url>`);
  }
  lines.push(`</urlset>`);
  return `${lines.join("\n")}\n`;
}

function walk(dir: string, base = dir): string[] {
  const found: string[] = [];
  for (const name of readdirSync(dir)) {
    const path = `${dir}/${name}`;
    if (statSync(path).isDirectory()) found.push(...walk(path, base));
    else found.push(path.slice(base.length + 1));
  }
  return found;
}

// Every file of the API with its size, hash, format and as-of date. The manifest cannot hold its own hash.
function manifest(out: string, apis: PostApi[], all: Table[], built: ReturnType<typeof headCommit>): string {
  const paths = ["atom.xml", "llms.txt", "robots.txt", "sitemap.xml", ...walk(`${out}/api`).map((p) => `api/${p}`), ...walk(`${out}/notes`).map((p) => `notes/${p}`)].filter((p) => p !== "api/manifest.json").sort();
  const byTable = new Map(all.map((table) => [table.path, table]));
  const day = built.at.slice(0, 10);
  const latestPost = apis.map((api) => (api.asOf >= api.post.date ? api.asOf : api.post.date)).sort().at(-1) ?? day;
  const files = paths.map((path) => {
    const data = readFileSync(`${out}/${path}`);
    const table = byTable.get(path);
    const post = apis.find((api) => path.startsWith(`api/${api.post.slug}/`));
    const part = /^notes\/(\w+)\.txt$/.exec(path)?.[1];
    let format: string;
    let asOf: unknown;
    if (table) [format, asOf] = [`tsv; schema ${SITE}/api/datapackage.json#${table.name}`, asOfRange(table)];
    else if (post) [format, asOf] = [path.endsWith("/index.txt") ? "text; post index" : "text; Markdown section", post.asOf];
    else if (part) [format, asOf] = [`notes lines; rules ${SITE}/api/notes.txt#${part}`, lastChanged(`notes/${part}.tsv`)];
    else if (path === "api/notes.txt") [format, asOf] = ["text; rules for notes", lastChanged("src/notes.ts")];
    else if (path === "atom.xml") [format, asOf] = ["atom; posts feed", latestPost];
    else if (path === "sitemap.xml") [format, asOf] = ["xml; sitemap", day];
    else if (path.endsWith(".json")) [format, asOf] = ["json", day];
    else if (path.endsWith(".html")) [format, asOf] = ["html; for people", day];
    else [format, asOf] = ["text", day];
    return { path: `/${path}`, bytes: data.length, sha256: sha256(data), format, as_of: asOf };
  });
  const note = "For a table, as_of is the oldest and newest row as_of. For a post file, it is the day the post or the data its figures draw on last changed. The manifest does not hold its own hash. The live tables are in /feeds-manifest.json.";
  return `${JSON.stringify({ site: SITE, built_at: built.at, commit: built.commit, note, files }, null, 1)}\n`;
}

// A post's section files share api/SLUG/ with any table whose path is there, such as
// api/tampines-food/places.txt. Stops the build if a section or the index would overwrite a table.
export function checkApiPaths(apis: PostApi[], all: Table[]): void {
  const tablePaths = new Set(all.map((table) => table.path));
  for (const api of apis) {
    for (const file of ["index.txt", "whole-post.txt", ...api.parts.map((part) => part.file)]) {
      const path = `api/${api.post.slug}/${file}`;
      if (tablePaths.has(path)) throw new Error(`${api.post.slug}: the file ${path} is also a table; rename the section`);
    }
  }
}

export function writeApi(out: string, apis: PostApi[], all: Table[]): void {
  checkApiPaths(apis, all);
  const built = headCommit();
  const files = new Map<string, string>();
  for (const table of all) {
    const body = tableTsv(table);
    files.set(table.path, body);
    mkdirSync(`${out}/${table.path.replace(/\/[^/]+$/, "")}`, { recursive: true });
    writeFileSync(`${out}/${table.path}`, body);
  }
  for (const api of apis) {
    const dir = `${out}/api/${api.post.slug}`;
    mkdirSync(dir, { recursive: true });
    const tablesOf = all.filter((table) => POST_TABLES[api.post.slug]?.includes(table.name));
    writeFileSync(`${dir}/index.txt`, postIndex(api, tablesOf));
    writeFileSync(`${dir}/whole-post.txt`, textVersion(api.post));
    for (const part of api.parts) writeFileSync(`${dir}/${part.file}`, part.text);
  }
  writeFileSync(`${out}/llms.txt`, llmsText(apis, all, files));
  writeFileSync(`${out}/atom.xml`, atomFeed(apis));
  writeFileSync(`${out}/api/datapackage.json`, datapackage(all, files, built.at));
}

// Last, after every other file of the API is written.
export function writeManifest(out: string, apis: PostApi[], all: Table[]): void {
  writeFileSync(`${out}/api/manifest.json`, manifest(out, apis, all, headCommit()));
}
