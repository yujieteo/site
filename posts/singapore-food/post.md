---
title: Singapore food: what the reviews can tell you
date: 2026-11-29
summary: The directory lists 11,760 places. There is enough review evidence to compare 1,626 of them with peers serving the same cuisine.
summary: At Haidilao in Wisma Atria, 4.9 stars from 6,522 reviews support 193 comparisons in its favour. The rest of its 1,603 Chinese-cuisine peers remain unresolved.
summary: 4,367 branches have a price you can filter on. Open the branch to see the dish, date and source.
---
Two restaurants can both have 4.8 stars. One may have a few dozen reviews and the other thousands. Even a well-established average tells you little about where a restaurant stands if most places serving the same cuisine also score highly.

This directory compares each branch with others serving similar food, then shows how much the answer depends on the places missing from the review data. It began with the method I used for [two breakfasts in Tampines](/essays/tampines-food/). I extended it to Singapore using 8,025 articles from eight food sites. The figures below use the directory audit of 30 November 2026.

## Find a place

Search by name, town or cuisine. The default percentage estimates what share of restaurants in the same cuisine this branch beats on average Google rating, once small review counts are discounted. Choose a cuisine to compare similar places. Open a branch to see how many peers it clearly beats, how many lack ratings, and the specific dish behind its listed price.

::figure kind=sgfood alt="Search Singapore food places by cuisine-adjusted review evidence, Google stars, value for money or food-guide backing." caption="Published prices show the dish, date and any service charge or GST where known. Model-estimated historical prices are adjusted to October 2026 dollars. Backing (how widely food guides and Michelin recommend a place) and value come from the 29 November model."

## Reading one branch’s score

Haidilao at Wisma Atria has 4.9 stars from 6,522 reviews. The directory lists 1,603 other Chinese-cuisine branches. Only 290 have usable review counts. With the default assumptions, Haidilao’s lower rating limit clears the upper limit for 193 of those peers. For the other 97 rated peers, the intervals overlap. Another 1,313 peers lack usable ratings altogether.

| Review assumption | Peers Haidilao clearly beats | Score |
| --- | ---: | ---: |
| Count each review and estimate wins among missing peers | 193 | 53.3% |
| Count only observed peer wins | 193 | 12.0% |
| Give four reviews the weight of one | 77 | 16.0% |
| Allow 5% biased reviews | 105 | 24.2% |

