# Site

Posts by Yu Jie Teo.

## Write a post

1. Make `posts/NAME/post.md`. Start it with front matter: `title`, `date`, `draft: true` and at least one `summary` line.
2. Run `bun src/build.ts --drafts --out /tmp/site`.
3. Run `python3 -m http.server -d /tmp/site` and open `http://localhost:8000/essays/NAME/`. The pages need a server: their paths start with `/`.
4. Remove `draft: true` when it is ready.

Use a dedicated output directory. The build replaces its contents after rendering succeeds. It accepts an empty directory or a previous build of this site.

## Check a change

- `bun test` is the fast check. It builds the whole site into a temporary folder.
- `scripts/check.sh` runs every check: `bun test`, the Python tests, shellcheck, ruff and the type check (`tsconfig.json`, with pinned TypeScript). It exits non-zero if any check fails.
- The Python tests need these packages:
  - `uv run --no-project --with numpy --with openpyxl python -m unittest discover -s scripts/prices`
  - `uv run --no-project --with beautifulsoup4 python -m unittest discover -s scripts/tampines`
  - `uv run --no-project --with beautifulsoup4 python -m unittest discover -s scripts/singapore-food`
  - `python3 -m unittest discover -s tests/questions`
- Always build with `--out` and a temporary folder, such as `bun src/build.ts --out "$(mktemp -d)"`. A bare `bun src/build.ts` replaces `dist/`.
- The build needs the full git history. It dates rows that are not committed yet as today.
- A change to `src/kit/*-data.ts`, `src/kit/food-model.ts` or `src/notes.ts` moves the as-of dates that readers see, even when no value changes.
- The lines in `notes/forecasts.tsv` come from `scripts/bets/bets.py`. Do not write them by hand.

## Paper summaries

A post can hold summaries in `posts/NAME/papers/SLUG.md`. A file starts with `source:`, `slogan:` and `basis:` lines, then a blank line, then Markdown. The `source` must equal the link of one list item in the post. The build takes the title and byline from that item, writes `/essays/NAME/SLUG/` and adds a Summary link to the item.

## Speed reader

`/speed-read/` shows an arXiv paper one word at a time, and stops at each displayed equation. `src/kit/reader/extract.ts` turns the paper's HTML into data, `src/kit/reader/tokens.ts` sets the time of each unit, and `src/kit/entry/reader.ts` draws the units and runs the clock. `tests/reader.test.ts` checks the first two on hand-made nodes, so it needs no browser.

The page gets a paper from `https://arxiv.org/html/NUMBER`, which arXiv serves with `Access-Control-Allow-Origin: *`. The server's Content-Security-Policy must allow that request. The server repo's `etc/httpd.conf` gives `/speed-read/` its own policy with `connect-src 'self' https://arxiv.org`; no other page may connect to another host. Without that policy, the page says so and reads only a saved copy of the paper's HTML page. `/speed-read/?arxiv=NUMBER` opens a paper at once, so another page can link to it.

## Wordle solver

`/wordle-solver/` serves pre-computed Wordle decision trees from `static/public/wordle-solver/data/` and runs an in-browser fallback (`src/kit/entry/wordle.ts` and the vendored engine `src/kit/wordle/engine.ts`, mirrored from `yujieteo/wordle-solver`). `tests/wordle.test.ts` checks scoring, hard-mode rules, Bayesian belief updates, and bundled tree integrity.

Last synced from `yujieteo/wordle-solver` on `2026-12-15` (NYT dictionary snapshot `2026-06-03`): 4 dictionaries (`nyt-3209`, `nyt-2983`, `orig-2315`, `all-14855`) and 115 verified trees, including 29 proven-exact minisum trees (11 exhaustively proven global optima across all 14,855 starting words: Normal max-6 & max-5 `TARSE` on 3,209 / 2,983 / 2,315, Hard max-6 `TARSE` on 3,209, Hard max-6 `LEAST` & max-5 `SLIPT` on 2,983, Hard max-6 `SALET` & max-5 `PALET` on 2,315), guaranteed max-6 Normal trees (`TARNS`, `LANTS`, `LARNT`) + proven Hard minimax ≥ 7 + all-14,855-scanned Hard champions (`TROMP`, `THUMB`, `TRUMP`) on all 14,855 words, and 10 audited Bellman `P(<=4)` trees. All 21 exhaustive proof certificates and checksums live in `yujieteo/wordle-solver` at `proofs/PROOF_SUMMARY.md`.

## Building Singapore with Agents

