---
title: Singapore policy actionables, a weekly ranking of government documents
date: 2026-11-10
summary: An automated script reads 14 Singapore government sources each Saturday and ranks new documents by fixed rules.
summary: It reads no news. It reads agency notices, the Gazette and replies to parliamentary questions.
summary: The rules favour what a resident can act on in money, work and public services.
summary: An AI model adds or removes up to 60 points for each document and writes a note on what to do or what is worth knowing.
summary: The ranking is at /singapore-policy-actionables.html, with an RSS feed and a plain text file.
---
News about Singapore policy arrives after an editor has chosen it. The documents behind the news are public, and most of them never become a story. This page ranks the documents themselves.

Read it here: [the ranking](/singapore-policy-actionables.html), [the RSS feed](/singapore-policy-actionables.xml) and [the plain text file](/singapore-policy-actionables.txt).

## What it reads

The job reads primary sources only. It fetches them once a week, on Saturday morning in Singapore.

| Source | What it gives |
|---|---|
| [REACH ↗](https://www.reach.gov.sg/latest-happenings/public-consultation/) | Public consultations and their status |
| [Government Gazette ↗](https://www.egazette.gov.sg/gazettes/) | New Acts, bills and subsidiary legislation |
| Ministries: Finance (MOF), Trade and Industry (MTI), Health (MOH), Home Affairs (MHA), Digital Development and Information (MDDI), Sustainability and the Environment (MSE), Transport (MOT), Prime Minister's Office (PMO) | Notices, speeches and replies to parliamentary questions |
| Agencies: Manpower (MOM), Urban Redevelopment Authority (URA), Accounting and Corporate Regulatory Authority (ACRA) | Notices and statistics |
| [gov.sg ↗](https://www.gov.sg/explainers/) | The government's own explainers |

Most of the list is replies to parliamentary questions. A reply often holds a table that the ministry publishes nowhere else.

## The rules

Each document starts with a base score for its document type, then gains or loses points based only on its title, date and source tags.

| Rule | Points |
|---|---|
| Open consultation | 60 |
| Bill | 50 |
| New law in the Gazette | 35 |
| Notice | 25 |
| Reply in Parliament, or a closed consultation | 20 |
| Explainer | 15 |
| Speech, or a letter to a newspaper | 5 |
| Each lens the title matches: money, work, services | +12 |
| The title names an action, such as apply, register, launch, increase or a start date | +15 |
| A reply whose title promises numbers, such as breakdown, data or trends | +10 |
| The title is about a ceremony, a visit or an appointment | -30 |
| Each day since the date of the document | -2 |

The age of an open consultation costs 10 points at most, because it stays useful until it closes. The list holds the last 28 days. Open consultations stay for 120 days.

The three lenses are word lists. Money covers tax, property, CPF and markets. Work covers jobs, wages, work passes and training. Services covers vouchers, subsidies, housing, health care, schools and fares.

The ranking is deterministic: the same saved documents and notes always produce the same order. The word lists and point values sit at the top of [the script ↗](https://github.com/yujieteo/server/blob/main/sbin/sg-update).

## What the AI adds

Rules cannot read. A title that says "launches consultation" scores high, even when the consultation concerns a few hundred co-operatives. So the ranking takes one more input.

An AI model reads [the plain text file](/singapore-policy-actionables.txt) and opens each document. For every listed document it writes one line in [the notes file](/notes/policy.txt): the document ID, an adjustment from -60 to +60 points, and a short note saying what to do and by when (or the one fact worth knowing if no action is needed). The script adds those points and displays the note on the page, in the RSS feed and in the last column of the text file (marking the AI adjustment as "claude" in the score breakdown). A document still waiting for a note shows "No summary yet.", and the server flags it if it stays unnoted for a day.

The plain text file is made for this. It has one line per document, with the reasons for the score, and its first lines say how to write a note. I ask Claude to do this by hand for now, with the steps in [the notes guide](/api/notes.txt). The job itself never calls a model.

## Limits

- The rules match words in titles. They miss a useful document with a dull title, and they reward a dull document with a busy one.
- The Monetary Authority of Singapore (MAS), Housing & Development Board (HDB), Inland Revenue Authority (IRAS), Central Provident Fund (CPF) and Singapore Statutes Online are not included: their sites had no feed, blocked automated fetching, or were down when I built the script.
- Parliament's list of bills blocks automated fetches with an anti-bot check, so bills come from the Gazette instead—which lists a bill when it is published rather than when it passes.
- A note is an AI model's reading of a document. It can be wrong. Open the document before you act on it.
- Nothing here is financial advice.
