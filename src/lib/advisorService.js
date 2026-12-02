import { supabase } from './supabase';
import { sanitizeInput, isValidEmail } from './security';
import {
  DEFAULT_PLATFORM_PLANS,
  PLAN_RANK,
  calculatePlanPricing,
  fetchPlatformPlans,
} from './plansCatalog';

export const ADVISOR_SESSION_KEY = 'zeply_advisor_session';
export const REFERRAL_STORAGE_KEY = 'zeply_referral_code';

export const BANK_OPTIONS = [
  'Nequi',
  'Bancolombia',
  'Davivienda',
  'Daviplata',
  'Banco de Bogotá',
  'BBVA Colombia',
  'Banco de Occidente',
  'Nu Colombia',
  'Lulo Bank',
  'Otro Banco',
];

export const ACCOUNT_TYPE_OPTIONS = [
  'Nequi / Billetera Digital',
  'Cuenta de Ahorros',
  'Cuenta Corriente',
  'Daviplata',
];

export function getCurrentPeriodMonth(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

export function getDaysInPeriodMonth(periodMonth) {
  const [y, m] = String(periodMonth || getCurrentPeriodMonth()).split('-').map(Number);
  if (!y || !m) return 30;
  return new Date(y, m, 0).getDate();
}

export async function hashAdvisorPassword(password) {
  const saltBytes = new Uint8Array(8);
  crypto.getRandomValues(saltBytes);
  const salt = Array.from(saltBytes).map((b) => b.toString(16).padStart(2, '0')).join('');
  const encoded = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  const hashHex = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${salt}$${hashHex}`;
}

export async function verifyAdvisorPassword(password, storedHash) {
  if (!storedHash || !password) return false;
  if (!storedHash.includes('$')) {
    return password === storedHash;
  }
  const [salt, expectedHex] = storedHash.split('$');
  const encoded = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  const hashHex = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
  return hashHex === expectedHex;
}

export function generateReferralCode(fullName = '') {
  const base = sanitizeInput(fullName)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6) || 'ZEPLY';
  const suffix = Math.floor(100 + Math.random() * 900);
  return `${base}${suffix}`;
}

export function captureReferralCode(search = '') {
  try {
    const params = new URLSearchParams(search || (typeof window !== 'undefined' ? window.location.search : ''));
    const code = (params.get('ref') || params.get('asesora') || '').trim().toUpperCase();
    if (code) {
      localStorage.setItem(REFERRAL_STORAGE_KEY, code);
      return code;
    }
    return localStorage.getItem(REFERRAL_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function clearCapturedReferralCode() {
  try {
    localStorage.removeItem(REFERRAL_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getAdvisorSession() {
  try {
    const raw = localStorage.getItem(ADVISOR_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAdvisorSession(advisor) {
  if (!advisor) return;
  const safe = { ...advisor };
  delete safe.password_hash;
  localStorage.setItem(ADVISOR_SESSION_KEY, JSON.stringify(safe));
}

export function logoutAdvisor() {
  localStorage.removeItem(ADVISOR_SESSION_KEY);
}

export function isMissingTableError(error) {
  if (!error) return false;
  const msg = String(error.message || '').toLowerCase();
  return (
    error.code === 'PGRST205' ||
    error.code === '42P01' ||
    msg.includes('could not find the table') ||
    msg.includes('does not exist')
  );
}

export async function lookupAdvisorByCode(code) {
  const cleanCode = sanitizeInput(code || '').trim().toUpperCase();
  if (!cleanCode) return { advisor: null, error: null };

  const { data, error } = await supabase
    .from('advisors')
    .select('id, full_name, email, whatsapp, referral_code, status')
    .eq('referral_code', cleanCode)
    .eq('status', 'ACTIVE')
    .maybeSingle();

  return { advisor: data || null, error };
}

export async function createAdvisorAccount({
  fullName,
  email,
  whatsapp,
  documentId = '',
  password,
  referralCode = '',
  monthlyGoalCOP = 500000,
  createdBy = 'MASTER_ADMIN',
}) {
  const cleanEmail = sanitizeInput(email).toLowerCase();
  const cleanName = sanitizeInput(fullName);
  const cleanPhone = String(whatsapp || '').replace(/\D/g, '');
  if (!cleanName || !isValidEmail(cleanEmail) || !cleanPhone || !password) {
    return { advisor: null, error: { message: 'Completa nombre, correo válido, WhatsApp y contraseña.' } };
  }

  const code = (sanitizeInput(referralCode).toUpperCase().replace(/[^A-Z0-9-_]/g, '') || generateReferralCode(cleanName));
  const passwordHash = await hashAdvisorPassword(password);

  const payload = {
    full_name: cleanName,
    email: cleanEmail,
    whatsapp: cleanPhone,
    document_id: sanitizeInput(documentId),
    password_hash: passwordHash,
    referral_code: code,
    status: 'ACTIVE',
    monthly_goal_cop: Number(monthlyGoalCOP) || 500000,
    created_by: createdBy,
  };

  const { data, error } = await supabase.from('advisors').insert([payload]).select().single();
  if (error) return { advisor: null, error };
  const safe = { ...data };
  delete safe.password_hash;
  return { advisor: safe, error: null };
}

export async function loginAdvisor(email, password) {
  const cleanEmail = sanitizeInput(email).toLowerCase();
  if (!isValidEmail(cleanEmail) || !password) {
    return { advisor: null, error: { message: 'Ingresa correo y contraseña válidos.' } };
  }

  const { data, error } = await supabase
    .from('advisors')
    .select('*')
    .eq('email', cleanEmail)
    .maybeSingle();

  if (error) return { advisor: null, error };
  if (!data) {
    return { advisor: null, error: { message: 'No existe una cuenta de asesora con ese correo.' } };
  }
  if (data.status === 'SUSPENDED') {
    return { advisor: null, error: { message: 'Tu cuenta se encuentra suspendida. Contacta al administrador.' } };
  }

  const valid = await verifyAdvisorPassword(password, data.password_hash);
  if (!valid) {
    return { advisor: null, error: { message: 'Contraseña incorrecta.' } };
  }

  const safe = { ...data };
  delete safe.password_hash;
  saveAdvisorSession(safe);
  return { advisor: safe, error: null };
}

export async function updateAdvisorBankAccount(advisorId, bankPayload) {
  const payload = {
    bank_name: sanitizeInput(bankPayload.bankName),
    account_type: sanitizeInput(bankPayload.accountType),
    account_number: sanitizeInput(bankPayload.accountNumber),
    account_holder_name: sanitizeInput(bankPayload.accountHolderName),
    account_holder_doc: sanitizeInput(bankPayload.accountHolderDoc),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('advisors')
    .update(payload)
    .eq('id', advisorId)
    .select()
    .single();

  if (error) return { advisor: null, error };
  const safe = { ...data };
  delete safe.password_hash;
  saveAdvisorSession(safe);
  return { advisor: safe, error: null };
}

export async function updateAdvisorSettings(advisorId, updates) {
  const { data, error } = await supabase
    .from('advisors')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', advisorId)
    .select()
    .single();
  return { advisor: data || null, error };
}

export async function assignTenantToAdvisor(tenantId, advisorId, advisorCode = null) {
  const { data, error } = await supabase
    .from('tenants')
    .update({ advisor_id: advisorId || null, advisor_code: advisorCode || null, updated_at: new Date().toISOString() })
    .eq('id', tenantId)
    .select()
    .single();
  return { tenant: data || null, error };
}

/**
 * Registra activación, cambio de plan o renovación en `tenants` y genera la comisión
 * automática en `advisor_commissions` si la tienda está amarrada a una asesora.
 */
export async function processTenantSubscriptionEvent({
  tenant,
  newPlanId,
  billingCycle = 'MONTHLY',
  eventTypeOverride = null,
}) {
  if (!tenant?.id) {
    return { tenant: null, commission: null, error: { message: 'Tienda no válida.' } };
  }

  const { plans } = await fetchPlatformPlans();
  const planCatalog = plans.length > 0 ? plans : DEFAULT_PLATFORM_PLANS;
  const targetPlan = planCatalog.find((p) => p.id === newPlanId);

  const now = new Date();
  const daysToAdd = billingCycle === 'ANNUAL' ? 365 : billingCycle === 'BIMONTHLY' ? 60 : 30;
  const expiresAt = new Date(now.getTime() + daysToAdd * 86400000).toISOString();

  const isFreeTrial = newPlanId === 'FREE_TRIAL' || !targetPlan;
  const pricing = targetPlan
    ? calculatePlanPricing(targetPlan, billingCycle)
    : { totalCOP: 0, cycle: 'MONTHLY' };

  const previousPlan = tenant.plan || 'FREE_TRIAL';
  let eventType = eventTypeOverride;
  if (!eventType) {
    if (previousPlan === 'FREE_TRIAL' && !isFreeTrial) {
      eventType = 'NEW_SUBSCRIPTION';
    } else if (previousPlan === newPlanId) {
      eventType = 'RENEWAL';
    } else if ((PLAN_RANK[newPlanId] || 0) > (PLAN_RANK[previousPlan] || 0)) {
      eventType = 'UPGRADE';
    } else {
      eventType = 'DOWNGRADE';
    }
  }

  const tenantUpdates = {
    plan: newPlanId,
    status: isFreeTrial ? 'TRIAL' : 'ACTIVE',
    billing_cycle: billingCycle,
    plan_price_paid: pricing.totalCOP,
    plan_expires_at: expiresAt,
    last_payment_at: isFreeTrial ? tenant.last_payment_at || null : now.toISOString(),
    updated_at: now.toISOString(),
  };

  const { data: updatedTenant, error: tenantErr } = await supabase
    .from('tenants')
    .update(tenantUpdates)
    .eq('id', tenant.id)
    .select()
    .single();

  if (tenantErr) return { tenant: null, commission: null, error: tenantErr };

  const advisorId = updatedTenant.advisor_id || tenant.advisor_id;
  if (!advisorId || isFreeTrial || pricing.totalCOP <= 0) {
    return { tenant: updatedTenant, commission: null, error: null };
  }

  const commissionPct = Number(targetPlan.commissionPct) || 0;
  const commissionAmountCOP = Math.round(pricing.totalCOP * (commissionPct / 100));

  const commissionPayload = {
    advisor_id: advisorId,
    tenant_id: updatedTenant.id,
    tenant_name: updatedTenant.name,
    tenant_slug: updatedTenant.slug,
    owner_name: updatedTenant.owner_name || tenant.ownerName || updatedTenant.name,
    owner_whatsapp: updatedTenant.whatsapp,
    owner_email: updatedTenant.owner_email || tenant.email || '',
    event_type: eventType,
    previous_plan: previousPlan,
    plan_id: newPlanId,
    billing_cycle: billingCycle,
    gross_amount_cop: pricing.totalCOP,
    commission_pct: commissionPct,
    commission_amount_cop: commissionAmountCOP,
    period_month: getCurrentPeriodMonth(now),
    status: 'AVAILABLE',
  };

  const { data: commissionRow, error: commErr } = await supabase
    .from('advisor_commissions')
    .insert([commissionPayload])
    .select()
    .single();

  return { tenant: updatedTenant, commission: commissionRow || null, error: commErr || null };
}

function summarizeAdvisorStats(advisor, tenants, commissions, payouts, periodMonth) {
  const todayStr = new Date().toISOString().slice(0, 10);
  const myTenants = tenants.filter((t) => t.advisor_id === advisor.id);
  const myCommissions = commissions.filter((c) => c.advisor_id === advisor.id && c.status !== 'CANCELLED');
  const myPayouts = payouts.filter((p) => p.advisor_id === advisor.id);

  const periodCommissions = myCommissions.filter((c) => c.period_month === periodMonth);
  const todayCommissions = myCommissions.filter((c) => String(c.created_at || '').slice(0, 10) === todayStr);

  const availableCommissions = myCommissions.filter((c) => c.status === 'AVAILABLE');
  const paidCommissions = myCommissions.filter((c) => c.status === 'PAID');

  const monthCommissionCOP = periodCommissions.reduce((s, c) => s + Number(c.commission_amount_cop || 0), 0);
  const todayCommissionCOP = todayCommissions.reduce((s, c) => s + Number(c.commission_amount_cop || 0), 0);
  const availableBalanceCOP = availableCommissions.reduce((s, c) => s + Number(c.commission_amount_cop || 0), 0);
  const paidBalanceCOP = paidCommissions.reduce((s, c) => s + Number(c.commission_amount_cop || 0), 0);
  const monthGrossCOP = periodCommissions.reduce((s, c) => s + Number(c.gross_amount_cop || 0), 0);
  const avgCommissionPct = monthGrossCOP > 0 ? Math.round((monthCommissionCOP / monthGrossCOP) * 1000) / 10 : 0;

  const activeTenants = myTenants.filter((t) => t.status === 'ACTIVE' && t.plan !== 'FREE_TRIAL');
  const trialTenants = myTenants.filter((t) => t.status === 'TRIAL' || t.plan === 'FREE_TRIAL');

  const planCounts = {};
  myTenants.forEach((t) => {
    if (t.plan && t.plan !== 'FREE_TRIAL') {
      planCounts[t.plan] = (planCounts[t.plan] || 0) + 1;
    }
  });
  const topPlanEntry = Object.entries(planCounts).sort((a, b) => b[1] - a[1])[0];

  const goal = Math.max(1, Number(advisor.monthly_goal_cop) || 500000);
  const progressPct = Math.min(100, Math.round((monthCommissionCOP / goal) * 100));

  return {
    advisor,
    myTenants,
    myCommissions,
    myPayouts,
    periodCommissions,
    availableCommissions,
    stats: {
      totalTenants: myTenants.length,
      activeTenants: activeTenants.length,
      trialTenants: trialTenants.length,
      monthLicenses: periodCommissions.length,
      availableLicenses: availableCommissions.length,
      todayLicenses: todayCommissions.length,
      monthCommissionCOP,
      todayCommissionCOP,
      availableBalanceCOP,
      paidBalanceCOP,
      monthGrossCOP,
      avgCommissionPct,
      monthlyGoalCOP: goal,
      progressPct,
      topPlanId: topPlanEntry ? topPlanEntry[0] : null,
      topPlanCount: topPlanEntry ? topPlanEntry[1] : 0,
    },
  };
}

export async function fetchAdvisorsWithStats(periodMonth = getCurrentPeriodMonth()) {
  const [advRes, commRes, payRes, tenRes] = await Promise.all([
    supabase.from('advisors').select('*').order('created_at', { ascending: false }),
    supabase.from('advisor_commissions').select('*').order('created_at', { ascending: false }),
    supabase.from('advisor_payouts').select('*').order('paid_at', { ascending: false }),
    supabase.from('tenants').select('*').order('created_at', { ascending: false }),
  ]);

  const error = advRes.error || commRes.error || payRes.error;
  if (error) {
    return {
      advisors: [],
      error,
      missingSchema: isMissingTableError(advRes.error) || isMissingTableError(commRes.error) || isMissingTableError(payRes.error),
    };
  }

  const advisorsList = (advRes.data || []).map((a) => {
    const safe = { ...a };
    delete safe.password_hash;
    return safe;
  });
  const commissionsList = commRes.data || [];
  const payoutsList = payRes.data || [];
  const tenantsList = tenRes.data || [];

  const enriched = advisorsList.map((adv) =>
    summarizeAdvisorStats(adv, tenantsList, commissionsList, payoutsList, periodMonth)
  );

  return { advisors: enriched, tenants: tenantsList, error: null, missingSchema: false };
}

export async function fetchAdvisorDashboardData(advisorId, periodMonth = getCurrentPeriodMonth()) {
  const [advRes, tenRes, commRes, payRes] = await Promise.all([
    supabase.from('advisors').select('*').eq('id', advisorId).single(),
    supabase.from('tenants').select('*').eq('advisor_id', advisorId).order('created_at', { ascending: false }),
    supabase.from('advisor_commissions').select('*').eq('advisor_id', advisorId).order('created_at', { ascending: false }),
    supabase.from('advisor_payouts').select('*').eq('advisor_id', advisorId).order('paid_at', { ascending: false }),
  ]);

  const error = advRes.error || commRes.error || payRes.error;
  if (error) return { data: null, error };

  const safeAdvisor = { ...advRes.data };
  delete safeAdvisor.password_hash;
  saveAdvisorSession(safeAdvisor);

  const summary = summarizeAdvisorStats(
    safeAdvisor,
    tenRes.data || [],
    commRes.data || [],
    payRes.data || [],
    periodMonth
  );
  return { data: summary, error: null };
}

function fileToCompressedDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer el archivo del comprobante.'));
    reader.onload = () => {
      const result = String(reader.result || '');
      if (!file.type.startsWith('image/')) {
        resolve(result);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxW = 1100;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadPayoutReceipt(file, advisorId) {
  if (!file) return { receiptUrl: '', filename: '', error: null };
  const ext = (file.name.split('.').pop() || 'png').toLowerCase();
  const path = `${advisorId}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;

  const { error: uploadErr } = await supabase.storage
    .from('payout-receipts')
    .upload(path, file, { upsert: true });

  if (!uploadErr) {
    const { data } = supabase.storage.from('payout-receipts').getPublicUrl(path);
    if (data?.publicUrl) {
      return { receiptUrl: data.publicUrl, filename: file.name, error: null };
    }
  }

  // Fallback limpio si el bucket aún no existe: almacena el comprobante optimizado directo en DB
  const dataUrl = await fileToCompressedDataUrl(file);
  return { receiptUrl: dataUrl, filename: file.name, error: null };
}

export async function executeAdvisorPayout({
  advisor,
  commissionIds = [],
  amountCOP,
  referenceCode = '',
  notes = '',
  receiptFile = null,
}) {
  if (!advisor?.id || !commissionIds.length || Number(amountCOP) <= 0) {
    return { payout: null, error: { message: 'No hay saldo disponible para transferir.' } };
  }

  let receiptUrl = '';
  let receiptFilename = '';
  if (receiptFile) {
    const uploaded = await uploadPayoutReceipt(receiptFile, advisor.id);
    receiptUrl = uploaded.receiptUrl;
    receiptFilename = uploaded.filename;
  }

  const payoutPayload = {
    advisor_id: advisor.id,
    amount_cop: Number(amountCOP),
    licenses_count: commissionIds.length,
    bank_name: advisor.bank_name || 'Sin especificar',
    account_type: advisor.account_type || '',
    account_number: advisor.account_number || '',
    account_holder_name: advisor.account_holder_name || advisor.full_name,
    reference_code: sanitizeInput(referenceCode) || `TX-${Date.now().toString().slice(-6)}`,
    receipt_url: receiptUrl,
    receipt_filename: receiptFilename,
    status: 'COMPLETED',
    notes: sanitizeInput(notes),
    paid_by: 'Otto Donado',
    paid_at: new Date().toISOString(),
  };

  const { data: payout, error: payErr } = await supabase
    .from('advisor_payouts')
    .insert([payoutPayload])
    .select()
    .single();

  if (payErr) return { payout: null, error: payErr };

  const { error: updErr } = await supabase
    .from('advisor_commissions')
    .update({ status: 'PAID', payout_id: payout.id })
    .in('id', commissionIds);

  if (updErr) return { payout, error: updErr };
  return { payout, error: null };
}
