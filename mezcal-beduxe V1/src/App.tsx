import React, { useState, useEffect } from 'react';
import AgeVerificationModal from './components/AgeVerificationModal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HistorySection from './components/HistorySection';
import ProcessSection from './components/ProcessSection';
import CatalogSection from './components/CatalogSection';
import FlavorQuiz from './components/FlavorQuiz';
import LocationSection from './components/LocationSection';
import ProductDetailModal from './components/ProductDetailModal';
import Footer from './components/Footer';
import { Variety } from './types';

export default function App() {
  const [isAgeVerified, setIsAgeVerified] = useState<boolean | null>(null);
  const [selectedVariety, setSelectedVariety] = useState<Variety | null>(null);

  // Read stored verification on load safely without throwing client hydration mismatch
  useEffect(() => {
    const verified = localStorage.getItem('beduxe_age_verified');
    if (verified === 'true') {
      setIsAgeVerified(true);
    } else {
      setIsAgeVerified(false);
    }
  }, []);

  const handleVerifyAge = (certified: boolean) => {
    if (certified) {
      localStorage.setItem('beduxe_age_verified', 'true');
      setIsAgeVerified(true);
    } else {
      // Gracefully redirect underage visitors to Google search
      window.location.href = 'https://www.google.com';
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F0DF] text-stone-900 overflow-x-hidden font-sans scroll-smooth">
      {/* Absolute Age Gate Overlay */}
      <AgeVerificationModal isAgeVerified={isAgeVerified} onVerifyAge={handleVerifyAge} />
      
      {/* Fully Orchestrated Subsections Render (Only mount inside verified session for better DOM efficiency) */}
      {isAgeVerified && (
        <div className="animate-fade-in">
          <Navbar />
          <Hero />
          <HistorySection />
          <ProcessSection />
          <CatalogSection onSelectVariety={setSelectedVariety} />
          <FlavorQuiz onSelectVariety={setSelectedVariety} />
          <LocationSection />
          <ProductDetailModal selectedVariety={selectedVariety} onClose={() => setSelectedVariety(null)} />
          <Footer />
        </div>
      )}
    </div>
  );
}
