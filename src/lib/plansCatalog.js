import { supabase } from './supabase';

export const BILLING_CYCLES = [
  { id: 'MONTHLY', label: 'Mensual', months: 1, shortLabel: '1 mes' },
  { id: 'BIMONTHLY', label: '2 Meses Anticipados', months: 2, shortLabel: '2 meses' },
  { id: 'ANNUAL', label: 'Plan Anual', months: 12, shortLabel: '12 meses' },
];

export const DEFAULT_PLATFORM_PLANS = [
  {
    id: 'BASIC',
    name: 'Plan Básico',
    subtitle: 'Ideal para nuevos negocios',
    tag: 'PARA NUEVOS NEGOCIOS',
    desc: 'Ideal si estás iniciando y quieres comenzar a vender por WhatsApp con orden.',
    priceCOP: 21900,
    bimonthlyDiscountPct: 10,
    annualDiscountPct: 15,
    annualFixedSavingsCOP: 0,
    commissionPct: 20,
    maxProducts: 30,
    maxBanners: 2,
    color: '#10b981',
    bg: '#dcfce7',
    popular: false,
    sortOrder: 1,
    features: [
      'Hasta 30 productos en inventario',
      'Hasta 2 banners promocionales',
      'Tienda online oficial con subdominio',
      'Pedidos directos por WhatsApp sin límites',
      'Código QR estándar para compartir tienda',
      '0% comisiones por venta en tu tienda',
      'Soporte estándar por WhatsApp y email',
    ],
  },
  {
    id: 'STARTER',
    name: 'Plan Starter',
    subtitle: 'Para marcas en crecimiento',
    tag: 'MÁS ELEGIDO (RECOMENDADO)',
    desc: 'Para marcas que venden a diario y quieren dominio propio y revista 3D.',
    priceCOP: 49900,
    bimonthlyDiscountPct: 10,
    annualDiscountPct: 15,
    annualFixedSavingsCOP: 0,
    commissionPct: 25,
    maxProducts: 100,
    maxBanners: 3,
    color: '#0050f0',
    bg: '#eff6ff',
    popular: true,
    sortOrder: 2,
    features: [
      'Hasta 100 productos en catálogo',
      'Hasta 3 banners promocionales',
      'Conexión de Dominio Propio (.com, .co)',
      'Revista Digital Flipbook 3D interactiva',
      'Variaciones completas de tallas, colores y stock',
      'Tarifas personalizadas de envío por barrio/ciudad',
      'Soporte prioritario 7 días a la semana',
    ],
  },
  {
    id: 'PRO',
    name: 'Plan Pro VIP',
    subtitle: 'Máximo rendimiento & escala',
    tag: 'POTENCIA TOTAL & PAGOS ONLINE',
    desc: 'Para marcas consolidadas con catálogo ilimitado, dominio propio y pasarelas de pago.',
    priceCOP: 89900,
    bimonthlyDiscountPct: 15,
    annualDiscountPct: 0,
    annualFixedSavingsCOP: 150000,
    commissionPct: 30,
    maxProducts: 9999,
    maxBanners: 6,
    color: '#7c3aed',
    bg: '#f3e8ff',
    popular: false,
    sortOrder: 3,
    features: [
      'Más de 200 productos / catálogo ilimitado',
      'Hasta 6 banners promocionales',
      'Checkout en línea y pasarelas (Wompi, PSE, Nequi)',
      'Conexión de Dominio Propio (.com / .co)',
      'Rotación de WhatsApp para varios vendedores',
      'Reportes analíticos y métricas avanzadas',
      'Soporte prioritario 7 días + Asesor VIP 24/7',
    ],
  },
];

export const PLAN_RANK = {
  FREE_TRIAL: 0,
  BASIC: 1,
  STARTER: 2,
  PRO: 3,
  ENTERPRISE: 4,
};

export function normalizePlanRow(row) {
  const fallback = DEFAULT_PLATFORM_PLANS.find((p) => p.id === row?.id) || DEFAULT_PLATFORM_PLANS[0];
  return {
    ...fallback,
    id: row.id,
    name: row.name || fallback.name,
    subtitle: row.subtitle || fallback.subtitle,
    priceCOP: Number(row.price_cop ?? row.priceCOP ?? fallback.priceCOP),
    bimonthlyDiscountPct: Number(row.bimonthly_discount_pct ?? row.bimonthlyDiscountPct ?? fallback.bimonthlyDiscountPct ?? 0),
    annualDiscountPct: Number(row.annual_discount_pct ?? row.annualDiscountPct ?? fallback.annualDiscountPct ?? 0),
    annualFixedSavingsCOP: Number(row.annual_fixed_savings_cop ?? row.annualFixedSavingsCOP ?? fallback.annualFixedSavingsCOP ?? 0),
    commissionPct: Number(row.commission_pct ?? row.commissionPct ?? fallback.commissionPct ?? 20),
    maxProducts: Number(row.max_products ?? row.maxProducts ?? fallback.maxProducts),
    maxBanners: Number(row.max_banners ?? row.maxBanners ?? fallback.maxBanners),
    popular: Boolean(row.is_popular ?? row.popular ?? fallback.popular),
    sortOrder: Number(row.sort_order ?? row.sortOrder ?? fallback.sortOrder ?? 9),
    features: Array.isArray(row.features) && row.features.length > 0 ? row.features : fallback.features,
  };
}

