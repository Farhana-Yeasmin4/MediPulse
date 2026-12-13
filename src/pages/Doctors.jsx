import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { asset } from '../asset';
import { DoctorCard } from '../components/Cards';
import { PageHero } from '../components/ui';
import { doctors } from '../data/doctors';
import { specialties, specialtyBanner, specialtyName } from '../data/specialties';

// Banner for the full doctor list (photo: Luis Melendez on Unsplash, free licence).
// A chosen specialty swaps in that department's photo.
const DOCTORS_BANNER = { src: asset('/images/doctors-hero.webp'), position: '50% 42%' };

export default function Doctors() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const specialty = params.get('specialty') ?? '';
  const country = params.get('country') ?? '';
  const minExp = Number(params.get('exp') ?? 0);
  const active = [q, specialty, country, minExp > 0].filter(Boolean).length;
  // phones: filters fold away so the doctors come first
  const [filtersOpen, setFiltersOpen] = useState(false);

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const countriesList = [...new Set(doctors.map((d) => d.country))];
  const results = useMemo(
    () =>
      doctors
        .filter(
          (d) =>
            (!q || `${d.name} ${d.position} ${d.expertise.join(' ')}`.toLowerCase().includes(q.toLowerCase())) &&
            (!specialty || d.specialty === specialty) &&
            (!country || d.country === country) &&
            d.experience >= minExp,
        )
        .sort((a, b) => b.experience - a.experience),
    [q, specialty, country, minExp],
  );

  return (
    <>
      <PageHero
        title={specialty ? `Top ${specialtyName(specialty)} doctors${country ? ` in ${country}` : ''}` : 'Find a specialist'}
        intro="Senior doctors from our partner network. Open a profile to see their expertise, or book a video consultation before you travel."
        crumbs={[{ label: 'Doctors' }]}
        image={(specialty && specialtyBanner(specialty)) || DOCTORS_BANNER}
      />
      <section className="section">
        <div className="container listing">
          <aside className={`filters filters--fold${filtersOpen ? ' filters--open' : ''}`} aria-label="Filter doctors">
            <h2>Filter</h2>
            <button type="button" className="filters__toggle" aria-expanded={filtersOpen} aria-controls="doctor-filters" onClick={() => setFiltersOpen((o) => !o)}>
              <SlidersHorizontal aria-hidden="true" />
              Filter doctors
              {active > 0 && <span className="filters__count">{active}</span>}
              <ChevronDown aria-hidden="true" className="filters__chev" />
            </button>
            <div className="filters__body" id="doctor-filters">
              <div className="field">
                <label htmlFor="d-q">Name, condition or procedure</label>
                <input id="d-q" type="search" autoComplete="off" className="input" value={q} onChange={(e) => set('q', e.target.value)} placeholder="e.g. knee, IVF, Sinha" />
              </div>
              <div className="field">
                <label htmlFor="d-spec">Specialty</label>
                <select id="d-spec" className="select" value={specialty} onChange={(e) => set('specialty', e.target.value)}>
                  <option value="">All specialties</option>
                  {specialties
                    .filter((s) => doctors.some((d) => d.specialty === s.slug))
                    .map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="d-country">Country</label>
                <select id="d-country" className="select" value={country} onChange={(e) => set('country', e.target.value)}>
                  <option value="">All countries</option>
                  {countriesList.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="d-exp">Experience</label>
                <select id="d-exp" className="select" value={minExp || ''} onChange={(e) => set('exp', e.target.value)}>
                  <option value="">Any</option>
                  <option value="10">10+ years</option>
                  <option value="20">20+ years</option>
                  <option value="30">30+ years</option>
                </select>
              </div>
              {active > 0 && (
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setParams({}, { replace: true })}>
                  Clear filters
                </button>
              )}
            </div>
          </aside>
          <div>
            <h2 className="sr-only">Doctors</h2>
            <div className="listing__bar">
              <span role="status">
                {results.length} {results.length === 1 ? 'doctor' : 'doctors'}, most experienced first
              </span>
            </div>
            {results.length ? (
              <div className="card-grid">
                {results.map((d) => (
                  <DoctorCard key={d.slug} d={d} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <h3>No doctors match these filters</h3>
                <p className="muted">Try a broader search, or tell us your condition and we will find the right specialist.</p>
                <button type="button" className="btn btn--ghost" onClick={() => setParams({}, { replace: true })}>
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
