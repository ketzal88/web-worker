// Landings de servicio en ingles (workermkt.com). Texto propio, no traduccion de las ES.
// Cifras: solo las publicadas en public/en.html (home EN). Sin montos de clientes.

export const SERVICES_EN_LASTMOD = '2026-12-15';

// Casos tal como figuran en la home EN. href apunta al panel del caso en la home.
export const CASES_EN = [
  { k: 'stromberg', name: 'Stromberg', cat: 'Ecommerce · Audio', stat: ['×2', 'orders per day in September, vs. before Worker'], d: '1.3 → 2.6 orders per day · Meta cost per purchase −56%' },
  { k: 'blackhorn', name: 'Black Horn', cat: 'Leather goods · Tiendanube', stat: ['+117%', "online orders in the Mother's Day season, vs. 2025"], d: '180 → 390 orders' },
  { k: 'simonetta', name: 'Simonetta Orsini', cat: 'Fine jewelry', stat: ['×6.6', 'WhatsApp inquiries from Meta, vs. the previous year'], d: '18 → 118 conversations · cost per conversation −70%' },
  { k: 'elepants', name: 'Elepants', cat: 'Apparel', stat: ['+57%', 'September orders vs. September 2025'], d: '194 → 304 orders · Hot Sale 582 → 746' },
  { k: 'nakiki', name: 'Nakiki Tienda', cat: 'Holistic wholesale', stat: ['×2.3', 'paid sales coming from Meta, per month'], d: '40 → 92 sales · cost per sale −35%' },
  { k: 'valker', name: 'Valker', cat: 'Menswear · Tiendanube', stat: ['+89%', 'online orders per month'], d: '101 → 191 orders · Meta cost per sale −28% · Google ROAS 8.9 → 11.8' },
  { k: 'cavego', name: 'Cavego', cat: 'Electrical distribution · B2B', stat: ['+51%', 'point-of-sale sign-ups, with the same Meta spend'], d: '45 → 68 sign-ups · cost per sign-up −33%' },
  { k: 'shallpass', name: 'Shall Pass', cat: 'Consulting · B2B', stat: ['×2.8', 'booked calls per month in the LLC line'], d: '41 → 114 calls · closed clients 1 → 7 · cost per closed client −71%' },
];

const BLOG = {
  roas: { t: 'ROAS calculator: how to find your breakeven ROAS', u: '/blog/metricas/roas-calculator-breakeven-roas/' },
  andromeda: { t: 'Meta Andromeda explained for ecommerce advertisers', u: '/blog/meta-ads/meta-andromeda-explained/' },
};

