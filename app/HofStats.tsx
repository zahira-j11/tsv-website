'use client';
// Headline numbers under the Hall of Fame videos, one colour each.
import { useEffect, useRef, useState, type ReactNode } from 'react';

// Colours are lightened from the brand set so they read on dark purple
export const HOF_STATS = [
  { n: 500, suffix: 'M+', label: 'Views', c: '#B78CFF' },
  { n: 40, suffix: 'M+', label: 'Likes', c: '#FF74CF' },
  { n: 500, suffix: '+', label: 'Creators', c: '#4FE3A1' },
  { n: 5000, suffix: '+', label: 'Content pieces', c: '#FFB35C' },
];
export const statText = (n: number, i: number) => n.toLocaleString('en-GB') + HOF_STATS[i].suffix;

export default function HofStats({ count }: { count: (i: number, active: boolean) => ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(false);
  // The numbers count up the first time they scroll into view
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.6 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <ul ref={ref} className="hof-stats">
      {HOF_STATS.map((s, i) => (
        // data-final holds the finished width, so nothing shifts while the number counts up
        <li key={s.label}><b style={{ color: s.c }} data-final={statText(s.n, i)}><span>{count(i, active)}</span></b> <span>{s.label}</span></li>
      ))}
    </ul>
  );
}
