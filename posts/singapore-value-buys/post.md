---
title: What Singapore buys, what it costs and when it is a deal
date: 2026-11-08
summary: A close look at 11 everyday goods in Singapore, covering what drives each price, whether input costs predict future shelf prices, what to buy now, and a dated forecast that a script will score against SingStat.
summary: Tracking an upstream input cost beat the baseline forecast ("today's price plus half its usual yearly drift") at both 3 and 12 months for only three goods: eggs, coffee and hawker food. For the other eight, today's price is about as good a forecast as you can get—and for rice and cooking oil, world commodity swings barely reach Singapore shelves within a year.
summary: Electricity for October to December 2026 is already set. SP Group cut the household tariff by 10.4%, and the call on record puts the December index at 93.4 to 98.7, from 103.2 in September.
summary: A snapshot of every FairPrice product in eight of the goods, taken on 15 November 2026, shows that 181 of the 266 products with a price cut had an "offer" that runs for 300 days or more, so the "was" price is not a real price.
summary: Nobody tested these goods for this post. Quality checks come from health and food agencies, and forecasts are ranges, not promises.
---
This page answers one question: what is the best quality for the price, for the things a Singapore household spends money on?

This post focuses on 11 goods that take a noticeable share of household spending and can be traced back to an underlying input cost: eggs, rice, chicken, fresh fish, coffee, cooking oil, milk, bread, electricity, petrol and hawker food. For each one, it asks what a supermarket buyer would ask: what goes into the retail price, what input costs move it and how far in advance, and whether today's shelf price looks cheap or dear relative to those costs. A broader guide to all 12 household spending groups sits further down the page.

## The rule

Every piece of advice on this page uses one of four levers. Use them in this order.

1. **Check quality.** Find the one thing you can verify on the pack or in the shop, and pay more only for that. Toothpaste that states 1,450 ppm fluoride is worth it. A shampoo with a nicer scent may not be.
2. **Take the lowest price that passes.** Compare unit prices: per 100 g, per 100 sheets or per wash. Do not compare packs. Use the deal price as a guide, and compare products of the same quality.
3. **Buy at the right time.** Wait only where there is a signal with a record: a price that is already announced, such as the electricity tariff, a cost that leads the shelf price by months and beat the plain forecast in a backtest, or a steady month pattern, as for fish. For the rest, do not wait for a price to fall. Most goods drift up, so if you need it and the price is fair, buy it.
4. **Buy the right amount.** A pass or a big pack is a deal only if you use it. Stock up only on what keeps.

A product is named as the pick by rule only. It is the cheapest unit price found that passes the check of its item. Where no product shows the check, there is no pick, and the page says so.

## Eleven goods, in depth

For each good, three questions. What is the price made of? Does a cost upstream tell you where it is going, and how far ahead? What should you do today?

To test whether an input cost actually predicts retail prices, I ran a backtest: starting from each month since January 2020 and using only information available at that time, I forecast each item's Consumer Price Index (CPI) 3 and 12 months ahead. The baseline to beat is the winner from [How the forecasts work](#how-the-forecasts-work)—today's price plus half its usual drift. The cost model adds past changes in the input cost. A cost signal is kept only if it beats the baseline at both 3 and 12 months.

| Good | Upstream cost tested | Best lag | Miss at 3 months, plain → cost | At 12 months | Kept |
|---|---|---|---|---|---|
| Eggs | Maize and soybean meal, in S$ | 9 months | 2.49% → 2.25% | 7.32% → 7.08% | Yes |
| Rice | Thai 5% white rice | none | 1.92% → 2.10% | 2.17% → 2.52% | No |
| Chicken | Maize, soybean meal, world chicken | 16 months | 1.90% → 2.01% | 6.50% → 8.13% | No |
| Fresh fish | Brent crude, for boat fuel | none | 2.41% → 2.43% | 3.77% → 4.10% | No |
| Coffee | Robusta and arabica | 15 months | 1.42% → 1.35% | 4.03% → 3.59% | Yes |
| Cooking oil | Palm, soybean, sunflower and rapeseed oil | 6 months | 2.51% → 2.59% | 3.81% → 5.09% | No |
| Milk | No world price fits | | | | Not tested |
| Bread | US hard red winter wheat | 18 months | 0.89% → 0.91% | 2.94% → 3.40% | No |
| Electricity | Asian LNG and Brent | 3 months | 3.15% → 2.86% | 8.38% → 8.83% | No, but the tariff is announced |
| Petrol | Brent crude | 0 months | 4.52% → 4.94% | 8.88% → 9.12% | No |
| Hawker food | The CPI for food at home | 1 month | 0.58% → 0.47% | 1.15% → 0.76% | Yes, on 34 months |

