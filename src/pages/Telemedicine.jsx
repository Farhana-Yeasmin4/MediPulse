import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarDays, Check } from 'lucide-react';
import { Avatar } from '../components/Cards';
import { PageHero, WhatsAppIcon } from '../components/ui';
import { doctors } from '../data/doctors';
import { whatsappLink } from '../data/site';
import { specialties, specialtyName } from '../data/specialties';

const FEE = 35; // USD, placeholder consultation fee
const TIMES = ['10:00', '11:30', '13:00', '15:00', '16:30', '18:00', '19:30'];

function nextDays(n) {
  const out = [];
  const d = new Date();
  for (let i = 1; out.length < n; i++) {
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    out.push(day);
  }
  return out;
}

export default function Telemedicine() {
  const [params] = useSearchParams();
  const [spec, setSpec] = useState(() => doctors.find((d) => d.slug === params.get('doctor'))?.specialty ?? 'cardiology');
  const [doctorSlug, setDoctorSlug] = useState(params.get('doctor') ?? '');
  const days = useMemo(() => nextDays(7), []);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('');
  const [booked, setBooked] = useState(null);

  const list = doctors.filter((d) => d.specialty === spec);
  const doctor = doctors.find((d) => d.slug === doctorSlug) ?? list[0];
  // deterministic "unavailable" slots so the demo looks realistic
  const taken = (i) => (doctor ? (doctor.name.length + i * 3 + day) % 4 === 0 : false);
  const fmt = (dt) => dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setBooked({ ...data, doctor: doctor.name, when: `${fmt(days[day])}, ${time} (Bangladesh time)` });
  }

  if (booked) {
    return (
      <>
        <PageHero title="Online doctor consultation" crumbs={[{ label: 'Online consultation' }]} />
        <section className="section">
          <div className="container" style={{ maxWidth: 680 }}>
            <div className="form-card success" role="status">
              <div className="success__icon">
                <Check />
              </div>
              <h2 style={{ fontSize: 'var(--fs-xl)' }}>Consultation requested</h2>
              <p>
                <strong>{booked.doctor}</strong>
                <br />
                {booked.when}
              </p>
              <p className="muted small">
                We will confirm the slot with the doctor’s office and send the payment link and video call link to {booked.phone}. Please have your reports ready to share.
              </p>
              <div className="success__actions">
                <a
                  className="btn btn--wa"
                  href={whatsappLink(`Hello MediPulse, I requested a video consultation with ${booked.doctor} on ${booked.when}. Patient: ${booked.name}.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon /> Send reports on WhatsApp
                </a>
                <button className="btn btn--ghost" onClick={() => setBooked(null)}>
                  Book another
                </button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        title="Online doctor consultation"
        intro="Speak to a specialist abroad by video before you decide to travel. Get an expert view on your reports and a clear treatment plan."
        crumbs={[{ label: 'Online consultation' }]}
      />
      <section className="section">
        <div className="container detail">
          <form className="detail__main" onSubmit={submit}>
            <section className="form-card">
              <h2 style={{ fontSize: 'var(--fs-lg)' }}>1. Choose a specialist</h2>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="t-spec">Specialty</label>
                  <select
                    id="t-spec"
                    className="select"
                    value={spec}
                    onChange={(e) => {
                      setSpec(e.target.value);
                      setDoctorSlug('');
                      setTime('');
                    }}
                  >
                    {specialties
                      .filter((s) => doctors.some((d) => d.specialty === s.slug))
                      .map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="t-doc">Doctor</label>
                  <select
                    id="t-doc"
                    className="select"
                    value={doctor?.slug ?? ''}
                    onChange={(e) => {
                      setDoctorSlug(e.target.value);
                      setTime('');
                    }}
                  >
                    {list.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {doctor && (
                <div className="dcard__head" style={{ marginTop: '1.25rem' }}>
                  <Avatar name={doctor.name} />
                  <div>
                    <strong>{doctor.name}</strong>
                    <p className="dcard__pos">
                      {doctor.position && `${doctor.position}. `}{doctor.experience} years’ experience, {doctor.country}.
                    </p>
                  </div>
                </div>
              )}
            </section>

            <section className="form-card">
              <h2 style={{ fontSize: 'var(--fs-lg)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CalendarDays aria-hidden="true" /> 2. Pick a time
              </h2>
              <div className="days" role="group" aria-label="Day">
                {days.map((dt, i) => (
                  <button
                    type="button"
                    key={i}
                    className="day"
                    aria-pressed={day === i}
                    onClick={() => {
                      setDay(i);
                      setTime('');
                    }}
                  >
                    {dt.toLocaleDateString('en-GB', { weekday: 'short' })}
                    <strong>{dt.getDate()}</strong>
                    {dt.toLocaleDateString('en-GB', { month: 'short' })}
                  </button>
                ))}
              </div>
              <div className="slots" role="group" aria-label="Time, Bangladesh time" style={{ marginTop: '1rem' }}>
                {TIMES.map((t, i) => (
                  <button type="button" key={t} className="slot" aria-pressed={time === t} disabled={taken(i)} onClick={() => setTime(t)}>
                    {t}
                  </button>
                ))}
              </div>
              <p className="note" style={{ marginBottom: 0, marginTop: '0.75rem' }}>
                Times are in Bangladesh time. Crossed-out slots are already booked.
              </p>
            </section>

            <section className="form-card">
              <h2 style={{ fontSize: 'var(--fs-lg)' }}>3. Patient details</h2>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="t-name">Patient name</label>
                  <input id="t-name" name="name" className="input" required />
                </div>
                <div className="field">
                  <label htmlFor="t-phone">Phone / WhatsApp</label>
                  <input id="t-phone" name="phone" type="tel" className="input" required placeholder="+880" />
                </div>
                <div className="field field--full">
                  <label htmlFor="t-reason">Reason for consultation</label>
                  <textarea id="t-reason" name="reason" className="textarea" placeholder="Diagnosis and the questions you want to ask" />
                </div>
              </div>
            </section>
            <button type="submit" className="btn btn--primary" disabled={!time || !doctor} style={{ opacity: !time ? 0.6 : 1 }}>
              {time ? `Request consultation on ${fmt(days[day])} at ${time}` : 'Pick a time to continue'}
            </button>
          </form>

          <aside className="aside-card">
            <h3>How it works</h3>
            <ul className="ticks small">
              <li>
                <Check aria-hidden="true" />
                We confirm your slot with the doctor within a few hours.
              </li>
              <li>
                <Check aria-hidden="true" />
                Pay by bKash, Nagad or card. Consultations start from ${FEE}.
              </li>
              <li>
                <Check aria-hidden="true" />
                We share your reports with the doctor before the call.
              </li>
              <li>
                <Check aria-hidden="true" />
                A Bangla-speaking coordinator can join the call to help.
              </li>
              <li>
                <Check aria-hidden="true" />
                You get a written summary of the doctor’s advice afterwards.
              </li>
            </ul>
            <p className="muted small" style={{ marginBottom: 0 }}>
              Selected specialty: {specialtyName(spec)}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
