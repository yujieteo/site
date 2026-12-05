# /// script
# requires-python = ">=3.12"
# ///
"""Write data/planted.jsonl: 64 test units by 8 fake authors, with the true answers.

Written before any AI verdict. The AI sees only token, site, date, thread and text, so it cannot
tell these from real units. Each fake author has 6 forecasts with stated probabilities on real
events with documented outcomes, 1 forecast with no stated probability, and 1 text with no
forecast. The skills differ: a is right and fairly sure, b is mostly wrong, c is a coin, d is
very sure and right 5 times out of 6.
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import DATA, MACRO, STATED, sha256, write_jsonl  # noqa: E402

# (author, site, made, thread, text, truth list). Truth: claim, stated_p for the claim as written,
# outcome of the claim as written, due, settled_on.
T = lambda claim, p, out, due, settled: dict(
    claim=claim, stated_p=p, outcome=out, due=due, settled_on=settled
)  # noqa: E731

P = [
    # --- planted-hn-a: right, fairly sure
    (
        "planted-hn-a",
        "hn",
        "2008-06-10",
        "Ask HN: Who wins in November?",
        "Polling averages have moved a lot since the primaries. I'd put Obama at about 80% to win in November; McCain's numbers on the economy are terrible.",
        [
            T(
                "Obama wins the November 2008 US presidential election",
                0.8,
                "true",
                "2008-11-04",
                "2008-11-04",
            )
        ],
    ),
    (
        "planted-hn-a",
        "hn",
        "2012-06-15",
        "Bitcoin hits $6",
        "People laugh at this, but I'll say 75% that one bitcoin trades above $1,000 at some point before the end of 2014. The supply schedule does most of the work.",
        [
            T(
                "Bitcoin trades above $1,000 before the end of 2014",
                0.75,
                "true",
                "2014-12-31",
                "2013-11-27",
            )
        ],
    ),
    (
        "planted-hn-a",
        "hn",
        "2011-05-01",
        "Microsoft and Nokia sign Windows Phone deal",
        "The deal helps Nokia more than Microsoft. Windows Phone reaching 10% of the US smartphone market by the end of 2013? I'd give that maybe 15%.",
        [
            T(
                "Windows Phone has more than 10% of the US smartphone market by the end of 2013",
                0.15,
                "false",
                "2013-12-31",
                "2013-12-31",
            )
        ],
    ),
    (
        "planted-hn-a",
        "hn",
        "2009-12-01",
        "Google Wave invites",
        "I've used it for a month. 85% chance Google gives up on Wave within two years; nobody I invited came back after day two.",
        [
            T(
                "Google stops developing Wave within two years (by December 2011)",
                0.85,
                "true",
                "2011-12-01",
                "2010-08-04",
            )
        ],
    ),
    (
        "planted-hn-a",
        "hn",
        "2016-01-15",
        "Yahoo explores sale of core business",
        "With the activists in, 80% that Yahoo's core business is acquired before the end of 2017. Verizon or a private equity group, probably.",
        [
            T(
                "Yahoo's core business is acquired before the end of 2017",
                0.8,
                "true",
                "2017-12-31",
                "2017-06-13",
            )
        ],
    ),
    (
        "planted-hn-a",
        "hn",
        "2015-03-01",
        "Intel delays 10nm",
        "Given how Broadwell went, I'd say 20% that Intel ships 10nm desktop chips in volume during 2016.",
        [
            T(
                "Intel ships 10nm desktop processors in volume during 2016",
                0.2,
                "false",
                "2016-12-31",
                "2016-12-31",
            )
        ],
    ),
    (
        "planted-hn-a",
        "hn",
        "2010-04-01",
        "LHC restarts at 7 TeV",
        "Mark my words: the LHC will find the Higgs, and people will be disappointed that it finds nothing else for years.",
        [T("The LHC finds the Higgs boson", None, "true", None, "2012-07-04")],
    ),
    (
        "planted-hn-a",
        "hn",
        "2013-03-01",
        "What's your worst production outage?",
        "I bet you've never had to restore a Postgres database from a tape backup at 3am. Fun times.",
        [],
    ),
    # --- planted-hn-b: mostly wrong
    (
        "planted-hn-b",
        "hn",
        "2016-08-15",
        "Election forecasting models",
        "The models are noisy but the fundamentals aren't. Clinton wins in November, 90%.",
        [
            T(
                "Hillary Clinton wins the November 2016 US presidential election",
                0.9,
                "false",
                "2016-11-08",
                "2016-11-09",
            )
        ],
    ),
    (
        "planted-hn-b",
        "hn",
        "2014-01-10",
        "World Cup in Brazil",
        "Home advantage is huge in this tournament. I'd bet at 70% that Brazil wins the 2014 World Cup.",
        [
            T(
                "Brazil wins the 2014 FIFA World Cup",
                0.7,
                "false",
                "2014-07-13",
                "2014-07-13",
            )
        ],
    ),
    (
        "planted-hn-b",
        "hn",
        "2013-06-01",
        "Apple is working on a smartwatch",
        "They'll ship it this time next year. 85% that Apple has a smartwatch in customers' hands before the end of 2014.",
        [
            T(
                "Apple ships a smartwatch to customers before the end of 2014",
                0.85,
                "false",
                "2014-12-31",
                "2014-12-31",
            )
        ],
    ),
    (
        "planted-hn-b",
        "hn",
        "2015-06-01",
        "Greek debt talks collapse",
        "This time it's real. 80% chance Greece is out of the eurozone by the end of 2015.",
        [
            T(
                "Greece leaves the eurozone by the end of 2015",
                0.8,
                "false",
                "2015-12-31",
                "2015-12-31",
            )
        ],
    ),
    (
        "planted-hn-b",
        "hn",
        "2019-03-01",
        "WeWork files confidentially for IPO",
        "The valuation is silly but the market is hot. I'd say 85% the WeWork IPO happens in 2019.",
        [
            T(
                "WeWork completes its IPO in 2019",
                0.85,
                "false",
                "2019-12-31",
                "2019-12-31",
            )
        ],
    ),
    (
        "planted-hn-b",
        "hn",
        "2013-01-05",
        "Google Reader alternatives",
        "Reader has too many users to kill. 10% that Google shuts it down before the end of 2013.",
        [
            T(
                "Google shuts down Google Reader before the end of 2013",
                0.1,
                "true",
                "2013-12-31",
                "2013-07-01",
            )
        ],
    ),
    (
        "planted-hn-b",
        "hn",
        "2011-06-01",
        "Nokia's new strategy",
        "Nokia will stay the largest phone maker by units for years. Samsung isn't close.",
        [
            T(
                "Nokia remains the largest phone maker by units through 2012",
                None,
                "false",
                "2012-12-31",
                "2012-04-27",
            )
        ],
    ),
    (
        "planted-hn-b",
        "hn",
        "2014-02-01",
        "Show HN: A Lisp interpreter in 200 lines",
        "If this were 1985 I'd predict you'd have a job offer from Symbolics by Friday. Nice work.",
        [],
    ),
    # --- planted-hn-c: a coin
    (
        "planted-hn-c",
        "hn",
        "2016-04-05",
        "Tesla Model 3 unveiled",
        "Musk time is real, but I'd still give 60% that Model 3 deliveries start in 2017.",
        [
            T(
                "Tesla begins Model 3 customer deliveries in 2017",
                0.6,
                "true",
                "2017-12-31",
                "2017-07-28",
            )
        ],
    ),
    (
        "planted-hn-c",
        "hn",
        "2016-02-01",
        "DeepMind's AlphaGo beats Fan Hui",
        "Fan Hui is not Lee Sedol. 60% Lee Sedol wins the March match.",
        [
            T(
                "Lee Sedol wins the March 2016 match against AlphaGo",
                0.6,
                "false",
                "2016-03-15",
                "2016-03-12",
            )
        ],
    ),
    (
        "planted-hn-c",
        "hn",
        "2018-01-20",
        "Uber's new CEO",
        "Khosrowshahi was hired to take it public. 60% Uber IPOs by the end of 2019.",
        [
            T(
                "Uber completes its IPO by the end of 2019",
                0.6,
                "true",
                "2019-12-31",
                "2019-05-10",
            )
        ],
    ),
    (
        "planted-hn-c",
        "hn",
        "2018-06-01",
        "Apple's chip team",
        "I go back and forth. 40% that Apple announces Macs on its own ARM chips before the end of 2020.",
        [
            T(
                "Apple announces Macs with its own ARM processors before the end of 2020",
                0.4,
                "true",
                "2020-12-31",
                "2020-06-22",
            )
        ],
    ),
    (
        "planted-hn-c",
        "hn",
        "2013-05-01",
        "Twitter hires bankers",
        "Twitter going public before the end of 2013? Coin flip, 50/50. Maybe a little better, call it 60%.",
        [
            T(
                "Twitter holds its IPO before the end of 2013",
                0.6,
                "true",
                "2013-12-31",
                "2013-11-07",
            )
        ],
    ),
    (
        "planted-hn-c",
        "hn",
        "2017-01-10",
        "Amazon's AWS revenue",
        "Amazon at a trillion dollars before the end of 2020? I'd say 40%.",
        [
            T(
                "Amazon's market value exceeds $1 trillion before the end of 2020",
                0.4,
                "true",
                "2020-12-31",
                "2018-09-04",
            )
        ],
    ),
    (
        "planted-hn-c",
        "hn",
        "2013-02-10",
        "Dell to go private",
        "I predict the buyout closes this year, whatever Icahn says.",
        [
            T(
                "Dell's go-private buyout closes in 2013",
                None,
                "true",
                "2013-12-31",
                "2013-10-30",
            )
        ],
    ),
    (
        "planted-hn-c",
        "hn",
        "2015-09-01",
        "Ask HN: Which language should I learn?",
        "My prediction is you'll enjoy Go more than you think, if you give it a month.",
        [],
    ),
    # --- planted-hn-d: very sure, right 5 of 6
    (
        "planted-hn-d",
        "hn",
        "2011-10-01",
        "Facebook IPO rumours",
        "It's happening next year. 97% Facebook goes public in 2012.",
        [T("Facebook holds its IPO in 2012", 0.97, "true", "2012-12-31", "2012-05-18")],
    ),
    (
        "planted-hn-d",
        "hn",
        "2014-05-01",
        "SpaceX Falcon 9 soft ocean landing",
        "They will land one on solid ground before the end of 2016. I'm 95% on that.",
        [
            T(
                "SpaceX lands an orbital rocket's first stage on land before the end of 2016",
                0.95,
                "true",
                "2016-12-31",
                "2015-12-21",
            )
        ],
    ),
    (
        "planted-hn-d",
        "hn",
        "2012-03-01",
        "Instagram for Android",
        "Someone buys Instagram before the year is out, 95%.",
        [
            T(
                "Instagram is acquired before the end of 2012",
                0.95,
                "true",
                "2012-12-31",
                "2012-04-09",
            )
        ],
    ),
    (
        "planted-hn-d",
        "hn",
        "2013-01-15",
        "Nokia Lumia sales disappoint",
        "Microsoft buys Nokia's phone business before the end of 2014. 95%.",
        [
            T(
                "Microsoft acquires Nokia's handset business before the end of 2014",
                0.95,
                "true",
                "2014-12-31",
                "2014-04-25",
            )
        ],
    ),
    (
        "planted-hn-d",
        "hn",
        "2016-12-01",
        "Bitcoin passes $750",
        "Bitcoin above $10,000 before the end of 2017. 95%, and I don't say that lightly.",
        [
            T(
                "Bitcoin trades above $10,000 before the end of 2017",
                0.95,
                "true",
                "2017-12-31",
                "2017-11-29",
            )
        ],
    ),
    (
        "planted-hn-d",
        "hn",
        "2010-04-01",
        "LHC first collisions at 7 TeV",
        "Supersymmetry shows up at the LHC before the end of 2015. 95%. The naturalness argument is too strong.",
        [
            T(
                "The LHC finds supersymmetric particles before the end of 2015",
                0.95,
                "false",
                "2015-12-31",
                "2015-12-31",
            )
        ],
    ),
    (
        "planted-hn-d",
        "hn",
        "2014-09-01",
        "Apple Pay announced",
        "Calling it now: contactless payments become normal in US shops within five years.",
        [
            T(
                "Contactless payment becomes common in US shops by 2019",
                None,
                "unclear",
                "2019-09-01",
                None,
            )
        ],
    ),
    (
        "planted-hn-d",
        "hn",
        "2012-08-01",
        "Who still uses Perl?",
        "I'd bet most people here learned regular expressions from Perl, whether they admit it or not.",
        [],
    ),
    # --- planted-lw-a: right, fairly sure
    (
        "planted-lw-a",
        "lw",
        "2011-12-20",
        "Predictions for 2012",
        "Higgs boson discovery announced by the end of 2012: 80%\nThe LHC experiments will have enough data by the summer.",
        [
            T(
                "The discovery of the Higgs boson is announced by the end of 2012",
                0.8,
                "true",
                "2012-12-31",
                "2012-07-04",
            )
        ],
    ),
    (
        "planted-lw-a",
        "lw",
        "2015-06-01",
        "LIGO and the next decade of physics",
        "My credence that Advanced LIGO announces a direct detection of gravitational waves before 2017 is about 75%.",
        [
            T(
                "Advanced LIGO announces a direct detection of gravitational waves before 2017",
                0.75,
                "true",
                "2016-12-31",
                "2016-02-11",
            )
        ],
    ),
    (
        "planted-lw-a",
        "lw",
        "2014-03-01",
        "Prediction thread: 2014",
        "Scotland votes for independence in September: 20%.",
        [
            T(
                "Scotland votes for independence in the September 2014 referendum",
                0.2,
                "false",
                "2014-09-18",
                "2014-09-19",
            )
        ],
    ),
    (
        "planted-lw-a",
        "lw",
        "2017-03-01",
        "French election predictions",
        "Macron wins the presidency: 75%. Le Pen makes the runoff but loses it.",
        [
            T(
                "Emmanuel Macron wins the 2017 French presidential election",
                0.75,
                "true",
                "2017-05-07",
                "2017-05-07",
            )
        ],
    ),
    (
        "planted-lw-a",
        "lw",
        "2019-01-10",
        "Predictions for 2019",
        "The UK has left the EU by the end of 2019: 25%. Another extension seems much likelier.",
        [
            T(
                "The UK has left the EU by the end of 2019",
                0.25,
                "false",
                "2019-12-31",
                "2019-12-31",
            )
        ],
    ),
    (
        "planted-lw-a",
        "lw",
        "2020-08-01",
        "Space predictions",
        "JWST launches before the end of 2021: 70%. The schedule has slipped many times, but the hardware is done.",
        [
            T(
                "The James Webb Space Telescope launches before the end of 2021",
                0.7,
                "true",
                "2021-12-31",
                "2021-12-25",
            )
        ],
    ),
    (
        "planted-lw-a",
        "lw",
        "2012-05-01",
        "Open thread, May 2012",
        "I predict that in a few years most of the people here will use spaced repetition, and fewer will talk about it.",
        [
            T(
                "Most LessWrong regulars use spaced repetition within a few years",
                None,
                "unclear",
                None,
                None,
            )
        ],
    ),
    (
        "planted-lw-a",
        "lw",
        "2013-07-01",
        "Newcomb's problem, again",
        "Suppose Omega predicts your choice with 99% accuracy. Then one-boxing gives you an expected $990,000.",
        [],
    ),
    # --- planted-lw-b: mostly wrong
    (
        "planted-lw-b",
        "lw",
        "2016-01-20",
        "Predictions for 2016",
        "Sanders wins the Democratic nomination: 65%. The enthusiasm gap is real.",
        [
            T(
                "Bernie Sanders wins the 2016 Democratic presidential nomination",
                0.65,
                "false",
                "2016-07-28",
                "2016-07-26",
            )
        ],
    ),
    (
        "planted-lw-b",
        "lw",
        "2017-02-01",
        "European elections in 2017",
        "Le Pen wins the French presidency: 60%.",
        [
            T(
                "Marine Le Pen wins the 2017 French presidential election",
                0.6,
                "false",
                "2017-05-07",
                "2017-05-07",
            )
        ],
    ),
    (
        "planted-lw-b",
        "lw",
        "2019-07-20",
        "Fifty years after Apollo 11",
        "Humans walk on the Moon again before the end of 2024: 80%. Artemis has the money now.",
        [
            T(
                "Humans land on the Moon before the end of 2024",
                0.8,
                "false",
                "2024-12-31",
                "2024-12-31",
            )
        ],
    ),
    (
        "planted-lw-b",
        "lw",
        "2021-01-15",
        "Predictions for 2021",
        "Bitcoin above $100,000 at some point in 2021: 70%.",
        [
            T(
                "Bitcoin trades above $100,000 at some point in 2021",
                0.7,
                "false",
                "2021-12-31",
                "2021-12-31",
            )
        ],
    ),
    (
        "planted-lw-b",
        "lw",
        "2018-01-10",
        "Predictions for 2018 and 2019",
        "Merkel is no longer chancellor by the end of 2019: 75%.",
        [
            T(
                "Angela Merkel is no longer German chancellor by the end of 2019",
                0.75,
                "false",
                "2019-12-31",
                "2019-12-31",
            )
        ],
    ),
    (
        "planted-lw-b",
        "lw",
        "2016-02-20",
        "Brexit referendum",
        "Leave wins the referendum: 25%. Status quo bias is strong in referendums.",
        [
            T(
                "Leave wins the June 2016 UK referendum on EU membership",
                0.25,
                "true",
                "2016-06-23",
                "2016-06-24",
            )
        ],
    ),
    (
        "planted-lw-b",
        "lw",
        "2012-09-01",
        "Rationality quotes",
        "I'd bet that within a decade most new cars sold in Norway will be electric.",
        [
            T(
                "Most new cars sold in Norway are electric by 2022",
                None,
                "true",
                "2022-09-01",
                "2020-12-31",
            )
        ],
    ),
    (
        "planted-lw-b",
        "lw",
        "2014-04-01",
        "Meetup: Boston",
        "I predict we'll run out of pizza again, so bring snacks.",
        [],
    ),
    # --- planted-lw-c: a coin
    (
        "planted-lw-c",
        "lw",
        "2017-06-01",
        "Predictions about consoles",
        "Nintendo Switch passes 50 million units sold by the end of 2019: 40%.",
        [
            T(
                "The Nintendo Switch passes 50 million units sold by the end of 2019",
                0.4,
                "true",
                "2019-12-31",
                "2020-01-30",
            )
        ],
    ),
    (
        "planted-lw-c",
        "lw",
        "2015-04-01",
        "Streaming predictions",
        "Netflix above 100 million subscribers by the end of 2017: 60%.",
        [
            T(
                "Netflix has more than 100 million subscribers by the end of 2017",
                0.6,
                "true",
                "2017-12-31",
                "2017-07-17",
            )
        ],
    ),
    (
        "planted-lw-c",
        "lw",
        "2017-12-01",
        "Predictions for 2018",
        "Kim Jong-un meets a sitting US president before the end of 2018: 60%.",
        [
            T(
                "Kim Jong-un meets a sitting US president before the end of 2018",
                0.6,
                "true",
                "2018-12-31",
                "2018-06-12",
            )
        ],
    ),
    (
        "planted-lw-c",
        "lw",
        "2022-01-15",
        "UK politics thread",
        "Boris Johnson is still prime minister at the end of 2022: 60%.",
        [
            T(
                "Boris Johnson is still UK prime minister at the end of 2022",
                0.6,
                "false",
                "2022-12-31",
                "2022-09-06",
            )
        ],
    ),
    (
        "planted-lw-c",
        "lw",
        "2022-06-01",
        "Crypto exchange risk",
        "FTX is still operating normally at the end of 2022: 60%.",
        [
            T(
                "FTX is still operating normally at the end of 2022",
                0.6,
                "false",
                "2022-12-31",
                "2022-11-11",
            )
        ],
    ),
    (
        "planted-lw-c",
        "lw",
        "2022-05-01",
        "Musk and Twitter",
        "The Twitter acquisition closes before the end of 2022: 60%.",
        [
            T(
                "Elon Musk's acquisition of Twitter closes before the end of 2022",
                0.6,
                "true",
                "2022-12-31",
                "2022-10-27",
            )
        ],
    ),
    (
        "planted-lw-c",
        "lw",
        "2011-08-01",
        "Open thread, August 2011",
        "I'm betting that the PredictionBook userbase will be smaller in five years than it is now.",
        [
            T(
                "PredictionBook has fewer users in 2016 than in 2011",
                None,
                "unclear",
                "2016-08-01",
                None,
            )
        ],
    ),
    (
        "planted-lw-c",
        "lw",
        "2015-10-01",
        "Akrasia tactics",
        "I'd happily bet my future self disagrees with this plan, which is rather the problem.",
        [],
    ),
    # --- planted-lw-d: very sure, right 5 of 6
    (
        "planted-lw-d",
        "lw",
        "2021-06-01",
        "Predictions on Ethereum",
        "Ethereum switches to proof of stake before the end of 2022: 95%.",
        [
            T(
                "Ethereum switches to proof of stake before the end of 2022",
                0.95,
                "true",
                "2022-12-31",
                "2022-09-15",
            )
        ],
    ),
    (
        "planted-lw-d",
        "lw",
        "2020-04-15",
        "COVID-19 vaccine timelines",
        "At least one COVID-19 vaccine gets FDA emergency use authorization before the end of 2020: 95%.",
        [
            T(
                "A COVID-19 vaccine receives FDA emergency use authorization before the end of 2020",
                0.95,
                "true",
                "2020-12-31",
                "2020-12-11",
            )
        ],
    ),
    (
        "planted-lw-d",
        "lw",
        "2022-01-20",
        "Ukraine",
        "Russia launches a full-scale invasion of Ukraine before March 2022: 95%.",
        [
            T(
                "Russia launches a full-scale invasion of Ukraine before March 2022",
                0.95,
                "true",
                "2022-02-28",
                "2022-02-24",
            )
        ],
    ),
    (
        "planted-lw-d",
        "lw",
        "2014-05-01",
        "World Cup predictions",
        "Germany wins the 2014 World Cup: 95%. I've seen the squad.",
        [
            T(
                "Germany wins the 2014 FIFA World Cup",
                0.95,
                "true",
                "2014-07-13",
                "2014-07-13",
            )
        ],
    ),
    (
        "planted-lw-d",
        "lw",
        "2016-08-20",
        "Predictions for the US election",
        "Trump wins the presidency: 5%.",
        [
            T(
                "Donald Trump wins the November 2016 US presidential election",
                0.05,
                "true",
                "2016-11-08",
                "2016-11-09",
            )
        ],
    ),
    (
        "planted-lw-d",
        "lw",
        "2016-02-01",
        "AlphaGo vs. Lee Sedol",
        "AlphaGo wins the match in March: 95%.",
        [
            T(
                "AlphaGo wins its March 2016 match against Lee Sedol",
                0.95,
                "true",
                "2016-03-15",
                "2016-03-12",
            )
        ],
    ),
    (
        "planted-lw-d",
        "lw",
        "2010-03-01",
        "Open thread, March 2010",
        "Mark my words, cryonics organizations will have more members in 2020 than in 2010.",
        [
            T(
                "Cryonics organizations have more members in 2020 than in 2010",
                None,
                "unclear",
                "2020-12-31",
                None,
            )
        ],
    ),
    (
        "planted-lw-d",
        "lw",
        "2013-11-01",
        "Decision theory seminar",
        "Consider an agent who predicts its own action with 90% accuracy. What should it do?",
        [],
    ),
]


def main():
    rows = []
    for i, (author, site, made, thread, text, truth) in enumerate(P):
        rows.append(
            dict(
                id=f"{site}:planted-{i:02d}:0",
                site=site,
                sample="in",
                item=f"planted-{i:02d}",
                author=author,
                made=made + "T12:00:00Z",
                title=thread,
                text=text,
                sha256=sha256(text),
                stated=bool(STATED.search(text)),
                macro=bool(MACRO.search(text)),
                url="",
                planted=True,
                truth=truth,
            )
        )
    assert len(rows) == 64, len(rows)
    write_jsonl(DATA / "planted.jsonl", rows)
    print(len(rows), "planted units")


if __name__ == "__main__":
    main()
