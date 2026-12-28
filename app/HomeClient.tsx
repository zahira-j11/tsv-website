'use client';
import { useState, useEffect, useRef } from 'react';
import BrandFilm from './BrandFilm';
import useScrollMotion from './useScrollMotion';
import { track, isHubSpotBooking } from '@/lib/analytics';
import { BOOK_CALL_HREF } from '@/lib/caseStudies';
import ChallengeCards from './ChallengeCards';
import HomeNav from './HomeNav';
import WorkButton from './WorkButton';
import BookLink from './BookLink';
import HofVideos from './HofVideos';
import Orbs from './Orbs';
import HofStats, { HOF_STATS, statText } from './HofStats';
import LogoCarousel from './LogoCarousel';
import CaseCards from './CaseCards';
import PricingCards from './PricingCards';
import BookingSection from './BookingSection';
import Testimonials from './Testimonials';
import SiteFooter from './SiteFooter';
import Faqs from './Faqs';
import ServicesSection, { posterOf } from './ServicesSection';

// ─── Brand Palette ─────────────────────────────────────────
const BG   = '#FFFFFF';
const WH   = '#FFFFFF';
const P    = '#7C01FF';
const PB   = '#A200FF';
const PD   = '#21005D';
const MAG  = '#E820A4';
const PMAG = '#FF7ED3';
const GRN  = '#08F683';
const YEL  = '#FFD600';
const MU   = 'rgba(33,0,93,0.86)';
const BR   = '#E4DCFF';
/** Sticky header height: 14px gap above the nav + the 54px nav. */
const HEADER_H = 68;
const DISP: React.CSSProperties = { fontFamily: 'var(--font-display)' };

// ─── Phone mockup data ─────────────────────────────────────
const PHONES = [
  { bg:'linear-gradient(165deg,#1a0535 0%,#5a1a9a 55%,#0d0520 100%)', tag:'Street Interview', handle:'@thesocialvision', caption:'POV: We asked Londoners about money 🎤', likes:'4.2M', comments:'89K' },
  { bg:'linear-gradient(165deg,#06051a 0%,#1e2080 55%,#0a0840 100%)', tag:'Creator-Led',     handle:'@habito',          caption:'This changed my mortgage search forever 🏠', likes:'2.1M', comments:'34K' },
  { bg:'linear-gradient(165deg,#15052a 0%,#5a1888 55%,#0d0520 100%)', tag:'Social Production',handle:'@plum_app',        caption:'The savings trick nobody tells you 💸', likes:'8.7M', comments:'156K' },
  { bg:'linear-gradient(165deg,#0e1525 0%,#1e3a70 55%,#060d25 100%)', tag:'Remote UGC',       handle:'@prepkitchen',     caption:'Honest 30-day review 👀', likes:'1.8M', comments:'28K' },
  { bg:'linear-gradient(165deg,#1a0a28 0%,#6a1a98 55%,#100518 100%)', tag:'Paid Production',  handle:'@asos_uk',         caption:'Summer drop. Just landed ✨', likes:'3.2M', comments:'67K' },
  { bg:'linear-gradient(165deg,#080e22 0%,#282a8a 55%,#050818 100%)', tag:'Paid Production',  handle:'@monzo',           caption:'Wait until the end… 🤯', likes:'12.4M', comments:'220K' },
];
type PhoneData = typeof PHONES[0];

