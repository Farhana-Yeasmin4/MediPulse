import { useState } from 'react';
import { Check, Clock, Languages, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero, WhatsAppIcon } from '../components/ui';
import { site, whatsappLink } from '../data/site';

const topics = ['Treatment consultation', 'Hospital booking', 'Visa and travel', 'Online consultation', 'Partnership', 'Something else'];

export default function Contact() {
  const [sent, setSent] = useState(null);

  function submit(e) {
    e.preventDefault();
    setSent(Object.fromEntries(new FormData(e.currentTarget)));
  }

  return (
    <>
      <PageHero
        title="Contact us"
        intro="Questions about treatment, hospitals or travel? Call, message or visit our Dhaka office. Our helpline is open 24 hours a day."
        crumbs={[{ label: 'Contact' }]}
      />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <ul className="contact-list">
              <li>
                <Phone aria-hidden="true" />
                <div>
                  <strong>24/7 helpline</strong>
                  <br />
                  <a href={site.phoneHref}>{site.phone}</a>
                </div>
              </li>
              <li>
                <WhatsAppIcon width={24} height={24} style={{ color: 'var(--wa)', flex: 'none', marginTop: 3 }} />
                <div>
                  <strong>WhatsApp</strong>
                  <br />
                  <a href={whatsappLink('Hello MediPulse')} target="_blank" rel="noreferrer">
                    Message us on WhatsApp
                  </a>
                </div>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <div>
                  <strong>Email</strong>
                  <br />
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                  <br />
                  <span className="muted small">We reply within 24 hours.</span>
                </div>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <div>
                  <strong>Head office</strong>
                  <br />
                  {site.address}
                </div>
              </li>
              <li>
                <Clock aria-hidden="true" />
                <div>
                  <strong>Office hours</strong>
                  {site.hours.map(([d, h]) => (
                    <div key={d} className="small">
                      {d}: {h}
                    </div>
                  ))}
                </div>
              </li>
              <li>
                <Languages aria-hidden="true" />
                <div>
                  <strong>Languages</strong>
                  <br />
                  English, Bangla and Arabic
                </div>
              </li>
            </ul>
            <iframe
              className="map"
              title="MediPulse office on the map"
              loading="lazy"
              src="https://www.google.com/maps?q=UTC+Tower+8+Panthapath+Dhaka&output=embed"
            />
          </div>
          <div className="form-card">
            {sent ? (
              <div className="success" role="status">
                <div className="success__icon">
                  <Check />
                </div>
                <h2 style={{ fontSize: 'var(--fs-xl)' }}>Message received</h2>
                <p className="muted">Thanks, {sent.name.split(' ')[0]}. We will reply to {sent.email} within 24 hours. For anything urgent, call our helpline.</p>
                <div className="success__actions">
                  <a className="btn btn--wa" href={whatsappLink(`Hello MediPulse,\nTopic: ${sent.topic}\n${sent.message}\n\n${sent.name}, ${sent.phone}`)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon /> Send on WhatsApp too
                  </a>
                  <button className="btn btn--ghost" onClick={() => setSent(null)}>
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={submit}>
                <h2 className="field--full" style={{ fontSize: 'var(--fs-xl)', margin: 0 }}>
                  Send us a message
                </h2>
                <div className="field">
                  <label htmlFor="c-name">Full name</label>
                  <input id="c-name" name="name" className="input" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" name="email" type="email" className="input" required autoComplete="email" />
                </div>
                <div className="field">
                  <label htmlFor="c-phone">Phone</label>
                  <input id="c-phone" name="phone" type="tel" className="input" placeholder="+880" autoComplete="tel" />
                </div>
                <div className="field">
                  <label htmlFor="c-topic">Topic</label>
                  <select id="c-topic" name="topic" className="select">
                    {topics.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="field field--full">
                  <label htmlFor="c-msg">Message</label>
                  <textarea id="c-msg" name="message" className="textarea" required />
                </div>
                <button className="btn btn--primary field--full" type="submit">
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
