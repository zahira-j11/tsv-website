// Client logos in two moving rows, with the industries we work in set between them.
import { Fragment } from 'react';
import Image from 'next/image';

type Logo = { file: string; name: string; w: number; h: number };
// w/h keep the logos looking the same size: similar lettering height, nothing taller than 44px
// (Habito's is a tall mark with small lettering, so it gets 56).
const L = (file: string, name: string, w: number, h: number) => ({ file, name, w, h });

// Every pill in a row is followed by the same number of logos, and `span` is the
// fixed distance from one pill to the next, so the pills stay evenly spaced.
const ROWS: { span: number; groups: [string, Logo[]][] }[] = [
  { span: 580, groups: [
    ['Fintech', [L('habito', 'Habito', 47, 56), L('plum', 'Plum', 106, 33), L('freetrade', 'Freetrade', 122, 31)]],
    ['Apps', [L('cino', 'Cino', 100, 35), L('yoodee', 'Yoodee', 58, 44), L('amber', 'Amber', 98, 24)]],
    ['Education', [L('blackbullion', 'Blackbullion', 128, 16), L('uni-compare', 'Uni Compare', 96, 43), L('student-room', 'The Student Room', 112, 36)]],
  ] },
  { span: 430, groups: [
    ['Consumer', [L('simba', 'Simba', 114, 27), L('fr', 'Fr.', 66, 30)]],
    ['Health', [L('supernutrio', 'SuperNutrio', 126, 22), L('cannaray', 'Cannaray', 128, 14)]],
    ['Food & Bev', [L('years', 'Years', 92, 39), L('talab', 'TALAB', 112, 23)]],
    ['AI & Tech', [L('hey-savi', 'Hey Savi', 58, 42), L('applicaa-one', 'Applicaa One', 122, 23)]],
  ] },
];

// Line icons on a 24px grid, one per industry
const ICONS: Record<string, string> = {
  'Fintech': 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM2 10h20M6 15h4',
  'Apps': 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
  'Education': 'M12 4 1.5 9.5 12 15l10.5-5.5zM6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22.5 9.5V16',
  'Consumer': 'M5 8h14l1 13H4zM8.5 11V6.5a3.5 3.5 0 0 1 7 0V11',
  'Health': 'M12 21S3 15.5 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.500-9 12-9 12zM7 12h2.500l1.500-3 2 5 1.500-2H17',
  'Food & Bev': 'M7 2v20M3.500 2v5a3.500 3.500 0 0 0 7 0V2M18 22V2c-2.500 1-4 4-4 7.500V14h4',
  'AI & Tech': 'M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM10 10h4v4h-4zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3',
};

export default function LogoCarousel() {
  return (
    <div className="lc">
      {ROWS.map((row, r) => (
        <div key={r} className="lc-row" data-reverse={r === 1}>
          {/* Four copies so the loop never shows a gap on wide screens; only the first is announced. */}
          {[0, 1, 2, 3].map(copy => (
            <ul key={copy} aria-hidden={copy > 0}>
              {row.groups.map(([ind, logos], g) => {
                const gap = (row.span - logos.reduce((t, l) => t + l.w, 0)) / (logos.length + 1);
                const first = copy === 0 && r === 0 && g === 0;
                return (
                  <Fragment key={ind}>
                    <li className="lc-ind"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[ind]} /></svg>{ind}</li>
                    {logos.map((l, i) => (
                      <li key={l.file} style={{ marginLeft: gap, marginRight: i === logos.length - 1 ? gap : 0 }}>
                        <Image src={`/logos/trim/${l.file}.png`} alt={copy ? '' : l.name} width={l.w} height={l.h} priority={first} loading={first ? undefined : copy === 0 ? 'eager' : 'lazy'} />
                      </li>
                    ))}
                  </Fragment>
                );
              })}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
