// Writes public/videos/how-we-work*.vtt from the lines in lib/films.ts.
// Run: node scripts/film-captions.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const t = s => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
for (const film of readFileSync('lib/films.ts', 'utf8').split("key: '").slice(1)) {
  const src = film.match(/src: '([^']+)'/)?.[1];
  if (!src) continue;
  const lines = [...film.matchAll(/\[([\d.]+), ([\d.]+), '([^']+)'\]/g)];
  writeFileSync(`public${src}.vtt`, 'WEBVTT\n\n' + lines.map(([, a, b, w]) => `${t(+a)} --> ${t(+b)}\n${w}\n`).join('\n'));
  console.log(src, lines.length, 'lines');
}
