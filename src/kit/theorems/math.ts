import temml from "temml";

const MACROS: Record<string, string> = {
  "\\R": "\\mathbb{R}",
  "\\r": "\\mathbb{R}",
  "\\N": "\\mathbb{N}",
  "\\Z": "\\mathbb{Z}",
  "\\Q": "\\mathbb{Q}",
  "\\C": "\\mathbb{C}",
  "\\F": "\\mathbb{F}",
  "\\P": "\\mathbb{P}",
  "\\E": "\\mathbb{E}",
};

const MATH_RE = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
const SKIP_TAGS = new Set(["CODE", "PRE", "SCRIPT", "STYLE", "TEXTAREA", "MATH", "SVG"]);

function renderTex(tex: string, displayMode: boolean): HTMLSpanElement {
  const host = document.createElement("span");
  host.className = displayMode ? "thm-math thm-math-display" : "thm-math";
  try {
    temml.render(tex, host, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
      macros: { ...MACROS },
    });
  } catch {
    host.textContent = tex;
  }
  return host;
}

export function typesetDataTex(root: ParentNode = document): void {
  for (const el of root.querySelectorAll("[data-tex]")) {
    const tex = el.getAttribute("data-tex") ?? "";
    if (el.getAttribute("data-typeset") === tex) continue;
    el.setAttribute("data-typeset", tex);
    if (!tex) {
      el.textContent = "";
      continue;
    }
    const displayMode = el.tagName === "DIV";
    el.replaceChildren(renderTex(tex, displayMode));
  }
}

function walkTextNodes(el: Element): Text[] {
  const out: Text[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const parent = node.parentElement;
    if (parent && !SKIP_TAGS.has(parent.tagName) && !parent.closest("math, code, pre")) {
      const value = node.nodeValue ?? "";
      if (value.includes("\\(") || value.includes("\\[")) out.push(node as Text);
    }
    node = walker.nextNode();
  }
  return out;
}

export function typesetInlineMath(elements: Element[]): void {
  for (const el of elements) {
    for (const textNode of walkTextNodes(el)) {
      const raw = textNode.nodeValue ?? "";
      MATH_RE.lastIndex = 0;
      let last = 0;
      let match = MATH_RE.exec(raw);
      if (!match) continue;
      const frag = document.createDocumentFragment();
      while (match) {
        if (match.index > last) frag.append(raw.slice(last, match.index));
        const display = match[1] !== undefined;
        const tex = (match[1] ?? match[2] ?? "").trim();
        frag.append(renderTex(tex, display));
        last = match.index + match[0].length;
        match = MATH_RE.exec(raw);
      }
      if (last < raw.length) frag.append(raw.slice(last));
      textNode.replaceWith(frag);
    }
  }
}

export async function decodePack(pack: { url?: string; gz?: string }): Promise<unknown> {
  let bytes: Uint8Array;
  if (typeof pack.url === "string" && pack.url.length > 0) {
    const res = await fetch(pack.url);
    if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${pack.url}`);
    bytes = new Uint8Array(await res.arrayBuffer());
  } else if (typeof pack.gz === "string" && pack.gz.length > 0) {
    const bin = atob(pack.gz);
    bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  } else {
    throw new Error("Pack has neither url nor gz payload.");
  }
  if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
    const copy = new Uint8Array(bytes.byteLength);
    copy.set(bytes);
    const stream = new Blob([copy]).stream().pipeThrough(new DecompressionStream("gzip"));
    return JSON.parse(await new Response(stream).text());
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}
