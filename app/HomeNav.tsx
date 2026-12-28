'use client';
// The site menu, desktop and tablet: no bar, links on the right, one solid button.
// It stays at the top the whole way down, on a frosted strip once the page scrolls.
// Phones keep the round menu button in HomeClient and SiteNav. Without `go` (every page
// but the homepage) the links lead back to the homepage sections.
import { useEffect, useRef, useState } from 'react';
import { BOOK_CALL_HREF } from '@/lib/caseStudies';

const SECTIONS: [string, string][] = [['Services', 'services'], ['How it works', 'how-it-works'], ['Case studies', 'cases'], ['Pricing', 'pricing']];

export default function HomeNav({ go, onBook, active }: { go?: (id: string) => void; onBook: () => void; active?: 'blog' | 'cases' }) {
  const [scrolled, setScrolled] = useState(false);
  const [login, setLogin] = useState(false);
  const loginRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!login) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setLogin(false); };
    const out = (e: PointerEvent) => { if (!loginRef.current?.contains(e.target as Node)) setLogin(false); };
    window.addEventListener('keydown', key);
    window.addEventListener('pointerdown', out);
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('pointerdown', out); };
  }, [login]);

  return (
    <nav className="cn mkt-hidden-mobile" data-scrolled={scrolled} aria-label="Main">
      <div className="cn-in">
        <a href={go ? '#' : '/'} className="cn-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/tsv-logo-mark.png" alt="" width={40} height={40} /><span>The Social Vision</span>
        </a>
        <div className="cn-links">
          {SECTIONS.map(([l, id]) => go
            ? <button key={id} onClick={() => go(id)}>{l}</button>
            : <a key={id} href={id === 'cases' ? '/case-studies' : `/#${id}`} aria-current={id === active ? 'page' : undefined}>{l}</a>)}
          <a href="/blog" aria-current={active === 'blog' ? 'page' : undefined}>Blog</a>
          <div className="cn-login" ref={loginRef} onMouseEnter={() => setLogin(true)} onMouseLeave={() => setLogin(false)}>
            <button onClick={() => setLogin(true)} aria-expanded={login}>
              Log in <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 1l4 4 4-4" /></svg>
            </button>
            {login && (
              <div className="cn-drop"><div>
                <a href="https://www.tsvportal.co.uk/portal/login" target="_blank" rel="noopener noreferrer">Client Portal</a>
                <a href="https://www.tsvportal.co.uk/creator" target="_blank" rel="noopener noreferrer">Creator Portal</a>
              </div></div>
            )}
          </div>
          <a href={BOOK_CALL_HREF} className="cn-book" onClick={e => { if (go) e.preventDefault(); onBook(); }}>Book a call</a>
        </div>
      </div>
    </nav>
  );
}
