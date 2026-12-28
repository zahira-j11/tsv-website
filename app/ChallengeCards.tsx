// "The Challenge" cards: a small diagram that shows the point, then the words.
// The diagrams are decorative (aria-hidden); the title and body carry the meaning.

const DAYS: [string, string][] = [['Mon', 'Planning'], ['Tue', 'Scripting'], ['Wed', 'Filming'], ['Thu', 'Editing'], ['Fri', 'Posting']];

const Alert = ({ children }: { children: string }) => <span className="ch-alert">{children}</span>;

// A week with every day already taken up by content jobs
const Week = () => (
  <div className="ch-week">
    <div className="ch-week-head"><strong>This week</strong></div>
    {DAYS.map(([d, t]) => <div key={d} className="ch-day"><span>{d}</span><b>{t}</b></div>)}
    <Alert>No time left!</Alert>
  </div>
);

// Posting regularly, and nobody watching
const Views = () => (
  <div className="ch-views">
    {['212 views', '300 views', '187 views'].map((v, i) => (
      <div key={v} className="ch-post" data-main={i === 1}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
        {i !== 1 && <span>{v}</span>}
      </div>
    ))}
    <Alert>Only 300 views</Alert>
  </div>
);

// One person where a whole team should be
const Team = () => (
  <div className="ch-team">
    <svg className="ch-lines" viewBox="0 0 320 260" aria-hidden="true"><path d="M58 54 160 130 262 54M58 206l102-76 102 76" /></svg>
    {['Strategist', 'Creator', 'Producer', 'Editor'].map(r => <div key={r} className="ch-role"><i>?</i><span>{r}</span></div>)}
    <div className="ch-you">You</div>
    <Alert>Team of one</Alert>
  </div>
);

const DIAGRAMS = [Week, Views, Team];

export default function ChallengeCards({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="ch-grid">
      {items.map((c, i) => {
        const Diagram = DIAGRAMS[i];
        return (
          <div key={c.title} className="ch-card" data-reveal data-reveal-delay={String(i * 0.12)}>
            <div className="ch-art" aria-hidden="true"><Diagram /></div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </div>
        );
      })}
    </div>
  );
}
