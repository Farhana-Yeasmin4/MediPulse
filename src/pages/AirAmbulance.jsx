import { useState } from 'react';
import { Check, Phone } from 'lucide-react';
import { PageHero, WhatsAppIcon } from '../components/ui';
import { destinations } from '../data/destinations';
import { site, whatsappLink } from '../data/site';

const options = [
  {
    title: 'ICU air ambulance',
    text: 'A dedicated aircraft fitted as a flying ICU, with a doctor and paramedic on board. For critical, ventilated or unstable patients.',
    points: ['Bed-to-bed transfer', 'Doctor and paramedic on board', 'Ventilator and cardiac monitoring', 'Usually ready within 24 hours'],
  },
  {
    title: 'Stretcher on a regular flight',
    text: 'A stretcher fitted on a scheduled airline flight, with a medical escort. For stable patients who cannot sit upright. It can cost far less than a charter.',
    points: ['Medical escort on board', 'Oxygen on request', 'Airline medical clearance handled', 'Ground ambulance at both ends'],
  },
  {
    title: 'Medical escort',
    text: 'A nurse or doctor travels with the patient in a regular seat, managing medicines, oxygen and mobility on the way.',
    points: ['Nurse or doctor escort', 'Wheelchair and priority boarding', 'Oxygen concentrator if cleared', 'Help through immigration'],
  },
];

export default function AirAmbulance() {
  const [sent, setSent] = useState(null);

  function submit(e) {
    e.preventDefault();
    setSent(Object.fromEntries(new FormData(e.currentTarget)));
  }

  return (
    <>
      <PageHero
        title="Air ambulance and medical escort"
        intro="For patients too unwell to fly normally, we arrange ICU air ambulances, stretcher seats on regular flights and medical escorts between Bangladesh and our partner hospitals."
        crumbs={[{ label: 'Air ambulance' }]}
      />
      <section className="section">
        <div className="container">
          <div className="card-grid" style={{ marginBottom: '3.5rem' }}>
            {options.map((o) => (
              <article key={o.title} className="form-card">
                <h2 style={{ fontSize: 'var(--fs-lg)' }}>{o.title}</h2>
                <p className="muted small">{o.text}</p>
                <ul className="ticks small">
                  {o.points.map((p) => (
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
              <h2>Urgent? Call us now</h2>
              <p className="lede">Our emergency line is open 24 hours a day. Have the patient’s latest reports and the treating doctor’s contact ready.</p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a className="btn btn--teal" href={site.phoneHref}>
                  <Phone /> Call {site.phone}
                </a>
                <a className="btn btn--wa" href={whatsappLink('URGENT: I need an air ambulance.')} target="_blank" rel="noreferrer">
                  <WhatsAppIcon /> WhatsApp
                </a>
              </div>
            </div>
            <div className="form-card">
              {sent ? (
                <div className="success" role="status">
                  <div className="success__icon">
                    <Check />
                  </div>
                  <h3>Request received</h3>
                  <p className="muted small">Our emergency coordinator will call {sent.phone} shortly with options and costs. For the fastest response, also message us on WhatsApp.</p>
                  <a
                    className="btn btn--wa"
                    href={whatsappLink(`URGENT air ambulance request\nPatient: ${sent.name}\nCondition: ${sent.condition}\nFrom: ${sent.from}\nTo: ${sent.to}\nDate: ${sent.date}\nPhone: ${sent.phone}`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon /> Send on WhatsApp
                  </a>
                </div>
              ) : (
                <form className="form-grid" onSubmit={submit}>
                  <h3 className="field--full" style={{ margin: 0 }}>
                    Request a transfer quote
                  </h3>
                  <div className="field">
                    <label htmlFor="a-name">Patient name</label>
                    <input id="a-name" name="name" className="input" required />
                  </div>
                  <div className="field">
                    <label htmlFor="a-phone">Your phone</label>
                    <input id="a-phone" name="phone" type="tel" className="input" required placeholder="+880" />
                  </div>
                  <div className="field">
                    <label htmlFor="a-from">From</label>
                    <input id="a-from" name="from" className="input" defaultValue="Dhaka" required />
                  </div>
                  <div className="field">
                    <label htmlFor="a-to">To</label>
                    <select id="a-to" name="to" className="select" required defaultValue="">
                      <option value="" disabled>
                        Choose destination
                      </option>
                      {destinations.map((d) => (
                        <option key={d.slug}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="a-date">Preferred date</label>
                    <input id="a-date" name="date" type="date" className="input" />
                  </div>
                  <div className="field">
                    <label htmlFor="a-type">Transfer type</label>
                    <select id="a-type" name="type" className="select">
                      <option>Not sure, please advise</option>
                      {options.map((o) => (
                        <option key={o.title}>{o.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field field--full">
                    <label htmlFor="a-cond">Patient’s condition</label>
                    <textarea id="a-cond" name="condition" className="textarea" required placeholder="Diagnosis, whether on oxygen or a ventilator, mobility" />
                  </div>
                  <button className="btn btn--primary field--full" type="submit">
                    Request transfer quote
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
