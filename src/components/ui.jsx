import { Link } from 'react-router-dom';
import { asset } from '../asset';
import {
  Ambulance,
  BadgeCheck,
  BedDouble,
  CarFront,
  Circle,
  Clock,
  FileText,
  HeartPulse,
  Languages,
  Plane,
  Plus,
  Star,
  Stethoscope,
  Users,
  Video,
} from 'lucide-react';
import { useQuote } from './quoteStore';
import { whatsappLink } from '../data/site';

// Explicit map keeps the bundle small (importing * pulls in every icon).
const ICONS = { Ambulance, BadgeCheck, BedDouble, CarFront, Clock, FileText, HeartPulse, Languages, Plane, Stethoscope, Users, Video };

export function Icon({ name, ...props }) {
  const Cmp = ICONS[name] ?? Circle;
  return <Cmp aria-hidden="true" {...props} />;
}

export function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 9.44 9.45c0 5.21-4.24 9.44-9.46 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.3 11.3 0 0 0 5.37 1.37h.01c6.26 0 11.36-5.1 11.37-11.37 0-3.03-1.18-5.89-3.34-8.04" />
    </svg>
  );
}

// image (optional): { src, position } shown behind the banner text, darkened for legibility.
export function PageHero({ title, intro, crumbs = [], image = null }) {
  return (
    <header className={`page-hero${image ? ' page-hero--image' : ''}`}>
      {image && <img className="page-hero__img" src={image.src} alt="" style={image.position ? { objectPosition: image.position } : undefined} />}
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <span aria-hidden="true">/ </span>
              {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </header>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <Plus size={22} aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Stars() {
  return (
    <div className="quote__stars" aria-label="5 out of 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} aria-hidden="true" />
      ))}
    </div>
  );
}

export function CtaBand({
  title = 'Book a free consultation',
  text = 'A coordinator replies the same day. Hospital opinions and cost estimates usually arrive within 48 hours.',
  context,
}) {
  const { openQuote } = useQuote();
  return (
    <div className="cta-band">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="cta-band__actions">
        <button className="btn btn--teal" onClick={() => openQuote(context)}>
          Book a free consultation
        </button>
        <a className="btn btn--wa" href={whatsappLink('Hello MediPulse, I would like help planning treatment abroad.')} target="_blank" rel="noreferrer">
          <WhatsAppIcon /> Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}

export const initials = (name) =>
  name
    .replace(/\(.*?\)|\b(Assoc|Assist|Prof|Dr|Brig|Maj|Gen|Lt|Col)\b\.?/gi, '')
    .trim()
    .split(/\s+/)
    .filter((w) => /^\p{L}/u.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

export function Flag({ code }) {
  return <img className="flag" src={asset(`/images/flags/${code}.svg`)} alt="" width="20" height="14" />;
}
