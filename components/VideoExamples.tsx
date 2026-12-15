import { getClips, type ClipKey } from '@/lib/clips';

const DISP: React.CSSProperties = { fontFamily: 'var(--font-display)' };

/** Three playable 9:16 client videos in cards; a swipe row on phones. */
export default function VideoExamples({ clips }: { clips: readonly ClipKey[] }) {
  return (
    <>
      <style>{`
        .clip-row { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 14px; }
        @media (max-width: 700px) {
          .clip-row { grid-template-columns: repeat(3, 70%); overflow-x: auto; scroll-snap-type: x mandatory; margin: 0 -20px; padding: 0 20px 6px; scroll-padding: 0 20px; scrollbar-width: none; }
          .clip-row::-webkit-scrollbar { display: none; }
          .clip-row > figure { scroll-snap-align: start; }
        }
      `}</style>
      <div className="clip-row">
        {getClips(clips).map(c => (
          <figure key={c.key} style={{ margin: 0, background: '#FFFFFF', border: '1.5px solid #E4DCFF', borderRadius: 18, padding: 10 }}>
            <video controls playsInline preload="none" poster={c.poster} src={c.src} aria-label={c.name}
              style={{ display: 'block', width: '100%', aspectRatio: '9 / 16', objectFit: 'cover', borderRadius: 12, background: '#21005D' }} />
            <figcaption style={{ padding: '12px 6px 6px' }}>
              <span style={{ display: 'block', fontSize: 12.5, fontWeight: 700, color: '#7C01FF' }}>{c.client}</span>
              <span style={{ ...DISP, display: 'block', fontSize: 16, fontWeight: 800, color: '#21005D', margin: '2px 0 6px' }}>{c.title}</span>
              <span style={{ display: 'block', fontSize: 14, lineHeight: 1.6, color: 'rgba(33,0,93,0.72)' }}>{c.text}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
