# Notes TSVs (`notes/`)

- Schema & rules live in `src/notes.ts:PARTS` (published at `/api/notes.txt`) and `src/bets.ts`.
- **Script-owned — never write by hand**: `forecasts.tsv` (`python3 -I scripts/bets/bets.py record PROPOSALS.jsonl`), `calls.tsv` (`scripts/prices/passthrough.py`), `outcomes.tsv` (`scripts/prices/resolve.ts`).
- **Append-only history**: never edit or delete a merged call in `calls.tsv` or a settled bet in `forecasts.tsv`; add an `outcomes.tsv` row or `correction=`/`revises=` line instead.
- Update `products.tsv` before `checks.tsv` (checks may reference newly added product IDs).
- Run `bun src/build.ts --out "$(mktemp -d)"` to get the exact file and line number on validation errors (`bun test` fails without naming the line).
