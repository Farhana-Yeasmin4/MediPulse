import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, ChevronRight, FileText, Stethoscope } from 'lucide-react';
import ConsultCard from '../components/ConsultCard';
import HeroScene from '../components/HeroScene';
import HowVideo from '../components/HowVideo';
import SpecialtyPicker from '../components/SpecialtyPicker';
import Testimonials from '../components/Testimonials';
import { DoctorCard, HospitalCard } from '../components/Cards';
import { useQuote } from '../components/quoteStore';
import { CtaBand, Faq, Flag, Icon, WhatsAppIcon } from '../components/ui';
import { faqs, journey, services } from '../data/content';
import { destinations } from '../data/destinations';
import { doctors } from '../data/doctors';
import { hospitals } from '../data/hospitals';
import { site, whatsappLink } from '../data/site';
import { specialties, specialtyBanner } from '../data/specialties';
import { countries, lowestPrice, treatments, usd } from '../data/treatments';
import { visaChecklists } from '../data/visa';

// Card badge: the cheapest indicative starting price for the specialty, else how many partner hospitals treat it
// Per-cycle or per-session prices (e.g. one chemotherapy cycle) are left out so the figure reflects a full treatment.
function specBadge(slug) {
  const prices = treatments
    .filter((t) => t.specialty === slug && !/per (cycle|session)/i.test(t.name))
    .map(lowestPrice)
    .filter(Number.isFinite);
  if (prices.length) return { kind: 'price', text: `From ${usd(Math.min(...prices))}` };
  const n = hospitals.filter((h) => h.specialties.includes(slug)).length;
  return n ? { kind: 'hospitals', text: `${n} partner hospitals` } : null;
}

// The most requested departments get large tiles at the top of the grid
const FEATURED = ['cardiology', 'oncology', 'transplant', 'orthopedics'];
const homeSpecialties = (() => {
  const first12 = specialties.slice(0, 12);
  return [...FEATURED.map((slug) => first12.find((s) => s.slug === slug)).filter(Boolean), ...first12.filter((s) => !FEATURED.includes(s.slug))];
})();

