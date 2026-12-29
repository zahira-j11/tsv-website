import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BookButton, Page, PageCta, Quote, Section } from '../../PageParts';
import Faqs from '../../Faqs';
import { CaseCard } from '../../CaseCards';
import VideoExamples from '@/components/VideoExamples';
import { clipSchema } from '@/lib/clips';
import { CASES, CASES_PUBLISHED, CASE_MORE, CASE_SEO, CASE_STORY, getCase, testimonialsFor, type CaseStudy } from '@/lib/caseStudies';
import { SITE_URL } from '@/lib/blog';
import { industriesFor, industryPath } from '@/lib/industries';
import { RichText } from '@/components/docs/RichText';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return CASES.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  const url = `${SITE_URL}/case-studies/${c.slug}`;
  const seo = CASE_SEO[c.slug];
  const title = seo?.title ?? `${c.title} | The Social Vision`;
  return {
    title: { absolute: title },
    description: seo?.description ?? c.headline,
    alternates: { canonical: url },
    openGraph: { title: c.title, description: c.headline, url, siteName: 'The Social Vision', type: 'article', images: [{ url: `${SITE_URL}${c.thumb}` }] },
    twitter: { card: 'summary_large_image', title: c.title, description: c.headline },
  };
}

function JsonLd({ c }: { c: CaseStudy }) {
  const url = `${SITE_URL}/case-studies/${c.slug}`;
  const story = CASE_STORY[c.slug];
  const schema: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: c.title,
      description: c.headline,
      url,
      mainEntityOfPage: url,
      datePublished: CASES_PUBLISHED,
      dateModified: story?.updated ?? CASES_PUBLISHED,
      image: `${SITE_URL}${c.thumb}`,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      about: { '@type': 'Organization', name: c.client },
      keywords: [c.format, c.industry, 'short-form content', 'case study'].join(', '),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Case studies', item: `${SITE_URL}/case-studies` },
        { '@type': 'ListItem', position: 3, name: c.client, item: url },
      ],
    },
  ];
  const clips = CASE_MORE[c.slug]?.clips;
  if (clips) schema.push(...clipSchema(clips.keys));
  if (story?.faqs.length) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: story.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();

  const quotes = testimonialsFor(c.client);
  const others = CASES.filter(o => o.slug !== c.slug);
  const industries = industriesFor(c.slug);
  const story = CASE_STORY[c.slug];
  const more = CASE_MORE[c.slug];
  // Some stories have their own "What we made"; it joins the summary rather than repeating the heading
  const made = story?.sections.find(x => x.h === 'What we made');
  const Body = ({ sec }: { sec: NonNullable<typeof made> }) => (
    <>
      {sec.paras?.map(t => <p key={t}><RichText text={t} /></p>)}
      {sec.bullets && <ul>{sec.bullets.map(t => <li key={t}><RichText text={t} /></li>)}</ul>}
      {sec.steps && <ol>{sec.steps.map(t => <li key={t}><RichText text={t} /></li>)}</ol>}
      {sec.after?.map(t => <p key={t}><RichText text={t} /></p>)}
    </>
  );

  return (
    <Page active="cases">
      <JsonLd c={c} />
      <main className="pg-main pg-text">
        <header className="pg-hero">
          <div>
            <a href="/case-studies" className="pg-back">All case studies</a>
            <h1>{c.title}</h1>
            <p>{c.headline}</p>
            <p className="pg-meta">{c.industry} · {c.format}</p>
            <BookButton location={`case_page_${c.slug}_top`} />
          </div>
          <Image data-pic={c.slug} src={c.thumb} alt={`${c.client} short-form content by The Social Vision`} width={1040} height={800} priority sizes="(max-width: 767px) 100vw, 540px" />
        </header>

        <section aria-label="Results" className="pg-stats">
          {c.stats.map(st => <div key={st.label}><b>{st.val}</b><span>{st.label}</span></div>)}
        </section>

        <Section title="The brief"><p>{c.overview}</p></Section>
        <Section title="What we made">
          <p><strong>{c.strategy}</strong></p>
          <p><RichText text={c.modalBody} /></p>
          {made && <Body sec={made} />}
        </Section>

        {more?.clips && (
          <section className="pg-dark" data-clips={more.clips.keys.length}><div>
            <h2>{more.clips.heading}</h2>
            <p>{more.clips.intro}</p>
            <VideoExamples clips={more.clips.keys} />
          </div></section>
        )}

        {story?.sections.filter(x => x !== made).map(sec => <Section key={sec.h} title={sec.h}><Body sec={sec} /></Section>)}

        {quotes.length > 0 && (
          <Section title={`What ${c.client} said`}>
            {quotes.map(t => <Quote key={t.name} text={t.quote} name={t.name} role={t.role} />)}
            <BookButton location={`case_page_${c.slug}_quote`} />
          </Section>
        )}

        {story && story.faqs.length > 0 && (
          <Section title="Quick answers"><Faqs items={story.faqs.map(f => ({ q: f.q, a: f.a }))} /></Section>
        )}

        {more && (
          <Section title="Related reading">
            <ul className="pg-links">{more.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </Section>
        )}

        <section>
          <h2 className="pg-h">More case studies</h2>
          <div className="pg-cases" data-three="true">{others.map(o => <CaseCard key={o.slug} c={o} full />)}</div>
        </section>

        <PageCta title="Your brand deserves more than 300 views." label="Book a discovery call" location={`case_page_${c.slug}`}>
          We&rsquo;re a <a href="/social-media-agency-london">London-based short-form content agency</a>. Tell us where your social is stuck and we&rsquo;ll show you what we&rsquo;d change.
        </PageCta>
        {industries.length > 0 && (
          <p className="pg-after">{industries.map(i => <a key={i.slug} href={industryPath(i)}>{i.label.endsWith('agency') ? `More on our work as a ${i.label}` : `More on our work in ${i.label.toLowerCase()}`}</a>)}</p>
        )}
      </main>
    </Page>
  );
}
