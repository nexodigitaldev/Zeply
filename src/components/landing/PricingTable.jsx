import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import {
  DEFAULT_PLATFORM_PLANS,
  calculatePlanPricing,
  fetchPlatformPlans,
  formatCOP,
} from '../../lib/plansCatalog';
import { captureReferralCode } from '../../lib/advisorService';
import { C, FONT_DISPLAY, Reveal, SectionHead, wrap } from './theme';

const CYCLES = [
  { id: 'MONTHLY', label: 'Mensual' },
  { id: 'BIMONTHLY', label: '2 meses anticipados' },
  { id: 'ANNUAL', label: 'Anual' },
];

export default function PricingTable() {
  const [billingCycle, setBillingCycle] = useState('MONTHLY');
  const [plans, setPlans] = useState(DEFAULT_PLATFORM_PLANS);
  const [refCode, setRefCode] = useState('');
  const reduce = useReducedMotion();

  useEffect(() => {
    setRefCode(captureReferralCode());
    fetchPlatformPlans().then(({ plans: livePlans }) => {
      if (Array.isArray(livePlans) && livePlans.length > 0) setPlans(livePlans);
    });
  }, []);

  return (
    <section id="precios" style={{ backgroundColor: C.blanco, padding: '64px 0', borderTop: `1px solid ${C.borde}` }}>
      <div style={wrap}>
        <SectionHead
          eyebrow="Planes en COP"
          title="Elige el plan para tu negocio"
          sub="Comienza con 7 días de prueba gratuita sin tarjeta, o aprovecha los descuentos por pago anticipado de 2 meses y anual."
        />

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 34 }}>
          <div role="tablist" aria-label="Ciclo de pago" style={{
            display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: 4,
            backgroundColor: C.fondo, border: `1px solid ${C.borde}`, borderRadius: 999, padding: 4,
          }}>
            {CYCLES.map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={billingCycle === c.id}
                onClick={() => setBillingCycle(c.id)}
                style={{
                  border: 'none', cursor: 'pointer', borderRadius: 999, padding: '9px 16px',
                  fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: '0.88rem',
                  backgroundColor: billingCycle === c.id ? C.tinta : 'transparent',
                  color: billingCycle === c.id ? C.blanco : C.textoSuave,
                }}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="zeply-pricing-grid">
          {plans.map((plan, i) => {
            const pricing = calculatePlanPricing(plan, billingCycle);
            const regQuery = `/registro?plan=${plan.id}&ciclo=${billingCycle}${refCode ? `&ref=${encodeURIComponent(refCode)}` : ''}`;
            const period = billingCycle === 'BIMONTHLY' ? '2 meses' : billingCycle === 'ANNUAL' ? 'año' : 'mes';
            return (
              <Reveal key={plan.id} delay={i * 0.08}>
                <motion.article layout={!reduce} style={{
                  height: '100%', display: 'flex', flexDirection: 'column',
                  backgroundColor: C.blanco, borderRadius: 16, padding: 24,
                  border: plan.popular ? `2px solid ${C.azul}` : `1px solid ${C.borde}`,
                  boxShadow: plan.popular ? '0 16px 36px rgba(6,71,232,0.14)' : 'none',
                }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.05em', textTransform: 'uppercase', color: C.azul, minHeight: 16 }}>
                    {plan.tag}
                  </div>
                  <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: '1.3rem', fontWeight: 800, color: C.tinta, margin: '6px 0 6px' }}>{plan.name}</h3>
                  <p style={{ fontSize: '0.88rem', lineHeight: 1.55, color: C.textoSuave, margin: '0 0 18px', minHeight: 42 }}>
                    {plan.desc || plan.subtitle}
                  </p>

                  <div style={{ borderBottom: `1px solid ${C.borde}`, paddingBottom: 18, marginBottom: 18 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: FONT_DISPLAY, fontSize: '2.1rem', fontWeight: 800, color: C.tinta }}>
                        {formatCOP(pricing.totalCOP)}
                      </span>
                      <span style={{ fontSize: '0.86rem', fontWeight: 600, color: C.textoSuave }}>COP / {period}</span>
                    </div>
                    {pricing.savingsCOP > 0 ? (
                      <div style={{ fontSize: '0.84rem', color: C.textoSuave, marginTop: 6 }}>
                        <span style={{ textDecoration: 'line-through', color: C.textoTenue, marginRight: 6 }}>{formatCOP(pricing.grossCOP)}</span>
                        Ahorras <strong style={{ color: '#0B7A5C' }}>{formatCOP(pricing.savingsCOP)}</strong>
                        {' · '}equivale a <strong>{formatCOP(pricing.effectiveMonthlyCOP)}/mes</strong>
                      </div>
                    ) : (
                      <div style={{ fontSize: '0.84rem', color: C.textoSuave, marginTop: 6 }}>Facturado mensualmente, en pesos.</div>
                    )}
                  </div>

                  <ul style={{ listStyle: 'none', margin: '0 0 24px', padding: 0, display: 'flex', flexDirection: 'column', gap: 11, flex: 1 }}>
                    {(plan.features || []).map((feat) => (
                      <li key={feat} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: '0.9rem', lineHeight: 1.45, color: '#33465E' }}>
                        <Check size={17} color="#0B7A5C" strokeWidth={3} style={{ flexShrink: 0, marginTop: 2 }} />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <Link to={regQuery} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    textDecoration: 'none', fontFamily: FONT_DISPLAY, fontWeight: 700,
                    padding: '13px 16px', borderRadius: 8,
                    backgroundColor: plan.popular ? C.azul : C.blanco,
                    color: plan.popular ? C.blanco : C.azul,
                    border: plan.popular ? `1px solid ${C.azul}` : '1px solid #C9D6EA',
                  }}>
                    {billingCycle === 'MONTHLY' ? 'Probar 7 días gratis' : `Elegir oferta ${billingCycle === 'BIMONTHLY' ? '2 meses' : 'anual'}`}
                    <ArrowRight size={16} />
                  </Link>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
      <style>{`
        .zeply-pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; align-items: stretch; }
        @media (max-width: 900px) { .zeply-pricing-grid { grid-template-columns: 1fr; max-width: 520px; margin: 0 auto; } }
      `}</style>
    </section>
  );
}
