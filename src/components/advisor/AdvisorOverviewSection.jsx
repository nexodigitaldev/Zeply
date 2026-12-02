import React, { useState } from 'react';
import {
  Store,
  CheckCircle2,
  Clock,
  Crown,
  Copy,
  Check,
  DollarSign,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { formatCOP } from '../../lib/plansCatalog';
import { getDaysInPeriodMonth } from '../../lib/advisorService';

const PLAN_LABELS = {
  BASIC: 'Plan Básico',
  STARTER: 'Plan Starter',
  PRO: 'Plan Pro VIP',
  FREE_TRIAL: 'Prueba Gratis',
};

export default function AdvisorOverviewSection({
  dashboardData,
  periodMonth,
  setActiveSection,
  showToast,
}) {
  const { advisor, myTenants, periodCommissions, stats } = dashboardData;
  const [copied, setCopied] = useState(false);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://tienda-zeply.vercel.app';
  const myReferralUrl = `${origin}/registro?ref=${advisor.referral_code}`;

  const totalDays = getDaysInPeriodMonth(periodMonth);
  const currentDay = Math.min(totalDays, new Date().getDate());

  const handleCopy = () => {
    navigator.clipboard?.writeText(myReferralUrl);
    setCopied(true);
    showToast('Tu enlace de referido fue copiado.');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Link Único de Ventas */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0b1528 0%, #0050f0 100%)',
          borderRadius: '20px',
          padding: '22px 24px',
          color: '#ffffff',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <div>
          <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#93c5fd', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            TU ENLACE DE VENTA DIRECTA • CÓDIGO {advisor.referral_code}
          </div>
          <h2 style={{ fontSize: '1.22rem', fontWeight: 900, margin: '4px 0' }}>
            Cada tienda que se registre con tu link queda vinculada a ti de por vida
          </h2>
          <div style={{ fontSize: '0.82rem', color: '#dbeafe' }}>
            Ganarás comisión desde el primer pago, si sube de plan o cuando renueve su suscripción.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.12)', padding: '8px 10px', borderRadius: '12px', maxWidth: '100%' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#ffffff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '280px' }}>
            {myReferralUrl}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '8px 13px',
              borderRadius: '9px',
              border: 'none',
              backgroundColor: '#ffffff',
              color: '#0050f0',
              fontWeight: 800,
              fontSize: '0.78rem',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copiado' : 'Copiar Link'}</span>
          </button>
        </div>
      </div>

      {/* 4 KPIs de Rendimiento */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
        {[
          { label: 'Tiendas Vinculadas', val: stats.totalTenants, sub: 'Total cartera asignada', icon: Store, bg: '#eff6ff', color: '#0050f0' },
          { label: 'Tiendas Activas', val: stats.activeTenants, sub: 'Con plan pago vigente', icon: CheckCircle2, bg: '#dcfce7', color: '#16a34a' },
          { label: 'Clientes de Prueba', val: stats.trialTenants, sub: 'En prueba gratis 7 días', icon: Clock, bg: '#fef3c7', color: '#d97706' },
          {
            label: 'Plan Más Vendido',
            val: stats.topPlanId ? PLAN_LABELS[stats.topPlanId] || stats.topPlanId : 'Sin ventas aún',
            sub: stats.topPlanId ? `${stats.topPlanCount} tiendas` : 'Comparte tu enlace',
            icon: Crown,
            bg: '#f3e8ff',
            color: '#7c3aed',
          },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: k.bg, color: k.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>{k.label}</div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528' }}>{k.val}</div>
                </div>
              </div>
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>{k.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Progreso Mensual (Día 1 al Día 30) & Licencias por Liberar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0050f0', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <TrendingUp size={16} /> Progreso del Mes (Día 1 al {totalDays})
              </span>
              <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '3px 9px', borderRadius: '999px' }}>
                Hoy: +{formatCOP(stats.todayCommissionCOP)}
              </span>
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0b1528' }}>{formatCOP(stats.monthCommissionCOP)}</div>
            <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
              Has vendido <strong>{stats.monthLicenses} licencia(s)</strong> este mes (promedio{' '}
              <strong>{stats.avgCommissionPct}%</strong> de comisión sobre {formatCOP(stats.monthGrossCOP)}).
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>
              <span>Día {currentDay} de {totalDays}</span>
              <span>Meta: {formatCOP(stats.monthlyGoalCOP)} ({stats.progressPct}%)</span>
            </div>
            <div style={{ width: '100%', height: '11px', backgroundColor: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${stats.progressPct}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #0050f0 0%, #10b981 100%)',
                  borderRadius: '999px',
                }}
              />
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#15803d', display: 'inline-flex', alignItems: 'center', gap: '5px', marginBottom: '6px' }}>
              <DollarSign size={16} /> Dinero Real Acumulado por Liberar
            </div>
            <div style={{ fontSize: '1.9rem', fontWeight: 900, color: '#15803d' }}>{formatCOP(stats.availableBalanceCOP)}</div>
            <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>
              Correspondiente a <strong>{stats.availableLicenses} licencia(s)</strong> disponibles • Ya transferido en total:{' '}
              <strong>{formatCOP(stats.paidBalanceCOP)}</strong>.
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveSection('payouts')}
            style={{
              padding: '11px 16px',
              borderRadius: '11px',
              border: 'none',
              backgroundColor: '#0b1528',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '0.84rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '7px',
            }}
          >
            <span>{advisor.account_number ? 'Ver Cuenta Bancaria y Comprobantes' : 'Registrar Cuenta Bancaria para Cobrar'}</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Últimos Clientes y Últimas Comisiones */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px 22px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
            Actividad Reciente ({periodCommissions.length} movimientos en {periodMonth})
          </h3>
          <button type="button" onClick={() => setActiveSection('clients')} style={{ border: 'none', background: 'none', color: '#0050f0', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer' }}>
            Ver todos mis clientes ({myTenants.length}) →
          </button>
        </div>

        {periodCommissions.length === 0 ? (
          <div style={{ fontSize: '0.84rem', color: '#64748b', padding: '14px 0' }}>
            Aún no hay comisiones generadas en este período. ¡Comparte tu link con nuevos emprendedores!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {periodCommissions.slice(0, 5).map((c) => (
              <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '10px', backgroundColor: '#f8fafc', fontSize: '0.82rem' }}>
                <div>
                  <strong style={{ color: '#0b1528' }}>{c.tenant_name}</strong>{' '}
                  <span style={{ color: '#64748b' }}>
                    • {c.event_type === 'UPGRADE' ? `Subió a ${c.plan_id}` : c.event_type === 'RENEWAL' ? `Renovó ${c.plan_id}` : `Activó ${c.plan_id}`}
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <strong style={{ color: '#16a34a' }}>+{formatCOP(c.commission_amount_cop)}</strong>{' '}
                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}>({c.commission_pct}%)</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
