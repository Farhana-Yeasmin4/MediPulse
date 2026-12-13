import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CtaBand, Faq, Flag, Icon, PageHero } from '../components/ui';
import { destinations } from '../data/destinations';
import { visaChecklists } from '../data/visa';

const steps = [
  { icon: 'FileText', title: 'Hospital invitation letter', text: 'We request the official visa invitation letter from your chosen hospital, naming the patient and every attendant.' },
  { icon: 'BadgeCheck', title: 'Document check', text: 'A visa officer checks every document against the embassy’s latest list before you submit, so nothing is sent back.' },
  { icon: 'Users', title: 'Attendant visas', text: 'Family members travel on attendant visas linked to the patient. We prepare their files together.' },
  { icon: 'Clock', title: 'Fast-track and extensions', text: 'Urgent cases are flagged for priority processing where the embassy allows it. If treatment runs long, we help extend your stay.' },
];

const visaFaqs = [
  { q: 'How long before travel should I apply?', a: 'Start as soon as a hospital accepts your case. Most medical visas take 3–10 working days, and the invitation letter takes 1–3 days to arrive.' },
  { q: 'Can I apply if I do not have an appointment yet?', a: 'Most embassies need the hospital’s appointment or invitation letter. We arrange it once you choose a hospital.' },
  { q: 'How many attendants can travel?', a: 'Usually up to two. Each attendant needs their own passport, photos and documents, and must be named in the hospital letter.' },
  { q: 'Do you charge for visa help?', a: 'Your coordinator will explain any charge for visa help before you start. Embassy and visa centre fees are shown to you before you pay.' },
];

export default function Visa() {
  return (
    <>
      <PageHero
        title="Medical visa help"
        intro="We handle the visa paperwork for the patient and family, from the hospital invitation letter to the embassy submission."
        crumbs={[{ label: 'Medical visa' }]}
      />
      <section className="section">
        <div className="container">
          <h2 className="sr-only">How we help with your visa</h2>
          <ul className="svc-list" style={{ marginBottom: '4rem' }}>
            {steps.map((s) => (
              <li key={s.title}>
                <Icon name={s.icon} />
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="section__head">
            <div>
              <h2>Document checklists</h2>
              <p>Tick off each document as you collect it, then print or save the list for your visa centre appointment.</p>
            </div>
          </div>
          <div className="visa-band__list" style={{ maxWidth: 720 }}>
            {Object.entries(visaChecklists).map(([slug, v]) => (
              <Link key={slug} to={`/visa/${slug}`} className="visa-row" style={{ background: 'var(--paper)', border: '1px solid var(--line)' }}>
                <span className="visa-row__flag" aria-hidden="true">
                  <Flag code={v.flag} />
                </span>
                <div>
                  <strong>{v.country}</strong>
                  <span>
                    {v.type}. {v.items.length} documents, usually {v.processing}.
                  </span>
                </div>
                <ChevronRight aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className="muted small" style={{ marginTop: '1rem' }}>
            Going to {destinations.filter((d) => !visaChecklists[d.slug]).map((d) => d.name).join(' or ')}? We prepare those visa files too. Ask your coordinator for the list.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container faq-layout">
          <div>
            <h2>Visa questions</h2>
            <p className="muted">Requirements change often. We check each file against the embassy’s latest rules.</p>
          </div>
          <Faq items={visaFaqs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CtaBand title="Let us prepare your visa file" text="Tell us where you are going for treatment and we will send your personalised document list today." context="Medical visa" />
        </div>
      </section>
    </>
  );
}