The first two rows use exactly the same reviews. The 12.0% is simply 193 divided by 1,603. To reach 53.3%, the model estimates how often Haidilao would win comparisons in the missing part of the directory. The difference tells you how much this particular score rests on that estimate. [Branch rating source](https://stationmap.com.sg/best-hotpot-restaurants-near-orchard-mrt/#listing-1)

### How the review score works

**What does a 4.8 tell us?** A handful of independent reviews can have a lucky run. A much larger sample narrows the plausible range of the mean. But ratings stop at five, and the people posting them choose whether to review. A mean of 4.8 fits both 80% five-star and 20% four-star reviews, and 95% five-star and 5% one-star reviews. These diners had very different experiences.

**First put a safe range on each branch’s rating.** Because Google rounds to one decimal place, a 4.8 could mean anything from 4.75 to 4.85. Using that rounding range and the number of reviews, the model calculates a conservative lower and upper bound for the branch’s true average rating—without guessing how individual 1-to-5 star scores are distributed. Specifically, it rescales stars to [0, 1] and applies Hoeffding’s relative-entropy bound (a worst-case probability bound): at the lower rounding endpoint x, the lower limit q solves n × D(x ∥ q) = log(2 × 12,116 / 0.05), where n is the review count, D is binary relative entropy (a measure of distance between two probabilities), and 12,116 is the full original cohort before the audit. The upper limit is the mirror calculation. Dividing by 12,116 adjusts for comparing every place at once so no single branch looks strong by chance. The resulting simultaneous 95% confidence level assumes fixed sample sizes, independent reviews within each branch, and ordinary rounded averages from those same reviews. [Hoeffding’s original paper](https://doi.org/10.1080/01621459.1963.10500830)

**Then compare within cuisine.** Each other visible branch of the same cuisine gets one place in the comparison. A win requires this branch’s lower limit to clear the other branch’s upper limit. The detail shows wins, losses and unresolved peers, including every missing rating. The interval from wins to peers minus losses gives the possible number beaten without assuming anything about missing branches’ scores. Unknown cuisine or an absent review count leaves a branch out of the adjusted ranking.

**Allow for which places get reviewed.** Most branches in the directory have no Google rating on file, and food guides cover some venue types more than others. Within each cuisine, the model groups peers by venue type and by whether a food guide names them, using the real count of directory branches in each group. It counts observed wins directly, then estimates wins among unrated peers conservatively: within each group, it picks the lowest plausible win rate q satisfying m × D(w/m ∥ q) ≤ log(20), where w is the branch’s clear wins out of m rated peers in that group. A small or empty group contributes little or no extrapolation. Summing across groups and dividing by all peers gives a conservative percentage for sorting the directory. This assumes unrated places resemble rated places in the same group. The log(20) cutoff is a conservative tuning choice; the 95% statistical guarantee for individual star intervals does not carry over to this overall percentage.

**Try changing the assumptions.** A group of friends or a promotion can produce a burst of reviews that are not truly independent. The stress tests account for this by giving every four or ten reviews the weight of one. Choose “Count only observed peer wins” to stop estimating wins among unrated peers altogether. Another setting allows up to 5% of reviews to be biased or fake (coming from any arbitrary contaminating distribution). Neither stress test measures how much bias is actually present. Open any row to see how many same-cuisine peers the evidence can separate under your chosen settings. Sources, dish prices and corrected catalogue entries can all be inspected separately. The older backing and value scores come from the original 29 November dataset.

**What the check found.** To test the extrapolation, I hid the ratings of a reproducible subset of rated branches and checked how closely the method recovered each branch’s true win rate in the full rated sample. When guide-mentioned places were more likely to keep their ratings (mimicking real-world coverage bias), the average error was 1.00 percentage point across 1,167 comparisons, compared with 1.08 points for using observed wins alone. When ratings were hidden at random, the observed-only score was slightly closer (1.03 versus 1.07 points). These tests check only how well the model fills in missing ratings within already-rated places; predicting future reviews or independent diner preferences would require different evidence.

## What a price buys

At TANYU in Tampines 1, the source quotes S$5.90++ for foil-grilled enoki mushrooms and the same price for cherry tomatoes with sour plum. Those are sides. The whole grilled fish starts at **S$49.90++**. That is the price used by the branch’s filter. At Westgate, the source gives approximately **S$51.90++ to S$55++ per fish**, serving up to three. A diner comparing the two branches can see the portion and the additional charges before treating either figure as a budget. [Tampines menu report](https://eatbook.sg/tampines-food-guide/) · [Westgate menu report](https://eatbook.sg/westgate-food/)

Of the 11,760 visible listings, 4,367 have a usable price. A published quote shows the dish, the source date and any “from”, + (GST) or ++ (service charge and GST) mark. A price labelled *fit-adjusted* has been inflation-adjusted to October 2026 dollars; a *fit median* is the middle price across the dishes sampled for that branch in the original study. Because one piece of kueh, a bowl of noodles and a grilled fish for three can each count as one item, check the portion as well as the dollar figure.

## What the audit changed

The original extraction produced 12,116 records. The audit excluded 356, including repeated listings, phrases mistaken for venue names and former locations. It corrected cuisine or venue type for 178 listings. This matters for the ranking itself. Moving TANYU into the Chinese restaurant group changes which branches it is compared with.

The Westgate food guide illustrates a harder error. The article covers 21 places in one mall. Its Tan Yu section gives the price of grilled fish and identifies the unit. Steak and bibimbap appear under other restaurants’ headings in that same article. Checking the address and finding the price somewhere on the page had attached those dishes to the wrong restaurant. The revised check requires evidence in the branch’s own section. Across the original data, the audit withheld 18,644 historical dish rows with insufficient evidence and found prices for 173 visible branches that previously had none. [Directory audit and source ledgers](https://github.com/yujieteo/site/blob/main/research/singapore-food/directory-audit.md)

The directory has Google rating snapshots for 1,873 visible branches. Of these, 1,868 have a usable count, and 1,626 have enough information for the same-cuisine comparison. Coverage begins with places mentioned in food articles, and only some of those have a branch-matched rating. A reader choosing a place in a particular town can filter the list there. The review score still compares the branch with its cuisine peers across Singapore. An estimated town is flagged on the listing.

## The original backing and value study

The two historical sorts answer different questions. *Backing* measured how strongly six guide publishers and Michelin supported a place. *Value* divided that backing percentile by the estimated price of a common mix of dishes. The 29 November fit ranked 3,817 places with enough dish prices. Its value leaders included stalls selling individual snacks, which is how a price near S$1 could lead a table intended to help someone choose lunch.

The original tables, town breakdowns and 25,839 forecasts are preserved with the research data. Those forecasts concern the next Michelin selection and future guide mentions. The directory now checks Michelin badges against the official 2026 branch listings. Of 142 awardees reviewed, 130 could be matched to a directory branch. Historical scores affected by a corrected award or an unsupported price are withheld from the relevant sort. [Original tables](https://github.com/yujieteo/site/blob/main/research/singapore-food/derived/tables.md) · [Forecasts and study plan](https://github.com/yujieteo/site/blob/main/research/singapore-food/prereg.md) · [Michelin branch matches](https://github.com/yujieteo/site/blob/main/research/singapore-food/raw/directory_michelin_2026.tsv)

The evidence here is about what reviewers posted, what guides named and what a source charged for a particular dish on a particular date. Following later reviews would test how well the ordering persists. Asking diners to compare meals independently would test whether the ranking helps them choose food they prefer.
