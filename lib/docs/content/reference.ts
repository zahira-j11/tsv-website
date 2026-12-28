import type { DocPage } from '../types';

export const REFERENCE: DocPage[] = [
  {
    slug: 'reference/pricing',
    section: 'reference',
    navLabel: 'What’s included',
    title: 'What does a content retainer include?',
    seoTitle: 'Video content retainer: what’s included | The Social Vision',
    description:
      'One monthly retainer, scoped to your goals, formats and volume. It covers strategy, creators, editing, revisions, posting and reporting. Ad spend is extra.',
    schema: 'Article',
    related: { href: '/case-studies', label: 'Case studies' },
    blocks: [
      {
        type: 'p',
        text: 'We work on a monthly retainer: one flat fee tied to the deliverables, not a day rate. It’s scoped to your goals, formats and content volume. The initial term is 3 months, then it rolls monthly with 30 days’ notice. Ad spend is not included.',
      },
      { type: 'h2', id: 'included', text: 'What the fee covers' },
      {
        type: 'ul',
        items: [
          'A dedicated account manager.',
          'The monthly strategy call and the monthly analytics call.',
          'Pre-production, creator sourcing and casting.',
          'Editing in-house, captions and hashtags.',
          'Revisions are included. The number of rounds is agreed in each brief.',
          'Scheduling and organic posting, and monthly performance reporting.',
          'The creator fees. You are not billed extra for the people on camera. Creator costs being inside the fee is deliberate.',
          'Perpetual usage rights on the content we make, including running it as ads from your own brand account.',
        ],
      },
      { type: 'h2', id: 'not-included', text: 'What is not included' },
      {
        type: 'ul',
        items: [
          'Ad spend. Your team or your media agency runs the campaigns.',
          'Ads under the creator’s name. Creator-handle Spark Ads, whitelisting and partnership ads need a separate written agreement and creator authorisation.',
          'Edit-only work. We don\u2019t offer editing without filming.',
          'Influencer marketing and influencer campaigns. We don\u2019t run them.',
        ],
      },
      { type: 'h2', id: 'volume', text: 'How many videos' },
      {
        type: 'p',
        text: 'Organic retainers include a minimum of 16 videos a month. The paid minimum depends on the budget. Less volume is not something we recommend as a way to try it, because a format needs enough posts to learn anything. The testing period is the 3-month term, not a cheaper first month.',
      },
      {
        type: 'p',
        text: 'After a discovery call we send a proposal and the relevant case studies. Public results live on [case studies](/case-studies). Book a call from the link at the bottom of this page. We do not publish a rate card.',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'How is the retainer priced, and what is the minimum?',
            a: 'It’s a monthly retainer, scoped after a discovery call. The initial term is 3 months, then it rolls with 30 days’ notice. Organic retainers include at least 16 videos a month. The paid minimum depends on the budget. We don’t publish a per-video rate.',
          },
          {
            q: 'Is there a commitment, or can we trial it first?',
            a: 'The initial term is 3 months, which is also the testing period. After that it rolls monthly with 30 days’ notice. We do not offer a shorter trial as a cheaper test.',
          },
        ],
      },
    ],
  },
  {
    slug: 'reference/extra-work',
    section: 'reference',
    navLabel: 'Extra work',
    title: 'Are reshoots included?',
    seoTitle: 'Are UGC reshoots included? | The Social Vision',
    description:
      'If our footage is not good enough, we reshoot at our own cost. A reshoot after a client script change is quoted case by case, like other extra work.',
    schema: 'Article',
    related: { href: '/docs/approvals-and-revisions', label: 'Approvals and revisions' },
    blocks: [
      {
        type: 'p',
        text: 'If our footage is not good enough, we reshoot at our own cost. A reshoot after a client script change is quoted case by case. Revisions are included, and the number of rounds is agreed in each brief. Changing the mix, or other extra work, is quoted per project.',
      },
      { type: 'h2', id: 'on-us', text: 'On us' },
      {
        type: 'ul',
        items: [
          'Notes on a cut you have not approved yet. Revisions are included, and the number of rounds is agreed in each brief.',
          'A reshoot at our own cost when our footage is not good enough.',
          'Reshaping a concept before it is filmed, if the idea is wrong.',
        ],
      },
      { type: 'h2', id: 'extra', text: 'Extra' },
      {
        type: 'ul',
        items: [
          'A reshoot after a client script change. That is quoted case by case.',
          'Changing the mix, or other extra work. That is quoted per project.',
          'Ad spend.',
          'Ads under the creator’s name. Creator-handle Spark Ads, whitelisting and partnership ads need a separate written agreement and creator authorisation.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Are reshoots included?',
            a: 'If our footage is not good enough, we reshoot at our own cost. A reshoot after a client script change is quoted case by case.',
          },
        ],
      },
    ],
  },
  {
    slug: 'reference/glossary',
    section: 'reference',
    navLabel: 'Glossary',
    title: 'Short-form and UGC glossary',
    seoTitle: 'UGC glossary: hook, B-roll, vox pop | The Social Vision',
    description:
      'Plain definitions of hook, UGC, vox pop, hi-fi, retainer and the other words used in these docs, each linking to the page that uses it.',
    schema: 'Article',
    related: { href: '/docs', label: 'Docs home' },
    blocks: [
      {
        type: 'p',
        text: 'Short definitions for the words these docs use. Each one points at the page that goes into it. Nothing here adds a price, a usage term, or a turnaround that is not already on that page.',
      },
      {
        type: 'table',
        headers: ['Word', 'What we mean'],
        rows: [
          ['UGC', 'Lower-fi creator video that feels like a person, not a brand advert. See [UGC](/docs/formats/ugc).'],
          ['Influencer content', 'A creator posting about a brand to their own audience. We don\u2019t do that. UGC is a video our creators make for the client\u2019s own channels or ads. See [UGC](/docs/formats/ugc).'],
          ['Remote creator UGC', 'A creator films from their own space. We brief and we edit. See [UGC](/docs/formats/ugc).'],
          ['Hook', 'The opening that decides if someone stops. We write two per paid asset. See [hooks](/docs/ugc-hooks).'],
          ['B-roll', 'Extra footage of the product, hands or place, cut around the main shot. A required clip count is not published.'],
          ['Vox pop', 'Another name for a [street interview](/docs/formats/street-interviews).'],
          ['Hi-fi ad', 'A higher-production paid video we plan and shoot. See [hi-fi ads](/docs/formats/hi-fi-ads).'],
          ['Scripted interaction', 'A planned scene with dialogue you approve. See [scripted interactions](/docs/formats/scripted-interactions).'],
          ['Retainer', 'A monthly fee, scoped to your goals, formats and content volume. See [what’s included](/docs/reference/pricing).'],
          ['Revisions', 'Included. The number of rounds is agreed in each brief. See [approvals](/docs/approvals-and-revisions).'],
          ['Usage', 'Perpetual usage rights on the content we make, including ads from your own brand account. See [usage rights](/docs/ugc-usage-rights).'],
          ['Creator-handle Spark Ad / partnership ad', 'A paid ad that runs a video we made with our creators under the creator\u2019s name or handle. It needs a separate written agreement and creator authorisation. See [partnership ads](/docs/partnership-ads).'],
          ['Paid social', 'Ads on social platforms such as TikTok, Instagram, Facebook, LinkedIn and YouTube. We make the ads, and your team or media agency runs the spend. See [paid social creative](/paid-social-creative).'],
          ['Performance creative', 'Ads made to be tested, with more than one hook per concept, so a paid account always has new creative to run.'],
          ['Always-on content', 'Content published continuously on a regular schedule, rather than in bursts around campaigns. See [always-on content](/blog/always-on-content).'],
          ['Social-first', 'Made for social platforms from the start, not cut down from another channel. See [social-first content](/blog/social-first-content).'],
          ['70/20/10', 'Mostly what is already working, some iteration, a little that is new. See the [blog post](/blog/70-20-10-content-rule).'],
        ],
      },
    ],
  },
];
