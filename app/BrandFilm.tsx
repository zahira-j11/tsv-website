'use client';
// The two brand films under "How we work", with tabs to switch between
// organic and paid. The chosen film plays silently while it is on screen and
// hands over to the other one when it ends. The button starts it again from the
// top with sound and the normal video controls. Phones get lighter copies.
// Styles are .bf-* in globals.css.
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { FILMS, transcript } from '@/lib/films';
import { track } from '@/lib/analytics';

const ICONS: Record<string, ReactNode> = {
  organic: <path d="M11 21v-7.200C6.300 13.800 3 10.900 3 6V4.500h1.500c4 0 6.800 1.900 7.900 5C13.600 7 16.100 5.500 19.500 5.500H21V7c0 4.300-3 7-8 7.200V21z" />,
  paid: <path d="M19 3.500v14L12.500 14.500H11V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-5.500H6a4 4 0 0 1 0-8h6.500zM20.500 8.200a2.500 2.500 0 0 1 0 4.600z" />,
};

export default function BrandFilm() {
  const box = useRef<HTMLDivElement>(null);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [on, setOn] = useState(0);
  const [sound, setSound] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    obs.observe(box.current!);
    return () => obs.disconnect();
  }, []);

  const fill = (i: number, v: HTMLVideoElement) => tabs.current[i]?.style.setProperty('--p', String(v.duration ? v.currentTime / v.duration : 0));
  // load() is what brings the poster back; rewinding would show a blank first frame.
  const rest = (i: number, v: HTMLVideoElement) => { if (v.currentTime > 0) { v.load(); fill(i, v); } };

  // Silent autoplay for the chosen film; the other one always rests. A resting
  // film goes back to its first-scene picture, unless someone was listening to it.
  useEffect(() => {
    films.current.forEach((v, i) => {
      if (!v || (i === on && seen)) return;
      v.pause();
      if (i !== on || !sound) rest(i, v);
    });
    if (seen && !sound && !matchMedia('(prefers-reduced-motion: reduce)').matches) films.current[on]?.play().catch(() => {});
  }, [on, seen, sound]);

  const start = (i: number, loud: boolean) => {
    const v = films.current[i]!;
    v.muted = !loud;
    v.currentTime = 0;
    if (loud) v.play().catch(() => {});
  };
  const pick = (i: number) => { if (i !== on) { start(i, sound); setOn(i); } };
  // Only films someone chose to hear are counted; the silent loop isn't.
  const choose = (i: number) => { if (i !== on && sound) track('film_play', { film: FILMS[i].key }); pick(i); };
  const playWithSound = () => { start(on, true); setSound(true); track('film_play', { film: FILMS[on].key }); };

  const keys = (e: KeyboardEvent) => {
    const to = { ArrowRight: (on + 1) % 2, ArrowLeft: (on + 1) % 2, Home: 0, End: 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    choose(to);
    tabs.current[to]?.focus();
  };

  return (
    <div data-reveal>
      <div className="bf-tabs" role="tablist" aria-label="Choose a film" onKeyDown={keys} style={{ '--on': on } as CSSProperties}>
        {FILMS.map((f, i) => (
          <button key={f.key} ref={el => { tabs.current[i] = el; }} type="button" role="tab" id={`bf-tab-${f.key}`} aria-controls={`bf-${f.key}`} aria-selected={i === on} tabIndex={i === on ? 0 : -1} onClick={() => choose(i)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[f.key]}</svg>{f.name}
          </button>
        ))}
      </div>
      <div className="bf" ref={box}>
        <div className="bf-films">
          {FILMS.map((f, i) => (
            <div key={f.key} role="tabpanel" id={`bf-${f.key}`} aria-labelledby={`bf-tab-${f.key}`} className={i === on ? 'is-on' : undefined}>
              <video ref={el => { films.current[i] = el; }} poster={`${f.src}.jpg`} muted controls={sound && i === on} playsInline preload="none" aria-label={f.label}
                onTimeUpdate={e => fill(i, e.currentTarget)} onEnded={() => { if (i !== on) return; if (sound) { track('film_complete', { film: f.key }); rest(i, films.current[i]!); } else pick(1 - i); }}>
                <source src={`${f.src}-phone.mp4`} type="video/mp4" media="(max-width: 760px)" />
                <source src={`${f.src}.mp4`} type="video/mp4" />
                <track kind="captions" src={`${f.src}.vtt`} srcLang="en-GB" label="English" />
              </video>
            </div>
          ))}
        </div>
        {!sound && (
          <button type="button" className="bf-sound" onClick={playWithSound}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.500z" /></svg>Play with sound
          </button>
        )}
      </div>
      <details className="bf-words">
        <summary>Read the transcripts</summary>
        {FILMS.map(f => <p key={f.key}><b>{f.name}.</b> {transcript(f)}</p>)}
      </details>
    </div>
  );
}
