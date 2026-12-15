import type { Metadata } from 'next';
import SiteNav from '../SiteNav';
import SiteFooter from '../SiteFooter';
import TrackedLink from '../case-studies/TrackedLink';
import { RichText } from '@/components/docs/RichText';
import { industryPath, type Industry, type Extra } from '@/lib/industries';
import { BOOK_CALL_HREF } from '@/lib/caseStudies';
import { SITE_URL } from '@/lib/blog';
import VideoExamples from '@/components/VideoExamples';
import { clipSchema } from '@/lib/clips';

const BG = '#FEFDF8';
const WH = '#FFFFFF';
const P  = '#7C01FF';
const PD = '#21005D';
const MU = 'rgba(33,0,93,0.64)';
const BR = '#E4DCFF';
const DISP: React.CSSProperties = { fontFamily: 'var(--font-display)' };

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

const h2: React.CSSProperties = { ...DISP, fontSize: 'clamp(24px,3vw,34px)', fontWeight: 800, letterSpacing: '-.04em', lineHeight: 1.12, margin: '0 0 18px' };
const body: React.CSSProperties = { fontSize: 16.5, lineHeight: 1.8, color: MU, margin: '0 0 14px' };

function ExtraSection({ x }: { x: Extra }) {
  return (
    <section style={{ marginBottom: 56 }}>
      <h2 style={h2}>{x.heading}</h2>
      {x.paras.map(p => <p key={p.slice(0, 24)} style={body}><RichText text={p} /></p>)}
      {x.bullets && (
        <ul style={{ margin: '0 0 14px', paddingLeft: 22 }}>
          {x.bullets.map(b => <li key={b.slice(0, 24)} style={{ ...body, marginBottom: 8 }}><RichText text={b} /></li>)}
        </ul>
      )}
      {x.after?.map(p => <p key={p.slice(0, 24)} style={body}><RichText text={p} /></p>)}
    </section>
  );
}

