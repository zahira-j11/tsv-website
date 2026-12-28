'use client';
// Case studies: two cards at a time, moved with the arrows or by swiping.
// Styles: .cs-* in globals.css.
import { useRef, useState, type ReactNode } from 'react';
import { CASES, type CaseStudy } from '@/lib/caseStudies';

/** `full` shows the page title and summary instead of the headline result. */
export function CaseCard({ c, full, as: H = 'h3' }: { c: CaseStudy; full?: boolean; as?: 'h2' | 'h3' }) {
  return (
    <a className="cs-card" href={`/case-studies/${c.slug}`}>
      <span className="cs-pic" data-pic={c.slug}><img src={c.thumb} alt="" loading="lazy" /></span>
      <div className="cs-text">
        <span className="cs-who"><img src={`/logos/trim/${c.slug}.png`} alt={c.client} data-logo={c.slug} /><span>{full ? c.industry : c.format}</span></span>
        <H>{full ? c.title : c.result}</H>
        <p>{full ? c.headline : c.body}</p>
      </div>
    </a>
  );
}

/** `children` sit beside "See all case studies". */
export default function CaseCards({ children }: { children?: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [end, setEnd] = useState({ prev: true, next: false }); // which arrow has nowhere to go

  const onScroll = () => {
    const t = track.current!;
    setEnd({ prev: t.scrollLeft < 8, next: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
  };
  const go = (dir: 1 | -1) => {
    const t = track.current!;
    t.scrollBy({ left: dir * (t.clientWidth - 32), behavior: 'smooth' }); // one pair: the row minus one side's padding
  };

  return (
    <div className="cs">
      <div className="cs-arrows">
        {([['Previous', -1, end.prev, 'm14 6-6 6 6 6'], ['Next', 1, end.next, 'm10 6 6 6-6 6']] as const).map(([name, dir, off, d]) => (
          <button key={name} aria-label={`${name} case studies`} disabled={off} onClick={() => go(dir)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
          </button>
        ))}
      </div>
      <div ref={track} className="cs-track" onScroll={onScroll}>
        {CASES.map(c => (
          <CaseCard key={c.slug} c={c} />
        ))}
      </div>
      <div className="cs-end"><a className="cs-more" href="/case-studies">See all case studies</a>{children}</div>
    </div>
  );
}
