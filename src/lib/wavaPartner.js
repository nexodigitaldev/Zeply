import { supabase } from './supabase';
import { SUPABASE_SQL_EDITOR_URL } from './advisorsMigrationSql';

export { SUPABASE_SQL_EDITOR_URL };

// Variables de servidor que Wava debe entregar al crear la cuenta partner.
// Solo se muestran los NOMBRES en el panel, nunca los valores.
export const WAVA_REQUIRED_ENV = [
  'WAVA_PARTNER_PLATFORM',
  'WAVA_PARTNER_API_KEY',
  'WAVA_PARTNER_API_SECRET',
  'WAVA_WEBHOOK_SIGNING_KEY',
  'WAVA_ENCRYPTION_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
];

export const WAVA_PARTNER_SQL = `-- ZEPLY - WAVA PARTNER (tiendas conectadas a Nequi / Bre-B)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.wava_partner_stores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL UNIQUE REFERENCES public.tenants(id) ON DELETE CASCADE,
    external_store_id TEXT NOT NULL UNIQUE,
    wava_store_id TEXT,
    status TEXT NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'CONNECTED', 'PAUSED', 'DISCONNECTED')),
    merchant_key_encrypted TEXT,
    connected_at TIMESTAMP WITH TIME ZONE,
    last_event_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.wava_partner_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_type TEXT NOT NULL,
    external_store_id TEXT,
    wava_store_id TEXT,
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    processed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_wava_partner_stores_status
    ON public.wava_partner_stores (status);
CREATE INDEX IF NOT EXISTS idx_wava_partner_events_external
    ON public.wava_partner_events (external_store_id, event_type);

ALTER TABLE public.wava_partner_stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wava_partner_events ENABLE ROW LEVEL SECURITY;

-- Lectura para el panel (sin exponer la llave: se excluye en las consultas).
DROP POLICY IF EXISTS "wava_stores_select" ON public.wava_partner_stores;
CREATE POLICY "wava_stores_select" ON public.wava_partner_stores
    FOR SELECT USING (true);
DROP POLICY IF EXISTS "wava_stores_update_status" ON public.wava_partner_stores;
CREATE POLICY "wava_stores_update_status" ON public.wava_partner_stores
    FOR UPDATE USING (true) WITH CHECK (true);
`;

// Estado de configuración partner desde el servidor (nunca expone valores).
export async function fetchWavaConfigStatus() {
  try {
    const res = await fetch('/api/wava/config');
    if (!res.ok) throw new Error('sin servidor');
    return await res.json();
  } catch {
    return { configured: false, missing: WAVA_REQUIRED_ENV, serverReachable: false };
  }
}

// Tiendas conectadas (sin la llave cifrada). Si la tabla aún no existe,
// devuelve missingSchema para mostrar el aviso con el SQL listo para copiar.
export async function fetchWavaStores() {
  const { data, error } = await supabase
    .from('wava_partner_stores')
    .select('id, tenant_id, external_store_id, wava_store_id, status, connected_at, last_event_at, created_at')
    .order('created_at', { ascending: false });
  if (error) {
    const missing = /does not exist|schema cache|relation/i.test(error.message || '');
    return { stores: [], missingSchema: missing, error: error.message };
  }
  return { stores: data || [], missingSchema: false, error: null };
}

export async function fetchWavaStoreForTenant(tenantId) {
  if (!tenantId) return { store: null, missingSchema: false };
  const { data, error } = await supabase
    .from('wava_partner_stores')
    .select('id, tenant_id, external_store_id, wava_store_id, status, connected_at')
    .eq('tenant_id', tenantId)
    .maybeSingle();
  if (error) {
    const missing = /does not exist|schema cache|relation/i.test(error.message || '');
    return { store: null, missingSchema: missing };
  }
  return { store: data || null, missingSchema: false };
}

export async function setWavaStoreStatus(id, status) {
  const { error } = await supabase
    .from('wava_partner_stores')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id);
  return { ok: !error, error: error?.message || null };
}

// Pide al servidor el enlace de registro de Wava para esta tienda.
// Si falta la cuenta partner, el servidor responde pendiente con mensaje claro.
export async function requestWavaConnectUrl(tenantId) {
  try {
    const res = await fetch('/api/wava/connect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tenantId }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.url) {
      return {
        ok: false,
        message:
          data.message ||
          'La conexión con Wava aún no está habilitada por Zeply. Estamos esperando la cuenta partner de Wava; te avisaremos cuando puedas conectar tu tienda.',
      };
    }
    return { ok: true, url: data.url };
  } catch {
    return {
      ok: false,
      message:
        'La conexión con Wava aún no está habilitada por Zeply. Estamos esperando la cuenta partner de Wava; te avisaremos cuando puedas conectar tu tienda.',
    };
  }
}
