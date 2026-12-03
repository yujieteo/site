import { existsSync, readFileSync, readdirSync } from "node:fs";
import { FIGURE_KINDS, figureHtml, figureText } from "./figures.ts";

export interface Post {
  slug: string;
  title: string;
  date: string;
  draft: boolean;
  // "split: true" in the front matter: each h2 section with h3 entries gets a page of its own.
  split: boolean;
  summary: string[];
  source: string;
}

export interface Paper {
  slug: string;
  title: string;
  byline: string;
  url: string;
  slogan: string;
  basis: string;
  source: string;
}

export interface Heading {
  id: string;
  text: string;
}

const WORDS_PER_MINUTE = 220;

const ALLOWED_KEYS = new Set(["title", "date", "summary", "draft", "split"]);

function isRealDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const [y = 0, m = 0, d = 0] = date.split("-").map(Number);
  const made = new Date(Date.UTC(y, m - 1, d));
  return made.getUTCFullYear() === y && made.getUTCMonth() === m - 1 && made.getUTCDate() === d;
}

export function parsePost(slug: string, raw: string): Post {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`${slug}: slug must be lowercase letters, digits and hyphens`);
  raw = raw.replaceAll("\r\n", "\n");
  if (!raw.startsWith("---\n") || !raw.includes("\n---\n", 3)) throw new Error(`${slug}: missing front matter delimiter`);
  const parts = raw.split("\n---\n");
  const head = (parts[0] ?? "").replace(/^---\n/, "");
  const post: Post = { slug, title: "", date: "", draft: false, split: false, summary: [], source: parts.slice(1).join("\n---\n").trim() };
  for (const line of head.split("\n")) {
    if (line.trim() === "") continue;
    const at = line.indexOf(": ");
    if (at < 1) throw new Error(`${slug}: malformed front matter line "${line}" (use repeated "summary: ..." lines, not YAML lists)`);
    const key = line.slice(0, at);
    if (!ALLOWED_KEYS.has(key)) throw new Error(`${slug}: unknown front matter key "${key}"`);
    const value = line.slice(at + 2).trim();
    if (key === "title") post.title = value;
    if (key === "date") post.date = value;
    if (key === "summary" && value !== "") post.summary.push(value);
    if (key === "split") {
      if (value !== "true" && value !== "false") throw new Error(`${slug}: split must be true or false`);
      post.split = value === "true";
    }
    if (key === "draft") {
      if (value !== "true" && value !== "false") throw new Error(`${slug}: draft must be true or false`);
      post.draft = value === "true";
    }
  }
  if (post.title === "" || post.date === "" || post.summary.length === 0) throw new Error(`${slug}: a post needs title, date and summary`);
  if (!isRealDate(post.date)) throw new Error(`${slug}: date "${post.date}" must be a real YYYY-MM-DD date`);
  return post;
}

