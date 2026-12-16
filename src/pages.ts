import { POST_DATA_LINKS, SITE, type PostApi } from "./api.ts";
import { FEEDS, type Table } from "./tables.ts";
import { PARTS, scoreCalls, type Deal, type Note } from "./notes.ts";
import { readingMinutes, type Heading, type Paper, type Post } from "./post.ts";
import { escapeHtml } from "./kit/html.ts";

const HEAD = `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="only light">
<meta name="theme-color" content="#fdfdfc">
<link rel="icon" href="data:,">
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<link rel="alternate" type="application/atom+xml" title="Posts" href="/atom.xml">
<link rel="alternate" type="application/rss+xml" title="Reading feed" href="/feed.xml">
<link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml">
<link rel="describedby" type="application/json" title="Data Package" href="/api/datapackage.json">`;

const FOOT = `<footer class="wrap"><ul>
<li>Email: <a href="mailto:contact@teoyujie.org">contact@teoyujie.org</a> · <a href="/contact.asc">OpenPGP key</a> (fingerprint <code>5E76 96A3 DDD7 6435 07DD 3EB8 F24F 7F0D 78EB E270</code>)</li>
<li>Code: <a href="https://github.com/yujieteo">GitHub ↗</a></li>
<li>Posts: <a href="/atom.xml">Atom feed</a> · <a href="/sitemap.xml">Sitemap</a></li>
<li>Reading: <a href="/reading.html">Latest</a> · <a href="/feed.xml">RSS feed</a></li>
<li>Singapore policy actionables: <a href="/singapore-policy-actionables.html">Ranking</a> · <a href="/singapore-policy-actionables.xml">RSS feed</a></li>
<li>For AI agents: <a href="/api/">API</a> · <a href="/llms.txt">llms.txt</a></li>
</ul></footer>`;

function shell(title: string, description: string, header: string, main: string, scripts: string[], head = "", canonical?: string): string {
  let tail = "";
  for (const src of scripts) tail += `<script type="module" src="/${src}"></script>\n`;
  const canonicalTag = canonical ? `<link rel="canonical" href="${SITE}${canonical}">\n` : "";
  return `<!doctype html>
<html lang="en">
<head>
${HEAD}
${canonicalTag}<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
${head}</head>
<body>
${header}
${markTables(main)}
${FOOT}
${tail}</body>
</html>
`;
}

// A date in a table. The time element keeps it on one line: see "main.page td time" in static/style.css.
function day(date: string): string {
  return date === "" ? "" : `<time datetime="${date}">${date}</time>`;
}

const HEADER = `<header class="wrap"><a class="name" href="/">Yu Jie Teo</a></header>`;
// The home page has no article, so the name is its one h1. h1 takes the look of its parent: see static/style.css.
const HOME_HEADER = `<header class="wrap"><h1><a class="name" href="/">Yu Jie Teo</a></h1></header>`;

// A number, a money amount or a percentage, and a range of two of them. A date is not a number here: it stays on the left.
const NUMBER = String.raw`[−+~≈]?(?:S\$|US\$|\$)?\d[\d,]*(?:\.\d+)?%?`;
const NUMBER_CELL = new RegExp(`^${NUMBER}(?:\\s*(?:→|–|&ndash;)\\s*${NUMBER}|\\s+(?:to|-)\\s+${NUMBER})?$`);

// Rules for tables: a column whose filled body cells are all numbers gets class="num" on every cell, its head too,
// so it lines up on the right and a number never breaks over two lines. A column of sentences (a median body cell of
// 40 characters or more) gets class="long": on a phone it keeps a minimum width, so its lines hold more than one word. A table of six columns or more gets
// data-wide: on a wide screen it may use the width of a wide figure. tabindex="0" lets a keyboard scroll a table
// that is wider than a phone screen (WCAG 2.1.1).
export function markTables(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (_table, inner: string) => {
    const rows = [...inner.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((row) =>
      [...(row[1] ?? "").matchAll(/<(td|th)>([\s\S]*?)<\/\1>/g)].map((cell) => ({ head: cell[1] === "th", text: (cell[2] ?? "").replace(/<[^>]+>/g, "").trim() })));
    const width = Math.max(0, ...rows.map((row) => row.length));
    const body = rows.filter((row) => !row.some((cell) => cell.head));
    const kind = Array.from({ length: width }, (_, i) => {
      const filled = body.map((row) => row[i]?.text ?? "").filter((text) => text !== "" && text !== "–" && text !== "—");
      if (filled.length === 0) return "";
      if (filled.every((text) => NUMBER_CELL.test(text))) return "num";
      const lengths = filled.map((text) => text.length).sort((a, b) => a - b);
      return (lengths[Math.floor(lengths.length / 2)] ?? 0) >= 40 ? "long" : "";
    });
    const marked = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (_row, cells: string) => {
      let i = 0;
      return `<tr>${cells.replace(/<(td|th)>/g, (_tag, tag: string) => {
        const name = kind[i++];
        return name ? `<${tag} class="${name}">` : `<${tag}>`;
      })}</tr>`;
    });
    return `<table tabindex="0"${width >= 6 ? " data-wide" : ""}>${marked}</table>`;
  });
}

interface Entry {
  href: string;
  title: string;
  date: string;
  summary: string;
}

const PAGES: readonly Entry[] = [
  { href: "/minute-cryptic/", title: "One-minute Guardian cryptic", date: "2026-12-16", summary: "One-minute single-word cryptic crossword trainer built from 80 parse-verified clues by 17 Guardian favourite setters, scheduled by a Math Academy Way HSRS/FIRe knowledge graph over Alan Connor’s beginner syllabus, with Joe Hudson’s anti-procrastination loop." },
  { href: "/ordinary-life-lab/", title: "Ordinary Life Lab", date: "2026-12-15", summary: "Schema-driven epistemic workbench for learning the history of ordinary life from raw archival fragments under uncertainty: Mabillon zoom-verification, calibrated 5-VLM abstention, bi-temporal WriTrace ledgers, Hegel-Machine domain narrowing, and SHA-256 spatial micro-simulations." },
  { href: "/singapore-city-agent/", title: "Building Singapore with Agents", date: "2026-12-15", summary: "Interactive 3D map of all 132,998 OpenStreetMap buildings across Singapore (streamed in 223 spatial tiles with evolved Singapore architectural typologies, roads, MRT, and 13,863 street objects), plus 16 full articulated URDF hero landmarks powered by a six-level building SDK and Google Gemini 4 / 3.5 harness." },
  { href: "/wordle-solver/", title: "Wordle solver", date: "2026-12-16", summary: "A remake of Jonathan Olson’s Wordle solver on the 2026 NYT dictionary: 100% proven all-14,855 global optima and exact worst-case bounds on all three curated dictionaries (including NYT 3,209 Hard max = 6), proven max = 6 Normal and [7, 9] Hard minimax with zero-pruning Avg lower bounds on all 14,855 words, and randomised-adversary models." },
  { href: "/speed-read/", title: "arXiv speed reader", date: "2026-11-29", summary: "Read an arXiv paper one word at a time, at a speed you set. It stops at each displayed equation and waits for you." },
  { href: "/singapore-errands/", title: "Singapore errands", date: "2026-11-29", summary: "Service shops in every town in Singapore, ranked, with phone numbers, a map and what to check before you go." },
  { href: "/tampines-errands/", title: "Tampines errands", date: "2026-11-09", summary: "Service shops in Tampines, with phone numbers, a map and the prices I could find." },
];

function item(entry: Entry): string {
  return `<li><a href="${entry.href}"><h3>${entry.title}</h3><span class="kind">${entry.date}</span><p>${entry.summary}</p></a></li>`;
}

export function homePage(posts: Post[]): string {
  const entries: Entry[] = [...PAGES];
  for (const post of posts) entries.push({ href: `/essays/${post.slug}/`, title: post.title, date: post.date, summary: post.summary[0] ?? "" });
  entries.sort((a, b) => b.date.localeCompare(a.date) || a.href.localeCompare(b.href));
  const items = entries.map(item);
  const list = items.length > 0 ? `<ol class="featured">${items.join("\n")}</ol>` : `<p class="muted">No posts yet.</p>`;
  const main = `<main class="wrap"><section id="posts"><h2>Posts</h2>${list}</section></main>`;
  const head = `<link rel="alternate" type="text/plain" title="Site index for agents" href="/llms.txt">\n`;
  return shell("Yu Jie Teo", "Posts by Yu Jie Teo.", HOME_HEADER, main, [], head, "/");
}

function contents(headings: Heading[]): string {
  const links: string[] = [];
  for (const h of headings) links.push(`<li><a href="#${h.id}">${h.text}</a></li>`);
  return `<nav class="toc" aria-label="Contents"><h2>Contents</h2><ol>${links.join("")}</ol></nav>`;
}

function summaryBlock(post: Post): string {
  const items: string[] = [];
  for (const line of post.summary) items.push(`<li>${line}</li>`);
  return `<section class="summary" aria-label="Summary"><h2>Summary</h2><ul>${items.join("")}</ul></section>`;
}

