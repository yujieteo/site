---
title: Singapore food: 26 places share the lead on backing, and S$1 snacks lead on value
date: 2026-11-29
summary: A script read 8,025 articles from eight food sites and assembled 12,116 records for the original study. The audited directory lists 11,760 places, with 4,367 searchable prices.
summary: On backing, 26 places share the lead, and 25 of them are on Michelin's 2026 list. For a typical place, the rank range covers 2,783 of the 3,817 ranks.
summary: On value, the lead goes to 22 places that sell by the piece for about S$1.34. Among places whose typical dish is S$3 or more, Bib Gourmand hawker stalls lead.
summary: Backing measures how often food writers and Michelin name a place. Nobody tasted anything for this page, and a script read the articles.
---
The method that separated two breakfasts in Tampines does not find a best place in Singapore. It finds a group. Among 3,817 ranked places, 26 share the lead on backing, and 25 of those are on Michelin's 2026 Bib Gourmand or star lists. On value for money, the lead goes to 22 places that sell food by the piece, such as ngoh hiang, kueh and fried bee hoon, for about S$1.34 an item.

This page takes the method of [the Tampines food essay](/essays/tampines-food/) from one town to all of Singapore. There, I collected 139 places by hand. Here, a script read 8,025 articles and assembled 12,116 place records, so the list is much wider and each entry is rougher. In a sample that I read by eye, 5 of 100 places and 9 of 100 prices were wrong.

## Find a place

Search by name, town or cuisine. The default percentage estimates how much of a branch’s own cuisine it can outperform on mean posted Google stars. Choose a cuisine to compare places serving similar food. Open a branch to see the actual number of supported comparisons, how many peers lack ratings, and the dish behind its displayed price.

::figure kind=sgfood alt="Search Singapore food places by cuisine-adjusted review evidence, Google stars, value for money or backing." caption="Published prices give the item, date and additional charges where known. Historical fit prices use October 2026 dollars. Backing and value refer to the 29 November model."

### How the review score works

**What does a 4.8 tell us?** A handful of independent reviews can have a lucky run. A much larger sample narrows the plausible range of the mean. But ratings stop at five, and the people posting them choose whether to review. A mean of 4.8 fits both 80% five-star and 20% four-star reviews, and 95% five-star and 5% one-star reviews. These diners had very different experiences.