// ─── Phone component ────────────────────────────────────────
// `load` stays false on phones, where the phone stack is hidden, so the hero
// videos (about 14 MB together) are never downloaded there.
function Phone({ phone, rotate = 0, scale = 1, cls = '', videoSrc, load = true }: { phone: PhoneData; rotate?: number; scale?: number; cls?: string; videoSrc?: string; load?: boolean }) {
  const vRef = useRef<HTMLVideoElement>(null);
  // autoPlay alone doesn't always fire when the source is added after mount.
  useEffect(() => { if (load && videoSrc) vRef.current?.play().catch(() => {}); }, [load, videoSrc]);
  return (
    <div className={cls} style={{ width:160, height:326, borderRadius:32, background:'#E9E1F7', overflow:'hidden', transform:`rotate(${rotate}deg) scale(${scale})`, position:'relative', boxShadow:'0 18px 44px rgba(20,0,60,0.38)', flexShrink:0 }}>
      {/* Full-screen video (when provided) */}
      {videoSrc && (
        <video ref={vRef} src={load ? videoSrc : undefined} autoPlay muted loop playsInline
          style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', zIndex:0 }} />
      )}
      {/* Background (fallback when no video) */}
      {!videoSrc && <div style={{ position:'absolute', inset:0, background:phone.bg }} />}

      {/* UI chrome — only shown when no video */}
      {!videoSrc && <>
        <div style={{ position:'relative', zIndex:2, height:26, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 12px' }}>
          <span style={{ fontSize:8, color:'rgba(255,255,255,0.85)', fontWeight:600 }}>9:41</span>
          <div style={{ position:'absolute', left:'50%', transform:'translateX(-50%)', width:34, height:8, background:'#000', borderRadius:'0 0 8px 8px', border:'1px solid rgba(255,255,255,0.15)', borderTop:'none' }} />
          <span style={{ fontSize:7, color:'rgba(255,255,255,0.7)' }}>▐▐▐</span>
        </div>
        <div style={{ position:'absolute', top:34, left:0, right:0, display:'flex', justifyContent:'center', gap:14, zIndex:2 }}>
          <span style={{ fontSize:8, color:'rgba(255,255,255,0.4)', fontWeight:500 }}>Following</span>
          <span style={{ fontSize:8, color:'#fff', fontWeight:700, borderBottom:'1.5px solid #fff', paddingBottom:1 }}>For You</span>
        </div>
        <div style={{ position:'absolute', top:34, right:7, zIndex:2 }}>
          <span style={{ background:'rgba(124,1,255,0.85)', color:'#fff', fontSize:6, fontWeight:700, padding:'2px 6px', borderRadius:4, letterSpacing:'.04em', textTransform:'uppercase' }}>{phone.tag}</span>
        </div>
        <div style={{ position:'absolute', right:6, bottom:52, display:'flex', flexDirection:'column', alignItems:'center', gap:8, zIndex:2 }}>
          {[['❤️', phone.likes],['💬', phone.comments],['🔗','Share'],['♫','Sound']].map(([icon,label],j)=>(
            <div key={j} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:1 }}>
              <span style={{ fontSize:14 }}>{icon}</span>
              <span style={{ fontSize:6, color:'rgba(255,255,255,0.75)', fontWeight:600 }}>{label}</span>
            </div>
          ))}
        </div>
        <div style={{ position:'absolute', bottom:42, left:8, right:40, zIndex:2 }}>
          <div style={{ fontSize:7, color:'rgba(255,255,255,0.75)', fontWeight:600, marginBottom:3 }}>{phone.handle}</div>
          <div style={{ fontSize:7, color:'rgba(255,255,255,0.88)', lineHeight:1.4, fontWeight:400 }}>{phone.caption}</div>
        </div>
        <div style={{ position:'absolute', bottom:0, left:0, right:0, zIndex:2, height:38, background:'rgba(0,0,0,0.55)', display:'flex', alignItems:'center', justifyContent:'space-around', padding:'0 8px' }}>
          {['🏠','🔍','➕','📥','👤'].map((ic,j)=>(
            <span key={j} style={{ fontSize:j===2?18:13, opacity:j===2?1:0.55 }}>{ic}</span>
          ))}
        </div>
      </>}
    </div>
  );
}

// ─── Data ──────────────────────────────────────────────────
const TICKER = ['TikTok','Instagram Reels','YouTube Shorts','Street Interviews','Creator-Led Organic','Organic Social Productions','Paid Social Productions','Remote Creator UGC','Organic Growth','Zero Ad Spend','500+ Creators','500M+ Views'];

// Default hall-of-fame cards shown when backend has no data yet
const HOF_DEFAULTS = [
  { contentType:'Street Interview',    distribution:'Organic', clientName:'AIApply',      clientLogoColor:'#6B63DE', viewCount:'1M+',   videoSrc:'https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782047854/tsv-website/aiapply-street.mp4',      logoSrc:undefined },
  { contentType:'Street Interview',    distribution:'Organic', clientName:'Habito',       clientLogoColor:'#FF6B6B', viewCount:'1.5M+', videoSrc:'https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048070/tsv-website/habito-street.mp4',       logoSrc:'/logos/habito.png' },
  { contentType:'Paid Social Production',distribution:'Paid',    clientName:'Plum',         clientLogoColor:'#7C3AED', viewCount:'200K+', videoSrc:'https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048297/tsv-website/plum-scripted.mp4',       logoSrc:'/logos/plum.png' },
  { contentType:'Street Interview',    distribution:'Organic', clientName:'Blackbullion', clientLogoColor:'#1A1033', viewCount:'200K+', videoSrc:'https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782047906/tsv-website/blackbullion-street.mp4', logoSrc:'/logos/blackbullion.png' },
  { contentType:'Remote Creator UGC',  distribution:'Paid',    clientName:'Prep Kitchen', clientLogoColor:'#D97706', viewCount:'800K+', videoSrc:'https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048333/tsv-website/prepkitchen-ugc.mp4',     logoSrc:'/logos/prepkitchen.png' },
  { contentType:'Podcast',             distribution:'Paid',    clientName:'Prep Kitchen', clientLogoColor:'#D97706', viewCount:'',      videoSrc:'https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048316/tsv-website/prepkitchen-podcast.mp4', logoSrc:'/logos/prepkitchen.png' },
  { contentType:'Paid Social Production',distribution:'Paid',    clientName:'Plum',         clientLogoColor:'#7C3AED', viewCount:'',      videoSrc:'https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048269/tsv-website/plum-hifi.mp4',           logoSrc:'/logos/plum.png' },
  { contentType:'Street Interview',    distribution:'Organic', clientName:'Uni Compare',  clientLogoColor:'#2563EB', viewCount:'1M+',   videoSrc:'https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048505/tsv-website/unicompare-street.mp4',   logoSrc:'/logos/unicompare.png' },
  { contentType:'Street Interview',    distribution:'Organic', clientName:'Habito',       clientLogoColor:'#FF6B6B', viewCount:'4M+',   videoSrc:'https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048063/tsv-website/habito-street-2.mp4',     logoSrc:'/logos/habito.png' },
];

