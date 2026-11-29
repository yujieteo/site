# Singapore food: pre-registration

Written and committed on 29 November 2026. This study takes the method of `research/tampines/prereg.md` from one town to all of Singapore. Anything changed after this commit is listed under Deviations at the end, with its date and reason. Git history is the record.

**What had been done before this commit.** The article lists of eight outlets had been read from their sitemaps, and the article downloads had started. I had looked at the layout of three articles and at a count of postal codes per article, to learn how the articles are built. No place, mention or price had been extracted, and no model had been fitted.

## What is estimated

The three quantities of the Tampines study, with the same definitions:

1. **Backing.** For each place, how strongly independent food writers and Michelin back it. It is a latent score θ on a logit scale, with mean 0 and standard deviation 1 across the places studied. This is not taste. Nobody tastes anything for this study.
2. **Price level.** What the place charges for a standard basket of mains, in dollars of the latest month of the consumer price index.
3. **Value.** Backing percentile, Φ(θ), divided by the standard-basket price and scaled to S$10.

Each place gets a full posterior for each quantity. Every ranking is reported with an 80% rank interval.

## What differs from Tampines, and why

- **Places come from the articles, not from a list made by hand.** Tampines had 139 researched places. Singapore has too many to research by hand, so a script reads the places from the articles.
- **No survival part and no closure forecast.** In Tampines the link between age and backing was not distinguishable from zero, and only 8 places had an exact age. The part is left out here.
- **No quoted Google ratings.** Tampines quoted them from guides for reference and did not model them. They are not collected here.
- **Scope is by cell, not by article.** See "Backing" under Models.

## Sources

Articles from these outlets: Eatbook, Seth Lui, Daniel Food Diary, ieatishootipost, Miss Tam Chiak, HungryGoWhere, TheSmartLocal and Honeycombers. The first four, TheSmartLocal and Honeycombers are read through their public WordPress article lists. Miss Tam Chiak and HungryGoWhere are read page by page from their sitemaps. Lady Iron Chef is left out: its sitemap has no article changed since 2016. An outlet is dropped from the backing model if fewer than 20 of its articles pass the guide rule below.

Michelin: the 2026 Singapore selection, Bib Gourmand and stars.

Only facts are stored in the repository: names, addresses, dates, links, flags and numbers. No article text is stored.

## Extraction rules

All rules run as code over the downloaded articles. Nothing is entered by hand, except a list of corrections that is kept in the repository with a reason for each line.

1. **Window.** An article counts when it was published or last modified on or after 1 January 2023. Its date is the published date. If that is before 2023 and the article was modified in the window, its date is the modified date.
2. **Address.** An address is a line of text that holds a six-digit Singapore postal code. The postal code is looked up for its coordinates, and the coordinates give the town (URA planning area; the Central Area planning areas form one town).
3. **Item.** In an article with headings, an item is a heading and the text up to the next heading. The item names a place when its text holds an address. The place's name is the heading, without its number. In an article with one address and no item, the place is the subject of the article, and its name is read from the address line or the title.
4. **Place.** A place is one name at one postal code. Two extracted names at the same postal code are the same place when, after generic words such as "restaurant" and "Pte Ltd" are dropped, the words of one are all among the words of the other. A branch at another postal code is another place.
5. **Guide.** A guide is an article that names at least three places and is not sponsored. Articles whose titles mark them as news of openings, promotions, events, festive menus or recipes are not guides.
6. **Sponsored.** An article is sponsored when it discloses payment, a partnership, an invitation or a hosted tasting. The phrase list is the one in `scripts/tampines/guides.py`.
7. **Closed.** A place is closed when an article in the window says in its title that the place has closed or is closing. Closed places are left out of the ranking.
8. **Kind.** Hawker (hawker centres, coffee shops and food courts), restaurant, cafe or fast food. Fixed rules on the address and the name decide the kind. They are written before the fit.
9. **Prices.** A price row is a dish name followed by a price in brackets, such as "Bak Chor Mee ($6)", in an item or in a one-place article. The row takes the article's date. The filters are those of the Tampines post: no rows before 2023, no delivery prices, no buffets or sharing platters, no promotions. A price marked `++` is multiplied by 1.199 (1.188 for 2023), and a price marked `+` by 1.09 (1.08 for 2023). A row must be between S$1 and S$150 after conversion. Drinks, sides and add-ons are set aside by fixed keyword rules.
10. **Dish types.** The 15 types and the keyword rules of `scripts/tampines/dishtypes.py`, unchanged.