export function postPage(post: Post, bodyHtml: string, headings: Heading[], kinds: string[], tablesOf: readonly Table[] = []): string {
  const minutes = readingMinutes(post.source);
  const meta = `<p class="meta muted"><time datetime="${post.date}">${post.date}</time> · ${minutes} min read · <a href="/essays/${post.slug}/index.md">Text version</a> · <a href="/api/${post.slug}/index.txt">Section index</a></p>`;
  const scripts = ["kit/kit.js"];
  for (const kind of kinds) scripts.push(`kit/${kind}.js`);
  const headLinks = [
    `<link rel="alternate" type="text/markdown" title="Plain text" href="/essays/${post.slug}/index.md">`,
    `<link rel="alternate" type="text/plain" title="Section index" href="/api/${post.slug}/index.txt">`,
  ];
  for (const table of tablesOf) {
    headLinks.push(`<link rel="alternate" type="text/tab-separated-values" title="${escapeHtml(table.title)}" href="/${table.path}">`);
  }
  for (const data of POST_DATA_LINKS[post.slug] ?? []) {
    headLinks.push(`<link rel="alternate" type="${data.type}" title="${escapeHtml(data.title)}" href="/${data.path}">`);
  }
  const article = `<article><h1>${post.title}</h1>${meta}${summaryBlock(post)}${contents(headings)}${bodyHtml}</article>`;
  return shell(post.title, post.summary[0] ?? "", HEADER, `<main class="wrap page">${article}</main>`, scripts, `${headLinks.join("\n")}\n`, `/essays/${post.slug}/`);
}

export interface SectionLink {
  id: string;
  title: string;
}

// One section of a split post. The links to the sections before and after it let a reader go through the post in order.
export function sectionPage(post: Post, id: string, title: string, bodyHtml: string, prev: SectionLink | undefined, next: SectionLink | undefined, sectionMdPath?: string): string {
  const back = `/essays/${post.slug}/`;
  const mdLink = sectionMdPath ? ` · <a href="${sectionMdPath}">Section Markdown</a>` : "";
  const meta = `<p class="meta muted">Part of <a href="${back}">${post.title}</a> · ${readingMinutes(bodyHtml.replace(/<[^>]+>/g, " "))} min read${mdLink} · <a href="/api/${post.slug}/index.txt">Section index</a></p>`;
  const steps: string[] = [];
  if (prev !== undefined) steps.push(`<a href="${back}${prev.id}/">← ${prev.title}</a>`);
  steps.push(`<a href="${back}#sections">All sections</a>`);
  if (next !== undefined) steps.push(`<a href="${back}${next.id}/">${next.title} →</a>`);
  const nav = `<nav class="meta" aria-label="Sections">${steps.join(" · ")}</nav>`;
  const article = `<article><h1>${title}</h1>${meta}${nav}${bodyHtml}${nav}</article>`;
  const plain = title.replace(/<[^>]+>/g, "").replaceAll("&amp;", "&");
  const headLinks = [`<link rel="up" href="${back}">`];
  if (prev !== undefined) headLinks.push(`<link rel="prev" href="${back}${prev.id}/">`);
  if (next !== undefined) headLinks.push(`<link rel="next" href="${back}${next.id}/">`);
  if (sectionMdPath) headLinks.push(`<link rel="alternate" type="text/markdown" title="Section Markdown" href="${sectionMdPath}">`);
  headLinks.push(`<link rel="alternate" type="text/plain" title="Section index" href="/api/${post.slug}/index.txt">`);
  return shell(`${plain} · ${post.title}`, post.summary[0] ?? "", HEADER, `<main class="wrap page">${article}</main>`, ["kit/kit.js"], `${headLinks.join("\n")}\n`, `${back}${id}/`);
}

export function paperPage(post: Post, paper: Paper, bodyHtml: string): string {
  const minutes = readingMinutes(paper.source);
  const back = `/essays/${post.slug}/`;
  const meta = `<p class="meta muted">${escapeHtml(paper.byline)} · ${minutes} min read · <a href="${escapeHtml(paper.url)}" rel="noopener noreferrer">Source ↗</a> · <a href="${back}">${post.title}</a></p>`;
  const slogan = `<section class="summary" aria-label="Slogan"><h2>Slogan</h2><ul><li>${escapeHtml(paper.slogan)}</li></ul></section>`;
  const basis = paper.basis === "" ? "" : ` It is based on ${escapeHtml(paper.basis)}.`;
  const note = `<p class="muted">An AI model wrote this summary. Nobody checked it by hand.${basis} Check each statement against the source before you rely on it.</p>`;
  const article = `<article><h1>${escapeHtml(paper.title)}</h1>${meta}${slogan}${bodyHtml}${note}</article>`;
  const head = `<link rel="up" href="${back}">\n`;
  return shell(paper.title, paper.slogan, HEADER, `<main class="wrap page">${article}</main>`, [], head, `${back}${paper.slug}/`);
}

// The speed reader. Its script, kit/reader.js, draws the form and the reader into #reader. The words under it say what
// the pace rests on, with the studies, and what one word at a time costs.
export function readerPage(): string {
  const study = (label: string, doi: string) => `<a href="https://doi.org/${doi}" rel="noopener noreferrer">${label} ↗</a>`;
  const article = `<article><h1>arXiv speed reader</h1>
<p class="meta muted">One word at a time, with stops for the mathematics</p>
<p>Give this page an arXiv paper. It shows the paper one word at a time at one place on the screen, so your eyes do not move. A formula in a line of text is one unit. At a displayed equation it stops and waits for you.</p>
<div id="reader"><noscript><p>The reader needs JavaScript.</p></noscript></div>
<h2 id="keys">Keys</h2>
<table><thead><tr><th>Key</th><th>What it does</th></tr></thead><tbody>
<tr><td>Space, or a tap on the reader</td><td>Start, stop, or go on from an equation</td></tr>
<tr><td>←</td><td>Back to the start of the sentence, then to the sentence before</td></tr>
<tr><td>→</td><td>On to the next sentence</td></tr>
<tr><td>↑ and ↓</td><td>25 words a minute faster or slower</td></tr>
</tbody></table>
<p>When the reader is stopped, the whole paragraph is under it. Click a word there to go on from it.</p>
<h2 id="pace">How it sets the pace</h2>
<p>Reading one word at a time is fast because the eyes do not move. But a page gives you two things that it takes away: a look ahead at the next word, and a look back. Readers who could not look back understood less (${study("Schotter, Tran and Rayner 2014", "10.1177/0956797614531148")}). Readers of a novel in a one-word app, at an ordinary speed, remembered fewer of its facts and had more tired eyes than readers of the page (${study("Benedetto and others 2015", "10.1016/j.chb.2014.12.043")}). A review of the field found no method that makes reading much faster at the same understanding (${study("Rayner and others 2016", "10.1177/1529100615623267")}). So no setting here gives you both at once. The reader does these things to lose as little as it can:</p>
<ul>
<li><strong>It gives the look back again.</strong> ← plays the sentence again. A start after a stop begins at the start of the sentence. When the reader is stopped, the paragraph is on the screen.</li>
<li><strong>The time of a word follows the word.</strong> A long word gets more time than a short one, and the most common words get the least. A comma, the end of a sentence and the end of a paragraph each add a pause. Readers of one-word text liked it better with such pauses (${study("Castelhano and Muter 2001", "10.1080/01449290110069400")}). The speed you set is the true speed of the prose, with every pause counted.</li>
<li><strong>Small words of logic get more time, not less.</strong> At speed, short words are the ones a reader misses. In mathematics, a missed “not”, “only” or “every” turns a claim into another claim.</li>
<li><strong>The eye rests left of the middle of each word.</strong> The orange letter stays at one place. A word is recognised fastest from a point a little left of its middle (${study("Brysbaert and Nazir 2005", "10.1111/j.1467-9817.2005.00266.x")}).</li>
<li><strong>Mathematics is not read in a line.</strong> Mathematicians who read a proof move back and forth between its lines and the words around them (${study("Inglis and Alcock 2012", "10.5951/jresematheduc.43.4.0358")}). So a formula in the text is one unit, with time for each of its symbols, and a displayed equation stops the clock until you go on. A theorem or a definition runs a quarter slower than the text around it.</li>
<li><strong>It asks you to recall.</strong> At the end of each section the reader stops and asks for the main point in your own words. To recall a text keeps it in memory longer than to read it again (${study("Roediger and Karpicke 2006", "10.1111/j.1467-9280.2006.01693.x")}). Students who explained each step of a proof to themselves understood it better (${study("Hodds, Alcock and Inglis 2014", "10.5951/jresematheduc.45.1.0062")}).</li>
</ul>
<p>The studies support the pauses, the look back, the point where the eye rests and the recall. The size of each number is my choice: how much longer a long word stays, or how much time a symbol gets. Nobody has tested them on mathematics.</p>
<p>To find your speed, start at 300 words a minute. Go up while you can still say the point of each section at its end. If you play sentences again often, go down.</p>
<h2 id="limits">What it leaves out</h2>
<ul>
<li>arXiv has an HTML version of most papers that were sent as TeX, but not of all. A paper with none cannot be read here.</li>
<li>Figures, tables and diagrams are not drawn. The reader names each one, reads its caption and links to its place in the paper.</li>
<li>Footnotes and the reference list are left out.</li>
<li>The paper comes from arxiv.org to your browser. This site does not see which paper you read. Your speed and your place in each paper stay in your browser.</li>
</ul></article>`;
  return shell("arXiv speed reader", "Read an arXiv paper one word at a time, at a speed you set, with stops at the displayed equations.", HEADER, `<main class="wrap page">${article}</main>`, ["kit/reader.js"], "", "/speed-read/");
}

