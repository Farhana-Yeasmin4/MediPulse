import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 640 }}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', fontWeight: 600, color: 'var(--teal-800)', lineHeight: 1, margin: 0 }}>404</p>
        <h1 style={{ fontSize: 'var(--fs-2xl)' }}>We couldn’t find that page</h1>
        <p className="muted">The link may be old or mistyped. Try one of these instead.</p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link className="btn btn--teal" to="/">
            Go to the home page
          </Link>
          <Link className="btn btn--ghost" to="/treatments">
            Browse treatments
          </Link>
          <Link className="btn btn--ghost" to="/contact">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
