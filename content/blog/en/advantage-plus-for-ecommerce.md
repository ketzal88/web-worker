---
title: "Advantage+ for ecommerce: what to automate and what to keep manual"
description: "What Meta automates in Advantage+ sales campaigns and creative, which controls you keep, and how to test it against manual using breakeven ROAS."
slug: advantage-plus-for-ecommerce
pillar: meta-ads
keyword: advantage plus
date: 2026-12-25
dateModified: 2026-12-25
author: Gabriel Uccello
draft: false
translation: meta-ads-guia-tiendas-online
tldr:
  - "Advantage+ sales campaigns automate three things: budget across ad sets, audience and placements. Meta describes a campaign as Advantage+ when it uses campaign-level budget, Advantage+ audience in at least one ad set and Advantage+ placements in all ad sets."
  - "Automate delivery: audience expansion and placements are where the system has more signal than you do. Keep manual: your margin, your offer, your creative concepts, your measurement and your existing-customer rules."
  - "Advantage+ creative is a separate set of AI edits to your ads. Meta says some enhancements may be on by default and that you can turn them off at any time, so review the previews and decide per account."
  - "Meta says businesses cut cost per result by 20% on average with Advantage+ sales campaigns, but the page we read shows no period or method. Treat it as a claim to test, not a forecast."
  - "Test Advantage+ against your current setup with the same budget and attribution, and judge both against breakeven ROAS (1 ÷ contribution margin) and total store revenue."
faq:
  - q: "What is the difference between Advantage+ and manual campaigns?"
    a: "Meta now treats Advantage+ as a state of a sales campaign, not only a separate campaign type. A campaign is Advantage+ when it uses a campaign-level budget with a supported bid strategy, Advantage+ audience in at least one ad set and Advantage+ placements in all ad sets. Turn any of the three off and it counts as manual."
  - q: "Is Advantage+ better than manual campaigns for ecommerce?"
    a: "Meta says businesses are cutting cost per result by 20% on average with Advantage+ sales campaigns, but the page we read shows no visible period or method, so do not treat it as a forecast. Run a split test in your own account and compare cost per purchase against breakeven ROAS and total store revenue."
  - q: "Can I control who sees my Advantage+ ads?"
    a: "Partly. Meta's documentation allows country targeting without losing the Advantage+ state and says placement exclusions can be set at the ad account level. Interest, age and gender inputs can be used as suggestions to the system rather than strict limits. Check the Advantage+ ON indicator after each change."
  - q: "Can I turn off Advantage+ creative enhancements?"
    a: "Yes. Meta's Advantage+ creative page says you can turn enhancements off at any time, that some may be on by default, and it recommends reviewing and approving ad previews before publishing. Previews show some examples, not every possible variation, so check the live ads after launch too."
  - q: "Why do Advantage+ results not match my store sales?"
    a: "Meta reports purchases with its own attribution model, and the attribution setting is chosen per ad set. Returning customers who would have bought anyway can still be counted as results. Compare total ad spend with total store revenue for the same period, and read new and returning customers separately."
---

Advantage+ is Meta's set of automation features for ads, and for ecommerce the part that matters most is the Advantage+ sales campaign: Meta automates the budget split, the audience and the placements, and you keep the margin, the offer, the creative and the measurement. The rule we use is to automate delivery and keep manual everything that depends on your own numbers. If you do not know your breakeven ROAS, automation will optimize toward a result you cannot judge.

## What is Advantage+ for ecommerce?

Advantage+ is a group of features, not one switch. For an online store, four of them matter:

- **Advantage+ sales campaigns:** the current name for what Meta used to call Advantage+ shopping campaigns. Meta's [sales campaigns page](https://www.facebook.com/business/ads/meta-advantage-plus/sales-campaigns) says its AI optimizations turn on when a sales campaign uses Advantage+ audience, campaign budget, placements and destination.
- **Advantage+ audience and placements:** the delivery side, which you can also use inside a campaign you otherwise set up by hand.
- **Advantage+ catalog ads:** ads built from your product catalog.
- **Advantage+ creative:** AI edits and variations applied to the ads you upload.

