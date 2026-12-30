import { POST_DATA_LINKS, SITE, type PostApi } from "./api.ts";
import { FEEDS, type Table } from "./tables.ts";
import { PARTS } from "./notes.ts";
import { readingMinutes, type Heading, type Paper, type Post } from "./post.ts";
import { escapeHtml } from "./kit/html.ts";
import { THEOREM_EXPLORER_BODY, THEOREM_LEARNER_BODY } from "./theorems-pages.ts";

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
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const canonicalTag = canonical ? `<link rel="canonical" href="${SITE}${canonical}">\n` : "";
  const ogType = canonical?.startsWith("/essays/") ? "article" : "website";
  const ogUrl = canonical ? `<meta property="og:url" content="${SITE}${canonical}">\n` : "";
  const ogTags = `<meta property="og:site_name" content="Yu Jie Teo">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${safeTitle}">
<meta property="og:description" content="${safeDesc}">
${ogUrl}`;
  const mainWithId = /^<main\b[^>]*\bid=/.test(main) ? main : main.replace(/^<main\b/, '<main id="main"');
  return `<!doctype html>
<html lang="en">
<head>
${HEAD}
${canonicalTag}<title>${safeTitle}</title>
<meta name="description" content="${safeDesc}">
${ogTags}${head}</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${header}
${markTables(mainWithId)}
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
      [...(row[1] ?? "").matchAll(/<(td|th)(?:\s+align="[^"]*")?>([\s\S]*?)<\/\1>/g)].map((cell) => ({ head: cell[1] === "th", text: (cell[2] ?? "").replace(/<[^>]+>/g, "").trim() })));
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
      return `<tr>${cells.replace(/<(td|th)(?:\s+align="[^"]*")?>/g, (_tag, tag: string) => {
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
  { href: "/theorem-explorer/", title: "Theorem Explorer", date: "2026-12-30", summary: "Browse 3,748 named mathematical results (2,648 in the Research Atlas) and 11,913 concepts scored on seven dials, with Research ROI, 254 reviewed Q&A notes, prerequisite trees, and arXiv tag popularity." },
  { href: "/theorem-learner/", title: "Theorem Learner", date: "2026-12-30", summary: "Read 3,801 proofs across 2,730 mathematical theorems one step at a time, with Research Atlas context, 254 reviewed Q&A notes, hypothesis diagrams, concept reminders, and a theory graph." },
  { href: "/minute-cryptic/", title: "One-minute Guardian cryptic", date: "2026-12-16", summary: "Practise 10,000 single-word Guardian and Everyman cryptic clues, one minute at a time. Clues are ordered into 18 skills from beginner to compound." },
  { href: "/wordle-solver/", title: "Wordle solver", date: "2026-12-16", summary: "Find the best next Wordle guess on the 2026 New York Times word lists. Covers normal mode, hard mode, and adversarial Wordle." },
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

// Remake of Jonathan Olson's Wordle solver on the 2026 NYT dictionary (3,209 expanded answers, 2,983 core answers,
// classic 2,315 answers, and all 14,855 NYT-accepted words). Its script, kit/wordle.js, loads pre-computed trees
// from /wordle-solver/data/ and falls back to an in-browser solver for custom words or widened dictionaries.
export function wordlePage(): string {
  const article = `<article><h1>Wordle solver</h1>
<p class="meta muted">Updated 16 Dec 2026 · Optimal decision trees on the 2026 NYT Wordle word lists · <a href="https://github.com/yujieteo/wordle-solver" rel="noopener noreferrer">Source on GitHub ↗</a> · <a href="https://github.com/yujieteo/wordle-solver/blob/main/proofs/PROOF_SUMMARY.md" rel="noopener noreferrer">All-14,855 proof certificates ↗</a></p>
<p>Pick a starting word or type your own. Click each letter tile to match your Wordle colours (grey, yellow, green), or click a mini pattern below to jump straight to the next guess.</p>
<p>This remakes <a href="https://jonathanolson.net/wordle-solver/" rel="noopener noreferrer">Jonathan Olson’s Wordle solver ↗</a> for the 2026 New York Times word lists. It adds exact trees for both normal and hard mode, plus adversarial games where the game changes the answer after you guess.</p>
<div id="wordle-solver"><noscript><p>The interactive solver needs JavaScript. The 2026 dictionaries and pre-computed decision trees are served directly under <a href="/wordle-solver/data/manifest.json"><code>/wordle-solver/data/manifest.json</code></a> and on <a href="https://github.com/yujieteo/wordle-solver" rel="noopener noreferrer">GitHub ↗</a>.</p></noscript></div>
<h2 id="adversarial">Adversarial &amp; randomised-adversary modes</h2>
<p>In standard Wordle, the answer is fixed before you start. In adversarial Wordle, the game waits for your guess and then picks a colour pattern that keeps as many answers alive as possible. Use the toggles above to choose one of eight strategies in <strong>Normal</strong> or <strong>Hard mode</strong>:</p>
<ul>
<li><strong>Adaptive (Bayes):</strong> Learns what kind of opponent you are facing as you play, using Bayes’ rule across turns and games. It weighs five opponent types (uniform pattern, linear group size, squared group size, top-3 largest groups, and greedy largest group) and picks the guess most likely to win in 4 or fewer turns. Everything stays in your browser.</li>
<li><strong>Average:</strong> Standard Wordle with a random secret word. Minimises the average number of guesses across the whole word list.</li>
<li><strong>Worst-case:</strong> Assumes a strict opponent that always forces the longest possible game. Minimises the guaranteed worst-case guess count, then the number of words that reach that limit.</li>
<li><strong>Greedy (4-guess):</strong> Built for Absurdle-style games that always pick the largest remaining group of words (breaking ties at random). Plays guaranteed 4-guess hard-mode lines (<code>LAYER → TONUS → WHOMP</code> and <code>SAYER → CUNIT → ALBUM</code>) on the 3,209- and 2,983-word lists, and 5-guess lines on all 14,855 words.</li>
<li><strong>Size-weighted (squared group size, |B|²):</strong> Assumes the opponent picks larger remaining word groups (of size <code>|B|</code>) with probability proportional to <code>|B|²</code>. Computes exact 4-turn win odds (<code>LAYER</code> wins 79.6% in ≤4 and <code>TALER</code> 77.0% in normal mode; <code>ALTER</code> 58.9% and <code>TALER</code> 58.7% in hard mode). Linear size weighting is mathematically the same as <strong>Average</strong> mode.</li>
<li><strong>Top-3 random:</strong> Assumes the opponent chooses at random among the 3 largest non-winning groups each turn.</li>
<li><strong>Uniform pattern:</strong> Assumes the opponent chooses at random among all non-winning colour patterns each turn. For winning in ≤4, <code>CLAMP</code> reaches 99.96% (99.70% in hard mode). For lowest average guesses, rare-letter openers <code>JAMBU</code> (2.67 average, 92.7% in ≤3, 40.3% in 2) and <code>WIZZO</code> (2.78 average on 14,855 words) lead.</li>
<li><strong>Max ≤3 wins:</strong> Maximises the chance of solving in 3 guesses or fewer while keeping a strict worst-case cap.</li>
</ul>
<p>Every pre-computed tree covers 100% of the chosen word list, so you never hit a dead end even if the game behaves unexpectedly. Underlined mini patterns mark worst-case branches, and the same eight modes power the live in-browser solver for any custom starting word.</p>
<h2 id="luck-table">Cross-evaluation against randomised adversaries (3,209 words)</h2>
<p>Each tree below is tested against four randomised opponents at once. The columns show expected guesses under <strong>Top-3 random</strong>, the chance of winning in ≤4 under Top-3, expected guesses under <strong>Size-weighted |B|²</strong>, expected guesses under <strong>Uniform pattern</strong>, and the standard <strong>≤3-guess win rate</strong>.</p>
<table><thead><tr><th>Mode</th><th>Objective</th><th>Starter</th><th>Max</th><th>Top-3 avg</th><th>Top-3 ≤4</th><th>|B|² avg</th><th>Uniform avg</th><th>≤3 wins</th></tr></thead><tbody>
<tr><td>Normal</td><td>Size-weighted (|B|²)</td><td><code>TALER</code></td><td>5</td><td>4.259</td><td>74.1%</td><td>4.200</td><td>2.989</td><td>39.9%</td></tr>
<tr><td>Normal</td><td>Top-3 random</td><td><code>TALER</code></td><td>6</td><td>4.222</td><td>77.8%</td><td>4.252</td><td>2.984</td><td>41.2%</td></tr>
<tr><td>Normal</td><td>Uniform pattern</td><td><code>JAMBU</code></td><td>8</td><td>5.428</td><td>7.4%</td><td>5.713</td><td>2.675</td><td>14.4%</td></tr>
<tr><td>Normal</td><td>Uniform pattern</td><td><code>SALET</code></td><td>8</td><td>5.123</td><td>11.1%</td><td>5.722</td><td>2.850</td><td>30.1%</td></tr>
<tr><td>Normal</td><td>Max ≤3 wins</td><td><code>TRACE</code></td><td>5</td><td>4.926</td><td>7.4%</td><td>4.494</td><td>2.941</td><td>47.5%</td></tr>
<tr><td>Normal</td><td>Min max (fewest at max)</td><td><code>RATED</code></td><td>5</td><td>4.296</td><td>70.4%</td><td>4.223</td><td>2.971</td><td>40.5%</td></tr>
<tr><td>Hard</td><td>Size-weighted (|B|²)</td><td><code>TALER</code></td><td>7</td><td>4.481</td><td>51.9%</td><td>4.490</td><td>3.160</td><td>35.1%</td></tr>
<tr><td>Hard</td><td>Top-3 random</td><td><code>TALER</code></td><td>11</td><td>4.358</td><td>66.7%</td><td>4.788</td><td>3.140</td><td>36.3%</td></tr>
<tr><td>Hard</td><td>Uniform pattern</td><td><code>JAMBU</code></td><td>10</td><td>5.448</td><td>0.0%</td><td>6.018</td><td>2.730</td><td>13.9%</td></tr>
<tr><td>Hard</td><td>Uniform pattern</td><td><code>CLAMP</code></td><td>9</td><td>5.288</td><td>14.8%</td><td>6.344</td><td>2.887</td><td>24.5%</td></tr>
<tr><td>Hard</td><td>Max ≤3 wins</td><td><code>TARSE</code></td><td>6</td><td>5.259</td><td>3.7%</td><td>4.949</td><td>3.205</td><td>43.0%</td></tr>
<tr><td>Hard</td><td>Min max (fewest at max)</td><td><code>CLAMP</code></td><td>6</td><td>4.975</td><td>7.4%</td><td>4.749</td><td>2.954</td><td>34.2%</td></tr>
<tr><td>Hard</td><td>Min max (fewest at max)</td><td><code>RANTS</code></td><td>6</td><td>4.802</td><td>22.2%</td><td>4.627</td><td>3.085</td><td>38.4%</td></tr>
</tbody></table>
<h2 id="dictionary">Why the 2022 dictionary breaks</h2>
<p>Jonathan Olson built his solver in early 2022 using Josh Wardle’s original 2,315 answers and 12,972 valid guesses. Since then, the New York Times raised the valid guess list to <strong>14,855</strong> words (including every 5-letter word in the 12,915-word Collins Scrabble CSW21 list). It also widened WordleBot’s answer pool to <strong>3,209</strong> words—adding words like <code>BALSA</code>, <code>GUANO</code>, <code>SNAFU</code>, <code>KAZOO</code>, <code>BENTO</code>, <code>BLOOP</code>, and <code>YAHOO</code>—and began reusing past answers in February 2026. Any answer outside the original 2,315 words hits “no match found” on 2022 trees.</p>
<p>This solver lets you switch among four dictionaries (NYT snapshot <code>2026-06-03</code>, trees updated <code>2026-12-16</code>):</p>
<ul>
<li><strong>NYT 2026 expanded (3,209 answers):</strong> includes <code>-ED</code> past-tense forms.</li>
<li><strong>All NYT valid words (14,855 answers):</strong> treats every valid guess as a possible answer.</li>
<li><strong>NYT 2026 core (2,983 answers):</strong> excludes <code>-ED</code> past tenses.</li>
<li><strong>Classic Wordle (2,315 answers):</strong> Josh Wardle’s original list, scored against all 14,855 valid guesses.</li>
</ul>
<p>If your board has no match in a smaller list, the solver checks all 14,855 words and lets you widen in one click without losing your guesses.</p>
<h2 id="benchmarks">How to read the tables &amp; verified benchmarks</h2>
<p>All <strong>115</strong> pre-computed trees (updated <code>2026-12-16</code>) are checked word-by-word against 100% of their dictionary. Every Hard Mode tree also passes exact NYT legality checks: green letters stay fixed, and every green or yellow letter appears at least as many times in all later guesses.</p>
<ul>
<li><strong>Lower bound vs. Upper bound:</strong> A <strong>lower bound</strong> is proven mathematically across all 14,855 starting words with no pruning—no valid strategy can beat it. An <strong>upper bound</strong> is achieved by a complete, verified decision tree. When both match, the result is <strong>proven exact</strong>.</li>
<li><strong>Avg &amp; Total:</strong> Mean guesses and total guesses across the whole dictionary, assuming every answer is equally likely. There is no minimum column because a lucky first guess always solves in <strong>1</strong>.</li>
<li><strong>Max &amp; Words at max:</strong> The worst-case number of guesses guaranteed to solve every word, and how many words need that many guesses.</li>
<li><strong>Status labels:</strong> <strong>Proven exact</strong> means the lower and upper bounds match across all 14,855 starters. <strong>Exact (starter)</strong> means proven optimal for that fixed opening word only. <strong>Max proven; beam</strong> means the worst-case limit is proven exact across all 14,855 starters while the tie-breaking average used a fast heuristic (beam search) rather than an exhaustive proof. <strong>Verified upper bound</strong> means a complete verified tree whose global lower bound appears in the summary table.</li>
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
<li><strong>Curated dictionaries (rows 1–6):</strong> All six are <strong>100% proven exact</strong> across all 14,855 starters for both worst-case max and best average within 6 guesses. That includes <code>NYT expanded (3,209)</code> Hard Mode: <code>0 / 14,855</code> starters win in 5, so the exact max is <strong>6</strong> and <code>TARSE</code> (11,832 total, 3.68713 avg) is globally optimal at ≤6.</li>
<li><strong>All NYT (14,855) Normal:</strong> Worst-case max = <strong>6</strong> is proven exact across all 14,855 starters. Because 19 words end in <code>-ills</code> (such as <code>BILLS</code>, <code>FILLS</code>, and <code>HILLS</code>), <code>0 / 14,855</code> win in 5, and 5,272 starters (including <code>SALET</code>, <code>TARES</code>, and <code>TARSE</code>) need at least 7. Guaranteed max-6 trees include <code>TARNS</code> (4.11882), <code>LANTS</code> (4.12992), and <code>LARNT</code> (4.14702, fewest sixes: 370). The unconstrained average lies in <strong>[3.75160, 4.10104]</strong> (proven 2-turn lower bound 55,730 total guesses; verified <code>TARES</code> tree 60,921, max 7).</li>
<li><strong>All NYT (14,855) Hard:</strong> Worst-case max lies in <strong>[7, 9]</strong> across all 14,855 starters. An exhaustive 3-turn proof (skipping no candidates) shows <code>0 / 14,855</code> starters win in 6, 14,615 need ≥8, and 7,219 need ≥11. Verified max-9 trees include <code>CLAMP</code> (379 nines), <code>TRUMP</code> (410 nines), and <code>CHOMP</code> (469 nines). Average guesses lie in <strong>[3.80828, 4.44719]</strong> (proven 2-turn lower bound 56,572 total guesses; verified <code>TROMP</code> tree 66,063, max 12).</li>
</ul>
<h3 id="tree-table">Key packaged trees</h3>
<table><thead><tr><th>Dictionary</th><th>Mode</th><th>Objective</th><th>Starter</th><th>Avg</th><th>Total</th><th>Max</th><th>Words at max</th><th>Status</th></tr></thead><tbody>
<tr><td>Classic (2,315)</td><td>Normal</td><td>Best avg (≤6)</td><td><code>TARSE</code></td><td>3.41555</td><td>7,907</td><td>6</td><td>1</td><td>Proven exact</td></tr>
<tr><td>Classic (2,315)</td><td>Normal</td><td>Min max (best avg)</td><td><code>TARSE</code></td><td>3.41641</td><td>7,909</td><td>5</td><td>69</td><td>Proven exact</td></tr>
<tr><td>Classic (2,315)</td><td>Hard</td><td>Best avg (≤6)</td><td><code>SALET</code></td><td>3.50756</td><td>8,120</td><td>6</td><td>15</td><td>Proven exact</td></tr>
<tr><td>Classic (2,315)</td><td>Hard</td><td>Min max (best avg)</td><td><code>PALET</code></td><td>3.54168</td><td>8,199</td><td>5</td><td>173</td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Normal</td><td>Best avg (≤6)</td><td><code>TARSE</code></td><td>3.51123</td><td>10,474</td><td>6</td><td>4</td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Normal</td><td>Min max (best avg)</td><td><code>TARSE</code></td><td>3.51224</td><td>10,477</td><td>5</td><td>167</td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Normal</td><td>Min max (fewest at max)</td><td><code>RATED</code></td><td>3.58398</td><td>10,691</td><td>5</td><td>64</td><td>Max proven; beam</td></tr>
<tr><td>NYT core (2,983)</td><td>Hard</td><td>Best avg (≤6)</td><td><code>LEAST</code></td><td>3.61683</td><td>10,789</td><td>6</td><td>35</td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Hard</td><td>Best avg (≤6)</td><td><code>SALET</code></td><td>3.62286</td><td>10,807</td><td>6</td><td>35</td><td>Exact (starter)</td></tr>
<tr><td>NYT core (2,983)</td><td>Hard</td><td>Min max (best avg)</td><td><code>SLIPT</code></td><td>3.67583</td><td>10,965</td><td>5</td><td>354</td><td>Proven exact</td></tr>
<tr><td>NYT core (2,983)</td><td>Hard</td><td>Min max (best avg)</td><td><code>PLOAT</code></td><td>3.69695</td><td>11,028</td><td>5</td><td>390</td><td>Exact (starter)</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Normal</td><td>Best avg (≤6)</td><td><code>TARSE</code></td><td>3.55625</td><td>11,412</td><td>6</td><td>11</td><td>Proven exact</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Normal</td><td>Best avg (≤6)</td><td><code>SALET</code></td><td>3.56279</td><td>11,433</td><td>6</td><td>8</td><td>Exact (starter)</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Normal</td><td>Min max (best avg)</td><td><code>TARSE</code></td><td>3.56030</td><td>11,425</td><td>5</td><td>238</td><td>Proven exact</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Normal</td><td>Min max (fewest at max)</td><td><code>RATED</code></td><td>3.60642</td><td>11,573</td><td>5</td><td>106</td><td>Max proven; beam</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Hard</td><td>Best avg (≤6)</td><td><code>TARSE</code></td><td>3.68713</td><td>11,832</td><td>6</td><td>75</td><td>Proven exact</td></tr>
<tr><td>NYT expanded (3,209)</td><td>Hard</td><td>Min max (fewest at max)</td><td><code>CLAMP</code></td><td>3.78062</td><td>12,132</td><td>6</td><td>12</td><td>Max proven; beam</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>Min max (best avg)</td><td><code>TARNS</code></td><td>4.11882</td><td>61,185</td><td>6</td><td>445</td><td>Max proven; beam</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>Min max (best avg)</td><td><code>LANTS</code></td><td>4.12992</td><td>61,350</td><td>6</td><td>411</td><td>Max proven; beam</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>Min max (fewest at max)</td><td><code>LARNT</code></td><td>4.14702</td><td>61,604</td><td>6</td><td>370</td><td>Max proven; beam</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>Best avg (no guess cap)</td><td><code>TARES</code></td><td>4.10104</td><td>60,921</td><td>7</td><td>19</td><td>Verified upper bound</td></tr>
<tr><td>All NYT (14,855)</td><td>Normal</td><td>Best avg (no guess cap)</td><td><code>TARNS</code></td><td>4.10118</td><td>60,923</td><td>7</td><td>15</td><td>Verified upper bound</td></tr>
<tr><td>All NYT (14,855)</td><td>Hard</td><td>Min max (fewest at max)</td><td><code>CLAMP</code></td><td>5.46853</td><td>81,235</td><td>9</td><td>379</td><td>Verified upper bound</td></tr>
<tr><td>All NYT (14,855)</td><td>Hard</td><td>Min max (fewest at max)</td><td><code>TRUMP</code></td><td>5.48495</td><td>81,479</td><td>9</td><td>410</td><td>Verified upper bound</td></tr>
<tr><td>All NYT (14,855)</td><td>Hard</td><td>Min max (fewest at max)</td><td><code>CHOMP</code></td><td>5.62787</td><td>83,602</td><td>9</td><td>469</td><td>Verified upper bound</td></tr>
<tr><td>All NYT (14,855)</td><td>Hard</td><td>Best avg (no guess cap)</td><td><code>TROMP</code></td><td>4.44719</td><td>66,063</td><td>12</td><td>2</td><td>Verified upper bound</td></tr>
</tbody></table>
<h2 id="how">How it works</h2>
<ul>
<li><strong>Exhaustive proofs across all 14,855 starters:</strong> A C++20 branch-and-bound solver (<code>solver/exact_minisum.cpp</code> in <a href="https://github.com/yujieteo/wordle-solver" rel="noopener noreferrer"><code>yujieteo/wordle-solver</code> ↗</a>) checks all 14,855 starting words in Normal and Hard Mode. It proves <strong>11</strong> global optima, shows <code>0 / 14,855</code> starters win in 4 on the curated lists, and shows <code>0 / 14,855</code> win in 5 on <code>nyt-3209</code> Hard Mode. Three standalone zero-pruning provers (<code>solver/prove_minimax_bounds.py</code>, <code>solver/prove_hard_lb.cpp</code>, and <code>solver/prove_avg_lb.cpp</code>) prove the <code>all-14855</code> bounds: Normal max = 6 with <code>Avg ≥ 3.75160</code>, and Hard max ≥ 7 with <code>Avg ≥ 3.80828</code>. All 23 raw proof transcripts, self-tests, tree logs, 134 SHA-256 checksums, and a reproduction script live in <a href="https://github.com/yujieteo/wordle-solver/blob/main/proofs/PROOF_SUMMARY.md" rel="noopener noreferrer"><code>proofs/PROOF_SUMMARY.md</code> ↗</a>.</li>
<li><strong>Adversarial and full-list trees:</strong> <code>solver/solver.cpp</code> builds verified max-9 Hard Mode trees on all 14,855 words (<code>CLAMP</code>, <code>TRUMP</code>, <code>CHOMP</code>), max-6 Normal trees (<code>TARNS</code>, <code>LANTS</code>, <code>LARNT</code>), and Greedy or random-opponent trees. <code>solver/bellman_p4.cpp</code> builds exact 4-guess probability trees checked to 6 decimal places.</li>
<li><strong>Live fallback:</strong> If you type your own starting word, click “Change word”, or widen to all 14,855 words mid-game, a TypeScript solver computes the next guess locally in your browser.</li>
<li><strong>Keyboard shortcuts:</strong> Focus any letter tile and press <code>0</code> or <code>B</code> (absent), <code>1</code> or <code>Y</code> (present), or <code>2</code> or <code>G</code> (correct) to fill tiles left to right.</li>
</ul>
<h2 id="limits">What it leaves out</h2>
<ul>
<li>On the three curated lists (<code>Classic 2,315</code>, <code>NYT core 2,983</code>, <code>NYT expanded 3,209</code>), both worst-case max and best average within 6 guesses are 100% proven exact across all 14,855 starters. Only the tie-breaker trees that minimise worst-case word counts at fixed depth (<code>RATED</code>, <code>CLAMP</code>) use beam search.</li>
<li>On <code>all-14855</code>, every lower and upper bound in the summary table is proven or verified word-by-word. Three exact gaps remain open: <code>[7, 9]</code> for Hard Mode max, <code>[3.75160, 4.10104]</code> for Normal average, and <code>[3.80828, 4.44719]</code> for Hard average.</li>
<li>The New York Times edits its answer pool without notice. If a daily word falls outside the <code>2026-06-03</code> list of 3,209 answers, widening to all 14,855 valid guesses still covers it.</li>
<li>All lookups and live solving run locally in your browser; this site sees nothing you enter.</li>
</ul></article>`;
  return shell("Wordle solver", "Optimal average and adversarial Wordle decision trees on the 2026 NYT word lists (3,209 expanded answers and all 14,855 valid words), in normal and hard mode.", HEADER, `<main class="wrap page">${article}</main>`, ["kit/wordle.js"], "", "/wordle-solver/");
}

export function minuteCrypticPage(): string {
  const article = `<article><h1>One-minute Guardian cryptic</h1>
<p class="meta muted">16 Dec 2026 · 10,000 Guardian &amp; Everyman clues · 18 skills · 37 setters · <a href="https://github.com/yujieteo/minute-cryptic" rel="noopener noreferrer">GitHub ↗</a> · <a href="/minute-cryptic/data/manifest.json">Manifest</a></p>
<p>Practise real Guardian and Everyman cryptic crossword clues in quiet one-minute sessions. Start on a beginner clue type or jump straight into the mixed deck; ask for a hint at any step without breaking a streak.</p>
<div id="minute-cryptic"><noscript><p>Needs JavaScript. Download the 10,000-clue corpus at <a href="/minute-cryptic/data/clues.json.gz"><code>/minute-cryptic/data/clues.json.gz</code></a> (<a href="/minute-cryptic/data/manifest.json">manifest</a>) or on <a href="https://github.com/yujieteo/minute-cryptic" rel="noopener noreferrer">GitHub ↗</a>.</p></noscript></div>
<h2 id="notes">How it works</h2>
<ul>
<li><strong>Clue bank:</strong> 10,000 verbatim single-word Guardian and Everyman clues across 37 crossword setters (compilers). All 10,000 have verified definitions, and 4,231 have automatically checked letter-by-letter wordplay breakdowns.</li>
<li><strong>Skill order and review:</strong> Clues follow an 18-skill sequence from Alan Connor’s <a href="https://www.theguardian.com/crosswords/crossword-blog/2024/oct/21/how-to-solve-cryptic-crosswords-the-ultimate-beginners-guide" rel="noopener noreferrer">Guardian guide ↗</a>, from hidden words to compound clues. Review spacing uses <a href="https://www.justinmath.com/files/the-math-academy-way.pdf" rel="noopener noreferrer">Math Academy Way ↗</a> Fractional Implicit Repetition (FIRe, needing 1.45× fewer reviews by giving credit for easier skills used inside harder clues) and mixes clue types.</li>
<li><strong>No streaks:</strong> A quiet 1-minute pace bar and guilt-free hints replace timers and streaks. When you feel stuck, an optional 10-second reset borrows from <a href="/essays/joe-hudson-toolkit/#problems-these-feelings-cause">Joe Hudson’s toolkit</a> (coaching, not therapy; see <a href="/essays/joe-hudson-toolkit/#read-this-first">Read this first</a>). Your progress stays locally in your browser.</li>
</ul></article>`;
  return shell("One-minute Guardian cryptic", "Practise 10,000 single-word Guardian and Everyman cryptic clues across 18 ordered skills, one minute at a time.", HEADER, `<main class="wrap page">${article}</main>`, ["kit/cryptic.js"], "", "/minute-cryptic/");
}

export function theoremExplorerPage(): string {
  const article = `<article><h1>Theorem Explorer</h1>
<p class="meta muted">30 Dec 2026 · 3,748 results (3,385 scored; 2,648 in Research Atlas across 9 areas, 63 subfields &amp; 6 roles) · 11,913 concepts · <a href="/theorem-learner/">Theorem Learner</a> · <a href="/theorem-explorer/data/manifest.json">Manifest</a></p>
<p class="meta muted">PDFs (Research Atlas — 9 Areas, 63 Subfields × 6 Roles): <a href="/theorem-explorer/pdf/researcher-proofs.pdf">Unified proofs, notes &amp; Info Gain — 2,648 results (2,430 pp.)</a> · <a href="/theorem-explorer/pdf/researcher-recall-list.pdf">All 2,648 recall list, no proofs (377 pp.)</a> · <a href="/theorem-explorer/pdf/researcher-proof-notes.pdf">Reviewed &amp; Q&amp;A log — 254 studied (261 pp.)</a></p>
<p>Browse 3,748 named mathematical results (3,385 scored on seven rubric dials) and 11,913 concepts from mathlib4, nLab, Wikidata, Wikipedia, and TheoremSearch. Explore 2,648 results organised into 9 standard areas, 63 subfields, and 6 empirical roles, with Research ROI, Qual–Quant twins, prerequisite trees, and next-result recommendations.</p>
<noscript><p>The interactive catalogue, prerequisite trees, and exports need JavaScript. Download the dataset manifest at <a href="/theorem-explorer/data/manifest.json"><code>/theorem-explorer/data/manifest.json</code></a> and metadata at <a href="/theorem-explorer/data/meta.json"><code>/theorem-explorer/data/meta.json</code></a>.</p></noscript>
${THEOREM_EXPLORER_BODY}</article>`;
  const head = `<link rel="stylesheet" href="/theorems/theorems.css">\n<link rel="stylesheet" href="/theorem-explorer/app.css">\n`;
  return shell("Theorem Explorer: which result to learn next", "A sortable, evidence-linked catalogue of 3,748 named mathematical results (2,648 in the Research Atlas across 9 areas, 63 subfields and 6 roles) and 11,913 concepts with Research ROI, rubric scores, prerequisite trees, and arXiv tag popularity.", HEADER, `<main class="wrap page">${article}</main>`, ["kit/theorem-explorer.js"], head, "/theorem-explorer/");
}

export function theoremLearnerPage(): string {
  const article = `<article><h1>Theorem Learner</h1>
<p class="meta muted">30 Dec 2026 · 2,730 theorems (all 2,648 Research Atlas entries; 254 reviewed with Q&amp;A notes) · 3,801 proofs · 14,636 steps · <a href="/theorem-explorer/">Theorem Explorer</a> · <a href="/theorem-learner/data/manifest.json">Manifest</a></p>
<p class="meta muted">PDFs (Research Atlas — 9 Areas, 63 Subfields × 6 Roles): <a href="/theorem-explorer/pdf/researcher-proofs.pdf">Unified proofs, notes &amp; Info Gain — 2,648 results (2,430 pp.)</a> · <a href="/theorem-explorer/pdf/researcher-recall-list.pdf">All 2,648 recall list, no proofs (377 pp.)</a> · <a href="/theorem-explorer/pdf/researcher-proof-notes.pdf">Reviewed &amp; Q&amp;A log — 254 studied (261 pp.)</a></p>
<p>Pick any of 2,730 mathematical theorems and walk through 3,801 proofs (14,636 steps) one move at a time. Every Research Atlas entry shows its area, subfield, role, Research ROI, twins, lineage, and reviewed Q&amp;A study notes alongside hypothesis diagrams and concept reminders.</p>
<noscript><p>The interactive proof reader, theory graph, and concept reminders need JavaScript. Download the dataset manifest at <a href="/theorem-learner/data/manifest.json"><code>/theorem-learner/data/manifest.json</code></a> and metadata at <a href="/theorem-learner/data/meta.json"><code>/theorem-learner/data/meta.json</code></a>.</p></noscript>
${THEOREM_LEARNER_BODY}</article>`;
  const head = `<link rel="stylesheet" href="/theorems/theorems.css">\n<link rel="stylesheet" href="/theorem-learner/app.css">\n`;
  return shell("Theorem Learner: proofs from concepts to results", "Read 3,801 proofs across 2,730 mathematical theorems (all 2,648 Research Atlas entries and 254 reviewed Q&A notes) step by step, with hypothesis diagrams, concept reminders on every term, and a theory graph.", HEADER, `<main class="wrap page">${article}</main>`, ["kit/theorem-learner.js"], head, "/theorem-learner/");
}

export function apiPage(apis: PostApi[], all: Table[]): string {
  const rows: string[] = [];
  for (const api of apis) rows.push(`<tr><td><a href="/api/${api.post.slug}/index.txt">${escapeHtml(api.post.title)}</a></td><td>${day(api.post.date)}</td><td>${day(api.asOf)}</td><td>${api.parts.length}</td></tr>`);
  const posts = `<table><thead><tr><th>Post index</th><th>Published</th><th>Text as of</th><th>Section files</th></tr></thead><tbody>${rows.join("")}</tbody></table>`;
  const tableRows = all.map((table) => `<tr><td><a href="/${table.path}"><code>/${table.path}</code></a></td><td>${escapeHtml(table.title)}</td><td>${table.rows.length.toLocaleString("en-US")}</td></tr>`);
  const feedRows = FEEDS.map((feed) => `<tr><td><a href="${feed.path}"><code>${feed.path.replace(SITE, "")}</code></a></td><td>${escapeHtml(feed.title)}, rebuilt by the server</td><td>live</td></tr>`);
  const article = `<article><h1>API for AI agents</h1>
<p>This site publishes a plain-text version for AI agents that read static files and cite their sources. There is no key and no login. Every file has a size, a SHA-256 checksum, and an as-of date in <a href="/api/manifest.json"><code>/api/manifest.json</code></a>, and every table has typed columns in <a href="/api/datapackage.json"><code>/api/datapackage.json</code></a> (Frictionless Table Schema). New posts appear in <a href="/atom.xml"><code>/atom.xml</code></a> and every public HTML page is listed in <a href="/sitemap.xml"><code>/sitemap.xml</code></a>.</p>
<h2 id="use">How an agent reads it</h2>
<ol>
<li>Fetch <a href="/llms.txt"><code>/llms.txt</code></a>. It lists every post and table in one line each.</li>
<li>For a post, fetch its index, <code>/api/POST/index.txt</code>. It lists one file per heading with its size. Fetch only the sections needed.</li>
<li>For a table, read the rows needed. Every row includes <code>as_of</code> (when its newest fact was read) and <code>source</code> (where it came from). Cite both in any answer.</li>
</ol>
<p>To point an agent here, give it this line: <code>Read https://teoyujie.org/llms.txt and follow its steps.</code></p>
<h2 id="posts">Posts</h2>
${posts}
<h2 id="tables">Tables</h2>
<table><thead><tr><th>Address</th><th>What it holds</th><th>Rows</th></tr></thead><tbody>${tableRows.join("")}${feedRows.join("")}</tbody></table>
<h2 id="parity">Data files behind interactive pages</h2>
<p>Where an interactive page loads a larger or differently structured dataset than the tab-separated (TSV) tables above, the underlying JSON files are served alongside the page:</p>
<ul>
<li><strong>Singapore food:</strong> <a href="/api/singapore-food/places.txt"><code>/api/singapore-food/places.txt</code></a> holds the 3,817 ranked places from the rating model. The interactive directory on <a href="/essays/singapore-food/">the post</a> loads 11,760 places across <a href="/essays/singapore-food/data/ranked.json"><code>ranked.json</code></a>, <a href="/essays/singapore-food/data/ratings.json"><code>ratings.json</code></a>, <a href="/essays/singapore-food/data/rest.json"><code>rest.json</code></a> (8,299 unranked listings), and <a href="/essays/singapore-food/data/price-examples.json"><code>price-examples.json</code></a>.</li>
<li><strong>Definitions that make theorems easy:</strong> <a href="/essays/definitions-that-make-theorems-easy/data/entries.json"><code>entries.json</code></a> indexes all 13,539 orthogonal entries across 63 mathematics (MSC2020) subjects, 533 substantive three-character sub-subjects, and 4,956 five-character subtopics, with global leverage rank and prerequisite learning order (each subject also has a Markdown file under <code>/essays/definitions-that-make-theorems-easy/data/md/</code>).</li>
<li><strong>Using Yes Minister to analyse real bureaucracies:</strong> <a href="/essays/yes-minister-bureaucracy/data/index.json"><code>index.json</code></a> holds the 7 structural mechanisms, 12 diagnostic warning signs, 4 evidence-strength tiers, and all 38 episodes with outcomes and graded real-world incidents.</li>
<li><strong>Wordle solver:</strong> <a href="/wordle-solver/data/manifest.json"><code>/wordle-solver/data/manifest.json</code></a> indexes four dictionaries (3,209 NYT expanded, 2,983 NYT core, 2,315 classic, and 14,855 valid words; snapshot <code>2026-06-03</code>, trees updated <code>2026-12-16</code>). It lists 115 verified decision trees under <code>/wordle-solver/data/</code>, including 11 globally proven optimal trees across all 14,855 starters.</li>
<li><strong>One-minute Guardian cryptic:</strong> <a href="/minute-cryptic/data/manifest.json"><code>/minute-cryptic/data/manifest.json</code></a> indexes 10,000 single-word Guardian and Everyman clues (<a href="/minute-cryptic/data/clues.json.gz"><code>clues.json.gz</code></a>, 4,231 automatically checked parses) across 18 skills and 37 setters, mirrored from <a href="https://github.com/yujieteo/minute-cryptic" rel="noopener noreferrer"><code>yujieteo/minute-cryptic</code> ↗</a>.</li>
<li><strong>Theorem Explorer:</strong> <a href="/theorem-explorer/data/manifest.json"><code>/theorem-explorer/data/manifest.json</code></a> indexes 3,748 named mathematical results (3,385 scored on seven rubric dials; 2,648 in the Research Atlas across 9 areas, 63 subfields and 6 roles, with 254 reviewed Q&amp;A notes) and 11,913 concepts across <a href="/theorem-explorer/data/meta.json"><code>meta.json</code></a> and four gzipped packs (<code>core.json.gz</code>, <code>detail.json.gz</code>, <code>concepts.json.gz</code>, <code>popularity.json.gz</code>).</li>
<li><strong>Theorem Learner:</strong> <a href="/theorem-learner/data/manifest.json"><code>/theorem-learner/data/manifest.json</code></a> indexes 2,730 mathematical theorems (all 2,648 Research Atlas entries and 254 reviewed Q&amp;A notes) with 3,801 proofs (14,636 steps) and 11,949 concepts across <a href="/theorem-learner/data/meta.json"><code>meta.json</code></a> and <a href="/theorem-learner/data/core.json.gz"><code>core.json.gz</code></a>.</li>
</ul>
<h2 id="write">How an agent writes</h2>
<p>Writing needs git access; there is no write endpoint. An agent adds lines to a TSV file in <a href="https://github.com/yujieteo/site">the site repository ↗</a> and opens a pull request, and the owner merges and deploys. The build checks every line and stops on a bad one. <a href="/api/notes.txt"><code>/api/notes.txt</code></a> has the full format.</p>
${notesTable()}
<p>To set an agent to work, give it this line with the part you want: <code>Read https://teoyujie.org/api/notes.txt and write notes for PART.</code></p>
<h2 id="rules">What stays the same</h2>
<ul>
<li>A table column is never renamed, retyped or removed. New columns go at the end. The changelog is in <code>datapackage.json</code>.</li>
<li>The address of a section comes from its heading. It changes only if the heading changes.</li>
<li>Static files change only on deploy; only the three server-rebuilt feeds update between deploys. <code>Last-Modified</code> and <code>If-Modified-Since</code> work; there is no ETag, so compare the SHA-256 checksum in the manifest instead.</li>
</ul></article>`;
  const head = `<link rel="alternate" type="application/json" title="Manifest" href="/api/manifest.json">\n<link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt">\n`;
  return shell("API for AI agents", "A text version of this site for agents: typed tables and one file per heading, each with a hash and an as-of date.", HEADER, `<main class="wrap page">${article}</main>`, [], head, "/api/");
}

function notesTable(): string {
  const rows: string[] = [];
  for (const part of PARTS) rows.push(`<tr><td>${part.name}</td><td>${escapeHtml(part.does)}</td><td><a href="${part.read}"><code>${part.read}</code></a></td><td><code>notes/${part.name}.tsv</code> (<a href="/notes/${part.name}.txt">mirror</a>)</td></tr>`);
  return `<table><thead><tr><th>Part</th><th>What a note does</th><th>List to read</th><th>Git file &amp; text mirror</th></tr></thead><tbody>${rows.join("")}</tbody></table>`;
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