**First compare the evidence at each branch.** Start from the full rounding interval: 4.8 represents 4.75 to 4.85. Rescale stars to [0, 1] and use Hoeffding’s relative-entropy bound to find a lower and an upper limit on the expected posted rating. At the lower rounding endpoint x, the lower limit q solves n × D(x ∥ q) = log(2 × 12,116 / 0.05), where n is the review count and D is binary relative entropy. Reflect the calculation for the upper limit. This uses the range of possible stars without inventing a histogram. The two-sided adjustment covers the whole original cohort before anyone picks their favourite result. Its simultaneous 95% interpretation assumes fixed sample sizes, independent reviews within branches, and ordinary rounded means from those same reviews. [Hoeffding’s original paper](https://doi.org/10.1080/01621459.1963.10500830)

**Then compare within cuisine.** Each other visible branch of the same cuisine gets one place in the comparison. A win requires this branch’s lower limit to clear the other branch’s upper limit. The detail shows wins, losses and unresolved peers, including every missing rating. The interval from wins to peers minus losses gives the possible number beaten without assuming anything about missing branches’ scores. Unknown cuisine or an absent review count leaves a branch out of the adjusted ranking.

**Allow for which places get reviewed.** Within each cuisine, split the peers by venue type and whether a study guide names them. Use the actual number of directory branches in each group. Count observed wins directly. To estimate additional wins among unrated peers, use the least favourable win fraction q within m × D(w/m ∥ q) ≤ log(20), where w is the supported wins among m counted peers in that group. A small or empty group provides little or no extrapolation. Sum across groups and divide by the total number of peers. This percentage is a conservative estimate for ordering the directory. Its extrapolation assumes some similarity between rated and unrated places within each group. The choice of log(20) is a robustness setting, and the 95% guarantee for the star intervals does not extend to this percentage.

**Try changing the assumptions.** A group of friends or a promotion can generate a burst of correlated reviews. The stress tests give four or ten reviews the weight of one. Choose “Count only observed peer wins” to turn off extrapolation to missing peers entirely. A separate setting lets up to 5% of the posted-review distribution come from an arbitrary contaminating distribution. Neither stress test measures the actual amount of bias. Opening a row shows how many same-cuisine competitors the evidence can distinguish under the chosen assumptions. Sources, dish prices and corrected catalogue entries remain separately inspectable. The historical model and its tables below describe the original extraction.

**What the check found.** Hiding reviews from a reproducible subset of already-rated branches lets us check whether the method recovers the supported win share in the complete rated sample. With guide-mentioned places more likely to retain reviews, the average absolute error was 1.00 percentage point across 1,167 comparisons, versus 1.08 for simply using the observed win share. Under random masking, the observed-only score did slightly better (1.03 versus 1.07 points). These checks test reconstruction within the rated sample. Future reviews and independently gathered diner preferences would test different claims.

**Backing** comes from 1,122 guides by 6 outlets, plus Michelin's 2026 Bib Gourmands and stars. A guide is an article that names at least three places with addresses. Each outlet gets one vote per place it could cover, however many of its guides name the place. An outlet could cover a place when one of its guides names a place of the same kind in the same town.

**Value** is the backing percentile per S$10. The price is what the place would charge for the dish mix shared by all places, so that a noodle stall and a steakhouse are compared on the same dishes.

### The most backed places

Seven sources cannot put 3,817 places in order. Of the 12,116 places in the model, 4,571 are in no guide, 5,704 are in the guides of one outlet, and only 15 are in the guides of five or six. The model gives Michelin the most weight, so the top of the list is close to the Bib Gourmand list. The first place here that Michelin does not list is Loo's Hainanese Curry Rice, which five of the six outlets name.

| Backing rank (80%) | Place | Cuisine and kind | Town | Named by | Typical dish |
| --- | --- | --- | --- | --- | --- |
| 2–196 | Chef Kang's Noodle House (Bib Gourmand) | Local · Hawker | Toa Payoh | 4 of 6 | S$9.73 |
| 2–194 | Rajarani Thosai (Bib Gourmand) | Indian · Hawker | Tampines | 4 of 6 | S$3.57 |
| 3–242 | Un Yang Kor Dai (Bib Gourmand) | Thai · Restaurant | Central Area | 3 of 6 | S$14.63 |
| 3–262 | Han Kee Fish Soup (Bib Gourmand) | Chinese · Hawker | Central Area | 4 of 6 | S$7.66 |
| 4–364 | Jian Bo Shui Kueh (Bib Gourmand) | Local · Hawker | Bukit Merah | 4 of 6 | S$3.23 |
| 5–451 | Kok Sen Restaurant (Bib Gourmand) | Local · Restaurant | Central Area | 3 of 6 | S$25.78 |
| 5–439 | MP Thai (Bib Gourmand) | Thai · Restaurant | Jurong East | 2 of 6 | S$15.41 |
| 5–448 | Fei Fei Roasted Noodle (Bib Gourmand) | Chinese · Hawker | Jurong East | 3 of 6 | S$5.16 |
| 5–427 | Boon Keng Road Fish Head Bee Hoon 文慶路鱼頭米粉 (Bib Gourmand) | Seafood · Hawker | Bedok | 2 of 6 | S$6.09 |
| 6–439 | Ji Ji Wanton Noodle Specialist (Bib Gourmand) | Local · Hawker | Central Area | 3 of 6 | S$5.13 |
| 6–471 | Fu Ming Cooked Food (Bib Gourmand) | Local · Hawker | Bukit Merah | 4 of 6 | S$3.09 |
| 8–530 | Seng Kee Black Chicken Herbal Soup (Bib Gourmand) | Chinese · Hawker | Bedok | 2 of 6 | S$9.61 |
| 7–562 | Kitchenman Nasi Lemak (Bib Gourmand) | Local · Hawker | Kallang | 2 of 6 | S$11.94 |
| 11–724 | Yong Chun Wan Ton Noodle (Bib Gourmand) | Local · Hawker | Bukit Merah | 2 of 6 | S$5.08 |
| 11–743 | Delhi Lahori (Bib Gourmand) | Indian · Hawker | Central Area | 2 of 6 | S$6.27 |
| 11–753 | Song Fish Soup (Bib Gourmand) | Chinese · Hawker | Clementi | 2 of 6 | S$6.27 |
| 11–784 | Jason Penang Cuisine (Bib Gourmand) | Local · Hawker | Bukit Merah | 2 of 6 | S$4.18 |
| 12–762 | Bahrakath Mutton Soup (Bib Gourmand) | Chinese · Hawker | Novena | 2 of 6 | S$8.21 |
| 11–782 | Selamat Datang Warong Pak Sapari (Bib Gourmand) | Malay · Hawker | Novena | 2 of 6 | S$6.24 |
| 16–899 | King of Laksa (Bib Gourmand) | Local · Hawker | Geylang | 1 of 6 | S$5.05 |
| 14–918 | Wok Hei Hor Fun 鑊氣河粉 (Bib Gourmand) | Chinese · Hawker | Bukit Merah | 1 of 6 | S$6.23 |
| 17–930 | Kwee Heng (Bib Gourmand) | Local · Hawker | Central Area | 1 of 6 | S$6.24 |
| 15–932 | Cheok Kee Boneless Braised Duck 祝记无骨卤鸭 (Bib Gourmand) | Chinese · Hawker | Kallang | 1 of 6 | S$3.66 |
| 16–929 | Tai Seng Fish Soup 泰成魚湯 (Bib Gourmand) | Chinese · Hawker | Jurong West | 1 of 6 | S$5.54 |
| 16–951 | Loo's Hainanese Curry Rice | Local · Hawker | Bukit Merah | 5 of 6 | S$2.05 |

The rank ranges are wide. Chef Kang's Noodle House is ranked between 2nd and 196th, 8 times in 10. For the median place, the range covers 2,783 of the 3,817 ranks. Read the list as a group of well-backed places, and not as an order.

### The best value, as planned

The planned value ranking is led by places that sell by the piece. Their typical "dish" is one ngoh hiang item, one kueh or one pancake, so their price for the shared dish mix comes out very low. The 22 places below form the leading group: each beats the leader in at least one draw in five.

| Value rank (80%) | Place | Cuisine and kind | Town | Backing percentile | Typical dish |
| --- | --- | --- | --- | --- | --- |
| 2–201 | Yan Fried Bee Hoon | Chinese · Hawker | Bukit Merah | 71 | S$1.21 |
| 3–66 | Old Chong Pang Wu Xiang | Local · Hawker | Yishun | 87 | S$1.34 |
| 1–241 | Traditional Hakka Lui Cha | Western · Hawker | Jurong West | 72 | S$1.14 |
| 1–615 | Hup Lee Fried Bee Hoon | Chinese · Hawker | Yishun | 56 | S$1.07 |
| 2–533 | Loong Fatt Tau Sar Piah | Chinese · Cafe | Novena | 62 | S$1.00 |
| 7–47 | Lai Heng Handmade Teochew Kueh (Bib Gourmand) | Chinese · Hawker | Jurong East | 95 | S$1.33 |
| 2–494 | Tanglin Halt Original Peanut Pancake | Local · Hawker | Queenstown | 64 | S$1.21 |
| 12–62 | Loo's Hainanese Curry Rice | Local · Hawker | Bukit Merah | 97 | S$2.05 |
| 3–867 | Zhu Jiao Shu Shi | Chinese · Hawker | Central Area | 56 | S$1.28 |
| 7–135 | To-Ricos Kway Chap Old Airport Road (Bib Gourmand) | Local · Hawker | Geylang | 87 | S$6.18 |
| 5–441 | Beach Road Scissors Cut Curry Rice | Fusion · Hawker | Kallang | 70 | S$1.81 |
| 3–870 | Seng Kee Ngo Hiang Prawn Cracker | Local · Hawker | Geylang | 57 | S$1.39 |
| 7–125 | Heng Heng Coffee Stall 兴兴咖啡 | Local · Hawker | Bukit Merah | 90 | S$1.69 |
| 5–856 | Hock Lian Huat Ngoh Hiang Prawn Cracker | Chinese · Hawker | Choa Chu Kang | 60 | S$1.62 |
| 4–890 | Chop Hean Kuan | Western · Hawker | Central Area | 56 | S$1.33 |
| 5–885 | OmmaKase | Korean · Restaurant | Ang Mo Kio | 56 | S$1.66 |
| 11–506 | Teng Ji Fish Soup 腾记鱼汤 | Chinese · Hawker | Bukit Merah | 71 | S$3.62 |
| 4–1456 | Eng Kee Chicken Wings | Chinese · Hawker | Queenstown | 46 | S$1.31 |
| 10–934 | 682 Min Jiang Kueh | Chinese · Hawker | Hougang | 63 | S$1.46 |
| 8–1197 | Lau Chong Kee Mini | Local · Hawker | Central Area | 56 | S$1.31 |
| 6–2024 | Eng Kee Chicken Wings | Chinese · Hawker | Yishun | 39 | S$1.29 |
| 6–2016 | Chang Ji Gourmet | Chinese · Hawker | Central Area | 37 | S$1.36 |

This is a fair answer to the question as I asked it, and not a useful one for choosing lunch. A S$1.34 item is not a meal. The price model compares each place with others that sell the same type of dish, but the dish types are broad, and a per-piece price sits far below the usual price of its type.

### The best value among places whose typical dish is S$3 or more

I added this cut after I saw the result above, so it is not part of the plan. It leaves out about 180 ranked places whose typical price is under S$3. The list in the figure has the same filter under "Price".

| Value rank (80%) | Place | Cuisine and kind | Town | Backing percentile | Typical dish |
| --- | --- | --- | --- | --- | --- |
| 7–135 | To-Ricos Kway Chap Old Airport Road (Bib Gourmand) | Local · Hawker | Geylang | 87 | S$6.18 |
| 11–506 | Teng Ji Fish Soup 腾记鱼汤 | Chinese · Hawker | Bukit Merah | 71 | S$3.62 |
| 24–127 | Cheok Kee Boneless Braised Duck 祝记无骨卤鸭 (Bib Gourmand) | Chinese · Hawker | Kallang | 97 | S$3.66 |
| 26–192 | Fu Ming Cooked Food (Bib Gourmand) | Local · Hawker | Bukit Merah | 99 | S$3.09 |
| 27–419 | Folk Yard | Western · Cafe | Toa Payoh | 83 | S$15.27 |
| 13–1276 | Fragrance Blue Pea Flower Nasi Lemak | Malay · Hawker | Central Area | 56 | S$3.67 |
| 28–1013 | San.wich | Korean · Cafe | Choa Chu Kang | 70 | S$3.34 |
| 22–1134 | To-Ricos Guo Shi | Local · Hawker | Geylang | 63 | S$7.08 |
| 37–556 | Inspirasi | Malay · Hawker | Bedok | 83 | S$3.07 |
| 47–457 | Soh Kee Cooked Food (Bib Gourmand) | Chinese · Hawker | Jurong West | 88 | S$3.63 |
| 64–158 | Rajarani Thosai (Bib Gourmand) | Indian · Hawker | Tampines | 100 | S$3.57 |
| 34–345 | Song Han Carrot Cake | Local · Hawker | Tampines | 97 | S$3.54 |
| 58–492 | Yi Pin Wei Braised Duck Kway Chap (Bib Gourmand) | Local · Hawker | Tampines | 88 | S$4.08 |
| 41–712 | Tiong Bahru Hainanese Boneless Chicken Rice | Local · Hawker | Bukit Merah | 82 | S$3.31 |
| 85–244 | Jason Penang Cuisine (Bib Gourmand) | Local · Hawker | Bukit Merah | 98 | S$4.18 |

Rajarani Thosai and Song Han Carrot Cake, the two breakfasts of the Tampines essay, are both here. In Tampines they keep their places: on value, Rajarani ranks 2nd to 6th of the town's 107 ranked places and Song Han 1st to 13th.

## What a meal costs

The typical dish of a place is the median of its dish prices in the articles, in October 2026 dollars. The table gives the median of that figure across the ranked places of each kind.

| Kind | Places | Ranked | Typical dish, median | Middle half |
| --- | --- | --- | --- | --- |
| Hawker | 3648 | 1376 | S$6.15 | S$4.60 to S$8.41 |
| Restaurant | 5972 | 1746 | S$17.16 | S$10.16 to S$25.72 |
| Cafe | 2456 | 687 | S$12.35 | S$7.64 to S$18.70 |
| Fast food | 40 | 8 | S$9.62 | S$7.52 to S$10.73 |

The hawker prices agree with official figures. For 14 dishes, SingStat publishes an average retail price. The median of the prices that the script read at hawker places is within 10% of SingStat's October 2026 average for 13 of them:

| Dish | Prices read | Median read | SingStat average | Ratio |
| --- | --- | --- | --- | --- |
| Fishball noodles | 76 | S$4.30 | S$4.46 | 0.96 |
| Mee rebus | 35 | S$4.00 | S$4.19 | 0.95 |
| Chicken rice | 35 | S$4.68 | S$4.25 | 1.10 |
| Economical rice | 6 | S$2.30 | S$3.82 | 0.60 |
| Roti prata, plain | 10 | S$1.31 | S$1.30 | 1.01 |
| Fried carrot cake | 74 | S$4.16 | S$3.93 | 1.06 |
| Ice kachang | 8 | S$3.06 | S$2.80 | 1.09 |
| Mee siam | 29 | S$4.10 | S$4.03 | 1.02 |
| Char kway teow | 61 | S$5.20 | S$4.83 | 1.08 |
| Sliced fish bee hoon | 58 | S$6.20 | S$5.95 | 1.04 |
| Wanton noodles | 120 | S$4.87 | S$4.62 | 1.05 |
| Char siew rice | 20 | S$4.29 | S$4.28 | 1.00 |
| Duck rice | 37 | S$4.85 | S$4.82 | 1.01 |
| Chicken chop | 29 | S$8.15 | S$7.96 | 1.02 |

Economical rice is the exception, with only 6 prices, most of them for a plate with fewer dishes than SingStat's one meat and two vegetables.

## Town by town

A town is a URA planning area, and the 11 planning areas of the Central Area count as one town. A median needs at least three ranked places, and the count is in brackets. The last column gives the three most backed ranked places of the town, with the backing rank inside the town.

| Town | Places | Ranked | Hawker typical dish, median | Restaurant typical dish, median | Most backed (backing rank in the town, 80%) |
| --- | --- | --- | --- | --- | --- |
| Ang Mo Kio | 276 | 93 | S$5.76 (62) | S$10.83 (25) | Banh Mi Saigon (1–25); Rasa Sayang Western Food (1–39); Ban Leong Wah Hoe Restaurant (2–45) |
| Bedok | 452 | 126 | S$6.61 (53) | S$13.76 (49) | Boon Keng Road Fish Head Bee Hoon 文慶路鱼頭米粉 (1–15); Seng Kee Black Chicken Herbal Soup (1–18); Fico (2–40) |
| Bishan | 155 | 53 | S$5.39 (20) | S$12.05 (21) | Shi Xiang Ge (1–20); Omote (2–27); Yang Ming Seafood (2–31) |
| Boon Lay | 1 | 1 | – | – | Canopy Jurong Lake Gardens (1) |
| Bukit Batok | 111 | 32 | S$6.77 (13) | S$14.52 (15) | Laifaba (1–16); Coexist Coffee Co (1–17); Chef Kin HK Wanton Noodle (2–23) |
| Bukit Merah | 718 | 250 | S$5.39 (124) | S$18.71 (78) | Jian Bo Shui Kueh (1–30); Fu Ming Cooked Food (1–37); Yong Chun Wan Ton Noodle (2–54) |
| Bukit Panjang | 102 | 35 | S$5.09 (18) | S$10.50 (15) | Green On Earth (1–22); Rangooli Restaurant (2–25); Blooie's Roadhouse (2–27) |
| Bukit Timah | 241 | 84 | S$7.01 (39) | S$22.88 (24) | My Cosy Corner (1–25); Pink Candy (1–30); Daily Ground (1–30) |
| Central Area | 4757 | 1452 | S$6.67 (281) | S$19.88 (868) | Un Yang Kor Dai (1–93); Han Kee Fish Soup (1–103); Kok Sen Restaurant (2–178) |
| Central Water Catchment | 20 | 4 | – | – | Birds of Paradise Gelato Boutique (1–3); COLLIN'S (1–4); Watering Hole Café (1–4) |
| Changi | 205 | 68 | S$6.19 (17) | S$16.04 (43) | Ipoh Town Kopitiam (1–27); International Muslim Food Stall Nasi Lemak (1–34); Weng Kee Original Taste Ipoh Hor Fun (2–39) |
| Choa Chu Kang | 46 | 18 | S$3.62 (4) | S$7.87 (12) | San.wich (1–15); Yen Sen Seafood (2–15); Hong Kiat Seafood Restaurant (2–16) |
| Clementi | 167 | 49 | S$6.22 (31) | S$12.61 (14) | Song Fish Soup (1–9); Nana Bunsik (1–17); Soi 47 Thai Food (2–29) |
| Geylang | 594 | 210 | S$6.01 (109) | S$13.61 (68) | King of Laksa (1–48); Sin Huat Eating House (2–64); Jin Hua Fish Head Bee Hoon (3–90) |
| Hougang | 242 | 75 | S$6.09 (48) | S$6.76 (13) | Sin Heng Kee (1–18); Apollo Western Food (2–38); Breakfast Club (2–45) |
| Jurong East | 178 | 54 | S$5.36 (26) | S$11.05 (18) | MP Thai (1–7); Fei Fei Roasted Noodle (1–7); Joo Siah Bak Koot Teh (1–17) |
| Jurong West | 205 | 62 | S$5.88 (39) | S$7.34 (14) | Tai Seng Fish Soup 泰成魚湯 (1–15); Soh Kee Cooked Food (2–32); Legendary Hong Kong (2–32) |
| Kallang | 565 | 185 | S$6.27 (83) | S$12.71 (68) | Kitchenman Nasi Lemak (1–27); Cheok Kee Boneless Braised Duck 祝记无骨卤鸭 (1–45); Hui Wei Chilli Ban Mian (2–52) |
| Lim Chu Kang | 6 | 1 | – | – | Gardenasia (1) |
| Mandai | 5 | 2 | – | – | Syed Cafe (1–2); A Hot Hideout (1–2) |
| Marine Parade | 274 | 76 | S$7.32 (21) | S$16.26 (35) | Sin Heng Claypot Bak Koot Teh (1–24); Sin Hoi Sai Eating House (2–35); Khao Hom by Rung Mama (2–40) |
| Novena | 207 | 62 | S$6.10 (18) | S$18.12 (32) | Bahrakath Mutton Soup (1–15); Selamat Datang Warong Pak Sapari (1–15); Beach Road Fish Head Bee Hoon (1–20) |
| Pasir Ris | 97 | 18 | S$7.60 (8) | S$12.88 (8) | Crown Prince (1–11); Nyonya Pok Pok Kay (1–12); The Hainan Story Coffee House (2–15) |
| Paya Lebar | 2 | 2 | – | – | Woodlands Claypot Prawn (1–2); Good Year Seafood Village (1–2) |
| Pioneer | 4 | 2 | – | – | Eden Cafe (1–2); Ah Bowl Den (1–2) |
| Punggol | 141 | 34 | S$6.14 (19) | S$15.01 (13) | Paik's Noodle (1–21); Botak Cantonese Porridge (1–22); Huay Kwang Thai Wanton Mee 辉煌泰式云吞面 (1–23) |
| Queenstown | 506 | 172 | S$5.20 (67) | S$15.57 (70) | Ru Ji Kitchen (1–49); Sanpoutei Ramen (1–59); Chef Hainanese Western Food (4–98) |
| Seletar | 18 | 4 | – | – | The Summerhouse (1–3); Chingu @ The Oval (1–4); Hangar66 Cafe (1–4) |
| Sembawang | 73 | 20 | S$5.88 (14) | S$18.45 (4) | LiXin Teochew Fishball Noodles (1–8); Rasa Istimewa Waterfront Restaurant (1–12); Pangkor Island Nasi Lemak (2–16) |
| Sengkang | 141 | 43 | S$6.80 (29) | S$9.73 (10) | Compass One (1–21); Tenderbest Makcik Tuckshop (2–31); Jin Kimchi Express (2–32) |
| Serangoon | 188 | 66 | S$6.71 (24) | S$11.45 (28) | The Queen's Grill (2–47); Wok & Toast 街坊 (3–47); Joji's Diner (3–48) |
| Southern Islands | 117 | 30 | S$16.24 (3) | S$28.33 (24) | SKIRT Restaurant (1–20); Coastes (1–22); FOC Sentosa (2–24) |
| Sungei Kadut | 7 | 1 | – | – | FAME by Dads Corner (1) |
| Tampines | 352 | 107 | S$6.12 (42) | S$14.15 (46) | Rajarani Thosai (1–7); Song Han Carrot Cake (2–29); Chai Chee Pork Porridge (2–34) |
| Tanglin | 192 | 62 | S$6.24 (8) | S$28.31 (43) | Candlenut (1–18); Claudine (2–35); Small Batch (2–39) |
| Tengah | 14 | 5 | – | S$8.36 (3) | Brunch & Co Cafe (1–5); Love Sukhothai Tengah (1–5); Danlao (1–5) |
| Toa Payoh | 369 | 136 | S$5.64 (78) | S$8.21 (35) | Chef Kang's Noodle House (1–7); The Boneless Kitchen (1–33); Jade's Chicken (2–39) |
| Western Water Catchment | 22 | 5 | – | S$7.66 (3) | Ten+ (1–5); Pen & Inc (1–5); ZITIMAMA'S (1–5) |
| Woodlands | 108 | 47 | S$6.27 (33) | S$7.99 (14) | Bali Thai (2–34); O.BBa Jjajang Express (2–34); Father & Son Carrot Cake (2–34) |
| Yishun | 233 | 71 | S$6.58 (43) | S$10.15 (23) | Old Chong Pang Wu Xiang (1–35); Coba Coba (1–35); Nummun Thai Kitchen (1–35) |

The Central Area holds 4,757 of the 12,116 places, because the outlets write most about the city. A town with few places has wide ranges and unsure medians.

## How sure this is

**The model was checked on fake data first.** I fitted it to 50 fake datasets, each with the shape of 1,500 real places, drawn so that the right answer was known. Its ranges held the truth as often as they should: the test passed with p = 0.61, against a pass mark of 0.01. The test first printed a fail, because the code counted its bins wrongly. The [pre-registration](https://github.com/yujieteo/site/blob/main/research/singapore-food/prereg.md) has the counts and the correction. The Tampines study used the same code, and its result does not change.

**The first fit to the real data missed one of its own checks**, by a small margin (R-hat 1.0103 against a limit of 1.01). The planned remedy is chains twice as long, and that fit passed.

**The script was checked against work done by hand.**

- Of the 125 Tampines places that a guide names in the Tampines study, the script found 100 (80%). The pass mark was 70%.
- Of 268 mentions that the Tampines study records in articles that both studies read, the script found 222 (83%).
- For 57 places with a typical price in both studies, the median ratio of the script's price to the hand-collected price is 1.00, and the middle half of the ratios runs from 0.84 to 1.06.
- I read a random sample of 100 ranked places and 100 price rows against their articles. 5 places were wrong: a phrase from a headline as the name, an event, or a restaurant group. 9 prices were wrong: 8 were put under another place or under a name that is not a place, and 1 was not a dish. 9 more were right prices of drinks, add-ons or a sharing platter that the rules should have set aside. The pass marks were 10% and 15%.

I read an earlier sample before this one. It showed 8 wrong places and 14 wrong prices, and one bug that put some hawker stalls in the wrong town. I fixed the rules, ran the extraction again, and drew the fresh sample reported above. No rule changed after it.

## What would show this is wrong

On 29 November 2026 I froze 25,839 forecasts made by this model, each beside a simpler forecast. The method is worth keeping only if it beats the simple one.

- **Michelin.** For each of the 3,817 ranked places, the chance of a Bib Gourmand or a star on the next Singapore list, expected in mid-2027. The simple forecast gives 85% to the places on the 2026 list and 0.17% to every other place. The model's forecast comes from backing alone. It gives the listed places 12% on average, so it will probably lose here, as the Tampines model was expected to. Its largest chances for places not on the list are 11% each for Loo's Hainanese Curry Rice, My Cosy Corner and Song Han Carrot Cake.
- **New guides.** For each of the six outlets and each ranked place in its scope, the chance that a guide of that outlet names the place between 30 November 2026 and 29 November 2027. The simple forecast is the share of the outlet's places that its guides named in the last 12 months. There are 22,022 of these forecasts.

## What this page cannot tell you

- **Whether you will like the food.** Nobody tasted anything for this page. Backing measures what food writers choose to write about, and they share tastes and copy each other.
- **About places the writers ignore.** A place that no article gives an address for is not here at all. Chains, new openings and most coffee-shop stalls are rarely in guides, so their backing is low and unsure. A place that opened in 2026 has had less time to be named than a place from 2023.
- **About one outlet of a chain.** A place is one name at one address. A guide that names a brand and prints one address backs only that outlet.
- **What you will pay today.** A price is what an article printed on its date, brought to October 2026 dollars with the price index. The portions were never weighed, and a per-piece price counts as a dish.
- **The cuisine and the kind, reliably.** Keyword rules give them. In the sample I read, a Foochow restaurant was "Japanese" and an Indian restaurant was "Italian". A bar or a dessert shop can be ranked as a place for meals.
- **About sources I did not read.** The Straits Times, CNA, 8days, Time Out, Burpple and Lady Iron Chef are not in. ieatishootipost and Miss Tam Chiak are read, but each has fewer than 20 guides with addresses since 2023, so they add places and prices and no vote. HungryGoWhere writes dish names in lower case, so the script reads almost none of its prices.
- **Ratings and a map.** Google ratings are available for a subset of branches. Each rating links to its source. These snapshots can change and do not enter the backing or value model. The Tampines essay also has a street map.

## How I built this

**The articles.**
- I listed every article of eight outlets: Eatbook, Seth Lui, Daniel Food Diary, ieatishootipost, Miss Tam Chiak, HungryGoWhere, TheSmartLocal and Honeycombers. That is about 60,000 addresses.
- An article counts when it was published on or after 1 January 2023. For outlets whose "modified" dates mark real rewrites, an older article that was rewritten since also counts as a guide.
- 8,025 articles give at least one place with an address: 3,193 from Eatbook, 2,006 from Seth Lui, 1,609 from Daniel Food Diary, 440 from Honeycombers, 274 from Miss Tam Chiak, 262 from TheSmartLocal, 211 from HungryGoWhere and 30 from ieatishootipost.

**The places.**
- An address is a line with a six-digit postal code. The name is the heading above it or the first line of the address block.
- Hawker centre guides print a unit number and no postal code. Such an address takes the postal code that other articles print for the same building or street address.
- Two names are one place when they agree after generic words such as "restaurant" are dropped, and the addresses are the same or within 300 metres. Articles misprint postal codes, so the same postal code alone is too strict.
- The postal code gives the map position, from OpenStreetMap and NEA's hawker centre list. For 2,338 of the 12,353 places, neither holds the postal code, and the place takes the position of the nearest known code. The position gives the town.
- Fixed rules give each place a kind (hawker or coffee shop, restaurant, cafe, fast food) and a cuisine.
- That gives 12,353 places. 237 are marked closed by an article and are left out, which leaves 12,116.

**Backing.**
- 1,752 articles name at least three places. I dropped 310 that are sponsored, which means they disclose payment, a partnership or a hosted tasting. I dropped 302 more that are news of openings, promotions, festive menus or recipes. That left 1,140 guides, and 1,122 of them are from the six outlets with at least 20 guides.
- The model gives each outlet a choosiness and a weight, and each place a backing score. A place in an outlet's scope that the outlet never names enters as a zero. A place outside the scope carries no weight for that outlet.
- Michelin is one more source: 1 for a Bib Gourmand or a star on the 2026 list. The script matched 135 of the 142 list entries to 132 places.
- The fitted weights are 1.82 for Michelin, 1.05 for Daniel Food Diary, 0.79 for HungryGoWhere, 0.53 for Eatbook, 0.24 for Honeycombers, 0.22 for Seth Lui and 0.10 for TheSmartLocal. A low weight means that the outlet's choices say little about what the other sources choose.

**Prices.**
- A price row is a dish name followed by a price in brackets, such as "Bak Chor Mee ($6)". The row takes the published date of its article.
- A price marked `++` is multiplied by 1.199, for 10% service charge and 9% GST, and a price marked `+` by 1.09. For 2023, when GST was 8%, the factors are 1.188 and 1.08.
- The script read 53,102 price rows for the open places. I left out 6,849 repeats of a dish at the same place, 4,501 drinks, 2,707 rows from articles published before 2023, 1,056 sides and add-ons, 506 rows outside S$1 to S$150, and 274 buffets, set menus and sharing platters. Prices from festive and promotion articles are not read at all. That left 37,209 rows.
- Each price is brought to October 2026 dollars with SingStat's price index for hawker food, restaurants or fast food.
- A model then separates what a dish type normally costs from how dear a place is.

**The ranking.** A place is ranked when it sells meals and has at least three price rows for different dishes. Dessert shops, bakeries and drinks places stay in the list and are not ranked. That gives 3,817 ranked places: 1,746 restaurants, 1,376 hawker and coffee-shop places, 687 cafes and 8 fast food places.

**The plan.** I wrote down the method, the checks and the forecasts before the script extracted any place or price. Every change since is listed with its reason in the [pre-registration](https://github.com/yujieteo/site/blob/main/research/singapore-food/prereg.md). The [README](https://github.com/yujieteo/site/tree/main/research/singapore-food) gives the commands to run it again.

## Sources

- Articles: [Eatbook](https://eatbook.sg/), [Seth Lui](https://sethlui.com/), [Daniel Food Diary](https://danielfooddiary.com/), [ieatishootipost](https://ieatishootipost.sg/), [Miss Tam Chiak](https://www.misstamchiak.com/), [HungryGoWhere](https://hungrygowhere.com/), [TheSmartLocal](https://thesmartlocal.com/) and [Honeycombers](https://thehoneycombers.com/singapore/), read on 29 November 2026. Each dish price in the list links to its article.
- Michelin 2026: the Bib Gourmand and star lists as printed by [The Ranting Panda](https://therantingpanda.com/2026/08/04/food-scoops-the-complete-list-to-michelin-guide-singapore-2026/). Michelin's own site refuses scripts.
- Map positions of postal codes: [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL, extracted 29 November 2026.
- Town boundaries and hawker centres: [URA Master Plan 2025 planning areas](https://data.gov.sg/datasets/d_2cc750190544007400b2cfd5d7f53209/view) and [NEA hawker centres](https://data.gov.sg/datasets/d_4a086da0a5553be1d89383cd90d07ecd/view), Singapore Open Data Licence.
- Prices: SingStat [Consumer Price Index](https://tablebuilder.singstat.gov.sg/table/TS/M213751) and [average retail prices of selected items](https://tablebuilder.singstat.gov.sg/table/TS/M213761), to October 2026.
