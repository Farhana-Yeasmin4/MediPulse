import { useState } from 'react';
import { useQuote } from '../components/quoteStore';
import { Flag, PageHero } from '../components/ui';
import { destinations } from '../data/destinations';
import { countries, treatments, usd } from '../data/treatments';

// Planning assumptions in USD — tune with MediPulse's real rates.
const FLIGHT = { india: 180, thailand: 380, turkey: 750, malaysia: 400, singapore: 450 }; // return, per person
const VISA = { india: 10, thailand: 45, turkey: 60, malaysia: 30, singapore: 30 }; // per person
const DAILY = { india: 15, thailand: 30, turkey: 30, malaysia: 25, singapore: 45 }; // meals + local transport, per person per day
const HOTEL = {
  budget: { label: 'Budget', note: 'guest house', rate: { india: 30, thailand: 45, turkey: 50, malaysia: 40, singapore: 90 } },
  standard: { label: 'Standard', note: '3-star near hospital', rate: { india: 55, thailand: 75, turkey: 80, malaysia: 65, singapore: 140 } },
  comfort: { label: 'Comfort', note: 'serviced apartment', rate: { india: 95, thailand: 120, turkey: 130, malaysia: 110, singapore: 220 } },
};
const INTERPRETER = 25; // per day while in hospital

export default function CostCalculator() {
  const { openQuote } = useQuote();
  const [tSlug, setTSlug] = useState('knee-replacement');
  const [country, setCountry] = useState('india');
  const [attendants, setAttendants] = useState(1);
  const [hotel, setHotel] = useState('standard');
  const [interpreter, setInterpreter] = useState(false);

  const t = treatments.find((x) => x.slug === tSlug);
  const available = countries.filter((c) => t.prices[c] != null);
  const c = available.includes(country) ? country : available[0];
  const people = 1 + attendants;
  const outsideNights = Math.max(t.stayDays - t.hospitalDays, 1);
  const roomNights = outsideNights + (attendants >= 2 ? t.hospitalDays : 0);

  const lines = [
    ['Treatment (starting price)', t.prices[c]],
    [`Return flights × ${people}`, FLIGHT[c] * people],
    [`Visa fees × ${people}`, VISA[c] * people],
    [`Accommodation, ${roomNights} nights`, HOTEL[hotel].rate[c] * roomNights],
    [`Meals and local travel, ${t.stayDays} days`, DAILY[c] * people * t.stayDays],
    ...(interpreter && t.hospitalDays ? [[`Interpreter, ${t.hospitalDays} days`, INTERPRETER * t.hospitalDays]] : []),
  ];
  const total = lines.reduce((s, [, v]) => s + v, 0);
  const destName = destinations.find((d) => d.slug === c).name;

  return (
    <>
      <PageHero
        title="Trip cost calculator"
        intro="Add up the full cost of treatment abroad: hospital, flights, visas, accommodation and daily expenses for the patient and attendants."
        crumbs={[{ label: 'Cost calculator' }]}
      />
      <section className="section">
        <div className="container calc">
          <div className="form-card" style={{ display: 'grid', gap: '1.5rem' }}>
            <div className="field">
              <label htmlFor="c-t">Treatment</label>
              <select id="c-t" className="select" value={tSlug} onChange={(e) => setTSlug(e.target.value)}>
                {treatments.map((x) => (
                  <option key={x.slug} value={x.slug}>
                    {x.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <span className="field__label">Country</span>
              <div className="segmented" role="group" aria-label="Country">
                {countries.map((k) => {
                  const d = destinations.find((x) => x.slug === k);
                  return (
                    <button key={k} type="button" className="chip" aria-pressed={c === k} disabled={t.prices[k] == null} onClick={() => setCountry(k)} style={t.prices[k] == null ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}>
                      <Flag code={d.flag} /> {d.name} {t.prices[k] != null && <span style={{ opacity: 0.7, marginLeft: 4 }}>{usd(t.prices[k])}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="field">
              <span className="field__label">Attendants travelling with the patient</span>
              <div className="segmented" role="group" aria-label="Attendants">
                {[0, 1, 2].map((n) => (
                  <button key={n} type="button" className="chip" aria-pressed={attendants === n} onClick={() => setAttendants(n)}>
                    {n === 0 ? 'None' : n === 1 ? '1 attendant' : '2 attendants'}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <span className="field__label">Accommodation</span>
              <div className="segmented" role="group" aria-label="Accommodation">
                {Object.entries(HOTEL).map(([k, h]) => (
                  <button key={k} type="button" className="chip" aria-pressed={hotel === k} onClick={() => setHotel(k)}>
                    {h.label}, {h.note}
                  </button>
                ))}
              </div>
            </div>
            <label style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', fontSize: 'var(--fs-sm)' }}>
              <input type="checkbox" checked={interpreter} onChange={(e) => setInterpreter(e.target.checked)} style={{ width: 18, height: 18, accentColor: 'var(--teal-700)' }} />
              Add a Bangla interpreter during the hospital stay
            </label>
            <p className="note" style={{ margin: 0 }}>
              Assumes {t.hospitalDays ? `${t.hospitalDays} days in hospital and ` : ''}
              {t.stayDays} days abroad in total. One attendant usually stays in the patient’s room, so a second attendant needs a hotel during the hospital stay.
            </p>
          </div>

          <aside className="calc__result" aria-live="polite">
            <h2>
              {t.name} in {destName}
            </h2>
            <span className="small">Estimated total for {people === 1 ? 'the patient' : `${people} people`}</span>
            <div className="calc__total">{usd(total)}</div>
            <ul className="calc__lines">
              {lines.map(([label, v]) => (
                <li key={label}>
                  <span>{label}</span>
                  <span>{usd(v)}</span>
                </li>
              ))}
            </ul>
            <button className="btn btn--primary btn--block" onClick={() => openQuote(t.name)}>
              Get exact quotes from hospitals
            </button>
            <p className="small" style={{ margin: '0.9rem 0 0', color: '#a9c7c0' }}>
              A planning estimate only. Hospital bills depend on your condition, and flight and hotel prices change by season.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
