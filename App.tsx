
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Treatments from './pages/Treatments';
import TreatmentDetail from './pages/TreatmentDetail';
import Products from './pages/Products';
import Promos from './pages/Promos';
import BeforeAfter from './pages/BeforeAfter';
import Clinics from './pages/Clinics';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AdminLayout from './pages/Admin/AdminLayout';
import DashboardPage from './pages/Admin/DashboardPage';
import AdminTreatmentsPage from './pages/Admin/TreatmentsPage';
import NotFound from './pages/NotFound';
import ProductsPage from './pages/Admin/ProductsPage';
import PromoPage from './pages/Admin/PromoPage';
import BeforeAfterPage from './pages/Admin/BeforeAfterPage';
import ClinicsPage from './pages/Admin/ClinicsPage';

// Admin Beranda Sub-pages
import HeroSectionPage from './pages/Admin/Beranda/HeroSectionPage';
import AboutPage from './pages/Admin/Beranda/AboutPage';
import WhyChooseUsPage from './pages/Admin/Beranda/WhyChooseUsPage';
import BestTreatmentsPage from './pages/Admin/Beranda/BestTreatmentsPage';
import PopularTreatmentsPage from './pages/Admin/Beranda/PopularTreatmentsPage';
import DoctorsPage from './pages/Admin/Beranda/DoctorsPage';
import FeaturedProductsPage from './pages/Admin/Beranda/FeaturedProductsPage';
import HomeTreatmentsPage from './pages/Admin/Beranda/HomeTreatmentsPage';
import PersonalizedCarePage from './pages/Admin/Beranda/PersonalizedCarePage';
import TestimonialsPage from './pages/Admin/Beranda/TestimonialsPage';
import ClinicLocationPage from './pages/Admin/Beranda/ClinicLocationPage';

// Admin Kontak & Reservasi Sub-pages
import ClinicInfoPage from './pages/Admin/Contact/ClinicInfoPage';


// This component scrolls the window to the top on every route change.
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        {/* Public routes are nested under a Route with the main Layout component. */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="treatments" element={<Treatments />} />
          <Route path="treatments/:id" element={<TreatmentDetail />} />
          <Route path="products" element={<Products />} />
          <Route path="promos" element={<Promos />} />
          <Route path="before-after" element={<BeforeAfter />} />
          <Route path="clinics" element={<Clinics />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin routes now use a dedicated AdminLayout for a distinct UI */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          
          {/* Beranda Sub-Routes */}
          <Route path="beranda/hero-section" element={<HeroSectionPage />} />
          <Route path="beranda/about" element={<AboutPage />} />
          <Route path="beranda/why-choose-us" element={<WhyChooseUsPage />} />
          <Route path="beranda/best-treatments" element={<BestTreatmentsPage />} />
          <Route path="beranda/popular-treatments" element={<PopularTreatmentsPage />} />
          <Route path="beranda/doctors" element={<DoctorsPage />} />
          <Route path="beranda/featured-products" element={<FeaturedProductsPage />} />
          <Route path="beranda/home-treatments" element={<HomeTreatmentsPage />} />
          <Route path="beranda/personalized-care" element={<PersonalizedCarePage />} />
          <Route path="beranda/testimonials" element={<TestimonialsPage />} />
          <Route path="beranda/clinic-location" element={<ClinicLocationPage />} />
          
          <Route path="treatments" element={<AdminTreatmentsPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="promo" element={<PromoPage />} />
          <Route path="before-after" element={<BeforeAfterPage />} />
          <Route path="clinics" element={<ClinicsPage />} />

          {/* Kontak & Reservasi Sub-Routes */}
          <Route path="contact/clinic-info" element={<ClinicInfoPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;