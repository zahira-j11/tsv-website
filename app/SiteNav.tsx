'use client';
import { useEffect, useState } from 'react';
import { track } from '@/lib/analytics';
import { BOOK_CALL_HREF } from '@/lib/caseStudies';
import HomeNav from './HomeNav';

/**
 * The menu on every page but the homepage. Desktop is the homepage's own menu;
 * phones get the same round button and panel as HomeClient (change both together).
 */

const PD = '#21005D';
const P  = '#7C01FF';
const MU = 'rgba(33,0,93,0.86)';
const BR = '#E4DCFF';
const BG = '#FFFFFF';

// [label, href, the `active` value that highlights it]
const LINKS: [string, string, string?][] = [
  ['How it works', '/#how-it-works'],
  ['Services', '/#services'],
  ['Case studies', '/case-studies', 'cases'],
  ['Pricing', '/#pricing'],
  ['Blog', '/blog', 'blog'],
];

const CREATOR_PORTAL = 'https://www.tsvportal.co.uk/creator';
const CLIENT_PORTAL = 'https://www.tsvportal.co.uk/portal/login';

export default function SiteNav({ active }: { active?: 'blog' | 'cases' }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    h();
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <div className="site-nav-wrap" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200, fontFamily: 'var(--font-sans)' }}>
      <HomeNav active={active} onBook={() => track('cta_click', { location: `nav_book_${active ?? 'page'}` })} />
      <nav className={`mkt-nav mkt-show-mobile${scrolled ? ' mkt-nav-scrolled' : ''}`} style={{ position: 'relative', margin: '28px auto 0', zIndex: 100, width: 'min(1200px,calc(100% - 32px))', height: 54, background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(24px)', borderRadius: 100, border: `1px solid ${BR}`, boxShadow: '0 4px 28px rgba(33,0,93,0.10), 0 1px 0 rgba(255,255,255,0.8) inset', transition: 'box-shadow 320ms' }}>
        <div style={{ height: '100%', padding: '0 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <a href="/" className="mkt-nav-logo" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/tsv-logo-mark.png" alt="The Social Vision" style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <button onClick={() => setMenu(!menu)} className="mkt-show-mobile mkt-nav-menu-btn" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu}
              style={{ width: 42, height: 42, borderRadius: '50%', background: PD, border: 'none', color: '#fff', cursor: 'pointer', padding: 0, boxShadow: '0 6px 20px rgba(33,0,93,0.28)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" style={{ display: 'block', margin: '0 auto' }}>
                {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        {menu && (
          <div className="mkt-nav-menu" style={{ background: BG, borderTop: `1px solid ${BR}`, padding: '16px 28px 24px', borderRadius: '0 0 28px 28px' }}>
            {LINKS.map(([l, href, key]) => (
              <a key={href} href={href} onClick={() => setMenu(false)} style={{ display: 'block', color: key && key === active ? P : MU, fontSize: 'var(--t-body)', fontWeight: 600, textDecoration: 'none', padding: '12px 0', borderBottom: `1px solid ${BR}` }}>{l}</a>
            ))}
            <a href={CLIENT_PORTAL} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)} style={{ display: 'block', color: MU, fontSize: 'var(--t-body)', fontWeight: 600, textDecoration: 'none', padding: '12px 0', borderBottom: `1px solid ${BR}` }}>Client Portal</a>
            <a href={CREATOR_PORTAL} target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)} style={{ display: 'block', color: MU, fontSize: 'var(--t-body)', fontWeight: 600, textDecoration: 'none', padding: '12px 0', borderBottom: `1px solid ${BR}` }}>Creator Portal</a>
            <a href={BOOK_CALL_HREF} onClick={() => { setMenu(false); track('cta_click', { location: `nav_book_${active ?? 'page'}_mobile` }); }} style={{ display: 'block', background: PD, color: '#fff', textAlign: 'center', fontWeight: 700, fontSize: 'var(--t-small)', padding: 14, borderRadius: 100, textDecoration: 'none', marginTop: 16 }}>Book a call</a>
          </div>
        )}
      </nav>
    </div>
  );
}
