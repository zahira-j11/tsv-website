import type { Metadata } from 'next';
import { BookButton, Compare, Page, PageCta, Quote, Section } from '../PageParts';
import Faqs from '../Faqs';
import { Film } from '../ServicesSection';
import { TESTIMONIALS } from '@/lib/caseStudies';
import { SITE_URL } from '@/lib/blog';
import VideoExamples from '@/components/VideoExamples';
import { clipSchema, getClips, type ClipKey } from '@/lib/clips';

const TITLE = 'UGC Agency UK | London Creators for TikTok, Instagram and YouTube';
const DESCRIPTION =
  'The Social Vision is a UGC agency in the UK, based in London. We brief, cast and edit creator video for TikTok, Instagram and YouTube, on a monthly retainer.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/ugc-agency` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/ugc-agency`, siteName: 'The Social Vision', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const FAQS = [
  {
    q: 'What is a UGC agency?',
    a: 'A UGC agency makes creator video that feels like a person rather than a brand advert. The Social Vision writes the briefs, casts from a UK network of 500+ real people, and edits in-house.',
  },
  {
    q: 'How much does a UGC agency cost in the UK?',
    a: 'It’s a monthly retainer, scoped to your goals, formats and how much content you need. The initial term is 3 months, then it rolls with 30 days’ notice. We don’t publish a per-video rate. You get a proposal after a discovery call.',
  },
  {
    q: 'Are you a UGC agency in London?',
    a: 'Yes. The Social Vision is based in London and works with brands across the UK.',
  },
  {
    q: 'How long until the first videos are live?',
    a: 'First content goes live within 14 to 21 days of signing.',
  },
  {
    q: 'Do you run the ads?',
    a: 'No. We make the creative. Your team or your media agency runs the campaigns, and ad spend is separate.',
  },
  {
    q: 'Do you do influencer marketing?',
    a: 'No. We make UGC and short-form content, not influencer campaigns.',
  },
  {
    q: 'Do you work with brands outside London?',
    a: 'Yes. We’re based in London and work with brands across the UK. Remote creator UGC is filmed by creators in our UK network, so the brand doesn’t need to be in London.',
  },
  {
    q: 'What does a UGC video agency do?',
    a: 'It takes a creator video from idea to finished file: the concept, the brief, finding the creator, feedback, editing and usage rights. Ours also gives you at least two hooks on every paid piece. Your team approves the concept, the creator and the final video.',
  },
  {
    q: 'What’s the difference between a UGC agency and a UGC marketing agency?',
    a: 'Usually nothing, because the names are used for the same thing. The useful question is whether the agency also runs your ads or posts for you. We make UGC and post organic content on your channels, but your team or media agency runs the ads.',
  },
  {
    q: 'Can I join as a creator?',
    a: 'Yes, if you’re in the UK. This page is for brands, so head to our creators page at thesocialvision.co.uk/docs/for-creators, where you’ll find the application form.',
  },
  {
    q: 'Are you a TikTok UGC agency?',
    a: 'We make UGC for TikTok, Instagram Reels and YouTube Shorts. Paid pieces come with at least two hooks, and a square version when you need one, so the same idea can run on TikTok and Meta.',
  },
  {
    q: 'Do you make UGC ads as well as organic UGC?',
    a: 'Yes. Remote Creator UGC is made for paid social: creators film to our brief, we edit in-house, and each ad comes with at least two hooks. For your own channels, Creator-Led Organic puts one recurring creator on your account. Your team or media agency runs the ads.',
  },
  {
    q: 'How many hooks should a UGC ad have?',
    a: 'Two per asset. We pitch both hooks with the concept, so one idea is already two tests.',
  },
  {
    q: 'Who owns the UGC you make?',
    a: 'You get perpetual usage rights, including running the videos as ads from your own brand account. Spark Ads, whitelisting and partnership ads run under the creator’s name, so they need a separate written agreement and the creator’s authorisation.',
  },
  {
    q: 'Do creators keep the product?',
    a: 'Yes. You ship the product to the creator at your cost, and they keep it.',
  },
];

const STEPS = [
  ['We pitch.', 'Your account manager brings the concepts, the references and two hooks per ad.'],
  ['You approve the copy and the creator.', 'We put forward more creators than you need, with profiles and a self-tape, and you choose who is on screen.'],
  ['The creator films.', 'Creators in our UK network film raw from their own space, to the brief we wrote. If the product needs to be on camera, you ship it to them, and they keep it.'],
  ['We edit in-house.', 'Each paid piece goes out with at least two hook variations, plus a square version when you need one.'],
  ['You approve the final video.', 'Paid videos are reviewed on Frame.io, where comments can point at the exact moment. Your team or your media agency then runs the ads.'],
] as const;