## Models

Backing and price are fitted jointly in PyMC with the NUTS sampler of NumPyro: 4 chains, 1,000 warm-up and 1,000 draws each. A fit is accepted only if every R-hat is under 1.01, every bulk ESS is over 400, and there are no divergences. If the first fit fails a gate, the one remedy is chains twice as long with nothing else changed.

**Places in the model.** Every place named with an address by at least one article in the window, sponsored or not, that is not closed.

**Backing.** For place p, θ_p ~ Normal(0, 1). For outlet g and every place in that outlet's scope:

- named_pg ~ Bernoulli(logistic(a_g θ_p − b_g)), with a_g ~ LogNormal(0, 0.5) and b_g ~ Normal(0, 2).
- named_pg is 1 when at least one guide of the outlet names the place. An outlet that names a place in many guides counts once.
- **Scope.** A cell is a town and a kind. A place is in an outlet's scope when at least one guide of that outlet names a place in the same cell. The outlet has then shown that it writes guides about that kind of place in that town. A place outside the scope is missing for that outlet, not a zero.
- One-place articles and sponsored articles are not modelled. They can still add a place and its prices.
- Michelin is one more item, scoped to all places: 1 for a Bib Gourmand or a star on the 2026 list.

**Price.** As in Tampines. Each row is brought to the latest CPI month with the SingStat series for its kind. log price_i ~ Normal(d_type(i) + π_p, σ_type), with π_p = m_k + s_k z_p. The priors are those of the Tampines study after its deviations: level ~ Normal(2, 1), type offsets ~ ZeroSumNormal(1), σ_type ~ Gamma(4, 10), m ~ ZeroSumNormal(0.5), s_k ~ Gamma(3, 6), z ~ ZeroSumNormal(1). The standard basket is the dish-type mix of all fitted rows.

**Reported ranking.** Places with at least three price rows for different mains that reach the price model. Ranks are given for all of Singapore, within each town and within each kind.

**Calibration first.** Before the real data is fitted, the model is fitted to 50 fake datasets drawn from its own priors. Each fake dataset has the shape of a random sample of 1,500 real places with their pairs and price rows, because 50 fits at full size take too long. The rank of each true θ_p among the posterior draws must be uniform: a chi-square test on 10 bins, p > 0.01. The test must pass before real results are looked at.

## Forecasts, frozen at the real fit

Written to `research/singapore-food/forecasts.tsv` with the commit date, and never edited after that.

1. **Next Michelin Singapore list** (expected mid-2027): P(Bib Gourmand or star) for each ranked place. Scored by Brier score against a baseline that gives 0.85 to places on the 2026 list and to every other place the share of ranked places not on the 2026 list that a list adds in a year. If that share cannot be measured, it is 0.002.
2. **New guides** published between 30 November 2026 and 29 November 2027 by the outlets in the model: P(named by the outlet in that year) for each ranked place in the outlet's scope. Scored by Brier score against a baseline that gives every in-scope place the share of the outlet's in-scope places that it named in guides dated in the 12 months before the fit.

## Checks on the extraction

The extraction is the weakest part, so it is checked against work done by hand:

1. **Against the Tampines study.** For the places of the Tampines study, compare the extracted places, mentions and prices with `research/tampines/raw/places.tsv`, `mentions.tsv` and the price rows of `src/kit/food-data.ts`. Report the share of Tampines places found, the share of their guide mentions found, and the median ratio of extracted to hand-collected typical price.
2. **Against SingStat.** For the dishes with a SingStat average retail price, report the median extracted hawker price beside the SingStat average.
3. **By eye.** I read a random sample of 100 extracted places and 100 price rows against their articles, and report the share that is wrong.

## What would count against the method

- Calibration fails.
- Backing is no better than its baseline on either forecast: Brier skill of 0 or below.
- The extraction check finds under 70% of the Tampines places that have a guide mention, or the sample read by eye is wrong for more than 10% of places or 15% of price rows. The page then says so in its summary.

## Deviations

None yet.
