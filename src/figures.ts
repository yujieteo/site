import { escapeHtml } from "./kit/html.ts";

export const FIGURE_KINDS: readonly string[] = ["definitions", "sgfood", "bureaucracy"];

export function figureHtml(kind: string, id: string, alt: string, caption: string, _wide: boolean, view: string): string {
  if (kind === "definitions") return definitionsFigure(id, alt, caption);
  if (kind === "sgfood") return sgfoodFigure(id, alt, caption, view);
  if (kind === "bureaucracy") return bureaucracyFigure(id, alt, caption);
  throw new Error(`unknown figure kind "${kind}"`);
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
export function figureText(_kind: string, _view = ""): string[] {
  return [];
}