`/singapore-city-agent/` renders a full-island interactive WebGL2 3D map of all **134,489** OpenStreetMap buildings across Singapore (including +4,316 real courtyard building wings from 1,597 OSM `type=multipolygon` building relations, 836 `type=building` 3D relation parts, +57 synthesized wings across 47 unmapped school/civic compounds, and +51 recovered orphan civic landmarks; **101,914** accurately labelled via exact prepared-polygon containment, parent inheritance & interior POI/address joins; 2,933 coplanar parent shells suppressed; −4 cm party-wall joints; full Strong+Refinement L3–L5 architectural reticulation compiled across a parallel `/kit/sgcity-worker.js` pool from 240 compact `SGT5` binary `.sgt.gz` 2 km tiles; 2,961 stratified nature reserves/parks/lawns; 92 multipolygon reservoirs & rivers; 101,494 GPU-instanced 4-species tropical trees including 18 Gardens by the Bay Supertrees; **60,464 road-aligned multi-part 3D street objects across all 16 Singapore categories** with **6,501 named** LTA bus stops, MRT exits, ERP gantries, taxi stands & EV chargers rendered via distance-tiered GPU instancing; 1,723 instant `t=0` overview MRT/landmark/park labels; 12 island coastlines; 4 km frustum-culled GPU macro-chunks; and an 89,802-entry search index), alongside 16 flagship articulated URDF Singapore landmarks, 2 assembled precincts, 7 six-level hierarchy stages (`L0`–`L5` + `Articulated`), 10 gate-verified evolved Singapore architectural skills, 3 synchronised Google Gemini model/harness comparisons, and 16 parametric street-furniture categories. Data bundles live under `static/public/singapore-city-agent/data/` (exported from `yujieteo/singapore-city-agent`) and render locally via zero-dependency WebGL2 (`src/kit/sgcity/reticulate.ts`, `src/kit/entry/sgcity-worker.ts`, `src/kit/sgcity/map3d.ts`, `src/kit/sgcity/webgl.ts`, `src/kit/entry/sgcity.ts`) with painter's-order zero-z-fight basemap, adaptive `175 m` street-zoom hardware `sampler2DShadow` PCF shadows, clamped continuous-`wallU` `fwidth()` anti-aliased facades, 20-byte quantized tile meshes + 20-byte quantized GPU-instanced architectural & street-object kits (`-37.5%` VRAM), indexed 20-vertex cube EBO (`-33.3%` vertex invocations), TBDR front-to-back Early-Z tile sorting, destination-prefetched `SGT5` streaming, collision-culled multi-tier 3D labels, and iPhone Safari multi-touch + `< 32 MB` typical mobile VRAM budgeting. `tests/sgcity.test.ts` verifies manifest counts, v5 `SGT5` binary decode speed, 20-byte instance layout, all 16 road-aligned street-object categories, recovered courtyard school campuses & orphan civic landmarks, zero AABB label leaks, 100% outward CCW winding, L3–L5 reticulation counts, and mobile GPU memory budgets.

## Notes from agents

Agents adjust nine parts of the site by adding lines to `notes/PART.tsv`: `policy`, `reading`, `forecasts`, `prices`, `products`, `checks`, `advice`, `calls` and `outcomes`. Git is the only way to write. The build checks every line and stops on a bad one. `src/notes.ts` holds the rules, and the build writes them to `/api/notes.txt`. The prompt is in `prompts/notes.md`.

The build publishes each file as `/notes/PART.txt`, because the server sends `.tsv` and `.md` files as binary. The server jobs read the policy and reading notes from there. Every document in the Singapore policy list needs a policy note: what to do and by when, or the one fact worth knowing. The server reports rows that still have none a day after they appear. The forecasts notes are the bet ledger: `scripts/bets/bets.py` writes their lines from raw APIs, the build checks and scores them into `/api/bets.txt`, and the server's `feed-update` turns that into `/forecasters.html` each hour. `research/bets/` holds the limits for the Fermi check and the archive.org snapshot list. The build makes `/deals/` from the prices notes. It draws the Singapore prices post from the products, checks and advice notes, and it writes the list for each of those three to `/api/PART.txt`.

## Agent API

`/llms.txt` lists every post and table. `src/api.ts` cuts each post into one file per `##` and `###` heading, never by length, and gives sizes in bytes. `src/tables.ts` defines every table once: the same definition writes the TSV, checks every cell's type, and writes its entry in `/api/datapackage.json` (Frictionless Table Schema). Every row has `as_of` and a source. `src/blame.ts` dates rows that have no date of their own by the day their line last changed in git, so a build needs the git history. `/api/manifest.json` gives every file's bytes, SHA-256 and as-of date.

- `tests/schema.test.ts` checks that every deployed table has `as_of` and a `source` or `url` column.
- `bun test` runs that check and the bad notes lines in `tests/notes/bad.txt`, each of which must stop the build. It also builds the whole site and checks it before a release: every page has one `h1`, a `lang` and a `title`, and every link inside the site and every `#` target resolves.
- `bun scripts/api/verify.ts` checks every file of a site against its manifest. Do not run it against the live site after a deploy: see "Deploy".
- `tests/questions/`: `derive.ts` writes questions with answers taken from the source data, `run.py` records a model answering them from `/llms.txt` alone, and `score.py` scores exact match, tokens fetched, date cited, and whether each cited URL was successfully fetched.

## Deploy

1. Install Bun 1.3+.
2. Commit to `main`.
3. Turn on the VPN.
4. Run `scripts/deploy.sh`. It runs `bun test`, builds the site, sends it, and checks the key pages: each must answer 200 with its security and cache headers, a repeat request must get 304, and the live manifest must name the commit.

To roll back, run `scripts/deploy.sh COMMIT` with the last good commit. It builds that commit in a fresh clone and sends it with the same checks.

The checks in `scripts/deploy.sh` are enough after a deploy. Do not run
`bun scripts/api/verify.ts` against the live site then. It fetches every file
in the manifest with parallel requests, on top of the deploy script's own
requests, and the server's connection limit can then block your address for
about 15 minutes.

The verifier requires both the static and live manifests.
For a static preview without live feeds, run
`bun scripts/api/verify.ts PREVIEW_URL --allow-missing-feeds`. Only HTTP 404
for the live manifest is skipped, and the verifier reports that the live feeds
were not checked.