const TYPES = [
  ['Testimonials.', 'Someone talks through why they use the product, in their own way.'],
  ['Demos.', 'The product being used, start to finish, so nobody has to imagine it.'],
  ['Problem and solution.', 'Opens on something your audience recognises, then brings in the product.'],
  ['POVs.', 'A moment filmed as if the viewer is in it.'],
  ['Stitches and reactions.', 'A creator responds to something, the way people already do on TikTok.'],
  ['Money and life stories.', 'A personal story with the product as part of it, and your disclaimer on screen if you need one.'],
] as const;

const COMPARE_HEAD = ['', 'Who writes the concept and brief', 'Who finds the creator', 'Who edits', 'Your team’s time'] as const;
const COMPARE = [
  ['Finding creators yourself', 'You', 'You', 'You, or the creator', 'Most'],
  ['A UGC platform', 'You', 'You choose from applicants', 'Usually the creator, or you', 'Some'],
  ['A UGC agency like us', 'We do', 'We shortlist, you approve', 'We do, in-house', 'You approve twice'],
] as const;

const EXAMPLES: ClipKey[] = ['prepkitchen-taste', 'prepkitchen-problem', 'plum-story'];

const plum = TESTIMONIALS.find(t => t.client === 'Plum' && t.role.startsWith('Performance'));

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'UGC Agency UK',
    serviceType: 'UGC and creator video for TikTok, Instagram and YouTube',
    description: DESCRIPTION,
    url: `${SITE_URL}/ugc-agency`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'City', name: 'London' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
  ...clipSchema(EXAMPLES),
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'UGC Agency UK', item: `${SITE_URL}/ugc-agency` },
    ],
  },
];

const LINKS = [
  ['What is UGC?', '/docs/formats/ugc'],
  ['How a retainer runs', '/docs/how-we-work'],
  ['How to brief UGC creators', '/docs/briefing-ugc-creators'],
  ['What the retainer includes', '/docs/reference/pricing'],
  ['Usage rights', '/docs/ugc-usage-rights'],
  ['Hooks, and how many to test', '/docs/ugc-hooks'],
  ['UGC agency or UGC platform?', '/blog/ugc-agency-vs-ugc-platform'],
  ['The best UGC agencies in the UK', '/blog/best-ugc-agencies-uk'],
  ['The best short-form video agencies in the UK', '/blog/best-short-form-video-agencies-uk'],
  ['The best paid social agencies in the UK', '/blog/best-paid-social-creative-agencies-uk'],
  ['Paid social creative', '/paid-social-creative'],
  ['Street interviews', '/street-interviews'],
  ['Questions we get asked', '/docs/faq'],
] as const;

