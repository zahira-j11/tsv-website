'use client';
// Hall of Fame videos, laid out like posts in a feed: client and format at the bottom,
// views under the play button, and "Organic social" or "Paid social" in the top corner.
import { ReactNode, useRef, useState } from 'react';

type Card = { contentType: string; distribution: string; clientName: string; viewCount: string };
export type HofItem = { key: string; card: Card; videoSrc?: string; poster?: string };

const PlayIcon = () => <svg viewBox="0 0 12 14" fill="currentColor" aria-hidden="true"><path d="M1 2v10a1 1 0 0 0 1.5.86l8-5a1 1 0 0 0 0-1.72l-8-5A1 1 0 0 0 1 2z" /></svg>;

// Only organic videos carry a view count
const viewsOf = (c: Card) => (c.distribution !== 'Paid' ? c.viewCount : '');
// "Paid Social Production" -> "Social production", "Remote Creator UGC" -> "Remote creator UGC"
const formatOf = (c: Card) => c.contentType.replace(/^Paid /, '').split(' ').map((w, i) => (w === w.toUpperCase() ? w : i ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase())).join(' ');

function Video({ item, children }: { item: HofItem; children?: ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const toggle = () => {
    const v = ref.current;
    if (!v || !item.videoSrc) return;
    if (playing) v.pause(); else v.play().catch(() => setPlaying(false));
    setPlaying(!playing);
  };
  return (
    <button type="button" className="hl-video" data-playing={playing} onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} ${item.card.clientName} video: ${formatOf(item.card)}`}>
      {item.videoSrc && <video ref={ref} src={item.videoSrc} poster={item.poster} playsInline loop preload={item.poster ? 'none' : 'metadata'} />}
      <i className="hl-play"><PlayIcon /></i>
      {children}
    </button>
  );
}

export default function HofVideos({ items }: { items: HofItem[] }) {
  // Rendered twice so the scroll loops without a jump
  return (
    <div className="mkt-edge-fade hl-clip"><div className="mkt-hof-scroll hl-track">
      {['a', 'b'].flatMap(k => items.map(i => {
        const views = viewsOf(i.card);
        return (
          <div key={k + i.key} className="hl-card" data-views={!!views}>
            <Video item={i}>
              <span className="hl-kind">{i.card.distribution === 'Paid' ? 'Paid social' : 'Organic social'}</span>
              <span className="hl-post"><b>{i.card.clientName}</b><span>{formatOf(i.card)}</span></span>
              {views && <span className="hl-count"><b>{views}</b>views</span>}
            </Video>
          </div>
        );
      }))}
    </div></div>
  );
}
