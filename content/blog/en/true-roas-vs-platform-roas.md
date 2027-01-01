---
title: "True ROAS vs platform ROAS: why Meta's number is not your profit"
seoTitle: "True ROAS vs platform ROAS: what is real profit"
description: "Meta reports attributed sales, not profit. How to work out true ROAS from your store revenue, costs and margin, with a worked example."
slug: true-roas-vs-platform-roas
pillar: metricas
keyword: true roas
date: 2027-01-01
dateModified: 2027-01-01
author: Gabriel Uccello
draft: false
tldr:
  - "Platform ROAS is the sales value a platform attributes to its own ads divided by the media spend. It knows nothing about your product costs, and some conversions may be modeled."
  - "True ROAS, as we use the term, is net revenue your store can trace to those ads (no sales tax, cancellations or refunds) divided by the full cost of running them."
  - "Profit after ads = true ROAS × contribution margin × ad cost, minus ad cost. Below 1 ÷ contribution margin, you are losing money."
  - "In our invented example, a 4.2 ROAS in Meta becomes a true ROAS of 2.25, which is a loss at a 35% margin."
  - "Check the whole business with MER (total revenue ÷ total marketing spend), and test causality with incrementality, because no attribution report proves it."
leadMagnet:
  titulo: "Profitability calculator with breakeven ROAS (in Spanish)"
  texto: "Enter price, costs and margin to see the ROAS your ads have to beat. The tool is currently in Spanish; the arithmetic works in any currency."
  url: "https://brain.worker.ar/herramientas/calculadora-rentabilidad"
  boton: "Open the calculator"
faq:
  - q: "What is true ROAS?"
    a: "True ROAS is a working measure, not an official platform metric. Take the net revenue your own store can trace to the ads, without sales tax, cancellations or refunds, and divide it by the full cost of running them, including media and fees. Then compare it with your breakeven ROAS to see whether you made money."
  - q: "Why is Meta's ROAS higher than my store's numbers?"
    a: "Meta can credit purchases after a view or a non-link click, and may use statistical modeling when data is missing. Your product costs are not part of ROAS, and your refunds may not be reflected. Other platforms can also claim the same order, so platform totals can exceed what you sold."
  - q: "What is the difference between ROAS and MER?"
    a: "ROAS divides the revenue attributed to one platform or campaign by its ad spend. MER, or marketing efficiency ratio, divides all your revenue by all your marketing spend. MER does not depend on attribution, but it includes organic and repeat sales, so it cannot tell you which channel or campaign produced the result."
  - q: "Should I stop using platform ROAS?"
    a: "No. Use it to compare ads and campaigns inside the same platform, with the same attribution model and settings. Do not use it to decide how much profit you made or to add up results across platforms. For budget decisions, check it against store revenue, MER and your contribution margin for the same period."
  - q: "Does incremental attribution show my true ROAS?"
    a: "Not by itself. Meta describes incremental attribution as a model that uses machine learning to predict whether an ad caused a conversion. That is closer to the causal question than a standard window, but it is still Meta's estimate, and it does not subtract your product costs, refunds or fees."
---

Platform ROAS is the sales value an ad platform credits to its ads divided by what you paid it for media, so it is a claim about attribution, not about profit. True ROAS starts from what your store actually kept, divides it by everything the ads cost, and only makes money when it beats 1 divided by your contribution margin (2.86 at a 35% margin).

## What is the difference between true ROAS and platform ROAS?

Platform ROAS is calculated by the platform with its own attribution rules, while true ROAS is calculated by you with your store's records and your costs. "True ROAS" has no official definition, so write yours down and keep it fixed.

| | Platform ROAS | True ROAS |
| --- | --- | --- |
| Who calculates it | Meta, Google or another platform | You |
| Revenue | Conversion value attributed to the ads | Net revenue your store can trace to the ads |
| Sales tax, cancellations, refunds | Depends on what your tracking sends | Removed |
| Cost | Media spend | Media plus the fees and production needed to run the ads |
| Good for | Comparing ads inside one platform | Deciding whether the ads pay off |

## Why is Meta's ROAS not your profit?

Meta's number answers "which sales can be credited to these ads", and profit depends on what is left after costs. Four things sit between the two.

### Attribution settings decide which sales count

With standard attribution, Meta's help center lists these settings for website and in-store conversions ([About attribution models and attribution settings](https://www.facebook.com/business/help/460276478298895)):

- **Click-through:** within 1 or 7 days after a link click.
- **View-through:** within 1 day after an impression.
- **Engage-through:** within 1 day after a click that is not a link click, and for video ads also after a 5-second play (or 97% of a shorter video).

So a purchase can be credited to an ad the buyer saw and never clicked. Meta also notes that some accounts may still use earlier versions of click-through and engage-through while the change rolls out, so check what your ad sets show.

### Some conversions can be modeled