// es: slug de la landing ES equivalente (hreflang), o null si no hay par.
export const SERVICES_EN = [
  {
    slug: 'ecommerce-agency',
    es: 'agencia-ecommerce',
    name: 'Ecommerce marketing',
    title: 'Ecommerce Marketing Agency for Online Stores',
    description: 'Worker runs ads, email and store fixes for online brands, and judges every change by real orders in the store, not by the ad platform.',
    h1: 'Ecommerce marketing agency for stores that already sell',
    pill: 'Ecommerce',
    lead: 'Worker is an ecommerce agency based in Buenos Aires. We run paid media, email and conversion work for online stores that already have sales and want more of them, and we report every result against the orders your store actually recorded.',
    sections: [
      {
        h: 'What we take over',
        p: [
          'Most stores we meet have the pieces in place: a Shopify or Tiendanube store, a Meta account, some Google campaigns and an email tool that sends a newsletter now and then. What is usually missing is one team looking at all of it with the same numbers in front of them.',
          'We take the channels that move revenue and run them as one plan:',
        ],
        list: [
          'Meta Ads: prospecting, catalog and retargeting, with new creative every week.',
          'Google Ads: Search, Shopping and Performance Max, built on a clean product feed.',
          'Email and WhatsApp: welcome, abandoned cart and post-purchase flows in Klaviyo or Perfit.',
          'Store and CRO: product pages, checkout friction and offer tests.',
          'Creative: statics, video and UGC-style ads, produced by our team.',
        ],
      },
      {
        h: 'Orders first, platform numbers second',
        p: [
          'Meta and Google each take credit for the same sale, so if you add up what the platforms report you get more revenue than the store ever booked. We start from the store: orders, revenue, average order value and new versus returning customers. Platform data tells us where to look; store data tells us whether it worked.',
          'That is also how the case studies on this page are measured. Each one compares a period before Worker with the same length of time after, using the store or the client system as the source.',
        ],
      },
      {
        h: 'How the first months go',
        list: [
          'Free audit: we connect to your accounts and tell you what we would change first, whether you hire us or not.',
          'Weeks one and two: tracking checks, account cleanup, a feed review and the first round of new creative.',
          'First month: campaigns restructured, email flows live and a weekly report you can read in five minutes.',
          'After that: a steady testing calendar for creative, offers and landing pages, with budget moving to what the store data backs up.',
        ],
      },
      {
        h: 'Worker Brain watches the account every day',
        p: [
          'Every client gets Worker Brain, our own analysis tool. It pulls data from nine channels, checks it around the clock and raises an alert when something breaks or drifts, from a spend spike to a product that stopped selling. It also shows real profit per product, so budget goes to items that leave money after costs.',
        ],
      },
      {
        h: 'Who this is for',
        p: [
          'It works best for brands with a product people already buy, a store that converts and a team that can ship stock and answer customers when volume goes up. If the store is brand new and has no sales yet, we will tell you during the audit and point you to what to fix before paying for traffic.',
        ],
      },
    ],
    cases: ['stromberg', 'blackhorn', 'elepants', 'valker'],
    blog: [BLOG.roas, BLOG.andromeda],
    faq: [
      { q: 'Which ecommerce platforms do you work with?', a: 'We work mostly with Shopify and Tiendanube stores, plus Klaviyo and Perfit for email. If your store runs on another platform, we can still run the ads and email; we check during the audit whether tracking and the product feed are in good enough shape to start.' },
      { q: 'Do you only run ads, or the whole marketing plan?', a: 'Both options exist. Some clients hire us for Meta and Google only. Most end up adding email and store work because the ads perform better once the product pages, the checkout and the follow-up emails are fixed. We recommend the scope after the audit, not before.' },
      { q: 'How do you report results?', a: 'You get a short weekly report and a monthly review. Both start from store orders and revenue, then break down what each channel did. Platform metrics such as ROAS appear, but never as the headline, because Meta and Google both count the same sale.' },
      { q: 'How long until we see results?', a: 'The first month is usually about fixing tracking, structure and creative, and some stores see a lift there. A fair read takes about three months, since you need a few creative cycles and a full sales period to compare against the same period before.' },
      { q: 'Where is your team, and do you work in English?', a: 'Our team is in Buenos Aires, one to two hours ahead of US Eastern time depending on the season. We work in English and Spanish, by email, video calls and WhatsApp, and our studio hours are Monday to Friday, 9 am to 6 pm Buenos Aires time.' },
    ],
  },
  {
    slug: 'google-ads-agency',
    es: 'agencia-google-ads',
    name: 'Google Ads',
    title: 'Google Ads Agency for Ecommerce and B2B',
    description: 'Google Ads management for Search, Shopping and Performance Max: clean product feeds, tight search terms and results checked against real sales.',
    h1: 'Google Ads agency for Search, Shopping and Performance Max',
    pill: 'Google Ads',
    lead: 'We manage Google Ads for online stores and B2B companies. The work splits into three parts: a product feed Google can read, campaigns built around how people actually search for what you sell, and a weekly check of every result against the sales your business recorded.',
    sections: [
      {
        h: 'What we manage in Google Ads',
        list: [
          'Search: brand, product and problem-based keywords, with search terms reviewed every week.',
          'Shopping and Performance Max: product groups split by margin and by role, so bestsellers and long-tail items do not fight for the same budget.',
          'Product feed: titles, categories, attributes and errors in Merchant Center.',
          'Brand and competitors: protecting your own brand searches and deciding when bidding on rivals pays.',
          'Tracking: conversions, enhanced conversions and the values Google uses to bid.',
        ],
      },
      {
        h: 'The feed comes before the bids',
        p: [
          'In Shopping and Performance Max, the feed works as your keyword list. Google decides when to show a product mostly from its title, category and attributes. A title that reads like an internal SKU code will not show up for the search a shopper actually types.',
          'So the first job in most accounts is the feed. We rewrite titles in the order people search, fill missing attributes, fix disapproved items and add custom labels that let us bid differently on high-margin products, new arrivals or items with low stock.',
        ],
      },
      {
        h: 'Performance Max without the black box',
        p: [
          'Performance Max can work well, but left alone it tends to spend on brand searches and on people who would have bought anyway. We split asset groups by product line, add brand exclusions when they make sense, run Search next to it for the terms that matter most and read the channel and search term reports Google now provides.',
          'When a Performance Max campaign looks good on paper but store sales do not move, we test it against a standard Shopping campaign before giving it more budget.',
        ],
      },
      {
        h: 'Google and Meta work together',
        p: [
          'Google captures demand that already exists. Meta creates new demand. When both are run by the same team, we can see when a Meta campaign lifts branded searches on Google and avoid giving Google credit for a sale that started on Instagram. That is why most of our Google clients also run Meta with us.',
        ],
      },
      {
        h: 'What a typical week looks like',
        p: [
          'We review search terms and add negatives, check feed errors, adjust budgets toward campaigns the store data supports and test new ad copy or assets. You get a weekly report that starts from sales and revenue, then shows cost, conversion value and what we changed. Worker Brain sends us an alert if spend jumps, conversions stop recording or a key product gets disapproved.',
        ],
      },
    ],
    cases: ['valker', 'blackhorn', 'stromberg', 'elepants'],
    blog: [BLOG.roas],
    faq: [
      { q: 'Do you work with Performance Max or only Search?', a: 'We work with both. Performance Max is often the main sales campaign for a store with a good feed, while Search covers brand terms and the queries you want full control over. We decide the mix after looking at your feed, your margins and how your account has performed so far.' },
      { q: 'Can you fix our Merchant Center feed?', a: 'Yes. Feed work is part of the service: titles, categories, attributes, disapprovals and custom labels. Depending on the store we edit the feed in Merchant Center, through a feed app or at the source in Shopify or Tiendanube, so the fixes stay in place when products change.' },
      { q: 'Do you run Google Ads for B2B companies?', a: 'Yes. For B2B the goal is a qualified lead, not a cart. We build Search campaigns around problem and solution terms, send traffic to focused landing pages and import lead quality back into Google when your CRM allows it, so bidding learns which leads turn into clients.' },
      { q: 'How do you measure Google Ads results?', a: 'We start from your store or CRM, not from the Google dashboard. Google conversion value is useful for bidding, but it overlaps with Meta and email. Our reports compare store sales and revenue over time, then show what share Google drove and at what cost.' },
      { q: 'Do we keep ownership of the account?', a: 'Always. The Google Ads account, Merchant Center and Analytics stay in your name, and we work with manager access. If you stop working with us, everything we built, including campaigns, feed rules, conversion settings and audiences, stays with you, and you can keep running it with your own team or another agency.' },
    ],
  },
  {
    slug: 'facebook-ads-agency',
    es: 'agencia-meta-ads',
    name: 'Facebook and Instagram ads',
    title: 'Facebook Ads Agency for Meta and Instagram Ads',
    description: 'Facebook and Instagram ads managed by a Meta Ads agency that ships new creative every week and measures results against real store sales.',
    h1: 'Facebook ads agency for Meta and Instagram campaigns',
    pill: 'Meta Ads',
    lead: 'We run Facebook and Instagram ads for online stores and B2B companies. On Meta today, the creative does most of the targeting, so our work centers on producing and testing new ads every week inside a simple account structure, and on checking every result against what your store or CRM recorded.',
    sections: [
      {
        h: 'Creative is the targeting now',
        p: [
          'Meta changed how ads get delivered. With its newer ad system, known as Andromeda, the platform matches each ad to people based mostly on what the ad shows and says. Fine-grained interest targeting matters less than it used to, and a dozen ads that look alike get treated as one.',
          'In practice that means the accounts that grow are the ones that keep feeding Meta different ideas: new angles, formats, hooks and offers. Our creative team produces statics, short videos and UGC-style ads every week, and the media buyers decide which ones get budget based on sales, not likes.',
        ],
      },
      {
        h: 'What we manage on Meta',
        list: [
          'Advantage+ and manual campaigns, depending on your catalog, budget and data volume.',
          'Catalog ads and retargeting for people who viewed products or left a cart.',
          'Lead and WhatsApp campaigns for B2B companies and high-ticket products.',
          'Pixel and Conversions API checks, so Meta sees the sales it needs to learn.',
          'Daily optimization and a weekly report you can read in a few minutes.',
        ],
      },
      {
        h: 'A simple account structure',
        p: [
          'Many accounts we audit have dozens of ad sets with small budgets, each stuck in the learning phase. We usually consolidate into fewer campaigns with more data each: one for prospecting, one for catalog and retargeting and, when it helps, a separate space to test new creative before it goes into the main campaign.',
        ],
      },
      {
        h: 'Results measured outside Meta',
        p: [
          'Meta reports conversions inside its own attribution window and will count sales that Google or email also claim. We read Meta numbers to decide which ads to scale, and judge the account on store orders, revenue and cost per new customer. When the two disagree, the store wins.',
          'Worker Brain checks the account around the clock and alerts us when spend, frequency or cost per purchase move out of their usual range, so problems get fixed the same day instead of at the end of the month.',
        ],
      },
      {
        h: 'Facebook ads for B2B and lead generation',
        p: [
          'Meta also works for B2B when the offer is clear and the follow-up is fast. We run lead forms, WhatsApp campaigns and landing page traffic, and we track which leads become meetings and clients, not just how many forms came in. Two of the case studies below are B2B companies.',
        ],
      },
    ],
    cases: ['simonetta', 'nakiki', 'cavego', 'shallpass'],
    blog: [BLOG.andromeda, BLOG.roas],
    faq: [
      { q: 'Is a Facebook ads agency the same as a Meta ads agency?', a: 'Yes. Meta is the company behind Facebook, Instagram, Messenger and WhatsApp, and all of their ads run from the same Ads Manager. When we say Meta Ads we mean Facebook and Instagram campaigns, plus WhatsApp when the business sells through conversations.' },
      { q: 'Do you make the ad creative too?', a: 'Yes. Creative is part of the service, because on Meta it decides who sees the ad. Our team makes statics, short videos and UGC-style pieces every week. We use AI tools for speed and variants, while the ideas, the judgment and the final review come from people.' },
      { q: 'Should we use Advantage+ campaigns?', a: 'It depends on your catalog, your budget and how many purchases the account gets each week. Advantage+ shopping campaigns often work well for stores with steady sales. With low volume or a narrow audience, a manual setup gives more control. We test before moving all the budget.' },
      { q: 'Why do Meta results differ from our store numbers?', a: 'Meta counts a sale if someone saw or clicked an ad within its attribution window, even when Google or an email also played a part. That is why our reports start from store orders, then use Meta data to decide which ads and audiences deserve more budget.' },
      { q: 'Do you run Facebook ads for B2B companies?', a: 'Yes. For B2B we use lead forms, WhatsApp and landing pages, and we follow each lead through to a meeting or a closed client. The case studies for Cavego and Shall Pass on this page show what that looks like, measured in sign-ups and booked calls.' },
    ],
  },
  {
    slug: 'ai-marketing-agency',
    es: 'agencia-marketing-ia',
    name: 'AI marketing',
    title: 'AI Marketing Agency With People Making the Calls',
    description: 'An AI marketing agency that uses its own tool, Worker Brain, to watch ad accounts every day, while people decide strategy, creative and budget.',
    h1: 'AI marketing agency with its own analysis tool',
    pill: 'AI marketing',
    lead: 'Worker uses AI where it saves time or catches problems a person would miss, and keeps people in charge of strategy, creative ideas and budget decisions. The center of it is Worker Brain, an analysis tool we built and use on every client account.',
    sections: [
      {
        h: 'What Worker Brain does',
        p: [
          'Brain connects to nine channels, including Meta, Google, the store and the email platform, and checks the numbers around the clock. It has 66 alert types, from a sudden jump in spend to a product page that stopped converting, and it calculates real profit per product after ad costs.',
          'The point is not a prettier dashboard. It is that our team starts each day knowing what changed overnight, and fixes problems the same day instead of finding them in a monthly report.',
        ],
      },
      {
        h: 'Where AI helps, and where it does not',
        list: [
          'Monitoring: AI reads every account every day and flags what needs a human look.',
          'Analysis: it groups search terms, compares creative performance and spots trends across channels faster than a spreadsheet.',
          'Creative production: it speeds up variants, resizes and first drafts, so the team can test more ideas each week.',
          'Strategy: stays with people. Which product to push, what offer to run and how much to spend are decisions we make with you.',
          'Final review: every ad, email and report is checked by a person before it goes out.',
        ],
      },
      {
        h: 'AI inside the ad platforms',
        p: [
          'Meta and Google now run much of the delivery with their own machine learning: Advantage+ on Meta, Performance Max and smart bidding on Google. These systems work well when they get clean conversion data and enough variety in creative and products. A large part of our job is feeding them that: fixing tracking, sending conversion values, improving the product feed and producing different creative ideas.',
          'We also test newer formats, such as ads inside ChatGPT, with a controlled budget before recommending them to a client.',
        ],
      },
      {
        h: 'Brain on its own',
        p: [
          'Worker Brain comes included for agency clients. Companies with an in-house team can also hire Brain without the agency service, so their own marketers get the daily alerts and the profit view while keeping control of the accounts.',
        ],
      },
      {
        h: 'What does not change',
        p: [
          'Results are still measured against store orders or CRM records. AI makes the work faster and catches more, but it does not decide whether a campaign worked. Sales do.',
        ],
      },
    ],
    cases: ['stromberg', 'valker', 'simonetta', 'shallpass'],
    blog: [BLOG.andromeda],
    faq: [
      { q: 'What makes Worker an AI marketing agency?', a: 'We built our own analysis tool, Worker Brain, and use it on every account. It connects to nine channels, checks them around the clock and sends alerts when something changes. Our team also uses AI for creative variants and analysis, with people reviewing everything before it goes live.' },
      { q: 'Does AI write and publish our ads?', a: 'No. AI helps with drafts, variants and resizing, which lets us test more ideas each week. The concept, the message and the final approval come from people on our team, and nothing goes live without a human review. Your brand voice stays under human control.' },
      { q: 'Can we use Worker Brain without hiring the agency?', a: 'Yes. Brain is included for agency clients, and it can also be hired on its own by companies that run marketing in-house. Your team gets the daily alerts, the cross-channel view and the profit per product calculation, and keeps full control of the ad accounts.' },
      { q: 'Does AI replace the people on our account?', a: 'No. Brain does the watching and the first pass of analysis, so the people on your account spend their time on decisions: what to test next, which product to push and where budget should go. You talk to a person, and a person signs off on every change.' },
      { q: 'Do you run ads on ChatGPT or other AI platforms?', a: 'We test new placements such as ChatGPT ads with a controlled budget and only recommend them when the results hold up against store or CRM data. For most brands, Meta and Google still carry the bulk of sales, so new channels start as small, measured tests.' },
    ],
  },
  {
    slug: 'performance-marketing-agency',
    es: null,
    name: 'Performance marketing',
    title: 'Performance Marketing Agency Measured on Sales',
    description: 'A performance marketing agency for ecommerce and B2B that runs Meta, Google and email as one plan and measures it on orders, leads and profit.',
    h1: 'Performance marketing agency measured on sales, not clicks',
    pill: 'Performance marketing',
    lead: 'Performance marketing means paying for ads and judging them by what they bring back. We run Meta, Google, email and the landing pages for online stores and B2B companies, and we measure the work on orders, qualified leads and profit, using your own store or CRM as the source.',
    sections: [
      {
        h: 'What we mean by performance',
        p: [
          'Clicks, reach and platform ROAS are easy to grow and easy to report. They are also easy to inflate. A campaign can show a strong ROAS in Meta while store sales stay flat, because Meta, Google and email each claim the same order.',
          'We set targets on numbers the business already trusts: orders and revenue from the store, leads and closed clients from the CRM, and the cost to get each one. Platform metrics are tools for daily decisions, not the result.',
        ],
      },
      {
        h: 'The channels we run',
        list: [
          'Meta Ads: Facebook and Instagram, with new creative every week.',
          'Google Ads: Search, Shopping, Performance Max and the product feed.',
          'TikTok Ads and Mercado Libre Ads when the product and the market fit.',
          'Email and WhatsApp flows that turn first buyers into repeat buyers.',
          'Landing pages and store fixes, because paid traffic only pays if the page converts.',
        ],
      },
      {
        h: 'Breakeven first, then scale',
        p: [
          'Before raising budget, we work out the numbers that tell you whether ads make money: your margin after product, shipping and fees, the breakeven ROAS that follows from it and the cost per customer you can afford. Many accounts look healthy until margin enters the math.',
          'Worker Brain calculates real profit per product, so budget goes to the items that leave money after ad costs, not just the ones with the highest revenue.',
        ],
      },
      {
        h: 'How we decide where the next dollar goes',
        p: [
          'Every week we compare channels on the same base: store or CRM results, cost and trend. Budget moves to what the data supports, and new tests get a fixed slice so they never put the core campaigns at risk. When a channel stops adding sales on top of the others, we cut it back even if its own dashboard still looks good.',
        ],
      },
      {
        h: 'Who we work with',
        p: [
          'Online stores that already sell and want to grow, and B2B companies that win clients online. Some of the case studies below are ecommerce brands measured on orders; others are B2B companies measured on sign-ups and booked calls. The initial audit is free, and you keep it whether you hire us or not.',
        ],
      },
    ],
    cases: ['valker', 'elepants', 'nakiki', 'cavego'],
    blog: [BLOG.roas, BLOG.andromeda],
    faq: [
      { q: 'What does a performance marketing agency do?', a: 'It runs paid channels such as Meta and Google, plus the pieces that make them pay off, like email, landing pages and tracking, and it is judged on business results. For us that means orders, revenue, qualified leads and profit, measured in your store or CRM.' },
      { q: 'Do you work on a pay-for-performance model?', a: 'We do not tie fees to platform-reported revenue, because that number counts the same sale more than once. The scope and fee are agreed after the free audit. What we do commit to is reporting on store and CRM results, so you can judge the work on real numbers.' },
      { q: 'Which metrics will we see in the reports?', a: 'Orders or leads, revenue, cost per acquisition and the trend against the same period before. For stores we add new versus returning customers and profit per product from Worker Brain. Platform ROAS appears as a working metric, never as the main result.' },
      { q: 'What is a breakeven ROAS and why does it matter?', a: 'It is the ROAS at which ad spend exactly covers your margin on the sale. Below it, every order loses money once product, shipping and fees are paid. We calculate it before scaling, so budget targets are set on profit, and our ROAS calculator article shows the math.' },
      { q: 'How fast can a performance campaign scale?', a: 'It depends on margin, stock and how much room the market has. We raise budget in steps while store results hold, and pull back when cost per order climbs past the breakeven point. Fast scaling that loses money is not growth, so we would rather move steadily.' },
    ],
  },
];
