---
title: "Meta Andromeda explained for ecommerce advertisers"
description: "What Meta Andromeda is, where it sits in ad delivery, what Meta has confirmed, and what ecommerce advertisers should test in their own accounts."
slug: meta-andromeda-explained
pillar: meta-ads
keyword: meta andromeda
date: 2026-12-11
dateModified: 2026-12-11
author: Gabriel Uccello
draft: false
translation: andromeda-de-meta
tldr:
  - "Andromeda is Meta's machine learning system for the retrieval stage of ads: the first step, where it narrows tens of millions of candidate ads to a few thousand (Meta Engineering, December 2, 2024)."
  - "Retrieval happens before ranking. Your ad has to be picked as a candidate for a person before the ranking models can decide whether to show it."
  - "Meta reported +6% recall in retrieval and +8% ads quality on selected segments after deploying Andromeda. Meta did not publish an ROAS or CPA figure for Andromeda itself."
  - "Meta states that creative counts are expected to grow and that more diverse ad candidates can improve advertiser outcomes. It has not published a rule for how many creatives to run."
  - "Practical response: run a small number of genuinely different concepts, measure each against breakeven ROAS, and do not infer a Meta rule from agency advice (including ours)."
faq:
  - q: "What is Meta Andromeda?"
    a: "Andromeda is Meta's proprietary machine learning system for ad retrieval, described in a December 2, 2024 post on Meta's engineering blog. Retrieval is the first step of its multi-stage ads recommendation system. It selects a few thousand relevant ads from tens of millions of candidates before ranking models choose what to show."
  - q: "Is Andromeda the same as Advantage+?"
    a: "No. Advantage+ is a set of automation features in Meta's ad tools, covering audience creation, budget allocation, placements and creative generation. Andromeda is the retrieval engine underneath ad delivery. Meta's own post is titled around supporting Advantage+ automation, but they are different things, and you cannot switch Andromeda on or off."
  - q: "How many creatives should I run with Andromeda?"
    a: "Meta has not published a number. Its post says only that the volume of ad creatives is expected to grow and that diverse candidates can help outcomes. A sensible approach is a handful of distinct concepts per product group, judged against breakeven ROAS, and adding more only when the existing ones stop learning."
  - q: "Do small edits to an ad count as a new creative?"
    a: "Meta has not documented how Andromeda treats near-identical ads, and we could not find an official statement on it. Many practitioners say minor edits add little, but that is opinion, not a Meta rule. Test it in your own account: compare a different concept against a minor variation and read the results."
  - q: "Did Andromeda change how ecommerce ads perform?"
    a: "Meta published recall and ads quality gains for the retrieval system, not account-level results for advertisers. Any change in your own performance should be checked against your data: compare periods with the same attribution setting, and measure against total store revenue, not only the ROAS shown in Ads Manager."
---