Meta says that when it cannot measure conversions directly because data is partial or missing, it may use statistical modeling to account for some of them ([About estimated, in development and third-party metrics](https://www.facebook.com/business/help/181058782494426)). Read the reported purchase value as a measurement with estimation in it, not as a ledger.

### Each platform applies its own rules

Google Ads uses data-driven attribution by default for most conversion actions, which distributes credit based on your account's conversion data ([About attribution models](https://support.google.com/google-ads/answer/6259715?hl=en)). Google Analytics 4 excludes direct visits from attribution credit unless the whole path is direct ([GA4 attribution](https://support.google.com/analytics/answer/10596866)).

These systems do not split one order between them. A buyer who saw an Instagram ad and later clicked a Google ad can show up in both platforms' reports.

### Your costs are not in the formula

ROAS divides revenue by ad spend. Product cost, shipping, payment fees, returns and agency or creative fees are all outside it.

## How do you calculate true ROAS?

Start from the orders in your store that you can tie to the ads, strip out the money you will not keep, and divide by the full ad cost.

1. **Pick one period** and use it for every number. Leave enough time for cancellations and returns to arrive.
2. **Pull the orders traced to Meta** from your store or analytics, using consistent UTM parameters.
3. **Remove sales tax or VAT** from that revenue.
4. **Subtract cancellations and refunds.**
5. **Add up the full ad cost:** media, management fees and creative production.
6. **Divide net revenue by full ad cost.**

**True ROAS = net traced revenue ÷ full ad cost**

Then turn it into money:

**Profit after ads = (net traced revenue × contribution margin) − full ad cost**

Contribution margin here is the share of the net price left after product cost, shipping you pay, payment fees and other per-order costs. Our [breakeven ROAS guide](/blog/metricas/roas-calculator-breakeven-roas/) shows how to calculate it.

One limit to keep in mind: tracing by UTM misses buyers who saw an ad and arrived some other way. Treat the traced figure as a conservative reading and the platform figure as a generous one.

## What does the gap look like in practice?

A ROAS that looks profitable in Ads Manager can be a loss once the adjustments are applied.

> Example (all numbers invented): a store spends $10,000 on Meta media in a month and pays $2,000 in management and creative. Meta reports $42,000 in purchase value. The store traces $36,000 in orders to Meta, including 20% VAT, and later refunds $3,000 (amount without VAT). Contribution margin is 35%.

| Step | Revenue | Cost | ROAS |
| --- | --- | --- | --- |
| Meta's report | $42,000 | $10,000 | 4.20 |
| Orders traced in the store | $36,000 | $10,000 | 3.60 |
| Without VAT ($36,000 ÷ 1.20) | $30,000 | $10,000 | 3.00 |
| After $3,000 in refunds | $27,000 | $10,000 | 2.70 |
| With fees and creative | $27,000 | $12,000 | 2.25 |

The two readings of profit:

- **Naive:** $42,000 × 35% = $14,700, minus $10,000 of media, looks like a $4,700 profit.
- **Adjusted:** $27,000 × 35% = $9,450, minus $12,000 of total ad cost, is a $2,550 loss.

Breakeven is 1 ÷ 0.35 = 2.86, and the adjusted ROAS of 2.25 is below it. The result covers the first order only. If your customers reliably buy again, you may accept that loss on purpose, but decide it with your repeat purchase data.

## How does MER help you check the number?

MER (marketing efficiency ratio) compares total revenue with total marketing spend, so it does not depend on any platform's attribution. Shopify defines it that way and also calls it blended ROAS, with paid ads, influencer fees, creative production, tools and agency costs in the spend ([Shopify: marketing efficiency ratio](https://www.shopify.com/blog/marketing-efficiency-ratio)).

**MER = total revenue ÷ total marketing spend**

> Example (invented numbers): net store revenue is $80,000 and total marketing spend is $20,000. MER is 4.0.

Read it alongside true ROAS:

- **Platform ROAS rises and MER stays flat:** the platform may be claiming sales you would have had anyway.
- **You raise spend and revenue barely moves:** the extra budget is earning less than the average suggests. Compare the added revenue with the added spend.
- **MER falls in a month with heavy prospecting:** check new customer orders before cutting, since repeat sales may lag.

MER is not a measure of Meta. It includes organic, email and repeat sales, and seasonality moves it.

## How do you know whether the ads caused the sales?

Attribution tells you which sales came after an ad, and only a causal method estimates which ones would not have happened without it. There are two options inside Meta.

- **Incremental attribution.** An attribution model that uses machine learning to predict whether a conversion was caused by an ad, and optimizes delivery for those conversions ([About incremental attribution](https://www.facebook.com/business/help/2366718460372682)). It is a prediction. Meta also warns against comparing ad sets that use different attribution models in the overview table.
- **Lift tests.** Meta describes conversion lift tests on its [measurement page](https://www.facebook.com/business/measurement). A lift test compares people who can see your ads with a group that is held back, which is a stronger read on causality than an attribution report.

## What to do next

1. **Write down your definition of true ROAS** (which revenue, which deductions, which costs) and calculate it for your last closed month.
2. **Put three numbers side by side** every month: platform ROAS, true ROAS and MER, next to your breakeven ROAS.
3. **Keep the attribution settings fixed** while you compare periods, and check that your UTM parameters are on every ad before the next month starts.
