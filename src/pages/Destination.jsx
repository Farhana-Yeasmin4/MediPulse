import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { HospitalCard } from '../components/Cards';
import { CtaBand, PageHero } from '../components/ui';
import { getDestination } from '../data/destinations';
import { hospitals } from '../data/hospitals';
import { treatments, usd } from '../data/treatments';
import NotFound from './NotFound';

export default function Destination() {
  const { slug } = useParams();
  const d = getDestination(slug);
  if (!d) return <NotFound />;
  const hs = hospitals.filter((h) => h.country === d.slug);
  const ts = treatments.filter((t) => t.prices[d.slug]).slice(0, 8);
  const hasChecklist = ['india', 'thailand', 'turkey'].includes(d.slug);

  return (
    <>
      <PageHero title={`Medical treatment in ${d.name}`} intro={d.summary} crumbs={[{ label: 'Destinations' }, { label: d.name }]} />
      <section className="section">
        <div className="container">
          <div className="cover">
            <img src={d.image} alt={`${d.name} city view`} />
          </div>
          <div className="facts" style={{ marginBottom: '3rem' }}>
            <div>
              <span>Flight from Dhaka</span>
              <strong>{d.flight}</strong>
            </div>
            <div>
              <span>Visa processing</span>
              <strong>{d.visa}</strong>
            </div>
            <div>
              <span>Visa type</span>
              <strong style={{ fontSize: '1rem' }}>{d.visaType}</strong>
            </div>
            <div>
              <span>Treatment from</span>
              <strong>{usd(d.from)}</strong>
            </div>
          </div>

          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <h2>Known for</h2>
              <div className="dcard__meta" style={{ marginBottom: '1.5rem' }}>
                {d.strengths.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <h3>Cities we arrange treatment in</h3>
              <p className="muted">{d.cities.join(', ')}</p>
            </div>
            <div>
              <h2>Good to know</h2>
              <ul className="ticks">
                {d.goodToKnow.map((g) => (
                  <li key={g}>
                    <Check aria-hidden="true" />
                    {g}
                  </li>
                ))}
              </ul>
              {hasChecklist && (
                <p style={{ marginTop: '1.25rem' }}>
                  <Link className="btn btn--teal" to={`/visa/${d.slug}`}>
                    {d.name} visa checklist
                  </Link>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section__head">
            <div>
              <h2>Treatment costs in {d.name}</h2>
              <p>Indicative starting prices in US dollars.</p>
            </div>
          </div>
          <div className="table-wrap">
            <table className="price-table" style={{ minWidth: 0 }}>
              <thead>
                <tr>
                  <th scope="col">Treatment</th>
                  <th scope="col">Days in hospital</th>
                  <th scope="col">Time abroad</th>
                  <th scope="col">Starting price</th>
                </tr>
              </thead>
              <tbody>
                {ts.map((t) => (
                  <tr key={t.slug}>
                    <td>
                      <Link to={`/treatments/${t.slug}`}>{t.name}</Link>
                    </td>
                    <td className="muted">{t.hospitalDays || 'Day care'}</td>
                    <td className="muted">{t.stayDays} days</td>
                    <td>{usd(t.prices[d.slug])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {hs.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section__head">
              <div>
                <h2>Partner hospitals in {d.name}</h2>
              </div>
              <Link className="btn btn--ghost" to={`/hospitals?country=${d.slug}`}>
                Filter hospitals
              </Link>
            </div>
            <div className="card-grid">
              {hs.map((h) => (
                <HospitalCard key={h.slug} h={h} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: hs.length ? 0 : undefined }}>
        <div className="container">
          <CtaBand title={`Planning treatment in ${d.name}?`} text="Send your reports. We will compare hospitals, prepare your visa file and plan the trip." context={d.name} />
        </div>
      </section>
    </>
  );
}
