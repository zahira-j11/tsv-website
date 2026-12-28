import type { ReactNode } from 'react';

/** `id` goes on the answer: following a link to it opens the card. */
type Faq = { q: string; a: ReactNode; id?: string };

/**
 * Questions as soft cards that open one at a time, on the homepage and every other page.
 * Plain <details>, so the answers are always in the HTML for search engines and AI to read.
 * Styles are .fq-* in pages.css.
 */
export default function Faqs({ items, columns = 1 }: { items: readonly Faq[]; columns?: 1 | 2 }) {
  const split = columns === 2 ? Math.ceil(items.length / 2) : items.length;
  return (
    <div className="fq" data-columns={columns}>
      {[items.slice(0, split), items.slice(split)].filter(c => c.length).map((col, c) => (
        <div key={c}>
          {col.map((f, i) => (
            // A shared name means opening one closes the last
            <details key={f.q} open={c + i === 0} {...{ name: 'faq' }}>
              <summary><h3>{f.q}</h3><i aria-hidden="true" /></summary>
              <div id={f.id}>{f.a}</div>
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}
