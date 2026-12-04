import React, { useEffect } from 'react';
import { captureReferralCode } from '../lib/advisorService';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import StatsTicker from '../components/landing/StatsTicker';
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
    <div style={{ minHeight: '100vh', backgroundColor: '#fafcfd', width: '100%', overflowX: 'clip' }}>
      {/* Menú Sticky Flotante Limpio y Alineado */}
      <Navbar />

      <main>
        {/* Hero Principal con Tipografía de Alta Gama */}
        <HeroSection />

        {/* Ticker de Métricas Comprobadas */}
        <StatsTicker />

        {/* Por Qué Contratarnos: La Solución a los Chats de WhatsApp */}
        <div id="solucion">
          <ProblemVsSolution />
        </div>

        {/* Vitrina de Tiendas con Botón Estático "Pedir por WhatsApp" */}
        <StoreShowcase />

        {/* Calculadora Gráfica de Rentabilidad (ROI) */}
        <RoiCalculator />

        {/* Grid de Beneficios Tecnológicos */}
        <FeaturesGrid />

        {/* Planes de Precios: 3 Planes con 7 Días de Prueba Gratis */}
        <PricingTable />

        {/* Preguntas Frecuentes (FAQ) */}
        <FaqAccordion />

        {/* Llamado a la Acción Final */}
        <CtaSection />
      </main>

      {/* Footer Semántico */}
      <Footer />
    </div>
  );
}