Since May 29, 2025, Meta has been rolling out a single setup for sales campaigns. In its [developer blog post of June 3, 2025](https://developers.facebook.com/blog/post/2025/06/03/advantage-plus-campaign-experience-for-sales-and-app/), Meta says advertisers no longer have to choose between a shopping campaign and a manual one: they can use Advantage+ with the full range of ad features. The post adds an "Advantage+ ON" indicator and says the rollout is gradual and only available to selected advertisers at first.

## What does Meta automate in an Advantage+ sales campaign?

Meta's [Marketing API documentation](https://developers.facebook.com/documentation/ads-commerce/marketing-api/advantage-campaigns) defines the Advantage+ state through three settings, and a campaign needs all three enabled:

| Lever | What qualifies | What you still decide |
| --- | --- | --- |
| Budget | Set at the campaign level with a supported bid strategy (lowest cost without cap is the recommended one) | The total budget and the bid strategy |
| Audience | Advantage+ audience in at least one ad set | Country, and whether to add suggestions such as age or gender |
| Placements | Advantage+ placements in all ad sets, with no placement targeting or exclusions on the campaign | Exclusions set at the ad account level |

The same documentation says the campaign still "follows the same process as in manual sales campaigns" for creating ads. So the ads, the product set and the offer are yours.

One limit to know about: the documentation states that the existing customer budget cap field is not available for new Advantage+ campaigns. To replicate it, Meta describes creating two ad sets, one for existing customers and one for new customers, and capping spend on the existing-customer ad set. The rollout is per ad account, so what you see in Ads Manager can differ from what we describe here.

## What should you let Advantage+ automate?

Automate the decisions where the system sees more signal than you can: who sees the ad and where. Four tasks are good candidates.

1. **Placements.** Splitting a small budget by hand across Feed, Stories and Reels usually dilutes data. Let the system distribute it, and exclude only what you have a brand reason to exclude.
2. **Audience expansion.** If you have enough purchase data and a working pixel and Conversions API setup, broad delivery with a country filter is a reasonable default.
3. **Budget across ad sets.** A campaign-level budget moves spend toward what is working without you editing it daily. This also protects you from the habit of changing budgets every morning, which we cover in [what to check daily in Meta's Ads Manager](https://worker.ar/blog/meta-ads/administrador-de-anuncios-de-meta/) (Spanish).
4. **Catalog delivery.** For stores with a clean catalog, Advantage+ catalog ads handle which product to show to whom.

None of this works on bad data. If purchases reach Meta without value and currency, or they arrive duplicated, the optimization is aimed at the wrong target. The same check we describe in our [Meta Ads guide for online stores](https://worker.ar/blog/meta-ads/meta-ads-guia-tiendas-online/) (Spanish) applies here: pixel and server events, deduplicated, with value.

## What should you keep manual?

Keep manual the inputs the system cannot know: your margin, your offer and your rules. Five things stay with you.

1. **The number you judge results by.** Breakeven ROAS is 1 ÷ contribution margin. Meta's panel will show a ROAS, but only you know whether it covers your costs. Our [breakeven ROAS guide](/blog/metricas/roas-calculator-breakeven-roas/) walks through the calculation.
2. **Creative concepts.** The system picks among what you give it. It does not decide your reason to buy. How Meta's ad retrieval handles variety is covered in [Meta Andromeda explained](/blog/meta-ads/meta-andromeda-explained/).
3. **The existing-customer rule.** If most of your spend lands on people who already bought, a good ROAS can hide a weak acquisition result. Use the two-ad-set structure described above if you need to cap it.
4. **Placement exclusions with a reason.** Excluding a placement because of how it looks on your brand is a legitimate manual call. Excluding it because of one bad week is not.
5. **Measurement.** Attribution settings, event setup and the monthly check of ad spend against store revenue are not something to delegate to the platform.

> Example (invented numbers): a store sells a $50 product with a 40% contribution margin, so breakeven ROAS is 1 ÷ 0.40 = 2.50. An Advantage+ sales campaign spends $10,000 and Meta reports $34,000 in purchases, a ROAS of 3.40. The store's own data shows 45% of those purchases came from returning customers. Purchases from new customers are $34,000 × 0.55 = $18,700, so ROAS on new customers is 1.87, below breakeven. The panel looked healthy. The acquisition result did not clear the line.

## How do you use Advantage+ creative without losing control?

Advantage+ creative edits your ads with AI, and you decide which edits you accept. Meta's [Advantage+ creative page](https://www.facebook.com/business/ads/meta-advantage-plus/creative) says it can generate and improve variations of single image, video and carousel ads, that some enhancements may be on by default, and that you can turn them off at any time. It recommends reviewing and approving the previews of all your ads before publishing, and notes that previews are not an exhaustive list of possible variations.

On the API side, Meta's [January 17, 2025 developer post](https://developers.facebook.com/blog/post/2025/01/17/marketing-api-v22-impacts-to-advantage-plus-creative-enhancements/) says that starting with Marketing API v22.0 the old Standard Enhancements bundle was replaced by individual opt-ins, and that advertisers can opt out of Advantage+ creative features at any time.

A practical routine:

1. **Open the enhancement settings on each new ad** and decide per feature, instead of accepting whatever is on.
2. **Check text and overlay edits against your claims.** If you advertise a price, a size or a guarantee, make sure no edit changes it.
3. **Keep one control ad** with enhancements off, so you can compare cost per purchase against the enhanced version.
4. **Look at the live ad after launch.** Meta says previews show only some examples.

## How do you test Advantage+ against your current setup?

Run a controlled comparison with the same budget, the same period and the same attribution setting, then judge both against breakeven. Meta chooses the attribution window per ad set ([About the attribution setting, Meta Business Help Center](https://en-gb.facebook.com/business/help/460276478298895)), so changing it mid-test changes the numbers.

1. **Calculate breakeven ROAS** for the products in the test.
2. **Pick one product group** with enough purchase volume, and build one Advantage+ sales campaign and one campaign with your current structure.
3. **Use the same creatives** in both, so you compare structure and delivery, not ads.
4. **Split the budget evenly** and run both for the same days, without edits during the test.
5. **Read three numbers:** cost per purchase, ROAS against breakeven, and the share of purchases from new customers.
6. **Cross-check with the store:** total ad spend against total store revenue for the same period.

Meta's sales campaigns page states that businesses are reducing cost per result by 20% on average with Advantage+ sales campaigns. The footnote with the source was not visible on the page we read, so we cannot say what period or accounts it covers. That is the reason to run the test in your own account.

## When is manual still the better choice?

Manual setups still make sense when you need a rule the automation does not give you. Four cases come up often:

- **A strict audience requirement,** such as a product restricted to certain customers or regions beyond a country filter.
- **Very low purchase volume,** where a simpler structure with fewer ad sets and a clear optimization event gives the system a better chance to learn.
- **A launch with a known audience,** such as a customer list you want to reach first.
- **A legal or brand constraint on creative,** where you want every edit approved by hand.

You can also mix: use Advantage+ audience and placements in a campaign while keeping creative and budget rules your own. Meta's own framing is that the setup combines Advantage+ with the full range of ad features.

## What to do next

1. **Calculate breakeven ROAS** for your top 3 products using margin after product cost, shipping and payment fees. Write it down next to each campaign.
2. **Audit your account for the three Advantage+ levers:** campaign budget, audience and placements. Note which are on, which are off and why.
3. **Run one test** of an Advantage+ sales campaign against your current structure for two to three weeks, with the same creatives and attribution, and decide using breakeven ROAS and total store revenue.
