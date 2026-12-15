/**
 * Real client videos that already play on the homepage, reused as examples on
 * the service and industry pages. `still` is the second used for the poster.
 */
import { SITE_URL } from '@/lib/blog';

const BASE = 'https://res.cloudinary.com/dbjelnbfj/video/upload';

const CLIP_DATA = {
  'prepkitchen-taste': { id: 'v1782048333/tsv-website/prepkitchen-ugc', still: 5, seconds: 33, client: 'Prep Kitchen', kind: 'UGC ad', title: 'Taste test', text: 'A creator tries the meals at home and reacts on camera, so the food does the selling.' },
  'prepkitchen-problem': { id: 'v1782048447/tsv-website/ugc-2', still: 1, seconds: 19, client: 'Prep Kitchen', kind: 'UGC ad', title: 'Problem first', text: 'Opens on “Is this you?” and a few everyday problems, then brings in the meals.' },
  'prepkitchen-podcast': { id: 'v1782048316/tsv-website/prepkitchen-podcast', still: 3, seconds: 31, client: 'Prep Kitchen', kind: 'paid social ad', title: 'Podcast style', text: 'Filmed like a podcast clip, so it opens on a conversation instead of a product shot.' },
  'plum-story': { id: 'v1782048468/tsv-website/ugc-3', still: 5, seconds: 31, client: 'Plum', kind: 'UGC ad', title: 'Money story', text: 'A personal money story told while cutting up fruit, with the disclaimer on screen.' },
  'plum-scripted': { id: 'v1782048297/tsv-website/plum-scripted', still: 8, seconds: 34, client: 'Plum', kind: 'paid social ad', title: 'Scripted scene', text: 'Someone who said they were saving money gets caught with the shopping bags, and the app is the explanation.' },
  'plum-debate': { id: 'v1782048269/tsv-website/plum-hifi', still: 1, seconds: 35, client: 'Plum', kind: 'paid social ad', title: 'Agree or disagree', text: 'Two people debate whether buying a house today is impossible. The app comes in at the end.' },
  'habito-cities': { id: 'v1782048070/tsv-website/habito-street', still: 1, seconds: 20, client: 'Habito', kind: 'street interview', title: 'Would you rather', text: 'A mortgage broker gets people talking about where in the UK they’d rather live.' },
  'unicompare-list': { id: 'v1782048505/tsv-website/unicompare-street', still: 10, seconds: 42, client: 'Uni Compare', kind: 'street interview', title: 'Guess the list', text: 'People guess which degrees produce the most millionaires, and the list fills in as they go.' },
  'aiapply-quiz': { id: 'v1782047854/tsv-website/aiapply-street', still: 4, seconds: 12, client: 'AIApply', kind: 'street interview', title: 'Quick quiz', text: 'People try to spot the right Teams logo. Anyone watching can play along.' },
} as const;

export type ClipKey = keyof typeof CLIP_DATA;

export function getClips(keys: readonly ClipKey[]) {
  return keys.map(key => {
    const c = CLIP_DATA[key];
    return {
      ...c,
      key,
      name: `${c.client} ${c.kind}: ${c.title.toLowerCase()}`,
      src: `${BASE}/q_auto,w_540,vc_h264/${c.id}.mp4`,
      poster: `${BASE}/so_${c.still},w_540,q_auto,f_jpg/${c.id}.jpg`,
    };
  });
}

/** VideoObject entries for a page's JSON-LD. */
export function clipSchema(keys: readonly ClipKey[]) {
  return getClips(keys).map(c => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: c.name,
    description: c.text,
    thumbnailUrl: c.poster,
    contentUrl: c.src,
    uploadDate: '2026-06-21T14:25:00+01:00',
    duration: `PT${c.seconds}S`,
    publisher: { '@id': `${SITE_URL}/#organization` },
  }));
}
