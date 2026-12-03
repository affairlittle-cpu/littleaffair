/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingButtons } from './components/layout/FloatingButtons';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Stay } from './pages/Stay';
import { Experiences } from './pages/Experiences';
import { Places } from './pages/Places';
import { Weather } from './pages/Weather';
import { Dining } from './pages/Dining';
import { Recreation } from './pages/Recreation';
import { Gallery } from './pages/Gallery';
import { Book } from './pages/Book';
import { PlaceholderPage } from './pages/Placeholder';
import { ExperienceDetails } from './pages/ExperienceDetails';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsAndConditions } from './pages/TermsAndConditions';
import { CancellationPolicy } from './pages/CancellationPolicy';
import { NotFound } from './pages/NotFound';
import { ThankYou } from './pages/ThankYou';

import { BlogList } from './pages/BlogList';
import { BlogPost } from './pages/BlogPost';
import { BlogAdmin } from './pages/BlogAdmin';
import { LandingPage } from './pages/LandingPage';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/landingpage" element={<LandingPage />} />
            <Route path="/landing-page" element={<LandingPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/stay" element={<Stay />} />
            <Route path="/stay/stone-villa-with-private-sit-out" element={<Navigate to="/stay/stone-villa-with-private-sitout" replace />} />
            <Route path="/stay/stone-villa-with-plunge-pool" element={<Navigate to="/stay/stone-villa-with-private-pool" replace />} />
            <Route path="/stay/stone-cottage-with-plunge-pool" element={<Navigate to="/stay/stone-cottage-with-private-pool" replace />} />
            <Route path="/stay/stone-cottage-with-plunger-pool" element={<Navigate to="/stay/stone-cottage-with-private-pool" replace />} />
            <Route path="/stay/stone-cottage" element={<Navigate to="/stay/stone-cottage-with-balcony" replace />} />
            <Route path="/stay/:categorySlug" element={<Stay />} />
            <Route path="/experiences" element={<Experiences />} />
            <Route path="/experiences/special-setup" element={<Navigate to="/experiences/special-celebration-setup" replace />} />
            <Route path="/experiences/nature-village-walk" element={<Navigate to="/experiences/nature-and-village-walk" replace />} />
            <Route path="/experiences/sariska-tiger-safari" element={<Navigate to="/experiences/sariska-jungle-safari" replace />} />
            <Route path="/experiences/:id" element={<ExperienceDetails />} />
            <Route path="/places" element={<Places />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/dining" element={<Dining />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/recreation" element={<Recreation />} />
            <Route path="/book" element={<Book />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/blogadmin" element={<BlogAdmin />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/cancellation-policy" element={<CancellationPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </Router>
  );
}
