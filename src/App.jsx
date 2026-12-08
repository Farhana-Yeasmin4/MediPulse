import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { QuoteProvider } from './components/QuoteContext';
import Home from './pages/Home';
import Treatments from './pages/Treatments';
import TreatmentDetail from './pages/TreatmentDetail';
import Hospitals from './pages/Hospitals';
import HospitalDetail from './pages/HospitalDetail';
import Doctors from './pages/Doctors';
import DoctorDetail from './pages/DoctorDetail';
import Destination from './pages/Destination';
import Visa from './pages/Visa';
import VisaChecklist from './pages/VisaChecklist';
import Checkups from './pages/Checkups';
import Telemedicine from './pages/Telemedicine';
import CostCalculator from './pages/CostCalculator';
import AirAmbulance from './pages/AirAmbulance';
import Track from './pages/Track';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';
import Contact from './pages/Contact';
import Partner from './pages/Partner';
import FaqPage from './pages/FaqPage';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import SignUp from './pages/SignUp';
import NotFound from './pages/NotFound';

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