/** The shared layout for /industries/[slug] and format pages like /street-interviews. */
export default function IndustryView({ ind }: { ind: Industry }) {
  return (
    <>
      <JsonLd ind={ind} />
      <div style={{ minHeight: '100vh', background: BG, fontFamily: 'var(--font-sans)', color: PD }}>
        <style>{`
          .blog-nav-link:hover { color: ${PD} !important; }
          .ind-body a { color: ${P}; font-weight: 700; text-decoration: none; }
          .ind-body a:hover { text-decoration: underline; }
          @media (max-width: 700px) { .ind-formats { grid-template-columns: minmax(0,1fr) !important; } }
          /* On phones the comparison table stacks into one card per option. */
          @media (max-width: 700px) {
            .ind-compare { min-width: 0 !important; }
            .ind-compare thead { display: none; }
            .ind-compare tr, .ind-compare th, .ind-compare td { display: block; }
            .ind-compare tr { padding: 6px 0 12px; }
            .ind-compare tr + tr { border-top: 1px solid ${BR}; }
            .ind-compare th, .ind-compare td { border-top: none !important; padding: 6px 18px !important; }
            .ind-compare th { padding-top: 12px !important; }
            .ind-compare td::before { content: attr(data-label); display: block; font-size: 12.5px; font-weight: 700; color: ${PD}; }
          }
        `}</style>
        <SiteNav />

        <main className="ind-body" style={{ padding: '120px 20px 80px', maxWidth: 860, margin: '0 auto' }}>
          <header style={{ marginBottom: 48 }}>
            <h1 style={{ ...DISP, fontSize: 'clamp(34px,5.2vw,58px)', fontWeight: 800, letterSpacing: '-.05em', lineHeight: 1.04, margin: '0 0 26px' }}>
              {ind.headline
                ? <>{ind.headline[0]}<span className="mkt-gradient-text">{ind.headline[1]}</span></>
                : <>{ind.headlineStart} more than <span className="mkt-gradient-text">300 views.</span></>}
            </h1>
            {ind.intro.map(p => <p key={p.slice(0, 24)} style={{ ...body, fontSize: 18 }}><RichText text={p} /></p>)}
            {ind.quickAnswer && (
              <div style={{ background: WH, border: `1.5px solid ${BR}`, borderRadius: 18, padding: '20px 22px', marginTop: 24 }}>
                <p style={{ fontSize: 12, fontWeight: 800, color: P, margin: '0 0 6px' }}>Quick answer</p>
                <p style={{ ...DISP, fontSize: 17, fontWeight: 800, margin: '0 0 8px' }}>{ind.quickAnswer.q}</p>
                <p style={{ ...body, margin: 0 }}><RichText text={ind.quickAnswer.a} /></p>
              </div>
            )}
          </header>

          {ind.lead?.map(x => <ExtraSection key={x.heading} x={x} />)}

          {ind.formats.length > 0 && <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>{ind.formatsHeading}</h2>
            <div className="ind-formats" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 14 }}>
              {ind.formats.map(f => (
                <div key={f.title} style={{ background: WH, border: `1.5px solid ${BR}`, borderRadius: 18, padding: '22px 22px 20px' }}>
                  <div style={{ ...DISP, fontSize: 17, fontWeight: 800, marginBottom: 8 }}>
                    {f.href ? <a href={f.href} style={{ fontWeight: 800 }}>{f.title.replace(/\.$/, '')}</a> : f.title.replace(/\.$/, '')}
                  </div>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: MU, margin: 0 }}><RichText text={f.body} /></p>
                </div>
              ))}
            </div>
          </section>}

          {ind.examples && (
            <section style={{ marginBottom: 56 }}>
              <h2 style={h2}>{ind.examples.heading}</h2>
              <p style={body}><RichText text={ind.examples.intro} /></p>
              <VideoExamples clips={ind.examples.clips} />
            </section>
          )}

          {ind.steps && (
            <section style={{ marginBottom: 56 }}>
              <h2 style={h2}>{ind.steps.heading}</h2>
              <ol style={{ margin: 0, paddingLeft: 22, listStyle: 'decimal' }}>
                {ind.steps.items.map(([lead, text]) => (
                  <li key={lead} style={{ ...body, marginBottom: 10 }}><strong style={{ color: PD }}>{lead}</strong> <RichText text={text} /></li>
                ))}
              </ol>
            </section>
          )}

          {ind.processBody && (
            <section style={{ marginBottom: 56 }}>
              <h2 style={h2}>{ind.processHeading}</h2>
              <p style={body}><RichText text={ind.processBody} /></p>
            </section>
          )}

          {ind.compare && (
            <section style={{ marginBottom: 56 }}>
              <h2 style={h2}>{ind.compare.heading}</h2>
              <div style={{ overflowX: 'auto', background: WH, border: `1.5px solid ${BR}`, borderRadius: 18 }}>
                <table className="ind-compare" style={{ width: '100%', minWidth: 620, borderCollapse: 'collapse', fontSize: 14.5, lineHeight: 1.5, color: MU }}>
                  <thead>
                    <tr>{ind.compare.head.map((h, i) => <th key={i} scope="col" style={{ textAlign: 'left', padding: '14px 16px', color: PD, fontWeight: 800, borderBottom: `1.5px solid ${BR}` }}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {ind.compare.rows.map(([who, ...cells], r, rows) => (
                      <tr key={who} style={r === rows.length - 1 ? { background: 'rgba(124,1,255,0.05)' } : undefined}>
                        <th scope="row" style={{ textAlign: 'left', padding: '14px 16px', color: PD, fontWeight: 800, borderTop: r ? `1px solid ${BR}` : undefined }}>{who}</th>
                        {cells.map((c, i) => <td key={i} data-label={ind.compare!.head[i + 1]} style={{ padding: '14px 16px', borderTop: r ? `1px solid ${BR}` : undefined }}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {ind.compare.after && <p style={{ ...body, marginTop: 16 }}><RichText text={ind.compare.after} /></p>}
            </section>
          )}

          {ind.extra?.map(x => <ExtraSection key={x.heading} x={x} />)}

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>{ind.resultsHeading}</h2>
            {ind.results.map(r => (
              <p key={r.slug} style={body}>
                <a href={`/case-studies/${r.slug}`}>{r.client}</a>: <RichText text={r.body} />
              </p>
            ))}
            {ind.quote && (
              <figure style={{ margin: '24px 0 18px', background: WH, border: `1.5px solid ${BR}`, borderRadius: 18, padding: '24px 26px' }}>
                <blockquote style={{ margin: '0 0 12px', fontSize: 17, lineHeight: 1.7, fontStyle: 'italic', color: PD }}>&ldquo;{ind.quote.text}&rdquo;</blockquote>
                <figcaption style={{ fontSize: 13.5, color: MU }}><strong style={{ color: PD }}>{ind.quote.name}</strong>, {ind.quote.role}</figcaption>
              </figure>
            )}
            {ind.clientsLine && <p style={{ ...body, fontSize: 15 }}>{ind.clientsLine}</p>}
          </section>

          {ind.docsLinks && (
            <section style={{ marginBottom: 56 }}>
              <h2 style={h2}>Read the docs</h2>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {ind.docsLinks.map(([label, href]) => (
                  <li key={href} style={{ ...body, marginBottom: 6 }}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </section>
          )}

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>Quick answers</h2>
            <div style={{ display: 'grid', gap: 12 }}>
              {ind.faqs.map(f => (
                <div key={f.q} style={{ background: WH, border: `1.5px solid ${BR}`, borderRadius: 16, padding: '20px 22px' }}>
                  <h3 style={{ ...DISP, fontSize: 16.5, fontWeight: 800, margin: '0 0 8px' }}>{f.q}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: MU, margin: 0 }}><RichText text={f.a} /></p>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: `linear-gradient(150deg,${PD} 0%,${P} 100%)`, color: '#fff', borderRadius: 24, padding: '36px 32px', textAlign: 'center' }}>
            <h2 style={{ ...DISP, fontSize: 'clamp(24px,3vw,32px)', fontWeight: 800, letterSpacing: '-.03em', margin: '0 0 10px' }}>{ind.closing}</h2>
            <p style={{ fontSize: 15.5, color: 'rgba(255,253,237,0.75)', lineHeight: 1.7, margin: '0 auto 22px', maxWidth: 520 }}>{ind.closingBody ?? <>Book a call and we&rsquo;ll show you what we&rsquo;d make.</>}</p>
            <TrackedLink href={BOOK_CALL_HREF} location={`industry_${ind.slug}`} style={{ display: 'inline-block', background: '#FFD600', color: PD, fontWeight: 800, fontSize: 14, padding: '13px 26px', borderRadius: 100, textDecoration: 'none' }}>{ind.closingCta ?? 'Book a call'}</TrackedLink>
          </section>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
