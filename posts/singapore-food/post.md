---
title: Singapore food: what the reviews can tell you
date: 2026-11-29
summary: The directory lists 11,760 places. There is enough evidence to compare 1,626 branches with others serving the same cuisine.
summary: At Haidilao in Wisma Atria, 4.9 stars from 6,522 reviews support 193 comparisons in its favour. The rest of its 1,603 Chinese-cuisine peers remain unresolved.
summary: 4,367 branches have a price you can filter on. Open the branch to see the dish, date and source.
---
Two restaurants can both have 4.8 stars. One may have a few dozen reviews and the other thousands. Even a well-established average tells you little about where a restaurant stands if most places serving the same cuisine also score highly.

This directory compares each branch with others serving similar food, then shows how much the answer depends on the places missing from the review data. It began with the method I used for [two breakfasts in Tampines](/essays/tampines-food/). I extended it to Singapore using 8,025 articles from eight food sites. The figures below use the directory audit of 30 November 2026.

## Find a place

Search by name, town or cuisine. The default percentage estimates how much of a branch’s own cuisine it can outperform on mean posted Google stars. Choose a cuisine to compare places serving similar food. Open a branch to see the actual number of supported comparisons, how many peers lack ratings, and the dish behind its displayed price.

::figure kind=sgfood alt="Search Singapore food places by cuisine-adjusted review evidence, Google stars, value for money or backing." caption="Published prices give the item, date and additional charges where known. Historical fit prices use October 2026 dollars. Backing and value refer to the 29 November model."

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

