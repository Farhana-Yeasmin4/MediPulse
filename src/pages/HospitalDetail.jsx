import { Link, useParams } from 'react-router-dom';
import { Check, MapPin } from 'lucide-react';
import { HospitalCard } from '../components/Cards';
import QuoteForm from '../components/QuoteForm';
import { PageHero, initials } from '../components/ui';
import { getDestination } from '../data/destinations';
import { getHospital, hospitals } from '../data/hospitals';
import { specialtyName } from '../data/specialties';
import { treatments, usd } from '../data/treatments';
import NotFound from './NotFound';

export default function HospitalDetail() {
  const { slug } = useParams();
  const h = getHospital(slug);
  if (!h) return <NotFound />;
  const dest = getDestination(h.country);
  const ts = treatments.filter((t) => h.specialties.includes(t.specialty) && t.prices[h.country]).slice(0, 6);
  const nearby = hospitals.filter((x) => x.country === h.country && x.slug !== h.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={h.name}
        intro={`${h.city}, ${dest.name}`}
        crumbs={[{ label: 'Hospitals', to: '/hospitals' }, { label: h.name }]}
        image={h.image ? { src: h.image, position: h.imagePosition ?? '50% 40%' } : null}
      />
      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            <div className="cover">
              {h.image ? <img src={h.image} alt={h.name} style={h.imagePosition ? { objectPosition: h.imagePosition } : undefined} /> : <div className="hcard__placeholder" style={{ fontSize: '4rem' }}>{initials(h.name)}</div>}
            </div>
            <section>
              <div className="facts">
                <div>
                  <span>Accreditation</span>
                  <strong>{h.accreditation.join(', ')}</strong>
                </div>
                <div>
                  <span>Beds</span>
                  <strong>{h.beds.toLocaleString()}</strong>
                </div>
                <div>
                  <span>Established</span>
                  <strong>{h.established}</strong>
                </div>
                <div>
                  <span>Visa processing</span>
                  <strong>{dest.visa.split(' (')[0]}</strong>
                </div>
              </div>
            </section>
            <section>
              <h2>About the hospital</h2>
              <p className="prose">{h.about}</p>
              <ul className="ticks ticks--2">
                {h.highlights.map((x) => (
                  <li key={x}>
                    <Check aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Specialties</h2>
              <div className="dcard__meta">
                {h.specialties.map((s) => (
                  <Link key={s} to={`/doctors?specialty=${s}`} className="tag">
                    {specialtyName(s)}
                  </Link>
                ))}
              </div>
            </section>
            {ts.length > 0 && (
              <section>
                <h2>Popular treatments in {dest.name}</h2>
                <div className="table-wrap">
                  <table className="price-table" style={{ minWidth: 0 }}>
                    <thead>
                      <tr>
                        <th scope="col">Treatment</th>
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
                          <td className="muted">{t.stayDays} days</td>
                          <td>{usd(t.prices[h.country])}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="note" style={{ marginTop: '0.75rem' }}>
                  Country-level starting prices. This hospital’s exact quote is sent after it reviews your reports.
                </p>
              </section>
            )}
            <section>
              <h2>Getting there from Dhaka</h2>
              <ul className="ticks">
                <li>
                  <MapPin aria-hidden="true" />
                  Flight time: {dest.flight}. We book flights and arrange airport pickup.
                </li>
                <li>
                  <Check aria-hidden="true" />
                  Visa: {dest.visaType}, usually {dest.visa}.{' '}
                  {['india', 'thailand', 'turkey'].includes(dest.slug) && (
                    <Link className="text-link" to={`/visa/${dest.slug}`}>
                      See the checklist
                    </Link>
                  )}
                </li>
              </ul>
            </section>
            {nearby.length > 0 && (
              <section>
                <h2>Other hospitals in {dest.name}</h2>
                <div className="card-grid">
                  {nearby.map((x) => (
                    <HospitalCard key={x.slug} h={x} />
                  ))}
                </div>
              </section>
            )}
          </div>
          <aside className="aside-card">
            <h3>Get a quote from this hospital</h3>
            <p className="muted small">We send your reports to {h.name} and come back with a treatment plan and cost estimate.</p>
            <QuoteForm context={h.name} compact />
          </aside>
        </div>
      </section>
    </>
  );
}
