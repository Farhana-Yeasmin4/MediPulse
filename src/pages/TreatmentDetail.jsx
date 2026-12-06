import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { DoctorCard, HospitalCard } from '../components/Cards';
import QuoteForm from '../components/QuoteForm';
import { Flag, PageHero } from '../components/ui';
import { destinations } from '../data/destinations';
import { doctors } from '../data/doctors';
import { hospitals } from '../data/hospitals';
import { specialtyName } from '../data/specialties';
import { countries, getTreatment, lowestPrice, usd } from '../data/treatments';
import NotFound from './NotFound';

export default function TreatmentDetail() {
  const { slug } = useParams();
  const t = getTreatment(slug);
  if (!t) return <NotFound />;

  const min = lowestPrice(t);
  const hs = hospitals.filter((h) => h.specialties.includes(t.specialty)).slice(0, 3);
  const ds = doctors.filter((d) => d.specialty === t.specialty).slice(0, 3);

  return (
    <>
      <PageHero title={t.name} intro={t.summary} crumbs={[{ label: 'Treatments', to: '/treatments' }, { label: t.name }]} />
      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            <section>
              <div className="facts">
                <div>
                  <span>Starting from</span>
                  <strong>{usd(min)}</strong>
                </div>
                <div>
                  <span>Days in hospital</span>
                  <strong>{t.hospitalDays || 'Day care'}</strong>
                </div>
                <div>
                  <span>Total time abroad</span>
                  <strong>{t.stayDays} days</strong>
                </div>
                <div>
                  <span>Specialty</span>
                  <strong>{specialtyName(t.specialty)}</strong>
                </div>
              </div>
            </section>

            <section>
              <h2>Cost by country</h2>
              <div className="table-wrap">
                <table className="price-table" style={{ minWidth: 0 }}>
                  <thead>
                    <tr>
                      <th scope="col">Country</th>
                      <th scope="col">Visa processing</th>
                      <th scope="col">Starting price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {countries.map((c) => {
                      const d = destinations.find((x) => x.slug === c);
                      return (
                        <tr key={c}>
                          <td>
                            <Link to={`/destinations/${c}`}>
                              <Flag code={d.flag} /> {d.name}
                            </Link>
                          </td>
                          <td className="muted">{d.visa}</td>
                          <td className={t.prices[c] == null ? 'na' : t.prices[c] === min ? 'best' : undefined}>{usd(t.prices[c])}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="note" style={{ marginTop: '0.75rem' }}>
                Prices are indicative and depend on your condition, the hospital and the implant or medicines chosen.
              </p>
            </section>

            <section>
              <h2>What a typical quote includes</h2>
              <ul className="ticks ticks--2">
                {t.includes.map((i) => (
                  <li key={i}>
                    <Check aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
              <p className="muted small" style={{ marginTop: '1rem' }}>
                Not usually included: flights, visa fees, accommodation for attendants, extra ICU days and medicines after discharge. Our cost calculator adds these up for you.
              </p>
              <Link className="text-link" to="/cost-calculator">
                Estimate your full trip cost
              </Link>
            </section>

            {hs.length > 0 && (
              <section>
                <h2>Hospitals for {t.name.toLowerCase()}</h2>
                <div className="card-grid">
                  {hs.map((h) => (
                    <HospitalCard key={h.slug} h={h} />
                  ))}
                </div>
              </section>
            )}

            {ds.length > 0 && (
              <section>
                <h2>Specialists</h2>
                <div className="card-grid">
                  {ds.map((d) => (
                    <DoctorCard key={d.slug} d={d} />
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="aside-card">
            <h3>Get your personal quote</h3>
            <p className="muted small">Send your reports and we will collect quotes from 2–4 hospitals within 48 hours.</p>
            <QuoteForm context={t.name} compact />
          </aside>
        </div>
      </section>
    </>
  );
}
