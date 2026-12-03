import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Store,
  CheckCircle2,
  DollarSign,
  Calendar,
  Copy,
  Check,
  MessageCircle,
  TrendingUp,
} from 'lucide-react';
import { formatCOP } from '../../lib/plansCatalog';
import { getDaysInPeriodMonth } from '../../lib/advisorService';
import { buildAdvisorChartsAndCutoffs, PLAN_META } from '../../lib/advisorAnalytics';
import {
  LineAreaChartCard,
  WeeklyBarsChartCard,
  TopPlansDonutCard,
} from './AdvisorCharts';

function useAnimatedValue(target, duration = 650) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const end = Number(target) || 0;
    const start = 0;
    const startTime = performance.now();
    let rafId;
    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(start + (end - start) * eased));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);
  return display;
}

export default function AdvisorOverviewSection({
  dashboardData,
  periodMonth,
  setActiveSection,
  showToast,
}) {
  const { advisor, myTenants, myCommissions, periodCommissions, stats } = dashboardData;
  const [copied, setCopied] = useState(false);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://tienda-zeply.vercel.app';
  const myReferralUrl = `${origin}/registro?ref=${advisor.referral_code}`;

  const analytics = buildAdvisorChartsAndCutoffs(dashboardData, periodMonth);
  const totalDays = getDaysInPeriodMonth(periodMonth);
  const currentDay = Math.min(totalDays, new Date().getDate());

  const animLinked = useAnimatedValue(stats.totalTenants);
  const animActive = useAnimatedValue(stats.activeTenants);
  const animMonthCOP = useAnimatedValue(stats.monthCommissionCOP);
  const animNextCutoff = useAnimatedValue(analytics.cutoffs.nextPayoutCOP);

  const handleCopy = () => {
    navigator.clipboard?.writeText(myReferralUrl);
    setCopied(true);
    showToast('Tu enlace único de referido fue copiado.');
    setTimeout(() => setCopied(false), 2000);
  };

  const recentPlans = (periodCommissions.length > 0 ? periodCommissions : myCommissions).slice(0, 5);
  const recentClients = myTenants.slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Banner Link Directo de Referido */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          background: 'linear-gradient(135deg, #0b1528 0%, #0050f0 100%)',
          borderRadius: '20px',
          padding: '20px 24px',
          color: '#ffffff',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '14px',
          boxShadow: '0 10px 30px rgba(0, 80, 240, 0.18)',
        }}
      >
        <div>
          <div style={{ fontSize: '0.73rem', fontWeight: 800, color: '#93c5fd', letterSpacing: '0.04em' }}>
            ENLACE DE VENTA DIRECTA • CÓDIGO {advisor.referral_code} • {analytics.cutoffs.activeCutoffLabel.toUpperCase()}
          </div>
          <h2 style={{ fontSize: '1.18rem', fontWeight: 900, margin: '4px 0' }}>
            Tus clientes quedan vinculados a tu cuenta desde su primer registro
          </h2>
          <div style={{ fontSize: '0.8rem', color: '#dbeafe' }}>
            Ganas comisión mensual o por prepago cada vez que activen, cambien o renueven su plan.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.14)', padding: '7px 10px', borderRadius: '12px', maxWidth: '100%' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#ffffff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '270px' }}>
            {myReferralUrl}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 12px', borderRadius: '9px', border: 'none', backgroundColor: '#ffffff', color: '#0050f0', fontWeight: 800, fontSize: '0.77rem', cursor: 'pointer', flexShrink: 0 }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
        </div>
      </motion.div>

      {/* 4 KPIs Animados */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
        {[
          { label: 'Tiendas Vinculadas', val: animLinked, sub: `${stats.trialTenants} en prueba gratis`, icon: Store, bg: '#eff6ff', color: '#0050f0' },
          { label: 'Planes Activos', val: animActive, sub: 'Tiendas operando', icon: CheckCircle2, bg: '#dcfce7', color: '#16a34a' },
          { label: 'Acumulado del Mes', val: formatCOP(animMonthCOP), sub: `${stats.monthLicenses} licencias • Hoy +${formatCOP(stats.todayCommissionCOP)}`, icon: DollarSign, bg: '#e0f2fe', color: '#0284c7' },
          { label: `Próximo Pago (${analytics.cutoffs.nextPayoutDate})`, val: formatCOP(animNextCutoff), sub: `Por liberar: ${formatCOP(stats.availableBalanceCOP)}`, icon: Calendar, bg: '#ecfdf5', color: '#15803d' },
        ].map((k, idx) => {
          const Icon = k.icon;
          return (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: idx * 0.07 }}
              whileHover={{ y: -3, boxShadow: '0 10px 24px rgba(15,23,42,0.06)' }}
              style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: k.bg, color: k.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.73rem', fontWeight: 700, color: '#64748b' }}>{k.label}</div>
                  <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528' }}>{k.val}</div>
                </div>
              </div>
              <div style={{ fontSize: '0.73rem', color: '#64748b', fontWeight: 600 }}>{k.sub}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Barra de Progreso Mensual */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '16px 20px', border: '1px solid #e2e8f0' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '7px' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0050f0' }}>
            <TrendingUp size={15} /> Meta del Mes (Día {currentDay} de {totalDays})
          </span>
          <span>
            {formatCOP(stats.monthCommissionCOP)} / {formatCOP(stats.monthlyGoalCOP)} ({stats.progressPct}%)
          </span>
        </div>
        <div style={{ width: '100%', height: '10px', backgroundColor: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${stats.progressPct}%` }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            style={{ height: '100%', background: 'linear-gradient(90deg, #0050f0 0%, #10b981 100%)', borderRadius: '999px' }}
          />
        </div>
      </motion.div>

      {/* 3 Gráficas Interactivas (Lineal, Barras y Circular) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '18px' }}>
        <LineAreaChartCard dailyTotals={analytics.dailyTotals} />
        <WeeklyBarsChartCard weeklyBars={analytics.weeklyBars} />
        <TopPlansDonutCard donutSegments={analytics.donutSegments} totalSoldPlans={analytics.totalSoldPlans} />
      </div>

      {/* Últimos Registros de Planes + Últimos Registros de Clientes */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Últimos Registros de Planes</h3>
            <button type="button" onClick={() => setActiveSection('payouts')} style={{ border: 'none', background: 'none', color: '#0050f0', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}>
              Ver Pagos y Cortes →
            </button>
          </div>
          {recentPlans.length === 0 ? (
            <div style={{ fontSize: '0.82rem', color: '#94a3b8', padding: '12px 0' }}>Aún no hay planes pagados registrados.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {recentPlans.map((c) => (
                <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 12px', borderRadius: '10px', backgroundColor: '#f8fafc', fontSize: '0.81rem' }}>
                  <div>
                    <strong style={{ color: '#0b1528' }}>{PLAN_META[c.plan_id]?.name || c.plan_id}</strong>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                      {c.tenant_name} • {new Date(c.created_at).toLocaleDateString('es-CO')}
                    </div>
                  </div>
                  <span style={{ padding: '4px 9px', borderRadius: '999px', backgroundColor: '#dcfce7', color: '#15803d', fontWeight: 800, fontSize: '0.76rem' }}>
                    +{formatCOP(c.commission_amount_cop)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Últimos Registros de Clientes</h3>
            <button type="button" onClick={() => setActiveSection('clients')} style={{ border: 'none', background: 'none', color: '#0050f0', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}>
              Ver todos ({myTenants.length}) →
            </button>
          </div>
          {recentClients.length === 0 ? (
            <div style={{ fontSize: '0.82rem', color: '#94a3b8', padding: '12px 0' }}>Aún no hay tiendas vinculadas.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {recentClients.map((t) => {
                const isTrial = t.status === 'TRIAL' || t.plan === 'FREE_TRIAL';
                const cleanWa = String(t.whatsapp || '').replace(/\D/g, '');
                return (
                  <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 12px', borderRadius: '10px', backgroundColor: '#f8fafc', fontSize: '0.81rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <strong style={{ color: '#0b1528' }}>{t.name}</strong>
                      <a href={`https://wa.me/${cleanWa.startsWith('57') ? cleanWa : `57${cleanWa}`}`} target="_blank" rel="noreferrer" style={{ color: '#16a34a', display: 'inline-flex', alignItems: 'center' }} title="WhatsApp cliente">
                        <MessageCircle size={14} />
                      </a>
                    </div>
                    <span style={{ padding: '3px 9px', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 800, backgroundColor: isTrial ? '#fef3c7' : '#dcfce7', color: isTrial ? '#b45309' : '#15803d' }}>
                      {isTrial ? 'Prueba 7d' : 'Activo'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
