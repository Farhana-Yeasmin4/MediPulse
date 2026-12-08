import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, ChevronRight, FileText, HeartPulse, ListChecks, Search, X } from 'lucide-react';
import { Flag, initials } from './ui';
import { posts } from '../data/content';
import { destinations } from '../data/destinations';
import { doctors } from '../data/doctors';
import { hospitals } from '../data/hospitals';
import { specialties, specialtyName } from '../data/specialties';
import { lowestPrice, treatments, usd } from '../data/treatments';

/*
  Full-screen search: country filter, tabs with counts, and results grouped in
  columns. All data is local, so results update as you type.
*/

const destByName = Object.fromEntries(destinations.map((d) => [d.name, d]));
const destBySlug = Object.fromEntries(destinations.map((d) => [d.slug, d]));

const GROUPS = [
  { key: 'treatment', label: 'Treatments', badge: 'Treatment' },
  { key: 'doctor', label: 'Doctors', badge: 'Doctor' },
  { key: 'hospital', label: 'Hospitals', badge: 'Hospital' },
  { key: 'list', label: 'Top lists', badge: 'List' },
  { key: 'article', label: 'Articles', badge: 'Article' },
];

function buildIndex() {
  const items = [];

  for (const t of treatments) {
    const spec = specialtyName(t.specialty);
    items.push({
      type: 'treatment',
      title: t.name,
      sub: spec,
      price: t.prices,
      from: lowestPrice(t),
      countries: Object.keys(t.prices).filter((c) => t.prices[c] != null),
      to: `/treatments/${t.slug}`,
      hay: `${t.name} ${spec} ${t.summary}`,
    });
  }

  for (const d of doctors) {
    const dest = destByName[d.country];
    const spec = specialtyName(d.specialty);
    items.push({
      type: 'doctor',
      title: d.name,
      sub: d.position && d.position !== d.name ? d.position : spec,
      meta: d.experience ? `${d.experience} years of experience` : spec,
      place: d.country,
      flag: dest?.flag,
      countries: dest ? [dest.slug] : [],
      to: `/doctors/${d.slug}`,
      hay: `${d.name} ${d.position} ${spec} ${d.expertise.join(' ')} ${d.country}`,
    });
  }

  for (const h of hospitals) {
    const dest = destBySlug[h.country];
    items.push({
      type: 'hospital',
      title: h.name,
      sub: `${h.accreditation.join(' and ')} accredited, ${h.beds} beds`,
      place: `${h.city}, ${dest?.name ?? ''}`,
      flag: dest?.flag,
      image: h.image,
      countries: [h.country],
      to: `/hospitals/${h.slug}`,
      hay: `${h.name} ${h.city} ${dest?.name} ${h.specialties.map(specialtyName).join(' ')}`,
    });
  }

  // Ready-made lists: specialists or hospitals for a specialty in a country.
  for (const s of specialties) {
    for (const dest of destinations) {
      const nDoc = doctors.filter((d) => d.specialty === s.slug && d.country === dest.name).length;
      if (nDoc) {
        items.push({
          type: 'list',
          icon: 'doctors',
          title: `Best ${s.name} doctors in ${dest.name}`,
          sub: `${nDoc} ${nDoc === 1 ? 'doctor' : 'doctors'}`,
          place: dest.name,
          flag: dest.flag,
          countries: [dest.slug],
          to: `/doctors?specialty=${s.slug}&country=${encodeURIComponent(dest.name)}`,
          hay: `best top ${s.name} ${s.blurb} doctors specialists ${dest.name}`,
        });
      }
      const nHosp = hospitals.filter((h) => h.country === dest.slug && h.specialties.includes(s.slug)).length;
      if (nHosp) {
        items.push({
          type: 'list',
          icon: 'hospitals',
          title: `Top ${s.name} hospitals in ${dest.name}`,
          sub: `${nHosp} ${nHosp === 1 ? 'hospital' : 'hospitals'}`,
          place: dest.name,
          flag: dest.flag,
          countries: [dest.slug],
          to: `/hospitals?specialty=${s.slug}&country=${dest.slug}`,
          hay: `best top ${s.name} ${s.blurb} hospitals ${dest.name}`,
        });
      }
    }
  }

  for (const p of posts) {
    const text = `${p.title} ${p.excerpt}`;
    items.push({
      type: 'article',
      title: p.title,
      sub: p.excerpt,
      meta: `${p.tag}, ${p.minutes} min read`,
      countries: destinations.filter((d) => text.includes(d.name)).map((d) => d.slug),
      to: `/blog/${p.slug}`,
      hay: `${text} ${p.tag}`,
    });
  }

  return items.map((i) => ({ ...i, hay: i.hay.toLowerCase(), lowerTitle: i.title.toLowerCase() }));
}

