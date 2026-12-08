import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, FileText, MessageCircle, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/ui';

/*
  FRONT-END ONLY: there is no backend yet, so these forms do not create or check
  accounts. Connect submit() to MediPulse's account API before launch.
*/
export default function SignUp() {
  const [params, setParams] = useSearchParams();
  const mode = params.get('mode') === 'login' ? 'login' : 'signup';
  const [done, setDone] = useState(null);

  const setMode = (m) => {
    setDone(null);
    setParams(m === 'login' ? { mode: 'login' } : {}, { replace: true });
  };

  function submit(e) {
    e.preventDefault();
    setDone(Object.fromEntries(new FormData(e.currentTarget)));
  }

  const first = done?.name?.split(' ')[0];

  return (
    <>
      <PageHero
        title={mode === 'login' ? 'Log in to MediPulse' : 'Create your MediPulse account'}
        intro="Keep the patient’s reports, hospital quotes and visa documents in one place, and follow every step of the case."
        crumbs={[{ label: mode === 'login' ? 'Log in' : 'Sign up' }]}
      />
      <section className="section">
        <div className="container auth">
          <div className="form-card">
            <div className="auth__tabs" role="tablist" aria-label="Account">
              <button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'is-active' : ''} onClick={() => setMode('signup')}>
                Sign up
              </button>
              <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'is-active' : ''} onClick={() => setMode('login')}>
                Log in
              </button>
            </div>

            {done ? (
              <div className="success" role="status">
                <div className="success__icon">
                  <Check />
                </div>
                <h2 style={{ fontSize: 'var(--fs-xl)' }}>{mode === 'login' ? 'Welcome back' : `Welcome, ${first}`}</h2>
                <p className="muted">
                  {mode === 'login'
                    ? 'You are logged in. Your coordinator’s updates will appear in Track my case.'
                    : 'Your account is set up. A coordinator will call you to start the patient’s case.'}
                </p>
                <div className="success__actions">
                  <Link className="btn btn--primary" to="/track">
                    Track my case
                  </Link>
                  <Link className="btn btn--ghost" to="/">
                    Back to home
                  </Link>
                </div>
              </div>
            ) : mode === 'signup' ? (
              <form className="form-grid" onSubmit={submit}>
                <div className="field field--full">
                  <label htmlFor="s-name">Full name</label>
                  <input id="s-name" name="name" className="input" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="s-phone">Phone / WhatsApp</label>
                  <input id="s-phone" name="phone" type="tel" className="input" placeholder="+880" required autoComplete="tel" />
                </div>
                <div className="field">
                  <label htmlFor="s-email">Email</label>
                  <input id="s-email" name="email" type="email" className="input" required autoComplete="email" />
                </div>
                <div className="field field--full">
                  <label htmlFor="s-pass">Password</label>
                  <input id="s-pass" name="password" type="password" className="input" required minLength={8} autoComplete="new-password" />
                  <span className="muted small">At least 8 characters.</span>
                </div>
                <label className="auth__check field--full">
                  <input type="checkbox" name="agree" required />
                  <span>I agree that MediPulse may share the patient’s reports only with hospitals I approve.</span>
                </label>
                <button className="btn btn--primary field--full" type="submit">
                  Create account
                </button>
                <p className="muted small field--full" style={{ margin: 0 }}>
                  Already have an account?{' '}
                  <button type="button" className="auth__switch" onClick={() => setMode('login')}>
                    Log in
                  </button>
                </p>
              </form>
            ) : (
              <form className="form-grid" onSubmit={submit}>
                <div className="field field--full">
                  <label htmlFor="l-id">Phone or email</label>
                  <input id="l-id" name="id" className="input" required autoComplete="username" />
                </div>
                <div className="field field--full">
                  <label htmlFor="l-pass">Password</label>
                  <input id="l-pass" name="password" type="password" className="input" required autoComplete="current-password" />
                </div>
                <button className="btn btn--primary field--full" type="submit">
                  Log in
                </button>
                <p className="muted small field--full" style={{ margin: 0 }}>
                  New to MediPulse?{' '}
                  <button type="button" className="auth__switch" onClick={() => setMode('signup')}>
                    Create an account
                  </button>
                </p>
              </form>
            )}
          </div>

          <ul className="auth__perks">
            <li>
              <FileText aria-hidden="true" />
              <div>
                <strong>Reports and quotes in one place</strong>
                <span>Upload scans once and see every hospital’s opinion and cost estimate side by side.</span>
              </div>
            </li>
            <li>
              <MessageCircle aria-hidden="true" />
              <div>
                <strong>Updates from your coordinator</strong>
                <span>Visa progress, appointments and travel plans, without chasing anyone on the phone.</span>
              </div>
            </li>
            <li>
              <ShieldCheck aria-hidden="true" />
              <div>
                <strong>Private by default</strong>
                <span>The patient’s reports are shared only with hospitals you approve.</span>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
