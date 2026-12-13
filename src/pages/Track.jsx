import { useState } from 'react';
import { Check, FileText, Phone } from 'lucide-react';
import { PageHero, WhatsAppIcon } from '../components/ui';
import { journey } from '../data/content';
import { site, whatsappLink } from '../data/site';

// Demo case. When a backend exists, this comes from the patient's account.
const DEMO = {
  id: 'MP-24817',
  patient: 'Abdul Karim',
  treatment: 'Knee replacement',
  hospital: 'Indraprastha Apollo Hospital, New Delhi',
  coordinator: 'Farzana Islam',
  current: 3,
  updates: [
    ['12 Nov', 'Reports reviewed by our medical team.'],
    ['14 Nov', 'Three hospital quotes received and shared.'],
    ['15 Nov', 'Patient chose Indraprastha Apollo Hospital.'],
    ['17 Nov', 'Visa invitation letter received. Visa file submitted to IVAC.'],
  ],
  docs: [['Treatment plan and quote'], ['Visa invitation letter'], ['Visa checklist'], [], [], [], [], []],
};

export default function Track() {
  const [caseId, setCaseId] = useState('');
  const [shown, setShown] = useState(null);
  const [error, setError] = useState('');

  function lookup(e) {
    e.preventDefault();
    if (caseId.trim().toUpperCase() === DEMO.id) {
      setShown(DEMO);
      setError('');
    } else {
      setShown(null);
      setError(`We couldn’t find case ${caseId.trim() || 'with that ID'}. Check the ID in your WhatsApp or email from us, or try the sample case ${DEMO.id}.`);
    }
  }

  return (
    <>
      <PageHero
        title="Track my case"
        intro="See where your treatment journey stands, which documents are ready and who your coordinator is."
        crumbs={[{ label: 'Track my case' }]}
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <h2 className="sr-only">Your case</h2>
          <form className="form-card" onSubmit={lookup} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-end', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <div className="field" style={{ flex: '1 1 240px' }}>
              <label htmlFor="case-id">Case ID</label>
              <input id="case-id" className="input" value={caseId} onChange={(e) => setCaseId(e.target.value)} placeholder={`e.g. ${DEMO.id}`} />
            </div>
            <button className="btn btn--teal" type="submit">
              Show my case
            </button>
            <button
              className="btn btn--ghost"
              type="button"
              onClick={() => {
                setCaseId(DEMO.id);
                setShown(DEMO);
                setError('');
              }}
            >
              View sample case
            </button>
          </form>
          {error && (
            <p role="alert" className="form-card" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}>
              {error}
            </p>
          )}

          {shown && (
            <div className="detail" style={{ gridTemplateColumns: '1fr 300px' }}>
              <div className="form-card">
                <p className="muted small" style={{ marginBottom: '0.25rem' }}>
                  Case {shown.id}
                </p>
                <h2 style={{ fontSize: 'var(--fs-xl)' }}>
                  {shown.treatment} for {shown.patient}
                </h2>
                <p className="muted small">{shown.hospital}</p>
                <ol className="timeline" style={{ marginTop: '1.5rem' }}>
                  {journey.map((s, i) => {
                    const state = i < shown.current ? 'is-done' : i === shown.current ? 'is-current' : '';
                    return (
                      <li key={s.title} className={state}>
                        <span className="timeline__dot">{i < shown.current ? <Check size={16} /> : i + 1}</span>
                        <div>
                          <h3>
                            {s.title}
                            {i === shown.current && <span className="tag tag--gold" style={{ marginLeft: '0.5rem', verticalAlign: 2 }}>In progress</span>}
                          </h3>
                          <p>{s.text}</p>
                          {shown.docs[i]?.length > 0 && i <= shown.current && (
                            <div className="timeline__docs">
                              {shown.docs[i].map((d) => (
                                <span className="tag" key={d}>
                                  <FileText size={12} style={{ verticalAlign: -1 }} /> {d}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <aside style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
                <div className="form-card">
                  <h3>Your coordinator</h3>
                  <p style={{ marginBottom: '0.75rem' }}>{shown.coordinator}</p>
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <a className="btn btn--wa btn--sm" href={whatsappLink(`Hello, this is about case ${shown.id}.`)} target="_blank" rel="noreferrer">
                      <WhatsAppIcon /> Message on WhatsApp
                    </a>
                    <a className="btn btn--ghost btn--sm" href={site.phoneHref}>
                      <Phone /> Call
                    </a>
                  </div>
                </div>
                <div className="form-card">
                  <h3>Latest updates</h3>
                  <ul className="ticks small">
                    {[...shown.updates].reverse().map(([d, u]) => (
                      <li key={d + u}>
                        <Check aria-hidden="true" />
                        <span>
                          <strong>{d}.</strong> {u}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          )}
          {!shown && !error && (
            <div className="empty">
              <h3>Enter your case ID to see your journey</h3>
              <p className="muted" style={{ marginBottom: 0 }}>
                You receive a case ID by WhatsApp and email after sending us your reports.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
