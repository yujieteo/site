# Singapore errands: data and method

The data behind `/singapore-errands/`. The page lists service shops in every town in Singapore, ranks them, and adds remarks on what to check before a visit.

## Files

- `raw/searches.jsonl.gz`: the 837 Google Maps searches of Sunday 29 November 2026, one line per search. Each line has the search, the time, and the result cards (name, link, and the text of the card). Adverts and review text are removed.
- `advice.tsv`: the "Before you pay" remarks for each service, with the source page of each. A row with no source is common sense, not an official rule.
- `scripts/errands/`: the scripts. `page.js` and `collector.py` collect the searches. The other scripts build the page's data.
- `static/public/singapore-errands/data/` and `geo/`: the output. `emit.py` writes them. Do not edit them by hand.

## Sources

| source | what | licence | date |
|---|---|---|---|
| Google Maps search pages | shops, scores, review counts, phone numbers, Sunday hours, categories, map positions | Google's terms; the owner chose this source | 2026-11-29, 11:30 to 15:18 Singapore time |
| URA Master Plan 2025 Planning Area Boundary (No Sea), data.gov.sg `d_2cc750190544007400b2cfd5d7f53209` | town boundaries | Singapore Open Data Licence | fetched 2026-11-29 |
| HDB Property Information, data.gov.sg `d_17f5382f26140b1fdae0ba2ef6239d2f` | which HDB blocks have flats and which have shops | Singapore Open Data Licence | updated 2026-10-08 |
| ACRA Information on Corporate Entities, data.gov.sg collection 2 (27 files) | 2,131,548 entities, 625,079 live | Singapore Open Data Licence | updated 2026-11-16 |
| MAS Locations of Money Changer, data.gov.sg `d_f2dc6f340fcf53007e18dad9df92d229` | 231 licensed money changers | Singapore Open Data Licence | updated 2026-10-03 |
| OpenStreetMap through Overpass | roads, rail lines, stations, parks and malls for the map background | ODbL, © OpenStreetMap contributors | 2026-11-29 |

The downloads are not in the repository. `fetch.py` puts them in the folder named by `ERRANDS_CACHE`.

## Method

**Searches.** 27 search terms in each of 31 places, for example "locksmith in Bedok, Singapore". The 31 places are 27 towns and 4 city areas (Orchard Road, Chinatown, Bugis, Raffles Place). `scripts/errands/queries.json` holds both lists. The result list of each search was scrolled for 10 to 25 seconds, so a long list is cut off. The searches found 16,074 different places.

**Towns.** A town is a URA planning area. The 11 planning areas that URA marks as Central Area form one town. A shop is placed in a town by its map position, not by the search that found it.

**Services.** `build.py` holds the rules. A place belongs to a service when:
- its Google category is one of the service's own categories (for example "Locksmith"), or
- its Google category is a nearby one (for example "Shoe repair shop" for keys) and the service's own search found it. The page then says "Google lists it as ... Ask if it does this job.", or
- its Google category is vague (for example "Repair service") and its name contains a word of the service.

**Left out.** 3,475 places fit no service. 400 places have no reviews, no phone number and no hours. 65 are marked permanently closed. 20 lie outside every planning area and 2 have no map position. This leaves 12,112 shops.

**Rank.** Within a town and a service, shops are sorted by `(score × reviews + mean × 20) / (reviews + 20)`, where `mean` is the average score of that service across Singapore. A shop with no reviews comes after the rated shops. A shop with a "Check" remark comes after all shops without one.

**Remarks.** "Check" remarks (1,984 shops):
- Google files the shop under a nearby category.
- The address is a flat. The block is in the HDB list as a block with flats, and the unit is on floor 2 or higher (floor 3 or higher when the block also has shops).
- The address is an HDB block with no shop units, and the listing has no unit number.
- The name reads like an advert: it holds words such as "cheap" or "near me", or "Singapore" next to a trade word. This applies to trades that come to you, and to listings at a flat or with no address.
- Google marks the shop temporarily closed.

