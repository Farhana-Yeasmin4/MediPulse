import { Link } from 'react-router-dom';
import { CtaBand, Faq, Icon, PageHero } from '../components/ui';
import { faqs, journey, services } from '../data/content';

export default function HowItWorks() {
  return (
    <>
      <PageHero
        title="How MediPulse works"
        intro="One coordinator, eight clear steps, from your first message to your follow-up call back home. It starts with a free consultation."
        crumbs={[{ label: 'How it works' }]}
      />
      <section className="section section--white">
        <div className="container">
          <h2 className="sr-only">The steps, from reports to recovery</h2>
          <ol className="route route--light">
            {journey.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: '2.5rem' }}>
            <Link className="text-link" to="/track">
              See how a case looks in our tracker
            </Link>
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container svc-layout">
          <div className="svc-layout__intro">
            <h2>What we take care of</h2>
            <p className="lede">Every service a patient and family need to travel for treatment, arranged by one team in Dhaka.</p>
          </div>
          <ul className="svc-list">
            {services.map((s) => (
              <li key={s.title}>
                <Icon name={s.icon} />
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--white">
        <div className="container faq-layout">
          <div>
            <h2>Common questions</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <CtaBand />
        </div>
      </section>
    </>
  );
}
