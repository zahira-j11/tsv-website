'use client';
// Homepage booking section: a creator video and what the call covers, next to HubSpot's
// calendar. Styles are .bk-* in globals.css.
import { track } from '@/lib/analytics';
import { Film } from './ServicesSection';

const EMAIL = 'zahira@thesocialvision.co.uk';
const COVERS = ['Your goals and what’s getting in the way', 'What we’d take off your plate', 'The content and formats we’d recommend', 'Relevant results from brands like yours', 'Scope, pricing and next steps'];
const Tick = () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4.5 10.5 3.6 3.6 7.4-8" /></svg>;

export default function BookingSection() {
  return (
    <section id="contact" className="mkt-curve bk">
      <div className="bk-in">
        <div className="bk-copy">
          {/* First 9.7s of organic-productions-1: opens and ends on the two of them back to back */}
          <Film src="/videos/booking-back-to-back-wide.mp4" />
          <div>
            <h2>Want to post content like this? <span>Let&rsquo;s talk.</span></h2>
            <p>Book a discovery call and we&rsquo;ll walk you through what handing social over to us would look like for your brand.</p>
            <h3>In 45 minutes, we&rsquo;ll cover:</h3>
            <ul>{COVERS.map(c => <li key={c}><Tick />{c}</li>)}</ul>
            <p className="bk-email">Can&rsquo;t find a time that works? Email <a href={`mailto:${EMAIL}`} onClick={() => track('cta_click', { location: 'calendar_email' })}>{EMAIL}</a> and we&rsquo;ll find one.</p>
          </div>
        </div>
        {/* The wrapper trims HubSpot's white margin and tints its grey-blue purple */}
        <div className="bk-cal">
          <iframe src="https://meetings-eu1.hubspot.com/thesocialvision/social-discovery-call-?embed=true" title="Book a discovery call" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
