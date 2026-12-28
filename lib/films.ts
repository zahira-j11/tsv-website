/**
 * The two brand films on the homepage, with the words spoken in each. The
 * transcripts are shown under the player, used for the captions files
 * (public/videos/*.vtt, written by scripts/film-captions.mjs) and sent to
 * search engines as VideoObject (app/page.tsx). If a film is re-recorded, update it here and
 * run the script again.
 */
export type Film = {
  key: 'organic' | 'paid';
  /** Tab label. */
  name: string;
  src: string;
  /** What the film shows, for screen readers. */
  label: string;
  title: string;
  description: string;
  seconds: number;
  uploadDate: string;
  /** The same film on our YouTube channel. */
  youtube: string;
  /** [start, end, words], in seconds. */
  lines: [number, number, string][];
};

export const FILMS: Film[] = [
  {
    key: 'organic', name: 'Organic social', src: '/videos/how-we-work',
    label: 'How we make organic social videos with your brand, from the idea to the finished video',
    title: 'How The Social Vision makes organic social videos for brands',
    description: 'How The Social Vision, a London short-form content agency, makes organic social videos for brands: the ideas, scripts, creators, filming and editing, with your team approving the work.',
    seconds: 63, uploadDate: '2026-12-28T20:43:42+00:00', youtube: 'https://www.youtube.com/watch?v=gPWy9uJK2fY',
    lines: [
      [0, 2.6, 'Can we post more videos this month?'],
      [2.6, 4.9, 'Everyone loves the idea.'],
      [4.9, 7.4, 'Until you ask who wants to be on camera.'],
      [7.4, 9.6, 'Suddenly, it’s your problem.'],
      [9.6, 12.3, 'Finding the ideas, writing the scripts,'],
      [12.3, 15.4, 'chasing people to film, editing the footage,'],
      [15.4, 18.6, 'all on top of the job you were actually hired to do.'],
      [18.6, 22.2, 'And after all that, 300 views.'],
      [22.2, 23.5, 'There’s a better way.'],
      [23.5, 25.4, 'Meet The Social Vision.'],
      [25.4, 29.2, 'We reverse engineer the viral formats people are already watching'],
      [29.2, 31.4, 'and recreate them for your brand.'],
      [31.4, 33.2, 'Nobody wants to be on camera?'],
      [33.2, 36.1, 'We’ve got over 500 creators who do.'],
      [36.1, 40.4, 'The ideas, the scripts, the talent, the filming, the editing.'],
      [40.4, 41.8, 'We handle it all.'],
      [41.8, 43.6, 'You just hit approve.'],
      [43.6, 44.6, 'The result?'],
      [44.6, 47.1, 'Content people don’t just scroll past.'],
      [47.1, 50.2, 'They stop, they watch, they share.'],
      [50.2, 53.6, 'We’ve helped brands go from hundreds of views to millions'],
      [53.6, 56.9, 'without their marketing teams having to step in front of a camera.'],
      [56.9, 59.7, 'You run the marketing. We’ll make the content.'],
      [59.7, 61.6, 'Book a call with The Social Vision.'],
    ],
  },
  {
    key: 'paid', name: 'Paid social', src: '/videos/how-we-work-paid',
    label: 'How we make paid social ads with your brand, from two hooks per ad to finished ads in the sizes you need',
    title: 'How The Social Vision makes paid social ads for brands',
    description: 'How The Social Vision, a London paid social creative agency, makes ads for brands to test: different hooks and angles, from creator-made UGC to high production ads, with your team approving the scripts.',
    seconds: 69, uploadDate: '2026-12-28T20:43:42+00:00', youtube: 'https://www.youtube.com/watch?v=x51wuHsDRRA',
    lines: [
      [0, 3.6, 'How many different ad creatives are you testing right now?'],
      [3.6, 5.6, 'Two? Three?'],
      [5.6, 12.4, 'Meta says creative diversification can reduce your cost per acquisition by up to 32%.'],
      [12.4, 16.6, 'But producing that much creative? That’s another job in itself.'],
      [16.6, 22, 'Writing briefs, chasing creators, organising shoots, going back and forth on edits.'],
      [22, 24.6, 'And you’re still guessing what works.'],
      [24.6, 27, 'That’s where The Social Vision comes in.'],
      [27.2, 31.2, 'We reverse engineer winning creatives and rebuild them for your brand.'],
      [31.2, 34.8, 'Different hooks, different angles, different reasons to buy.'],
      [34.8, 40.6, 'Strategically designed so you can test what works, understand why and double down on your winners.'],
      [40.6, 47.2, 'With over 500 creators, we produce everything from authentic UGC to high production ad creatives.'],
      [47.2, 53.2, 'The talent, the scripts, the videographers, the locations, the props, all taken care of.'],
      [53.2, 55.2, 'You just approve the scripts.'],
      [55.4, 58.4, 'Ten days later, your ads are ready to review.'],
      [59.6, 62.8, 'More creative, more testing, less guesswork.'],
      [64.4, 68, 'Your ad creatives, done for you. Book a call today.'],
    ],
  },
];

export const transcript = (f: Film) => f.lines.map(l => l[2]).join(' ');