const INDEX = buildIndex();
const SUGGESTIONS = ['Knee replacement', 'Cancer', 'IVF', 'Liver transplant', 'Apollo', 'Bumrungrad', 'Medical visa'];
const PANEL_LIMIT = 6;
const TAB_LIMIT = 60;

function runSearch(words, country) {
  const out = [];
  for (const item of INDEX) {
    if (country && !item.countries.includes(country)) continue;
    if (words.length && !words.every((w) => item.hay.includes(w))) continue;
    const score = !words.length ? 0 : item.lowerTitle.startsWith(words[0]) ? 0 : words.every((w) => item.lowerTitle.includes(w)) ? 1 : 2;
    out.push({ ...item, score });
  }
  return out.sort((a, b) => a.score - b.score);
}

function Highlight({ text, words }) {
  if (!words.length) return text;
  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'gi'));
  return parts.map((part, i) =>
    i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>,
  );
}

function Thumb({ item }) {
  if (item.image) return <img className="sr-thumb" src={item.image} alt="" loading="lazy" />;
  if (item.type === 'doctor') return <span className="sr-thumb sr-thumb--person" aria-hidden="true">{initials(item.title)}</span>;
  const Icon =
    item.type === 'treatment' ? HeartPulse : item.type === 'article' ? FileText : item.type === 'hospital' || item.icon === 'hospitals' ? Building2 : ListChecks;
  return (
    <span className={`sr-thumb sr-thumb--icon sr-thumb--${item.type}`} aria-hidden="true">
      <Icon />
    </span>
  );
}

function Result({ item, words, country, onGo }) {
  const group = GROUPS.find((g) => g.key === item.type);
  const price = item.type === 'treatment' ? (country ? item.price[country] : item.from) : null;
  return (
    <li>
      <button type="button" className="sr-item" onClick={() => onGo(item.to)}>
        <Thumb item={item} />
        <span className="sr-item__text">
          <strong>
            <Highlight text={item.title} words={words} />
          </strong>
          {item.sub && <span className={`sr-item__sub${item.type === 'doctor' ? ' is-accent' : ''}`}>{item.sub}</span>}
          {item.meta && <span className="sr-item__meta">{item.meta}</span>}
          {item.type === 'treatment' && (
            <span className="sr-item__meta">
              {country ? `In ${destBySlug[country].name} from ${usd(price)}` : `From ${usd(price)}`}
            </span>
          )}
          {item.place && (
            <span className="sr-item__place">
              {item.flag && <Flag code={item.flag} />} {item.place}
            </span>
          )}
        </span>
        <span className={`sr-badge sr-badge--${item.type}`}>{group.badge}</span>
        <ChevronRight className="sr-item__go" aria-hidden="true" />
      </button>
    </li>
  );
}

