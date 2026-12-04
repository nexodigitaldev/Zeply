import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, ArrowRight, Flame } from 'lucide-react';
import {
  DEFAULT_PLATFORM_PLANS,
  calculatePlanPricing,
  fetchPlatformPlans,
  formatCOP,
} from '../../lib/plansCatalog';
import { captureReferralCode } from '../../lib/advisorService';

export default function PricingTable() {
  const [billingCycle, setBillingCycle] = useState('MONTHLY'); // 'MONTHLY' | 'BIMONTHLY' | 'ANNUAL'
  const [plans, setPlans] = useState(DEFAULT_PLATFORM_PLANS);
  const [refCode, setRefCode] = useState('');

  useEffect(() => {
    setRefCode(captureReferralCode());
    fetchPlatformPlans().then(({ plans: livePlans }) => {
      if (Array.isArray(livePlans) && livePlans.length > 0) {
        setPlans(livePlans);
      }
    });
  }, []);

  return (
    <section
      id="precios"
      className="pricing-section-wrapper"
      style={{
        padding: '90px 24px',
        backgroundColor: '#fafcfd',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        {/* Cabecera */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '9999px',
              backgroundColor: '#e0f2fe',
              color: '#0284c7',
              fontSize: '0.82rem',
              fontWeight: 800,
              marginBottom: '12px',
            }}
          >
            <Sparkles size={15} />
            <span>PLANES CLAROS CON OFERTAS POR PREPAGO</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 4vw, 2.8rem)',
              fontWeight: 800,
              color: '#0b1528',
              letterSpacing: '-0.02em',
              marginBottom: '14px',
            }}
          >
            Elige el Plan para tu Negocio
          </h2>

          <p
            style={{
              fontSize: '1.05rem',
              color: '#64748b',
              maxWidth: '670px',
              margin: '0 auto 28px',
            }}
          >
            Comienza con <strong>7 días de prueba gratuita</strong> o aprovecha nuestros{' '}
            <strong>descuentos por pago anticipado</strong> de 2 meses y anual (ahorra hasta{' '}
            <strong>$90.000</strong> en Pro VIP).
          </p>

          {/* Toggle Mensual / 2 Meses / Anual */}
          <div
            className="billing-cycle-toggle"
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#f1f5f9',
              padding: '5px',
              borderRadius: '9999px',
              border: '1px solid #e2e8f0',
              gap: '6px',
              maxWidth: '100%',
            }}
          >
            <button
              type="button"
              onClick={() => setBillingCycle('MONTHLY')}
              style={{
                padding: '9px 18px',
                borderRadius: '9999px',
                fontSize: '0.86rem',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                backgroundColor: billingCycle === 'MONTHLY' ? '#ffffff' : 'transparent',
                color: billingCycle === 'MONTHLY' ? '#0b1528' : '#64748b',
                boxShadow: billingCycle === 'MONTHLY' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              Pago Mensual
            </button>

            <button
              type="button"
              onClick={() => setBillingCycle('BIMONTHLY')}
              style={{
                padding: '9px 18px',
                borderRadius: '9999px',
                fontSize: '0.86rem',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                backgroundColor: billingCycle === 'BIMONTHLY' ? '#0050f0' : 'transparent',
                color: billingCycle === 'BIMONTHLY' ? '#ffffff' : '#475569',
                boxShadow: billingCycle === 'BIMONTHLY' ? '0 4px 12px rgba(0, 80, 240, 0.28)' : 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>2 Meses Anticipados</span>
              <span
                style={{
                  fontSize: '0.68rem',
                  backgroundColor: billingCycle === 'BIMONTHLY' ? '#ffffff' : '#dbeafe',
                  color: '#0050f0',
                  padding: '2px 7px',
                  borderRadius: '999px',
                  fontWeight: 800,
                }}
              >
                10% - 15% OFF
              </span>
            </button>

            <button
              type="button"
              onClick={() => setBillingCycle('ANNUAL')}
              style={{
                padding: '9px 18px',
                borderRadius: '9999px',
                fontSize: '0.86rem',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                backgroundColor: billingCycle === 'ANNUAL' ? '#0b1528' : 'transparent',
                color: billingCycle === 'ANNUAL' ? '#ffffff' : '#64748b',
                boxShadow: billingCycle === 'ANNUAL' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>Pago Anual</span>
              <span
                style={{
                  fontSize: '0.68rem',
                  backgroundColor: '#10b981',
                  color: '#ffffff',
                  padding: '2px 7px',
                  borderRadius: '999px',
                  fontWeight: 800,
                }}
              >
                AHORRA $90K PRO
              </span>
            </button>
          </div>
        </div>

        {/* Grid de 3 Planes Acumulativos */}
        <div className="landing-pricing-grid">
          {plans.map((plan) => {
            const pricing = calculatePlanPricing(plan, billingCycle);
            const usdApprox = Math.round((pricing.effectiveMonthlyCOP / 4000) * 10) / 10;
            const regQuery = `/registro?plan=${plan.id}&ciclo=${billingCycle}${refCode ? `&ref=${encodeURIComponent(refCode)}` : ''}`;

            return (
              <div
                key={plan.id}
                className={plan.popular ? 'pricing-card pricing-card-popular' : 'pricing-card'}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '26px',
                  padding: '32px 24px',
                  border: plan.popular ? '2px solid #0284c7' : '1px solid #e2e8f0',
                  boxShadow: plan.popular
                    ? '0 20px 45px -10px rgba(2, 132, 199, 0.22)'
                    : '0 4px 16px rgba(15, 23, 42, 0.04)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  minWidth: 0,
                }}
              >
                {plan.popular && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-14px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: '#0284c7',
                      color: '#ffffff',
                      padding: '5px 16px',
                      borderRadius: '999px',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                      boxShadow: '0 4px 12px rgba(2, 132, 199, 0.35)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    MÁS ELEGIDO POR TIENDAS
                  </div>
                )}

                <div style={{ marginBottom: '18px' }}>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: plan.color || '#0284c7',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {plan.tag}
                  </span>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0b1528', marginTop: '4px' }}>
                    {plan.name}
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: '#64748b', marginTop: '4px', lineHeight: 1.4 }}>
                    {plan.desc || plan.subtitle}
                  </p>
                </div>

                {/* Bloque Precio & Oferta */}
                <div style={{ marginBottom: '22px', paddingBottom: '18px', borderBottom: '1px solid #f1f5f9' }}>
                  {pricing.savingsCOP > 0 && (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        backgroundColor: '#ecfdf5',
                        color: '#047857',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        marginBottom: '8px',
                      }}
                    >
                      <Flame size={13} />
                      <span>{pricing.badgeText} • Ahorras {formatCOP(pricing.savingsCOP)}</span>
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2.3rem',
                        fontWeight: 800,
                        color: '#0b1528',
                      }}
                    >
                      {formatCOP(pricing.totalCOP)}
                    </span>
                    <span style={{ fontSize: '0.84rem', color: '#64748b', fontWeight: 600 }}>
                      COP / {billingCycle === 'BIMONTHLY' ? '2 meses' : billingCycle === 'ANNUAL' ? 'año' : 'mes'}
                    </span>
                  </div>

                  {pricing.savingsCOP > 0 ? (
                    <div style={{ fontSize: '0.77rem', color: '#475569', fontWeight: 600, marginTop: '4px' }}>
                      <span style={{ textDecoration: 'line-through', color: '#94a3b8', marginRight: '6px' }}>
                        {formatCOP(pricing.grossCOP)}
                      </span>
                      Equivale a <strong>{formatCOP(pricing.effectiveMonthlyCOP)}/mes</strong>
                    </div>
                  ) : (
                    <div style={{ fontSize: '0.76rem', color: '#94a3b8', fontWeight: 600, marginTop: '2px' }}>
                      Aprox. ${usdApprox.toFixed(1)} USD • Facturado mensualmente
                    </div>
                  )}
                </div>

                {/* Características */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, marginBottom: '24px' }}>
                  {(plan.features || []).map((feat, i) => (
                    <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <div
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          backgroundColor: '#f0f9ff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#0284c7',
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span style={{ fontSize: '0.85rem', color: '#334155', lineHeight: 1.4, fontWeight: 500 }}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to={regQuery}
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '12px',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    textAlign: 'center',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    backgroundColor: plan.popular ? '#0284c7' : '#f1f5f9',
                    color: plan.popular ? '#ffffff' : '#0f172a',
                    boxShadow: plan.popular ? '0 6px 18px rgba(2, 132, 199, 0.35)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span>
                    {billingCycle === 'MONTHLY'
                      ? 'Probar 7 Días Gratis'
                      : `Elegir Oferta ${billingCycle === 'BIMONTHLY' ? '2 Meses' : 'Anual'}`}
                  </span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        @media (min-width: 1025px) {
          .pricing-card-popular {
            transform: translateY(-6px);
          }
        }
        @media (max-width: 767px) {
          .pricing-section-wrapper {
            padding: 60px 16px !important;
          }
          .billing-cycle-toggle {
            border-radius: 18px !important;
            padding: 6px !important;
            width: 100%;
          }
          .pricing-card {
            padding: 26px 20px !important;
          }
          .pricing-card-popular {
            margin-top: 10px;
          }
        }
      `}</style>
    </section>
  );
}
