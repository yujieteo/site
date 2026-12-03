# Site Agent Context

Zero-framework Bun + TypeScript static site for `https://teoyujie.org`.

## Source-of-Truth Map

- Build & asset pipeline: `src/build.ts`
- HTML shell, homepage `PAGES`, table alignment (`markTables`): `src/pages.ts`
- Post parser, footnotes, `::figure`, `papers/`: `src/post.ts`, `src/figures.ts`
- Agent text API & Frictionless schemas: `src/api.ts`, `src/tables.ts`, `tests/schema-baseline.json`
- Notes TSV rules & bet ledger: `src/notes.ts`, `src/bets.ts`
- Design tokens & Kowalski interaction rules: `static/kowalski.css`, `static/style.css`
- Mechanical checks (CSP, HTML/links, Kowalski CSS, schemas, notes, Python, `tsc`): `scripts/check.sh`, `tests/build.test.ts`, `tests/style.test.ts`, `tests/schema.test.ts`

Read `src/kit/AGENTS.md` before editing UI/figures and `notes/AGENTS.md` before editing `notes/*.tsv`.

## Commands

- Safe preview build: `bun src/build.ts --drafts --out "$(mktemp -d)"`
- Full verification gate: `scripts/check.sh`

## Architecture Boundaries

- **New essay**: `posts/<slug>/post.md`. Keep `##`/`###` heading text stable (`src/api.ts` exposes each heading as `/api/<slug>/<section>.txt`), escape math brackets `\[...\](...)` that Markdown reads as links, and state epistemic limits explicitly (AI-scored vs. hand-checked, dates, sample limits).
- **New interactive tool page**: add renderer in `src/pages.ts` via `shell()`, list it in `PAGES`, emit it in `src/build.ts`, add client bundle in `src/kit/entry/<name>.ts`, and add its URL to `pages=(...)` in `scripts/deploy.sh`.
- **New post figure**: register kind in `src/figures.ts`, add `src/kit/entry/<kind>.ts`, embed via `::figure kind=... alt="..." caption="..."`, and include a `<noscript>` fallback.
- **Server-owned routes** (not built here; see `SERVER_PATHS` in `tests/build.test.ts`): `/reading.*`, `/forecasters.*`, `/feed.xml`, `/feeds-manifest.json`, `/singapore-policy-actionables.*`.

## Never Do

- Never run bare `bun src/build.ts` (overwrites `dist/`), hand-edit `dist/`, run `scripts/deploy.sh`, or `ssh` to deploy.
- Never run `bun scripts/api/verify.ts` against `https://teoyujie.org` (parallel fetches trigger a ~15-min `pf` block); use `--allow-missing-feeds` on local previews only.
- Never publish agent API files as `.md` or `.tsv` under `/api/` or `/notes/` (OpenBSD `httpd` serves them as binary; always `.txt`).
- Never rename, retype, or remove columns in `src/tables.ts` (append-only; update `tests/schema-baseline.json` only when appending).
- Never make no-op edits to `src/kit/*-data.ts`, `src/kit/food-model.ts`, or `src/notes.ts` (`src/blame.ts` derives public `as_of` dates from `git blame`).
- Never put non-public files inside `static/public/` (copied verbatim to site root).

## Canonical Exemplars vs. Legacy Outliers

- **Imitate**: `posts/forum-forecasters/post.md` (essay); `src/pages.ts:readerPage` + `src/kit/entry/reader.ts` (interactive tool page); `src/kit/entry/sgfood.ts` & `definitions.ts` (figure with lazy `data/` + `adoptedStyleSheets`).
- **Do NOT imitate**: `static/public/hanabi/` (externally synced GPL-3.0 bundle with custom `tutor.css` and required `engineMode = "portable"`); `static/public/tampines-errands/` & `singapore-errands/` (standalone static pages duplicating `kowalski.css` tokens instead of `shell()` + `/style.css`); `posts/singapore-one-off-buys/post.md` (old draft skipping `##` to `###`); `posts/mathematics-reading-list/papers/` (bespoke reading-list summary pipeline).
