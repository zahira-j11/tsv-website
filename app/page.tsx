import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/blog';
import { FILMS, transcript } from '@/lib/films';
import MarketingPage from './HomeClient';

// The page itself is a client component, so its metadata lives here. Title,
// description and share image come from the root layout.
export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

/** VideoObject entries for the homepage's JSON-LD. */
const filmSchema = FILMS.map(f => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: f.title,
  description: f.description,
  thumbnailUrl: `${SITE_URL}${f.src}.jpg`,
  contentUrl: `${SITE_URL}${f.src}.mp4`,
  uploadDate: f.uploadDate,
  sameAs: f.youtube,
  duration: `PT${f.seconds}S`,
  inLanguage: 'en-GB',
  transcript: transcript(f),
  publisher: { '@id': `${SITE_URL}/#organization` },
}));

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(filmSchema) }} />
      <MarketingPage />
    </>
  );
}