// Remake of Jonathan Olson's Wordle solver on the 2026 NYT dictionary (3,209 expanded answers, 2,983 core answers,
// classic 2,315 answers, and all 14,855 NYT-accepted words). Its script, kit/wordle.js, loads pre-computed trees
// from /wordle-solver/data/ and falls back to an in-browser solver for custom words or widened dictionaries.
export function wordlePage(): string {
  const article = `<article><h1>Wordle solver</h1>
<p class="meta muted">Updated 16 Dec 2026 · Proven-exact minisum and adversarial minimax decision trees on the 2026 NYT Wordle dictionary · <a href="https://github.com/yujieteo/wordle-solver" rel="noopener noreferrer">Source on GitHub ↗</a> · <a href="https://github.com/yujieteo/wordle-solver/blob/main/proofs/PROOF_SUMMARY.md" rel="noopener noreferrer">All-14,855 proof certificates ↗</a></p>
<p>Pick a starting word, or type your own. Click each letter tile to cycle its colour (absent, present, correct) to match your Wordle board, or click any miniature colouring below to jump straight to the next guess. This remakes <a href="https://jonathanolson.net/wordle-solver/" rel="noopener noreferrer">Jonathan Olson’s Wordle solver ↗</a> on the 2026 New York Times dictionaries, adding strict minimax trees for adversarial Wordle in both normal and hard mode.</p>
<div id="wordle-solver"><noscript><p>The interactive solver needs JavaScript. The 2026 dictionaries and pre-computed decision trees are served directly under <a href="/wordle-solver/data/manifest.json"><code>/wordle-solver/data/manifest.json</code></a> and on <a href="https://github.com/yujieteo/wordle-solver" rel="noopener noreferrer">GitHub ↗</a>.</p></noscript></div>
<h2 id="adversarial">Adversarial &amp; randomised-adversary modes</h2>
<p>An adversarial Wordle waits for your guess before choosing the colouring pattern. Use the toggles above to switch between eight models (in both <strong>Normal</strong> and <strong>Hard mode</strong>):</p>
<ul>
<li><strong>Adaptive (Bayes):</strong> learns your opponent’s randomness law locally in your browser via Bayes’ rule across turns and games (covering <code>Uniform α=0</code>, <code>Linear |B|</code>, <code>Squared |B|²</code>, <code>Top-3</code>, and <code>Greedy α=∞</code>), choosing every next guess to maximise posterior-predictive <code>P(win ≤ 4)</code>. Nothing leaves your browser.</li>
<li><strong>Average:</strong> standard Wordle (uniform random target word), minimising expected guesses.</li>
<li><strong>Worst-case:</strong> strict minimax adversary that always forces the longest remaining game — minimises guaranteed max guesses, then fewest worst-case leaves.</li>
<li><strong>Greedy (4-guess):</strong> Absurdle-style largest-bucket adversary (with random tie-break on max size). Uses exact Hard-Mode-legal 4-guess lines (<code>LAYER → TONUS → WHOMP</code> and <code>SAYER → CUNIT → ALBUM</code>) on the 3,209 and 2,983 pools, and 5-guess greedy play on all 14,855 words.</li>
<li><strong>Size-weighted (|B|²):</strong> exact finite-horizon Bellman <code>P(win ≤ 4)</code> trees for bucket-size-squared randomness (<code>LAYER</code> 79.6% ≤4 and <code>TALER</code> 77.0% ≤4 in normal mode; <code>ALTER</code> 58.9% ≤4 and <code>TALER</code> 58.7% ≤4 in hard mode). Linear size-weighted randomness (<code>P ∝ |B|</code>) is mathematically identical to <strong>Average</strong> mode.</li>
<li><strong>Top-3 random:</strong> assumes the adversary picks uniformly at random among the 3 largest non-winning buckets each turn.</li>
<li><strong>Uniform pattern:</strong> assumes the adversary picks uniformly at random among all non-winning colouring patterns each turn. Exact Bellman <code>P(win ≤ 4)</code> champion <code>CLAMP</code> hits 99.96% ≤4 (99.70% hard); mean-optimal rare-letter openers <code>JAMBU</code> (2.67 expected, 92.7% ≤3, 40.3% in 2) and <code>WIZZO</code> (2.78 expected on 14,855 words) minimise average guesses.</li>
<li><strong>Max ≤3 wins:</strong> maximises the probability of solving in 3 guesses or fewer while keeping a strict worst-case depth cap.</li>
</ul>
<p>Every pre-computed tree is a complete decision tree covering 100% of the dictionary, so even if the game deviates from the assumed randomness model on any turn, you never hit a dead end. Underlined colouring thumbnails mark worst-case branches at each step, and the same eight models power the live in-browser solver for any custom starting word.</p>
<h2 id="luck-table">Cross-evaluation against randomised adversaries (3,209 words)</h2>
<p>Each tree below is evaluated across four randomised-adversary models simultaneously: expected guesses under <strong>Top-3 random</strong>, chance of winning in ≤4 under Top-3, expected guesses under <strong>Size-weighted |B|²</strong>, expected guesses under <strong>Uniform pattern</strong>, and uniform <strong>≤3-guess win rate</strong>.</p>
<table><thead><tr><th>Mode</th><th>Objective</th><th>Starter</th><th>Max</th><th>Top-3 avg</th><th>Top-3 ≤4</th><th>|B|² avg</th><th>Uniform avg</th><th>≤3 wins</th></tr></thead><tbody>
<tr><td>Normal</td><td>Size-weighted (|B|²)</td><td><code>TALER</code></td><td>5</td><td>4.259</td><td>74.1%</td><td>4.200</td><td>2.989</td><td>39.9%</td></tr>
<tr><td>Normal</td><td>Top-3 random</td><td><code>TALER</code></td><td>6</td><td>4.222</td><td>77.8%</td><td>4.252</td><td>2.984</td><td>41.2%</td></tr>
<tr><td>Normal</td><td>Uniform pattern</td><td><code>JAMBU</code></td><td>8</td><td>5.428</td><td>7.4%</td><td>5.713</td><td>2.675</td><td>14.4%</td></tr>
<tr><td>Normal</td><td>Uniform pattern</td><td><code>SALET</code></td><td>8</td><td>5.123</td><td>11.1%</td><td>5.722</td><td>2.850</td><td>30.1%</td></tr>
<tr><td>Normal</td><td>Max ≤3 wins</td><td><code>TRACE</code></td><td>5</td><td>4.926</td><td>7.4%</td><td>4.494</td><td>2.941</td><td>47.5%</td></tr>
<tr><td>Normal</td><td>Min max (leaves)</td><td><code>RATED</code></td><td>5</td><td>4.296</td><td>70.4%</td><td>4.223</td><td>2.971</td><td>40.5%</td></tr>
<tr><td>Hard</td><td>Size-weighted (|B|²)</td><td><code>TALER</code></td><td>7</td><td>4.481</td><td>51.9%</td><td>4.490</td><td>3.160</td><td>35.1%</td></tr>
<tr><td>Hard</td><td>Top-3 random</td><td><code>TALER</code></td><td>11</td><td>4.358</td><td>66.7%</td><td>4.788</td><td>3.140</td><td>36.3%</td></tr>
<tr><td>Hard</td><td>Uniform pattern</td><td><code>JAMBU</code></td><td>10</td><td>5.448</td><td>0.0%</td><td>6.018</td><td>2.730</td><td>13.9%</td></tr>
<tr><td>Hard</td><td>Uniform pattern</td><td><code>CLAMP</code></td><td>9</td><td>5.288</td><td>14.8%</td><td>6.344</td><td>2.887</td><td>24.5%</td></tr>
<tr><td>Hard</td><td>Max ≤3 wins</td><td><code>TARSE</code></td><td>6</td><td>5.259</td><td>3.7%</td><td>4.949</td><td>3.205</td><td>43.0%</td></tr>
<tr><td>Hard</td><td>Min max (leaves)</td><td><code>CLAMP</code></td><td>6</td><td>4.975</td><td>7.4%</td><td>4.749</td><td>2.954</td><td>34.2%</td></tr>
<tr><td>Hard</td><td>Min max (leaves)</td><td><code>RANTS</code></td><td>6</td><td>4.802</td><td>22.2%</td><td>4.627</td><td>3.085</td><td>38.4%</td></tr>
</tbody></table>
<h2 id="dictionary">Why the 2022 dictionary breaks</h2>
<p>Jonathan Olson’s solver was built in early 2022 against Josh Wardle’s original 2,315-word answer list and 12,972 valid guesses. Since then, the New York Times expanded the valid guess list to <strong>14,855</strong> words (a strict superset of the 12,915 five-letter Collins Scrabble Words CSW21), expanded WordleBot’s curated answer pool to <strong>3,209</strong> words (adding words such as <code>BALSA</code>, <code>GUANO</code>, <code>SNAFU</code>, <code>KAZOO</code>, <code>BENTO</code>, <code>BLOOP</code> and <code>YAHOO</code>), and in February 2026 began reusing past answers. Any puzzle outside the original 2,315 words hits “no match found” on the 2022 trees.</p>
<p>Here you can switch between four dictionaries (NYT snapshot <code>2026-06-03</code>, solver trees updated <code>2026-12-16</code>): <strong>NYT 2026 expanded</strong> (3,209 answers, including <code>-ED</code> forms), <strong>All NYT valid words</strong> (all 14,855 NYT-accepted words as potential answers), <strong>NYT 2026 core</strong> (2,983 answers without <code>-ED</code> past tenses), and <strong>Classic Wordle 2,315</strong> (Josh Wardle’s original 2,315 answer pool scored against the 14,855 valid guesses). If a board pattern has no match in a curated list, the solver checks all 14,855 words and offers a one-click widen without clearing your guesses.</p>
<h2 id="benchmarks">How to read the tables &amp; verified benchmarks</h2>
<p>All <strong>115</strong> pre-computed trees (updated <code>2026-12-16</code>) are independently verified word-by-word against 100% of their target dictionary, including exact NYT Hard Mode legality (green letters stay fixed; every green and yellow letter appears at least as many times in all later guesses).</p>
<ul>
<li><strong>Lower bound vs. Upper bound:</strong> Every <strong>lower bound</strong> is mathematically proven across <em>all 14,855 valid starters</em> with zero beam pruning (impossible for any valid Wordle strategy to beat). Every <strong>upper bound</strong> is achieved by a complete decision tree independently verified word-by-word. Whenever <strong>lower bound = upper bound</strong>, the answer is <strong>proven exact</strong>.</li>
<li><strong>Avg &amp; Total:</strong> Mean guesses and total guesses across every word in the dictionary (assuming uniform answers; in a single lucky game, the minimum is always <strong>1</strong>).</li>
<li><strong>Max &amp; Words at max:</strong> The worst-case guess count guaranteed to win every word in the dictionary, and how many words take that many guesses.</li>
<li><strong>Status labels:</strong> <strong>Proven exact</strong> = both lower and upper bounds match across all 14,855 starters; <strong>Exact (starter)</strong> = proven optimal for that fixed starter only; <strong>Max proven; beam</strong> = worst-case max proven globally exact, avg/leaves from a verified tree; <strong>Verified upper bound</strong> = complete verified decision tree whose global lower bound is proven in the summary table.</li>
</ul>
<h3 id="summary-table">Summary across all four dictionaries (14,855 valid guesses)</h3>
<table><thead><tr><th>Dictionary</th><th>Mode</th><th>Max lower bound</th><th>Max upper bound</th><th>Avg lower bound</th><th>Avg upper bound</th><th>Best starter</th><th>Status</th></tr></thead><tbody>
<tr><td>Classic (2,315)</td><td>Normal</td><td>5</td><td>5</td><td>3.41555</td><td>3.41555</td><td><code>TARSE</code></td><td>Proven exact</td></tr>
<tr><td>Classic (2,315)</td><td>Hard</td><td>5</td><td>5</td><td>3.50756</td><td>3.50756</td><td><code>SALET</code></td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Normal</td><td>5</td><td>5</td><td>3.51123</td><td>3.51123</td><td><code>TARSE</code></td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Hard</td><td>5</td><td>5</td><td>3.61683</td><td>3.61683</td><td><code>LEAST</code></td><td>Proven exact</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Normal</td><td>5</td><td>5</td><td>3.55625</td><td>3.55625</td><td><code>TARSE</code></td><td>Proven exact</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Hard</td><td>6</td><td>6</td><td>3.68713</td><td>3.68713</td><td><code>TARSE</code></td><td>Proven exact</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>6</td><td>6</td><td>3.75160</td><td>4.10104</td><td><code>TARES</code></td><td>Max proven; avg bounded</td></tr>
<tr><td>All NYT (14,855)</td><td>Hard</td><td>7</td><td>9</td><td>3.80828</td><td>4.44719</td><td><code>TROMP</code></td><td>Both bounds proven</td></tr>
</tbody></table>
<ul>
<li><strong>Curated dictionaries (rows 1–6):</strong> All six are <strong>100% proven exact</strong> across all 14,855 starters on both worst-case max and best average (within 6 guesses), including <code>NYT expanded (3,209)</code> Hard Mode (<code>0 / 14,855</code> starters win in 5 -> exact max = <strong>6</strong>; <code>TARSE</code> = 11,832 / 3.68713 proven globally optimal at ≤6).</li>
<li><strong>All NYT (14,855) Normal:</strong> Worst-case max = <strong>6</strong> is proven exact across all 14,855 starters (<code>0/14,855</code> win in 5 via the 19-word <code>_ills</code> family; 5,272/14,855 starters including <code>SALET</code>, <code>TARES</code>, and <code>TARSE</code> are forced to ≥7). Guaranteed max-6 trees: <code>TARNS</code> (4.11882), <code>LANTS</code> (4.12992), <code>LARNT</code> (4.14702, fewest sixes: 370). Unconstrained average is proven in <strong>[3.75160, 4.10104]</strong> (exact 2-ply global lower bound 55,730; verified <code>TARES</code> 60,921, max 7).</li>
<li><strong>All NYT (14,855) Hard:</strong> Worst-case max is proven in <strong>[7, 9]</strong> across all 14,855 starters (zero-pruning 3-ply DP proves <code>0/14,855</code> win in 6, 14,615/14,855 need ≥8, and 7,219/14,855 need ≥11; verified max-9 trees: <code>CLAMP</code> 379 nines, <code>TRUMP</code> 410 nines, <code>CHOMP</code> 469 nines). Average is proven in <strong>[3.80828, 4.44719]</strong> (exact 2-ply global lower bound 56,572; verified <code>TROMP</code> 66,063, max 12).</li>
</ul>
<h3 id="tree-table">Key packaged trees</h3>
<table><thead><tr><th>Dictionary</th><th>Mode</th><th>Objective</th><th>Starter</th><th>Avg</th><th>Total</th><th>Max</th><th>Words at max</th><th>Status</th></tr></thead><tbody>
<tr><td>Classic (2,315)</td><td>Normal</td><td>Best avg (≤6)</td><td><code>TARSE</code></td><td>3.41555</td><td>7,907</td><td>6</td><td>1</td><td>Proven exact</td></tr>
<tr><td>Classic (2,315)</td><td>Normal</td><td>Min max (avg)</td><td><code>TARSE</code></td><td>3.41641</td><td>7,909</td><td>5</td><td>69</td><td>Proven exact</td></tr>
<tr><td>Classic (2,315)</td><td>Hard</td><td>Best avg (≤6)</td><td><code>SALET</code></td><td>3.50756</td><td>8,120</td><td>6</td><td>15</td><td>Proven exact</td></tr>
<tr><td>Classic (2,315)</td><td>Hard</td><td>Min max (avg)</td><td><code>PALET</code></td><td>3.54168</td><td>8,199</td><td>5</td><td>173</td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Normal</td><td>Best avg (≤6)</td><td><code>TARSE</code></td><td>3.51123</td><td>10,474</td><td>6</td><td>4</td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Normal</td><td>Min max (avg)</td><td><code>TARSE</code></td><td>3.51224</td><td>10,477</td><td>5</td><td>167</td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Normal</td><td>Min max (leaves)</td><td><code>RATED</code></td><td>3.58398</td><td>10,691</td><td>5</td><td>64</td><td>Max proven; beam</td></tr>
<tr><td>NYT core (2,983)</td><td>Hard</td><td>Best avg (≤6)</td><td><code>LEAST</code></td><td>3.61683</td><td>10,789</td><td>6</td><td>35</td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Hard</td><td>Best avg (≤6)</td><td><code>SALET</code></td><td>3.62286</td><td>10,807</td><td>6</td><td>35</td><td>Exact (starter)</td></tr>
<tr><td>NYT core (2,983)</td><td>Hard</td><td>Min max (avg)</td><td><code>SLIPT</code></td><td>3.67583</td><td>10,965</td><td>5</td><td>354</td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Hard</td><td>Min max (avg)</td><td><code>PLOAT</code></td><td>3.69695</td><td>11,028</td><td>5</td><td>390</td><td>Exact (starter)</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Normal</td><td>Best avg (≤6)</td><td><code>TARSE</code></td><td>3.55625</td><td>11,412</td><td>6</td><td>11</td><td>Proven exact</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Normal</td><td>Best avg (≤6)</td><td><code>SALET</code></td><td>3.56279</td><td>11,433</td><td>6</td><td>8</td><td>Exact (starter)</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Normal</td><td>Min max (avg)</td><td><code>TARSE</code></td><td>3.56030</td><td>11,425</td><td>5</td><td>238</td><td>Proven exact</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Normal</td><td>Min max (leaves)</td><td><code>RATED</code></td><td>3.60642</td><td>11,573</td><td>5</td><td>106</td><td>Max proven; beam</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Hard</td><td>Best avg (≤6)</td><td><code>TARSE</code></td><td>3.68713</td><td>11,832</td><td>6</td><td>75</td><td>Proven exact</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Hard</td><td>Min max (leaves)</td><td><code>CLAMP</code></td><td>3.78062</td><td>12,132</td><td>6</td><td>12</td><td>Max proven; beam</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>Min max (avg)</td><td><code>TARNS</code></td><td>4.11882</td><td>61,185</td><td>6</td><td>445</td><td>Max proven; beam</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>Min max (avg)</td><td><code>LANTS</code></td><td>4.12992</td><td>61,350</td><td>6</td><td>411</td><td>Max proven; beam</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>Min max (leaves)</td><td><code>LARNT</code></td><td>4.14702</td><td>61,604</td><td>6</td><td>370</td><td>Max proven; beam</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>Best avg (any)</td><td><code>TARES</code></td><td>4.10104</td><td>60,921</td><td>7</td><td>19</td><td>Verified upper bound</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>Best avg (any)</td><td><code>TARNS</code></td><td>4.10118</td><td>60,923</td><td>7</td><td>15</td><td>Verified upper bound</td></tr>
<tr><td>All NYT (14,855)</td><td>Hard</td><td>Min max (leaves)</td><td><code>CLAMP</code></td><td>5.46853</td><td>81,235</td><td>9</td><td>379</td><td>Verified upper bound</td></tr>
<tr><td>All NYT (14,855)</td><td>Hard</td><td>Min max (leaves)</td><td><code>TRUMP</code></td><td>5.48495</td><td>81,479</td><td>9</td><td>410</td><td>Verified upper bound</td></tr>
<tr><td>All NYT (14,855)</td><td>Hard</td><td>Min max (leaves)</td><td><code>CHOMP</code></td><td>5.62787</td><td>83,602</td><td>9</td><td>469</td><td>Verified upper bound</td></tr>
<tr><td>All NYT (14,855)</td><td>Hard</td><td>Best avg (any)</td><td><code>TROMP</code></td><td>4.44719</td><td>66,063</td><td>12</td><td>2</td><td>Verified upper bound</td></tr>
</tbody></table>
<h2 id="how">How it works</h2>
<ul>
<li><strong>Exhaustive all-14,855-starter proofs:</strong> A C++20 NEON/AVX2 exact branch-and-bound solver (<code>solver/exact_minisum.cpp</code> in <a href="https://github.com/yujieteo/wordle-solver" rel="noopener noreferrer"><code>yujieteo/wordle-solver</code> ↗</a>) exhaustively checks all 14,855 valid starting words (<code>--global</code>) in both Normal and Hard Mode, proving <strong>11</strong> global optima and proving <code>0/14,855</code> starters win in 4 on 2,315/2,983/3,209 and <code>0/14,855</code> starters win in 5 on <code>nyt-3209</code> Hard Mode (proving exact Hard max = 6). Three standalone zero-pruning provers (<code>solver/prove_minimax_bounds.py</code>, <code>solver/prove_hard_lb.cpp</code>, and <code>solver/prove_avg_lb.cpp</code>) prove across all 14,855 valid guesses that <code>all-14855</code> Normal Mode has exact minimax = 6 and <code>Avg ≥ 3.75160</code>, while Hard Mode has minimax ≥ 7 and <code>Avg ≥ 3.80828</code>. All 23 raw proof transcripts, brute-force oracle self-tests, tree verification logs, 134 SHA-256 checksums, and a one-command reproduction script are published in <a href="https://github.com/yujieteo/wordle-solver/blob/main/proofs/PROOF_SUMMARY.md" rel="noopener noreferrer"><code>proofs/PROOF_SUMMARY.md</code> ↗</a>.</li>
<li><strong>Minimax, stochastic &amp; full-lexicon trees:</strong> Trap-aware Hard Mode minimax in <code>solver/solver.cpp</code> constructs verified max-9 Hard Mode trees on all 14,855 words (<code>CLAMP</code>, <code>TRUMP</code>, <code>CHOMP</code>) alongside max-6 Normal trees (<code>TARNS</code>, <code>LANTS</code>, <code>LARNT</code>) and Greedy/stochastic trees; <code>solver/bellman_p4.cpp</code> solves exact depth-4 Bellman <code>P(win ≤ 4)</code> trees audited to 6 decimal places.</li>
<li><strong>Live fallback:</strong> If you type your own starting word, click “Change word” on any step, or widen to all 14,855 words mid-game, an in-browser TypeScript solver computes the next guess locally (matching the active objective) with no network requests.</li>
<li><strong>Keyboard shortcuts:</strong> Focus any letter tile and press <code>0</code> or <code>B</code> (absent), <code>1</code> or <code>Y</code> (present), or <code>2</code> or <code>G</code> (correct) to fill tiles left to right.</li>
</ul>
<h2 id="limits">What it leaves out</h2>
<ul>
<li>On the three curated dictionaries (<code>Classic 2,315</code>, <code>NYT core 2,983</code>, <code>NYT expanded 3,209</code>), both worst-case max and best average (within 6 guesses) are 100% proven exact across all 14,855 starters; only tie-breaking minimum leaf counts at fixed max depth (<code>RATED</code>, <code>CLAMP</code>) use beam search. On <code>all-14855</code>, every lower bound and upper bound in the summary table is mathematically proven or word-by-word verified, with remaining exact gaps of <code>[7, 9]</code> for Hard Mode worst-case max, <code>[3.75160, 4.10104]</code> for Normal average, and <code>[3.80828, 4.44719]</code> for Hard average.</li>
<li>The New York Times edits its curated answer pool without public notice. When a daily answer falls outside the <code>2026-06-03</code> snapshot of 3,209 words, widening to all 14,855 valid guesses still covers it.</li>
<li>All tree lookups and live solving run locally in your browser; this site sees nothing you enter.</li>
</ul></article>`;
  return shell("Wordle solver", "Optimal average and adversarial minimax Wordle decision trees on the 2026 NYT dictionary (3,209 expanded answers and all 14,855 valid words), in normal and hard mode.", HEADER, `<main class="wrap page">${article}</main>`, ["kit/wordle.js"], "", "/wordle-solver/");
}

