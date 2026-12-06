import { useState } from 'react';
import { Check } from 'lucide-react';
import { PageHero } from '../components/ui';
import { site } from '../data/site';

const types = [
  { title: 'Hospitals and clinics', points: ['Qualified patient referrals from Bangladesh', 'Your profile, prices and packages on MediPulse', 'Coordinators who prepare patients and paperwork'] },
  { title: 'Doctors', points: ['A public profile with your expertise', 'Online consultation bookings', 'Verified patient reviews'] },
  { title: 'Hotels and travel', points: ['Bookings for patients and families', 'Long-stay and recovery packages', 'Airport and hospital transfers'] },
  { title: 'Insurers and employers', points: ['Treatment abroad for members and staff', 'Case management and cost control', 'Pre-agreed hospital rates'] },
];

export default function Partner() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        title="Partner with MediPulse"
        intro="Join the network that helps Bangladeshi patients reach quality care abroad. We work with hospitals, doctors, hotels, insurers and employers."
        crumbs={[{ label: 'Partner with us' }]}
      />
      <section className="section">
        <div className="container">
          <div className="card-grid" style={{ marginBottom: '3.5rem' }}>
            {types.map((t) => (
              <article className="form-card" key={t.title}>
                <h2 style={{ fontSize: 'var(--fs-lg)' }}>{t.title}</h2>
                <ul className="ticks small">
                  {t.points.map((p) => (
                    <li key={p}>
                      <Check aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <h2>Apply to join</h2>
              <p className="muted">
                Tell us about your organisation and our partnerships team will be in touch within two working days. You can also email{' '}
                <a className="text-link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                .
              </p>
            </div>
            <div className="form-card">
              {sent ? (
                <div className="success" role="status">
                  <div className="success__icon">
                    <Check />
                  </div>
                  <h3>Application received</h3>
                  <p className="muted small" style={{ marginBottom: 0 }}>
                    Thank you. Our partnerships team will contact you within two working days.
                  </p>
                </div>
              ) : (
                <form
                  className="form-grid"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <div className="field field--full">
                    <label htmlFor="p-org">Organisation name</label>
                    <input id="p-org" className="input" required />
                  </div>
                  <div className="field">
                    <label htmlFor="p-name">Contact person</label>
                    <input id="p-name" className="input" required />
                  </div>
                  <div className="field">
                    <label htmlFor="p-type">Partnership type</label>
                    <select id="p-type" className="select">
                      {types.map((t) => (
                        <option key={t.title}>{t.title}</option>
                      ))}
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="p-email">Email</label>
                    <input id="p-email" type="email" className="input" required />
                  </div>
                  <div className="field">
                    <label htmlFor="p-phone">Phone</label>
                    <input id="p-phone" type="tel" className="input" />
                  </div>
                  <div className="field field--full">
                    <label htmlFor="p-msg">About your organisation</label>
                    <textarea id="p-msg" className="textarea" />
                  </div>
                  <button className="btn btn--primary field--full" type="submit">
                    Submit application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
