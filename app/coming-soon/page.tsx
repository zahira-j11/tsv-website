import type { Metadata } from 'next';
import { Page } from '../PageParts';

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function ComingSoonPage() {
  return (
    <Page>
      <main className="pg-main pg-end">
        <h1>We&apos;re building something great.</h1>
        <p>This feature is on its way. In the meantime, book a call with our team and we&apos;ll get you set up directly.</p>
        <a className="pg-btn" href="https://meetings-eu1.hubspot.com/thesocialvision/social-discovery-call-" target="_blank" rel="noopener noreferrer">Book a call</a>
      </main>
    </Page>
  );
}