// Interactive 3D web viewer for "Building Singapore with Agents" — implementation of
// Li et al. (arXiv:2612.07444, kyleleey.github.io/city_agent_web) for Singapore using
// Google Gemini 4 / 3.5 models and a zero-dependency WebGL2 2-draw-call URDF viewer.
export function sgCityAgentPage(): string {
  const article = `<article><h1>Building Singapore with Agents</h1>
<p class="meta muted">15 Dec 2026 · Articulated 3D digital twins of Singapore from map coordinates · <a href="https://github.com/yujieteo/singapore-city-agent" rel="noopener noreferrer">Source on GitHub ↗</a> · <a href="https://arxiv.org/abs/2612.07444" rel="noopener noreferrer">Reference paper (arXiv:2612.07444) ↗</a> · <a href="https://kyleleey.github.io/city_agent_web/" rel="noopener noreferrer">Original NYC project page ↗</a></p>
<p>An open-source implementation of <em>Building New York City with Agents</em> adapted to the <strong>entire island of Singapore</strong> and powered by <strong>Google Gemini 4 / 3.5</strong> models via the <code>google-genai</code> Interactions API. All <strong>130,487</strong> deduplicated OpenStreetMap buildings inside Singapore’s national boundary (<strong>102,294</strong> labelled via building tags, suppressed-parent inheritance, interior POI/address nodes, and campus/estate joins; 2,511 coplanar parent shells suppressed; −4 cm party-wall joints; full 3D L3–L5 architectural reticulation streamed from compact <code>SGT4</code> binary tiles across a parallel Web Worker pool; 2,961 stratified rainforest reserves/parks/lawns; 92 multipolygon reservoirs &amp; rivers; 101,494 GPU-instanced 4-species tropical trees including the 18 Gardens by the Bay Supertrees; and 13,863 mapped street objects) are placed on a zero-flicker, hardware-PCF shadow-mapped, chunk-culled WebGL2 3D map optimised for desktop and iPhone Safari, paired with 16 full articulated URDF hero landmarks, a six-level building SDK (<code>bsdk_v4</code>), a six-step deterministic compiler, and 10 gate-verified Singapore architectural skills.</p>
<div id="sg-city-agent"><noscript><p>The interactive 3D WebGL2 viewer needs JavaScript. The compiled manifest, URDF-quantised building bundles, and skill metadata are served directly at <a href="/singapore-city-agent/data/manifest.json"><code>/singapore-city-agent/data/manifest.json</code></a> and in <a href="https://github.com/yujieteo/singapore-city-agent" rel="noopener noreferrer"><code>yujieteo/singapore-city-agent</code> ↗</a>.</p></noscript></div>
<h2 id="google-models">Google Gemini model stack &amp; architecture</h2>
<p>The harness replaces the paper’s mixed model stack with current Google Gemini models over the <code>google-genai</code> Interactions API (<code>client.interactions.create</code>) and supports both the tool-sandboxed API loop and the headless CLI instantiation:</p>
<table><thead><tr><th>Stage / role</th><th>Google model</th><th>Thinking level</th><th>Purpose</th></tr></thead><tbody>
<tr><td>Strong builder &amp; coder</td><td><code>gemini-4-carbon</code> / <code>gemini-4-neon</code></td><td><code>high</code> / <code>xhigh</code></td><td>Authors rich L3–L5 building programs and repairs refinement defects</td></tr>
<tr><td>Visual critic &amp; VLM ranker</td><td><code>gemini-4-neon</code></td><td><code>high</code></td><td>Detects local geometry defects against references; ranks realism, fidelity &amp; detail</td></tr>
<tr><td>Base &amp; evolved city-scale builder</td><td><code>gemini-4-hydrogen</code></td><td><code>high</code></td><td>Scales across districts using distilled Singapore L4/L5 skills</td></tr>
<tr><td>High-throughput city scale</td><td><code>gemini-3.5-flash-lite</code></td><td><code>medium</code></td><td>Lowest-cost execution for repetitive precinct fill blocks</td></tr>
<tr><td>Stateless judge &amp; grounding</td><td><code>gemini-4-hydrogen</code> + <code>gemini-decision-1</code></td><td><code>medium</code></td><td>Stateless defect verdict (<code>store=False</code>) and Google Search / Maps grounding</td></tr>
</tbody></table>
<h2 id="how-it-works">How the harness and WebGL2 viewer work</h2>
<ul>
<li><strong>Headless geometry kernel (<code>bsdk_v4</code>):</strong> Built purely on <code>trimesh</code>, <code>manifold3d</code>, <code>shapely</code>, and <code>numpy</code> so districts compile headless in parallel with zero Blender dependency — providing solid primitives, manifold booleans, classical/tropical swept moldings, spline tubes, modifiers, and deformations.</li>
<li><strong>Six-step compiler &amp; three acceptance gates:</strong> Every <code>building.py</code> passes import sandboxing, execution, structural validation, root connectivity, <code>run_tests()</code> + declared facts, and URDF + OBJ export. Every distilled skill in <code>sgcity.library</code> passes a synthetic 4-storey host function test, static AST form check, and replay swap check.</li>
<li><strong>Zero-dependency WebGL2 2-draw-call rendering:</strong> Each exported asset is packed into an <code>int16</code>-quantised gzipped payload decoded natively via <code>DecompressionStream("gzip")</code>. All static and articulated parts render in two draw calls (opaque + translucent glass) using a WebGL2 <code>RGBA32F</code> bone-matrix texture so doors, louvered shutters, sliding sashes, and lift cabs animate smoothly at 60 fps under this site’s strict <code>default-src 'self'</code> Content-Security-Policy.</li>
</ul>
<h2 id="limits">Epistemic notes &amp; scope</h2>
<ul>
<li>The 16 Singapore buildings and 2 assembled precincts served on this page were authored through the CLI harness instantiation grounded to real OpenStreetMap way IDs and coordinates, then compiled and verified by the same six-step compiler and three skill acceptance gates used by the API harness.</li>
<li>Running the live Gemini API builder, visual refinement, and VLM ranking commands locally requires setting <code>GEMINI_API_KEY</code> in <a href="https://github.com/yujieteo/singapore-city-agent" rel="noopener noreferrer"><code>yujieteo/singapore-city-agent</code> ↗</a>.</li>
<li>All 3D decoding and rendering runs locally in your browser; nothing is sent to any external server.</li>
</ul></article>`;
  return shell("Building Singapore with Agents", "Interactive 3D articulated digital twins of Singapore landmarks, heritage shophouses, HDB heartlands, evolved skills, and street objects powered by a six-level building SDK and Google Gemini harness.", HEADER, `<main class="wrap page">${article}</main>`, ["kit/sgcity.js"], "", "/singapore-city-agent/");
}

