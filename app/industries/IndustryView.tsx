import type { Metadata } from 'next';
import { BookButton, Compare, Page, PageCta, Quote, Section } from '../PageParts';
import Faqs from '../Faqs';
import { Film } from '../ServicesSection';
import { RichText } from '@/components/docs/RichText';
import { industryPath, type Industry, type Extra } from '@/lib/industries';
import { SITE_URL } from '@/lib/blog';
import VideoExamples from '@/components/VideoExamples';
import { clipSchema, getClips, type ClipKey } from '@/lib/clips';

/** Body copy may carry [label](href) links; schema gets the plain words. */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

/** Page metadata for an industry or format page. */
export function industryMetadata(ind: Industry): Metadata {
  const url = `${SITE_URL}${industryPath(ind)}`;
  return {
    title: ind.metaTitle,
    description: ind.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: ind.metaTitle, description: ind.metaDescription, url, siteName: 'The Social Vision', type: 'website' },
    twitter: { card: 'summary_large_image', title: ind.metaTitle, description: ind.metaDescription },
  };
}

function JsonLd({ ind }: { ind: Industry }) {
  const url = `${SITE_URL}${industryPath(ind)}`;
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      // Format and service pages (own path) are named as they are; industries get a prefix.
      name: ind.path ? ind.label : `Short-form content for ${ind.label.toLowerCase()}`,
      serviceType: ind.serviceType ?? 'Short-form video content (TikTok, Instagram Reels, YouTube Shorts)',
      description: ind.metaDescription,
      url,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: ind.areaServedCity
        ? [{ '@type': 'City', name: ind.areaServedCity }, { '@type': 'Country', name: 'United Kingdom' }]
        : { '@type': 'Country', name: 'United Kingdom' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [...(ind.quickAnswer ? [ind.quickAnswer] : []), ...ind.faqs].map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
    },
    ...(ind.examples ? clipSchema(ind.examples.clips) : []),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: ind.label, item: url },
      ],
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

/** The video at the top of each page: one that isn't among the page's own examples where we have one. */
const STREET = 'https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048063/tsv-website/habito-street-2.mp4';
const HERO: Record<string, ClipKey> = {
  fintech: 'plum-scripted',
  education: 'unicompare-list',
  apps: 'plum-debate',
  'consumer-brands': 'prepkitchen-problem',
  'paid-social-creative': 'plum-story',
  'tiktok-agency': 'aiapply-quiz',
};

const ExtraSection = ({ x }: { x: Extra }) => (
  <Section title={x.heading}>
    {x.paras.map(p => <p key={p.slice(0, 24)}><RichText text={p} /></p>)}
    {x.bullets && <ul>{x.bullets.map(b => <li key={b.slice(0, 24)}><RichText text={b} /></li>)}</ul>}
    {x.after?.map(p => <p key={p.slice(0, 24)}><RichText text={p} /></p>)}
  </Section>
);

/** The shared layout for /industries/[slug] and format pages like /street-interviews. */
export default function IndustryView({ ind }: { ind: Industry }) {
  const hero = HERO[ind.slug] ? getClips([HERO[ind.slug]])[0] : { src: STREET, poster: undefined };
  return (
    <Page>
      <JsonLd ind={ind} />
      <main className="pg-main pg-text">
        <header className="pg-hero">
          <div>
            <h1>{ind.headline ? ind.headline.join('') : `${ind.headlineStart} more than 300 views.`}</h1>
            {ind.intro.map(p => <p key={p.slice(0, 24)}><RichText text={p} /></p>)}
            <BookButton location={`industry_${ind.slug}_top`} />
          </div>
          <Film src={hero.src} poster={hero.poster} />
        </header>

        {ind.quickAnswer && (
          <Section title={ind.quickAnswer.q}><p><RichText text={ind.quickAnswer.a} /></p></Section>
        )}

        {ind.lead?.map(x => <ExtraSection key={x.heading} x={x} />)}

        {ind.formats.length > 0 && (
          <Section title={ind.formatsHeading} wide>
            <div className="pg-cards" data-n={ind.formats.length}>
              {ind.formats.map(f => {
                const title = f.title.replace(/\.$/, '');
                return <div key={f.title}><h3>{f.href ? <a href={f.href}>{title}</a> : title}</h3><p><RichText text={f.body} /></p></div>;
              })}
            </div>
          </Section>
        )}

        {ind.examples && (
          <section className="pg-dark"><div>
            <h2>{ind.examples.heading}</h2>
            <p><RichText text={ind.examples.intro} /></p>
            <VideoExamples clips={ind.examples.clips} />
            <BookButton light location={`industry_${ind.slug}_examples`} />
          </div></section>
        )}

        {ind.steps && (
          <Section title={ind.steps.heading}>
            <ol>{ind.steps.items.map(([lead, text]) => <li key={lead}><strong>{lead}</strong> <RichText text={text} /></li>)}</ol>
          </Section>
        )}

        {ind.processBody && <Section title={ind.processHeading ?? ''}><p><RichText text={ind.processBody} /></p></Section>}

        {ind.compare && (
          <Section title={ind.compare.heading} wide>
            <Compare head={ind.compare.head} rows={ind.compare.rows} />
            {ind.compare.after && <p><RichText text={ind.compare.after} /></p>}
          </Section>
        )}

        {ind.extra?.map(x => <ExtraSection key={x.heading} x={x} />)}

        <Section title={ind.resultsHeading}>
          {ind.results.map(r => <p key={r.slug}><a href={`/case-studies/${r.slug}`}>{r.client}</a>: <RichText text={r.body} /></p>)}
          {ind.quote && <Quote {...ind.quote} />}
          {ind.clientsLine && <p>{ind.clientsLine}</p>}
          <BookButton location={`industry_${ind.slug}_results`} />
        </Section>

        <Section title="Quick answers"><Faqs items={ind.faqs.map(f => ({ q: f.q, a: <RichText text={f.a} /> }))} /></Section>

        {ind.docsLinks && (
          <Section title="Read the docs">
            <ul className="pg-links">{ind.docsLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </Section>
        )}

        <PageCta title={ind.closing} label={ind.closingCta} location={`industry_${ind.slug}`}>
          {ind.closingBody ?? <>Book a call and we&rsquo;ll show you what we&rsquo;d make.</>}
        </PageCta>
      </main>
    </Page>
  );
}
