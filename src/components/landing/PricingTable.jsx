import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import {
  DEFAULT_PLATFORM_PLANS,
  fetchPlatformPlans,
  formatCOP,
} from '../../lib/plansCatalog';
import { captureReferralCode } from '../../lib/advisorService';
import { C, FONT_DISPLAY, Reveal, SectionHead, wrap } from './theme';

// Planes tal como el mockup aprobado: 3 tarjetas, Starter destacado con
// etiqueta «Para crecer», Pro VIP oscuro. Precios desde el catálogo real.
const MOCKUP = {
  BASIC: {
    name: 'Básico', desc: 'Para empezar a vender por WhatsApp.',
    features: ['30 productos', '2 banners', 'Subdominio de Zeply', 'Pedidos por WhatsApp sin límites',
      'Código QR estándar', '0% de comisión', 'Soporte estándar'],
  },
  STARTER: {
    name: 'Starter', desc: 'Para crecer con tu propia marca.', badge: 'Para crecer',
    features: ['100 productos', '3 banners', 'Dominio propio', 'Revista Flipbook 3D',
      'Variantes de talla, color y stock', 'Tarifas de envío personalizadas', 'Soporte prioritario'],
  },
  PRO: {
    name: 'Pro VIP', desc: 'Para vender en automático, 24/7.', dark: true,
    features: ['Más de 200 productos, sin límite práctico', '6 banners',
      'Checkout y pasarelas: Wompi, PSE y Nequi', 'Dominio propio', 'Rotación de WhatsApp',
      'Analíticas de tu tienda', 'Soporte prioritario + asesor VIP 24/7'],
  },
};

export default function PricingTable() {
  const [plans, setPlans] = useState(DEFAULT_PLATFORM_PLANS);
  const [refCode, setRefCode] = useState('');

  useEffect(() => {
    setRefCode(captureReferralCode());
    fetchPlatformPlans().then(({ plans: livePlans }) => {
      if (Array.isArray(livePlans) && livePlans.length > 0) setPlans(livePlans);
    });
  }, []);

  const ordered = [...plans].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  return (
    <section id="precios" className="zeply-section" style={{ backgroundColor: C.fondo, padding: '92px 0' }}>
      <div style={wrap}>
        <SectionHead
          center
          eyebrow="Planes"
          title="Precios claros en pesos, sin letra pequeña"
          sub="Empieza con 7 días gratis sin tarjeta. Todos los planes con 0% de comisión de Zeply sobre tus ventas."
        />

        <div className="zeply-pricing-grid">
          {ordered.map((plan, i) => {
            const m = MOCKUP[plan.id] || {};
            const dark = !!m.dark;
            const featured = plan.id === 'STARTER';
            const regQuery = `/registro?plan=${plan.id}&ciclo=MONTHLY${refCode ? `&ref=${encodeURIComponent(refCode)}` : ''}`;
            return (
              <Reveal key={plan.id} delay={i * 0.08} style={{ height: '100%' }}>
                <article style={{
                  position: 'relative', height: '100%', boxSizing: 'border-box',
                  display: 'flex', flexDirection: 'column',
                  backgroundColor: dark ? C.tinta : C.blanco, borderRadius: 24, padding: '30px 26px 26px',
                  border: featured ? `2px solid ${C.azul}` : `1px solid ${dark ? C.tinta : C.borde}`,
                  boxShadow: featured ? '0 20px 44px rgba(6,71,232,0.16)' : 'none',
                  color: dark ? C.blanco : C.tinta,
                }}>
                  {m.badge && (
                    <span style={{
                      position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                      backgroundColor: C.azul, color: C.blanco, fontFamily: FONT_DISPLAY,
                      fontSize: '0.78rem', fontWeight: 800, padding: '6px 16px', borderRadius: 999, whiteSpace: 'nowrap',
                    }}>{m.badge}</span>
                  )}
                  <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: '1.35rem', fontWeight: 800, margin: '0 0 6px' }}>
                    {m.name || plan.name}
                  </h3>
                  <p style={{ fontSize: '0.92rem', lineHeight: 1.55, color: dark ? '#C7D2E3' : C.textoSuave, margin: '0 0 20px' }}>
                    {m.desc || plan.desc}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 7, marginBottom: 22 }}>
                    <span style={{ fontFamily: FONT_DISPLAY, fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                      {formatCOP(plan.priceCOP)}
                    </span>
                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: dark ? '#C7D2E3' : C.textoSuave }}>COP / mes</span>
                  </div>
                  <ul style={{ listStyle: 'none', margin: '0 0 26px', padding: 0, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                    {(m.features || plan.features || []).map((feat) => (
                      <li key={feat} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: '0.93rem', lineHeight: 1.45, color: dark ? '#E6EDF7' : '#33465E' }}>
                        <Check size={17} color={C.menta} strokeWidth={3} style={{ flexShrink: 0, marginTop: 2 }} />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Link to={regQuery} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    textDecoration: 'none', fontFamily: FONT_DISPLAY, fontWeight: 800,
                    padding: '15px 16px', borderRadius: 999,
                    backgroundColor: dark ? C.menta : featured ? C.azul : C.blanco,
                    color: dark ? C.tinta : featured ? C.blanco : C.tinta,
                    border: dark || featured ? '1px solid transparent' : '1px solid #C9D6EA',
                  }}>
                    Empezar gratis
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p style={{ textAlign: 'center', color: C.textoSuave, fontSize: '0.95rem', margin: '34px 0 0' }}>
          ¿No sabes cuál elegir? Empieza gratis y sube de plan cuando tu tienda lo pida.
        </p>
      </div>
      <style>{`
        .zeply-pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; align-items: stretch; }
        @media (max-width: 1020px) { .zeply-pricing-grid { grid-template-columns: 1fr; max-width: 520px; margin: 0 auto; } }
      `}</style>
    </section>
  );
}