**First compare the evidence at each branch.** Start from the full rounding interval: 4.8 represents 4.75 to 4.85. Rescale stars to [0, 1] and use Hoeffding’s relative-entropy bound to find a lower and an upper limit on the expected posted rating. At the lower rounding endpoint x, the lower limit q solves n × D(x ∥ q) = log(2 × 12,116 / 0.05), where n is the review count and D is binary relative entropy. Reflect the calculation for the upper limit. This uses the range of possible stars without inventing a histogram. The two-sided adjustment covers the whole original cohort before anyone picks their favourite result. Its simultaneous 95% interpretation assumes fixed sample sizes, independent reviews within branches, and ordinary rounded means from those same reviews. [Hoeffding’s original paper](https://doi.org/10.1080/01621459.1963.10500830)

**Then compare within cuisine.** Each other visible branch of the same cuisine gets one place in the comparison. A win requires this branch’s lower limit to clear the other branch’s upper limit. The detail shows wins, losses and unresolved peers, including every missing rating. The interval from wins to peers minus losses gives the possible number beaten without assuming anything about missing branches’ scores. Unknown cuisine or an absent review count leaves a branch out of the adjusted ranking.

**Allow for which places get reviewed.** Within each cuisine, split the peers by venue type and whether a study guide names them. Use the actual number of directory branches in each group. Count observed wins directly. To estimate additional wins among unrated peers, use the least favourable win fraction q within m × D(w/m ∥ q) ≤ log(20), where w is the supported wins among m counted peers in that group. A small or empty group provides little or no extrapolation. Sum across groups and divide by the total number of peers. This percentage is a conservative estimate for ordering the directory. Its extrapolation assumes some similarity between rated and unrated places within each group. The choice of log(20) is a robustness setting, and the 95% guarantee for the star intervals does not extend to this percentage.

**Try changing the assumptions.** A group of friends or a promotion can generate a burst of correlated reviews. The stress tests give four or ten reviews the weight of one. Choose “Count only observed peer wins” to turn off extrapolation to missing peers entirely. A separate setting lets up to 5% of the posted-review distribution come from an arbitrary contaminating distribution. Neither stress test measures the actual amount of bias. Opening a row shows how many same-cuisine competitors the evidence can distinguish under the chosen assumptions. Sources, dish prices and corrected catalogue entries remain separately inspectable. The historical backing and value estimates come from the original extraction on 29 November.

**What the check found.** Hiding reviews from a reproducible subset of already-rated branches lets us check whether the method recovers the supported win share in the complete rated sample. With guide-mentioned places more likely to retain reviews, the average absolute error was 1.00 percentage point across 1,167 comparisons, versus 1.08 for simply using the observed win share. Under random masking, the observed-only score did slightly better (1.03 versus 1.07 points). These checks test reconstruction within the rated sample. Future reviews and independently gathered diner preferences would test different claims.

## What a price buys

At TANYU in Tampines 1, the source quotes S$5.90++ for foil-grilled enoki mushrooms and the same price for cherry tomatoes with sour plum. Those are sides. The whole grilled fish starts at **S$49.90++**. That is the price used by the branch’s filter. At Westgate, the source gives approximately **S$51.90++ to S$55++ per fish**, serving up to three. A diner comparing the two branches can see the portion and the additional charges before treating either figure as a budget. [Tampines menu report](https://eatbook.sg/tampines-food-guide/) · [Westgate menu report](https://eatbook.sg/westgate-food/)

Of the 11,760 visible listings, 4,367 have a price the directory can use. A published quote carries the item, source date and any “from”, + or ++ terms. An amount labelled *fit-adjusted* is expressed in October 2026 dollars. A *fit median* summarises the dishes sampled for that branch in the original study. A single portion of kueh, a bowl of noodles and a fish for three can each appear as one item, so the unit matters as much as the dollar amount.

## What the audit changed

The original extraction produced 12,116 records. The audit excluded 356, including repeated listings, phrases mistaken for venue names and former locations. It corrected cuisine or venue type for 178 listings. This matters for the ranking itself. Moving TANYU into the Chinese restaurant group changes which branches it is compared with.

The Westgate food guide illustrates a harder error. The article covers 21 places in one mall. Its Tan Yu section gives the price of grilled fish and identifies the unit. Steak and bibimbap appear under other restaurants’ headings in that same article. Checking the address and finding the price somewhere on the page had attached those dishes to the wrong restaurant. The revised check requires evidence in the branch’s own section. Across the original data, the audit withheld 18,644 historical dish rows with insufficient evidence and found prices for 173 visible branches that previously had none. [Directory audit and source ledgers](https://github.com/yujieteo/site/blob/main/research/singapore-food/directory-audit.md)

The directory has Google rating snapshots for 1,873 visible branches. Of these, 1,868 have a usable count, and 1,626 have enough information for the same-cuisine comparison. Coverage begins with places mentioned in food articles, and only some of those have a branch-matched rating. A reader choosing a place in a particular town can filter the list there. The review score still compares the branch with its cuisine peers across Singapore. An estimated town is flagged on the listing.

## The original backing and value study

The two historical sorts answer different questions. *Backing* measured how strongly six guide publishers and Michelin supported a place. *Value* divided that backing percentile by the estimated price of a common mix of dishes. The 29 November fit ranked 3,817 places with enough dish prices. Its value leaders included stalls selling individual snacks, which is how a price near S$1 could lead a table intended to help someone choose lunch.

The original tables, town breakdowns and 25,839 forecasts are preserved with the research data. Those forecasts concern the next Michelin selection and future guide mentions. The directory now checks Michelin badges against the official 2026 branch listings. Of 142 awardees reviewed, 130 could be matched to a directory branch. Historical scores affected by a corrected award or an unsupported price are withheld from the relevant sort. [Original tables](https://github.com/yujieteo/site/blob/main/research/singapore-food/derived/tables.md) · [Forecasts and study plan](https://github.com/yujieteo/site/blob/main/research/singapore-food/prereg.md) · [Michelin branch matches](https://github.com/yujieteo/site/blob/main/research/singapore-food/raw/directory_michelin_2026.tsv)

The evidence here is about what reviewers posted, what guides named and what a source charged for a particular dish on a particular date. Following later reviews would test how well the ordering persists. Asking diners to compare meals independently would test whether the ranking helps them choose food they prefer.