export default function SiteSearch({ onClose }) {
  const navigate = useNavigate();
  const input = useRef(null);
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('');
  const [tab, setTab] = useState('all');

  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const active = words.length > 0 || country;
  const results = useMemo(() => (active ? runSearch(words, country) : []), [words, country, active]);
  const byGroup = useMemo(() => Object.fromEntries(GROUPS.map((g) => [g.key, results.filter((r) => r.type === g.key)])), [results]);

  useEffect(() => {
    input.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const go = (to) => {
    onClose();
    navigate(to);
  };

  const visibleGroups = tab === 'all' ? GROUPS.filter((g) => byGroup[g.key].length) : GROUPS.filter((g) => g.key === tab);

  const onKeyDown = (e) => {
    if (e.key !== 'Enter') return;
    const first = tab === 'all' ? results[0] : byGroup[tab][0];
    if (first) go(first.to);
  };

  return (
    <div className="sr" role="dialog" aria-modal="true" aria-label="Search the site">
      <div className="sr__top">
        <div className="container">
          <div className="sr__bar">
            <div className="sr__field">
              <Search aria-hidden="true" />
              <input
                ref={input}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setTab('all');
                }}
                onKeyDown={onKeyDown}
                placeholder="Search doctors, hospitals, treatments or articles"
                aria-label="Search"
                autoComplete="off"
              />
              {query && (
                <button type="button" className="sr__clear" onClick={() => { setQuery(''); input.current?.focus(); }} aria-label="Clear search">
                  <X aria-hidden="true" />
                </button>
              )}
            </div>
            <button type="button" className="sr__close" onClick={onClose}>
              Close
            </button>
          </div>

          <div className="sr__countries" role="group" aria-label="Filter by country">
            <span>Country</span>
            {destinations.map((d) => (
              <button
                key={d.slug}
                type="button"
                aria-pressed={country === d.slug}
                className={country === d.slug ? 'is-active' : ''}
                onClick={() => {
                  setCountry((c) => (c === d.slug ? '' : d.slug));
                  setTab('all');
                }}
              >
                <Flag code={d.flag} /> {d.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="sr__body">
        <div className="container">
          {!active ? (
            <div className="sr__empty">
              <h2>Popular searches</h2>
              <div className="sr__chips">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => setQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
              <p className="muted small">Type a doctor’s name, a hospital, a treatment or a condition, or pick a country to see everything there.</p>
            </div>
          ) : !results.length ? (
            <div className="sr__empty">
              <h2>No results{query ? ` for “${query}”` : ''}{country ? ` in ${destBySlug[country].name}` : ''}</h2>
              <p className="muted">Check the spelling, try a broader word, or clear the country filter. You can also book a free consultation and we will find the right specialist.</p>
            </div>
          ) : (
            <>
              <div className="sr__tabs" role="tablist" aria-label="Result types">
                <button type="button" role="tab" aria-selected={tab === 'all'} className={tab === 'all' ? 'is-active' : ''} onClick={() => setTab('all')}>
                  All <span>{results.length}</span>
                </button>
                {GROUPS.map((g) => (
                  <button
                    key={g.key}
                    type="button"
                    role="tab"
                    aria-selected={tab === g.key}
                    className={tab === g.key ? 'is-active' : ''}
                    disabled={!byGroup[g.key].length}
                    onClick={() => setTab(g.key)}
                  >
                    {g.label} <span>{byGroup[g.key].length}</span>
                  </button>
                ))}
              </div>

              <div className={`sr__panels${tab === 'all' ? '' : ' is-single'}`}>
                {visibleGroups.map((g) => {
                  const list = byGroup[g.key];
                  const shown = list.slice(0, tab === 'all' ? PANEL_LIMIT : TAB_LIMIT);
                  return (
                    <section key={g.key} className="sr-panel" aria-label={g.label}>
                      <header className="sr-panel__head">
                        <h2>
                          {g.label} <span>{list.length}</span>
                        </h2>
                        {tab === 'all' && list.length > shown.length && (
                          <button type="button" onClick={() => setTab(g.key)}>
                            View all
                          </button>
                        )}
                        {tab !== 'all' && (
                          <button type="button" onClick={() => setTab('all')}>
                            Back to all
                          </button>
                        )}
                      </header>
                      <ul className="sr-panel__list">
                        {shown.map((item) => (
                          <Result key={item.to + item.title} item={item} words={words} country={country} onGo={go} />
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