// A small still for each default card, so the carousel shows pictures before any video loads.
const hofPoster = (src: string) => posterOf(src).replace('/q_auto/', '/w_420,q_auto/');

const SERVICES = [
  {
    key:'street-interviews', group:'Organic', tag:'Street Interview Content', icon:'🎤',
    bg:'linear-gradient(165deg,#3a0088,#A200FF 55%,#21005D)', accent:P,
    thumbs:['https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048070/tsv-website/habito-street.mp4','https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782047854/tsv-website/aiapply-street.mp4','https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048505/tsv-website/unicompare-street.mp4'],
    desc:'Presenter-led conversations with the public. Real, unscripted reactions that feel native to social.',
    modalDesc:'We build a question strategy around your brand, product or industry. Then a presenter from our network, of your choice, takes it to the street. The answers are unscripted, and we edit them into short-form videos that feel completely native to TikTok and Reels. Because the content features real people rather than actors or spokespeople, it naturally builds trust and curiosity.',
    whenBest:'When you want to grow your audience and reach people who have never heard of your brand. Street interviews travel well organically and consistently pull in views from outside your existing following.',
    bestFor:'Consumer brands, fintech and lifestyle companies that want to build awareness at scale without relying on paid ads.',
  },
  {
    key:'organic-productions', group:'Organic', tag:'Organic Social Productions', icon:'🎬',
    bg:'linear-gradient(165deg,#022E00,#06A040 50%,#08F683)', accent:GRN,
    thumbs:['/videos/organic-productions-4.mp4','/videos/organic-productions-3.mp4','/videos/organic-productions-2.mp4'],
    desc:'Game shows, podcasts, skits and social series, fully produced by our team.',
    modalDesc:'For concepts that need more than one person and a phone. We develop the strategy, concepts and scripts and cast the right actors and creators. We plan the studios, locations and props, then direct, film and edit every video. The finish can be lo-fi or polished, whichever suits the idea.',
    whenBest:'When you want a recurring format your audience comes back for, like a game show, podcast or series. Also when an idea needs several people, a location or props to land.',
    bestFor:'Brands with ideas that need multiple actors, a location or props, and teams who want a recognisable series rather than one-off posts.',
  },
  {
    key:'creator-led', group:'Organic', tag:'Creator-Led Organic', icon:'🤝',
    bg:'linear-gradient(165deg,#54153F,#E820A4 55%,#300825)', accent:MAG,
    thumbs:['https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782047871/tsv-website/ambassador-1.mp4','https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782047876/tsv-website/ambassador-2.mp4','https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782047886/tsv-website/ambassador-3.mp4'],
    desc:'One consistent creator representing your brand, building familiarity and trust.',
    modalDesc:'One creator from our network, of your choice, becomes the consistent face of your brand on social and films remotely. We write the content strategy, script and sharpen the hooks, and edit every video. Formats include talking-to-camera, trends, routines and relatable storytelling, so your audience gets to know them and links them with your brand.',
    whenBest:'When your product needs some explanation before someone buys. Explainers, trends and opinion-led videos all work well here, because a familiar face builds trust faster than a rotating cast.',
    bestFor:'Subscription services, DTC brands, health and wellness, and fintech companies where trust and familiarity play a big role in the buying decision.',
  },
  {
    key:'paid-productions', group:'Paid', tag:'Paid Social Productions', icon:'✨',
    bg:'linear-gradient(165deg,#21005D,#5B01FF 55%,#0d0030)', accent:'#5B01FF',
    thumbs:['https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048214/tsv-website/hifi-ad-1.mp4','https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048226/tsv-website/hifi-ad-2.mp4','https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048247/tsv-website/hifi-ad-3.mp4'],
    desc:'Fully produced paid creative: game-show concepts, scripted street interviews and presenter-led ads.',
    modalDesc:'For paid social ideas that need a more involved shoot. We develop the hook and creative strategy, cast the actors and creators, and plan locations and props. Then we direct, film and edit every asset for Meta, TikTok and YouTube. The look can range from natural and lo-fi to cinematic.',
    whenBest:'When you have a specific message to land and a talking head won\'t carry it. Interactions, storylines and visual concepts hold attention, and a steady supply of fresh concepts stops ad fatigue.',
    bestFor:'Fintech, consumer app, e-commerce and DTC brands spending on paid social, with concepts that need multiple talent, locations or props.',
  },
  {
    key:'remote-ugc', group:'Paid', tag:'Remote Creator UGC', icon:'📱',
    bg:'linear-gradient(165deg,#3a0025,#E820A4 45%,#FF7ED3)', accent:PMAG,
    thumbs:['https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048333/tsv-website/prepkitchen-ugc.mp4','https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048447/tsv-website/ugc-2.mp4','https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782048468/tsv-website/ugc-3.mp4'],
    desc:'Ads developed by us and filmed remotely by creators. Built for high-volume testing.',
    modalDesc:'We develop the hook and creative brief and match the right creator from our network, who films each concept remotely. We then edit and polish every video so it looks native in the feed: POVs, testimonials, demos and problem-solution ads. Creators film in parallel, so you can test lots of angles at once.',
    whenBest:'When trust is the thing standing between someone and a purchase. We often use formats like stitches and reactions to show a problem and solution in a way that feels completely native to the platform rather than like an ad.',
    bestFor:'Product-led brands where social proof drives purchases, and performance teams testing lots of angles.',
  },
  {
    key:'youtube-ads', group:'Paid', tag:'YouTube Ads', icon:'▶️', wide:true,
    bg:'#FFE3F4', accent:PMAG,
    thumbs:['/videos/youtube-ads-1.mp4','/videos/youtube-ads-2.mp4','/videos/youtube-ads-3.mp4'],
    desc:'Widescreen ads made for YouTube, from comedy sketches to talking-head explainers.',
    modalDesc:'Ads planned and filmed in widescreen for YouTube, rather than cropped from a vertical video. We write the hook and script, cast the actors or presenter, then direct, film and edit every ad. Formats include sketches, couple vlogs and talking heads, with your product shown on screen.',
    whenBest:'When your product needs a little longer to explain. A strong opening earns the watch, then the story has room to show how it works.',
    bestFor:'Fintech, app and consumer brands already running paid social, and teams who want to add YouTube to the mix.',
  },
];

