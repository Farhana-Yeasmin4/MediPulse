import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HospitalCard } from '../components/Cards';
import { PageHero } from '../components/ui';
import { destinations } from '../data/destinations';
import { hospitals } from '../data/hospitals';
import { specialties, specialtyBanner, specialtyName } from '../data/specialties';

export default function Hospitals() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const country = params.get('country') ?? '';
  const specialty = params.get('specialty') ?? '';
  const accreditation = params.get('accreditation') ?? '';

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  };

  const results = useMemo(
    () =>
      hospitals.filter(
        (h) =>
          (!q || `${h.name} ${h.city}`.toLowerCase().includes(q.toLowerCase())) &&
          (!country || h.country === country) &&
          (!specialty || h.specialties.includes(specialty)) &&
          (!accreditation || h.accreditation.includes(accreditation)),
      ),
    [q, country, specialty, accreditation],
  );

  return (
    <>
      <PageHero
        title={
          specialty
            ? `Top ${specialtyName(specialty)} hospitals${country ? ` in ${destinations.find((d) => d.slug === country)?.name ?? ''}` : ''}`
            : 'Partner hospitals'
        }
        intro="Accredited hospitals with international patient departments. Filter by country or specialty, then ask us to get you a quote."
        crumbs={[{ label: 'Hospitals' }]}
        image={specialty ? specialtyBanner(specialty) : null}
      />
      <section className="section">
        <div className="container listing">
          <aside className="filters" aria-label="Filter hospitals">
            <h2>Filter</h2>
            <div className="field">
              <label htmlFor="h-q">Hospital or city</label>
              <input id="h-q" className="input" value={q} onChange={(e) => set('q', e.target.value)} placeholder="e.g. Apollo, Bangkok" />
            </div>
            <div className="field">
              <label htmlFor="h-country">Country</label>
              <select id="h-country" className="select" value={country} onChange={(e) => set('country', e.target.value)}>
                <option value="">All countries</option>
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="h-spec">Specialty</label>
              <select id="h-spec" className="select" value={specialty} onChange={(e) => set('specialty', e.target.value)}>
                <option value="">All specialties</option>
                {specialties
                  .filter((s) => hospitals.some((h) => h.specialties.includes(s.slug)))
                  .map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="h-acc">Accreditation</label>
              <select id="h-acc" className="select" value={accreditation} onChange={(e) => set('accreditation', e.target.value)}>
                <option value="">Any</option>
                {['JCI', 'NABH', 'MSQH'].map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </div>
            {(q || country || specialty || accreditation) && (
              <button className="btn btn--ghost btn--sm" onClick={() => setParams({}, { replace: true })}>
                Clear filters
              </button>
            )}
          </aside>
          <div>
            <div className="listing__bar">
              <span>
                {results.length} {results.length === 1 ? 'hospital' : 'hospitals'}
              </span>
            </div>
            {results.length ? (
              <div className="card-grid">
                {results.map((h) => (
                  <HospitalCard key={h.slug} h={h} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <h3>No hospitals match these filters</h3>
                <p className="muted">Try another country or specialty, or clear the filters to see every hospital.</p>
                <button className="btn btn--ghost" onClick={() => setParams({}, { replace: true })}>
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
