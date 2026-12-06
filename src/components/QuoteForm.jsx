import { useState } from 'react';
import { Check, Paperclip } from 'lucide-react';
import { destinations } from '../data/destinations';
import { treatments } from '../data/treatments';
import { whatsappLink } from '../data/site';
import { WhatsAppIcon } from './ui';

/**
 * No backend yet: on submit we show a confirmation and let the patient
 * send the same details to the MediPulse WhatsApp line in one tap.
 */
export default function QuoteForm({ context, prefill, autoFocus = false, compact = false }) {
  const pre = prefill ?? {};
  // With name and phone already given, start the patient on the next empty field.
  const focusMessage = autoFocus && Boolean(pre.name && pre.phone);
  const focusPhone = autoFocus && Boolean(pre.name) && !pre.phone;
  const focusName = autoFocus && !pre.name;
  const [sent, setSent] = useState(null);
  const [fileName, setFileName] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setSent(data);
  }

  if (sent) {
    const lines = [
      'Hello MediPulse, I would like to book a free consultation.',
      `Name: ${sent.name}`,
      `Phone: ${sent.phone}`,
      sent.treatment && `Treatment: ${sent.treatment}`,
      sent.destination && `Preferred country: ${sent.destination}`,
      sent.message && `Details: ${sent.message}`,
      context && `Enquiring about: ${context}`,
    ].filter(Boolean);
    return (
      <div className="success" role="status">
        <div className="success__icon">
          <Check />
        </div>
        <h3>Thank you, {sent.name.split(' ')[0]}. We have your request.</h3>
        <p className="muted small">
          A MediPulse coordinator will call {sent.phone} today. To get started faster, send the same details and photos of your reports on WhatsApp.
        </p>
        <div className="success__actions">
          <a className="btn btn--wa" href={whatsappLink(lines.join('\n'))} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> Send on WhatsApp
          </a>
          <button className="btn btn--ghost" onClick={() => setSent(null)}>
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="form-grid" style={compact ? { gridTemplateColumns: '1fr' } : undefined}>
      <div className="field">
        <label htmlFor="q-name">Patient name</label>
        <input id="q-name" name="name" className="input input--bordered" required autoFocus={focusName} defaultValue={pre.name ?? ''} autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="q-phone">Phone or WhatsApp number</label>
        <input id="q-phone" name="phone" type="tel" className="input input--bordered" required placeholder="+880" autoFocus={focusPhone} defaultValue={pre.phone ?? ''} autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="q-treatment">Treatment needed</label>
        <select id="q-treatment" name="treatment" className="select input--bordered" defaultValue={pre.treatment || (context && treatments.some((t) => t.name === context) ? context : '')}>
          <option value="">Not sure yet</option>
          {treatments.map((t) => (
            <option key={t.slug}>{t.name}</option>
          ))}
          <option>Health check-up</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="q-dest">Preferred country</label>
        <select id="q-dest" name="destination" className="select input--bordered" defaultValue={pre.destination ?? ''}>
          <option value="">Help me choose</option>
          {destinations.map((d) => (
            <option key={d.slug}>{d.name}</option>
          ))}
        </select>
      </div>
      <div className="field field--full">
        <label htmlFor="q-msg">Medical condition (optional)</label>
        <textarea id="q-msg" name="message" className="textarea input--bordered" placeholder="Diagnosis, current treatment, anything urgent" autoFocus={focusMessage} />
      </div>
      <div className="field field--full">
        <span className="field__label">Medical reports (optional)</span>
        <label className="file-drop">
          <Paperclip size={20} aria-hidden="true" />
          <span>{fileName || 'Attach reports, scans or prescriptions (PDF or photos, up to 5 MB)'}</span>
          <input type="file" name="reports" accept=".pdf,image/*" multiple onChange={(e) => setFileName([...e.target.files].map((f) => f.name).join(', '))} />
        </label>
      </div>
      <div className="field field--full">
        <button type="submit" className="btn btn--primary btn--block">
          Book my free consultation
        </button>
        <p className="note" style={{ margin: '0.6rem 0 0' }}>
          The consultation is free. Your reports are shared only with hospitals you approve.
        </p>
      </div>
    </form>
  );
}
