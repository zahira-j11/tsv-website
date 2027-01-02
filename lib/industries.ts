/**
 * Industry pages (/industries/[slug]). Each one is written for in-house
 * marketing teams in that category and pairs the formats that work with the
 * case studies that prove it. Copy here has been approved by Zahira page by
 * page; don't change it without asking.
 *
 * In `results[].body`, the client name is rendered as a link to its case
 * study, so the body starts after the name.
 *
 * Intros, format bodies, the process paragraph, result bodies and FAQ answers
 * render [label](href) links (FAQ schema gets the plain words).
 */

import type { ClipKey } from '@/lib/clips';

export type Extra = { heading: string; paras: string[]; bullets?: string[]; after?: string[] };

export type Industry = {
  slug: string;
  /** Where the page lives, if not /industries/{slug} (formats like street interviews). */
  path?: string;
  /** Short name for links, the footer and breadcrumbs. */
  label: string;
  metaTitle: string;
  metaDescription: string;
  /** H1 is `${headlineStart} more than 300 views.`, unless `headline` is set. */
  headlineStart: string;
  /**
   * A full H1, for pages where "300 views" isn't the pain (paid creative).
   * `[0]` is plain, `[1]` gets the gradient highlight.
   */
  headline?: [string, string];
  intro: string[];
  /** Optional Quick answer shown under the intro (also added to the FAQ schema). */
  quickAnswer?: { q: string; a: string };
  /** Optional prose sections shown straight after the intro, before the formats. */
  lead?: Extra[];
  /** Leave `formats` empty to skip the formats section. */
  formatsHeading: string;
  /** `href` links a format's title to its own page (e.g. /street-interviews). */
  formats: { title: string; body: string; href?: string }[];
  /** Optional client videos, shown after the formats. */
  examples?: { heading: string; intro: string; clips: ClipKey[] };
  /** Optional numbered steps, shown after the formats. Each item is [bold lead, rest]. */
  steps?: { heading: string; items: [string, string][] };
  /** Optional; pages whose steps already cover the process can leave it out. */
  processHeading?: string;
  processBody?: string;
  /** Optional comparison table; the last row (us) is highlighted. Row cells start with the row label. */
  compare?: { heading: string; head: string[]; rows: string[][]; after?: string };
  /** Optional prose sections after the process section. */
  extra?: Extra[];
  resultsHeading: string;
  results: { slug: string; client: string; body: string }[];
  quote?: { text: string; name: string; role: string };
  clientsLine?: string;
  /** Optional "Read the docs" list of [label, href], shown before the FAQs. */
  docsLinks?: [string, string][];
  faqs: { q: string; a: string }[];
  closing: string;
  /** Optional Service schema overrides, for pages that aren't only about short-form video. */
  serviceType?: string;
  areaServedCity?: string;
  /** Optional line under the closing heading, and button label. */
  closingBody?: string;
  closingCta?: string;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'fintech',
    label: 'Fintech and financial services',
    metaTitle: 'Fintech Marketing Agency in London for Social Video',
    metaDescription:
      'London fintech marketing and video agency: organic TikTok, Reels and Shorts plus paid creative for fintech apps and mortgage brands, with compliance sign-off.',
    headlineStart: 'Your fintech brand deserves',
    intro: [
      "Finance is one of the hardest categories to make work on social. People don't wake up wanting to watch a video about mortgages or savings accounts. Every line has to get past compliance. And most financial brands end up posting [polished, careful content](/blog/lo-fi-vs-high-production-video) that nobody stops for.",
      "It doesn't have to be that way. Money is one of the things people are most curious about. They just don't want to hear about it from a logo.",
    ],
    formatsHeading: 'What works for financial brands on short-form',
    formats: [
      { title: 'Street interviews about money.', href: '/street-interviews', body: "Real people answering the questions everyone wonders about: how much they spend, what they earn, whether they've started saving for a house. The brand asks the question and owns the conversation, without making claims." },
      { title: 'Storytime and real-life scenarios.', body: 'Relatable money moments, told by a presenter your audience trusts, that turn an abstract product into something people recognise from their own lives.' },
      { title: 'Creator-led explainers.', body: "Short, plain-English answers to the questions people actually search for. This is the content that keeps getting found months after it's posted." },
      { title: 'Paid creative built to test.', href: '/paid-social-creative', body: 'Paid Social Productions and Remote Creator UGC, made in volume so your performance team can test hooks and scale what wins.' },
    ],
    examples: {
      heading: 'Fintech video examples',
      intro: 'One organic street interview and two paid ads for financial brands.',
      clips: ['habito-cities', 'plum-debate', 'plum-story'],
    },
    steps: {
      heading: 'How a month of fintech content runs',
      items: [
        ['We agree the guardrails first.', 'You send the banned phrases and claims, the disclaimer in the words you need on screen, and what the content must not look like, before we write anything.'],
        ['We pitch the concepts.', 'Questions, scenarios and hooks come in the monthly pitch, and you approve every concept before we shoot.'],
        ['We film.', 'Street interviews happen where working adults and would-be buyers are, not where tourists are. For Remote Creator UGC, creators in our UK network film to the brief we wrote.'],
        ['We edit in-house.', 'Every video carries the disclaimer you need.'],
        ['Compliance signs off.', 'Nothing goes live until your compliance team is happy. A comment on the cut can ask for a disclaimer to be longer or for a line to come out.'],
      ],
    },
    processHeading: 'Built for regulated categories',
    processBody:
      "You approve every concept before we shoot and every edit before it goes live. Disclaimers are written into the brief from the start, not added at the end, and your compliance team's sign-off is part of the process. We've done this for mortgage and money brands, so we know where the lines are and how to make content that's still worth watching inside them.",
    extra: [
      {
        heading: 'Why street interviews work for finance',
        paras: [
          'In a street interview, the brand doesn’t make claims. It asks questions, and members of the public answer in their own words. A stranger can say buying a home feels impossible or that mortgages are confusing. Habito could never open an advert with that, but in a street interview it’s the hook.',
          'About 95% of what we made for Habito was street interviews. Picking one format and sticking with it is what made the account grow. Each video taught the platform who to show the next one to, and the audience started to recognise the series.',
        ],
      },
      {
        heading: 'Lo-fi over clickbait',
        paras: [
          'For a money app, trust matters more than a shocking hook. [Lo-fi videos](/blog/lo-fi-vs-high-production-video) with real people tend to feel more honest than clickbait. They also make compliance review easier, because nobody is making a claim the brand can’t stand behind.',
        ],
      },
    ],
    resultsHeading: 'Results from financial brands',
    results: [
      { slug: 'habito', client: 'Habito', body: "a digital mortgage broker that hadn't posted on social for over a year. Street interviews about buying a home took it to 25 million organic views in 8 months with zero ad spend, and average views per video from about 1,000 to 156,000." },
      { slug: 'plum', client: 'Plum', body: "an AI-powered money app. We're its paid social creative partner, producing Paid Social Productions and Remote Creator UGC so its performance team can test new formats at speed." },
    ],
    quote: {
      text: 'TSV have taken our organic TikTok to 25 million views in just eight months with zero ad spend.',
      name: 'Lucinda Mistretta',
      role: 'Digital Marketing Manager, Habito',
    },
    clientsLine: "Financial brands we've worked with include Habito, Plum and Freetrade.",
    docsLinks: [
      ['Regulated brands', '/docs/regulated-brands'],
      ['Habito case study', '/case-studies/habito'],
      ['Plum case study', '/case-studies/plum'],
      ['Street interviews', '/street-interviews'],
      ['Paid social creative', '/paid-social-creative'],
      ['UGC agency', '/ugc-agency'],
      ['Usage rights', '/docs/ugc-usage-rights'],
      ['Partnership ads', '/docs/partnership-ads'],
      ['The best fintech marketing agencies in the UK', '/blog/best-fintech-social-media-agencies-uk'],
      ['The best financial services marketing agencies in the UK', '/blog/best-financial-services-marketing-agencies-uk'],
    ],
    faqs: [
      { q: 'Can short-form content work for regulated financial brands?', a: 'Yes. Habito, a mortgage broker, reached 25 million organic views in 8 months. The key is formats that create interest without making claims, like street interviews, with compliance sign-off built into every brief.' },
      { q: 'How do you handle compliance?', a: 'Disclaimers go into the brief from the start, you approve concepts before filming and edits before posting, and nothing goes live until your compliance team is happy.' },
      { q: 'What formats work best for fintech on TikTok?', a: 'Street interviews about money, relatable storytime scenarios and plain-English explainers tend to perform best organically. For paid, a pipeline of [Paid Social Productions](/paid-social-creative) and [Remote Creator UGC](/ugc-agency) lets you test and scale.' },
      { q: 'Can you do organic and paid together?', a: 'Yes. Habito is organic, Plum is paid creative, and many brands use us for both.' },
      { q: 'Do you run media buying for fintech apps?', a: 'No. We make the creative, and your team or media agency runs the spend, the way Plum’s performance team does. If you need paid media as well, our list of [fintech marketing agencies](/blog/best-fintech-social-media-agencies-uk) includes paid media specialists.' },
      { q: 'Are you a social media agency for financial services?', a: 'Yes, for short-form video. We make TikToks, Reels and Shorts for mortgage brands, money apps and other fintechs, and post the organic ones for you. If you need replies and community management, our list of [financial services agencies](/blog/best-fintech-social-media-agencies-uk) includes specialists.' },
      { q: 'What does a fintech content agency do?', a: 'It makes social content a financial brand can stand behind. We plan the concepts, film street interviews or brief creators, edit in-house with your disclaimers, and nothing goes live until your compliance team signs off.' },
      { q: 'Can a mortgage brand use street interviews?', a: 'Yes. The brand asks the questions and the public gives the answers, so the video doesn’t make product claims. The banned phrases, the disclaimer and the questions are agreed before filming.' },
      { q: 'What do you need from our compliance team?', a: 'Banned phrases and claims, the disclaimer in the words you need on screen, and what the content must not look like. Send them at onboarding, before we write anything.' },
      { q: 'How long until fintech content shows results?', a: 'The first three months are for testing. For [Habito](/case-studies/habito), average views per video went from about 1,000 to 156,000 over 8 months, and the account reached 25 million organic views in that time.' },
      { q: 'Who owns the content you make?', a: 'You get perpetual usage rights, including running the videos as ads from your own brand account. Spark Ads, whitelisting and partnership ads run under the creator’s name, so they need a separate written agreement and the creator’s authorisation.' },
      { q: 'How much does fintech content cost?', a: 'It’s a monthly retainer, scoped to your goals, formats and how much content you need. The initial term is 3 months, then it rolls with 30 days’ notice. We don’t publish a per-video rate. You get a proposal after a discovery call.' },
    ],
    closing: 'Your fintech brand deserves more than 300 views.',
  },
  {
    slug: 'education',
    label: 'Education and student brands',
    metaTitle: 'Student Marketing Agency for TikTok, Reels and Shorts',
    metaDescription:
      'Student marketing agency in London: TikTok, Reels and Shorts that students watch and share, from street interviews to results-day content.',
    headlineStart: 'Your student brand deserves',
    intro: [
      'Students are the hardest audience to fake it with. [They spot an ad in under a second](/blog/ugc-ads-that-dont-look-like-ads), they live on TikTok, and they trust each other far more than any brand. Most education and student brands post content that looks like a prospectus, and it gets scrolled straight past.',
      'The brands that win with students make content students would make themselves, about the things they actually talk about.',
    ],
    formatsHeading: 'What works for reaching students on short-form',
    formats: [
      { title: 'Street interviews with students.', href: '/street-interviews', body: 'Real students answering questions about uni life, money, choosing a course and everything in between. The answers are relatable, the comments fill up, and the brand owns the conversation.' },
      { title: 'Useful content they send to friends.', body: 'Lists and guides that solve a real problem. For one edtech client, a results-day list of every place giving away free food reached nearly a million views and [28,000 shares](/blog/shares-beat-views).' },
      { title: 'Moments in the student calendar.', body: 'Results day, clearing, freshers and exam season are when students are searching and sharing most. [We plan around them](/blog/how-to-market-to-university-students).' },
      { title: 'Presenters students relate to.', body: 'People from our network who look and sound like your audience, so the content feels like it came from a peer, not a brand.' },
    ],
    steps: {
      heading: 'How a month of student content runs',
      items: [
        ['We pitch around the student year.', 'Concepts come ahead of the big moments, so you approve them before the day, not after.'],
        ['We cast presenters students relate to.', 'People from our network of 500+ vetted UK creators who look and sound like your audience. For a recurring series we keep the same face.'],
        ['We film where students are.', 'Usually outside universities or wherever students actually spend time, because a street full of tourists won’t give you student answers.'],
        ['We edit in-house.', 'You approve every edit before it goes live.'],
        ['We read the month and plan the next.', 'Shares, saves and comments tell us what to make more of.'],
      ],
    },
    processHeading: 'Built around the student year',
    processBody:
      'We plan each month around what students are going through, cast presenters your audience will relate to, and turn round content fast enough to catch the big moments. You approve every concept before we shoot and every edit before it goes live.',
    extra: [
      {
        heading: 'The student year',
        paras: [
          'Students’ attention follows a calendar. The big moments are when they’re searching, posting and sharing most:',
        ],
        bullets: [
          '**Results day and Clearing (August):** next year’s first-years are choosing, panicking and celebrating.',
          '**Freshers (September and October):** a new city, new friends and a lot of first times.',
          '**The start of each term:** the student loan lands, and “how do I make this last?” follows soon after.',
          '**The house hunt:** many students start looking for next year’s house well before the summer.',
          '**Exam season (May and June):** revision, stress and a lot of procrastinating.',
        ],
        after: ['A results-day video posted a week late is a video about last week.'],
      },
      {
        heading: 'What to measure',
        paras: ['Views tell you about reach. For student content, these tell you more:'],
        bullets: [
          '**Shares and saves:** whether students think it’s worth sending or keeping.',
          '**Watched full video rate:** under 10% is a red flag, over 20% is a strong signal, and 30% or more is the sweet spot.',
          '**Comments:** whether students are joining in, tagging friends and arguing about the answer.',
          '**Downloads or sign-ups over a month, not per video:** organic content builds an audience over weeks, so judge it over weeks.',
        ],
      },
    ],
    resultsHeading: 'Results from student brands',
    results: [
      { slug: 'uni-compare', client: 'Uni Compare', body: 'a UK university comparison platform. Street interviews and scripted skits about choosing a university passed 1 million views in the first 8 weeks, took average views per video from under 1,000 to 83,000, and contributed to a significant rise in app downloads.' },
      { slug: 'talab', client: 'TALAB', body: 'a student concierge app that came to us at launch with no audience. Street interviews about student life reached 1 million views in the first 5 weeks and helped it grow to 6,000 users.' },
    ],
    quote: {
      text: "The Social Vision have helped us go viral multiple times without us having to lift a finger. They've helped us generate over 1 Million views amongst students.",
      name: 'Mandy Sangha',
      role: 'Marketing Manager, Applicaa',
    },
    clientsLine: "Education and student brands we've worked with include Uni Compare, Applicaa, Blackbullion, TALAB and The Student Room.",
    docsLinks: [
      ['How to market to university students on TikTok', '/blog/how-to-market-to-university-students'],
      ['Why shares beat views', '/blog/shares-beat-views'],
      ['Street interviews', '/street-interviews'],
      ['How a street interview shoot works', '/blog/how-a-street-interview-shoot-works'],
      ['Social content without a founder on camera', '/blog/social-content-without-founder-on-camera'],
      ['Uni Compare case study', '/case-studies/uni-compare'],
      ['TALAB case study', '/case-studies/talab'],
      ['Student marketing campaigns that work', '/blog/student-marketing-campaigns'],
      ['How to hire a Gen Z marketing agency', '/blog/how-to-hire-a-gen-z-marketing-agency'],
      ['The best student marketing agencies in the UK', '/blog/best-student-marketing-agencies-uk'],
      ['The best Gen Z marketing agencies in the UK', '/blog/best-gen-z-marketing-agencies-uk'],
    ],
    faqs: [
      { q: 'What content works best for reaching students on TikTok?', a: 'Street interviews with students, useful lists and guides they want to share with friends, and content timed to moments like results day, clearing and freshers.' },
      { q: 'How do you make content students trust?', a: 'Students trust people more than brands, so we put relatable presenters on camera and talk about what students actually talk about, with the brand as the context rather than the message.' },
      { q: 'What results have you had with student brands?', a: 'Uni Compare passed 1 million views in its first 8 weeks, and TALAB went from launch with no audience to 6,000 users.' },
      { q: 'Can you work alongside our in-house marketing team?', a: 'Yes. We can run everything, or handle creators and production while your team leads strategy.' },
      { q: 'What does a student marketing agency do?', a: 'It makes content that reaches students where they spend their time. We plan around the student year, cast presenters your audience relates to, film street interviews and useful guides, and edit for TikTok, Instagram and YouTube.' },
      { q: 'When is the best time to market to students?', a: 'The biggest moments are results day and Clearing in August, freshers in September and October, and the start of each term when the student loan lands. Plan concepts ahead so they’re approved before the day.' },
      { q: 'Why do list videos work so well with students?', a: 'The longer the list, the more students see their own university in it, and the more they tag their friends. For an edtech client, turning a “top 3 universities” video into a “top 40” took it from about 6,000 views to 10 million.' },
      { q: 'Do you need famous creators to reach students?', a: 'No. Students respond to people who look like them. We cast presenters and creators from our network of 500+ vetted UK creators to match your audience.' },
      { q: 'Do you work with universities?', a: 'No. We make content for brands that want to reach students, like apps, edtech platforms and student services, rather than for universities themselves.' },
      { q: 'How much does student content cost?', a: 'It’s a monthly retainer, scoped to your goals, formats and how much content you need. The initial term is 3 months, then it rolls with 30 days’ notice. We don’t publish a per-video rate. You get a proposal after a discovery call.' },
    ],
    closing: 'Your student brand deserves more than 300 views.',
  },
  {
    slug: 'apps',
    label: 'Consumer apps',
    metaTitle: 'Short-Form Content Agency for Consumer Apps | The Social Vision',
    metaDescription:
      'Short-form content for app marketing teams: organic TikTok, Reels and Shorts that build an audience, plus paid creative in volume for performance.',
    headlineStart: 'Your app deserves',
    intro: [
      'Getting someone to download an app from a short video is a big ask. They have to stop scrolling, understand what the app does, believe it’s for them and care enough to leave TikTok. Most app content fails at the first step, because it opens on a screen recording and a logo.',
      'The apps that grow on short-form lead with the problem the app solves, [put a real person on camera](/blog/ai-generated-video-tiktok), and [test hooks relentlessly](/blog/paid-social-creative-refresh).',
    ],
    formatsHeading: 'What works for apps on short-form',
    formats: [
      { title: 'Problem-first storytelling.', body: 'Open on the moment your user feels the problem, not on the app. The product shows up as the answer.' },
      { title: 'Remote Creator UGC.', body: 'Creators from our network using the app the way your users do, [filmed to feel native to the feed](/blog/ugc-ads-that-dont-look-like-ads).' },
      { title: 'Street interviews.', href: '/street-interviews', body: 'Real people talking about the thing your app solves, which builds an audience around the topic, not just the product.' },
      { title: 'Paid creative in volume.', href: '/paid-social-creative', body: 'Paid Social Productions and Remote Creator UGC with at least two hook variations per piece, so your performance team always has something new to test.' },
    ],
    steps: {
      heading: 'How a winning video moves from organic to paid',
      items: [
        ['Pick on shares and watch time, not views.', 'A video people [share](/blog/shares-beat-views) is a stronger signal than one that got lucky in the feed.'],
        ['Make variations.', 'We cut at least two hook variations per piece, so one concept becomes several tests.'],
        ['Run it from your brand account.', 'Your team or your media agency runs the campaign and controls the spend. We make the creative.'],
        ['Feed the results back.', 'What wins in paid tells us what to make more of in organic next month.'],
      ],
    },
    processHeading: 'Organic and paid working together',
    processBody:
      'Organic content builds the audience and tells you which messages land. Paid creative takes the winners and scales them. We run both, so what we learn on one side feeds the other. You approve every concept before we shoot and every edit before it goes live.',
    extra: [
      {
        heading: 'Launching an app with no audience',
        paras: [
          'TALAB is a student concierge app that came to us right at the point of launch. With no existing audience and a brand new product, it needed content that could build awareness fast and turn that attention into app downloads.',
          'We hit the streets from day one, with content built around the topics its audience genuinely cared about, not the app. [TALAB](/case-studies/talab) grew from a brand new app with no social presence to 6,000 users, with 1 million views in the first 5 weeks.',
          'Start with the hard sell and nobody shares it, so nobody new sees it. Start with content people want, and by the time the brand steps forward there’s an audience listening.',
        ],
      },
      {
        heading: 'Settle usage rights first',
        paras: [
          'None of this works if the rights don’t allow it. Every video comes with perpetual usage rights, including paid use from your own brand account, so you can put ad spend behind any of it.',
          'The exception is an ad that runs under the creator’s name or handle: a TikTok Spark Ad from the creator’s own post, whitelisting through the creator’s account, or a Meta partnership ad. Those need a separate written agreement and the creator’s authorisation, because the name and the account are theirs.',
        ],
      },
    ],
    resultsHeading: 'Results from apps',
    results: [
      { slug: 'talab', client: 'TALAB', body: 'a student concierge app that came to us at launch with no audience. Organic short-form content drove most of its growth to 6,000 users, with 1 million views in the first 5 weeks.' },
      { slug: 'uni-compare', client: 'Uni Compare', body: 'a university comparison platform. Average views per video went from under 1,000 to 83,000, and the content contributed to a significant rise in app downloads.' },
      { slug: 'plum', client: 'Plum', body: "an AI-powered money app. We're its paid social creative partner, producing Paid Social Productions and Remote Creator UGC so its performance team can test new formats at speed." },
    ],
    quote: {
      text: 'The Social Vision has unlocked a new level of creative production for us. We have been able to test new creatives and styles at speed which has helped us grow our paid social channels significantly.',
      name: 'Georgie Hodgkins-Brown',
      role: 'Performance Marketing Manager, Plum',
    },
    clientsLine: "Apps we've worked with include Plum, TALAB, Uni Compare, Habito and Freetrade.",
    docsLinks: [
      ['Organic vs paid social', '/blog/organic-vs-paid-social'],
      ['The 70/20/10 rule', '/blog/70-20-10-content-rule'],
      ['Why shares beat views', '/blog/shares-beat-views'],
      ['UGC ads that don’t look like ads', '/blog/ugc-ads-that-dont-look-like-ads'],
      ['How often to refresh paid creative', '/blog/paid-social-creative-refresh'],
      ['Usage rights', '/docs/ugc-usage-rights'],
      ['Partnership ads', '/docs/partnership-ads'],
      ['TALAB case study', '/case-studies/talab'],
      ['Uni Compare case study', '/case-studies/uni-compare'],
      ['Plum case study', '/case-studies/plum'],
      ['The best short-form video agencies in the UK', '/blog/best-short-form-video-agencies-uk'],
      ['The best Gen Z marketing agencies in the UK', '/blog/best-gen-z-marketing-agencies-uk'],
      ['The best app marketing agencies in the UK', '/blog/best-app-marketing-agencies-uk'],
      ['TikTok agency', '/tiktok-agency'],
    ],
    faqs: [
      { q: 'Are you an app marketing agency?', a: 'We’re the content side of app marketing. We plan, film and edit the TikToks, Reels, Shorts and ads that bring people to your app. We don’t do app store optimisation or run the ad spend. Our list of [the best app marketing agencies in the UK](/blog/best-app-marketing-agencies-uk) covers agencies that do.' },
      { q: 'Can short-form content drive app downloads?', a: 'Yes. TALAB grew from launch to 6,000 users with organic short-form content driving most of that growth, and Uni Compare saw a significant rise in app downloads.' },
      { q: 'Should we focus on organic or paid creative?', a: '[They work best together](/blog/organic-vs-paid-social): organic builds an audience and shows which messages land, and paid scales the winners. We can do either or both.' },
      { q: 'How many ad variations do you produce?', a: 'Every paid piece comes with at least two hook variations, so your team can test from day one.' },
      { q: 'Do we need to be on camera?', a: 'No. [We cast creators and presenters](/blog/social-content-without-founder-on-camera) from our network of 500+ vetted UK creators.' },
      { q: 'What does a short-form content agency do for an app?', a: 'It makes the videos that get people to stop, understand the app and download it. We plan the concepts, cast creators and presenters, film and edit in-house, and make paid creative with at least two hooks per piece. Your team or your media agency runs the spend.' },
      { q: 'Should we start with organic or paid social?', a: 'Run both, but let organic lead the creative. Videos that earn shares and watch time organically are the safest ones to put ad spend behind.' },
      { q: 'Can we run our organic TikToks as paid ads?', a: 'Yes, if your usage rights allow it. Content from The Social Vision comes with perpetual usage rights, including ads from your own brand account.' },
      { q: 'Do Spark Ads need the creator’s permission?', a: 'If the Spark Ad runs from the creator’s own post or handle, yes: that needs the creator’s authorisation and a separate written agreement. Ads from your brand account’s own posts don’t.' },
      { q: 'How should we judge organic content for an app?', a: 'On downloads or sign-ups over a month, not per video. Organic content builds an audience over weeks, so judge it over weeks.' },
      { q: 'How much does app content cost?', a: 'It’s a monthly retainer, scoped to your goals, formats and how much content you need. The initial term is 3 months, then it rolls with 30 days’ notice. We don’t publish a per-video rate. You get a proposal after a discovery call.' },
    ],
    closing: 'Your app deserves more than 300 views.',
  },
  {
    slug: 'consumer-brands',
    label: 'Consumer brands',
    metaTitle: 'Social Video Production Agency for Consumer Brands',
    metaDescription:
      'Social video for in-house teams at UK consumer brands: TikTok, Reels and Shorts planned, cast, filmed and edited every month, organic and paid.',
    headlineStart: 'Your consumer brand deserves',
    intro: [
      'Most consumer brand videos open on the product. People recognise an ad in the first half second and scroll past, however good the product is. The videos that get watched open on something the viewer already cares about, with a real person on camera, and bring the product in once there’s a reason to listen.',
      'We’re a social video production agency for in-house marketing teams. We plan, cast, film and edit TikTok, Instagram Reels and YouTube Shorts for your own channels every month, and make the paid creative your performance team tests.',
    ],
    quickAnswer: {
      q: 'What does a social video production agency do for a consumer brand?',
      a: 'It plans, casts, films and edits short videos for your own TikTok, Instagram and YouTube channels and for your ads. At The Social Vision that’s one monthly retainer covering strategy, creators, production, editing, posting and reporting. Your team approves every concept and every edit. Ad spend is separate.',
    },
    formatsHeading: 'What works for consumer brands on short-form',
    formats: [
      { title: 'Street interviews.', href: '/street-interviews', body: 'Real people giving honest answers about the thing your product is for: sleep, food, money, getting ready for a night out. The topic gets the views, and your brand is the one asking.' },
      { title: 'Creator-Led Organic.', body: 'One creator becomes the familiar face of your channel, so [nobody on your team has to be on camera](/blog/social-content-without-founder-on-camera).' },
      { title: 'Organic Social Productions.', body: 'Repeatable series, like game shows and sketches, that give people a reason to come back to your account.' },
      { title: 'Remote Creator UGC.', href: '/ugc-agency', body: 'Creators filming at home with your product, for ads that [don’t look like ads](/blog/ugc-ads-that-dont-look-like-ads).' },
      { title: 'Paid Social Productions.', href: '/paid-social-creative', body: 'Ads we film ourselves with actors and locations, with at least two hook variations per piece.' },
    ],
    examples: {
      heading: 'Social video examples',
      intro: 'Two paid ads and one organic street interview for consumer brands.',
      clips: ['prepkitchen-taste', 'prepkitchen-podcast', 'habito-cities'],
    },
    steps: {
      heading: 'How always-on content runs each month',
      items: [
        ['Strategy call.', 'We agree the month’s goals, launches and seasonal moments with your team.'],
        ['Concepts for approval.', 'You see every concept before anything is filmed, so brand and legal can check it early.'],
        ['Casting and filming.', 'We cast from our network of 500+ vetted UK creators, then film in London or remotely. Creator fees are included.'],
        ['Edit and sign-off.', 'We edit in-house. Nothing goes live until you approve it.'],
        ['Post, report, repeat.', 'We post to your channels and report monthly. [Most of next month](/blog/70-20-10-content-rule) builds on what worked.'],
      ],
    },
    extra: [
      {
        heading: 'It depends what you sell',
        paras: ['The first thing a viewer needs to believe is different in every category, so the opening should be too.'],
        bullets: [
          '**Food and drink:** nobody can taste through a screen. Specific recommendations, recipes and where the product comes from do better than slow-motion close-ups. More in [TikTok for food and drink brands](/blog/tiktok-food-drink-brands).',
          '**Health and wellness:** the barrier is trust. Teach something useful first and bring the product in at the end. More in [how wellness brands build trust on TikTok](/blog/health-wellness-tiktok-strategy).',
          '**Home and lifestyle:** start with the everyday moment the product belongs to, and let people talk about their own habits.',
          '**Money and subscriptions:** ask the question instead of making the claim, with [disclaimers written into the brief](/industries/fintech).',
        ],
      },
      {
        heading: 'Organic and paid from the same team',
        paras: [
          'Organic content shows you which messages people stop for. Paid creative takes those messages and puts them in front of more of the right people. When both come from one team, a video that does well on your channel can become an ad without starting again.',
          'Every video comes with perpetual usage rights, including running it as ads from your own brand account. Ads that run under the creator’s name, such as Spark Ads from their post or Meta partnership ads, need the creator’s authorisation and a separate written agreement.',
        ],
      },
    ],
    resultsHeading: 'Results',
    results: [
      { slug: 'habito', client: 'Habito', body: 'a mortgage broker that hadn’t posted on social for over a year. [Street interviews](/street-interviews) took it to 25 million organic views in 8 months with zero ad spend, and average views per video from about 1,000 to 156,000.' },
      { slug: 'plum', client: 'Plum', body: 'a money app. We’re its dedicated paid social creative partner, so its performance team can test new formats at speed.' },
    ],
    quote: {
      text: 'They have a deep understanding of audience psychology and are able to translate that insight into genuinely engaging content. Their production process is seamless and high-quality.',
      name: 'Amy Young',
      role: 'Performance Marketing Manager, Prep Kitchen',
    },
    clientsLine: 'Consumer brands we’ve worked with include Prep Kitchen, Simba, SuperNutrio, Cannaray, Hey Savi, Plum and Habito.',
    docsLinks: [
      ['What a content retainer includes', '/docs/reference/pricing'],
      ['Social video agency or production company?', '/blog/social-video-production-agency'],
      ['How to choose a short-form content agency', '/blog/how-to-choose-a-short-form-content-agency'],
      ['TikTok agency', '/tiktok-agency'],
      ['Organic vs paid social', '/blog/organic-vs-paid-social'],
      ['Lo-fi vs high production video', '/blog/lo-fi-vs-high-production-video'],
      ['How often to refresh paid creative', '/blog/paid-social-creative-refresh'],
      ['Usage rights', '/docs/ugc-usage-rights'],
      ['The best short-form video agencies in the UK', '/blog/best-short-form-video-agencies-uk'],
      ['The best TikTok agencies in the UK', '/blog/best-tiktok-agencies-uk'],
    ],
    faqs: [
      { q: 'Can you work alongside our in-house social team?', a: 'Yes. Some teams want a full extension of their social team. Others lead the strategy and use us for creators and production. Either way you have a dedicated account manager, a monthly strategy call and a monthly analytics call.' },
      { q: 'Do you make YouTube Shorts for consumer brands?', a: 'Yes. We plan, film and edit every video for TikTok, Instagram Reels and YouTube Shorts.' },
      { q: 'How many videos do we get each month?', a: 'Organic retainers include at least 16 videos a month. The paid minimum depends on the budget. A format needs enough posts before you can tell whether it works.' },
      { q: 'How quickly can we start?', a: 'First content is usually live within 14–21 days of signing.' },
      { q: 'Do you run influencer campaigns or TikTok Shop?', a: 'No. We make content for your own channels and ads. For those services, our list of [the best TikTok agencies in the UK](/blog/best-tiktok-agencies-uk) covers agencies that do.' },
      { q: 'Do you run our ad spend?', a: 'No. We make the creative, and your team or media agency runs it from your own ad accounts.' },
      { q: 'How much does social video cost for a consumer brand?', a: 'It’s a monthly retainer, scoped to your goals, formats and how much content you need. The initial term is 3 months, then it rolls with 30 days’ notice. You get a proposal after a discovery call.' },
    ],
    closing: 'Your brand deserves more than 300 views.',
    serviceType: 'Social video production (TikTok, Instagram Reels, YouTube Shorts)',
  },
  {
    slug: 'street-interviews',
    path: '/street-interviews',
    label: 'Street interviews',
    metaTitle: 'Street Interview Agency in London | The Social Vision',
    metaDescription:
      "We plan, cast, film and edit street interview content for brands in London and across the UK. The format behind Habito's 25 million organic views.",
    headlineStart: '',
    headline: ['Street interview agency for brands that want ', 'more than 300 views'],
    intro: [
      "Street interviews look simple: a presenter, a microphone and a question. That's why so many brands try them and end up with awkward answers, the wrong locations and videos nobody finishes.",
      "The format works when every part is planned: the question, the presenter, the place and the edit. It's the format behind most of our biggest results.",
    ],
    formatsHeading: 'What goes into a street interview that works',
    formats: [
      { title: 'The question.', body: 'It has to be something people genuinely want to answer and others want to hear, connected to your brand without being about your product. We pitch the questions each month and you approve them.' },
      { title: 'The presenter.', body: 'Cast from our network to suit your audience: someone people stop for and open up to.' },
      { title: 'The place and time.', body: '[Different parts of London give very different answers](/blog/street-interview-marketing-uk). We pick locations and times to find the people your brand wants to hear from.' },
      { title: 'Consent and the edit.', body: "Everyone gives consent on camera before they're used. We interview 20 to 25 people per shoot, so only the best answers make the final cut." },
    ],
    examples: {
      heading: 'Street interview examples',
      intro: 'Three street interviews we planned, filmed and edited for clients.',
      clips: ['habito-cities', 'unicompare-list', 'aiapply-quiz'],
    },
    steps: {
      heading: 'How a street interview gets made',
      items: [
        ['We pitch the questions.', 'They’re part of the monthly strategy call, alongside the other concepts, and you approve them.'],
        ['You approve the presenter.', 'We cast from our network to suit your audience, unless your own team wants to be on camera.'],
        ['We pick the place.', 'It’s chosen for who you want to hear from: students near a university, office workers in the city, pet owners at a dog park.'],
        ['We film.', 'Around four hours, with the presenter, a videographer and someone from our team. We talk to 20 to 25 people, and every person hears the consent line and answers it on camera before anything else. A shoot needs a week’s notice.'],
        ['We cut the best answers.', 'A compilation video uses seven to ten answers. You approve every edit before we schedule and post it.'],
      ],
    },
    processHeading: 'How a shoot runs',
    processBody:
      'Each month starts with a strategy call where we pitch the concepts and questions for your approval. We cast the presenter, [film for around four hours](/blog/how-a-street-interview-shoot-works) with a presenter, a videographer and someone from our team, and deliver edits on a rolling basis for you to approve before we schedule and post. First content is usually live within 14 to 21 days of signing.',
    extra: [
      {
        heading: 'Are street interviews staged?',
        paras: [
          'Ours are not. The people you see are members of the public who agreed to stop, and the answers are their own. We write the questions and the presenter asks follow-ups, but nobody is given lines. What we choose is which answers make the cut.',
          'Some videos borrow the street interview look but are scripted from start to finish. For paid, we make those too: scripted street interviews with actors are one of our [Paid Social Productions](/paid-social-creative).',
        ],
      },
      {
        heading: 'Why street interviews work',
        paras: [
          'The question is the hook, and the answers vary from person to person. People also want to hear the end of a conversation. That drives watch time, completion and shares, which short-form algorithms reward. The brand is the context, not the content, so people watch it as entertainment, not an ad.',
          'That’s also why the format suits regulated brands. The brand asks the question rather than making a claim.',
        ],
      },
    ],
    resultsHeading: 'Results from street interviews',
    results: [
      { slug: 'habito', client: 'Habito', body: 'street interviews about buying a home took this digital mortgage broker to 25 million organic views in 8 months with zero ad spend.' },
      { slug: 'uni-compare', client: 'Uni Compare', body: 'street interviews about choosing a university passed 1 million views in the first 8 weeks.' },
      { slug: 'talab', client: 'TALAB', body: 'street interviews about [student life](/industries/education) reached 1 million views in the first 5 weeks and helped the app grow to 6,000 users.' },
    ],
    quote: {
      text: 'The Social Vision played a pivotal role in helping TALAB reach 1 million views within just the first 5 weeks of our collaboration.',
      name: 'Mirkazim Seyidzade',
      role: 'CEO, TALAB',
    },
    clientsLine: "Brands we've made street interviews for include Habito, Uni Compare, TALAB and Blackbullion.",
    docsLinks: [
      ['What is a street interview?', '/docs/formats/street-interviews'],
      ['How to plan a street interview', '/docs/street-interview-planning'],
      ['How a street interview shoot works', '/blog/how-a-street-interview-shoot-works'],
      ['Street interview marketing: the complete guide', '/blog/street-interview-marketing-uk'],
      ['Consent', '/docs/consent'],
      ['Regulated brands', '/docs/regulated-brands'],
      ['Habito case study', '/case-studies/habito'],
      ['The best street interview agencies in the UK', '/blog/best-street-interview-agencies-uk'],
    ],
    faqs: [
      { q: 'How long does a street interview shoot take?', a: 'Usually around four hours for one day, with the presenter, a videographer and someone from our team.' },
      { q: 'Do people need to give consent to be in a street interview?', a: "Yes. We read a consent line to every person at the start and record their answer on camera. Anyone who declines isn't used." },
      { q: 'Where in London do you film street interviews?', a: 'It depends on who you want to hear from. Commuter and office areas like the City or King’s Cross suit most brand briefs; tourist-heavy areas give fewer UK-relevant answers.' },
      { q: 'Do street interviews work for regulated brands?', a: 'Yes. Habito, a mortgage broker, reached 25 million organic views with street interviews. The brand asks the question rather than making claims.' },
      { q: 'What does a street interview agency do?', a: 'It plans, films and edits street interview videos for brands. We write the questions, cast the presenter, choose the location, film, and cut the best answers into short videos for TikTok, Instagram and YouTube.' },
      { q: 'Are street interviews staged?', a: 'Ours are not. The people are members of the public who stop to talk, and their answers are their own. We write the questions, but nobody is given lines.' },
      { q: 'How many people do you interview on a shoot?', a: 'We aim for 20 to 25 people on a typical shoot. A single compilation video uses seven to ten answers.' },
      { q: 'Can you make street interview ads?', a: 'Yes. For paid, we make scripted street interviews with actors as part of our [Paid Social Productions](/paid-social-creative), each with at least two hooks.' },
      { q: 'How much does street interview content cost?', a: 'It’s a monthly retainer, scoped to your goals, formats and how much content you need. The initial term is 3 months, then it rolls with 30 days’ notice. We don’t publish a per-video rate. You get a proposal after a discovery call.' },
      { q: 'How soon will our first street interview be live?', a: 'Usually within 14 to 21 days of signing. Week one is strategy and casting, week two is production, and by week three the first batch is going out.' },
    ],
    closing: 'Your brand deserves more than 300 views.',
  },
  {
    slug: 'paid-social-creative',
    path: '/paid-social-creative',
    label: 'Paid social creative',
    metaTitle: 'Paid Social Creative Agency in London | The Social Vision',
    metaDescription:
      'London paid social creative agency for UK brands. Performance creative and paid social video production for TikTok, Meta and YouTube, two hooks per piece.',
    headlineStart: '',
    headline: ['Paid social creative agency that delivers ads ', 'as fast as your team can test'],
    intro: [
      'Your media buyers can launch a new test in minutes. Getting the next batch of creative usually takes weeks: briefs, finding creators, shoots, edits and rounds of feedback. So the best ideas wait, [winning ads run until they wear out](/blog/paid-social-creative-refresh), and the whole account slows down to the speed of production.',
      "We take creative production off your team's plate and keep a steady pipeline of new ads coming, so testing never has to wait.",
    ],
    quickAnswer: {
      q: 'What does a paid social creative agency do?',
      a: 'A paid social creative agency makes the ads, rather than buying the media. The Social Vision is a paid social creative agency in London: we come up with the concepts, cast, film and edit ads for TikTok, Meta and YouTube every month, with at least two hooks per piece. Your team or your media agency runs the spend.',
    },
    formatsHeading: 'What we make for paid',
    formats: [
      { title: 'Paid Social Productions.', body: 'Higher-production ads built for paid: scripted scenarios, story-led concepts and game-show formats, with strong hooks, clear messaging and polished visuals.' },
      { title: 'Remote Creator UGC.', body: 'Creators from our network film from their own space, so you get new faces and new angles without organising a shoot.' },
      { title: 'YouTube Ads.', body: 'Widescreen ads planned and filmed for YouTube, rather than cropped from a vertical video: sketches, couple vlogs and talking heads, with your product shown on screen.' },
      { title: 'Every piece built to test.', body: 'At least two hook variations per piece. Then we make more of what’s winning: new hooks on winning concepts, new creators on winning scripts.' },
    ],
    examples: {
      heading: 'Paid social ad examples',
      intro: 'Three Paid Social Productions. The UGC ads are on [our UGC agency page](/ugc-agency).',
      clips: ['plum-scripted', 'plum-debate', 'prepkitchen-podcast'],
    },
    steps: {
      heading: 'How a paid ad gets made',
      items: [
        ['We pitch.', 'We read your performance data and brand guidelines, then bring the concepts, the references and two hooks per ad.'],
        ['You approve the copy and the creator.', 'You sign off every concept before we shoot, and you choose who is on screen from a shortlist.'],
        ['We film, or the creator does.', 'For Paid Social Productions we handle the location, the filming and the edit. For Remote Creator UGC, creators in our UK network film raw from their own space, to the brief we wrote.'],
        ['We edit in-house.', 'Each piece goes out with at least two hook variations, plus a square version when you need one.'],
        ['You approve the final ad.', 'Ads are reviewed on Frame.io, where comments point to the exact moment. Your team or your media agency runs the spend, and the next batch builds on what won.'],
      ],
    },
    processHeading: 'A creative pipeline, not a one-off project',
    processBody:
      'We brief from your performance data and brand guidelines, cast from our network of 500+ vetted UK creators, and deliver ads on a rolling basis through the month, ready for TikTok, Meta and YouTube. You approve every concept before we shoot and every edit before it goes live. Your team never has to find, brief or chase a creator.',
    compare: {
      heading: 'Who should make your paid creative?',
      head: ['', 'Who writes concepts and hooks', 'How often new ads arrive', 'Built to test', 'Your team’s time'],
      rows: [
        ['Your own team', 'You', 'When someone has time', 'If you plan for it', 'Most'],
        ['A video production company', 'Usually you', 'Project by project', 'Usually one finished edit', 'Some'],
        ['A UGC platform', 'You', 'When creators deliver', 'Raw clips, you edit', 'Some'],
        ['A performance creative agency like us', 'We do', 'Every month, on a rolling basis', 'At least two hooks per piece', 'You approve twice'],
      ],
      after: 'A production company suits a single campaign film. A performance creative agency suits a team that tests every week and needs new ads to keep coming.',
    },
    extra: [
      {
        heading: 'Paid social creative testing',
        paras: [
          'Creative testing means running different ads to the same audience to find out what makes people stop, watch and buy. It works best when you know what changed between one ad and the next. So we start with two hooks on the same ad, and then change one thing at a time:',
        ],
        bullets: [
          '**The hook:** the first line or the first shot, with the rest of the ad left alone.',
          '**The angle:** a different reason to buy, such as saving money, saving time or trying something new.',
          '**The format:** a debate, a scripted scene, a street interview or a UGC video.',
          '**The person:** a new creator on a script that already works.',
        ],
        after: ['Your team or media agency runs the test and reads the numbers with us. More on [how we test paid creative](/docs/testing-paid-creative), [how many hooks to test](/docs/ugc-hooks) and [what a good hook rate looks like](/blog/hook-rate).'],
      },
      {
        heading: 'Paid social video production, handled',
        paras: [
          'One team looks after the whole job, so there’s no handover between a strategist, a production company and an editor:',
        ],
        bullets: [
          '**Concepts and scripts,** with references, for you to approve.',
          '**Casting** from our network of 500+ vetted UK creators.',
          '**Locations, props and filming** for Paid Social Productions and YouTube Ads. Remote Creator UGC is filmed by creators in their own space.',
          '**Editing** in-house, with your disclaimers and at least two hooks.',
          '**Vertical, square or widescreen,** depending on where the ad will run.',
        ],
      },
      {
        heading: 'How we decide what to make next',
        paras: [
          'The first three months are for testing. A format needs to run at least six to 12 times before you decide it doesn’t work.',
          'When something wins, most of the next batch stays with it, a smaller share iterates on it, and a little is pure testing. That’s [the 70/20/10 rule](/blog/70-20-10-content-rule). The things we change are the hook, the on-screen copy, the design, the format, the creator, and on paid, a harder call to action against a softer one.',
          'For regulated brands, [lo-fi videos](/blog/lo-fi-vs-high-production-video) with real people tend to feel more honest than clickbait. They also make compliance review easier, because nobody is making a claim the brand can’t stand behind. Send your banned phrases and disclaimer lines at onboarding, and nothing goes live until compliance signs off.',
        ],
      },
    ],
    resultsHeading: 'Results from paid creative',
    results: [
      { slug: 'plum', client: 'Plum', body: "an AI-powered money app. We became its dedicated paid social creative partner, producing Paid Social Productions and Remote Creator UGC so its performance team could test new formats and scale winning concepts. That meant three times the creative output, with no creator management on Plum's side." },
    ],
    quote: {
      text: 'The Social Vision has unlocked a new level of creative production for us. We have been able to test new creatives and styles at speed which has helped us grow our paid social channels significantly.',
      name: 'Georgie Hodgkins-Brown',
      role: 'Performance Marketing Manager, Plum',
    },
    clientsLine: "Brands we've made paid creative for include Plum and Prep Kitchen.",
    docsLinks: [
      ['What is a hi-fi ad?', '/docs/formats/hi-fi-ads'],
      ['How many hooks should an ad have?', '/docs/ugc-hooks'],
      ['How we test paid creative', '/docs/testing-paid-creative'],
      ['How to choose a paid social agency', '/blog/how-to-choose-a-paid-social-agency'],
      ['The best paid social agencies in the UK', '/blog/best-paid-social-creative-agencies-uk'],
      ['How often to refresh paid creative', '/blog/paid-social-creative-refresh'],
      ['UGC ads that don’t look like ads', '/blog/ugc-ads-that-dont-look-like-ads'],
      ['Usage rights', '/docs/ugc-usage-rights'],
      ['Partnership ads', '/docs/partnership-ads'],
      ['Regulated brands', '/docs/regulated-brands'],
      ['UGC agency', '/ugc-agency'],
      ['The best UGC agencies in the UK', '/blog/best-ugc-agencies-uk'],
    ],
    faqs: [
      { q: 'How quickly can we get new creative?', a: 'First content goes live within 14 to 21 days of signing. After that, we deliver new ads on a rolling basis every month.' },
      { q: 'How many ad variations do you give us?', a: 'Every piece comes with at least two hook variations, plus square versions when you need them.' },
      { q: "What's the difference between Paid Social Productions and Remote Creator UGC?", a: 'Paid Social Productions are higher-production ads we plan and film, from scripted scenarios to game-show concepts. Remote Creator UGC is filmed by creators from our network in their own space, so [it feels like a recommendation from a real customer](/blog/ugc-ads-that-dont-look-like-ads).' },
      { q: 'Do you run the ads?', a: 'We focus on making the creative. Your performance team or media agency runs the campaigns, and we use the results to shape the next batch.' },
      { q: 'Are you a paid social agency?', a: "We're a paid social creative agency: we make the ads, and your team or your media agency runs the spend. If you want one agency to plan, buy and manage your paid social as well, see [the best paid social agencies in the UK](/blog/best-paid-social-creative-agencies-uk)." },
      { q: 'Do you make YouTube ads?', a: 'Yes. We plan and film YouTube ads in widescreen, rather than cropping a vertical video. We write the hook and script, cast the actors or presenter, then direct, film and edit every ad. Your team or media agency runs the campaign.' },
      { q: 'What is a performance creative agency?', a: 'A performance creative agency makes ads built to be tested, so your performance team always has new creative to run. We plan the concepts, cast and film, edit in-house, and deliver each ad with at least two hooks. Your team or your media agency runs the spend.' },
      { q: 'What is paid social video production?', a: 'Making video ads for TikTok, Instagram and YouTube. Ours come in two shapes: Paid Social Productions, which we plan and film, and Remote Creator UGC, which creators from our UK network film in their own space.' },
      { q: 'How often should you refresh paid social creative?', a: 'Brands spending steadily on Meta and TikTok often need new ads every one to two weeks. The signal to watch is your own results: when performance drops while spend and targeting stay the same, [the creative is usually the reason](/blog/paid-social-creative-refresh).' },
      { q: 'Which platforms do you make ads for?', a: 'TikTok, Instagram and Facebook (Meta), and YouTube. Every piece comes with at least two hooks, plus a square version when you need one for Meta feeds.' },
      { q: 'Who owns the ads you make?', a: 'You get perpetual usage rights, including running the videos as ads from your own brand account. Spark Ads, whitelisting and partnership ads run under the creator’s name, so they need a separate written agreement and the creator’s authorisation.' },
      { q: 'How much does paid social creative cost?', a: 'It’s a monthly retainer, scoped to your goals, formats and how much content you need. The initial term is 3 months, then it rolls with 30 days’ notice. We don’t publish a per-video rate. You get a proposal after a discovery call.' },
      { q: 'Do you work with regulated brands?', a: 'Yes. [Plum](/case-studies/plum), a money app, is our paid example, and every video carries the disclaimer it needs. Send your banned phrases and disclaimer lines at onboarding, and nothing goes live until compliance signs off.' },
    ],
    closing: 'Your performance team deserves ads as fast as it can test.',
  },
  {
    slug: 'social-media-agency-london',
    path: '/social-media-agency-london',
    label: 'London social media agency',
    metaTitle: 'Social Media and Content Agency in London | The Social Vision',
    metaDescription:
      'London social media and content agency for in-house brand teams. We plan, cast, film, edit and post TikTok, Reels and Shorts, organic and paid, every month.',
    headlineStart: '',
    headline: ['London social media and content agency for brands that want ', 'more than 300 views'],
    intro: [
      'The Social Vision is a London social media and content agency. We specialise in short-form video: we plan, cast, film, edit and post TikTok, Instagram Reels and YouTube Shorts content for brands, from organic content that builds an audience to paid creative your performance team can scale.',
      'We work alongside in-house marketing teams, either as a full-service extension of your social team or handling creators and production while your team leads strategy.',
    ],
    quickAnswer: {
      q: 'What does a London social media agency like The Social Vision do?',
      a: 'We run the short-form side of your social media every month: strategy, casting, filming, editing, posting and reporting, on one retainer. Creator fees are included. Ad spend is not.',
    },
    lead: [
      {
        heading: 'What a monthly retainer covers',
        paras: [],
        bullets: [
          'A dedicated account manager',
          'A monthly strategy call and a monthly analytics call',
          'Pre-production, creator sourcing and casting',
          'Filming, in London or remotely with creators from our network of 500+ vetted UK creators',
          'Editing in-house, captions and hashtags',
          'Revisions, with the number of rounds agreed in each brief',
          'Scheduling and organic posting on your channels',
          'Monthly performance reporting',
          'Perpetual usage rights, including running the content as ads from your own brand account',
        ],
        after: ['Not included: ad spend, influencer campaigns and edit-only work.'],
      },
    ],
    formatsHeading: '',
    formats: [],
    steps: {
      heading: 'How a month runs',
      items: [
        ['Strategy call.', 'We agree the goals, formats and content plan for the month with your team.'],
        ['Casting and pre-production.', 'We match creators from our network to the plan and write the scripts or interview questions.'],
        ['Filming.', '[Street interviews](/street-interviews) and productions are filmed in London. [Remote Creator UGC](/ugc-agency) is filmed by creators across the UK to our brief.'],
        ['Edit and approval.', 'We edit in-house. You approve concepts before we shoot and edits before anything goes live.'],
        ['Posting and reporting.', 'We schedule and post, then the analytics call shapes next month’s plan.'],
      ],
    },
    compare: {
      heading: 'Which kind of London agency do you need?',
      head: ['Type of agency', 'What they do', 'Best for'],
      rows: [
        ['Global creative agency', 'Big campaigns, cultural strategy, multi-market work', 'Brands with large campaign budgets'],
        ['Social media management agency', 'Daily posting, community management, moderation', 'Brands that need someone running every channel day to day'],
        ['Influencer marketing agency', 'Paid posts on creators’ own channels', 'Reach through creators’ audiences'],
        ['Short-form social media and content agency (us)', 'Strategy, filming, editing and posting short-form video for your own channels, organic and paid', 'In-house teams that need a steady flow of video that performs'],
      ],
      after: 'We don’t run influencer campaigns. Everything we make lives on your channels and you keep the rights.',
    },
    extra: [
      {
        heading: 'Why work with a London-based agency',
        paras: [
          'We’re based in London and film here most weeks. Street interview shoots happen [across the city](/blog/street-interview-marketing-uk), from commuter areas like the City and King’s Cross to wherever your audience actually is, with 20–25 people on a typical shoot. Being in London means we can shoot at a week’s notice and your team can come along. We also work with brands across the UK, using remote creators where filming in person isn’t needed.',
        ],
      },
      {
        heading: 'Where we film in London',
        paras: ['We choose the location by who you want to hear from:'],
        bullets: [
          '**The City and King’s Cross:** commuters and office workers. Suits most brand briefs.',
          '**Canary Wharf:** finance and careers. A professional crowd who’ll give you an opinion once they stop.',
          '**Shoreditch and Brick Lane:** lifestyle, fashion and food. A younger crowd, and more people stop.',
          '**Waterloo and London Bridge:** commuters of all ages. Good for broad questions about money or lifestyle.',
          '**Covent Garden:** the most people stop here, but it’s mostly tourists, so the answers are less useful for UK-specific questions.',
        ],
        after: [
          'Productions are filmed at locations we pick for each concept. [Remote Creator UGC](/ugc-agency) is filmed by creators at home, anywhere in the UK.',
        ],
      },
    ],
    resultsHeading: 'Results',
    results: [
      { slug: 'habito', client: 'Habito', body: '25M+ organic views in 8 months with zero ad spend' },
      { slug: 'uni-compare', client: 'Uni Compare', body: '1M+ views in the first 8 weeks' },
      { slug: 'talab', client: 'TALAB', body: 'from launch with no audience to 6,000 users' },
      { slug: 'plum', client: 'Plum', body: 'a dedicated paid social creative partner for Paid Social Productions and Remote Creator UGC' },
    ],
    docsLinks: [
      ['What a content retainer includes', '/docs/reference/pricing'],
      ['Street interview content', '/street-interviews'],
      ['Paid social creative', '/paid-social-creative'],
      ['Remote Creator UGC', '/ugc-agency'],
      ['TikTok agency', '/tiktok-agency'],
      ['Social video agency or production company?', '/blog/social-video-production-agency'],
      ['The best social media and content agencies in London', '/blog/best-social-media-agencies-london'],
      ['The best content agencies in London', '/blog/best-content-agencies-london'],
      ['The best short-form video agencies in the UK', '/blog/best-short-form-video-agencies-uk'],
    ],
    faqs: [
      { q: 'Are you a social media agency or a content agency?', a: 'Both. We plan, make and post short-form video for your social channels every month, so we run that part of your social media rather than handing over files.' },
      { q: 'Are you a social-first agency?', a: 'Yes. [Social-first](/blog/social-first-content) means the idea starts with how people watch TikTok, Reels and Shorts, instead of a TV or print campaign cut down to fit. Everything we make is planned, cast and filmed for the feed, whether it’s organic or a paid ad.' },
      { q: 'How much does a social media agency in London cost?', a: 'It depends on volume, formats and whether the content is organic, paid or both. We work on a monthly retainer scoped after a discovery call, with a 3-month initial term and then 30 days’ notice. Ad spend is separate. We don’t publish a rate card.' },
      { q: 'Do you post the content for us?', a: 'Yes. Scheduling and organic posting are included in the retainer, along with monthly performance reporting.' },
      { q: 'Do you only work with London brands?', a: 'No. We’re based in London and film here, and we work with brands across the UK.' },
      { q: 'Where in London do you film?', a: 'It depends on who you want to hear from. Commuter areas like the City and King’s Cross suit most briefs, Canary Wharf suits finance, and Shoreditch suits lifestyle and food. Tourist-heavy areas give fewer UK-relevant answers.' },
      { q: 'How quickly can we start?', a: 'First content is usually live within 14–21 days of signing.' },
      { q: 'Which platforms do you cover?', a: 'TikTok, Instagram and YouTube, in English.' },
      { q: 'Can you work alongside our in-house team?', a: 'Yes. Most of our clients have an in-house marketing team. We can be a full-service extension or handle creators and production while your team leads strategy.' },
      { q: 'Do you run paid ads?', a: 'We make the paid creative. Your team or your media agency runs the ad spend.' },
      { q: 'Do you run influencer campaigns?', a: 'No. We make content with our creators for your own channels.' },
    ],
    closing: 'Your brand deserves more than 300 views.',
    closingBody: 'Tell us where your social is stuck and we’ll show you what we’d change.',
    closingCta: 'Book a discovery call',
    serviceType: 'Social media marketing and short-form video content',
    areaServedCity: 'London',
  },
  {
    slug: 'tiktok-agency',
    path: '/tiktok-agency',
    label: 'TikTok agency',
    metaTitle: 'TikTok Agency in London for UK Brands | The Social Vision',
    metaDescription:
      'London TikTok agency for UK brands. We plan, cast, film, edit and post organic TikTok content every month, and make TikTok ad creative for your team to run.',
    headlineStart: '',
    headline: ['TikTok agency in London for brands that want ', 'more than 300 views'],
    intro: [
      'The Social Vision is a TikTok agency in London for in-house marketing teams. We plan, cast, film, edit and post TikTok content on your own account every month, and make the ads your performance team runs.',
      'If your TikToks keep [stopping at around 300 views](/blog/stuck-on-300-views), it’s usually the first few seconds and the format, not your follower count. That’s the part we fix.',
    ],
    quickAnswer: {
      q: 'What does a TikTok agency do?',
      a: 'It depends on the type. Some make and post content for your own account, some run creator campaigns, some manage a TikTok Shop and some buy ads. The Social Vision does the first: strategy, casting, filming, editing, posting and reporting for your TikTok every month. We also make TikTok ad creative, and your team or media agency runs the spend.',
    },
    formatsHeading: 'What we make for TikTok',
    formats: [
      { title: 'Street interviews.', href: '/street-interviews', body: 'Real people answering one good question. It’s the format that took Habito to 25 million organic views in 8 months.' },
      { title: 'Organic Social Productions.', body: 'Skits, game shows and series filmed for your account, with a format people recognise the next time it comes up.' },
      { title: 'Creator-Led Organic.', body: 'One creator fronts your account, so it has a familiar face and [nobody on your team has to be on camera](/blog/social-content-without-founder-on-camera).' },
      { title: 'TikTok ad creative.', href: '/paid-social-creative', body: 'Paid Social Productions and [Remote Creator UGC](/ugc-agency) with at least two hooks per piece, ready for your team to test.' },
    ],
    examples: {
      heading: 'TikTok video examples',
      intro: 'Two organic street interviews and one paid ad.',
      clips: ['habito-cities', 'unicompare-list', 'plum-scripted'],
    },
    steps: {
      heading: 'How a month on TikTok runs',
      items: [
        ['Strategy call.', 'We agree the goal, the audience and the formats for the month.'],
        ['Concepts and casting.', 'We pitch the ideas with their hooks and match people from our network of 500+ vetted UK creators. You approve both.'],
        ['Filming.', 'Street interviews and productions are filmed in London. Remote creators film from home, anywhere in the UK.'],
        ['Edit and approval.', 'We edit in-house and you sign off every video before it goes live.'],
        ['Posting.', 'We write the captions, schedule and post. Organic retainers start at 16 videos a month.'],
        ['Analytics call.', 'We look at what held attention and what got shared, then [make more of what worked](/blog/70-20-10-content-rule).'],
      ],
    },
    compare: {
      heading: 'Which kind of TikTok agency do you need?',
      head: ['Type of agency', 'What they do', 'Best for'],
      rows: [
        ['Creator or influencer agency', 'Gets creators to post about you on their own accounts', 'Reaching a creator’s audience'],
        ['TikTok Shop agency', 'Runs the shop, affiliates and LIVE selling', 'Selling products inside TikTok'],
        ['TikTok ads agency', 'Buys and manages the ads, and sometimes makes them', 'Teams that want the media run for them'],
        ['TikTok content agency (us)', 'Plans, films, edits and posts on your own account, and makes ad creative', 'In-house teams that want their own TikTok to grow'],
      ],
      after: 'We don’t run influencer campaigns, manage TikTok Shops or buy media. If that’s what you need, our list of [the best TikTok agencies in the UK](/blog/best-tiktok-agencies-uk) covers specialists in each.',
    },
    extra: [
      {
        heading: 'What makes a TikTok travel',
        paras: ['TikTok shows a new video to a small group first and watches what they do. Four things decide whether it goes further:'],
        bullets: [
          '**The hook.** Open on a question, a reaction or something mid-action. Never a logo.',
          '**The watch.** We look at the watched full video rate. Under 10% is a red flag, over 20% is a strong signal, and 30% or more is the sweet spot.',
          '**The share.** If you can’t name the friend someone would send it to, the idea needs more work. [Shares matter more than views](/blog/shares-beat-views).',
          '**The series.** A format needs at least six to 12 posts before you decide it doesn’t work.',
        ],
      },
      {
        heading: 'TikTok ads from what already works',
        paras: [
          'Organic TikTok is the cheapest way to find out what your audience stops for. When a video does well, we make ad versions of it with new hooks, and you have the rights to run them from your own brand account.',
          'Spark Ads from a creator’s own post are different. They run under the creator’s name, so they need a separate written agreement and the creator’s authorisation. More on [organic and paid working together](/blog/organic-vs-paid-social).',
        ],
      },
    ],
    resultsHeading: 'TikTok results',
    results: [
      { slug: 'habito', client: 'Habito', body: '25 million organic views in 8 months with zero ad spend, and average views per video from about 1,000 to 156,000.' },
      { slug: 'uni-compare', client: 'Uni Compare', body: '1 million views in the first 8 weeks, and average views per video from under 1,000 to 83,000.' },
      { slug: 'talab', client: 'TALAB', body: '1 million views in the first 5 weeks, and 6,000 users from a launch with no audience.' },
    ],
    docsLinks: [
      ['Why TikToks get stuck at 300 views', '/blog/stuck-on-300-views'],
      ['How to grow on TikTok with no ad spend', '/blog/organic-tiktok-growth-zero-ad-spend'],
      ['The best TikTok agencies in the UK', '/blog/best-tiktok-agencies-uk'],
      ['TikTok for food and drink brands', '/blog/tiktok-food-drink-brands'],
      ['Reaching students on TikTok', '/blog/how-to-market-to-university-students'],
      ['What the retainer includes', '/docs/reference/pricing'],
      ['London social media agency', '/social-media-agency-london'],
    ],
    faqs: [
      { q: 'Are you a TikTok marketing agency or a TikTok creative agency?', a: 'A bit of both. We run the organic side of your account, from strategy to posting, and we make the creative for your ads. We don’t buy the media.' },
      { q: 'Do you run TikTok ads?', a: 'We make them. Your team or your media agency runs the campaigns and controls the spend. Every paid piece comes with at least two hooks.' },
      { q: 'Do you manage TikTok Shops?', a: 'No. We don’t run shops, affiliates or LIVE selling. See [the TikTok Shop specialists on our list](/blog/best-tiktok-agencies-uk).' },
      { q: 'How many TikToks do you post a month?', a: 'Organic retainers start at 16 videos a month. A format needs enough posts to show whether it works.' },
      { q: 'Do the videos work on Reels and Shorts too?', a: 'Yes. We plan and edit every video for TikTok, Instagram Reels and YouTube Shorts, so one shoot covers all three.' },
      { q: 'Does our team need to be on camera?', a: 'No. We cast presenters and creators from our network of 500+ vetted UK creators.' },
      { q: 'How much does a TikTok agency cost?', a: 'It depends on volume, formats and whether you need organic, paid or both. We work on a monthly retainer with creator fees included, a 3-month initial term and then 30 days’ notice. Ad spend is separate. You get a proposal after a discovery call.' },
      { q: 'How quickly can you start?', a: 'First content is usually live within 14–21 days of signing.' },
      { q: 'Can regulated brands use TikTok?', a: 'Yes. Habito is a mortgage broker and Plum is a money app. Disclaimers go into the brief from the start, and [nothing goes live until your compliance team signs off](/docs/regulated-brands).' },
      { q: 'Do you only work with London brands?', a: 'No. We’re based in London and film here, and we work with brands across the UK.' },
    ],
    closing: "Your TikTok deserves more than 300 views.",
    closingBody: "Send us your account and we’ll show you what we’d change.",
    closingCta: "Book a discovery call",
    serviceType: "TikTok marketing and content production",
    areaServedCity: "London",
  },
  {
    slug: "organic-social-agency",
    path: "/organic-social-agency",
    label: "Organic social agency",
    metaTitle: "Organic Social Media Agency in London | The Social Vision",
    metaDescription:
      "London organic social media agency for UK brands. We plan, cast, film, edit and post organic TikTok, Reels and Shorts every month. No ad spend, just content that grows.",
    headlineStart: "",
    headline: ["Organic social media agency for brands that want ", "more than 300 views"],
    intro: [
      "The Social Vision is an organic social media agency in London. We plan, cast, film, edit and post TikTok, Instagram Reels and YouTube Shorts on your own channels every month, with no ad spend behind them. The content does the work.",
      "Most brands post once or twice a week and wonder why nothing takes off. Organic growth comes from [volume, consistency and formats that earn shares](/blog/organic-tiktok-growth-zero-ad-spend), not from boosting a post and hoping for the best. That’s the part we handle.",
    ],
    quickAnswer: {
      q: "What does an organic social media agency do?",
      a: "It grows your social channels through content, not ads. The Social Vision plans, casts, films, edits and posts at least 16 short-form videos a month on your TikTok, Instagram and YouTube, on one monthly retainer. Creator fees are included. Ad spend is not involved.",
    },
    formatsHeading: "What we make for organic",
    formats: [
      { title: "Street interviews.", href: "/street-interviews", body: "Real people answering one good question. The format that took Habito to 25 million organic views in 8 months with zero ad spend." },
      { title: "Creator-Led Organic.", body: "One creator becomes the familiar face of your channel, so [nobody on your team has to be on camera](/blog/social-content-without-founder-on-camera)." },
      { title: "Organic Social Productions.", body: "Repeatable series, like game shows and sketches, that give people a reason to come back to your account." },
      { title: "Scripted skits and scenarios.", body: "Relatable moments that your audience tags their friends in. The goal is [shares, not just views](/blog/shares-beat-views)." },
    ],
    examples: {
      heading: "Organic content examples",
      intro: "Three organic videos we planned, filmed and posted for clients.",
      clips: ["habito-cities", "unicompare-list", "aiapply-quiz"],
    },
    steps: {
      heading: "How a month of organic content runs",
      items: [
        ["Strategy call.", "We agree the month’s goals, formats and content plan with your team."],
        ["Concepts for approval.", "You see every concept before anything is filmed, including the questions for street interviews and the hooks for each video."],
        ["Casting and filming.", "We cast from our network of 500+ vetted UK creators, then film in London or remotely. Creator fees are included."],
        ["Edit and sign-off.", "We edit in-house. Nothing goes live until you approve it."],
        ["Post, report, repeat.", "We write the captions, schedule and post. The analytics call shapes next month, and [most of it builds on what worked](/blog/70-20-10-content-rule)."],
      ],
    },
    processHeading: "Organic growth is a compounding game",
    processBody:
      "The first three months are for testing. A format needs at least six to 12 posts before you decide it doesn’t work. Once something wins, most of the next batch stays with it, a smaller share iterates, and a little is pure testing. Habito’s street interviews followed this pattern: the same format, refined month after month, took it from about 1,000 views per video to 156,000.",
    compare: {
      heading: "Organic agency, paid agency or both?",
      head: ["", "What it does", "Best for"],
      rows: [
        ["Paid social agency", "Buys media and sometimes makes the ads", "Scaling a proven message fast"],
        ["Influencer agency", "Gets creators to post on their own channels", "Reaching a creator’s audience"],
        ["Organic social media agency (us)", "Plans, films, edits and posts on your own channels, no ad spend", "Building an audience that compounds over time"],
      ],
      after: "Organic and paid work best together. When a video earns shares and watch time organically, it’s the safest thing to put ad spend behind. We also make [paid social creative](/paid-social-creative) if your team needs both.",
    },
    extra: [
      {
        heading: "Why organic content still matters",
        paras: [
          "Paid social gets you in front of people today. Organic content builds an audience that comes back tomorrow. The brands that grow fastest on TikTok do both, but organic is where you learn what your audience actually responds to, before you spend money scaling it.",
          "Every video we make comes with perpetual usage rights, including running it as an ad from your own brand account. So organic content that works can become paid creative without starting again.",
        ],
      },
      {
        heading: "No ad spend, no boosting",
        paras: [
          "We don’t buy media or boost posts. Every view comes from the content itself. That’s a higher bar, and it’s the only way to know whether the content is actually good enough to hold attention on its own.",
          "If you also need paid creative, we make that too. See our [paid social creative](/paid-social-creative) page.",
        ],
      },
    ],
    resultsHeading: "Organic results",
    results: [
      { slug: "habito", client: "Habito", body: "25 million organic views in 8 months with zero ad spend, and average views per video from about 1,000 to 156,000." },
      { slug: "uni-compare", client: "Uni Compare", body: "1 million views in the first 8 weeks, and average views per video from under 1,000 to 83,000." },
      { slug: "talab", client: "TALAB", body: "1 million views in the first 5 weeks, and 6,000 users from a launch with no audience." },
    ],
    quote: {
      text: "TSV have taken our organic TikTok to 25 million views in just eight months with zero ad spend.",
      name: "Lucinda Mistretta",
      role: "Digital Marketing Manager, Habito",
    },
    clientsLine: "Brands we’ve grown organically include Habito, Uni Compare, TALAB and Blackbullion.",
    docsLinks: [
      ["How to grow on TikTok with no ad spend", "/blog/organic-tiktok-growth-zero-ad-spend"],
      ["Why shares beat views", "/blog/shares-beat-views"],
      ["The 70/20/10 rule", "/blog/70-20-10-content-rule"],
      ["Organic vs paid social", "/blog/organic-vs-paid-social"],
      ["TikTok agency", "/tiktok-agency"],
      ["London social media agency", "/social-media-agency-london"],
      ["What a content retainer includes", "/docs/reference/pricing"],
      ["Habito case study", "/case-studies/habito"],
    ],
    faqs: [
      { q: "What is an organic social media agency?", a: "An organic social media agency grows your channels through content, not paid ads. We plan, film, edit and post short-form video on your TikTok, Instagram and YouTube every month." },
      { q: "How many videos do you post a month?", a: "Organic retainers include at least 16 videos a month. A format needs enough posts before you can tell whether it works." },
      { q: "Do you run ad spend?", a: "No. We make the content and post it. Every view is organic. If you also need paid creative, we make that separately." },
      { q: "Can we use organic content as ads later?", a: "Yes. Every video comes with perpetual usage rights, including running it as ads from your own brand account." },
      { q: "How quickly can we start?", a: "First content is usually live within 14 to 21 days of signing." },
      { q: "Does our team need to be on camera?", a: "No. We cast presenters and creators from our network of 500+ vetted UK creators." },
      { q: "How long until organic content shows results?", a: "The first three months are for testing. For Habito, average views per video went from about 1,000 to 156,000 over 8 months." },
      { q: "How much does an organic social media agency cost?", a: "It’s a monthly retainer, scoped to your goals, formats and how much content you need. The initial term is 3 months, then it rolls with 30 days’ notice. You get a proposal after a discovery call." },
      { q: "Do you only work with London brands?", a: "No. We’re based in London and film here, and we work with brands across the UK." },
      { q: "What platforms do you cover?", a: "TikTok, Instagram and YouTube." },
    ],
    closing: "Your brand deserves more than 300 views.",
    closingBody: "No ad spend. No boosting. Just content worth watching.",
    closingCta: "Book a discovery call",
    serviceType: "Organic social media marketing and content production",
  },
  {
    slug: "short-form-video-agency",
    path: "/short-form-video-agency",
    label: "Short-form video agency",
    metaTitle: "Short-Form Video Agency in London | The Social Vision",
    metaDescription:
      "London short-form video agency for UK brands. We plan, cast, film, edit and post TikToks, Reels and Shorts every month, organic and paid, on one retainer.",
    headlineStart: "",
    headline: ["Short-form video agency for brands that want ", "more than 300 views"],
    intro: [
      "The Social Vision is a short-form video agency in London. We plan, cast, film, edit and post TikTok, Instagram Reels and YouTube Shorts for brands every month, organic and paid, on one retainer.",
      "Short-form video is where attention is, but making enough of it to grow is a production problem. Most in-house teams can manage a few posts a week. Keeping up with the pace the platforms reward takes a dedicated team, a network of creators and a process that doesn’t slow down after month one.",
    ],
    quickAnswer: {
      q: "What does a short-form video agency do?",
      a: "It plans, casts, films, edits and posts short videos for your social channels and ads. At The Social Vision that covers TikTok, Instagram Reels and YouTube Shorts, organic and paid, on one monthly retainer. Creator fees are included. Ad spend is separate.",
    },
    formatsHeading: "What we make",
    formats: [
      { title: "Street interviews.", href: "/street-interviews", body: "Real people answering one good question. The format that took Habito to 25 million organic views in 8 months." },
      { title: "Creator-Led Organic.", body: "A creator fronts your channel so it has a familiar face and [nobody on your team has to be on camera](/blog/social-content-without-founder-on-camera)." },
      { title: "Organic Social Productions.", body: "Repeatable series, from game shows to sketches, that give people a reason to come back to your account." },
      { title: "Remote Creator UGC.", href: "/ugc-agency", body: "Creators from our network filming with your product at home, for ads that [don’t look like ads](/blog/ugc-ads-that-dont-look-like-ads)." },
      { title: "Paid Social Productions.", href: "/paid-social-creative", body: "Higher-production ads we plan and film, with at least two hook variations per piece." },
    ],
    examples: {
      heading: "Short-form video examples",
      intro: "Two organic videos and one paid ad.",
      clips: ["habito-cities", "unicompare-list", "plum-scripted"],
    },
    steps: {
      heading: "How a month of short-form video runs",
      items: [
        ["Strategy call.", "We agree the month’s goals, formats and content plan with your team."],
        ["Concepts for approval.", "You see every concept before anything is filmed."],
        ["Casting and filming.", "We cast from our network of 500+ vetted UK creators, then film in London or remotely. Creator fees are included."],
        ["Edit and sign-off.", "We edit in-house. Nothing goes live until you approve it. Paid pieces come with at least two hooks."],
        ["Post, report, repeat.", "We schedule and post the organic content, deliver the paid creative, and the analytics call shapes next month."],
      ],
    },
    processHeading: "Organic and paid from one team",
    processBody:
      "Organic content shows you which messages people stop for. Paid creative takes the winners and puts them in front of more of the right people. When both come from one team, a video that does well on your channel can become an ad without starting again. Every video comes with perpetual usage rights, including running it as ads from your own brand account.",
    compare: {
      heading: "Short-form video agency vs production company",
      head: ["", "What you get", "How often", "Who writes the ideas"],
      rows: [
        ["Video production company", "A finished film or set of videos", "Project by project", "Usually you"],
        ["UGC platform", "Raw creator clips", "When creators deliver", "You"],
        ["Short-form video agency (us)", "Strategy, filming, editing, posting and reporting every month", "Monthly, on a rolling basis", "We do"],
      ],
      after: "A production company suits a brand film or a campaign shoot. A short-form video agency suits a team that needs content every week.",
    },
    extra: [
      {
        heading: "Why short-form video works",
        paras: [
          "Short-form video can put a brand in front of people who have never heard of it. TikTok, Reels and Shorts reward content that holds attention, not content from accounts with the most followers. That means a new brand can reach millions if the first few seconds are good enough.",
          "The catch is volume. The platforms reward consistency, and a format needs at least six to 12 posts before you know whether it works. That’s why most brands that try short-form in-house slow down after a few weeks.",
        ],
      },
    ],
    resultsHeading: "Results",
    results: [
      { slug: "habito", client: "Habito", body: "25 million organic views in 8 months with zero ad spend, and average views per video from about 1,000 to 156,000." },
      { slug: "uni-compare", client: "Uni Compare", body: "1 million views in the first 8 weeks, and average views per video from under 1,000 to 83,000." },
      { slug: "plum", client: "Plum", body: "a dedicated paid social creative partner, producing Paid Social Productions and Remote Creator UGC so its performance team could test and scale." },
    ],
    quote: {
      text: "They have a deep understanding of audience psychology and are able to translate that insight into genuinely engaging content. Their production process is seamless and high-quality.",
      name: "Amy Young",
      role: "Performance Marketing Manager, Prep Kitchen",
    },
    clientsLine: "Brands we make short-form video for include Habito, Plum, Uni Compare, TALAB and Prep Kitchen.",
    docsLinks: [
      ["How to choose a short-form content agency", "/blog/how-to-choose-a-short-form-content-agency"],
      ["Social video agency or production company?", "/blog/social-video-production-agency"],
      ["The best short-form video agencies in the UK", "/blog/best-short-form-video-agencies-uk"],
      ["TikTok agency", "/tiktok-agency"],
      ["London social media agency", "/social-media-agency-london"],
      ["Organic social agency", "/organic-social-agency"],
      ["What a content retainer includes", "/docs/reference/pricing"],
    ],
    faqs: [
      { q: "What is a short-form video agency?", a: "A short-form video agency plans, films, edits and posts short videos for your TikTok, Instagram and YouTube. We handle strategy, creators, production, editing, posting and reporting on one retainer." },
      { q: "How is a short-form video agency different from a production company?", a: "A production company delivers a finished film or set of videos, project by project. We deliver content every month: strategy, filming, editing and posting, so your channels never go quiet." },
      { q: "How many videos do you make a month?", a: "Organic retainers include at least 16 videos a month. Paid creative volume depends on the budget." },
      { q: "Do you cover TikTok, Reels and Shorts?", a: "Yes. Every video is planned and edited for all three platforms." },
      { q: "Do you run ad spend?", a: "No. We make the creative. Your team or your media agency runs the spend." },
      { q: "Does our team need to be on camera?", a: "No. We cast presenters and creators from our network of 500+ vetted UK creators." },
      { q: "How quickly can we start?", a: "First content is usually live within 14 to 21 days of signing." },
      { q: "How much does a short-form video agency cost?", a: "It’s a monthly retainer, scoped to your goals, formats and how much content you need. The initial term is 3 months, then it rolls with 30 days’ notice. You get a proposal after a discovery call." },
      { q: "Are you based in London?", a: "Yes. We film in London and work with brands across the UK, using remote creators where filming in person isn’t needed." },
      { q: "Can you do organic and paid together?", a: "Yes. Organic content shows which messages land, and paid creative scales the winners. We run both on one retainer." },
    ],
    closing: "Your brand deserves more than 300 views.",
    closingBody: "Tell us where your content is stuck and we’ll show you what we’d change.",
    closingCta: "Book a discovery call",
  },
];

export function industryPath(i: Industry): string {
  return i.path ?? `/industries/${i.slug}`;
}

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find(i => i.slug === slug);
}

/** Industry pages that cite a given case study, for links back from it. */
export function industriesFor(caseSlug: string): Industry[] {
  return INDUSTRIES.filter(i => i.results.some(r => r.slug === caseSlug));
}
