import { getClips, type ClipKey } from '@/lib/clips';

/** Three playable 9:16 client videos; a swipe row on phones. */
export default function VideoExamples({ clips }: { clips: readonly ClipKey[] }) {
  return (
    <div className="pg-clips">
      {getClips(clips).map(c => (
        <figure key={c.key}>
          <video controls playsInline preload="none" poster={c.poster} src={c.src} aria-label={c.name} />
          <figcaption><b>{c.title}</b><span>{c.client}</span>{c.text}</figcaption>
        </figure>
      ))}
    </div>
  );
}