export function ordinaryLifeLabPage(): string {
  const article = `<article><h1>Ordinary Life Lab</h1>
<p class="meta muted">15 Dec 2026 · Schema-driven epistemic workbench for historical &amp; empirical forensics · <a href="https://github.com/yujieteo/ordinary-life-lab" rel="noopener noreferrer">Source on GitHub ↗</a> · <a href="/ordinary-life-lab/data/scenario-pack.schema.json">ScenarioPack JSON Schema</a> · <a href="/ordinary-life-lab/data/manifest.json">Pack Manifest</a></p>
<p>Reconstruct ordinary life from raw archival fragments under uncertainty instead of reading pre-digested summaries. This workbench distils nineteen 2026 archival, bi-temporal, historiographical, and spatial-simulation papers into five orthogonal epistemic primitives running over an open declarative Scenario Pack schema: <strong>Singapore 1901–1907</strong> (Kreta Ayer shophouse &amp; rickshaw economy), <strong>New York City 1900–1901</strong> (97 Orchard Street dumbbell tenement), and <strong>Soho, London 1854</strong> (Broad Street pump &amp; everyday water routines) — plus drop-in JSON loading for any unseen historical or non-historical forensic domain with zero code changes.</p>
<div id="ordinary-life-lab"><noscript><p>The interactive workbench needs JavaScript. The primary-source Scenario Packs and JSON Schema are served directly at <a href="/ordinary-life-lab/data/manifest.json"><code>/ordinary-life-lab/data/manifest.json</code></a> and <a href="/ordinary-life-lab/data/scenario-pack.schema.json"><code>/ordinary-life-lab/data/scenario-pack.schema.json</code></a>, and in <a href="https://github.com/yujieteo/ordinary-life-lab" rel="noopener noreferrer"><code>yujieteo/ordinary-life-lab</code> ↗</a>.</p></noscript></div>
<h2 id="architecture">Five orthogonal epistemic primitives</h2>
<table><thead><tr><th>Stage</th><th>Research lineage</th><th>Objective invariant checked</th></tr></thead><tbody>
<tr><td><strong>1. ArchiveLens</strong></td><td>Mabillon (<code>2612.11774</code>), VLM Ensembles (<code>2612.16771</code>), RealHDR (<code>2612.17201</code>)</td><td>100% auto-accept calibration at <code>τ = 0.78</code>; degraded fields locked until historian zoom verification</td></tr>
<tr><td><strong>2. TemporalLedger</strong></td><td>WriTrace (<code>2612.21949</code>), <code>post-graph-rag</code> (<code>2612.14093</code>), TimelineAgent (<code>2610.25733</code>), CoSTA (<code>2610.38450</code>)</td><td>Strictly additive bi-temporal log (<code>valid_time × recorded_at</code>), exact character-offset spans, Allen-interval anachronism detection</td></tr>
<tr><td><strong>3. HegelLineage</strong></td><td>The Hegel Machine (<code>2612.13350</code>), WorkMem (<code>2612.20547</code>)</td><td>Immutable Workspace Context separated from revisable Workspace Memory; monotonic domain-narrowing without erasing refuted laws</td></tr>
<tr><td><strong>4. SpatialABM</strong></td><td>Deterministic Narrative Gravity (<code>2611.11212</code>), Building NYC (<code>2612.07444</code>), FCEarth (<code>2612.13564</code>), DIRA (<code>2612.19155</code>), ArchaeoRestore (<code>2612.18421</code>)</td><td>Locked intact survey geometry vs. hatched inferred reconstruction; conservation laws verified by bit-exact FIPS 180-4 SHA-256 digests</td></tr>
<tr><td><strong>5. Governance &amp; Transfer</strong></td><td>TraceMetis (<code>2612.05953</code>), ELG (<code>2612.22093</code>), ECHOES (<code>2610.34865</code>), Code2LiveDeck (<code>2612.11425</code>), Revise/Replan/Remember (<code>2612.21802</code>)</td><td>Root-intent divergence scoring, causal-dependency-checked live deck, and Wineburg unseen-source transfer probes</td></tr>
</tbody></table>
<h2 id="epistemic-limits">Epistemic notes &amp; verification</h2>
<ul>
<li>Every bundled Scenario Pack grounds its archival extracts and numeric ranges in real primary literature (W. J. Simpson 1907, Straits Settlements Blue Books 1901, 1900 U.S. Census for 97 Orchard St, De Forest &amp; Veiller 1903, John Snow 1855, and Rev. Henry Whitehead 1855), with simplified folio summaries where original manuscript scans are not embedded.</li>
<li>Zero scenario-specific branches exist in the engine: automated tests in <a href="https://github.com/yujieteo/ordinary-life-lab" rel="noopener noreferrer"><code>yujieteo/ordinary-life-lab</code> ↗</a> prove blind transfer by running an unseen 1986 Challenger O-ring engineering forensics pack through all five primitives.</li>
<li>All simulation runs, ledger queries, and custom pack validations run locally in your browser; nothing is sent to any external server.</li>
</ul></article>`;
  return shell("Ordinary Life Lab", "Schema-driven epistemic workbench for learning the history of ordinary life from raw archival fragments under uncertainty: Mabillon zoom-verification, bi-temporal WriTrace ledgers, Hegel-Machine domain narrowing, and SHA-256 spatial micro-simulations.", HEADER, `<main class="wrap page">${article}</main>`, ["kit/ordinarylife.js"], "", "/ordinary-life-lab/");
}

