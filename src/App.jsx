import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import HomePage from './pages/HomePage';
import CollectionCratesPage from './pages/CollectionCratesPage';
import ContrabandCratesPage from './pages/ContrabandCratesPage';
import OpenCargoPage from './pages/OpenCargoPage';
import PlantProductionPage from './pages/PlantProductionPage';
import CrystalProductionPage from './pages/CrystalProductionPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink-body">
      <ScrollToTop />
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/caixas-de-colecao/*" element={<CollectionCratesPage />} />
          <Route path="/caixas-de-contrabando/*" element={<ContrabandCratesPage />} />
          <Route path="/abrir-cargas/*" element={<OpenCargoPage />} />
          <Route path="/producao-de-plantas/*" element={<PlantProductionPage />} />
          <Route path="/producao-de-cristais/*" element={<CrystalProductionPage />} />
          <Route path="/sobre/*" element={<AboutPage />} />
          <Route path="/contato/*" element={<ContactPage />} />
          <Route path="/politica-de-privacidade/*" element={<PrivacyPage />} />
          <Route path="/termos-de-uso/*" element={<TermsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />
      <CookieBanner />
    </div>
  );
}