"Miss" is the average error between forecast and actual outcome over the same set of months. "Best lag" is the delay at which yearly changes in the input cost and retail price line up most closely across the full dataset; it is descriptive and was not used to select a model. For eggs, chicken, coffee, cooking oil and milk, the exact share of the shelf price accounted for by the imported good itself is still pending: Singapore's customs import records by HS product code are being collected and currently run only to July 2021.

Three goods out of 11 have a cost signal that earns its place, and even those gain little. Everywhere else, the honest forecast is close to today's price. The first run used cost changes over the last 12 months only. Coffee, chicken and bread line up with costs 15 to 18 months back, so a second run added the 12 to 18 months before. Only coffee passed with it. Both runs are in [the results file](https://github.com/yujieteo/site/blob/main/scripts/prices/results/passthrough.tsv).

### Eggs

- **Made of.** Most eggs are imported, mainly from Malaysia, and the rest come from local farms. The exact import-cost share is pending customs records past July 2021.
- **What moves it.** Feed. Maize and soybean meal lead the egg CPI by about 9 months, and adding them beat the plain forecast at both horizons. In S$, maize is up 19% and soybean meal 23% in the year to September 2026.
- **What to do.** No egg at FairPrice had a price cut on 15 November. Buy on unit price. A 30-egg tray was 23 cents an egg against a median of 40 cents for caged eggs. A tray is a deal only if you use 30 eggs before the date on the pack.
- **Call.** September 2027: 105.2 to 131.4, from 99.7. The range is wide and leans up because egg prices jumped in 2022 and 2024.

### Rice

- **Made of.** All rice is imported. Importers must hold a stockpile under the Rice Stockpile Scheme. That buffer may be part of why the shelf price ignores world swings.
- **What moves it.** Not the world price. Thai 5% rice in S$ rose 27% in the year to September 2026, and the rice CPI rose 2.5%. Statistically, almost none of the world price change passes through to the shelf.
- **What to do.** Nothing to time. Rice keeps, so buy the cheapest unit price that you like eating. Fragrant rice on 15 November ran from S$1.53 a kg to a median of S$2.98 a kg.
- **Call.** September 2027: 98.4 to 106.5, from 101.8.

### Chicken

- **Made of.** Chilled chicken comes mainly from Malaysia, and frozen chicken from Brazil and the US. Feed is the largest farm cost. The exact import-cost share is pending customs records past July 2021.
- **What moves it.** Feed lines up with the chicken CPI 16 months later, but a forecast built on it did worse than the plain one.
- **What to do.** Ignore the "was" price. On 15 November, 95 of 210 chicken products at FairPrice showed a cut, and most of those cuts run for a year. The SingStat average for a whole chilled chicken was S$8.68 a kg in September. The cheapest whole bird online was S$9.00 a kg and the median S$13.80, so a wet market or a shop's own counter is likely cheaper than a packed bird online.
- **Call.** September 2027: 96.8 to 132.0, from 99.1.

### Fresh fish

- **Made of.** Mostly imported, with some local farms. Wholesale prices at Jurong Fishery Port are not published, so this post cannot split the shelf price.
- **What moves it.** No cost signal worked. The month pattern does: several fish are cheaper in November than in January, before Chinese New Year. See food at home in the list below.
- **What to do.** Buy fish for Chinese New Year early, and freeze what keeps. As with chicken, 110 of 161 fish products online showed a "cut" on 15 November, and most run for a year.
- **Call.** September 2027: 102.1 to 115.3, from 106.3.

