import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Info, Printer, RotateCcw } from 'lucide-react';
import { PageHero, WhatsAppIcon } from '../components/ui';
import { whatsappLink } from '../data/site';
import { visaChecklists } from '../data/visa';
import NotFound from './NotFound';

export default function VisaChecklist() {
  const { country } = useParams();
  const v = visaChecklists[country];
  const storageKey = `mp-visa-${country}`;
  const [done, setDone] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) ?? [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(done));
  }, [done, storageKey]);

  if (!v) return <NotFound />;

  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  const pct = Math.round((done.length / v.items.length) * 100);
  const missing = v.items.filter((_, i) => !done.includes(i));

  return (
    <>
      <PageHero
        title={`${v.country} medical visa checklist`}
        intro={`${v.type}. Usually processed in ${v.processing}, valid for ${v.validity.toLowerCase()}.`}
        crumbs={[{ label: 'Medical visa', to: '/visa' }, { label: v.country }]}
      />
      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            <div className="form-card no-print" style={{ marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                <strong>
                  {done.length} of {v.items.length} documents ready
                </strong>
                <span className="muted small">{pct}%</span>
              </div>
              <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Checklist progress">
                <span style={{ width: `${pct}%` }} />
              </div>
              <p className="note" style={{ margin: 0 }}>
                Your ticks are saved on this device.
              </p>
            </div>
            <ol className="checklist">
              {v.items.map((item, i) => (
                <li key={i} className={done.includes(i) ? 'done' : undefined}>
                  <button role="checkbox" aria-checked={done.includes(i)} onClick={() => toggle(i)}>
                    <span className="checklist__box">{done.includes(i) && <Check />}</span>
                    <span>{item}</span>
                  </button>
                </li>
              ))}
            </ol>
            {v.notes.length > 0 && (
              <section className="form-card" style={{ marginTop: '1.5rem' }}>
                <h3 style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Info size={20} aria-hidden="true" /> Important notes
                </h3>
                <ul className="ticks">
                  {v.notes.map((n) => (
                    <li key={n}>
                      <Check aria-hidden="true" />
                      {n}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <p className="note" style={{ marginTop: '1.25rem' }}>
              Requirements change without notice. Always confirm with the embassy or visa centre before applying.
            </p>
          </div>
          <aside className="aside-card no-print">
            <h3>Need a hand with your file?</h3>
            <p className="muted small">Our visa team checks your documents and prepares the hospital invitation letter for you and your attendants.</p>
            <div style={{ display: 'grid', gap: '0.6rem' }}>
              <a
                className="btn btn--wa btn--block"
                href={whatsappLink(
                  `Hello MediPulse, I need help with my ${v.country} medical visa.` +
                    (missing.length ? `\nDocuments I still need help with:\n- ${missing.slice(0, 6).join('\n- ')}` : '\nI have all documents ready.'),
                )}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon /> Ask our visa team
              </a>
              <button className="btn btn--ghost btn--block" onClick={() => window.print()}>
                <Printer /> Print or save as PDF
              </button>
              <button className="btn btn--ghost btn--block" onClick={() => setDone([])} disabled={!done.length}>
                <RotateCcw /> Clear ticks
              </button>
            </div>
            <p className="small" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
              Other checklists:{' '}
              {Object.entries(visaChecklists)
                .filter(([k]) => k !== country)
                .map(([k, x], i) => (
                  <span key={k}>
                    {i > 0 && ', '}
                    <Link className="text-link" to={`/visa/${k}`}>
                      {x.country}
                    </Link>
                  </span>
                ))}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
