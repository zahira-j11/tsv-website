import type { Metadata } from 'next';
import { BookButton, Compare, Page, PageCta, Section } from '../PageParts';
import { CaseCard } from '../CaseCards';
import { CASES, CASE_TABLE } from '@/lib/caseStudies';
import { SITE_URL } from '@/lib/blog';

const TITLE = 'Short-Form Content Case Studies | The Social Vision';
const DESCRIPTION =
  'Short-form content case studies: Habito’s 25M views with zero ad spend, Uni Compare’s 1M views in 8 weeks, TALAB’s 6,000 users and Plum’s paid creative.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/case-studies` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/case-studies`, siteName: 'The Social Vision', type: 'website', images: ['/opengraph-image'] },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Case studies',
  url: `${SITE_URL}/case-studies`,
  description: DESCRIPTION,
  publisher: { '@id': `${SITE_URL}/#organization` },
  hasPart: CASES.map(c => ({ '@type': 'Article', headline: c.title, url: `${SITE_URL}/case-studies/${c.slug}` })),
};

export default function CaseStudiesPage() {
  return (
    <Page active="cases">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <main className="pg-main">
        <header className="pg-head pg-text">
          <h1>Brands that got more than 300 views</h1>
          <p>
            What we made and what happened next for apps and consumer brands we work with, from organic street interviews to <a href="/paid-social-creative">paid social creative</a>. The Social Vision is a <a href="/">London-based short-form content agency</a>.
          </p>
          <BookButton location="case_index_top" />
        </header>
        <div className="pg-cases">{CASES.map(c => <CaseCard key={c.slug} c={c} full as="h2" />)}</div>
        <div className="pg-text pg-even"><Section title="Every result, side by side" wide><Compare head={CASE_TABLE.head} rows={CASE_TABLE.rows} /></Section></div>
        <PageCta title="Want results like these?" label="Book a discovery call" location="case_index">
          Tell us where your social is stuck and we&rsquo;ll show you what we&rsquo;d change.
        </PageCta>
      </main>
    </Page>
  );
}
