'use client';

// Homepage services section: coloured cards, each opening a larger card with
// the detail and three playable examples (ServiceDetail). Styles are .sx-* in globals.css.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Orbs from './Orbs';
import ServiceDetail from './ServiceDetail';

const DISP: React.CSSProperties = { fontFamily: 'var(--font-display)' };

export type Service = {
  key: string; group: string; tag: string; icon: string; accent: string;
  thumbs: (string | null)[]; desc: string; modalDesc: string; whenBest: string; bestFor: string;
  wide?: boolean; // 16:9 clips
};

export const posterOf = (src: string) =>
  src.replace(/\.(mp4|mov|webm)(\?.*)?$/, '.jpg').replace('f_auto,', '').replace(',f_auto', '');

// ugc-2's default still is a plate of food, so take one of the creator at 15.2s
export const still = (src: string) => src.startsWith('/') ? src.replace('.mp4', '.jpg')
  : src.replace('q_auto,f_auto', `w_720,${src.endsWith('/ugc-2.mp4') ? 'so_15.2,' : ''}q_auto:good,f_jpg`).replace('.mp4', '.jpg');
export const film = (src: string) => src.replace('q_auto,f_auto', 'q_auto:good,f_mp4,vc_h264,w_960');
// Lead with a face: the first creator-led clip only shows a laptop
export const clips = (s: Service) => (s.key === 'creator-led' ? [...s.thumbs].reverse() : s.thumbs).filter(Boolean) as string[];

// Silent, and only while it is on screen
export function Film({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.3 });
    obs.observe(v);
    return () => obs.disconnect();
  }, [src]);
  return <video ref={ref} src={film(src)} poster={poster ?? still(src)} muted loop playsInline preload="none" />;
}

const Trio = ({ s }: { s: Service }) => {
  const [a, b, c] = clips(s);
  return <div className="sx-trio" aria-hidden="true"><img src={still(b)} alt="" loading="lazy" /><Film src={a} /><img src={still(c)} alt="" loading="lazy" /></div>;
};

// 16:9 clips: one large and playing, the others underneath
const Wide = ({ s }: { s: Service }) => (
  <div className="sx-trio" aria-hidden="true">{clips(s).map((c, i) => i === 0 ? <Film key={c} src={c} /> : <img key={c} src={still(c)} alt="" loading="lazy" />)}</div>
);

// One card per service, with the videos swapping sides
const Rows = ({ services, onOpen }: { services: Service[]; onOpen: (s: Service) => void }) => (
  <div className="sx-a">
    {services.map(s => (
      <div key={s.key} className="sx-card" data-tone={s.key} data-wide={s.wide}>
        <div><small>{s.group} social</small><h3>{s.tag}</h3><p>{s.desc}</p><button className="sx-cta" onClick={() => onOpen(s)}>See examples</button></div>
        <div className="sx-media">{s.wide ? <Wide s={s} /> : <Trio s={s} />}</div>
      </div>
    ))}
  </div>
);

export default function ServicesSection({ services, onBook, children }: { services: Service[]; onBook: () => void; children?: ReactNode }) {
  const [open, setOpen] = useState<Service | null>(null);
  const book = () => { setOpen(null); onBook(); };

  return (
    <section id="services" style={{ padding: '110px 28px 0', background: '#FFFFFF', position: 'relative', overflow: 'clip' }}>
      <Orbs orbs={[
        { size: 420, color: '#FFD600', opacity: 0.45, cls: 'mkt-orb-c', top: '-8%', left: '-5%' },
        { size: 380, color: '#7C01FF', opacity: 0.16, cls: 'mkt-orb-a', top: '22%', right: '-6%' },
        { size: 260, color: '#E820A4', opacity: 0.18, cls: 'mkt-orb-b', bottom: '-4%', left: '28%' },
      ]} />
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <h2 data-reveal style={{ ...DISP, fontSize: 'var(--t-h2)', fontWeight: 800, letterSpacing: '-.055em', color: '#21005D', margin: '0 0 48px' }}>Services</h2>
        <Rows services={services} onOpen={setOpen} />
        {children}
      </div>
      {open && <ServiceDetail s={open} onClose={() => setOpen(null)} onBook={book} />}
    </section>
  );
}
