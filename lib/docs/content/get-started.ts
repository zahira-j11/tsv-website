import type { DocPage } from '../types';

export const GET_STARTED: DocPage[] = [
  {
    slug: '',
    section: 'start',
    navLabel: 'Introduction',
    title: 'What is a short-form content agency?',
    seoTitle: 'What is a short-form content agency? | The Social Vision',
    description:
      'A short-form content agency plans, casts, films, edits and posts TikTok, Reels and Shorts. The Social Vision does that from London, for organic and paid.',
    schema: 'Article',
    related: { href: '/about', label: 'About The Social Vision' },
    blocks: [
      {
        type: 'p',
        text: 'A short-form content agency plans, casts, films, edits and posts videos for TikTok, Instagram Reels and YouTube Shorts. [The Social Vision](/about) is that agency, [based in London](/social-media-agency-london), for [apps](/industries/apps) and [consumer brands](/industries/consumer-brands). We make organic content and paid ad creative.',
      },
      {
        type: 'p',
        text: 'Zahira Jaigirdar is the founder and creative director. Creators come from a network of 500+ people across the UK, and they are [real people, not AI](/blog/ai-generated-video-tiktok). You approve the work twice: the concepts and the casting, then the final video. A full account of the month is on [how a retainer runs](/docs/how-we-work).',
      },
      { type: 'h2', id: 'what-we-make', text: 'What we make' },
      {
        type: 'p',
        text: 'On the site, the organic formats are [street interview content](/street-interviews), organic social productions and creator-led organic. Creator-led organic means a recurring face on your own channels. Paid work is [remote creator UGC](/ugc-agency) and [paid social productions](/paid-social-creative) for TikTok, Instagram and YouTube, plus widescreen [YouTube ads](/paid-social-creative).',
      },
      { type: 'h2', id: 'where-to-go', text: 'Where to go next' },
      {
        type: 'ul',
        items: [
          '[How long until first content is live?](/docs/quickstart) 14–21 days from signing.',
          '[What does a content retainer include?](/docs/reference/pricing) Strategy, creators, editing, posting and reporting in one monthly fee.',
          '[How to brief UGC creators](/docs/briefing-ugc-creators).',
          '[UGC agency UK](/ugc-agency), the overview for buyers comparing agencies.',
          '[How to choose a short-form content agency](/blog/how-to-choose-a-short-form-content-agency).',
          '[Questions we get asked](/docs/faq), in the order prospects actually ask them.',
        ],
      },
      { type: 'directory' },
    ],
  },
  {
    slug: 'quickstart',
    section: 'start',
    navLabel: 'Quickstart',
    title: 'How long until first content is live?',
    seoTitle: 'How long until first content is live? | The Social Vision',
    description:
      'First content goes live within 14–21 days of signing: strategy and creator matching in week 1, production in week 2, the first batch live in week 3.',
    schema: 'HowTo',
    related: { href: '/case-studies/habito', label: 'Habito case study' },
    blocks: [
      {
        type: 'p',
        text: 'First content goes live within 14–21 days of signing. Week 1 is strategy and creator matching, week 2 is production, and week 3 is the first batch live.',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Sign, then onboard',
            text: 'The contract and the onboarding form come first, then a call on goals and what the content should not look like. The first strategy call follows that.',
          },
          {
            title: 'Week 1 to week 3',
            text: 'Strategy and creator matching, then production, then the first batch live, inside 14–21 days of signing.',
          },
        ],
      },
      {
        type: 'p',
        text: 'The month itself is two approvals from you, not a daily chase. That is set out on [how a retainer runs](/docs/how-we-work). The first month is also when we learn your tone and adapt the copy.',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'How soon can we start, and when is the first content live?',
            a: 'First content goes live within 14 to 21 days of signing. Week 1 is strategy and creator matching, week 2 is production, and week 3 is the first batch live.',
          },
        ],
      },
    ],
  },
  {
    slug: 'what-we-need',
    section: 'start',
    navLabel: 'What you need to give us',
    title: 'What do you need from us to start?',
    seoTitle: 'What to send your content agency | The Social Vision',
    description:
      'Two approvals each month: the concepts, and the final videos. At the start we also need guidelines, do-nots, and how you will measure the work.',
    schema: 'Article',
    related: { href: '/docs/briefing-ugc-creators', label: 'How to brief UGC creators' },
    blocks: [
      {
        type: 'p',
        text: 'Each month we need two things from you: approval of the strategy and concepts, and approval of the final videos. You do not have to arrive with a finished creative direction. The most useful brief is what you would not want the content to look like.',
      },
      { type: 'h2', id: 'onboarding', text: 'What we ask for at onboarding' },
      {
        type: 'ul',
        items: [
          'Brand guidelines, logos, and the do’s and don’ts, including phrases you cannot say.',
          'Any brands whose posting you do not want to sound like.',
          'How you will judge the work: the metrics that matter to you.',
          'Analytics logins, so reporting is not a guess.',
          'A shared channel, on Teams or Slack, whichever you already use.',
          'Which days you want posts to go out, if you also post yourselves.',
        ],
      },
      {
        type: 'p',
        text: 'If the category is regulated, send the guardrails at this point: banned phrases, statements you cannot make, and the disclaimer lines. That is covered on [regulated brands](/docs/regulated-brands). Product, if a creator needs it in shot, is covered on [shipping](/docs/shipping-products-to-creators).',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'What do you need from us each month?',
            a: 'Approval of the concepts and casting, and approval of the final videos. A full creative direction at the start is useful, and it is also fine if you mainly know what you do not want.',
          },
        ],
      },
    ],
  },
];