export function minuteCrypticPage(): string {
  const article = `<article><h1>One-minute Guardian cryptic</h1>
<p class="meta muted">16 Dec 2026 · 80 parse-verified single-word Guardian clues · 17 favourite setters · <a href="https://github.com/yujieteo/minute-cryptic" rel="noopener noreferrer">Source on GitHub ↗</a> · <a href="/minute-cryptic/data/clues.json">Verified Corpus JSON</a></p>
<p>One real Guardian clue, one calm minute, zero streak guilt. Tap the definition words at the start or end to train parse discrimination, or type straight into the tiles. The syllabus follows Alan Connor’s <a href="https://www.theguardian.com/crosswords/crossword-blog/2024/oct/21/how-to-solve-cryptic-crosswords-the-ultimate-beginners-guide" rel="noopener noreferrer">Guardian beginner’s guide ↗</a>, scheduled by a <a href="https://www.justinmath.com/files/the-math-academy-way.pdf" rel="noopener noreferrer">Math Academy Way ↗</a> Fractional Implicit Repetition (FIRe) knowledge graph and paired with <a href="/essays/joe-hudson-toolkit/#problems-these-feelings-cause">Joe Hudson’s anti-procrastination loop</a> right where stuckness hits.</p>
<div id="minute-cryptic"><noscript><p>The interactive trainer needs JavaScript. The 80 mechanically verified Guardian clues and parse ASTs are served directly at <a href="/minute-cryptic/data/clues.json"><code>/minute-cryptic/data/clues.json</code></a> and in <a href="https://github.com/yujieteo/minute-cryptic" rel="noopener noreferrer"><code>yujieteo/minute-cryptic</code> ↗</a>.</p></noscript></div>
<h2 id="how-it-works">How the three parts work together</h2>
<ul>
<li><strong>Mechanically verified Guardian corpus (80 clues, 17 setters):</strong> Every clue is taken verbatim from published Guardian Quick Cryptic, Quiptic, Everyman, Cryptic, and Prize puzzles by Araucaria, Paul, Rufus, Picaroon, Nutmeg, Tramp, Philistine, Boatman, Vlad, Vulcan, Pasquale, Brummie, Qaos, Puck, Everyman, Carpathian, and Brendan. Each clue carries a typed Ximenean parse AST verified by <code>verifyClue()</code> so letter operations evaluate deterministically to the exact Guardian answer.</li>
<li><strong>Math Academy Way HSRS &amp; FIRe (18-node DAG):</strong> Compound Guardian clues (Tier 3) encompass atomic tricks (Tiers 1–2) via weighted edges. Passing a compound clue propagates fractional implicit credit downward (1.45× Spaced Repetition Compression over 90 simulated days vs. flat SRS); missing a clue propagates penalty upward and queues a targeted prerequisite refresher. Strict interleaving prevents blocked-practice illusion of fluency, and Quick-Cryptic scaffolding fades automatically as mastery rises.</li>
<li><strong>Joe Hudson anti-procrastination loop (no streaks, no shame):</strong> Streaks and red countdowns trigger the Golden Algorithm (avoiding feeling stuck or foolish makes you put off practice, which keeps you stuck). Instead, the 1-minute pace bar stays quiet, Alan Connor’s rule #1 (“there is no such thing as cheating”) unlocks guilt-free 3-step parsing, and tapping <strong>Stuck?</strong> opens a 10-second <em>Double Blind</em> + <em>VIEW</em> check-in drawn from <a href="/essays/joe-hudson-toolkit/#problems-these-feelings-cause">the Joe Hudson toolkit</a>.</li>
</ul>
<h2 id="limits">Epistemic notes &amp; what would show this works</h2>
<ul>
<li>The parse verifier proves mechanical soundness for deterministic letter operations (anagrams, hidden words, acrostics, alternations, reversals, deletions, containers, charades, substitutions, cycles); phonetic homophones, spoonerisms, and cryptic puns remain human-judged against published Guardian solutions.</li>
<li>Emotional inquiry prompts are coaching practices, not clinical therapy; see <a href="/essays/joe-hudson-toolkit/#read-this-first">Read this first</a>.</li>
<li>What would falsify this trainer for a real beginner: after 14 one-minute days, failing to improve unassisted definition-boundary accuracy on unseen Monday Guardian clues, or still putting off starting as much as with a full 15×15 grid.</li>
<li>All learning state stays in your browser’s <code>localStorage</code>; nothing is sent to any external server.</li>
</ul></article>`;
  return shell("One-minute Guardian cryptic", "One-minute single-word cryptic crossword trainer with 80 parse-verified Guardian clues from 17 favourite setters, a Math Academy Way FIRe knowledge graph, and Joe Hudson’s anti-procrastination loop.", HEADER, `<main class="wrap page">${article}</main>`, ["kit/cryptic.js"], "", "/minute-cryptic/");
}