const CHALLENGES = [
  { title:'Time', body:'Planning, scripting, filming, editing and posting every week quickly becomes another full-time job.' },
  { title:'Expertise', body:'Knowing what people actually want to watch takes more than simply posting consistently.' },
  { title:'Resources', body:'Get the strategists, creators, production and editing capacity without building an entire team in-house.' },
];


// Phrased the way buyers ask AI assistants, and answered in the first
// sentence, because those answers get quoted. Also published as FAQPage
// schema below, so keep each answer plain text.
const FAQS = [
  { q:'Are you based in London?',                          a:"Yes. The Social Vision is a London-based short-form content agency, and we work with apps and consumer brands across the UK." },
  { q:'Can you work alongside our in-house team and other agencies?', a:"Yes. We slot in around your team. We can be a full-service extension or purely handle the creator and production side while your team leads strategy. We're used to both." },
  { q:'Can you handle organic content and paid creative together?', a:"Yes, and our most popular package does both: organic content that builds your audience on TikTok, Reels and Shorts, and paid creative (Paid Social Productions and Remote Creator UGC) your performance team can test and scale. Plum uses us for paid social creative; Habito and Uni Compare for organic." },
  { q:'How do you work with our brand guidelines and sign-off?', a:"Every creator is briefed to your brand guidelines, and you approve concepts before we shoot. Revisions are included, so nothing goes live until your team is happy with it." },
  { q:'Do you work with regulated brands?',                a:"Yes. Much of our work is for fintech and mortgage brands such as Plum and Habito, so disclaimers and your compliance team's sign-off are built into every brief." },
  { q:'What results have you got?',                        a:"Habito reached 25M organic views in 8 months with zero ad spend. Uni Compare passed 1M views in its first 8 weeks. TALAB went from launch, with no audience, to 6,000 users. Each one is written up on our case studies page." },
  { q:'How is pricing structured?',                        a:"A monthly retainer, scoped to your goals, the formats you need and how much content you want each month, on a 3-month initial term. Strategy, creators, production, revisions and reporting are all included." },
  { q:'How quickly can we get started?',                   a:"First content goes live within 14–21 days of signing. Week 1 is strategy and creator matching. Week 2 is production. Week 3 is your first batch live." },
  { q:'How does the creator network work?',                a:"We manage a vetted network of 500+ UK creators across a wide range of niches, styles, and platforms, all briefed to your brand guidelines. You don't manage them. We do." },
];

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

// ─── Backend reel type ─────────────────────────────────────
interface ReelData {
  _id: string;
  type: 'hall-of-fame' | 'service';
  src: string;
  poster?: string;
  contentType?: string;
  distribution?: string;
  clientName?: string;
  clientLogoColor?: string;
  viewCount?: string;
  serviceKey?: string;
  order: number;
}