### Coffee

- **Made of.** Imported beans or instant coffee, then roasting, packing, sugar and milk powder for the mixes. The exact import-cost share is pending customs records past July 2021.
- **What moves it.** World coffee, about 15 months later. In S$, robusta is down 37% and arabica 21% over the 18 months to September 2026. Over the past year the coffee CPI still rose 5.8%, and in September 2026 it was at its highest since the series began in 2015.
- **What to do.** Do not stock up on coffee now. The cost model says the next move is flat to down.
- **Call.** September 2027: 117.2 to 124.9, from 118.8. The model's middle guess is 117.2, below today. The range sits above it because the model under-forecast the 2024 and 2025 rise.

### Cooking oil

- **Made of.** Palm oil from Malaysia and Indonesia, and soybean, sunflower and canola oil from further away. The exact import-cost share is pending customs records past July 2021.
- **What moves it.** Not the world price, within a year. Soybean oil in S$ rose 37% in the year to September 2026, and the cooking oil CPI fell 1.6%.
- **What to do.** Oil keeps. Buy the big pack at the lowest unit price. On 15 November, everyday oils ran from S$2.79 a litre in a 5 L bottle to a median of S$4.90.
- **Call.** September 2027: 99.1 to 110.6, from 101.9.

### Milk

- **Made of.** Fresh milk is imported, from Malaysia and Australia among others. The World Bank publishes no dairy price, and the exact import-cost share is pending customs records past July 2021.
- **What moves it.** No cost signal yet. The test on Singapore's own import value waits for the import records. The milk CPI moves the least of the 11 goods.
- **What to do.** No milk had a price cut on 15 November. Four of 46 had a multi-buy offer. Buy the size you finish before it turns.
- **Call.** September 2027: 98.9 to 105.5, from 100.0.

### Bread

- **Made of.** Mostly baking, delivery and margin. At September's US wheat price of S$444 a tonne, the wheat in a kg of bread costs about 36 cents. That is 9% of the cheapest white loaf and 4% of the median one. This assumes 0.6 kg of flour per kg of bread and 0.75 kg of flour per kg of wheat.
- **What moves it.** Wheat lines up with the bread CPI about 18 months later, but too weakly to forecast with. US wheat in S$ rose 46% in the year to September 2026, and bread rose 1.4%.
- **What to do.** Compare per kg, not per loaf. FairPrice's own enriched white bread was S$4.10 a kg on 15 November, against a median of S$9.50 for white loaves.
- **Call.** September 2027: 104.5 to 112.9, from 103.7.

### Electricity