/**
 * Calcula precio total a cobrar, ahorro real y equivalente mensual según ciclo.
 */
export function calculatePlanPricing(plan, cycle = 'MONTHLY') {
  const baseMonthly = Number(plan?.priceCOP) || 0;
  if (cycle === 'BIMONTHLY') {
    const gross = baseMonthly * 2;
    const discountPct = Number(plan?.bimonthlyDiscountPct) || 0;
    const savingsCOP = Math.round(gross * (discountPct / 100));
    const totalCOP = Math.max(0, gross - savingsCOP);
    return {
      cycle: 'BIMONTHLY',
      months: 2,
      baseMonthlyCOP: baseMonthly,
      grossCOP: gross,
      savingsCOP,
      discountPct,
      totalCOP,
      effectiveMonthlyCOP: Math.round(totalCOP / 2),
      badgeText: discountPct > 0 ? `${discountPct}% OFF (2 meses)` : '2 meses',
    };
  }

  if (cycle === 'ANNUAL') {
    const gross = baseMonthly * 12;
    const fixedSavings = Number(plan?.annualFixedSavingsCOP) || 0;
    const pctSavings = Number(plan?.annualDiscountPct) || 0;
    const savingsCOP =
      fixedSavings > 0
        ? Math.min(gross, Math.round(fixedSavings))
        : Math.round(gross * (pctSavings / 100));
    const totalCOP = Math.max(0, gross - savingsCOP);
    const effectivePct = gross > 0 ? Math.round((savingsCOP / gross) * 100) : 0;
    return {
      cycle: 'ANNUAL',
      months: 12,
      baseMonthlyCOP: baseMonthly,
      grossCOP: gross,
      savingsCOP,
      discountPct: effectivePct,
      totalCOP,
      effectiveMonthlyCOP: Math.round(totalCOP / 12),
      badgeText:
        fixedSavings > 0
          ? `Ahorra $${fixedSavings.toLocaleString('es-CO')}`
          : effectivePct > 0
          ? `${effectivePct}% AHORRO ANUAL`
          : 'Anual',
    };
  }

  return {
    cycle: 'MONTHLY',
    months: 1,
    baseMonthlyCOP: baseMonthly,
    grossCOP: baseMonthly,
    savingsCOP: 0,
    discountPct: 0,
    totalCOP: baseMonthly,
    effectiveMonthlyCOP: baseMonthly,
    badgeText: 'Mensual',
  };
}

export function formatCOP(value) {
  return `$${Math.round(Number(value) || 0).toLocaleString('es-CO')}`;
}

export async function fetchPlatformPlans() {
  const { data, error } = await supabase
    .from('platform_plans')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    return { plans: DEFAULT_PLATFORM_PLANS, fromDb: false, error };
  }
  if (!data || data.length === 0) {
    return { plans: DEFAULT_PLATFORM_PLANS, fromDb: true, error: null };
  }
  return { plans: data.map(normalizePlanRow), fromDb: true, error: null };
}

export async function savePlatformPlan(plan) {
  const normalized = normalizePlanRow(plan);
  const payload = {
    id: normalized.id,
    name: normalized.name,
    subtitle: normalized.subtitle,
    price_cop: normalized.priceCOP,
    bimonthly_discount_pct: normalized.bimonthlyDiscountPct,
    annual_discount_pct: normalized.annualDiscountPct,
    annual_fixed_savings_cop: normalized.annualFixedSavingsCOP,
    commission_pct: normalized.commissionPct,
    max_products: normalized.maxProducts,
    max_banners: normalized.maxBanners,
    is_popular: normalized.popular,
    features: normalized.features,
    sort_order: normalized.sortOrder,
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('platform_plans')
    .upsert(payload, { onConflict: 'id' })
    .select()
    .single();

  if (error) return { plan: null, error };
  return { plan: normalizePlanRow(data), error: null };
}