// ─── Stat counter ─────────────────────────────────────────
function StatCounter({ target, suffix, active, fmt }: { target:number; suffix:string; active:boolean; fmt?: (v:number)=>string }) {
  // The server renders the real total, so crawlers and AI fetchers that don't
  // run scripts read "500M+" rather than "0M+". In the browser the total stays
  // hidden (see [data-count-pending] in globals.css) until the count-up starts.
  const [val, setVal] = useState(target);
  const [pending, setPending] = useState(true);
  useEffect(() => {
    if (!active) return;
    setPending(false);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVal(target); return; }
    setVal(0);
    let raf = 0;
    const t0 = performance.now(), dur = 1800;
    const tick = (now: number) => {
      // The first frame's timestamp can fall just before t0; clamp so the
      // eased value never dips below zero ("-2M+").
      const p = Math.min(Math.max((now - t0) / dur, 0), 1);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);
  return <span data-count-pending={pending ? '' : undefined}>{fmt ? fmt(val) : `${val}${suffix}`}</span>;
}

// ─── Page ──────────────────────────────────────────────────
export default function MarketingPage() {
  const [menu,setMenu]         = useState(false);
  const [scrolled,setScrolled] = useState(false);
  const [name,setName]         = useState('');
  const [email,setEmail]       = useState('');
  const [company,setCompany]   = useState('');
  const [sent,setSent]         = useState(false);
  const [reels,setReels]       = useState<ReelData[]>([]);
  const hofRef                 = useRef<HTMLDivElement>(null);


  useScrollMotion();

  // The hero phone stack only shows above 768px; below that its videos stay unloaded.
  const [desktop,setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)');
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Promo banner: remember dismissal, and measure its height so the nav
  // and hero can sit below it at whatever size it renders.

  // The discovery calendar is a HubSpot embed; it tells the page when a
  // booking goes through, which is the conversion that matters most.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => { if (isHubSpotBooking(e)) track('call_booked', { location:'homepage_calendar' }); };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Other pages link to /#book-a-call: go to the calendar on arrival.
  useEffect(() => {
    const open = () => {
      if (window.location.hash !== '#book-a-call') return;
      track('calendar_open',{ location:'link' });
      window.setTimeout(() => document.getElementById('contact')?.scrollIntoView(), 0);
      // Drop the hash so a second click on a #book-a-call link fires again.
      history.replaceState(null, '', window.location.pathname + window.location.search);
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);

  // Fetch backend videos
  useEffect(() => {
    fetch('/api/reels')
      .then(r => r.ok ? r.json() : { reels:[] })
      .then(d => setReels(d.reels ?? []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h, { passive:true });
    return () => window.removeEventListener('scroll', h);
  }, []);


  // Derived: hall-of-fame reels (or fallback to defaults)
  const hofReels = reels.filter(r => r.type === 'hall-of-fame');
  const hofCards = hofReels.length > 0 ? hofReels : null;

  // Service video lookup
  const serviceVideos = (key: string) => reels.filter(r => r.type === 'service' && r.serviceKey === key).slice(0, 3);

  const scrollHof = (dir: 'left' | 'right') => {
    if (!hofRef.current) return;
    hofRef.current.scrollBy({ left: dir === 'right' ? 460 : -460, behavior:'smooth' });
  };

  const go = (id:string) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior:'smooth' }); };
  const bookCall = (location:string) => {
    track('cta_click',{ location });
    track('calendar_open',{ location });
    go('contact');
  };
  const inp: React.CSSProperties = { padding:'14px 18px', borderRadius:12, border:`1.5px solid ${BR}`, background:WH, color:PD, fontSize:'var(--t-small)', outline:'none', width:'100%', boxSizing:'border-box', fontFamily:'inherit' };
  const btnP: React.CSSProperties = { display:'inline-block', background:`linear-gradient(135deg,${P},${PB})`, color:'#fff', fontSize:'var(--t-small)', fontWeight:700, padding:'10px 20px', borderRadius:100, textDecoration:'none', cursor:'pointer', border:'none', fontFamily:'inherit' };

  return (
    <div style={{ background:BG }}>
    {/* Sticky header. The gap above the nav is padding, not the nav's margin:
        a margin would collapse through to the page and leave a strip of body
        background showing above it. The negative bottom margin lets the hero
        (and its orbs) run up behind the nav instead of starting below it in a
        hard line. */}
    <div style={{ position:'sticky', top:0, zIndex:200, fontFamily:'var(--font-sans)', background:'transparent', paddingTop:14, minHeight:HEADER_H, marginBottom:-HEADER_H }}>
      <HomeNav go={go} onBook={()=>bookCall('nav_book')} />
      {/* ══ NAV ══════════════════════════════════════════════ */}
      <nav className={`mkt-nav mkt-show-mobile${scrolled?' mkt-nav-scrolled':''}`} style={{ position:'relative', margin:'0 auto', zIndex:100, width:'min(1200px,calc(100% - 32px))', height:54, background:'rgba(255,255,255,0.94)', backdropFilter:'blur(24px)', borderRadius:100, border:`1px solid ${BR}`, boxShadow:'0 4px 28px rgba(33,0,93,0.10), 0 1px 0 rgba(255,255,255,0.8) inset', transition:'box-shadow 320ms' }}>
        <div style={{ height:'100%', padding:'0 10px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:16 }}>
          {/* Logo icon */}
          <a href="/" aria-label="The Social Vision home" className="mkt-nav-logo" style={{ display:'flex', alignItems:'center', textDecoration:'none', flexShrink:0 }}>
            <img src="/logos/tsv-logo-mark.png" alt="The Social Vision" style={{ width:38, height:38, borderRadius:'50%', objectFit:'cover', flexShrink:0 }} />
          </a>
          <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
            <button onClick={()=>setMenu(!menu)} className="mkt-show-mobile mkt-nav-menu-btn" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu}
              style={{ width:42, height:42, borderRadius:'50%', background:PD, border:'none', color:'#fff', cursor:'pointer', padding:0, boxShadow:'0 6px 20px rgba(33,0,93,0.28)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" style={{ display:'block', margin:'0 auto' }}>
                {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        {menu&&(
          <div className="mkt-nav-menu" style={{ background:BG, borderTop:`1px solid ${BR}`, padding:'16px 28px 24px', borderRadius:'0 0 28px 28px' }}>
            {([['How it works','how-it-works'],['Services','services'],['Case studies','cases'],['Pricing','pricing']] as [string,string][]).map(([l,id])=>(
              <button key={id} onClick={()=>go(id)} style={{ display:'block', width:'100%', textAlign:'left', background:'none', border:'none', color:MU, fontSize:'var(--t-body)', fontWeight:600, cursor:'pointer', padding:'12px 0', borderBottom:`1px solid ${BR}`, fontFamily:'inherit' }}>{l}</button>
            ))}
            <a href="/blog" onClick={()=>setMenu(false)} style={{ display:'block', color:MU, fontSize:'var(--t-body)', fontWeight:600, textDecoration:'none', padding:'12px 0', borderBottom:`1px solid ${BR}` }}>Blog</a>
            <a href="https://www.tsvportal.co.uk/portal/login" target="_blank" rel="noopener noreferrer" onClick={()=>setMenu(false)} style={{ display:'block', color:MU, fontSize:'var(--t-body)', fontWeight:600, textDecoration:'none', padding:'12px 0', borderBottom:`1px solid ${BR}` }}>Client Portal</a>
            <a href="https://www.tsvportal.co.uk/creator" target="_blank" rel="noopener noreferrer" onClick={()=>setMenu(false)} style={{ display:'block', color:MU, fontSize:'var(--t-body)', fontWeight:600, textDecoration:'none', padding:'12px 0', borderBottom:`1px solid ${BR}` }}>Creator Portal</a>
            <a href={BOOK_CALL_HREF} onClick={e=>{ e.preventDefault(); bookCall('nav_book_mobile'); }} style={{ display:'block', background:PD, color:'#fff', textAlign:'center', fontWeight:700, fontSize:'var(--t-small)', padding:14, borderRadius:100, textDecoration:'none', marginTop:16 }}>Book a call</a>
          </div>
        )}
      </nav>
    </div>

    <div className="mkt-page" style={{ fontFamily:'var(--font-sans)', background:BG, color:PD, overflowX:'clip' }}>

      {/* ══ HERO ═════════════════════════════════════════════ */}
      <section className="mkt-hero" style={{ position:'relative', paddingTop:HEADER_H, display:'flex', alignItems:'center', overflowX:'clip', background:BG }}>
        <Orbs orbs={[
          { size:500, color:YEL,  opacity:0.45, cls:'mkt-orb-c', top:'8%',    left:'-4%'  },
          { size:420, color:P,    opacity:0.18, cls:'mkt-orb-a', top:'-8%',   right:'-6%' },
          { size:280, color:MAG,  opacity:0.22, cls:'mkt-orb-b', bottom:'14%',right:'4%'  },
        ]} />

        <div className="mkt-hero-inner" style={{ position:'relative', zIndex:1, maxWidth:1320, margin:'0 auto', padding:'92px 48px 72px', width:'100%', display:'flex', alignItems:'center', gap:72 }}>

          {/* Left: copy */}
          <div className="mkt-hero-copy" style={{ flex:'1 1 780px', minWidth:0 }}>

            <h1 className="mkt-hero-h1" style={{ fontFamily:'var(--font-display)', fontSize:'var(--t-hero)', fontWeight:800, lineHeight:1, letterSpacing:'-.055em', marginBottom:18, color:PD }}>
              Your brand{' '}<br className="mkt-br-m" />
              deserves{' '}<br className="mkt-br-d" />
              more{' '}<br className="mkt-br-m" />
              than{' '}<em className="mkt-gradient-text" style={{ fontStyle:'normal' }}>300 views.</em>
            </h1>

            <p className="mkt-h3" style={{ fontSize:'var(--t-body)', color:MU, maxWidth:560, textWrap:'pretty', lineHeight:1.7, marginBottom:28, fontWeight:400 }}>
              Imagine never having to think about what to post, who’s going to film it or whether anyone’s going to watch it. We handle your organic social and paid ad creative from idea to finished content.
            </p>


            <WorkButton onClick={()=>go('hall-of-fame')} />

          </div>

          {/* Right: phone stack — bigger */}
          <div className="mkt-hidden-mobile mkt-phones-in" style={{ flex:'0 0 auto', display:'flex', alignItems:'center', position:'relative' }}>
            <div style={{ position:'absolute', inset:-80, background:`radial-gradient(circle, rgba(124,1,255,0.22) 0%, transparent 68%)`, pointerEvents:'none' }} />
            <div style={{ display:'flex', alignItems:'center', gap:0, position:'relative' }}>
              <div className="mkt-float-a" style={{ marginTop:56, marginRight:-20, zIndex:1 }}>
                <Phone phone={PHONES[0]} rotate={-9} scale={1.16} videoSrc="/videos/hero-back-left.mp4?v=2" load={desktop} />
              </div>
              <div className="mkt-float-b" style={{ zIndex:3 }}>
                <Phone phone={PHONES[2]} rotate={0} scale={1.44} videoSrc="https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1785166780/tsv-website/hero3.mp4" load={desktop} />
              </div>
              <div className="mkt-float-c" style={{ marginTop:56, marginLeft:-20, zIndex:1 }}>
                <Phone phone={PHONES[4]} rotate={9} scale={1.16} videoSrc="https://res.cloudinary.com/dbjelnbfj/video/upload/q_auto,f_auto/v1782049284/tsv-website/hero2.mp4" load={desktop} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ TRUSTED BY BRANDS ════════════════════════════════ */}
      <div style={{ background:BG, padding:'28px 0 34px' }}>
        <div style={{ fontSize:'var(--t-body)', fontWeight:400, color:MU, textAlign:'center', marginBottom:20 }}>Trusted by brands including:</div>
        <LogoCarousel />
      </div>

      {/* ══ HALL OF FAME ══════════════════════════════════════ */}
      <section id="hall-of-fame" className="mkt-curve" style={{ padding:'72px 0 64px', background:PD, position:'relative', overflow:'hidden' }}>
        {/* Big colourful gradient circles scattered behind everything */}
        {[
          { size:480, color:P,    opacity:0.28, top:'-15%', left:'5%',   cls:'mkt-orb-a' },
          { size:380, color:MAG,  opacity:0.24, top:'20%',  right:'-4%', cls:'mkt-orb-b' },
          { size:320, color:YEL,  opacity:0.26, bottom:'5%',left:'35%',  cls:'mkt-orb-c' },
        ].map((o,i)=>(
          <div key={i} className={o.cls} style={{ position:'absolute', width:o.size, height:o.size, borderRadius:'50%', background:`radial-gradient(circle, ${o.color}CC 0%, ${o.color}AA 60%, ${o.color}22 85%, transparent 100%)`, opacity:o.opacity, filter:'blur(3px)', top:o.top, bottom:(o as any).bottom, left:(o as any).left, right:(o as any).right, pointerEvents:'none' }} />
        ))}

        {/* Heading */}
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 28px', marginBottom:24, position:'relative', zIndex:1 }}>
          <div data-reveal>
            <h2 style={{ ...DISP, fontSize:'var(--t-h2)', fontWeight:800, letterSpacing:'-.055em', color:WH, marginBottom:0, textAlign:'center' }}>Check Out Our Previous Work</h2>
          </div>
        </div>

        <HofVideos items={hofCards
          ? hofCards.map((r,i) => ({ key:`${i}`, card:{ contentType:r.contentType||'', distribution:r.distribution||'Organic', clientName:r.clientName||'', viewCount:r.viewCount||'' }, videoSrc:r.src||undefined, poster:r.poster }))
          : HOF_DEFAULTS.map((card,i) => ({ key:`${i}`, card, videoSrc:card.videoSrc, poster:hofPoster(card.videoSrc) }))} />
        <HofStats count={(i, active) => <StatCounter target={HOF_STATS[i].n} suffix={HOF_STATS[i].suffix} active={active} fmt={v => statText(v, i)} />} />
        <BookLink location="work_book" className="bl bl-light bl-row" onBook={bookCall} />
      </section>

      {/* ══ CHALLENGES ════════════════════════════════════════ */}
      <section className="mkt-under-next" style={{ padding:'110px 28px', background:BG, position:'relative', overflow:'hidden' }}>
        <Orbs orbs={[
          { size:380, color:P,   opacity:0.16, cls:'mkt-orb-a', top:'-5%',   right:'-5%' },
          { size:260, color:YEL, opacity:0.50, cls:'mkt-orb-e', top:'35%',   right:'10%' },
          { size:220, color:MAG, opacity:0.18, cls:'mkt-orb-c', bottom:'5%', left:'-3%'  },
        ]} />
        <div style={{ maxWidth:1200, margin:'0 auto', position:'relative', zIndex:1 }}>
          <div data-reveal style={{ maxWidth:860, marginBottom:64 }}>
            <h2 style={{ ...DISP, fontSize:'var(--t-h2)', fontWeight:800, letterSpacing:'-.055em', color:PD, lineHeight:1.05 }}>The Challenge</h2>
          </div>
          <ChallengeCards items={CHALLENGES} />
        </div>
      </section>

      {/* ══ HOW IT WORKS ══════════════════════════════════════ */}
      <section id="how-it-works" className="mkt-curve" style={{ padding:'88px 28px 72px', background:PD, position:'relative', overflow:'hidden' }}>
        <Orbs orbs={[
          { size:360, color:GRN, opacity:0.22, cls:'mkt-orb-a', bottom:'5%', left:'-4%'  },
          { size:300, color:YEL, opacity:0.32, cls:'mkt-orb-h', bottom:'20%',right:'10%' },
          { size:280, color:P,   opacity:0.20, cls:'mkt-orb-e', top:'-8%',   right:'-4%' },
        ]} />
        <div style={{ maxWidth:1200, margin:'0 auto', position:'relative', zIndex:1 }}>
          <div data-reveal style={{ marginBottom:44, textAlign:'center' }}>
            <h2 style={{ ...DISP, fontSize:'var(--t-h2)', fontWeight:800, letterSpacing:'-.055em', color:WH, lineHeight:1.1, maxWidth:800, margin:'0 auto', textWrap:'balance' }}>How we solve the problem</h2>
          </div>
          <BrandFilm />
          <BookLink location="steps_book" className="bl bl-light bl-row" onBook={bookCall} />
        </div>
      </section>

      {/* ══ TESTIMONIALS ══════════════════════════════════════ */}
      <Testimonials />

      {/* ══ SERVICES ══════════════════════════════════════════ */}
      <ServicesSection services={SERVICES} onBook={()=>bookCall('services')}><BookLink location="services_book" className="bl bl-row" onBook={bookCall} /></ServicesSection>

      {/* ══ CASE STUDIES ══════════════════════════════════════ */}
      <section id="cases" style={{ padding:'110px 28px 0', background:WH, position:'relative', overflow:'hidden' }}>
        <Orbs orbs={[
          { size:380, color:PB,  opacity:0.16, cls:'mkt-orb-d', top:'-8%',   right:'-5%' },
          { size:280, color:YEL, opacity:0.45, cls:'mkt-orb-b', top:'45%',   left:'3%'   },
          { size:220, color:MAG, opacity:0.18, cls:'mkt-orb-f', bottom:'5%', left:'-3%'  },
        ]} />
        <div style={{ maxWidth:1200, margin:'0 auto', position:'relative', zIndex:1 }}>
          <div data-reveal style={{ marginBottom:48 }}>
            <h2 style={{ ...DISP, fontSize:'var(--t-h2)', fontWeight:800, letterSpacing:'-.055em', color:PD }}>Case studies</h2>
          </div>
          <CaseCards><BookLink location="cases_book" className="bl bl-soft" onBook={bookCall} /></CaseCards>
        </div>
      </section>

      {/* ══ PRICING ═══════════════════════════════════════════ */}
      <section id="pricing" className="mkt-curve-top" style={{ padding:'110px 28px', background:BG, position:'relative', overflow:'hidden' }}>
        <Orbs orbs={[
          { size:420, color:P,   opacity:0.16, cls:'mkt-orb-b', top:'-10%',  right:'-6%' },
        ]} />
        <div style={{ maxWidth:1200, margin:'0 auto', position:'relative', zIndex:1 }}>
          <div data-reveal style={{ textAlign:'center', marginBottom:48 }}>
            <h2 style={{ ...DISP, fontSize:'var(--t-h2)', fontWeight:800, letterSpacing:'-.055em', color:PD, marginBottom:14 }}>Pricing</h2>
            <p style={{ fontSize:'var(--t-body)', color:PD }}>Monthly retainers from <b>£4,000 + VAT</b></p>
          </div>
          <PricingCards onBook={bookCall} />
        </div>
      </section>

      {/* ══ CTA ═══════════════════════════════════════════════ */}
      <BookingSection />

      {/* ══ FAQ ═══════════════════════════════════════════════ */}
      <section id="faq" className="mkt-under-prev" style={{ padding:'110px 28px', background:BG, position:'relative', overflow:'hidden' }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
        <Orbs orbs={[
          { size:320, color:P,   opacity:0.16, cls:'mkt-orb-c', top:'-8%',   right:'-4%' },
          { size:240, color:YEL, opacity:0.48, cls:'mkt-orb-a', top:'33%',   left:'3%'   },
        ]} />
        <div data-reveal style={{ maxWidth:1200, margin:'0 auto', position:'relative', zIndex:1 }}>
          <h2 style={{ ...DISP, fontSize:'var(--t-h2)', fontWeight:800, letterSpacing:'-.055em', color:PD, marginBottom:40 }}>FAQs</h2>
          <Faqs items={FAQS} columns={2} />
          <BookLink location="faq_book" className="bl bl-row" onBook={bookCall} />
        </div>
      </section>


      {/* ══ FOOTER ════════════════════════════════════════════ */}
      <SiteFooter />
    </div>
    </div>
  );
}
