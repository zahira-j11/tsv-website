import { BOOK_CALL_HREF } from '@/lib/caseStudies';

/** "Book a call" on the homepage: scrolls to the calendar. Styles are .bl-* in globals.css. */
export default function BookLink({ location, className, onBook }: { location: string; className: string; onBook: (location: string) => void }) {
  return <a href={BOOK_CALL_HREF} className={className} onClick={e => { e.preventDefault(); onBook(location); }}>Book a call</a>;
}
