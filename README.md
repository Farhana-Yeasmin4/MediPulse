# MediPulse Worldwide — website

A new front-end website for MediPulse Worldwide, a Dhaka-based medical travel company. Built with React 19, React Router 7 and plain CSS on Vite. No backend or database: all content lives in `src/data/`, and forms finish by handing the details to MediPulse's WhatsApp.

## Run it

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:5173. For a production build, run `npm run build` (output goes to `dist/`) and `npm run preview` to test it.

> Deploying: this is a single-page app, so the host must serve `index.html` for every route (Netlify `_redirects`, Vercel rewrites, or an nginx `try_files` rule).

## Pages

| Route | What it does |
|---|---|
| `/` | Home: medical photo slideshow with a consultation form, specialties, hospitals, doctors, price comparison, 8-step process, services, hospitals by country, visa checklists, testimonials, FAQ |
| `/treatments`, `/treatments/:slug` | Price comparison across 5 countries; treatment detail with inclusions, hospitals, doctors and a quote form |
| `/hospitals`, `/hospitals/:slug` | Filterable hospital directory (country, specialty, accreditation; filters live in the URL) and profiles |
| `/doctors`, `/doctors/:slug` | Filterable doctor directory and profiles, linked to video consultation booking |
| `/destinations/:slug` | India, Thailand, Turkey, Malaysia, Singapore guides: flight time, visa, prices, hospitals |
| `/visa`, `/visa/:country` | Visa service, plus interactive checklists (ticks saved in the browser, print/PDF, WhatsApp the missing items) |
| `/health-checkups` | Check-up packages with prices per country |
| `/online-consultation` | Video consultation booking flow (specialist → day and time slot → patient details) |
| `/cost-calculator` | Full trip estimate: treatment, flights, visas, hotel, daily costs, interpreter |
| `/air-ambulance` | Air ambulance, stretcher and medical escort options with an urgent request form |
| `/track` | Case tracker demo. Try case ID `MP-24817` |
| `/how-it-works`, `/about`, `/contact`, `/partner`, `/faq`, `/blog`, `/blog/:slug` | Supporting pages |

## Content: what is real and what is a placeholder

**Must be reviewed before launch:**

| File | Status |
|---|---|
| `src/data/doctors.js` | **Real**: 58 doctors from MediPulse's existing database (names, positions, expertise, experience). No photos or hospital links exist in that data yet |
| `src/data/visa.js` | **Real**: India, Thailand and Turkey checklists carried over from the current MediPulse site |
| `src/data/site.js` | **Real**: phone, email, address, hours and headline stats from the current site |
| `src/data/hospitals.js` | **Sample**: well-known accredited hospitals used as placeholders. Replace with signed partners and verify every figure |
| `src/data/treatments.js` | **Indicative**: starting prices in USD for planning. Replace with partner hospital rates |
| `src/data/content.js` | Journey, services, FAQ and guides are written for MediPulse. **Testimonials are placeholders** and must be replaced with real, consented patient stories |
| `src/pages/CostCalculator.jsx` | Flight, visa, hotel and daily cost assumptions at the top of the file. Tune to real rates |
| `src/pages/Telemedicine.jsx` | Consultation fee ($35) and time slots are placeholders |

Images: the logo comes from the current MediPulse site. Hospital and city photos are from Wikimedia Commons (check each file's licence and add attribution, or replace with photos from partners). Flags are from flagcdn.com. The two home hero background videos (`public/videos/hero-1.mp4`, `hero-2.mp4`) are from Pexels (free for commercial use); the specialty photos in `public/images/specialties/` are from Pexels and Unsplash. Swap them for MediPulse's own footage when available; captions and crop positions are set in `src/components/HeroScene.jsx`.

## Structure

```
src/
  components/   Layout (header, footer, WhatsApp button), BoardingPass, QuoteForm + modal, cards, UI helpers
  data/         All site content
  pages/        One file per route
  index.css     Design tokens and all styles
```

## Design

- **Colours:** caduceus teal `#0F3B37` (from the logo), mist `#EEF4F2`, mint `#CDE6DF`, marigold `#E9A23B` for actions.
- **Type:** Bricolage Grotesque (headings), Instrument Sans (body), Hind Siliguri (Bangla). All three are self-hosted through `@fontsource`.
- **Hero:** real medical photos (consultation, surgery, recovery, follow-up) behind a frosted-glass consultation form. The home page leads with specialties, hospitals and doctors; travel help comes later.

## Next steps when a backend is added

- Send form submissions (quote, contact, partner, air ambulance, consultation) to an API or CRM instead of WhatsApp only, and upload reports properly.
- Real patient accounts and case tracking for `/track`.
- A CMS for hospitals, doctors, prices and guides.
- A Bangla version of the site (the fonts are already loaded).
