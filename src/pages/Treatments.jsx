import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CtaBand, Flag, PageHero } from '../components/ui';
import { destinations } from '../data/destinations';
import { specialties, specialtyName } from '../data/specialties';
import { countries, lowestPrice, treatments, usd } from '../data/treatments';

export default function Treatments() {
  const [spec, setSpec] = useState('all');
  const used = specialties.filter((s) => treatments.some((t) => t.specialty === s.slug));
  const rows = treatments.filter((t) => spec === 'all' || t.specialty === spec);

  return (
    <>
      <PageHero
        title="Treatments and costs"
        intro="Starting prices for the treatments our patients travel for most, compared across five countries. Choose a treatment to see what is included and how long to plan for."
        crumbs={[{ label: 'Treatments' }]}
      />
      <section className="section">
        <div className="container">
          <div className="tabs" role="group" aria-label="Filter by specialty">
            <button className="chip" aria-pressed={spec === 'all'} onClick={() => setSpec('all')}>
              All treatments
            </button>
            {used.map((s) => (
              <button key={s.slug} className="chip" aria-pressed={spec === s.slug} onClick={() => setSpec(s.slug)}>
                {s.name}
              </button>
            ))}
          </div>
          <div className="table-wrap">
            <table className="price-table">
              <caption className="sr-only">Treatment starting prices in US dollars</caption>
              <thead>
                <tr>
                  <th scope="col">Treatment</th>
                  <th scope="col">Specialty</th>
                  <th scope="col">Time abroad</th>
                  {countries.map((c) => {
                    const d = destinations.find((x) => x.slug === c);
                    return (
                      <th scope="col" key={c}>
                        <Flag code={d.flag} /> {d.name}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {rows.map((t) => {
                  const min = lowestPrice(t);
                  return (
                    <tr key={t.slug}>
                      <td>
                        <Link to={`/treatments/${t.slug}`}>{t.name}</Link>
                      </td>
                      <td className="muted">{specialtyName(t.specialty)}</td>
                      <td className="muted">{t.stayDays} days</td>
                      {countries.map((c) => (
                        <td key={c} className={t.prices[c] == null ? 'na' : t.prices[c] === min ? 'best' : undefined}>
                          {usd(t.prices[c])}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="note" style={{ marginTop: '0.85rem' }}>
            Indicative starting prices in US dollars, for planning only. “On request” means the treatment is restricted for foreign patients or priced case by case.
          </p>
          <div style={{ marginTop: '3rem' }}>
            <CtaBand title="Don’t see your treatment?" text="We arrange care for hundreds of procedures. Send your reports and we will find the right hospital and price." />
          </div>
        </div>
      </section>
    </>
  );
}
