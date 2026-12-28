// Shared pieces for every page except the homepage, so they match it.
// Styles are .pg-* in pages.css.
import type { ReactNode } from 'react';
import Orbs from './Orbs';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';
import TrackedLink from './case-studies/TrackedLink';
import { Film } from './ServicesSection';
import { BOOK_CALL_HREF } from '@/lib/caseStudies';

/** Menu, glow behind the top of the page, content, footer. */
export function Page({ active, className = '', children }: { active?: 'blog' | 'cases'; className?: string; children: ReactNode }) {
  return (
    <div className={`pg ${className}`}>
      <div className="pg-glow"><Orbs orbs={[
        { size: 460, color: '#FFD600', opacity: 0.34, cls: 'mkt-orb-c', top: '4%', left: '-8%' },
        { size: 400, color: '#7C01FF', opacity: 0.15, cls: 'mkt-orb-a', top: '-14%', right: '-5%' },
        { size: 260, color: '#E820A4', opacity: 0.14, cls: 'mkt-orb-b', bottom: '4%', right: '6%' },
      ]} /></div>
      <SiteNav active={active} />
      {children}
      <SiteFooter />
    </div>
  );
}

/** Heading on the left, content on the right; `wide` puts the content underneath instead. */
export const Section = ({ title, wide, children }: { title: string; wide?: boolean; children: ReactNode }) => (
  <section className="pg-sec" data-wide={wide}><h2>{title}</h2><div>{children}</div></section>
);

/** Closing banner: a client video beside the words, like the homepage booking section. */
export const PageCta = ({ title, children, label = 'Book a call', location }: { title: string; children?: ReactNode; label?: string; location: string }) => (
  <section className="pg-cta">
    <div>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      <TrackedLink href={BOOK_CALL_HREF} location={location} className="pg-btn">{label}</TrackedLink>
    </div>
    {/* only the shots with both of them in frame: the close-ups lose their heads in a box this wide */}
    <Film src="/videos/booking-back-to-back-wide.mp4" />
  </section>
);

/** The same button on its own, for the top or middle of a page. */
export const BookButton = ({ location, light }: { location: string; light?: boolean }) => (
  <TrackedLink href={BOOK_CALL_HREF} location={location} className={light ? 'pg-btn pg-btn-light' : 'pg-btn'}>Book a call</TrackedLink>
);

export const Quote = ({ text, name, role }: { text: string; name: string; role: string }) => (
  <figure className="pg-quote"><blockquote>{text}</blockquote><figcaption><b>{name}</b>{role}</figcaption></figure>
);

/** Comparison table; on phones each row becomes a card. The last row is ours, so it is tinted. */
export const Compare = ({ head, rows }: { head: readonly string[]; rows: readonly (readonly string[])[] }) => (
  <div className="pg-table">
    <table>
      <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
      <tbody>
        {rows.map(([who, ...cells]) => (
          <tr key={who}><th scope="row">{who}</th>{cells.map((c, i) => <td key={i} data-label={head[i + 1]}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  </div>
);
