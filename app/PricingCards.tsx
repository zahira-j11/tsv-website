'use client';
// Homepage pricing: three columns that start in colour and fade into the page.
// Styles are .pr-* in globals.css.
import { BOOK_CALL_HREF } from '@/lib/caseStudies';

const PLANS = [
  { key: 'organic_content', name: 'Organic social', line: 'Grow organically',
    desc: 'High-performing social content designed to build your audience and grow your brand organically across TikTok, Reels, and Shorts.',
    features: ['Monthly content production', 'Platform-native formats', 'Content calendar & strategy', 'Performance reporting'] },
  { key: 'paid_social', name: 'Paid social', line: 'Ads built to convert',
    desc: 'Scroll-stopping ad creatives built to convert. We produce, test, and iterate creative that drives real ROI across Meta, TikTok, and YouTube.',
    features: ['Hook strategy', 'Minimum 2 hook variations per piece', 'Square format option', 'Creative iterations & testing'] },
  { key: 'combined_package', name: 'Organic + paid', line: 'The full engine', popular: true,
    desc: 'Organic growth and paid performance working together to build brand and drive revenue simultaneously.',
    features: ['Everything in Organic', 'Everything in Paid', 'Unified content strategy', 'Priority production slots'] },
];

const Tick = () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4.5 10.5 3.6 3.6 7.4-8" /></svg>;

export default function PricingCards({ onBook }: { onBook: (location: string) => void }) {
  return (
    <div className="pr-cards">
      {PLANS.map(p => (
        <div key={p.key}>
          <h3>{p.name}{p.popular && <span>Most popular</span>}</h3>
          <strong>{p.line}</strong>
          <p>{p.desc}</p>
          <a href={BOOK_CALL_HREF} aria-label={`Book a call: ${p.name}`} onClick={e => { e.preventDefault(); onBook(`pricing_${p.key}`); }}>Book a call</a>
          <ul>{p.features.map(f => <li key={f}><Tick />{f}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