export function apiPage(apis: PostApi[], all: Table[]): string {
  const rows: string[] = [];
  for (const api of apis) rows.push(`<tr><td><a href="/api/${api.post.slug}/index.txt">${escapeHtml(api.post.title)}</a></td><td>${day(api.post.date)}</td><td>${day(api.asOf)}</td><td>${api.parts.length}</td></tr>`);
  const posts = `<table><thead><tr><th>Post index</th><th>Published</th><th>Text as of</th><th>Section files</th></tr></thead><tbody>${rows.join("")}</tbody></table>`;
  const tableRows = all.map((table) => `<tr><td><a href="/${table.path}"><code>/${table.path}</code></a></td><td>${escapeHtml(table.title)}</td><td>${table.rows.length}</td></tr>`);
  const feedRows = FEEDS.map((feed) => `<tr><td><a href="${feed.path}"><code>${feed.path.replace(SITE, "")}</code></a></td><td>${escapeHtml(feed.title)}, rebuilt by the server</td><td></td></tr>`);
  const article = `<article><h1>API for AI agents</h1>
<p>This site has a text version for agents that cannot ask a follow-up question and will cite what they read. It is a set of static files: no key, no login. Every file has a size, a SHA-256 and an as-of date in <a href="/api/manifest.json"><code>/api/manifest.json</code></a>, and every table has typed columns in <a href="/api/datapackage.json"><code>/api/datapackage.json</code></a> (Frictionless Table Schema). New posts are syndicated in <a href="/atom.xml"><code>/atom.xml</code></a> and every public HTML page is listed in <a href="/sitemap.xml"><code>/sitemap.xml</code></a>.</p>
<h2 id="use">How an agent reads it</h2>
<ol>
<li>Fetch <a href="/llms.txt"><code>/llms.txt</code></a>. It lists every post and table in one line each.</li>
<li>For a post, fetch its index, <code>/api/POST/index.txt</code>. It lists one file per heading with its size. Fetch only the sections needed.</li>
<li>For a table, read the rows needed. Every row has <code>as_of</code>, the day its newest fact was read, and <code>source</code>, where. An answer cites both.</li>
</ol>
<p>To point an agent here, give it this line: <code>Read https://teoyujie.org/llms.txt and follow its steps.</code></p>
<h2 id="posts">Posts</h2>
${posts}
<h2 id="tables">Tables</h2>
<table><thead><tr><th>Address</th><th>What it holds</th><th>Rows</th></tr></thead><tbody>${tableRows.join("")}${feedRows.join("")}</tbody></table>
<h2 id="parity">Dataset parity with interactive pages</h2>
<p>Where an interactive page shows a larger or differently structured dataset than the TSV tables above, the underlying JSON files are served directly alongside the page:</p>
<ul>
<li><strong>Singapore food:</strong> <a href="/api/singapore-food/places.txt"><code>/api/singapore-food/places.txt</code></a> holds the 3,817 ranked places from the fit. The interactive directory on <a href="/essays/singapore-food/">the post</a> loads 11,760 places across <a href="/essays/singapore-food/data/ranked.json"><code>ranked.json</code></a>, <a href="/essays/singapore-food/data/ratings.json"><code>ratings.json</code></a>, <a href="/essays/singapore-food/data/rest.json"><code>rest.json</code></a> (8,299 unranked listings), and <a href="/essays/singapore-food/data/price-examples.json"><code>price-examples.json</code></a>.</li>
<li><strong>Tampines food:</strong> <a href="/api/tampines-food/places.txt"><code>/api/tampines-food/places.txt</code></a> holds the 139 menu-verified places and <a href="/api/tampines-food/dishes.txt"><code>/api/tampines-food/dishes.txt</code></a> holds their 652 dated dishes. The search figure on <a href="/essays/tampines-food/">the post</a> also lists 195 OpenStreetMap-only places without menus.</li>
<li><strong>Definitions that make theorems easy:</strong> <a href="/essays/definitions-that-make-theorems-easy/data/entries.json"><code>entries.json</code></a> indexes all 10,501 entries across 63 MSC2020 subjects (each subject also has a Markdown file under <code>/essays/definitions-that-make-theorems-easy/data/md/</code>).</li>
<li><strong>Using Yes Minister to analyse real bureaucracies:</strong> <a href="/essays/yes-minister-bureaucracy/data/index.json"><code>index.json</code></a> holds the 7 structural mechanisms, 12 live diagnostic symptoms, 4 historical provenance tiers, and all 38 episodes with outcomes and graded real-world incidents.</li>
<li><strong>Singapore errands:</strong> <a href="/singapore-errands/data/index.json"><code>/singapore-errands/data/index.json</code></a> indexes service shops across 40 towns (one JSON per town under <code>/singapore-errands/data/</code>); not duplicated as a TSV table.</li>
<li><strong>Wordle solver:</strong> <a href="/wordle-solver/data/manifest.json"><code>/wordle-solver/data/manifest.json</code></a> indexes the four dictionaries (3,209 NYT 2026 expanded answers, 2,983 core answers, 2,315 classic answers, 14,855 valid words; snapshot <code>2026-06-03</code>, solver trees updated <code>2026-12-15</code>) and 108 verified decision trees (28 proven-exact minisum including 9 exhaustively proven all-14,855-starter global optima, 3 guaranteed max-6 trees on all 14,855 words, 10 audited Bellman <code>P(≤4)</code>, plus minimax and stochastic-luck trees) under <code>/wordle-solver/data/</code>.</li>
<li><strong>Ordinary Life Lab:</strong> <a href="/ordinary-life-lab/data/manifest.json"><code>/ordinary-life-lab/data/manifest.json</code></a> indexes three primary-source Scenario Packs (<code>sg-kreta-ayer-1901</code>, <code>nyc-orchard-1900</code>, <code>soho-broad-st-1854</code>) plus the open <a href="/ordinary-life-lab/data/scenario-pack.schema.json"><code>scenario-pack.schema.json</code></a> contract under <code>/ordinary-life-lab/data/</code>.</li>
<li><strong>One-minute Guardian cryptic:</strong> <a href="/minute-cryptic/data/clues.json"><code>/minute-cryptic/data/clues.json</code></a> holds 80 parse-AST-verified single-word Guardian clues across 18 syllabus nodes and 17 favourite setters, mirrored from <a href="https://github.com/yujieteo/minute-cryptic" rel="noopener noreferrer"><code>yujieteo/minute-cryptic</code> ↗</a>.</li>
</ul>
<h2 id="write">How an agent writes</h2>
<p>Writing needs git access. There is no write endpoint. An agent adds lines to a file in <a href="https://github.com/yujieteo/site">the site repository ↗</a> and opens a pull request; the owner merges and deploys. The build checks every line and stops on a bad one. <a href="/api/notes.txt"><code>/api/notes.txt</code></a> has the full format.</p>
${notesTable()}
<p>To set an agent to work, give it this line with the part you want: <code>Read https://teoyujie.org/api/notes.txt and write notes for PART.</code></p>
<h2 id="rules">What stays the same</h2>
<ul>
<li>A table column is never renamed, retyped or removed. New columns go at the end. The changelog is in <code>datapackage.json</code>.</li>
<li>The address of a section comes from its heading. It changes only if the heading changes.</li>
<li>A file changes only on deploy, except the live tables. <code>Last-Modified</code> and <code>If-Modified-Since</code> work; there is no ETag, so compare the SHA-256 in the manifest instead.</li>
</ul></article>`;
  const head = `<link rel="alternate" type="application/json" title="Manifest" href="/api/manifest.json">\n<link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt">\n`;
  return shell("API for AI agents", "A text version of this site for agents: typed tables and one file per heading, each with a hash and an as-of date.", HEADER, `<main class="wrap page">${article}</main>`, [], head, "/api/");
}

