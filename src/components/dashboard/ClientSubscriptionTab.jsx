import React, { useState, useEffect } from 'react';
import { Flame, RefreshCw, CheckCircle2, Crown, Sparkles } from 'lucide-react';
import {
  DEFAULT_PLATFORM_PLANS,
  calculatePlanPricing,
  fetchPlatformPlans,
  formatCOP,
} from '../../lib/plansCatalog';
import { processTenantSubscriptionEvent } from '../../lib/advisorService';

export default function ClientSubscriptionTab({ store, setStore, primaryColor = '#0050f0', showToast }) {
  const [plans, setPlans] = useState(DEFAULT_PLATFORM_PLANS);
  const [billingCycle, setBillingCycle] = useState(store?.billing_cycle || 'MONTHLY');
  const [busyPlanId, setBusyPlanId] = useState('');

  useEffect(() => {
    fetchPlatformPlans().then(({ plans: livePlans }) => {
      if (livePlans?.length) setPlans(livePlans);
    });
  }, []);

  const handleSelectOrRenew = async (targetPlanId) => {
    setBusyPlanId(targetPlanId);
    const isRenewal = store?.plan === targetPlanId;
    const result = await processTenantSubscriptionEvent({
      tenant: store,
      newPlanId: targetPlanId,
      billingCycle,
      eventTypeOverride: isRenewal ? 'RENEWAL' : null,
    });

    if (result.error) {
      showToast(`No se pudo actualizar en BD: ${result.error.message}`);
    } else if (result.tenant) {
      const merged = { ...store, ...result.tenant };
      setStore(merged);
      localStorage.setItem('zeply_client_session', JSON.stringify(merged));
      const planName = plans.find((p) => p.id === targetPlanId)?.name || targetPlanId;
      showToast(
        isRenewal
          ? `${planName} renovado con éxito (${billingCycle === 'BIMONTHLY' ? '2 meses' : billingCycle === 'ANNUAL' ? 'Anual' : 'Mensual'}).`
          : `Plan actualizado a ${planName}.`
      );
    }
    setBusyPlanId('');
  };

  const currentPlanObj = plans.find((p) => p.id === store?.plan);
  const isTrial = !currentPlanObj || store?.plan === 'FREE_TRIAL' || store?.status === 'TRIAL';

  return (
    <div style={{ width: '100%' }}>
      {/* Cabecera */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '14px',
          marginBottom: '22px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
            Mi Suscripción, Renovación & Ofertas de Prepago
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
            Estado actual:{' '}
            <strong style={{ color: isTrial ? '#d97706' : '#16a34a' }}>
              {isTrial ? 'Prueba Gratis (7 días)' : `${currentPlanObj?.name || store?.plan} • Activo`}
            </strong>
            {store?.plan_expires_at && (
              <span> • Vence el {new Date(store.plan_expires_at).toLocaleDateString('es-CO')}</span>
            )}
          </p>
        </div>

        {/* Selector de ciclo con ofertas */}
        <div
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            backgroundColor: '#f1f5f9',
            padding: '5px',
            borderRadius: '9999px',
            border: '1px solid #e2e8f0',
            gap: '5px',
          }}
        >
          {[
            { id: 'MONTHLY', label: 'Mensual' },
            { id: 'BIMONTHLY', label: '2 Meses (-10% / -15%)' },
            { id: 'ANNUAL', label: 'Anual (Ahorra $150K Pro VIP)' },
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setBillingCycle(c.id)}
              style={{
                padding: '7px 14px',
                borderRadius: '9999px',
                border: 'none',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'pointer',
                backgroundColor: billingCycle === c.id ? primaryColor : 'transparent',
                color: billingCycle === c.id ? '#ffffff' : '#475569',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tarjetas de Planes */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(285px, 1fr))',
          gap: '22px',
          marginBottom: '28px',
        }}
      >
        {plans.map((plan) => {
          const isCurrent = store?.plan === plan.id && store?.status === 'ACTIVE';
          const pricing = calculatePlanPricing(plan, billingCycle);
          const accent = plan.id === 'PRO' ? '#7c3aed' : primaryColor;
          const isBusy = busyPlanId === plan.id;

          return (
            <div
              key={plan.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                padding: '26px',
                border: isCurrent || plan.popular ? `2px solid ${accent}` : '1px solid #e2e8f0',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: plan.popular ? '0 10px 25px rgba(2, 132, 199, 0.1)' : 'none',
              }}
            >
              {(isCurrent || plan.popular) && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    right: '22px',
                    backgroundColor: accent,
                    color: '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    padding: '4px 12px',
                    borderRadius: '999px',
                  }}
                >
                  {isCurrent ? 'Plan Activo' : 'Más Popular'}
                </span>
              )}

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Crown size={18} color={accent} />
                  <h3 style={{ fontSize: '1.22rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>{plan.name}</h3>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '4px 0 14px' }}>{plan.subtitle}</p>

                {pricing.savingsCOP > 0 && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      backgroundColor: '#ecfdf5',
                      color: '#047857',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      marginBottom: '8px',
                    }}
                  >
                    <Flame size={13} />
                    <span>{pricing.badgeText} • Ahorras {formatCOP(pricing.savingsCOP)}</span>
                  </div>
                )}

                <div style={{ fontSize: '1.85rem', fontWeight: 900, color: accent, margin: '0 0 4px' }}>
                  {formatCOP(pricing.totalCOP)}{' '}
                  <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                    COP / {billingCycle === 'BIMONTHLY' ? '2 meses' : billingCycle === 'ANNUAL' ? 'año' : 'mes'}
                  </span>
                </div>

                {pricing.savingsCOP > 0 && (
                  <div style={{ fontSize: '0.76rem', color: '#64748b', marginBottom: '14px' }}>
                    Antes {formatCOP(pricing.grossCOP)} • Solo {formatCOP(pricing.effectiveMonthlyCOP)}/mes
                  </div>
                )}

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '14px 0 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '9px',
                    fontSize: '0.83rem',
                    color: '#334155',
                  }}
                >
                  {(plan.features || []).map((feat, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '7px' }}>
                      <CheckCircle2 size={15} color={accent} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={isBusy}
                onClick={() => handleSelectOrRenew(plan.id)}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '12px',
                  backgroundColor: isCurrent ? '#0f172a' : accent,
                  color: '#ffffff',
                  border: 'none',
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  cursor: isBusy ? 'wait' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                }}
              >
                {isCurrent ? <RefreshCw size={15} /> : <Sparkles size={15} />}
                <span>
                  {isBusy
                    ? 'Procesando en base de datos...'
                    : isCurrent
                    ? `Renovar ${plan.name} (${billingCycle === 'BIMONTHLY' ? '2 meses' : billingCycle === 'ANNUAL' ? 'Anual' : '1 mes'})`
                    : `Cambiar a ${plan.name}`}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
