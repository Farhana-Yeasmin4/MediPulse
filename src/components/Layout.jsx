import { Suspense, useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useMatch } from 'react-router-dom';
import { ChevronDown, Clock, Mail, MapPin, Menu, Phone, Search, X } from 'lucide-react';
import { nav, site, whatsappLink } from '../data/site';
import { useQuote } from './quoteStore';
import SiteSearch from './SiteSearch';
import { WhatsAppIcon } from './ui';
import { asset } from '../asset';
import { getHospital, hospitalLogo } from '../data/hospitals';

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="MediPulse Worldwide home">
      <img src={asset('/images/medipulse-logo.jpg')} alt="" width="44" height="44" />
      <span className="brand__name">
        MediPulse
        <span className="brand__sub">Worldwide medical travel</span>
      </span>
    </Link>
  );
}

// On a hospital's own page, that hospital sits beside the MediPulse logo.
function PartnerBrand({ h }) {
  if (!h) return null;
  const logo = hospitalLogo(h.slug);
  return (
    <Link to={`/hospitals/${h.slug}`} className="partner-brand" title={`${h.name}, MediPulse partner hospital`}>
      {logo ? <img src={logo} alt={h.name} /> : <span className="partner-brand__name">{h.name}</span>}
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const closeSearch = useCallback(() => setSearching(false), []);
  const { openQuote } = useQuote();
  const { pathname } = useLocation();
  const hospitalMatch = useMatch('/hospitals/:slug');
  const partner = hospitalMatch ? getHospital(hospitalMatch.params.slug) : null;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Home page: header is see-through over the hero until the visitor scrolls
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const overlay = pathname === '/' && atTop && !open;

  // Ctrl+K / Cmd+K opens search from anywhere
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearching(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__group">
            <a href={site.phoneHref}>
              <Phone aria-hidden="true" /> {site.phone} <span className="topbar__hide-sm">(24/7 helpline)</span>
            </a>
            <a href={`mailto:${site.email}`} className="topbar__hide-sm">
              <Mail aria-hidden="true" /> {site.email}
            </a>
          </div>
        </div>
      </div>
      <header className={`header${partner ? ' header--partner' : ''}${overlay ? ' header--overlay' : ''}`}>
        <div className="container header__inner">
          <div className="header__brands">
            <Brand />
            <PartnerBrand h={partner} />
          </div>
          <nav className="nav" aria-label="Main">
            {nav.map((item) =>
              item.children ? (
                <div className="nav__item" key={item.label}>
                  <button className="nav__trigger" aria-haspopup="true">
                    {item.label} <ChevronDown aria-hidden="true" />
                  </button>
                  <div className="dropdown">
                    {item.children.map((c) => (
                      <Link key={c.to} to={c.to}>
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} className="nav__link">
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>
          <div className="header__actions">
            <button type="button" className="search-btn" onClick={() => setSearching(true)} aria-label="Search the site" title="Search (Ctrl+K)">
              <Search aria-hidden="true" />
            </button>
            <Link to="/signup" className="header__signup">
              Sign up
            </Link>
            <button className="btn btn--primary header__cta" onClick={() => openQuote()}>
              Free consultation
            </button>
          </div>
          <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={26} /> : <Menu size={26} />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
        <nav id="mobile-nav" className={`mobile-nav${open ? ' open' : ''}`} aria-label="Mobile">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label}>
                <div className="mobile-nav__group">{item.label}</div>
                {item.children.map((c) => (
                  <Link key={c.to} to={c.to} className="mobile-nav__sub">
                    {c.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ),
          )}
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
          <button className="btn btn--primary btn--block" style={{ marginTop: '1.25rem' }} onClick={() => openQuote()}>
            Free consultation
          </button>
          <Link to="/signup" className="btn btn--ghost btn--block" style={{ marginTop: '0.6rem' }}>
            Sign up
          </Link>
        </nav>
      </header>
      {searching && <SiteSearch onClose={closeSearch} />}
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Brand />
            <p className="footer__about">
              We help patients from Bangladesh find the right hospital and doctor abroad, and we take care of the visa, travel and stay from Dhaka to the hospital bed and back.
            </p>
          </div>
          <div>
            <h3>Find care</h3>
            <ul>
              <li><Link to="/treatments">Treatments and costs</Link></li>
              <li><Link to="/hospitals">Hospitals</Link></li>
              <li><Link to="/doctors">Doctors</Link></li>
              <li><Link to="/health-checkups">Health check-ups</Link></li>
              <li><Link to="/online-consultation">Online consultation</Link></li>
              <li><Link to="/cost-calculator">Treatment cost calculator</Link></li>
            </ul>
          </div>
          <div>
            <h3>MediPulse</h3>
            <ul>
              <li><Link to="/how-it-works">How it works</Link></li>
              <li><Link to="/visa">Medical visa help</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/blog">Patient guides</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/partner">Partner with us</Link></li>
              <li><Link to="/track">Track my case</Link></li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul className="footer__contact">
              <li><Phone aria-hidden="true" /><a href={site.phoneHref}>{site.phone}</a></li>
              <li><Mail aria-hidden="true" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><MapPin aria-hidden="true" /><span>{site.address}</span></li>
              <li><Clock aria-hidden="true" /><span>Mon–Sat 9am–8pm, Sun 10am–6pm. Helpline 24/7.</span></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p className="footer__disclaimer">
            MediPulse is a medical travel facilitator, not a hospital. Treatment decisions are made by you and your treating doctors. Prices shown are indicative and are confirmed by hospitals after reviewing your reports.
          </p>
          <p>© {new Date().getFullYear()} MediPulse Worldwide</p>
        </div>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Browser-tab title: each page's own headline, so tabs and search results can be told apart.
const SITE = 'MediPulse Worldwide';
const HOME_TITLE = `${SITE} | Treatment abroad from Bangladesh`;
function PageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const main = document.getElementById('main');
    const update = () => {
      const h1 = main?.querySelector('h1')?.textContent.trim();
      document.title = pathname === '/' || !h1 ? HOME_TITLE : `${h1} | ${SITE}`;
      return Boolean(h1);
    };
    if (update() || !main) return undefined;
    // Pages load on demand, so the headline can arrive a moment after the route changes.
    const watch = new MutationObserver(() => update() && watch.disconnect());
    watch.observe(main, { childList: true, subtree: true });
    return () => watch.disconnect();
  }, [pathname]);
  return null;
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollToTop />
      <PageTitle />
      <Header />
      <main id="main">
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <a className="wa-float" href={whatsappLink('Hello MediPulse, I need help with treatment abroad.')} target="_blank" rel="noreferrer" aria-label="Chat with MediPulse on WhatsApp">
        <WhatsAppIcon />
        <span>Chat with us</span>
      </a>
    </>
  );
}