export function readingMinutes(source: string): number {
  const words = source.split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function footnotes(source: string): { body: string; notes: Map<string, string> } {
  const notes = new Map<string, string>();
  const kept: string[] = [];
  for (const line of source.split("\n")) {
    const found = /^\[\^(\w+)\]:\s*(.+)$/.exec(line);
    if (found) notes.set(found[1] ?? "", found[2] ?? "");
    else kept.push(line);
  }
  return { body: kept.join("\n"), notes };
}

function noteHtml(id: string, number: number, text: string): string {
  return `<span class="fn"><button class="fn-ref" type="button" aria-expanded="false" aria-controls="${id}">${number}</button><span class="fn-note" id="${id}" role="note">${text}</span></span>`;
}

export function footnoteHtml(body: string, notes: Map<string, string>): string {
  let out = body;
  let number = 0;
  for (const [id, text] of notes) {
    number++;
    const uses = out.split(`[^${id}]`);
    out = uses[0] ?? "";
    for (let use = 1; use < uses.length; use++) out += noteHtml(use === 1 ? `fn-${number}` : `fn-${number}-${use}`, number, text) + (uses[use] ?? "");
  }
  return out;
}

// The attributes of a "::figure" line, such as kind=food or alt="...", or undefined for any other line.
function figureAttributes(line: string): Map<string, string> | undefined {
  if (!line.startsWith("::figure ")) return undefined;
  const found = new Map<string, string>();
  for (const m of line.slice(9).matchAll(/(\w+)=(?:"([^"]*)"|(\S+))/g)) found.set(m[1] ?? "", m[2] ?? m[3] ?? "");
  return found;
}

export function figures(source: string, slug: string): string {
  const out: string[] = [];
  let index = 0;
  for (const line of source.split("\n")) {
    const a = figureAttributes(line);
    if (!a) {
      out.push(line);
      continue;
    }
    index++;
    const kind = a.get("kind") ?? "";
    const alt = a.get("alt") ?? "";
    const caption = a.get("caption") ?? "";
    if (!FIGURE_KINDS.includes(kind)) throw new Error(`${slug}: figure ${index} has an unknown kind "${kind}"`);
    if (alt === "" || caption === "") throw new Error(`${slug}: figure ${index} needs alt text and a caption`);
    out.push(figureHtml(kind, `${slug}-${index}`, alt, caption, a.get("wide") === "true", a.get("view") ?? ""));
  }
  return out.join("\n");
}

export function figureKinds(source: string): string[] {
  const kinds: string[] = [];
  for (const line of source.split("\n")) {
    const a = figureAttributes(line);
    const kind = a?.get("kind") ?? "";
    if (kind !== "" && !kinds.includes(kind)) kinds.push(kind);
  }
  return kinds;
}

export function headings(html: string): Heading[] {
  const found: Heading[] = [];
  for (const m of html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)) found.push({ id: m[1] ?? "", text: m[2] ?? "" });
  return found;
}

export function textLines(source: string): string[] {
  const lines: string[] = [];
  for (const line of source.split("\n")) {
    const a = figureAttributes(line);
    lines.push(a ? `Figure: ${a.get("caption") ?? ""} (Image: ${a.get("alt") ?? ""})` : line);
    if (a) lines.push(...figureText(a.get("kind") ?? "", a.get("view") ?? ""));
  }
  return lines;
}

export function textVersion(post: Post): string {
  const lines = [`# ${post.title}`, "", post.date, ""];
  for (const item of post.summary) lines.push(`- ${item}`);
  lines.push("", ...textLines(post.source));
  return `${lines.join("\n")}\n`;
}

const LIST_ITEM = /^- \[(.*?)(?: ↗)?\]\((https?:\/\/[^)]*)\)\.?\s*(.*)$/;

// A paper file starts with "source:", "slogan:" and "basis:" lines, then a blank line, then markdown.
// The title and the byline come from the list item in the post that has the same source link.
export function loadPapers(dir: string, post: Post): Paper[] {
  const papers: Paper[] = [];
  if (!existsSync(dir)) return papers;
  const items = new Map<string, { title: string; byline: string }>();
  for (const line of post.source.split("\n")) {
    const found = LIST_ITEM.exec(line);
    if (found) items.set(found[2] ?? "", { title: (found[1] ?? "").replaceAll("\\_", "_"), byline: (found[3] ?? "").split("*Annotation:*")[0]?.trim().replace(/\.$/, "") ?? "" });
  }
  for (const name of readdirSync(dir).sort()) {
    if (!name.endsWith(".md")) continue;
    const slug = name.slice(0, -3);
    const parts = readFileSync(`${dir}/${name}`, "utf8").replaceAll("\r\n", "\n").split("\n\n");
    const head = new Map<string, string>();
    for (const line of (parts[0] ?? "").split("\n")) head.set(line.slice(0, line.indexOf(": ")), line.slice(line.indexOf(": ") + 2).trim());
    const url = head.get("source") ?? "";
    const item = items.get(url);
    const slogan = head.get("slogan") ?? "";
    if (item === undefined) throw new Error(`${post.slug}/papers/${name}: no list item links to ${url}`);
    if (slogan === "") throw new Error(`${post.slug}/papers/${name}: a paper needs a slogan`);
    if (!head.get("basis") || !parts.slice(1).join("").trim()) throw new Error(`${post.slug}/papers/${name}: a paper needs a basis and body`);
    papers.push({ slug, title: item.title, byline: item.byline, url, slogan, basis: head.get("basis") ?? "", source: parts.slice(1).join("\n\n").trim() });
  }
  return papers;
}

export function linkPapers(post: Post, papers: Paper[]): string {
  if (papers.length === 0) return post.source;
  const slugs = new Map<string, string>();
  for (const paper of papers) slugs.set(paper.url, paper.slug);
  const lines: string[] = [];
  for (const line of post.source.split("\n")) {
    const slug = slugs.get(LIST_ITEM.exec(line)?.[2] ?? "");
    lines.push(slug === undefined ? line : `${line} [Summary](/essays/${post.slug}/${slug}/)`);
  }
  return lines.join("\n");
}
