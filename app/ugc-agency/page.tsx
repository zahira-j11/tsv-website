import type { Metadata } from 'next';
import SiteNav from '../SiteNav';
import SiteFooter from '../SiteFooter';
import TrackedLink from '../case-studies/TrackedLink';
import { BOOK_CALL_HREF, TESTIMONIALS } from '@/lib/caseStudies';
import { SITE_URL } from '@/lib/blog';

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

const BG = '#FEFDF8';
const WH = '#FFFFFF';
const P = '#7C01FF';
const PD = '#21005D';
const MU = 'rgba(33,0,93,0.72)';
const BR = '#E4DCFF';
const DISP: React.CSSProperties = { fontFamily: 'var(--font-display)' };
const h2: React.CSSProperties = { ...DISP, fontSize: 'clamp(24px,3vw,34px)', fontWeight: 800, letterSpacing: '-.04em', lineHeight: 1.12, margin: '0 0 18px' };
const body: React.CSSProperties = { fontSize: 16.5, lineHeight: 1.8, color: MU, margin: '0 0 14px' };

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

const COMPARE_HEAD = ['', 'Who writes the concept and brief', 'Who finds the creator', 'Who edits', 'Your team’s time'] as const;
const COMPARE = [
  ['Finding creators yourself', 'You', 'You', 'You, or the creator', 'Most'],
  ['A UGC platform', 'You', 'You choose from applicants', 'Usually the creator, or you', 'Some'],
  ['A UGC agency like us', 'We do', 'We shortlist, you approve', 'We do, in-house', 'You approve twice'],
] as const;

// Three Remote Creator UGC ads that already play on the homepage.
const CLIP_BASE = 'https://res.cloudinary.com/dbjelnbfj/video/upload';
const EXAMPLES = [
  { id: 'v1782048333/tsv-website/prepkitchen-ugc', still: 5, seconds: 33, client: 'Prep Kitchen', title: 'Taste test', text: 'A creator tries the meals at home and reacts on camera, so the food does the selling.' },
  { id: 'v1782048447/tsv-website/ugc-2', still: 1, seconds: 19, client: 'Prep Kitchen', title: 'Problem first', text: 'Opens on “Is this you?” and a few everyday problems, then brings in the meals.' },
  { id: 'v1782048468/tsv-website/ugc-3', still: 5, seconds: 31, client: 'Plum', title: 'Money story', text: 'A personal money story told while cutting up fruit, with the disclaimer on screen.' },
].map(e => ({
  ...e,
  src: `${CLIP_BASE}/q_auto,w_540,vc_h264/${e.id}.mp4`,
  poster: `${CLIP_BASE}/so_${e.still},w_540,q_auto,f_jpg/${e.id}.jpg`,
}));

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
  ...EXAMPLES.map(e => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: `${e.client} UGC ad: ${e.title.toLowerCase()}`,
    description: e.text,
    thumbnailUrl: e.poster,
    contentUrl: e.src,
    uploadDate: '2026-06-21T14:25:00+01:00',
    duration: `PT${e.seconds}S`,
    publisher: { '@id': `${SITE_URL}/#organization` },
  })),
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
  ['The best UGC agencies in the UK', '/blog/best-ugc-agencies-uk'],
  ['The best short-form video agencies in the UK', '/blog/best-short-form-video-agencies-uk'],
  ['The best paid social agencies in the UK', '/blog/best-paid-social-creative-agencies-uk'],
  ['Paid social creative', '/paid-social-creative'],
  ['Street interviews', '/street-interviews'],
  ['Questions we get asked', '/docs/faq'],
] as const;

