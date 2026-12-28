'use client';
// "Our three-step formula": the three steps side by
// side: formats we search, the two actors cast, and that
// finished ad. Styles are .ps-* in globals.css; the
// cards are .ch-card.
import { useEffect, useRef } from 'react';

const VIDEO = 'https://res.cloudinary.com/dbjelnbfj/video/upload/';
const PLUM = 'v1782048269/tsv-website/plum-hifi';

// Stock headshots standing in for the network around the two real actors
const OTHERS = ['01', '07', '12', '14', '08', '18', '13', '10', '17', '16'];

const Tick = () => <svg className="ps-tick" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

// Formats we search through, each with a small icon
const FORMATS: [string, string][] = [
  ['Street quiz', 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21'],
  ['Taste test', 'M7 3v7a2.5 2.5 0 0 1-5 0V3M4.5 12.5V21M12 16a5 5 0 0 0 10 0zM14 12c0-2 2-2 2-4M18.5 12c0-2 2-2 2-4'],
  ['Podcast clip', 'M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z'],
  ['This or that', 'M3 5h7v14H3zM14 5h7v14h-7z'],
  ['Ranking', 'M3 21v-7h6v7M9 21V4h6v17M15 21V10h6v11M2 21h20'],
];

// What the search lands on: any video that is taking off, not one format
const Viral = () => (
  <svg className="ps-viral" viewBox="0 0 180 180" preserveAspectRatio="xMidYMid slice">
    <rect x="-90" y="-90" width="360" height="360" fill="#DCC8FF" />
    <circle cx="90" cy="92" r="76" fill="#F0E9FD" />
    {/* The video */}
    <rect x="52" y="26" width="76" height="130" rx="15" fill="#21005D" />
    <rect x="58" y="32" width="64" height="118" rx="10" fill="#7C01FF" />
    <circle cx="90" cy="86" r="19" fill="#fff" />
    <path d="M85 77.500v17l14-8.500z" fill="#7C01FF" stroke="#7C01FF" strokeWidth="3" strokeLinejoin="round" />
    <path d="M67 130h34M67 139h22" className="ps-mark" stroke="#C79BFF" />
    {/* Likes and views going up */}
    <rect x="18" y="50" width="46" height="38" rx="13" fill="#fff" />
    <path d="M41 80c-7-5-12-9-12-15 0-7 9-8 12-2 3-6 12-5 12 2 0 6-5 10-12 15z" fill="#E820A4" />
    <rect x="114" y="38" width="50" height="42" rx="13" fill="#fff" />
    <path d="M124 69l9-9 7 6 13-15M144 50.500h9.500V60" className="ps-mark" stroke="#7C01FF" />
  </svg>
);

const Format = () => (
  <>
    <div className="ps-head">Research<b>We spot what’s going viral</b></div>
    <div className="ps-search">
      <div className="ps-bar"><svg viewBox="0 0 24 24"><path d="M10.500 4a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13zM15.500 15.500L20 20" /></svg>Viral formats</div>
      <div className="ps-finds">
        <div className="ps-hit"><Viral /></div>
        {FORMATS.map(([name, d]) => <div key={name} className="ps-find"><svg viewBox="0 0 24 24"><path d={d} /></svg>{name}</div>)}
        <svg className="ps-glass" viewBox="0 0 100 100"><path d="M66 66l24 24" stroke="#21005D" strokeWidth="13" strokeLinecap="round" /><circle cx="42" cy="42" r="33" fill="#fff" fillOpacity=".28" stroke="#21005D" strokeWidth="8" /></svg>
      </div>
    </div>
  </>
);

const Casting = () => (
  <>
    <div className="ps-head">Casting<b>We match the right faces to the idea</b></div>
    <div className="ps-wall">
      {[1, 2].map(n => (
        <div key={n} className="ps-pick">
          <img src={`/creators/plum/actor-${n}.jpg`} alt="" loading="lazy" />
          <span><Tick />Actor {n}</span>
        </div>
      ))}
      {OTHERS.map(n => <div key={n}><img src={`/creators/creator-${n}.webp`} alt="" loading="lazy" /></div>)}
    </div>
  </>
);

// Plays silently, and only while it is on screen
function Finished() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    obs.observe(v);
    return () => obs.disconnect();
  }, []);
  return (
    <>
      <div className="ps-head">Production<b>We film your version</b></div>
      <video ref={ref} src={`${VIDEO}q_auto:good,f_mp4,vc_h264,w_960/${PLUM}.mp4`} poster={`${VIDEO}so_1,w_960,q_auto:good,f_jpg/${PLUM}.jpg`} muted loop playsInline preload="none" />
    </>
  );
}

const STEPS = [
  { title: 'Find the format', body: 'We scour the internet for viral formats. Our aim is to recreate them from your brand’s perspective.', Art: Format },
  { title: 'Cast creators', body: 'Never agonise over who’s going to be on camera again. We activate our 500+ creator network and cast the right people for you.', Art: Casting },
  { title: 'Make it yours', body: 'Consistent, high-quality content delivered on time, every time.', Art: Finished },
];

export default function ProcessSteps() {
  return (
    <div className="ps">
      {STEPS.map(({ title, body, Art }, i) => (
        <div key={title} className="ch-card" data-reveal data-reveal-delay={String(i * 0.12)}>
          <div className="ch-art" aria-hidden="true"><Art /></div>
          <h3><span>{i + 1}</span>{title}</h3>
          <p>{body}</p>
        </div>
      ))}
    </div>
  );
}
