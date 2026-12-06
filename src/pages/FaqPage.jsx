import { CtaBand, Faq, PageHero } from '../components/ui';
import { faqs } from '../data/content';

const more = [
  { q: 'Which countries can MediPulse arrange treatment in?', a: 'India, Thailand, Turkey, Malaysia and Singapore. Other countries are arranged on request.' },
  { q: 'Can I talk to the doctor before I travel?', a: 'Yes. We arrange a video consultation with the treating doctor so you can ask questions and agree on a plan before booking travel.' },
  { q: 'What if I need help in an emergency abroad?', a: 'Your coordinator and our 24/7 helpline are available throughout your stay, and we liaise directly with the hospital for you.' },
  { q: 'Do you help with air ambulance transfers?', a: 'Yes. We arrange ICU air ambulances, stretcher seats on regular flights and medical escorts.' },
];

export default function FaqPage() {
  return (
    <>
      <PageHero title="Frequently asked questions" intro="Straight answers about costs, visas, travel and care." crumbs={[{ label: 'FAQ' }]} />
      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <Faq items={[...faqs, ...more]} />
          <div style={{ marginTop: '3rem' }}>
            <CtaBand title="Still have a question?" text="Message us on WhatsApp or request a call. A coordinator will answer the same day." />
          </div>
        </div>
      </section>
    </>
  );
}
