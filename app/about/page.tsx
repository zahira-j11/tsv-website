import type { Metadata } from 'next';
import { BookButton, Page, PageCta, Section } from '../PageParts';
import CaseCards from '../CaseCards';
import { Film } from '../ServicesSection';
import { AUTHORS, SITE_URL, FOUNDER_ID } from '@/lib/blog';

const TITLE = 'About The Social Vision | London Short-Form Content Agency';
const DESCRIPTION =
  'London social media and content agency for short-form video. We plan, cast, film, edit and post TikTok, Reels and Shorts for in-house teams at consumer brands.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/about`, siteName: 'The Social Vision', type: 'website', images: ['/opengraph-image'] },
};

const FACTS = [
  { val: '500M+', label: 'Organic views' },
  { val: '500+',  label: 'Vetted UK creators' },
  { val: '5,000+', label: 'Content pieces' },
  { val: '14–21 days', label: 'From signing to first content live' },
];

const HOW = [
  { title: 'Strategy and creator matching', body: 'We learn your brand, audience and goals, build the content plan, and match creators from our network to it.' },
  { title: 'Production', body: 'We brief, shoot and edit to your brand guidelines. You approve concepts before we shoot and edits before anything goes live.' },
  { title: 'Posting and reporting', body: 'Your first batch is live in week 3. We report on performance and use what works to shape the next month.' },
];

const FORMATS = ['Street interview content', 'Organic social productions', 'Creator-led organic', 'Paid social productions', 'Remote creator UGC'];

const SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${SITE_URL}/about`,
    name: 'About The Social Vision',
    description: DESCRIPTION,
    mainEntity: { '@id': `${SITE_URL}/#organization` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': FOUNDER_ID,
    url: `${SITE_URL}/about`,
    name: AUTHORS.zahira.name,
    jobTitle: AUTHORS.zahira.role,
    image: `${SITE_URL}${AUTHORS.zahira.avatar}`,
    worksFor: { '@id': `${SITE_URL}/#organization` },
    workLocation: { '@type': 'Place', name: 'London, United Kingdom' },
    sameAs: AUTHORS.zahira.sameAs,
  },
];

export default function AboutPage() {
  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <main className="pg-main pg-text">
        <header className="pg-hero">
          <div>
            <h1>We make short-form content that gets brands more than 300 views.</h1>
            <p>
              The Social Vision is a <a href="/social-media-agency-london">London social media and content agency</a> specialising in short-form video. We plan, cast, film, edit and post TikTok, Instagram Reels and YouTube Shorts content for apps and consumer brands, from organic content that builds an audience to paid creative your performance team can scale.
            </p>
            <p>
              We work alongside in-house marketing teams, either as a full-service extension or handling creators and production while your team leads strategy.
            </p>
            <BookButton location="about_top" />
          </div>
          <Film src="/videos/organic-productions-2.mp4" />
        </header>

        <section aria-label="In numbers" className="pg-stats">
          {FACTS.map(f => <div key={f.label}><b>{f.val}</b><span>{f.label}</span></div>)}
        </section>

        <Section title="From signing to content live in three weeks" wide>
          <div className="pg-cards">
            {HOW.map(s => <div key={s.title}><h3>{s.title}</h3><p>{s.body}</p></div>)}
          </div>
        </Section>

        <Section title="Formats"><ul>{FORMATS.map(f => <li key={f}>{f}</li>)}</ul></Section>

        <Section title="Some of the brands we work with" wide><CaseCards /></Section>

        <Section title="Company details">
          <p>The Social Vision Ltd · Registered in England and Wales · Founded 2024 · Based in London, working with brands across the UK.</p>
        </Section>

        <PageCta title="Your brand deserves more than 300 views." label="Book a discovery call" location="about">
          Tell us where your social is stuck and we&rsquo;ll show you what we&rsquo;d change.
        </PageCta>
      </main>
    </Page>
  );
}