function PriceComparison() {
  const groups = [
    { key: 'all', label: 'All' },
    { key: 'cardiology', label: 'Heart' },
    { key: 'orthopedics', label: 'Bones & joints' },
    { key: 'oncology', label: 'Cancer' },
    { key: 'transplant', label: 'Transplants' },
    { key: 'other', label: 'More' },
  ];
  const [group, setGroup] = useState('all');
  const main = ['cardiology', 'orthopedics', 'oncology', 'transplant'];
  const rows = treatments.filter((t) => (group === 'all' ? true : group === 'other' ? !main.includes(t.specialty) : t.specialty === group)).slice(0, group === 'all' ? 8 : 20);

  return (
    <>
      <div className="tabs" role="group" aria-label="Filter treatments">
        {groups.map((g) => (
          <button key={g.key} className="chip" aria-pressed={group === g.key} onClick={() => setGroup(g.key)}>
            {g.label}
          </button>
        ))}
      </div>
      <div className="table-wrap">
        <table className="price-table">
          <caption className="sr-only">Starting prices in US dollars by country</caption>
          <thead>
            <tr>
              <th scope="col">Treatment</th>
              {countries.map((c) => {
                const d = destinations.find((x) => x.slug === c);
                return (
                  <th scope="col" key={c}>
                    <Flag code={d.flag} /> {d.name}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => {
              const min = Math.min(...Object.values(t.prices).filter(Boolean));
              return (
                <tr key={t.slug}>
                  <td>
                    <Link to={`/treatments/${t.slug}`}>{t.name}</Link>
                  </td>
                  {countries.map((c) => (
                    <td key={c} className={t.prices[c] == null ? 'na' : t.prices[c] === min ? 'best' : undefined}>
                      {usd(t.prices[c])}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="note" style={{ marginTop: '0.85rem' }}>
        Indicative starting prices in US dollars, for planning only. Your exact quote comes from the hospital after it reviews your reports.{' '}
        <Link className="text-link" to="/treatments">
          See all treatments
        </Link>
      </p>
    </>
  );
}

export default function Home() {
  const { openQuote } = useQuote();
  const [picked, setPicked] = useState(null);
  const closePicker = useCallback(() => setPicked(null), []);
  const featuredDoctors = ['cardiology', 'oncology', 'orthopedics', 'neurology', 'transplant', 'fertility', 'pediatrics', 'gastro']
    .map((s) => doctors.find((d) => d.specialty === s))
    .filter(Boolean);

  return (
    <>
      <section className="hero">
        <HeroScene />
        <div className="container hero__grid">
          <div>
            <h1>Expert treatment abroad, with care at every step.</h1>
            <p className="hero__tagline">The right hospital and specialist, with our team beside you all the way.</p>
            <div className="hero__actions">
              <a className="btn btn--wa" href={whatsappLink('Hello MediPulse, I would like to send my medical reports.')} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> Send reports on WhatsApp
              </a>
            </div>
            <div className="hero__trust">
              {site.stats.map((s) => (
                <div key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ConsultCard />
        </div>
      </section>

      <section className="section section--white">
        <div className="container stories">
          <Testimonials />
        </div>
      </section>


      <section className="section">
        <div className="container">
          <div className="section__head">
            <div>
              <h2>What treatment do you need?</h2>
              <p>From a second opinion to a transplant, we connect the patient with the department that treats their condition most often.</p>
            </div>
            <div className="section__actions">
              <Link className="btn btn--ghost" to="/treatments">
                See all treatments
              </Link>
              <Link className="btn btn--ghost" to="/doctors">
                Browse all doctors
              </Link>
            </div>
          </div>
          <div className="spec-grid">
            {homeSpecialties.map((s) => {
              const badge = specBadge(s.slug);
              const featured = FEATURED.includes(s.slug);
              // large tiles use the 1600px photo so they stay sharp
              const img = featured ? specialtyBanner(s.slug) ?? { src: s.image, position: s.position } : { src: s.image, position: s.position };
              return (
                <button key={s.slug} type="button" className={`spec${featured ? ' spec--feature' : ''}`} onClick={() => setPicked(s)} aria-haspopup="dialog">
                  {img.src && (
                    <img className="spec__img" src={img.src} alt="" loading="lazy" decoding="async" width={featured ? 1600 : 640} height={featured ? 900 : 400} style={img.position ? { objectPosition: img.position } : undefined} />
                  )}
                  {badge && (
                    <span className={`spec__count spec__count--${badge.kind}`}>
                      {badge.kind === 'hospitals' && <Building2 aria-hidden="true" />}
                      {badge.text}
                    </span>
                  )}
                  <span className="spec__body">
                    <h3>{s.name}</h3>
                    <p>{s.blurb}</p>
                  </span>
                  <span className="spec__go" aria-hidden="true">
                    <ChevronRight />
                  </span>
                </button>
              );
            })}
            <div className="spec-help">
              <span className="spec-help__icon" aria-hidden="true">
                <FileText />
              </span>
              <div className="spec-help__text">
                <h3>Not sure which department?</h3>
                <p>Send the patient’s reports. A coordinator reads them and tells you which specialist to see, free of charge.</p>
              </div>
              <div className="spec-help__actions">
                <a className="btn btn--wa" href={whatsappLink('Hello MediPulse, I am not sure which department I need. I would like to send my reports.')} target="_blank" rel="noreferrer">
                  <WhatsAppIcon /> Send reports on WhatsApp
                </a>
                <button type="button" className="btn btn--light" onClick={() => openQuote()}>
                  Book a free consultation
                </button>
              </div>
            </div>
          </div>
          <p className="spec-note">Starting prices are indicative and in US dollars. Hospitals confirm the final cost after reviewing the reports.</p>
        </div>
      </section>


      <section className="section section--white">
        <div className="container">
          <div className="section__head">
            <div>
              <h2>Accredited partner hospitals</h2>
              <p>JCI and nationally accredited hospitals with international patient departments, chosen for outcomes and how they care for foreign patients.</p>
            </div>
            <Link className="btn btn--ghost" to="/hospitals">
              All hospitals
            </Link>
          </div>
          <div className="card-grid card-grid--wide">
            {hospitals.slice(0, 6).map((h) => (
              <HospitalCard key={h.slug} h={h} />
            ))}
          </div>
        </div>
      </section>


      <section className="section">
        <div className="container">
          <div className="section__head">
            <div>
              <h2>Meet the doctors</h2>
              <p>Senior specialists from our partner network. Book a video consultation before you decide to travel.</p>
            </div>
            <Link className="btn btn--ghost" to="/online-consultation">
              Book an online consultation
            </Link>
          </div>
          <div className="card-grid">
            {featuredDoctors.map((d) => (
              <DoctorCard key={d.slug} d={d} />
            ))}
          </div>
        </div>
      </section>


      <section className="section section--white">
        <div className="container">
          <div className="section__head">
            <div>
              <h2>Compare treatment costs across countries</h2>
              <p>The same procedure can cost several times more in one country than another. See where your money goes furthest.</p>
            </div>
            <Link className="btn btn--ghost" to="/cost-calculator">
              Estimate your full trip cost
            </Link>
          </div>
          <PriceComparison />
        </div>
      </section>


      <section className="section section--dark">
        <div className="container">
          <div className="section__head">
            <div>
              <h2>How we organise your treatment</h2>
              <p>Eight steps, one coordinator. You always know what happens next.</p>
            </div>
            <Link className="btn btn--light" to="/track">
              See a sample case tracker
            </Link>
          </div>
          <HowVideo />
          <ol className="route">
            {journey.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>


      <section className="section section--white">
        <div className="container svc-layout">
          <div className="svc-layout__intro">
            <h2>Everything handled, so you can focus on getting better</h2>
            <p className="lede">Start with a free consultation. Your coordinator explains every cost before you decide.</p>
            <button className="btn btn--teal" onClick={() => openQuote()}>
              Book a free consultation
            </button>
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


      <section className="section">
        <div className="container">
          <div className="section__head">
            <div>
              <h2>Partner hospitals by country</h2>
              <p>Accredited hospitals in five countries. Compare where your treatment is done best, and at what cost.</p>
            </div>
          </div>
          <div className="dest-grid">
            {destinations.map((d) => {
              const hs = hospitals.filter((h) => h.country === d.slug);
              const docs = doctors.filter((doc) => doc.country === d.name).length;
              return (
                <Link key={d.slug} to={`/destinations/${d.slug}`} className="dest">
                  <img src={hs.find((h) => h.image)?.image ?? d.image} alt="" loading="lazy" />
                  <div className="dest__body">
                    <h3>{d.name}</h3>
                    <div className="dest__meta">
                      <span>
                        <Building2 aria-hidden="true" /> {hs.length} partner {hs.length === 1 ? 'hospital' : 'hospitals'}
                      </span>
                      {docs > 0 && (
                        <span>
                          <Stethoscope aria-hidden="true" /> {docs} doctors listed
                        </span>
                      )}
                      <span>Treatment from {usd(d.from)}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="visa-band">
            <div>
              <h2>Medical visa, without the guesswork</h2>
              <p className="muted">
                We get the hospital’s invitation letter, check every document and submit your file for the patient and attendants. Use our checklists to see exactly what you need.
              </p>
              <Link className="btn btn--teal" to="/visa">
                About our visa service
              </Link>
            </div>
            <div className="visa-band__list">
              {Object.entries(visaChecklists).map(([slug, v]) => (
                <Link key={slug} to={`/visa/${slug}`} className="visa-row">
                  <span className="visa-row__flag" aria-hidden="true">
                    <Flag code={v.flag} />
                  </span>
                  <div>
                    <strong>{v.country} visa checklist</strong>
                    <span>
                      {v.items.length} documents · usually {v.processing}
                    </span>
                  </div>
                  <ChevronRight aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="section">
        <div className="container faq-layout">
          <div>
            <h2>Questions families ask us</h2>
            <p className="muted">Can’t find your answer? Call our 24/7 helpline or message us on WhatsApp.</p>
            <Link className="text-link" to="/faq">
              Read all questions
            </Link>
          </div>
          <Faq items={faqs.slice(0, 5)} />
        </div>
      </section>


      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <CtaBand />
        </div>
      </section>

      {picked && <SpecialtyPicker specialty={picked} onClose={closePicker} />}
    </>
  );
}
