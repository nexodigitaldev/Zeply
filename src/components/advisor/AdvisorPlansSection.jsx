import React, { useState, useEffect } from 'react';
import { Crown, CheckCircle2, Flame, Percent, Copy, Check } from 'lucide-react';
import {
  DEFAULT_PLATFORM_PLANS,
  calculatePlanPricing,
  fetchPlatformPlans,
  formatCOP,
} from '../../lib/plansCatalog';

export default function AdvisorPlansSection({ advisor, showToast }) {
  const [plans, setPlans] = useState(DEFAULT_PLATFORM_PLANS);
  const [cycle, setCycle] = useState('MONTHLY');
  const [copiedId, setCopiedId] = useState('');

  useEffect(() => {
    fetchPlatformPlans().then(({ plans: live }) => {
      if (live?.length) setPlans(live);
    });
  }, []);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://tienda-zeply.vercel.app';

  const copyPlanLink = (planId) => {
    const url = `${origin}/registro?plan=${planId}&ciclo=${cycle}&ref=${advisor.referral_code}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(planId);
    showToast(`Link directo para ${planId} copiado con tu código.`);
    setTimeout(() => setCopiedId(''), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
            Planes Vigentes, Ofertas & Tu Comisión
          </h2>
          <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '3px 0 0' }}>
            Consulta precios, descuentos por pago anticipado y cuánto ganas en dinero real por cada plan
          </p>
        </div>

        <div style={{ display: 'inline-flex', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '999px', border: '1px solid #e2e8f0', gap: '4px' }}>
          {[
            { id: 'MONTHLY', label: 'Mensual' },
            { id: 'BIMONTHLY', label: '2 Meses (-10% / -15%)' },
            { id: 'ANNUAL', label: 'Anual (-$150K Pro)' },
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCycle(c.id)}
              style={{
                padding: '7px 14px',
                borderRadius: '999px',
                border: 'none',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'pointer',
                backgroundColor: cycle === c.id ? '#0050f0' : 'transparent',
                color: cycle === c.id ? '#ffffff' : '#475569',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
        {plans.map((plan) => {
          const pricing = calculatePlanPricing(plan, cycle);
          const commCOP = Math.round((pricing.totalCOP * (plan.commissionPct || 0)) / 100);

          return (
            <div key={plan.id} style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: plan.popular ? '2px solid #0050f0' : '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Crown size={18} color={plan.color || '#0050f0'} />
                    <h3 style={{ fontSize: '1.18rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>{plan.name}</h3>
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '3px 9px', borderRadius: '999px', backgroundColor: '#ecfdf5', color: '#15803d', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                    <Percent size={12} /> {plan.commissionPct}% comisión
                  </span>
                </div>

                {pricing.savingsCOP > 0 && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#fffbeb', color: '#b45309', fontSize: '0.73rem', fontWeight: 800, padding: '3px 9px', borderRadius: '7px', marginBottom: '8px' }}>
                    <Flame size={12} /> {pricing.badgeText} (Ahorro {formatCOP(pricing.savingsCOP)})
                  </div>
                )}

                <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0b1528' }}>
                  {formatCOP(pricing.totalCOP)}{' '}
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    / {cycle === 'BIMONTHLY' ? '2 meses' : cycle === 'ANNUAL' ? 'año' : 'mes'}
                  </span>
                </div>

                <div style={{ marginTop: '10px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '10px 12px', fontSize: '0.82rem' }}>
                  <div style={{ color: '#166534', fontWeight: 700 }}>Tu ganancia por venta o renovación:</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#15803d' }}>+{formatCOP(commCOP)} COP</div>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.8rem', color: '#334155' }}>
                  {(plan.features || []).slice(0, 5).map((f, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                      <CheckCircle2 size={14} color={plan.color || '#0050f0'} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => copyPlanLink(plan.id)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '10px',
                  border: '1px solid #bfdbfe',
                  backgroundColor: '#eff6ff',
                  color: '#0050f0',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                {copiedId === plan.id ? <Check size={14} /> : <Copy size={14} />}
                <span>Copiar Link de Registro para {plan.name}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
