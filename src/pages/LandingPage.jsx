import React, { useEffect } from 'react';
import { captureReferralCode } from '../lib/advisorService';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import CategoryTicker from '../components/landing/CategoryTicker';
import StatsTicker from '../components/landing/StatsTicker';
import PaymentsCarousel from '../components/landing/PaymentsCarousel';
import ProblemVsSolution from '../components/landing/ProblemVsSolution';
import StoreShowcase from '../components/landing/StoreShowcase';
import RoiCalculator from '../components/landing/RoiCalculator';
import FeaturesGrid from '../components/landing/FeaturesGrid';
import PricingTable from '../components/landing/PricingTable';
import FaqAccordion from '../components/landing/FaqAccordion';
import CtaSection from '../components/landing/CtaSection';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  useEffect(() => {
    captureReferralCode();
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F7F9FC', width: '100%', overflowX: 'clip', fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />
      <main>
        <HeroSection />
        <CategoryTicker />
        <StatsTicker />
        <div id="solucion">
          <ProblemVsSolution />
        </div>
        <StoreShowcase />
        <RoiCalculator />
        <FeaturesGrid />
        <PaymentsCarousel />
        <PricingTable />
        <FaqAccordion />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
