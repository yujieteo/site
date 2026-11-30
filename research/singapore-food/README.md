# Singapore food: backing, price and value

The study behind `posts/singapore-food/post.md`. It takes the method of `research/tampines/` from one town to all of Singapore. Read `prereg.md` first: it fixed the method before any place, mention or price was extracted, and it lists every change since.

## Files

- `prereg.md`: the plan and every deviation from it.
- `raw/articles.tsv`: every article that names a place with an address. One row has the outlet, the dates, the flags (guide, sponsored, news, closed), the address and the title.
- `raw/places.tsv`: every place, with its kind, cuisine, town, postal code and map position.
- `raw/mentions.tsv`: which article names which place.
- `raw/prices.tsv`: every dish price read from an article, before the filters.
- `raw/michelin.tsv`: the 2026 Michelin Bib Gourmand and star lists.
- `raw/cpi.tsv` and `raw/singstat_dishes.tsv`: SingStat's consumer price index and average retail prices.
- `raw/eye_check.tsv`: the sample that a reader checked against the articles.
- `derived/sbc.md`: the calibration on fake data.
- `derived/fit.md`: the checks of the real fit and the filter report.
- `derived/places.tsv`: backing, price, value and rank ranges of every place.
- `derived/outlets.tsv`: the weight (a) and choosiness (b) of each outlet.
- `derived/dishes.tsv`: the price rows that reached the model, in dollars of the latest price index month.
- `derived/extraction_check.md`: the extraction set beside the Tampines study and SingStat.
- `derived/tables.md`: the tables that the post quotes.
- `forecasts.tsv`: frozen at the real fit. Never edit it.

Only facts are stored: names, addresses, dates, links, flags and numbers. No article text is stored.

## Rerun

The downloads go to `$SGFOOD_CACHE`, which defaults to `~/.cache/singapore-food`. It must be outside the repository. Every script waits about one second between requests to the same host.

List the articles of each outlet:

```bash
python3 scripts/singapore-food/sitemaps.py
```

Download them. Six outlets serve their articles through the public WordPress interface. Two are read page by page:

```bash
python3 scripts/singapore-food/posts.py eatbook sethlui danielfooddiary ieatishootipost
```

```bash
python3 scripts/singapore-food/posts.py thesmartlocal honeycombers --titles
```

```bash
python3 scripts/singapore-food/posts.py hungrygowhere misstamchiak --pages
```

For TheSmartLocal and Honeycombers, only articles with a food title are downloaded in full. `posts.py OUTLET --ids` reads the list in `$SGFOOD_CACHE/posts/OUTLET.ids`. Seth Lui keeps the address of a reviewed place outside the article text, so those review pages are fetched too: `posts.py sethlui --page-list`. `posts.py OUTLET --classes` fetches the categories of each article.

The map files are three downloads into `$SGFOOD_CACHE/geo`: `osm_postcodes.csv` (every OpenStreetMap object in Singapore with a postal code, through Overpass), `planning.geojson` (URA Master Plan 2025 planning areas) and `hawker.geojson` (NEA hawker centres).

Extract, build the tables, and fetch the official inputs:

```bash
uv run --no-project --with beautifulsoup4 --with lxml python scripts/singapore-food/parse.py
```

```bash
python3 scripts/singapore-food/places.py
```

```bash
python3 scripts/singapore-food/michelin.py
```

```bash
PRICES_CACHE=$HOME/.cache/singapore-food/singstat python3 scripts/singapore-food/official.py
```

Calibrate, then fit. PyTensor's C backend does not link on macOS 27, so the model runs on JAX:

The calibration runs as two shares, which can run side by side, and a merge:

```bash
PYTENSOR_FLAGS=cxx= uv run --no-project -p 3.13 --with-requirements scripts/tampines/requirements.txt python scripts/singapore-food/run.py sbc 0
```

```bash
PYTENSOR_FLAGS=cxx= uv run --no-project -p 3.13 --with-requirements scripts/tampines/requirements.txt python scripts/singapore-food/run.py sbc 1
```

```bash
PYTENSOR_FLAGS=cxx= uv run --no-project -p 3.13 --with-requirements scripts/tampines/requirements.txt python scripts/singapore-food/run.py sbc merge
```

The real fit uses chains of 2,000 warm-up and 2,000 draws. The first fit, with 1,000 and 1,000, missed the R-hat gate (1.0103 against 1.01), and the pre-registered remedy is chains twice as long.

```bash
SGFOOD_DRAWS=2000 PYTENSOR_FLAGS=cxx= uv run --no-project -p 3.13 --with-requirements scripts/tampines/requirements.txt python scripts/singapore-food/run.py fit
```

`run.py fit` writes nothing but `derived/fit.md` when a gate fails. `run.py freeze` copies the forecasts of the fit to `forecasts.tsv`, once, when the calibration and the fit have both passed.

Check the extraction and write the page data:

```bash
python3 scripts/singapore-food/check_extraction.py
```

```bash
python3 scripts/singapore-food/page.py
```

`page.py` writes `posts/singapore-food/data/`, which the page loads, and `derived/tables.md`.

## What a rerun changes

The outlets rewrite their guides in place, and a rerun reads today's version. The place ids in `raw/places.tsv` are numbered in the order of town and name, so a rerun that adds a place moves the ids after it. `forecasts.tsv` keeps the ids of the frozen fit, and `derived/places.tsv` of the same commit gives the name and postal code of each id.

### Google ratings in the directory

`raw/ratings.tsv` holds one published snapshot per branch. Sources include the Tampines companion dataset, StationMap guides and directories that identify their figures as Google ratings. Each row preserves the stars and review count from the same source. Blank counts or source dates mean the publisher did not report them. The checked date records when the source was consulted. A source date can refer to the guide update.

The matches use the place name and branch address, including the unit where available. The page build joins snapshots by catalogue name, postal code and unit, and omits missing or ambiguous matches. Ratings only affect the directory's Google rating sort.
