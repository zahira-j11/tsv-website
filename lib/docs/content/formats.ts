import type { DocPage } from '../types';

export const FORMATS: DocPage[] = [
  {
    slug: 'formats/ugc',
    section: 'formats',
    navLabel: 'UGC-style and remote UGC',
    title: 'What is UGC?',
    seoTitle: 'What is UGC content? | The Social Vision',
    description:
      'UGC here means lower-fi creator video for your own channels or ads. We make UGC and short-form content. We don\u2019t run influencer campaigns.',
    schema: 'Article',
    related: { href: '/ugc-agency', label: 'UGC agency UK' },
    blocks: [
      {
        type: 'p',
        text: 'UGC, user-generated content, is the name we use for lower-fi video that is [not polished like an advert](/blog/ugc-ads-that-dont-look-like-ads). Remote creator UGC is the paid version: we write the strategy and the briefs, creators in our network film, we edit in-house, and you approve the cut. The video is for your channels or your ads.',
      },
      { type: 'h2', id: 'vs-influencer', text: 'UGC and influencer marketing' },
      {
        type: 'p',
        text: 'We make UGC and short-form content with our creators. We don\u2019t run influencer marketing or influencer campaigns. With UGC you are buying the video and the edit, made by one of our creators, for your own channels or your ads. An influencer campaign would mean a creator posting to their own audience. That is not what we do. The people on camera are real. We do not use AI presenters.',
      },
      { type: 'h2', id: 'how-it-is-made', text: 'How a remote UGC video is made' },
      {
        type: 'ul',
        items: [
          'We pitch the concept, the references and two hooks.',
          'You approve the copy and the creator.',
          'The creator films raw, with a tidy background and the light on them.',
          'We edit, and you approve the video before it is used.',
        ],
      },
      {
        type: 'p',
        text: 'Creator-led organic is the cousin of this on the organic side: it should feel like someone made it at home. The site lists that work as creator-led organic. Plum’s paid mix, including remote creator UGC, is the [case study](/case-studies/plum). The buyer overview is [UGC agency UK](/ugc-agency).',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'What is a UGC agency?',
            a: 'A UGC agency makes creator video that feels like a person rather than a brand advert. The Social Vision writes the briefs, casts from a UK network, and edits in-house.',
          },
          {
            q: 'Do you do influencer marketing?',
            a: 'No. We make UGC and short-form content, not influencer campaigns.',
          },
        ],
      },
    ],
  },
  {
    slug: 'formats/street-interviews',
    section: 'formats',
    navLabel: 'Street interviews',
    title: 'What is a street interview?',
    seoTitle: 'What is a street interview? Types, examples and uses',
    description:
      'A street interview is a short video of a presenter asking members of the public a question. The main types, real examples, and why brands use them.',
    schema: 'Article',
    related: { href: '/case-studies/habito', label: 'Habito case study' },
    blocks: [
      {
        type: 'p',
        text: 'A street interview is a short video of a presenter stopping members of the public and asking them a question, then cutting their answers together. In the UK it’s also called a vox pop. The format keeps working on TikTok, Reels and Shorts because the people on screen look like the viewer and the answers are real.',
      },
      {
        type: 'p',
        text: 'We make [street interviews for brands](/street-interviews). We write the questions and the strategy, the presenters come from our network, and you approve who is on camera. We talk to more people than the edit needs, then hand-pick the answers. It’s one of the organic types we make, next to creator-led organic and organic social productions.',
      },
      { type: 'h2', id: 'two-shapes', text: 'The two shapes' },
      {
        type: 'ul',
        items: [
          '**Compilation:** lots of answers to one question, with the best up front. One video usually uses seven to ten people.',
          '**Single answer:** one person’s answer from start to finish, for when the story is in how they think it through.',
        ],
      },
      { type: 'h2', id: 'types', text: 'Common types, with examples' },
      {
        type: 'ul',
        items: [
          '**The knowledge gap:** a question that shows the gap between what people think they know and what they do. “Do you know what APR means?”',
          '**The opinion divide:** a question people genuinely disagree on, so the comments fill up. “Should couples have separate bank accounts?”',
          '**The reveal:** a question, an answer, then something surprising that ties back to what the brand sells. “What would you do with an extra 500 pounds a month?”',
        ],
      },
      {
        type: 'p',
        text: 'More on each, and how to connect them to a brand, is in the [street interview marketing guide](/blog/street-interview-marketing-uk). For ideas to borrow, see [60 street interview questions](/blog/street-interview-questions).',
      },
      { type: 'h2', id: 'are-they-real', text: 'Are street interviews real?' },
      {
        type: 'p',
        text: 'Ours are. The people are members of the public who agreed to stop, and the answers are their own. We write the questions and choose which answers make the cut. Videos that borrow the look but are scripted from start to finish are a different format, [scripted interactions](/docs/formats/scripted-interactions).',
      },
      { type: 'h2', id: 'results', text: 'Results' },
      {
        type: 'p',
        text: 'Habito used street interviews to reach 25 million organic views in 8 months with zero ad spend. Uni Compare passed 1 million views in the first 8 weeks. TALAB reached 1 million views in the first 5 weeks and grew to 6,000 users. Those write-ups are on [case studies](/case-studies). Planning steps are on [how to plan a street interview](/docs/street-interview-planning). The service page is [street interviews](/street-interviews).',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'What is a street interview?',
            a: 'A short video of a presenter asking members of the public a question, with the best answers cut together. In the UK it’s also called a vox pop.',
          },
          {
            q: 'What’s the difference between a street interview and a vox pop?',
            a: 'None in practice. “Vox pop” is the older broadcast name, and “street interview” is what brands and creators call it on social.',
          },
          {
            q: 'Are street interviews staged?',
            a: 'Ours aren’t. The people are members of the public, and their answers are their own. We write the questions and choose the best answers in the edit.',
          },
          {
            q: 'How many people are in one street interview video?',
            a: 'A compilation usually uses seven to ten answers. We speak to 20 to 25 people on a typical shoot.',
          },
          {
            q: 'How long does it take to film a street interview?',
            a: 'Usually around four hours for one shoot day, with the presenter, a videographer and someone from our team.',
          },
        ],
      },
    ],
  },
  {
    slug: 'formats/scripted-interactions',
    section: 'formats',
    navLabel: 'Scripted interactions',
    title: 'What is a scripted interaction?',
    seoTitle: 'What are scripted interactions? | The Social Vision',
    description:
      'A scripted interaction is a planned scene, with dialogue we write and you approve, that still has to feel like something you would watch in a feed.',
    schema: 'Article',
    related: { href: '/case-studies/plum', label: 'Plum case study' },
    blocks: [
      {
        type: 'p',
        text: 'A scripted interaction is a planned scene with dialogue we write and you approve before anyone is briefed. It can be a sketch, a two-person exchange, or a more produced idea. It still has to feel like a social video. If it feels like a television advert, it usually will not hold on TikTok, Reels or Shorts.',
      },
      {
        type: 'p',
        text: 'On the site this sits under organic social productions (organic) and paid social productions (paid). Plum’s paid work includes paid social productions alongside remote creator UGC, written up in the [Plum case study](/case-studies/plum). The words are covered on [scripts vs talking points](/docs/ugc-scripts-vs-talking-points).',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'What are scripted interactions?',
            a: 'Planned scenes with dialogue The Social Vision writes and the client approves, made to feel native to a short-form feed rather than like a television advert.',
          },
        ],
      },
    ],
  },
  {
    slug: 'formats/hi-fi-ads',
    section: 'formats',
    navLabel: 'Hi-fi ads',
    title: 'What is a hi-fi ad?',
    seoTitle: 'What is a hi-fi ad? | The Social Vision',
    description:
      'A hi-fi ad is a higher-production paid video: we handle the location, the crew and the edit, and we still build it with two hooks so it can be tested.',
    schema: 'Article',
    related: { href: '/paid-social-creative', label: 'Paid social creative' },
    blocks: [
      {
        type: 'p',
        text: 'A hi-fi ad is a higher-production paid video. We handle the location, the filming and the edit, rather than asking a creator to shoot it at home. Paid work is there to be tested in more than one shape, so a campaign can hold a debate, a street interview and a UGC video at the same time, not one format on repeat. Each asset is still pitched with two hooks.',
      },
      {
        type: 'p',
        text: 'On the site this is paid social productions, for TikTok, Instagram and YouTube. A square version is available when you need one. The single paid video should still look and feel like an organic post, because a video that looks like a traditional advert is easy to skip. See [paid social creative](/paid-social-creative).',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'What is a hi-fi ad?',
            a: 'A higher-production paid video that The Social Vision plans, films and edits, built with two hooks so it can be tested, and still cut to feel at home in a social feed.',
          },
        ],
      },
    ],
  },
  {
    slug: 'formats/other',
    section: 'formats',
    navLabel: 'Creator-led, trends, explainers',
    title: 'What other short-form formats do you make?',
    seoTitle: 'Creator-led organic content and explainers | The Social Vision',
    description:
      'Besides street interviews and UGC: creator-led organic, organic social productions and paid social productions, with trend-led videos and explainers.',
    schema: 'Article',
    related: { href: '/blog/70-20-10-content-rule', label: 'The 70/20/10 rule' },
    blocks: [
      {
        type: 'p',
        text: 'The formats on the site are [street interview content](/street-interviews), organic social productions and creator-led organic for organic, and paid social productions and remote creator UGC for paid. [Creator-led organic](/blog/social-content-without-founder-on-camera) means a recurring person on your own channels, so the audience can recognise them. Trend-led videos follow a format that is already moving, sent to a creator as a trending brief. Explainers answer a question the audience is already asking, in a voice you have approved.',
      },
      {
        type: 'p',
        text: 'We can rebuild most formats you see in a feed, either as an organic video or as an ad. Organic work tends to stay with a format once it is working, which is the point of the [70/20/10 rule](/blog/70-20-10-content-rule). Paid work does the opposite on purpose: more than one format in the same month, so there is something new to test. Long-form is slower for brand awareness. Short videos are what we make.',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Does long-form work?',
            a: 'Short videos build brand awareness faster. Long-form takes longer to show a return, and it is not what we are set up to lead with.',
          },
        ],
      },
    ],
  },
];
