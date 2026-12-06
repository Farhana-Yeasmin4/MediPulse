import { Link, useParams } from 'react-router-dom';
import { Check, Video } from 'lucide-react';
import { Avatar, DoctorCard } from '../components/Cards';
import QuoteForm from '../components/QuoteForm';
import { Flag, PageHero } from '../components/ui';
import { getDestination } from '../data/destinations';
import { doctors } from '../data/doctors';
import { specialtyName } from '../data/specialties';
import NotFound from './NotFound';

export default function DoctorDetail() {
  const { slug } = useParams();
  const d = doctors.find((x) => x.slug === slug);
  if (!d) return <NotFound />;
  const dest = getDestination(d.country.toLowerCase());
  const similar = doctors.filter((x) => x.specialty === d.specialty && x.slug !== d.slug).slice(0, 3);

  return (
    <>
      <PageHero title={d.name} intro={d.position} crumbs={[{ label: 'Doctors', to: '/doctors' }, { label: d.name }]} />
      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            <section style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <Avatar name={d.name} size="lg" />
              <div className="dcard__meta">
                <span className="tag">{specialtyName(d.specialty)}</span>
                <span className="tag tag--gold">
                  {dest && <Flag code={dest.flag} />} {d.country}
                </span>
              </div>
            </section>
            <section>
              <div className="facts">
                <div>
                  <span>Experience</span>
                  <strong>{d.experience} years</strong>
                </div>
                {d.surgeries && (
                  <div>
                    <span>Procedures performed</span>
                    <strong>{d.surgeries.toLocaleString()}+</strong>
                  </div>
                )}
                <div>
                  <span>Specialty</span>
                  <strong>{specialtyName(d.specialty)}</strong>
                </div>
              </div>
            </section>
            <section>
              <h2>Areas of expertise</h2>
              <ul className="ticks ticks--2">
                {d.expertise.map((x) => (
                  <li key={x}>
                    <Check aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2>About</h2>
              <p className="prose">{d.bio}</p>
            </section>
            <section className="form-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <div>
                <h3 style={{ marginBottom: '0.2rem' }}>Talk to the doctor before you travel</h3>
                <p className="muted small" style={{ margin: 0 }}>
                  Book a video consultation and get an expert view on your reports.
                </p>
              </div>
              <Link className="btn btn--teal" to={`/online-consultation?doctor=${d.slug}`}>
                <Video /> Book video consultation
              </Link>
            </section>
            {similar.length > 0 && (
              <section>
                <h2>Similar specialists</h2>
                <div className="card-grid">
                  {similar.map((x) => (
                    <DoctorCard key={x.slug} d={x} />
                  ))}
                </div>
              </section>
            )}
          </div>
          <aside className="aside-card">
            <h3>Request an appointment</h3>
            <p className="muted small">We check availability, share your reports with the doctor and send you a treatment plan.</p>
            <QuoteForm context={d.name} compact />
          </aside>
        </div>
      </section>
    </>
  );
}