export default function UgcAgencyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div style={{ minHeight: '100vh', background: BG, fontFamily: 'var(--font-sans)', color: PD }}>
        <style>{`
          .blog-nav-link:hover { color: ${PD} !important; }
          .ugc-body a { color: ${P}; font-weight: 700; text-decoration: none; }
          .ugc-body a:hover { text-decoration: underline; }
          @media (max-width: 700px) { .ugc-grid { grid-template-columns: minmax(0,1fr) !important; } }
          /* On phones the clips sit in a row you swipe, with the next one peeking in. */
          @media (max-width: 700px) {
            .ugc-clips { grid-template-columns: repeat(3, 70%) !important; overflow-x: auto; scroll-snap-type: x mandatory; margin: 0 -20px; padding: 0 20px 6px; scroll-padding: 0 20px; scrollbar-width: none; }
            .ugc-clips::-webkit-scrollbar { display: none; }
            .ugc-clips > figure { scroll-snap-align: start; }
          }
          /* On phones the comparison table stacks into one card per option. */
          @media (max-width: 700px) {
            .ugc-compare { min-width: 0 !important; }
            .ugc-compare thead { display: none; }
            .ugc-compare tr, .ugc-compare th, .ugc-compare td { display: block; }
            .ugc-compare tr { padding: 6px 0 12px; }
            .ugc-compare tr + tr { border-top: 1px solid ${BR}; }
            .ugc-compare th, .ugc-compare td { border-top: none !important; padding: 6px 18px !important; }
            .ugc-compare th { padding-top: 12px !important; }
            .ugc-compare td::before { content: attr(data-label); display: block; font-size: 12.5px; font-weight: 700; color: ${PD}; }
          }
        `}</style>
        <SiteNav />
        <main className="ugc-body" style={{ padding: '120px 20px 80px', maxWidth: 860, margin: '0 auto' }}>
          <header style={{ marginBottom: 48 }}>
            <h1 style={{ ...DISP, fontSize: 'clamp(34px,5vw,56px)', fontWeight: 800, letterSpacing: '-.05em', lineHeight: 1.05, margin: '0 0 22px' }}>
              UGC Agency UK, <span className="mkt-gradient-text">based in London</span>
            </h1>
            <p style={{ ...body, fontSize: 18 }}>
              The Social Vision is a UGC agency in the UK, based in London. We plan the concepts, cast real creators from a network of 500+, and edit the videos in-house for TikTok, Instagram and YouTube. You approve the concepts and the casting, then you approve the final video. We do not run your ad spend.
            </p>
            <p style={body}>
              UGC here means lower-fi creator video, the kind that feels made by a person rather than a brand. We make UGC and short-form content with our creators. We don&rsquo;t run influencer marketing or influencer campaigns. The longer explanation is on <a href="/docs/formats/ugc">what UGC is</a>.
            </p>
          </header>

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>What we make</h2>
            <div className="ugc-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[
                ['Remote creator UGC', 'Creators in the network film from their own space, to a brief we write after you approve the copy. They send raw footage. We edit.'],
                ['Creator-led organic', 'A recurring face on your own brand channels: TikTok, Instagram and YouTube.'],
                ['Paid social productions', 'Higher-production videos we shoot ourselves, still built with two hooks so your team has something to test.'],
                ['Street interviews', 'A presenter, questions we write, and a location chosen for the people you want to hear from. The service page is separate.'],
              ].map(([title, text]) => (
                <div key={title} style={{ background: WH, border: `1.5px solid ${BR}`, borderRadius: 18, padding: '20px 20px 16px' }}>
                  <div style={{ ...DISP, fontSize: 17, fontWeight: 800, marginBottom: 8 }}>{title}</div>
                  <p style={{ ...body, fontSize: 15, margin: 0 }}>{text}</p>
                </div>
              ))}
            </div>
            <p style={{ ...body, marginTop: 16 }}>
              Street interviews are written up on <a href="/street-interviews">their own page</a>. Paid creative is on <a href="/paid-social-creative">paid social creative</a>.
            </p>
          </section>

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>UGC video examples</h2>
            <p style={body}>Three UGC ads filmed by creators in our network and edited by us.</p>
            <div className="ugc-clips" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 14 }}>
              {EXAMPLES.map(e => (
                <figure key={e.id} style={{ margin: 0, background: WH, border: `1.5px solid ${BR}`, borderRadius: 18, padding: 10 }}>
                  <video controls playsInline preload="none" poster={e.poster} src={e.src} aria-label={`${e.client} UGC ad: ${e.title.toLowerCase()}`}
                    style={{ display: 'block', width: '100%', aspectRatio: '9 / 16', objectFit: 'cover', borderRadius: 12, background: PD }} />
                  <figcaption style={{ padding: '12px 6px 6px' }}>
                    <span style={{ display: 'block', fontSize: 12.5, fontWeight: 700, color: P }}>{e.client}</span>
                    <span style={{ ...DISP, display: 'block', fontSize: 16, fontWeight: 800, margin: '2px 0 6px' }}>{e.title}</span>
                    <span style={{ display: 'block', fontSize: 14, lineHeight: 1.6, color: MU }}>{e.text}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>How a UGC video gets made</h2>
            <ol style={{ margin: 0, paddingLeft: 22, listStyle: 'decimal' }}>
              {STEPS.map(([lead, text]) => (
                <li key={lead} style={{ ...body, marginBottom: 10 }}><strong style={{ color: PD }}>{lead}</strong> {text}</li>
              ))}
            </ol>
          </section>

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>UGC agency, UGC platform, or finding creators yourself</h2>
            <div style={{ overflowX: 'auto', background: WH, border: `1.5px solid ${BR}`, borderRadius: 18 }}>
              <table className="ugc-compare" style={{ width: '100%', minWidth: 620, borderCollapse: 'collapse', fontSize: 14.5, lineHeight: 1.5, color: MU }}>
                <thead>
                  <tr>{COMPARE_HEAD.map((h, i) => <th key={i} scope="col" style={{ textAlign: 'left', padding: '14px 16px', color: PD, fontWeight: 800, borderBottom: `1.5px solid ${BR}` }}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {COMPARE.map(([who, ...cells], r) => (
                    <tr key={who} style={r === COMPARE.length - 1 ? { background: 'rgba(124,1,255,0.05)' } : undefined}>
                      <th scope="row" style={{ textAlign: 'left', padding: '14px 16px', color: PD, fontWeight: 800, borderTop: r ? `1px solid ${BR}` : undefined }}>{who}</th>
                      {cells.map((c, i) => <td key={i} data-label={COMPARE_HEAD[i + 1]} style={{ padding: '14px 16px', borderTop: r ? `1px solid ${BR}` : undefined }}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ ...body, marginTop: 16 }}>
              A platform suits a team that already has a creative lead writing briefs and wants raw clips cheaply. An agency suits a team that wants finished ads, steadily, without managing creators.
            </p>
          </section>

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>How we pick creators</h2>
            <p style={body}>
              We cast from 500+ creators across the UK. They&rsquo;re <a href="/blog/ai-generated-video-tiktok">real people, not AI</a>, across ages, accents and backgrounds. For an ongoing brand we build a roster you&rsquo;ve already approved, often 10 to 30 creators, so a new idea doesn&rsquo;t start casting from zero. When a script needs a particular dynamic, such as a couple or two colleagues, we cast for that. We work in English only.
            </p>
          </section>

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>Examples</h2>
            <p style={body}>
              <a href="/case-studies/plum">Plum</a>, a money app, uses us as its paid social creative partner. The work is Paid Social Productions and Remote Creator UGC, so the performance team can test without managing creators. Creative output went up three times.
            </p>
            {plum && (
              <figure style={{ margin: '18px 0', background: WH, border: `1.5px solid ${BR}`, borderRadius: 18, padding: '22px 24px' }}>
                <blockquote style={{ margin: '0 0 10px', fontSize: 17, lineHeight: 1.7, fontStyle: 'italic', color: PD }}>&ldquo;{plum.quote}&rdquo;</blockquote>
                <figcaption style={{ fontSize: 13.5, color: MU }}><strong style={{ color: PD }}>{plum.name}</strong>, {plum.role}</figcaption>
              </figure>
            )}
            <p style={body}>
              Organic examples, if you want the other half of the work, are <a href="/case-studies/habito">Habito</a> (25 million organic views in 8 months, zero ad spend), <a href="/case-studies/uni-compare">Uni Compare</a> (1 million views in the first 8 weeks) and <a href="/case-studies/talab">TALAB</a> (6,000 users, with 1 million views in the first 5 weeks). Applicaa and Blackbullion are named on the site as well.
            </p>
          </section>

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>How pricing works</h2>
            <p style={body}>
              The retainer is one monthly fee, scoped to the goal, the formats and the content volume, on a 3-month initial term. After that it rolls monthly, with 30 days’ notice. Strategy, creators, editing, revisions, organic posting and reporting are included. Ad spend is not. Revisions are included, and the number of rounds is agreed in each brief. Organic retainers include a minimum of 16 videos a month. The paid minimum depends on the budget. The content includes perpetual usage rights, including ads from your own brand account. Creator-handle Spark Ads, whitelisting and partnership ads under the creator’s name need the creator’s authorisation. A per-video price is not published.
            </p>
            <p style={body}>
              The breakdown is on <a href="/docs/reference/pricing">what the retainer includes</a>. The month itself is on <a href="/docs/how-we-work">how a retainer runs</a>.
            </p>
          </section>

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>Read the docs</h2>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {LINKS.map(([label, href]) => (
                <li key={href} style={{ ...body, marginBottom: 6 }}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </section>

          <section style={{ marginBottom: 56 }}>
            <h2 style={h2}>Quick answers</h2>
            <div style={{ display: 'grid', gap: 12 }}>
              {FAQS.map(f => (
                <div key={f.q} style={{ background: WH, border: `1.5px solid ${BR}`, borderRadius: 16, padding: '18px 20px' }}>
                  <h3 style={{ ...DISP, fontSize: 16.5, fontWeight: 800, margin: '0 0 8px' }}>{f.q}</h3>
                  <p style={{ ...body, fontSize: 15, margin: 0 }}>{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section style={{ background: `linear-gradient(150deg,${PD} 0%,${P} 100%)`, color: '#fff', borderRadius: 24, padding: '36px 32px', textAlign: 'center' }}>
            <h2 style={{ ...DISP, fontSize: 'clamp(24px,3vw,32px)', fontWeight: 800, letterSpacing: '-.03em', margin: '0 0 10px' }}>Tell us what you want tested.</h2>
            <p style={{ fontSize: 15.5, color: 'rgba(255,253,237,0.75)', lineHeight: 1.7, margin: '0 auto 22px', maxWidth: 520 }}>A discovery call covers the formats, the scope and what the first month would look like.</p>
            <TrackedLink href={BOOK_CALL_HREF} location="ugc_agency" style={{ display: 'inline-block', background: '#FFD600', color: PD, fontWeight: 800, fontSize: 14, padding: '13px 26px', borderRadius: 100, textDecoration: 'none' }}>Book a call</TrackedLink>
          </section>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
