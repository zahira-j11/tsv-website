'use client';
// What opens from a service card: the same coloured card, larger, with one big
// playable video and the other two beside it to switch to. Styles are .sd-* in globals.css.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { clips, film, still, type Service } from './ServicesSection';

export default function ServiceDetail({ s, onClose, onBook }: { s: Service; onClose: () => void; onBook: () => void }) {
  const all = clips(s);
  const [on, setOn] = useState(0);
  const [sound, setSound] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const f = [...box.current!.querySelectorAll<HTMLElement>('button')], end = e.shiftKey ? f[0] : f[f.length - 1];
      if (document.activeElement === end) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
    };
    box.current!.querySelector('button')!.focus({ preventScroll: true });
    document.documentElement.style.overflow = 'hidden';
    addEventListener('keydown', onKey);
    return () => { removeEventListener('keydown', onKey); document.documentElement.style.overflow = ''; before?.focus({ preventScroll: true }); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { video.current!.play().catch(() => {}); }, [on]);

  return createPortal(
    <div className="sd" onClick={onClose}>
      <div ref={box} className="sd-box sx-card" data-tone={s.key} data-wide={s.wide} role="dialog" aria-modal="true" aria-label={s.tag} onClick={e => e.stopPropagation()}>
        <button className="sd-x" onClick={onClose} aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <div className="sd-media">
          <div className="sd-main">
            <video ref={video} key={all[on]} src={film(all[on])} poster={still(all[on])} muted={!sound} loop playsInline />
            <button onClick={() => setSound(!sound)}>{sound ? 'Mute' : 'Play sound'}</button>
          </div>
          <div className="sd-pick">
            {all.map((c, i) => <button key={c} aria-label={`Play example ${i + 1}`} aria-pressed={i === on} onClick={() => setOn(i)}><img src={still(c)} alt="" /></button>)}
          </div>
        </div>
        <div className="sd-text">
          <small>{s.group} social</small>
          <h2>{s.tag}</h2>
          <p>{s.modalDesc}</p>
          <h4>When it works best</h4><p>{s.whenBest}</p>
          <h4>Who it’s for</h4><p>{s.bestFor}</p>
          <button className="sd-book" onClick={onBook}>Book a call</button>
        </div>
      </div>
    </div>, document.body);
}