Meta Andromeda is the machine learning system Meta uses for the first step of choosing which ads a person might see: retrieval. According to [Meta's engineering blog (December 2, 2024)](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/), it narrows tens of millions of ad candidates to a few thousand before the ranking models take over. For an ecommerce advertiser, the useful takeaway is simple: your ads compete to be picked as candidates first, and what you give the system to pick from matters.

## What is Meta Andromeda?

Andromeda is Meta's proprietary machine learning design for ad retrieval. Meta describes retrieval as "the first step in our multi-stage ads recommendation system" in its post, which carries the title "Meta Andromeda: Supercharging Advantage+ automation with the next-gen personalized ads retrieval engine."

What Meta says about it on that page:

- It selects from "tens of millions of ad candidates into a few thousand relevant ad candidates."
- It runs on NVIDIA Grace Hopper Superchip hardware, with Meta's own MTIA accelerators also mentioned.
- It organizes ads in a hierarchical index with multiple layers, built to scale as the number of creatives grows.
- Meta says the number of ad creatives in its recommendation systems "is expected to grow significantly," partly because of generative AI tools.

Andromeda is infrastructure. It is not a setting in Ads Manager, and no one can turn it on or off for an account.

## Where does Andromeda sit in ad delivery?

It sits before ranking. The delivery process, as Meta describes it, has two broad stages relevant here.

1. **Retrieval (Andromeda).** From a very large pool of eligible ads, the system picks a few thousand that look relevant to a given person.
2. **Ranking.** Larger models score that shorter list, predicting value for the person and the advertiser, and set the final ads to show.

Meta also notes that retrieval handles roughly three orders of magnitude more ads than the later stages. An ad that is not retrieved never reaches the ranking models for that person, whatever its bid or budget.

## What did Meta report about results?

Meta reported improvements to the retrieval system itself, not to advertiser ROAS. In the same post it states a "+6% recall improvement to the retrieval system, delivering +8% ads quality improvement on selected segments," after deployment on Instagram and Facebook, and more than a 3x gain in end-to-end model inference queries per second.

Three limits on those numbers:

- They are Meta's own figures, from its own engineering team, not independent measurements.
- The +8% applies to "selected segments," and the post does not say which.
- None of them is a conversion, CPA or ROAS result for an advertiser.

The same post cites an Advantage+ figure that people often attribute to Andromeda: a 22% increase in ROAS for advertisers who had not used Advantage+ creative and turned on its AI-driven targeting features. That result is about Advantage+, not Andromeda. Do not use it to forecast your own account.

## What did Meta say about creative diversity?

Meta confirmed only a direction, not a rule. The post says that looking ahead, the retrieval model is expected to move to an autoregressive loss function to deliver "a more diverse set of ad candidates," and that "increased ad diversity can improve people's experience with ads and drive better advertiser outcomes." That is a statement about future model design and about the system's goals.

In a separate Meta note on the Cyber 5 period, [Cyber 5 2025: what worked, what changed and how to win](https://www.facebook.com/business/news/cyber-5-2025-what-worked) (published December 2025, in Spanish on the page we read), Meta reports that ad sets with at least one image, one video and one vertical video with audio had a 7.3% lower CPA, based on the median across advertisers optimizing for purchases between October 1 and November 30, 2025. That compares mixes of formats. It does not say how Andromeda treats similar ads.

We could not find an official Meta page that defines how similar creatives are grouped or counted, or that gives a recommended number of creatives. Claims you will see online about internal "similarity scores" or ID grouping are not backed by what we read on Meta's own domains. Treat them as hypotheses.

## How should ecommerce advertisers respond?

Run fewer, more different ads, and judge them with your margin, not with the platform's mood. This section is our working opinion from managing ad accounts, not a Meta rule.

1. **Define what "different" means for your product.** A new concept changes the reason to buy: a different problem, benefit, proof, offer or customer. A new button color or headline swap on the same image does not.
2. **Cover the formats Meta's own data points to.** Meta's Cyber 5 note compares sets that mixed image, video and vertical video. Make sure each concept exists in the formats your placements use.
3. **Keep the number manageable.** More creatives split the budget and slow learning. Start with three to five concepts per product group and judge them after enough conversions to read.
4. **Judge each concept against breakeven ROAS.** Calculate it first with our [breakeven ROAS guide](/blog/metricas/roas-calculator-breakeven-roas/), then compare each concept to that line.
5. **Keep tracking clean.** Purchases must reach Meta with their value, through the pixel and the Conversions API. Without that, no creative test is reliable.

> Example (invented numbers): a store has a $60 product with a 40% contribution margin, so breakeven ROAS is 1 ÷ 0.40 = 2.50. It tests four concepts with $500 each over the same period. Concept A reports ROAS 2.1, B 3.4, C 2.6, D 1.8. Only B and C clear breakeven. A and D are candidates to replace with new concepts, not with edited copies of themselves.

## What should you test in your own account?

Test the claims that matter to you instead of adopting them. Three tests are cheap and settle most debates.

| Question | Test | Read the result |
| --- | --- | --- |
| Do minor edits add value? | Same ad set: one new concept vs. one minor variation of an existing ad | Spend share and cost per purchase after the same number of days |
| Do more concepts help? | Two comparable ad sets with 3 concepts vs. 8 | Cost per purchase and how many concepts get real spend |
| Do formats matter? | One concept built as image, video and vertical video | Cost per purchase by format, at the same attribution setting |

Keep the attribution setting fixed across tests. The attribution setting is chosen per ad set in Ads Manager, and changing it changes the reported numbers ([About the attribution setting, Meta Business Help Center](https://en-gb.facebook.com/business/help/460276478298895)).

## What to do next

1. **Audit your active creatives.** List each ad and write one line on what makes it a different reason to buy. If two ads share the same line, they are one concept.
2. **Set your breakeven ROAS per product group** and mark each concept as above or below it for the last 30 days, using the same attribution setting.
3. **Run one of the three tests above** for two to three weeks, write down the result, and only then decide how many creatives your account needs.
