import { Check } from 'lucide-react';
import { useQuote } from '../components/quoteStore';
import { CtaBand, Flag, PageHero } from '../components/ui';
import { checkups } from '../data/content';
import { destinations } from '../data/destinations';
import { usd } from '../data/treatments';

export default function Checkups() {
  const { openQuote } = useQuote();
  const cols = ['india', 'thailand', 'malaysia'];

  return (
    <>
      <PageHero
        title="Health check-up packages"
        intro="Full-body screening at accredited hospitals abroad, usually finished in a day. Combine it with a short trip and get your results and a specialist review before you fly home."
        crumbs={[{ label: 'Health check-ups' }]}
      />
      <section className="section">
        <div className="container">
          <h2 className="sr-only">Check-up packages</h2>
          <div className="pkg-grid">
            {checkups.map((p) => (
              <article key={p.name} className={`pkg${p.featured ? ' pkg--featured' : ''}`}>
                <div>
                  <h3>{p.name}</h3>
                  <p className="muted small" style={{ margin: 0 }}>
                    For {p.for.toLowerCase()}. {p.tests} tests, {p.duration.toLowerCase()}.
                  </p>
                </div>
                <div className="pkg__prices">
                  {cols.map((c) => {
                    const d = destinations.find((x) => x.slug === c);
                    return (
                      <div key={c}>
                        <Flag code={d.flag} /> {d.name}
                        <strong>{usd(p.prices[c])}</strong>
                      </div>
                    );
                  })}
                </div>
                <ul className="ticks small">
                  {p.items.map((i) => (
                    <li key={i}>
                      <Check aria-hidden="true" />
                      {i}
                    </li>
                  ))}
                </ul>
                <button className={`btn ${p.featured ? 'btn--teal' : 'btn--ghost'}`} style={{ marginTop: 'auto' }} onClick={() => openQuote(`Health check-up: ${p.name}`)}>
                  Book this check-up
                </button>
              </article>
            ))}
          </div>
          <p className="note" style={{ marginTop: '1rem' }}>
            Prices are indicative package prices in US dollars and vary by hospital. Ask us for a travel bundle with visa, flights and a two-night stay.
          </p>
          <div style={{ marginTop: '3rem' }}>
            <CtaBand title="Not sure which check-up is right?" text="Tell us your age, any symptoms and your family history. We will suggest the right package." context="Health check-up" />
          </div>
        </div>
      </section>
    </>
  );
}
