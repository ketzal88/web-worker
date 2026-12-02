---
title: "ROAS calculator: how to find your breakeven ROAS"
description: "ROAS formula, a worked example and the breakeven ROAS calculation (1 ÷ contribution margin) so you know the number your ads must beat to make money."
slug: roas-calculator-breakeven-roas
pillar: metricas
keyword: roas calculation
date: 2026-12-02
dateModified: 2026-12-02
author: Gabriel Uccello
draft: false
translation: que-es-el-roas-como-se-calcula
tldr:
  - "ROAS (return on ad spend) = revenue attributed to your ads ÷ ad spend. Spend $10,000 and get $40,000 in attributed sales and ROAS is 4, or 400%."
  - "Breakeven ROAS = 1 ÷ contribution margin. It is the minimum ROAS at which ad-driven sales pay for the product, the variable costs and the ads themselves."
  - "At a 35% contribution margin, breakeven ROAS is 2.86. At 50% it is 2.00. Below that number you lose money even if the platform shows a high ROAS."
  - "Target ROAS for a profit = (1 + profit per ad dollar) ÷ contribution margin. Wanting $0.20 of profit per $1 of ads at a 35% margin needs a ROAS of 3.43."
  - "Platform ROAS comes from each platform's attribution, not your books. Check it against real store revenue for the same period."
leadMagnet:
  titulo: "Profitability calculator with breakeven ROAS (in Spanish)"
  texto: "Enter price, costs and margin for a product and see the ROAS you need so your ads do not lose money. The tool is currently in Spanish; the numbers work the same in any currency."
  url: "https://brain.worker.ar/herramientas/calculadora-rentabilidad"
  boton: "Open the calculator"
faq:
  - q: "What is the formula for ROAS?"
    a: "ROAS equals revenue attributed to your ads divided by ad spend. If you spend $10,000 and the ads are credited with $40,000 in sales, ROAS is 4, or 400%. Use the same period and currency for both numbers. The formula ignores product cost, shipping, and fees, so it measures ad efficiency, not profit."
  - q: "What is breakeven ROAS?"
    a: "Breakeven ROAS is the lowest ROAS at which the contribution margin from ad-driven sales equals the ad spend, so you neither gain nor lose. The formula is 1 divided by your contribution margin. With a 35% margin, breakeven is 2.86. Below that number each ad dollar loses money, even if the platform shows a healthy ROAS."
  - q: "What is a good ROAS?"
    a: "A good ROAS is one that clears your breakeven ROAS by enough to cover overhead and leave the profit you want. Published averages mix industries, margins, and order values, so they say little about your costs. Calculate breakeven per product or category, then set a target above it. Revisit it whenever price, cost, or shipping changes."
  - q: "How do I convert ROAS to a percentage?"
    a: "Multiply the ratio by 100. A ROAS of 4 is 400%, and 2.5 is 250%. Google Ads uses the percentage form for target ROAS, where $5 in sales per $1 of spend is 500%. Both forms mean the same thing: a ratio of revenue to ad spend."
  - q: "Why doesn't the ROAS in Meta match my store's revenue?"
    a: "Meta credits purchases using the attribution setting of each ad set, such as 7-day click or 1-day view, while your store simply records orders. The same sale can also be claimed by Google Ads or another channel. Compare total store revenue with total ad spend for the same period to get a stricter check."
---

ROAS (return on ad spend) is the revenue your ads are credited with divided by what you spent on them, so a ROAS of 4 means $4 of sales for every $1 of ad spend. Your breakeven ROAS is 1 divided by your contribution margin: at a 35% margin it is 2.86, and any campaign below that number loses money no matter how good the dashboard looks.

## What is ROAS?

ROAS is a ratio of ad-attributed revenue to ad spend. It tells you how efficiently ads turn budget into sales, and nothing about whether the business made a profit.