- **Made of.** About 95% of Singapore's power comes from natural gas, and gas contracts follow oil prices. SP Group sets the household tariff each quarter from the gas prices of the quarter before. [EMA ↗](https://ema.gov.sg/consumer-information/electricity/buying-electricity/buying-at-regulated-tariff)
- **What moves it.** The tariff, and it is announced before the quarter starts. 98% of the monthly movement in the electricity CPI happens in January, April, July and October. In July 2026 the tariff rose 17.0% and the CPI rose 10.8%. That is about 65% of the change, because many homes are on fixed-price retailer plans.
- **What to do.** For October to December 2026 the tariff is 28.59 cents a kWh before GST, down 10.4%. SP said fuel prices have risen since September, so the next quarter may go up. If a retailer offers a fixed price, compare it with 28.59 cents. The next tariff comes out at the end of December. [SP Group ↗](https://www.spgroup.com.sg/our-services/utilities/tariff-information)
- **Call.** December 2026: 93.4 to 98.7, from 103.2. This is the one call made from a known price, not a forecast. The plain forecast would have said 100.7 to 110.2, almost surely wrong.

### Petrol

- **Made of.** Crude oil, refining, the petrol duty and the pump operator's margin.
- **What moves it.** Brent crude, in the same month. The yearly changes line up closely (0.87), but at no lag, so by the time crude moves the pump price has moved too. No cost forecast beat the plain one.
- **What to do.** Nothing to time. The lever is the discount on your card or membership, under transport in the list below. The SingStat average for 95-octane was S$2.92 a litre in September 2026.
- **Call.** September 2027: 110.8 to 146.4, from 115.1. Petrol has the widest range of the 11.

### Hawker food

- **Made of.** Ingredients, rent, labour and gas. A plate of chicken rice averaged S$4.25 in September 2026, and a cup of coffee or tea with condensed milk S$1.45.
- **What moves it.** Grocery prices, a month later. Adding the CPI for food at home beat the plain forecast at both horizons. The 12-month test has only 34 months, because the hawker series starts in 2019.
- **What to do.** Nothing to time. In the 92 months since the hawker index began in 2019, it never fell by more than a rounding step. The lever is the order: coffee or tea without milk averaged S$1.27, 18 cents less than with condensed milk.
- **Call.** September 2027: 105.9 to 108.4, from 104.6.

## A snapshot of shelf prices

On 15 November 2026, a script saved every FairPrice product in the eight shop goods above: 1,066 products. It kept the shop's whole reply, with barcode, pack, price, "was" price and the dates of each offer. Sheng Siong and Cold Storage do not publish prices in a form a script can read, so the snapshot is FairPrice only.

What it shows:

- **Most "cuts" are not sales.** 266 products showed a price below their "was" price. For 181 of them, the offer runs 300 days or more, often from 23 October 2026 to 23 October 2027. Those had a median cut of 33%. Most are fresh chicken and fish from marketplace sellers. A price that is always on offer is the normal price.
- **Real offers are shallower.** The other 85 offers ran a median of 57 days, at a median of 15% off.
- **Eggs, milk and bread had no price cuts at all.** Their only offers were buy-two deals.

What one day cannot show: a product's regular price, how deep and how often its sales come, and whether its pack has shrunk. Those need the same products read again over weeks. With one snapshot, the offer dates are the best guide: an offer that runs a year is not a sale, and one with an end date in a few weeks probably is.

## Calls on record

Each good above has a dated call, an 80% range for the CPI in December 2026 and September 2027. All 22 are on [the calls page](/calls/). They were made on 15 November 2026 from the CPI of September 2026, and they are not changed afterwards. When SingStat publishes a month, a script reads the value and the page scores the calls. About 8 in 10 outcomes should fall inside their ranges. If far fewer do, the ranges are too narrow, and the page will show it. The first calls resolve when the December CPI comes out, in late January 2027.

## All 12 spending groups

This is the wide view from the first version of this post, kept as it was. Each row is one group of household spending, with its share. Open it for the advice under the four levers, then the shop prices and official prices behind that advice. Or type a word, such as eggs, taxi or sofa.

::figure kind=life alt="A list of the 12 groups of household spending, each with a bar for its share, from eating out at 16.3% to holiday stays at 1.4%. Each group opens to advice under four levers, then shop prices and official prices." caption="Sources: Household Expenditure Survey 2023 for the shares. SingStat tables M213761 and M213751, to September 2026, for official prices. See the linked shop, agency and product-check sources for individual rows."

### How to read the list

- **A group row** shows the share of household spending as a figure and a bar, and the first thing to do.
- **The four levers** appear in every group, in the same order. "None found" means this post found no advice for that lever.
- **A tag** after a piece of advice is its figure, such as the saving or the break-even point. The text under it is the reason, with a link to the source where there is one.
- **Month cells** under timing advice show each month against the level of its year: blue is cheaper, orange is dearer, and a ring marks the cheapest and the dearest month.
- **A line with a blue half** is a break-even point. The pass pays on the blue side, and a dot marks a typical use.
- **Dots on a shop item** are its prices on a line that starts at zero, cheapest first. They show only where two or more prices share a unit. Blue passes the item's quality check. Hollow means the product page does not show the check. A struck dot fails. Grey means the item has no check. A ring marks the pick.
- **Shop prices** are real products. The first shop prices were collected on 8 and 9 November 2026. Later entries show the date when the price was read. A date in brackets is when the offer ends. "Listing" means a search listing rather than an opened page, so treat it as a rough guide.
- **Official prices** come in two kinds. An average price is in dollars, for the pack shown, with the price that counts as a good deal. An index has no dollar price: it is 100 in 2024, and it tells you how fast a price is moving.
- **Forecast** is the 80% range for September 2027. **Since 2015** means since September 2015. "Began in 2024" means the series is too new for a long view.
- **Bars beside an average price** show a steady month pattern with a gap of 3% or more. The bars give the shape, and the figure in brackets gives the gap.
- **The line beside an index** runs from 2015 to September 2026 on one shared scale, index 55 to 130. The shade is the gap to the 2024 level, so a thick wedge is a large change.
- **The chart of an official price** opens from its row. The blue line is the price or the index each month. The orange wedge is the forecast to September 2027. The bars show how each month sits against that year's level, and green bars mean the pattern held year after year. On dollar prices, dotted lines mark January 2019 and January 2024, when SingStat changed its sample of brands and shops. Prices before a dotted line are scaled to today's sample, so the line shows price moves and not the change of sample. Point at a month to see the published price too.
- **The text version** of this post also gives the yearly change from 2015 to 2025, adjusted for the sample changes. "Sample changed" there means a sample change moved the price by over 5% in one month, so the long view is not safe.
- **Cigarettes** are in the SingStat list. They are left out here because tax sets the price.

## How it was checked

- **The groups.** The 12 groups and their shares are from the Household Expenditure Survey 2023. Placing each good in one group was my call. Computers sit under recreation, airfares under transport, and toiletries under personal care.
- **The advice.** Each line links to its source where it has one. Quality checks come from health and food agencies and from consumer tests. UK and US tests do not cover Singapore products.
- **The product checks.** Product checks use the stated pack, formulation or model, such as the fluoride concentration in a toothpaste. The list links to the page that supports a pass, fail or recorded value. A check stays open if the source omits the fact or the product match is uncertain.
- **The picks.** A pick is the cheapest unit price found that passes the check. It is not a test result, and nobody looked at a pack in a shop.
- **The month patterns.** A pattern counts only if the cheapest month beat the dearest month in at least 80% of years, and the gap is bigger than chance. 33 of 63 goods pass. The 14 with the widest gap appear as timing advice under food at home.
- **The prices.** The first prices were read on 8 and 9 November 2026. Entries marked “listing” came from search listings. A price added later shows the day it was read.
- **The eleven goods.** Each was picked because it takes a large share of the household budget and can be traced to an input cost. The CPI series for each is from SingStat table M213751. World prices come from the World Bank Pink Sheet (its monthly commodity price table), converted from US$ to S$ at that month's exchange rate. A cost is used only from the month after it is published.
- **The cost backtest.** [scripts/prices/passthrough.py](https://github.com/yujieteo/site/blob/main/scripts/prices/passthrough.py) runs it. Two sets of cost windows were tried: the last 0 to 6 and 6 to 12 months, and the same plus 12 to 18 months. A good keeps the first set that passes. Trying two sets gives each good two chances, so a pass is weaker evidence than it looks, and a small gain such as eggs' could be luck.
- **The snapshot.** [scripts/prices/collect.ts](https://github.com/yujieteo/site/blob/main/scripts/prices/collect.ts) saved the shop's replies, and [history.ts](https://github.com/yujieteo/site/blob/main/scripts/prices/history.ts) reads them into unit prices. 1,023 of 1,066 products on the first day had a pack size it could read. The rest were eggs sold by weight with no count and coffee sachets with no weight.
- **The calls.** Each call is one line in [notes/calls.tsv](/notes/calls.txt). The build stops if a call's date is not before its month. Git keeps every past version, so a changed call would show.
- **Updates.** An AI agent can add a product, a product check or a piece of advice as a note, one line in a file. The build checks every line and stops on a bad one, and I merge each change. [How to write notes](/api/notes.txt) gives the format.

## Background

### What households really buy

Singapore's Household Expenditure Survey runs about every five years. It is also the source of the weights in the Consumer Price Index. These are averages for resident households.

| Spending a month | 1992/93 | 2007/08 | 2023 | Share of 2023 |
|---|---|---|---|---|
| Eating out | S$404 | S$592 | S$966 | 16.3% |
| Food at home | S$396 | S$365 | S$456 | 7.7% |
| Housing costs and home goods, no imputed rent | S$341 | S$542 | S$934 | 15.8% |
| Transport | S$557 | S$702 | S$951 | 16.0% |
| Insurance and finance | S$12 | S$111 | S$590 | 9.9% |
| Health | S$89 | S$211 | S$474 | 8.0% |
| Education | S$116 | S$252 | S$404 | 6.8% |
| Recreation, sport and culture | S$243 | S$309 | S$335 | 5.6% |
| Others | S$209 | S$269 | S$350 | 5.9% |
| Phone and internet | S$116 | S$281 | S$270 | 4.6% |
| Clothing and shoes | S$177 | S$143 | S$120 | 2.0% |
| Holiday stays | S$1 | S$33 | S$82 | 1.4% |
| **All, no imputed rent** | | | **S$5,931** | 100% |

Amounts are in dollars of each survey year. Imputed rent, the rent owners would pay themselves, is left out so the total matches the S$5,931 headline. The 1992/93 survey leaves out one-person homes.

Eating out now takes about twice as much as food at home. That is why hawker prices matter as much as egg prices.

### What has gone up

The CPI tracks the same basket over time, so it is the fair way to compare years.

| Category | Past year | Since Sep 2021 | Since Sep 2015 |
|---|---|---|---|
| Food, all | +2.4% | +18.4% | +30.6% |
| Food at home | +3.2% | +16.2% | +29.6% |
| Eating out | +2.0% | +19.5% | +31.1% |
| Rice | +2.5% | +6.8% | +13.3% |
| Bread | +1.4% | +22.9% | +32.6% |
| Eggs | +0.4% | +33.4% | +44.1% |
| Milk | +0.9% | +8.4% | +19.7% |
| Poultry | -0.5% | +34.1% | +39.0% |
| Beef | +1.9% | +21.2% | +34.3% |
| Fresh fish | +9.8% | +13.3% | +29.8% |
| Fruit and nuts | +4.7% | +13.3% | +30.6% |
| Vegetables | +3.2% | +13.4% | +35.2% |
| Vegetable oils | -1.6% | +10.5% | +18.6% |
| Coffee | +5.8% | +31.7% | +40.6% |
| Chocolate | +6.5% | +29.3% | +44.5% |
| Household cleaning and paper goods | +1.8% | +11.4% | +11.5% |
| Electricity | +9.1% | +36.7% | +21.0% |
| Water | +0.0% | +20.6% | +59.2% |
| Petrol | +18.0% | +31.3% | +62.8% |
| Bus and train fares | +5.0% | +25.2% | +28.7% |
| Health | +3.6% | +17.6% | +25.1% |
| Phone, internet and devices | -5.0% | -4.3% | -6.7% |
| Clothing and shoes | +2.1% | +6.4% | -2.6% |
| All items | +2.2% | +17.3% | +21.8% |

All to September 2026. Source: SingStat table M213751.

Three things stand out. Eggs and coffee rose much faster than food in general. Petrol and electricity rose sharply in the past year. Phones, internet and clothes cost less than they did in 2015.

Some of the 2026 rise has a known cause. Ministers said in March and April that the Middle East conflict and the blockage of the Strait of Hormuz would raise logistics and fertiliser costs, and [imported food prices would rise ↗](https://mothership.sg/2026/04/food-prices-rise-gas-disruption-fertiliser-cost-shanmugam/). The rise in fuel is the clearest effect in this data. GST also went from 7% to 9% over 2023 and 2024.

### How the deal price works

A sale tag tells you what a shop wants you to feel. These checks tell you what you are getting.

1. **Work out the unit price.** 3 x 200 g of toothpaste at S$8.50 is S$1.42 per 100 g. A 250 g tube at S$6.10 is S$2.44.
2. **Compare with the average.** The list gives the current SingStat average and a good deal price for each good. Prices that an AI agent has seen in shops in the last 30 days are on [the deals page](/deals/).
3. **Compare the same quality.** A house brand under the average is not a deal. It is a cheaper product. For brands, compare with that brand's usual price.
4. **Ignore the "was" price.** Some offers on shop pages run for about a year. A price that is always on offer is the normal price.
5. **Count what you will use.** Buy 3 for S$5.60 is only a deal if you use three. Fresh food on offer that you throw away costs more.
6. **Stock up only on what keeps.** Rice, oil, canned food, paper goods and detergent keep. Stock up at 20% under the average.
7. **Add the deposit.** Check for the deposit mark on plastic bottles and metal cans from 150 ml to 3 L. The deposit is 10 cents per marked container and is refundable on eligible return. Glass, cartons and pouches are excluded. [NEA ↗](https://www.nea.gov.sg/our-services/waste-management/beverage-container-return-scheme/for-consumers)

The good deal price is the current average less 10%, or less twice the good's normal monthly swing if that is larger. It is a rule of thumb, and it was set by judgment. Here it is at work on shelf prices seen on 8 November 2026.

| Shelf price, 8 Nov 2026 | Price | Average now | Good deal at | Result |
|---|---|---|---|---|
| Pasar eggs, 10 | S$2.85 | S$3.27 | S$2.94 | Below the deal threshold |
| Double FP Thai hom mali, 5 kg | S$10.50 | S$14.53 | S$13.07 | Below the deal threshold |
| FairPrice Classic instant coffee, 200 g | S$10.65 | S$12.66 | S$11.39 | Below the deal threshold |
| PurSoft 3-ply toilet paper, 10 rolls | S$5.70 | S$6.03 | S$5.43 | Fair |
| Tiger light soy sauce, 640 ml | S$2.55 | S$2.51 | S$2.26 | Dear |
| Greenfields fresh milk, 1 L | S$3.51 | S$3.73 | S$3.35 | Fair |
| FairPrice sugar, 2 kg | S$3.36 | S$3.52 | S$3.17 | Fair |
| Coca-Cola, 4 cans | S$4.00 | S$3.79 | S$3.41 | Dear |

Average now is the mean of July to September 2026, across the brands and shops SingStat samples. The comparison gives a price benchmark. To judge a promotion, compare with the usual price of the same product.

CASE’s [Price Kaki app ↗](https://www.case.org.sg/) compares grocery and hawker food prices.

### How the forecasts work

Each method was tested by standing at each month from 2020 on, using only the data known then, and predicting ahead. This covers the 2022 price surge and 64 goods with long records.

| Method | 1 month | 3 months | 6 months | 12 months |
|---|---|---|---|---|
| Same as today | 2.06% | 3.52% | 4.59% | 6.12% |
| Same change as last year | 2.98% | 4.62% | 6.08% | 8.58% |
| Carry on last year's trend | 2.18% | 3.83% | 5.13% | 6.96% |
| Trend plus month pattern | 2.30% | 3.87% | 5.23% | 6.96% |
| Today plus month pattern | 2.12% | 3.51% | 4.61% | 6.12% |
| Today plus half the usual drift | 2.06% | 3.51% | 4.51% | 5.85% |
| Half the usual drift plus month pattern | 2.12% | 3.50% | 4.53% | 5.85% |

The table shows the average miss. Lower is better.

The result is humbling. Next year's price is mostly this year's price, plus a little. Trend-following did worse than doing nothing. The winner adds half of the good's usual drift, and it only beats "same as today" by 0.27 points at 12 months.

The forecasts in this post use that winner. The range is where 80% of past misses fell for that good, widened if needed to include the middle guess. Goods with under three years of data use the pooled misses of all goods. Ranges lean upward because prices have risen more often than they have fallen. The forecast cannot see a new tax, a war or a farm disease.

## Limits

- **Sample changes.** SingStat changed its brands and shops in January 2019 and January 2024. Average prices are not pure price changes across those dates. The CPI is. Instant noodles went from S$2.80 to S$3.86 in one month when the sample changed, and the CPI for noodles and pasta fell 0.5%. So the charts scale each older price to today's sample, to move across the change as the CPI of its class did. On Januaries with no sample change, this link was within 1% of the truth half the time and within about 5% nine times in ten.
- **Averages are not your shop.** They mix brands and outlets. Promotions may be partly hidden.
- **Shops covered.** Rows link to the retailer product page, official catalogue or fee page used for the price. Amazon.sg import prices can have postage at checkout. Some retailers restrict access to product pages or do not publish item prices.
- **Sets of goods.** Inside a spending group, shop prices sit in sets such as "Home and living". Those names follow Shopee's menu from memory, as its site could not be read, and may not match exactly.
- **Indexes are not prices.** A word like "sofa" maps to the nearest official series, here Furniture & Furnishings. That series covers many products, so your sofa may move differently.
- **Offers end.** Many shelf prices are offers. Dates are shown where a page gave one.
- **Quality.** Many quality points come from agency pages. Some come only from search summaries of them. UK and US tests do not cover Singapore products. No named Singapore product has a test result here.
- **Data end.** SingStat data ends at September 2026. Use the date on a later shop entry to judge how recent its price is.
- **Toothpaste and shampoo** have no official item price in Singapore's list.
- **One shop.** The snapshot is FairPrice online only. Prices in its stores, at Sheng Siong and at wet markets can differ.
- **One day.** The shelf prices are one day, 15 November 2026. The page gives no regular price, sale pattern or wait-or-buy rule for a product, because one day cannot support them.
- **Import costs.** The UN Comtrade records of Singapore's imports are fetched one month at a time from a free service that limits each day's requests. On 15 November 2026 they ran from January 2015 to July 2021, so the import cost of each good and the test of import values against the CPI are not on this page yet.
- **Wholesale.** Jurong Fishery Port and Pasir Panjang Wholesale Centre do not publish prices. This post does not guess them.
- **The tariff call** rests on one quarter's pass-through, July 2026. Its range is wide for that reason.

## Sources

- [Average retail prices, table M213761, SingStat ↗](https://tablebuilder.singstat.gov.sg/table/TS/M213761)
- [Consumer Price Index, table M213751, SingStat ↗](https://tablebuilder.singstat.gov.sg/table/TS/M213751)
- [Household expenditure, table M212981, SingStat ↗](https://tablebuilder.singstat.gov.sg/table/TS/M212981)
- [Household Expenditure Survey 2023, SingStat ↗](https://www.singstat.gov.sg/publication-resources/report-on-the-household-expenditure-survey-2023)
- [Public holidays for 2027, MOM ↗](https://www.mom.gov.sg/newsroom/press-releases/2026/0618-public-holidays-for-2027)
- [Middle East and food supply, Mothership ↗](https://mothership.sg/2026/03/grace-fu-middle-east-food-supply/)
- [Food labels, SFA ↗](https://www.sfa.gov.sg/food-safety-tips/food-risk-concerns/understanding-food-nutrition-labels-before-purchase)
- [Saving on Shopee, ShopBack ↗](https://www.shopback.sg/blog/finance/shopee-save-money-singapore)
- [Commodity prices, the Pink Sheet, World Bank ↗](https://www.worldbank.org/en/research/commodity-markets)
- [Singapore imports by HS code, UN Comtrade ↗](https://comtradeplus.un.org/)
- [Electricity tariff, SP Group ↗](https://www.spgroup.com.sg/our-services/utilities/tariff-information)
- [Higher electricity tariffs for July to September 2026, EMA ↗](https://ema.gov.sg/news-events/news/media-releases/2026/Higher-Electricity-and-Town-Gas-Tariffs-for-July-September-2026)
- [Electricity tariff to fall 10.4% from October, Must Share News ↗](https://mustsharenews.com/electricity-gas-tariffs-fall-q4/)
- [Reference prices, costs and nominal rigidities, Eichenbaum, Jaimovich and Rebelo, American Economic Review, 2011 ↗](https://www.aeaweb.org/articles?id=10.1257/aer.101.1.234)
- FairPrice product data, saved from its website API on 15 November 2026