function notesTable(): string {
  const rows: string[] = [];
  for (const part of PARTS) rows.push(`<tr><td>${part.name}</td><td>${escapeHtml(part.does)}</td><td><a href="${part.read}"><code>${part.read}</code></a></td><td><a href="/notes/${part.name}.txt"><code>notes/${part.name}.tsv</code></a></td></tr>`);
  return `<table><thead><tr><th>Part</th><th>What a note does</th><th>List to read</th><th>File to change</th></tr></thead><tbody>${rows.join("")}</tbody></table>`;
}

function money(value: number): string {
  return `S$${value.toFixed(2)}`;
}

function below(deal: Deal): string {
  return deal.below >= 0 ? `${deal.below}% below` : `${-deal.below}% above`;
}


export function dealsPage(seen: Deal[]): string {
  const rows: string[] = [];
  for (const deal of seen) {
    const f = deal.note.fields;
    rows.push(`<tr><td><a href="${escapeHtml(f.url ?? "")}" rel="noopener noreferrer">${escapeHtml(deal.row.name)}</a><br><span class="muted">${escapeHtml(deal.note.text)}</span></td><td>${money(deal.price)}</td><td>${money(deal.row.average)}</td><td>${deal.good ? "<strong>" : ""}${below(deal)}${deal.good ? "</strong>" : ""}</td><td>${escapeHtml(f.shop ?? "")}</td><td>${day(f.date ?? "")}</td></tr>`);
  }
  const table = rows.length > 0 ? `<table><thead><tr><th>Item</th><th>Shelf price</th><th>Average</th><th>Against average</th><th>Shop</th><th>Seen</th></tr></thead><tbody>${rows.join("")}</tbody></table>` : `<p class="muted">No prices have been noted yet.</p>`;
  const article = `<article><h1>Deals seen now</h1>
<p>These are shelf prices that an AI agent saw in a Singapore shop in the last 30 days. Each is set against the latest official average for the same unit, from <a href="/essays/singapore-value-buys/">the post on what Singapore buys</a>. Bold marks a good deal: a price at or under the item's own good-deal price, the low end of what its history and season predict. Fuel has no good-deal price, so a fuel price is never bold. Nobody checked these by hand, so open the link before you buy.</p>
${table}
<p class="muted">Agents add prices as <a href="/api/notes.txt">notes</a>. <a href="/api/deals.txt">Text version</a></p></article>`;
  return shell("Deals seen now", "Shelf prices seen in Singapore shops in the last 30 days, against the official average.", HEADER, `<main class="wrap page">${article}</main>`, [], `<link rel="alternate" type="text/tab-separated-values" title="Deals table" href="/api/deals.txt">\n`, "/deals/");
}

function scoreLine(score: ReturnType<typeof scoreCalls>): string {
  if (score.resolved === 0) return "No call has an outcome yet.";
  return `${score.resolved} of ${score.rows.length} calls have an outcome. ${score.inside} of ${score.resolved} fell inside their 80% range, where about ${Math.round(score.resolved * 0.8)} would if the ranges were right. The point forecast missed by ${score.miss.toFixed(2)}% on average. Percentage-weighted pinball loss: ${score.pinball.toFixed(3)}% (lower is better).`;
}

function verdict(row: ReturnType<typeof scoreCalls>["rows"][number]): string {
  if (!row.outcome) return "open";
  return `${row.inside ? "inside" : "outside"}, ${row.outcome.fields.actual}`;
}


export function callsPage(calls: Note[], outcomes: Note[]): string {
  const score = scoreCalls(calls, outcomes);
  const rows: string[] = [];
  for (const row of score.rows) {
    const f = row.call.fields;
    rows.push(`<tr><td>${escapeHtml(row.call.text)}<br><span class="muted">${escapeHtml(f.model ?? "")}, CPI ${escapeHtml(f.series ?? "")}</span></td><td>${escapeHtml(f.month ?? "")}</td><td>${f.low}&ndash;${f.high}</td><td>${day(f.made ?? "")}</td><td>${escapeHtml(verdict(row))}</td></tr>`);
  }
  const table = rows.length > 0 ? `<table><thead><tr><th>Call</th><th>Month</th><th>80% range</th><th>Made</th><th>Outcome</th></tr></thead><tbody>${rows.join("")}</tbody></table>` : `<p class="muted">No calls yet.</p>`;
  const article = `<article><h1>Calls on Singapore prices</h1>
<p>These are dated calls from <a href="/essays/singapore-value-buys/">the post on what Singapore buys</a>. Each says where a consumer price index will be in a given month, as an 80% range. Each was made before its month and is not changed after. When SingStat publishes the month, a script reads the value and the call is scored here. If the ranges are right, about 8 in 10 outcomes fall inside them.</p>
<p><strong>${escapeHtml(scoreLine(score))}</strong></p>
<p>The point forecast is the model's guess; it is not fitted as the median. For each call, percentage-weighted pinball loss averages terms at levels 0.1, 0.5 and 0.9 for the lower bound, point forecast and upper bound. It divides that loss by the actual index, then averages across resolved calls. The same loss in index points counts more when the actual index is lower. Range coverage and the point forecast's average absolute percentage miss are reported separately.</p>
${table}
<p class="muted">Index values: 2024 = 100. Source of outcomes: <a href="https://tablebuilder.singstat.gov.sg/table/TS/M213751" rel="noopener noreferrer">SingStat table M213751 ↗</a>. <a href="/api/calls.txt">Text version</a></p></article>`;
  return shell("Calls on Singapore prices", "Dated 80% ranges for Singapore consumer prices, scored when SingStat publishes the month.", HEADER, `<main class="wrap page">${article}</main>`, [], `<link rel="alternate" type="text/tab-separated-values" title="Calls table" href="/api/calls.txt">\n`, "/calls/");
}

// httpd answers errors with these files (errdocs in the server's httpd.conf), at any address, /f/ included.
// It fills in $RESPONSE_CODE and $HTTP_ERROR itself, so the generic page fits a 403 as well as a 500.
const NOINDEX = `<meta name="robots" content="noindex">\n`;

export function notFoundPage(): string {
  const article = `<article><h1>Page not found</h1>
<p class="meta muted">404</p>
<p>There is nothing at this address. Shared links under /f/ stop working when their time is up, which is 30 days unless the link said otherwise.</p>
<p><a href="/">Go to the home page</a></p></article>`;
  return shell("Page not found", "There is nothing at this address.", HEADER, `<main class="wrap page">${article}</main>`, [], NOINDEX);
}

export function errorPage(): string {
  const article = `<article><h1>$HTTP_ERROR</h1>
<p class="meta muted">$RESPONSE_CODE</p>
<p>The server did not give you this page.</p>
<p><a href="/">Go to the home page</a></p></article>`;
  return shell("$RESPONSE_CODE $HTTP_ERROR", "The server did not give you this page.", HEADER, `<main class="wrap page">${article}</main>`, [], NOINDEX);
}
