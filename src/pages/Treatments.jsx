import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BedDouble, CalendarDays, ChevronRight, LayoutGrid, Table2 } from 'lucide-react';
import { asset } from '../asset';
import { CtaBand, Flag, PageHero } from '../components/ui';
import { destinations } from '../data/destinations';
import { specialties, specialtyBanner, specialtyName } from '../data/specialties';
import { countries, lowestPrice, treatments, usd } from '../data/treatments';

const TREATMENTS_BANNER = { src: asset('/images/specialties/wide/transplant.webp'), position: '50% 30%' };
const place = (slug) => destinations.find((d) => d.slug === slug);

// One treatment: the cheapest country up front, then a bar per country on the card's own scale
function TreatmentCard({ t }) {
  const min = lowestPrice(t);
  const max = Math.max(...Object.values(t.prices).filter(Boolean));
  const best = place(countries.find((c) => t.prices[c] === min));
  const nights = !t.hospitalDays ? 'Day care' : t.hospitalDays === 1 ? '1 night in hospital' : `${t.hospitalDays} nights in hospital`;

  return (
    <article className="tcard">
      <div className="tcard__head">
        <h3>
          <Link to={`/treatments/${t.slug}`}>{t.name}</Link>
        </h3>
        <p className="tcard__spec">{specialtyName(t.specialty)}</p>
      </div>

      <p className="tcard__from">
        <span>From</span>
        <strong>{usd(min)}</strong>
        <span className="tcard__where">
          in <Flag code={best.flag} /> {best.name}
        </span>
      </p>

      <ul className="tcard__bars" aria-label={`Starting price for ${t.name} by country`}>
        {countries.map((c) => {
          const d = place(c);
          const price = t.prices[c];
          const isBest = price === min;
          return (
            <li key={c} className={isBest ? 'is-best' : price == null ? 'is-na' : undefined}>
              <span className="tcard__country">
                <Flag code={d.flag} /> {d.name}
              </span>
              <span className="tcard__track" aria-hidden="true">
                {price != null && <span className="tcard__bar" style={{ width: `${Math.max(4, (price / max) * 100)}%` }} />}
              </span>
              <span className="tcard__price">{usd(price)}</span>
            </li>
          );
        })}
      </ul>

      <div className="tcard__foot">
        <span>
          <BedDouble aria-hidden="true" /> {nights}
        </span>
        <span>
          <CalendarDays aria-hidden="true" /> {t.stayDays} days abroad
        </span>
        <span className="tcard__go" aria-hidden="true">
          <ChevronRight />
        </span>
      </div>
    </article>
  );
}

function PriceTable({ rows }) {
  return (
    <div className="table-wrap">
      <table className="price-table">
        <caption className="sr-only">Treatment starting prices in US dollars</caption>
        <thead>
          <tr>
            <th scope="col">Treatment</th>
            <th scope="col">Specialty</th>
            <th scope="col">Time abroad</th>
            {countries.map((c) => {
              const d = place(c);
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
  );
}

export default function Treatments() {
  const [params, setParams] = useSearchParams();
  const [view, setView] = useState('cards');
  const used = specialties.filter((s) => treatments.some((t) => t.specialty === s.slug));
  const spec = used.some((s) => s.slug === params.get('specialty')) ? params.get('specialty') : 'all';
  const rows = treatments.filter((t) => spec === 'all' || t.specialty === spec);
  const count = (slug) => treatments.filter((t) => t.specialty === slug).length;

  const pick = (slug) => {
    const next = new URLSearchParams(params);
    if (slug === 'all') next.delete('specialty');
    else next.set('specialty', slug);
    setParams(next, { replace: true });
  };

  return (
    <>
      <PageHero
        title={spec === 'all' ? 'Treatments and costs' : `${specialtyName(spec)} treatments and costs`}
        intro="Starting prices for the treatments our patients travel for most, compared across five countries. Choose a treatment to see what is included and how long to plan for."
        crumbs={spec === 'all' ? [{ label: 'Treatments' }] : [{ label: 'Treatments', to: '/treatments' }, { label: specialtyName(spec) }]}
        image={(spec !== 'all' && specialtyBanner(spec)) || TREATMENTS_BANNER}
      />
      <section className="section">
        <div className="container">
          <div className="tx-bar">
            <div className="tx-filters" role="group" aria-label="Filter by specialty">
              <button className="chip" aria-pressed={spec === 'all'} onClick={() => pick('all')}>
                All treatments <span className="chip__count">{treatments.length}</span>
              </button>
              {used.map((s) => (
                <button key={s.slug} className="chip" aria-pressed={spec === s.slug} onClick={() => pick(s.slug)}>
                  {s.name} <span className="chip__count">{count(s.slug)}</span>
                </button>
              ))}
            </div>
            <div className="view-switch" role="group" aria-label="Show prices as">
              <button type="button" aria-pressed={view === 'cards'} onClick={() => setView('cards')}>
                <LayoutGrid aria-hidden="true" /> Cards
              </button>
              <button type="button" aria-pressed={view === 'table'} onClick={() => setView('table')}>
                <Table2 aria-hidden="true" /> Table
              </button>
            </div>
          </div>

          <h2 className="sr-only">Treatments</h2>
          {view === 'cards' ? (
            <div className="tx-grid">
              {rows.map((t) => (
                <TreatmentCard key={t.slug} t={t} />
              ))}
            </div>
          ) : (
            <PriceTable rows={rows} />
          )}

          <p className="note" style={{ marginTop: '1rem' }}>
            Indicative starting prices in US dollars, for planning only. Each bar is scaled to the highest price for that treatment. “On request” means the treatment is restricted for
            foreign patients or priced case by case.
          </p>
          <div style={{ marginTop: '3rem' }}>
            <CtaBand title="Don’t see your treatment?" text="We arrange care for hundreds of procedures. Send your reports and we will find the right hospital and price." />
          </div>
        </div>
      </section>
    </>
  );
}