export default function UgcAgencyPage() {
  const [hero] = getClips(['prepkitchen-podcast']);
  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className="pg-main pg-text">
        <header className="pg-hero">
          <div>
            <h1>UGC Agency UK, based in London</h1>
            <p>
              The Social Vision is a UGC agency in the UK, based in London. We plan the concepts, cast real creators from a network of 500+, and edit the videos in-house for TikTok, Instagram and YouTube. You approve the concepts and the casting, then you approve the final video. We do not run your ad spend.
            </p>
            <p>
              UGC here means lower-fi creator video, the kind that feels made by a person rather than a brand. We make UGC and short-form content with our creators. We don&rsquo;t run influencer marketing or influencer campaigns. The longer explanation is on <a href="/docs/formats/ugc">what UGC is</a>.
            </p>
            <BookButton location="ugc_agency_top" />
          </div>
          <Film src={hero.src} poster={hero.poster} />
        </header>

        <Section title="What we make" wide>
          <div className="pg-cards" data-n="4">
            {[
                ['Remote creator UGC', 'Creators in the network film from their own space, to a brief we write after you approve the copy. They send raw footage. We edit.'],
                ['Creator-led organic', 'A recurring face on your own brand channels: TikTok, Instagram and YouTube.'],
                ['Paid social productions', 'Higher-production videos we shoot ourselves, still built with two hooks so your team has something to test.'],
                ['Street interviews', 'A presenter, questions we write, and a location chosen for the people you want to hear from. The service page is separate.'],
              ].map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
          </div>
          <p>
              Street interviews are written up on <a href="/street-interviews">their own page</a>. Paid creative is on <a href="/paid-social-creative">paid social creative</a>.
            </p>
        </Section>

        <section className="pg-dark"><div>
          <h2>UGC video examples</h2>
          <p>Three UGC ads filmed by creators in our network and edited by us.</p>
          <VideoExamples clips={EXAMPLES} />
          <BookButton light location="ugc_agency_examples" />
        </div></section>

        <Section title="Types of UGC video we make">
          <ul>{TYPES.map(([lead, text]) => <li key={lead}><strong>{lead}</strong> {text}</li>)}</ul>
          <p>
              Because creators film in parallel, one month can cover several of these at once, and you find out which one your audience responds to.
            </p>
        </Section>

        <Section title="UGC for TikTok, Instagram and YouTube">
          <p>
              UGC works when it looks like it belongs in the feed it&rsquo;s in. <strong>On TikTok,</strong> that means opening on the problem or the reaction, not the product. <strong>On Instagram and Facebook,</strong> the same video often runs as an ad, so we add a square version when you need one. <strong>On YouTube,</strong> vertical videos run as Shorts, and we film separate <a href="/paid-social-creative">widescreen YouTube ads</a> when a product needs longer to explain.
            </p>
          <p>
              If your ads already look like everyone else&rsquo;s, start with <a href="/blog/ugc-ads-that-dont-look-like-ads">how to make UGC ads that don&rsquo;t look like ads</a>.
            </p>
        </Section>

        <Section title="How a UGC video gets made">
          <ol>{STEPS.map(([lead, text]) => <li key={lead}><strong>{lead}</strong> {text}</li>)}</ol>
        </Section>

        <Section title="UGC agency, UGC platform, or finding creators yourself" wide>
          <Compare head={COMPARE_HEAD} rows={COMPARE} />
          <p>
              A platform suits a team that already has a creative lead writing briefs and wants raw clips cheaply. An agency suits a team that wants finished ads, steadily, without managing creators.
            </p>
        </Section>

        <Section title="How we pick creators">
          <p>
              We cast from 500+ creators across the UK. They&rsquo;re <a href="/blog/ai-generated-video-tiktok">real people, not AI</a>, across ages, accents and backgrounds. For an ongoing brand we build a roster you&rsquo;ve already approved, often 10 to 30 creators, so a new idea doesn&rsquo;t start casting from zero. When a script needs a particular dynamic, such as a couple or two colleagues, we cast for that. We work in English only.
            </p>
        </Section>

        <Section title="Examples">
          <p>
              <a href="/case-studies/plum">Plum</a>, a money app, uses us as its paid social creative partner. The work is Paid Social Productions and Remote Creator UGC, so the performance team can test without managing creators. Creative output went up three times.
            </p>
          {plum && <Quote text={plum.quote} name={plum.name} role={plum.role} />}
          <p>
              Organic examples, if you want the other half of the work, are <a href="/case-studies/habito">Habito</a> (25 million organic views in 8 months, zero ad spend), <a href="/case-studies/uni-compare">Uni Compare</a> (1 million views in the first 8 weeks) and <a href="/case-studies/talab">TALAB</a> (6,000 users, with 1 million views in the first 5 weeks).
            </p>
        </Section>

        <Section title="Who we make UGC for">
          <p>
              Mostly in-house marketing teams that need new videos every month and don&rsquo;t have time to manage creators: <a href="/industries/fintech">fintech and financial services</a>, <a href="/industries/apps">consumer apps</a>, <a href="/industries/education">education and student brands</a>, and <a href="/industries/consumer-brands">consumer brands</a>. For regulated brands, disclaimers go into the brief from the start, and nothing goes live until your compliance team signs off.
            </p>
        </Section>

        <Section title="How pricing works">
          <p>
              The retainer is one monthly fee, scoped to the goal, the formats and the content volume, on a 3-month initial term. After that it rolls monthly, with 30 days’ notice. Strategy, creators, editing, revisions, organic posting and reporting are included. Ad spend is not. Revisions are included, and the number of rounds is agreed in each brief. Organic retainers include a minimum of 16 videos a month. The paid minimum depends on the budget. The content includes perpetual usage rights, including ads from your own brand account. Creator-handle Spark Ads, whitelisting and partnership ads under the creator’s name need the creator’s authorisation. A per-video price is not published.
            </p>
          <p>
              The breakdown is on <a href="/docs/reference/pricing">what the retainer includes</a>. The month itself is on <a href="/docs/how-we-work">how a retainer runs</a>.
            </p>
          <BookButton location="ugc_agency_pricing" />
        </Section>

        <Section title="Quick answers"><Faqs items={FAQS.map(f => ({ q: f.q, a: f.a }))} /></Section>

        <Section title="Read the docs">
          <ul className="pg-links">{LINKS.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </Section>

        <PageCta title="Tell us what you want tested." location="ugc_agency">
          A discovery call covers the formats, the scope and what the first month would look like.
        </PageCta>
      </main>
    </Page>
  );
}
