import { supabase } from './supabase';
import { hashAdvisorPassword, verifyAdvisorPassword } from './advisorService';

// Colaboradores por plan (aprobado 2026-12-21): Básico 0, Starter 1, Pro VIP 3.
// El colaborador entra con su propio correo/clave y solo ve las secciones
// permitidas. Nunca pasarelas, plan/facturación ni borrar la tienda.
export const COLLABORATOR_LIMITS = { FREE_TRIAL: 0, BASIC: 0, STARTER: 1, PRO: 3, ENTERPRISE: 3 };

export const COLLABORATOR_PERMISSIONS = [
  { id: 'metrics', label: 'Ver métricas y dashboard', tabs: ['overview', 'analytics'] },
  { id: 'orders_view', label: 'Ver ventas y pedidos', tabs: ['orders'] },
  { id: 'orders_create', label: 'Crear ventas/pedidos manuales', tabs: ['orders'] },
  { id: 'products', label: 'Productos e inventario', tabs: ['createProduct', 'inventory'] },
  { id: 'banners', label: 'Banners promocionales', tabs: ['banners'] },
  { id: 'shipping', label: 'Envíos y tarifas', tabs: ['shipping'] },
  { id: 'coupons', label: 'Cupones y descuentos', tabs: ['coupons'] },
];

export function collaboratorLimit(planId) {
  return COLLABORATOR_LIMITS[String(planId || '').toUpperCase()] ?? 0;
}

export function tabsForPermissions(permissions = []) {
  const tabs = new Set();
  COLLABORATOR_PERMISSIONS.forEach((p) => {
    if (permissions.includes(p.id)) p.tabs.forEach((t) => tabs.add(t));
  });
  return [...tabs];
}

export const COLLABORATORS_SQL = `-- ZEPLY - COLABORADORES DE TIENDA POR PLAN
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE TABLE IF NOT EXISTS public.store_collaborators (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    permissions JSONB NOT NULL DEFAULT '[]'::jsonb,
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','SUSPENDED')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE (tenant_id, email)
);
CREATE INDEX IF NOT EXISTS idx_collaborators_tenant ON public.store_collaborators(tenant_id);
CREATE INDEX IF NOT EXISTS idx_collaborators_email ON public.store_collaborators(email);
ALTER TABLE public.store_collaborators ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "collaborators_access" ON public.store_collaborators;
CREATE POLICY "collaborators_access" ON public.store_collaborators FOR ALL USING (TRUE) WITH CHECK (TRUE);
`;

function isMissingTable(error) {
  return /store_collaborators|does not exist|schema cache/i.test(error?.message || '');
}

export async function fetchCollaborators(tenantId) {
  if (!tenantId) return { collaborators: [], missingTable: false };
  const { data, error } = await supabase
    .from('store_collaborators')
    .select('id, tenant_id, full_name, email, permissions, status, created_at')
    .eq('tenant_id', tenantId)
    .order('created_at', { ascending: true });
  if (error) return { collaborators: [], missingTable: isMissingTable(error), error };
  return { collaborators: data || [], missingTable: false };
}

export async function createCollaborator({ tenantId, plan, fullName, email, password, permissions }) {
  const limit = collaboratorLimit(plan);
  if (limit === 0) return { error: 'Tu plan no incluye colaboradores. Sube a Starter para crear 1 colaborador.' };
  const { collaborators, missingTable } = await fetchCollaborators(tenantId);
  if (missingTable) return { error: 'Falta activar la tabla de colaboradores en Supabase.', missingTable: true };
  if (collaborators.length >= limit) {
    return { error: `Tu plan permite máximo ${limit} colaborador${limit > 1 ? 'es' : ''}.` };
  }
  const passwordHash = await hashAdvisorPassword(password);
  const { data, error } = await supabase
    .from('store_collaborators')
    .insert({
      tenant_id: tenantId,
      full_name: fullName.trim(),
      email: email.trim().toLowerCase(),
      password_hash: passwordHash,
      permissions: permissions || [],
    })
    .select('id, tenant_id, full_name, email, permissions, status, created_at')
    .single();
  if (error) return { error: error.message, missingTable: isMissingTable(error) };
  return { collaborator: data };
}

export async function updateCollaborator(id, { fullName, permissions, status, password }) {
  const payload = { updated_at: new Date().toISOString() };
  if (fullName !== undefined) payload.full_name = fullName.trim();
  if (permissions !== undefined) payload.permissions = permissions;
  if (status !== undefined) payload.status = status;
  if (password) payload.password_hash = await hashAdvisorPassword(password);
  const { error } = await supabase.from('store_collaborators').update(payload).eq('id', id);
  return { error: error?.message || null };
}

export async function deleteCollaborator(id) {
  const { error } = await supabase.from('store_collaborators').delete().eq('id', id);
  return { error: error?.message || null };
}

// Login del colaborador: devuelve sesión de tienda con rol y permisos.
export async function loginCollaborator(email, password) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const { data, error } = await supabase
    .from('store_collaborators')
    .select('*')
    .eq('email', cleanEmail)
    .eq('status', 'ACTIVE')
    .limit(1);
  if (error || !data?.length) return null;
  const collab = data[0];
  const valid = await verifyAdvisorPassword(password, collab.password_hash);
  if (!valid) return null;
  const { data: tenants } = await supabase.from('tenants').select('*').eq('id', collab.tenant_id).limit(1);
  const t = tenants?.[0];
  if (!t) return null;
  return {
    id: t.id,
    name: t.name,
    slug: t.slug,
    whatsapp: t.whatsapp,
    niche: t.niche,
    primary_color: t.primary_color || '#0647E8',
    currency: t.currency || 'COP',
    currency_symbol: t.currency_symbol || '$',
    plan: t.plan || 'STARTER',
    email: cleanEmail,
    ownerName: collab.full_name,
    role: 'COLLABORATOR',
    collaboratorId: collab.id,
    permissions: Array.isArray(collab.permissions) ? collab.permissions : [],
  };
}
