import { useState } from 'react';
import { BadgeCheck, Clock, ShieldCheck, Stethoscope } from 'lucide-react';
import { destinations } from '../data/destinations';
import { treatments } from '../data/treatments';
import { useQuote } from './quoteStore';
import Dropdown from './Dropdown';

const treatmentOptions = [
  { value: '', label: 'Not sure yet' },
  ...treatments.map((t) => ({ value: t.name, label: t.name })),
  { value: 'Health check-up', label: 'Health check-up' },
];
const destOptions = [{ value: '', label: 'Help me choose' }, ...destinations.map((d) => ({ value: d.slug, label: d.name }))];

// Short enquiry in the home hero. Submitting opens the full consultation form
// in the popup, with these answers already filled in.
export default function ConsultCard() {
  const [destSlug, setDestSlug] = useState('');
  const { openQuote } = useQuote();

  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    openQuote(null, {
      name: data.name.trim(),
      phone: data.phone.trim(),
      treatment: data.treatment,
      destination: destinations.find((d) => d.slug === data.destination)?.name ?? '',
    });
  }

  return (
    <div className="consult">
      <div className="consult__head">
        <span className="consult__icon" aria-hidden="true">
          <Stethoscope />
        </span>
        <div>
          <h2 className="consult__title">Free medical consultation</h2>
          <p>Share the patient’s details. A medical coordinator reviews the case and calls you back.</p>
        </div>
      </div>
      <form onSubmit={submit}>
        <div className="consult__fields">
          <div className="field">
            <label htmlFor="bp-name">Patient name</label>
            <input id="bp-name" name="name" className="input" autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="bp-phone">Phone / WhatsApp</label>
            <input id="bp-phone" name="phone" type="tel" className="input" placeholder="+880" autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="bp-treatment">Treatment needed</label>
            <Dropdown id="bp-treatment" name="treatment" options={treatmentOptions} />
          </div>
          <div className="field">
            <label htmlFor="bp-dest">Preferred country</label>
            <Dropdown id="bp-dest" name="destination" options={destOptions} value={destSlug} onChange={setDestSlug} />
          </div>
        </div>
        <button type="submit" className="btn btn--primary btn--block consult__submit">
          Book my free consultation
        </button>
      </form>
      <ul className="consult__assure">
        <li>
          <ShieldCheck aria-hidden="true" /> Reports shared only with hospitals you approve
        </li>
        <li>
          <BadgeCheck aria-hidden="true" /> Accredited hospitals
        </li>
        <li>
          <Clock aria-hidden="true" /> 24/7 helpline
        </li>
      </ul>
    </div>
  );
}
