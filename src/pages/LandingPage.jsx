import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { captureReferralCode } from '../lib/advisorService';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import CategoryTicker from '../components/landing/CategoryTicker';
import StoreShowcase from '../components/landing/StoreShowcase';
import FeaturesGrid from '../components/landing/FeaturesGrid';
import PaymentsCarousel from '../components/landing/PaymentsCarousel';
import PricingTable from '../components/landing/PricingTable';
import FaqAccordion from '../components/landing/FaqAccordion';
import CtaSection from '../components/landing/CtaSection';
import Footer from '../components/landing/Footer';

// Orden exacto del mockup aprobado: menú, hero, cinta, cómo funciona,
// nichos, beneficios + calculadora, pagos, planes, FAQ, CTA, pie.
export default function LandingPage() {
  useEffect(() => {
    captureReferralCode();
  }, []);

  return (
    <div id="top" style={{ minHeight: '100vh', backgroundColor: '#F7F9FC', width: '100%', overflowX: 'clip', fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />
      <main>
        <HeroSection />
        <CategoryTicker />
        <StoreShowcase />
        <FeaturesGrid />
        <PaymentsCarousel />
        <PricingTable />
        <FaqAccordion />
        <CtaSection />
      </main>
      <Footer />

      {/* CTA fijo inferior solo en móvil (mockup) */}
      <div className="zeply-mobile-cta">
        <Link to="/registro" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backgroundColor: '#16C79A', color: '#07111F', textDecoration: 'none',
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif", fontWeight: 800,
          fontSize: '0.98rem', padding: '15px 18px', borderRadius: 999,
        }}>
          Crear mi tienda gratis · 7 días sin tarjeta
        </Link>
      </div>
      <style>{`
        .zeply-mobile-cta { display: none; }
        @media (max-width: 620px) {
          .zeply-mobile-cta {
            display: block; position: fixed; left: 14px; right: 14px; bottom: 14px; z-index: 55;
            backgroundColor: #07111F; background: #07111F; padding: 8px; border-radius: 999px;
            box-shadow: 0 16px 36px rgba(7,17,31,0.32);
          }
          body { padding-bottom: 84px; }
        }
      `}</style>
    </div>
  );
}
