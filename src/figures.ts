import { foodFigure } from "./kit/food.ts";
import { lifeFigure, lifeText } from "./kit/life.ts";
import { backedText } from "./kit/food-backed.ts";
import { figureWidth } from "./kit/scale.ts";
import { escapeHtml } from "./kit/html.ts";

export const FIGURE_KINDS: readonly string[] = ["food", "life", "definitions", "sgfood", "bureaucracy"];

const LIFE_NOSCRIPT = `<noscript><p>Interactive controls need JavaScript. Backing data tables: <a href="/api/prices.txt">prices</a>, <a href="/api/products.txt">products</a>, <a href="/api/checks.txt">product checks</a>, <a href="/api/advice.txt">advice</a>, <a href="/api/calls.txt">CPI calls</a>, <a href="/api/deals.txt">deals</a> (<a href="/api/datapackage.json">Frictionless schema</a>).</p></noscript>`;
const FOOD_NOSCRIPT = `<noscript><p>Interactive sorting and filtering need JavaScript. Backing data tables: <a href="/api/tampines-food/places.txt">Tampines food places (TSV, 139 menu-verified places)</a>, <a href="/api/tampines-food/dishes.txt">dish prices (TSV)</a>, and <a href="/api/datapackage.json">table schemas</a>.</p></noscript>`;

export function figureHtml(kind: string, id: string, alt: string, caption: string, wide: boolean, view: string): string {
  if (kind === "definitions") return definitionsFigure(id, alt, caption);
  if (kind === "sgfood") return sgfoodFigure(id, alt, caption, view);
  if (kind === "bureaucracy") return bureaucracyFigure(id, alt, caption);
  const drawn = kind === "life" ? lifeFigure(id) : foodFigure(view, id, figureWidth(wide));
  const body = drawn.split('aria-label="ALT"').join(`aria-label="${escapeHtml(alt)}"`);
  const fallback = kind === "life" ? LIFE_NOSCRIPT : view === "backed" || view === "find" ? FOOD_NOSCRIPT : "";
  return `<figure id="${id}" data-kind="${kind}"${view === "" ? "" : ` data-view="${view}"`}${wide ? " data-wide" : ""}><div class="frame">${body}${fallback}</div><figcaption>${caption}</figcaption></figure>`;
}

// The list of a post's entries. Its script draws the list from the post's data/ folder, which the build copies next
// to the page. Without the script, the reader gets the subject pages that the split post lists under "Sections".
function definitionsFigure(id: string, alt: string, caption: string): string {
  const slug = id.replace(/-\d+$/, "");
  const fallback = `<noscript><p>The searchable list needs JavaScript. Backing data: <a href="/essays/${slug}/data/entries.json">entries index (JSON)</a>, <a href="/essays/${slug}/data/msc3.json">top-down mastery rankings (JSON)</a>, and <a href="/api/${slug}/index.txt">plain-text section index</a>. Every entry is also on its subject page, listed under <a href="#sections">Sections</a>.</p></noscript>`;
  return `<figure id="${id}" data-kind="definitions" data-data="/essays/${slug}/data/"><div class="defs" role="region" aria-label="${escapeHtml(alt)}"><p class="muted defs-wait">Loading the list…</p>${fallback}</div><figcaption>${caption}</figcaption></figure>`;
}

// A list of the Singapore food post. Its script draws the list from the post's data/ folder. Without the script, the
// reader has the worked comparison in the post.
function sgfoodFigure(id: string, alt: string, caption: string, view: string): string {
  const slug = id.replace(/-\d+$/, "");
  const fallback = `<noscript><p>The interactive directory needs JavaScript. Backing data: <a href="/api/singapore-food/places.txt">ranked places table (TSV)</a>, <a href="/essays/${slug}/data/ranked.json">ranked directory (JSON)</a>, <a href="/essays/${slug}/data/ratings.json">review ratings (JSON)</a>, <a href="/essays/${slug}/data/rest.json">unranked directory places (JSON)</a>, <a href="/essays/${slug}/data/price-examples.json">price examples (JSON)</a>, and <a href="/api/datapackage.json">table schemas</a>. The worked example below explains one branch’s score.</p></noscript>`;
  return `<figure id="${id}" data-kind="sgfood" data-view="${escapeHtml(view)}" data-data="/essays/${slug}/data/"><div class="sgf" role="region" aria-label="${escapeHtml(alt)}"><p class="muted sgf-wait">Loading the list…</p>${fallback}</div><figcaption>${caption}</figcaption></figure>`;
}

// Interactive diagnostic and 38-episode index for the Yes Minister bureaucracy essay.
function bureaucracyFigure(id: string, alt: string, caption: string): string {
  const slug = id.replace(/-\d+$/, "");
  const fallback = `<noscript><p>The interactive diagnostic tool needs JavaScript. Backing data: <a href="/essays/${slug}/data/index.json">mechanisms, symptoms, and 38-episode dataset (JSON)</a> and <a href="/api/${slug}/index.txt">plain-text section index</a>. All seven mechanisms, the six-step protocol, and all 38 episodes appear in full below.</p></noscript>`;
  return `<figure id="${id}" data-kind="bureaucracy" data-data="/essays/${slug}/data/"><div class="bur frame" role="region" aria-label="${escapeHtml(alt)}"><p class="muted bur-wait">Loading the diagnostic tool…</p>${fallback}</div><figcaption>${caption}</figcaption></figure>`;
}

// The data of a figure as Markdown lines, for the text version. Most figures have none.
export function figureText(kind: string, view = ""): string[] {
  if (kind === "food" && view === "backed") return backedText();
  return kind === "life" ? lifeText() : [];
}
