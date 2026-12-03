# UI, Figures & Client Scripts (`src/kit/`)

- Keep `static/style.css` shared-only: put per-widget/tool CSS in `const RULES = \`...\`` inside `src/kit/entry/<name>.ts` via `new CSSStyleSheet()` + `document.adoptedStyleSheets` (see `reader.ts`, `sgfood.ts`, `definitions.ts`).
- Render interactive widget controls from `src/kit/entry/<name>.ts` into a mount container (`<div id="..."><noscript>...</noscript></div>`) rather than hardcoding dead JS-only buttons in `src/pages.ts`.
- Pass computed inline styles via `data-css="prop:val"` + `applyCss(root)` (`src/kit/css.ts`), never `style="..."`.
- Reuse shared helpers: `src/kit/html.ts:escapeHtml`, `src/kit/life.ts:slug`, `src/kit/css.ts:applyCss`.
- Never inject untrusted remote HTML into the DOM; rebuild from an allowlist (see `src/kit/reader/extract.ts`).
- Wrap dates in HTML tables in `<time datetime="YYYY-MM-DD">` so they stay on one line on phones.
- Follow the 10 Kowalski rules at the top of `static/kowalski.css` (plus `tests/style.test.ts`); in charts, never place `--series-4` (grass) adjacent to `--series-2` (orange).
- Provide `<noscript>` fallbacks linking to backing `/api/*.txt` tables or static fallback pages.