For the trades that come to you (keys, appliance repair, aircon, plumbers and handymen), a flat address is normal, so it gets a plain note and not a "Check".

"Good" remarks:
- A live business with the same name is registered with ACRA at the same street or building, since 2016 or earlier. Names are compared after removing "Pte Ltd" and similar words. 3,604 shops match a registered business of any age. A shop with no match can still be registered under another name.
- A money changer matches the MAS list by name and place, within 150 metres (128 shops).

Other notes: fewer than 10 reviews, a score under 3.5, a 5.0 score from 50 or more reviews, a chain with 4 or more listed branches, an industrial building.

**Nearest in other towns.** When a town has fewer than 3 unflagged, rated shops for a service, the list adds the nearest such shops in other towns, up to 7 km from the middle of the town's shops.

## Limits

- The data is one Sunday. Hours are for that Sunday, and a shop that Google showed as closed may open on other days.
- Long lists are cut off. Barbers and car workshops in large towns are not complete.
- Google's categories are wrong for some places. The rules keep some places that do not do the job and drop some that do.
- Scores for plumbers, aircon servicing and locksmiths are high almost everywhere, so the rank separates them poorly. The remarks matter more there.
- The page shows no prices and no review text.

## Build the page data again from the saved searches

Choose a folder outside the repository for the downloads. The first run of `fetch.py` downloads about 700 MB and takes about 15 minutes, because data.gov.sg limits requests.

```bash
export ERRANDS_CACHE="$HOME/.cache/errands"
```

```bash
python3 scripts/errands/fetch.py
```

```bash
python3 scripts/errands/emit.py
```

`emit.py` writes `static/public/singapore-errands/data/` and `geo/`, then checks that the files agree with each other. `python3 scripts/errands/build.py` prints counts and samples of each remark, for checking a change to the rules.

## Collect the searches again

The collection runs in the built-in browser of the Claude desktop app, on ordinary Google Maps search pages. About 840 searches take 3 to 4 hours.

1. Start the collector: `python3 scripts/errands/collector.py /path/outside/the/repo/raw.jsonl`. It listens on `127.0.0.1:8765`.
2. Open `https://www.google.com/maps/search/post+office+in+Singapore?hl=en&gl=sg` in the built-in browser and run `scripts/errands/page.js` in the page.
3. Run `eval(localStorage.estart)`. The loop types each search into the search box, scrolls the list and stores the cards in `localStorage`.
4. Run `await eval(localStorage.epoke)` again and again. It waits 25 seconds and returns the state.
5. When the state is `full` or `done`, run `eval(localStorage.eflush)`. The page must then show `saved N`. Open the Maps page again, run `localStorage.er_a='[]'; eval(localStorage.estart)`, and go on.
6. `python3 scripts/errands/missing.py /path/raw.jsonl` lists searches that are not saved. Put them in `localStorage.eq_a` and run the loop again.
7. `python3 scripts/errands/pack.py /path/raw.jsonl` writes `raw/searches.jsonl.gz`. Then run `emit.py`.

Stop if Google shows a robot check. Do not work around it.

What goes wrong, and why:

- Do not call Google's `search?tbm=map` address from a script. The permission check of the app refuses it. Use the search box.
- A Google page cannot send data to `127.0.0.1` with `fetch` or through an iframe. A form post that leaves the page works. This is why results wait in `localStorage` and are flushed every 150 searches.
- When the session is not open in a window, the browser page is hidden. Then Google Maps draws no results (the loop replaces `requestAnimationFrame` with a timer), the page has zero size (set a size of 1100 by 800), and the page sleeps unless a script runs in it about every 30 seconds. A plain wait does not count; `epoke` does.
- The app closes or hides the browser when Claude's turn ends. Claude must stay in the turn until the collection ends.
- A search with one match opens that shop's page, not a list. The loop saves the page, and `parse.py` reads the shop from it.