Google defines the target version of it in its help center as the average conversion value you want per dollar spent on ads, and gives a simple example: $5 in sales for each $1 of spend is a 500% target ROAS ([About Target ROAS bidding, Google Ads Help](https://support.google.com/google-ads/answer/6268637?hl=en)). The same ratio can be written as 5 or as 500%.

Two practical points before you calculate anything:

- ROAS only works if each purchase reaches the platform with its value. If the Meta pixel, the Conversions API or your Google Ads conversion tracking send purchases without a value, the number is wrong or empty.
- ROAS counts revenue, not profit. It does not subtract product cost, shipping, payment fees, returns or overhead.

## How do you calculate ROAS?

You divide ad-attributed revenue by ad spend, using the same period and currency for both.

1. Take the revenue attributed to your ads in the period (for example, the last 30 days).
2. Take the ad spend for the same period.
3. Divide revenue by spend.

**ROAS = attributed revenue ÷ ad spend**

> Example (invented numbers for illustration): a campaign spends $10,000 in a month and the platform credits it with $40,000 in sales. ROAS = 40,000 ÷ 10,000 = 4, or 400%.

Check these before you trust the result:

- **Same tax treatment on both sides.** If your margin is calculated without sales tax or VAT, use revenue without it too. Mixing the two inflates ROAS.
- **Same attribution window.** In the Meta Ads Manager the attribution setting is chosen per ad set, with options such as 1-day click, 7-day click, 1-day click or 1-day view, and 7-day click or 1-day view ([About the attribution setting, Meta Business Help Center](https://en-gb.facebook.com/business/help/460276478298895)). Change the window and the reported ROAS changes. When you compare two periods, keep the window fixed.

## Why can a high ROAS still lose money?

Because ROAS ignores every cost except advertising. Two stores with the same ROAS can be in opposite situations.

> Example (invented numbers): Store A sells at a 60% contribution margin and runs a ROAS of 2. Store B sells at a 20% margin and runs a ROAS of 4. Store A makes money on each ad dollar. Store B loses money.

The metric that accounts for costs is profit, or ROI (net profit divided by total investment). ROAS is a fast efficiency signal to compare campaigns. Breakeven ROAS is what turns it into a profit decision.

## What is breakeven ROAS and how do you calculate it?

Breakeven ROAS is the lowest ROAS at which ad-driven sales cover the variable cost of what you sold and the ad spend itself. You get it from your contribution margin.

**Breakeven ROAS = 1 ÷ contribution margin**

Contribution margin is the share of the selling price left after every variable cost of delivering one unit, before advertising: product cost, shipping you pay, payment processing fees, packaging, and any other cost that scales with each order.

To find it:

1. Start with the selling price, without sales tax or VAT.
2. Subtract the product cost.
3. Subtract the other variable costs per unit (shipping, payment fees, packaging).
4. What remains is the contribution margin in dollars. Divide it by the price to get a percentage.
5. Divide 1 by that percentage.

> Example (invented numbers): you sell a product for $100. The product costs $50, and shipping, payment fees and packaging add $15. Contribution margin is $35, or 35%. Breakeven ROAS = 1 ÷ 0.35 = 2.86.

Test it with $10,000 of ad spend at a 35% margin:

| ROAS achieved | Revenue from ads | Contribution margin (35%) | Result after paying for ads |
| --- | --- | --- | --- |
| 2.0 | $20,000 | $7,000 | -$3,000 |
| 2.86 | $28,571 | $10,000 | $0 (breakeven) |
| 4.0 | $40,000 | $14,000 | +$4,000 |
| 5.0 | $50,000 | $17,500 | +$7,500 |

These figures come from the example, not from a real account. The relationship between margin and breakeven is general:

| Contribution margin | Breakeven ROAS |
| --- | --- |
| 20% | 5.00 |
| 25% | 4.00 |
| 30% | 3.33 |
| 35% | 2.86 |
| 40% | 2.50 |
| 50% | 2.00 |
| 60% | 1.67 |

The lower the margin, the more ROAS you need just to reach zero. That is why a ROAS that is excellent in one category is a loss in another.

## What ROAS should you target to make a profit?

Your target ROAS is breakeven plus whatever you need to pay for overhead and keep as profit. Set it by deciding how much profit you want per ad dollar.

**Target ROAS = (1 + profit per ad dollar) ÷ contribution margin**

> Example (invented numbers): at a 35% margin you want $0.20 of profit for every $1 of ads. Target ROAS = 1.20 ÷ 0.35 = 3.43. Check: $3.43 of sales × 35% = $1.20, which pays the $1 of ads and leaves $0.20.

Then use it:

1. Calculate breakeven and target ROAS per product or category, not one number for the whole store.
2. Enter the target in Google Ads as your target ROAS, or use it as the line for deciding which campaigns to scale or pause in Meta Ads Manager. Google's help notes that a target set too high can limit traffic, so start from your recent actual performance and move gradually ([Google Ads Help](https://support.google.com/google-ads/answer/6268637?hl=en)).
3. Recalculate whenever price, product cost, shipping or payment fees change. A higher margin lowers breakeven.

There is no universal "good ROAS". Averages that circulate online mix categories, margins and order values, so we do not quote one. Your own margin is the benchmark that matters.

## Why doesn't platform ROAS match your store's revenue?

Platform ROAS comes from each platform's attribution model, not from your accounting. It is useful to compare campaigns against each other, and it is an estimate of profit at best.

The usual reasons for the gap:

- **Different attribution windows.** A platform may credit a purchase to a click days earlier or to a view the day before. Your store only knows an order happened.
- **Double counting across platforms.** A customer can see an Instagram ad, click a Google ad and buy. Both platforms can claim the sale.
- **Unmeasured purchases.** If tracking breaks or is blocked, some sales are not credited to any campaign.
- **Returns and cancellations.** ROAS counts the sale when it happens, not when it is confirmed.

A stricter check is the blended ratio: total store revenue divided by total ad spend across all platforms for the same period. It is harder to inflate than any single platform's number, and it tells you whether advertising as a whole is paying off. In GA4 you can see which channel each purchase came from, as long as your UTM parameters are consistent.

## What to do next

1. **Calculate the contribution margin** of your three best-selling products, then breakeven and target ROAS for each. The calculator linked below does the arithmetic (it is in Spanish for now).
2. **Compare those numbers with the ROAS each platform reported over the last 30 days.** A campaign below breakeven that is not acquiring customers you expect to buy again is a candidate to pause or rebuild.
3. **Confirm every purchase reaches the platform with its value**, then compare the total attributed sales with real store revenue for the same month.
