import type { Metadata } from 'next';
import { Page } from '../PageParts';
import { SITE_URL } from '@/lib/blog';
import CookieSettingsLink from './CookieSettingsLink';

export const metadata: Metadata = {
  title: 'Privacy Policy | The Social Vision',
  description: 'How The Social Vision Ltd collects, uses and protects personal information on thesocialvision.co.uk, including cookies and audit applications.',
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: { title: 'Privacy Policy | The Social Vision', url: `${SITE_URL}/privacy`, siteName: 'The Social Vision', type: 'website', images: ['/opengraph-image'] },
};

const UPDATED = '9 October 2026';
const CONTACT_EMAIL = 'zahira@thesocialvision.co.uk';

export default function PrivacyPage() {
  return (
    <Page>
      <main className="pg-main pg-legal pg-prose pg-text">
        <h1>Privacy policy</h1>
        <p>Last updated {UPDATED}</p>

        <p>This policy explains what personal information The Social Vision collects through this website, why, and what you can do about it. We keep it short and plain on purpose.</p>

        <h2>Who we are</h2>
        <p>
          The Social Vision Ltd (&ldquo;The Social Vision&rdquo;, &ldquo;we&rdquo;) is a London-based short-form content agency, registered in England and Wales.
          Registered office: 184 Winchester House, Bond Way, Bracknell, RG12 1LE. We are the controller of the personal information described here.
          For anything about your data, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>

        <h2>What we collect and why</h2>
        <div className="pg-table" data-plain="true">
          <table>
            <thead><tr><th>When</th><th>What</th><th>Why, and our lawful basis</th></tr></thead>
            <tbody>
              <tr>
                <td>You apply for a free social media audit</td>
                <td>Name, work email, company, job title, website or social handle, platforms you use, monthly social budget, team size, your biggest challenge, and how you heard about us</td>
                <td>To decide whether an audit fits, prepare for it and follow up. Legitimate interests, and steps you ask us to take before any contract.</td>
              </tr>
              <tr>
                <td>You book a discovery call or audit</td>
                <td>The details you enter in the booking form (via HubSpot), and anything you tell us on the call</td>
                <td>To hold the call and talk about working together. Steps before a contract, and legitimate interests.</td>
              </tr>
              <tr>
                <td>You browse the site</td>
                <td>Pages visited, how you arrived (for example a search engine or AI assistant), device and approximate location</td>
                <td>To understand which pages help people find us. With cookies only if you accept them (see Cookies); otherwise cookieless, aggregate measurement only.</td>
              </tr>
              <tr>
                <td>You email us</td>
                <td>Your email and what you send</td>
                <td>To reply. Legitimate interests.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>We don&rsquo;t sell personal information, and we don&rsquo;t use it for automated decisions with legal or similar effects. The audit budget question decides whether we offer an audit slot; a person reviews every application.</p>
        <p>If you are a creator applying to our creator network, that happens on our separate creator portal and its own privacy notice applies.</p>

        <h2>Who we share it with</h2>
        <p>Only with the services that run this website and our sales process, each acting on our instructions:</p>
        <ul>
          <li><strong>HubSpot</strong>: CRM, meeting booking and (if you accept cookies) website analytics. Our account is hosted in HubSpot&rsquo;s EU data centre.</li>
          <li><strong>Google Analytics</strong>: website analytics.</li>
          <li><strong>Vercel</strong>: website hosting, and cookieless visit counts (Vercel Web Analytics) showing which pages are viewed and which site you came from, without cookies or anything that identifies you.</li>
          <li><strong>MongoDB Atlas</strong>: storage for audit applications.</li>
          <li><strong>Resend</strong>: sends us a notification email when you apply.</li>
          <li><strong>Cloudinary</strong>: hosts the videos on this site (it sees standard request data such as your IP address).</li>
        </ul>
        <p>Some of these providers are based in, or have staff in, the United States. Where personal information leaves the UK, it is protected by the UK&rsquo;s adequacy regulations (including the UK–US data bridge) or by the International Data Transfer Addendum to standard contractual clauses.</p>

        <h2 id="cookies">Cookies</h2>
        <p>We only set analytics cookies if you click &ldquo;Accept&rdquo; in the cookie banner. If you reject or ignore it, Google Analytics runs in consent mode without cookies, and HubSpot&rsquo;s tracking code isn&rsquo;t loaded. We also count page views with Vercel Web Analytics, which doesn&rsquo;t use cookies or store anything on your device, so it runs whether or not you accept.</p>
        <div className="pg-table" data-plain="true">
          <table>
            <thead><tr><th>Cookie</th><th>Set by</th><th>Purpose</th><th>Lasts</th></tr></thead>
            <tbody>
              <tr><td><code>_ga</code>, <code>_ga_*</code></td><td>Google Analytics</td><td>Tells visits apart so we can count them</td><td>Up to 2 years</td></tr>
              <tr><td><code>hubspotutk</code>, <code>__hstc</code>, <code>__hssc</code>, <code>__hssrc</code></td><td>HubSpot</td><td>Links a booking to how you first found us</td><td>Session to 6 months</td></tr>
            </tbody>
          </table>
        </div>
        <p>Your choice is saved in your browser (not a cookie) so we don&rsquo;t ask again. You can change it at any time: <CookieSettingsLink />.</p>

        <h2>How long we keep it</h2>
        <ul>
          <li>Audit applications and enquiries we don&rsquo;t take further: up to 24 months, then deleted.</li>
          <li>Clients: for the length of the relationship and up to 6 years afterwards, for legal and accounting reasons.</li>
          <li>Analytics data: 14 months in Google Analytics.</li>
        </ul>

        <h2>Your rights</h2>
        <p>You can ask us for a copy of your information, to correct it, to delete it, to restrict or object to how we use it, or to move it to another service. You can object at any time to us contacting you about our services. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we&rsquo;ll respond within one month.</p>
        <p>If you&rsquo;re unhappy with how we&rsquo;ve handled your information, please tell us first. You can also complain to the Information Commissioner&rsquo;s Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk</a>.</p>

        <h2>Changes</h2>
        <p>If we change how we use personal information, we&rsquo;ll update this page and the date at the top.</p>
      </main>
    </Page>
  );
}
