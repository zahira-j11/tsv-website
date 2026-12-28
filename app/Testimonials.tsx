// Homepage testimonials: one slow row, one card per person with their whole quote.
// The first sentence is set larger. Styles are .tm-* in globals.css.
import { TESTIMONIALS } from '@/lib/caseStudies';

// Order keeps the two Plum quotes apart; the number is the card colour (data-tone).
// The last card and the first sit side by side when the row loops.
const ORDER: [string, number][] = [['Lucinda', 0], ['Georgie', 1], ['Mirkazim', 2], ['Danielle', 3], ['Marc', 4], ['Amy', 5], ['Mandy', 2]];

function Tile({ who, tone, copy }: { who: string; tone: number; copy: boolean }) {
  const t = TESTIMONIALS.find(x => x.name.startsWith(who))!;
  const [first] = t.quote.match(/^[^.!]+[.!]/)!;
  return (
    <figure data-tone={tone} aria-hidden={copy}>
      <blockquote><b>{first}</b> {t.quote.slice(first.length).trim()}</blockquote>
      <figcaption>
        <span style={{ background: t.logoBg }}><img src={t.logoSrc} alt="" style={{ transform: `scale(${t.logoScale})` }} /></span>
        <div><b>{t.name}</b>{t.role}</div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="mkt-under-prev tm">
      <h2 data-reveal>Hear from our clients</h2>
      <div className="tm-row">
        {/* Two copies back to back, so the loop has no visible jump */}
        <div>{[false, true].flatMap(copy => ORDER.map(([who, tone]) => <Tile key={who + copy} who={who} tone={tone} copy={copy} />))}</div>
      </div>
    </section>
  );
}
