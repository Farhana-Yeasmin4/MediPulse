import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { QuoteProvider } from './components/QuoteContext';
import Home from './pages/Home';

// Home ships with the first load; every other page downloads when it is opened.
const Treatments = lazy(() => import('./pages/Treatments'));
const TreatmentDetail = lazy(() => import('./pages/TreatmentDetail'));
const Hospitals = lazy(() => import('./pages/Hospitals'));
const HospitalDetail = lazy(() => import('./pages/HospitalDetail'));
const Doctors = lazy(() => import('./pages/Doctors'));
const DoctorDetail = lazy(() => import('./pages/DoctorDetail'));
const Destination = lazy(() => import('./pages/Destination'));
const Visa = lazy(() => import('./pages/Visa'));
const VisaChecklist = lazy(() => import('./pages/VisaChecklist'));
const Checkups = lazy(() => import('./pages/Checkups'));
const Telemedicine = lazy(() => import('./pages/Telemedicine'));
const CostCalculator = lazy(() => import('./pages/CostCalculator'));
const AirAmbulance = lazy(() => import('./pages/AirAmbulance'));
const Track = lazy(() => import('./pages/Track'));
const HowItWorks = lazy(() => import('./pages/HowItWorks'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Partner = lazy(() => import('./pages/Partner'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const SignUp = lazy(() => import('./pages/SignUp'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <QuoteProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="treatments" element={<Treatments />} />
          <Route path="treatments/:slug" element={<TreatmentDetail />} />
          <Route path="hospitals" element={<Hospitals />} />
          <Route path="hospitals/:slug" element={<HospitalDetail />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="doctors/:slug" element={<DoctorDetail />} />
          <Route path="destinations/:slug" element={<Destination />} />
          <Route path="visa" element={<Visa />} />
          <Route path="visa/:country" element={<VisaChecklist />} />
          <Route path="health-checkups" element={<Checkups />} />
          <Route path="online-consultation" element={<Telemedicine />} />
          <Route path="cost-calculator" element={<CostCalculator />} />
          <Route path="air-ambulance" element={<AirAmbulance />} />
          <Route path="track" element={<Track />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="partner" element={<Partner />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </QuoteProvider>
  );
}
