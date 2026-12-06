import { Check } from 'lucide-react';
import { CtaBand, PageHero } from '../components/ui';
import { site } from '../data/site';

const values = [
  ['Honest advice', 'We recommend the hospital that suits your condition and budget, and we show every quote, not just one.'],
  ['One coordinator', 'The same person looks after your case from the first message to your follow-up calls.'],
  ['Clear costs', 'Your first consultation is free, and every cost is explained before you decide.'],
  ['Care for the family', 'We plan for the attendants too: their visas, their stay and daily updates for relatives at home.'],
];

const howWeChoose = [
  'International (JCI) or national accreditation (NABH, MSQH, HA).',
  'A dedicated international patient department with interpreters.',
  'Published outcomes and experienced teams for each specialty.',
  'Transparent written quotes and clear billing.',
  'Willingness to do online follow-ups once the patient is home.',
];

export default function About() {
  return (
    <>
      <PageHero
        title="About MediPulse"
        intro="MediPulse Worldwide is a medical travel company based in Dhaka. We help patients and families from Bangladesh get trusted treatment abroad, and we take care of everything around it."
        crumbs={[{ label: 'About us' }]}
      />
      <section className="section">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="prose">
            <h2>Why we started</h2>
            <p>
              Every year, thousands of Bangladeshi families travel abroad for treatment that is hard to find at home. Too often they do it alone: sending reports to hospitals one by one, struggling with visa paperwork and arriving in a new city without anyone to turn to.
            </p>
            <p>
              MediPulse exists so no family has to do that. From our office in Panthapath, Dhaka, our coordinators compare hospitals, prepare visa files, book travel and stay with you through treatment and recovery, in Bangla, English or Arabic.
            </p>
          </div>
          <div className="facts" style={{ gridTemplateColumns: '1fr 1fr' }}>
            {site.stats.map((s) => (
              <div key={s.label}>
                <span>{s.label}</span>
                <strong style={{ fontSize: '2rem' }}>{s.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--white">
        <div className="container">
          <h2>What we stand for</h2>
          <ul className="svc-list" style={{ marginTop: '1.5rem' }}>
            {values.map(([t, d]) => (
              <li key={t}>
                <Check aria-hidden="true" />
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <h2>How we choose partner hospitals</h2>
            <p className="muted">Every hospital in our network has to meet the same standards before we send a single patient.</p>
          </div>
          <ul className="ticks">
            {howWeChoose.map((x) => (
              <li key={x}>
                <Check aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <CtaBand />
        </div>
      </section>
    </>
  );
}
