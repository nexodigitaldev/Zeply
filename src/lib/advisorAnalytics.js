import { getCurrentPeriodMonth, getDaysInPeriodMonth } from './advisorService';

const MONTH_SHORT_ES = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
  'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic',
];

export const PLAN_META = {
  BASIC: { id: 'BASIC', name: 'Plan Básico', color: '#10b981', soft: '#dcfce7' },
  STARTER: { id: 'STARTER', name: 'Plan Starter', color: '#0050f0', soft: '#eff6ff' },
  PRO: { id: 'PRO', name: 'Plan Pro VIP', color: '#7c3aed', soft: '#f3e8ff' },
  FREE_TRIAL: { id: 'FREE_TRIAL', name: 'Prueba Gratis', color: '#64748b', soft: '#f1f5f9' },
};

/**
 * Calcula a qué corte del mes pertenece una venta y cuál es su día de pago programado.
 * Corte 1: días 1 al 15 -> Día de pago: 15 del mes
 * Corte 2: días 16 al último día del mes -> Día de pago: último día del mes
 */
export function getCutoffInfoForDate(dateValue) {
  const d = dateValue ? new Date(dateValue) : new Date();
  const safe = Number.isNaN(d.getTime()) ? new Date() : d;
  const year = safe.getFullYear();
  const monthIdx = safe.getMonth();
  const day = safe.getDate();
  const lastDayOfMonth = new Date(year, monthIdx + 1, 0).getDate();
  const monthLabel = MONTH_SHORT_ES[monthIdx] || 'Mes';

  if (day <= 15) {
    return {
      cutoffIndex: 1,
      cutoffLabel: `Corte 1 (1–15 ${monthLabel})`,
      payoutDateLabel: `15 ${monthLabel} ${year}`,
      periodMonth: `${year}-${String(monthIdx + 1).padStart(2, '0')}`,
    };
  }

  return {
    cutoffIndex: 2,
    cutoffLabel: `Corte 2 (16–${lastDayOfMonth} ${monthLabel})`,
    payoutDateLabel: `${lastDayOfMonth} ${monthLabel} ${year}`,
    periodMonth: `${year}-${String(monthIdx + 1).padStart(2, '0')}`,
  };
}

/**
 * Resume cortes mensuales (Corte 1 y Corte 2) y series reales para gráficas
 * Lineal, de Barras y Circular (Donut) del Dashboard de Asesoras.
 */
export function buildAdvisorChartsAndCutoffs(dashboardData, periodMonth = getCurrentPeriodMonth()) {
  const periodCommissions = dashboardData?.periodCommissions || [];
  const allCommissions = dashboardData?.myCommissions || [];
  const myTenants = dashboardData?.myTenants || [];
  const totalDays = getDaysInPeriodMonth(periodMonth);

  // 1. Gráfica Lineal: serie acumulada o diaria del mes (días 1 al 30/31)
  const dailyTotals = Array.from({ length: totalDays }, (_, idx) => ({
    day: idx + 1,
    amount: 0,
    licenses: 0,
  }));

  let cutoff1COP = 0;
  let cutoff2COP = 0;
  let cutoff1Count = 0;
  let cutoff2Count = 0;

  periodCommissions.forEach((c) => {
    const dt = new Date(c.created_at);
    const day = Number.isNaN(dt.getTime()) ? 1 : Math.min(totalDays, Math.max(1, dt.getDate()));
    const amt = Number(c.commission_amount_cop || 0);
    dailyTotals[day - 1].amount += amt;
    dailyTotals[day - 1].licenses += 1;

    if (day <= 15) {
      cutoff1COP += amt;
      cutoff1Count += 1;
    } else {
      cutoff2COP += amt;
      cutoff2Count += 1;
    }
  });

  // 2. Gráfica de Barras: 4 semanas del mes
  const weeklyBars = [
    { label: 'Sem 1', range: 'Días 1–7', amount: 0, licenses: 0 },
    { label: 'Sem 2', range: 'Días 8–15', amount: 0, licenses: 0 },
    { label: 'Sem 3', range: 'Días 16–23', amount: 0, licenses: 0 },
    { label: 'Sem 4', range: `Días 24–${totalDays}`, amount: 0, licenses: 0 },
  ];

  dailyTotals.forEach((d) => {
    const bucket = d.day <= 7 ? 0 : d.day <= 15 ? 1 : d.day <= 23 ? 2 : 3;
    weeklyBars[bucket].amount += d.amount;
    weeklyBars[bucket].licenses += d.licenses;
  });

  // 3. Gráfica Circular (Donut): Planes Más Vendidos (histórico o período)
  const sourceForPlans = periodCommissions.length > 0 ? periodCommissions : allCommissions;
  const planBuckets = {
    STARTER: { ...PLAN_META.STARTER, count: 0, commissionCOP: 0 },
    PRO: { ...PLAN_META.PRO, count: 0, commissionCOP: 0 },
    BASIC: { ...PLAN_META.BASIC, count: 0, commissionCOP: 0 },
  };

  sourceForPlans.forEach((c) => {
    if (planBuckets[c.plan_id]) {
      planBuckets[c.plan_id].count += 1;
      planBuckets[c.plan_id].commissionCOP += Number(c.commission_amount_cop || 0);
    }
  });

  // Si aún no hay comisiones pagadas, usar tiendas asignadas con plan pago/prueba para mostrar distribución real
  const totalSold = Object.values(planBuckets).reduce((s, b) => s + b.count, 0);
  if (totalSold === 0 && myTenants.length > 0) {
    myTenants.forEach((t) => {
      if (planBuckets[t.plan]) {
        planBuckets[t.plan].count += 1;
      }
    });
  }

  const finalTotalPlans = Object.values(planBuckets).reduce((s, b) => s + b.count, 0);
  const donutSegments = Object.values(planBuckets)
    .map((b) => ({
      ...b,
      pct: finalTotalPlans > 0 ? Math.round((b.count / finalTotalPlans) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  const [yStr, mStr] = String(periodMonth).split('-');
  const monthIdx = Math.max(0, Math.min(11, Number(mStr || 1) - 1));
  const monthLabel = MONTH_SHORT_ES[monthIdx] || 'Mes';
  const nowDay = new Date().getDate();

  return {
    dailyTotals,
    weeklyBars,
    donutSegments,
    totalSoldPlans: finalTotalPlans,
    cutoffs: {
      cutoff1COP,
      cutoff1Count,
      cutoff1Date: `15 ${monthLabel} ${yStr}`,
      cutoff2COP,
      cutoff2Count,
      cutoff2Date: `${totalDays} ${monthLabel} ${yStr}`,
      activeCutoffLabel: nowDay <= 15 ? `Corte 1 (1–15 ${monthLabel})` : `Corte 2 (16–${totalDays} ${monthLabel})`,
      nextPayoutDate: nowDay <= 15 ? `15 ${monthLabel} ${yStr}` : `${totalDays} ${monthLabel} ${yStr}`,
      nextPayoutCOP: nowDay <= 15 ? cutoff1COP : cutoff2COP,
    },
  };
}
