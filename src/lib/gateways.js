import { supabase } from './supabase';
import { SUPABASE_SQL_EDITOR_URL } from './advisorsMigrationSql';

export { SUPABASE_SQL_EDITOR_URL };

export const GATEWAY_PROVIDERS = [
  {
    id: 'wava', name: 'Wava Partner', logo: '/pagos/wava.svg', logoHeight: 24,
    tagline: 'Cobra por Nequi y Bre-B directo a tu cuenta',
    docsUrl: 'https://wava.co',
    connectMode: 'partner',
  },
  {
    id: 'wompi', name: 'Wompi', logo: '/pagos/wompi.svg', logoHeight: 24,
    tagline: 'Tarjetas, PSE, Nequi y Bancolombia',
    docsUrl: 'https://docs.wompi.co/docs/colombia/ambientes-y-llaves/',
    dashboardUrl: 'https://comercios.wompi.co',
    fields: [
      { key: 'publicKey', label: 'Llave pública', hint: 'pub_test_… en pruebas, pub_prod_… en producción' },
      { key: 'privateKey', label: 'Llave privada', hint: 'prv_test_… / prv_prod_…', secret: true },
      { key: 'integritySecret', label: 'Secreto de integridad', hint: 'test_integrity_… / prod_integrity_…', secret: true },
      { key: 'eventsSecret', label: 'Secreto de eventos', hint: 'test_events_… / prod_events_…', secret: true },
    ],
    instructions: 'En comercios.wompi.co entra a Desarrolladores → Secretos para integración técnica y copia las 4 llaves del ambiente elegido. Luego pega la URL de eventos de Zeply en tu dashboard de Wompi (una distinta para pruebas y producción).',
  },
  {
    id: 'mercadopago', name: 'Mercado Pago', logo: '/pagos/mercado-pago.svg', logoHeight: 26,
    tagline: 'Tarjetas, PSE y efectivo con Checkout Pro',
    docsUrl: 'https://www.mercadopago.com.co/developers/es/docs/checkout-pro/landing',
    dashboardUrl: 'https://www.mercadopago.com.co/developers/panel/app',
    fields: [
      { key: 'publicKey', label: 'Public Key', hint: 'La del ambiente elegido en tu panel de Mercado Pago' },
      { key: 'accessToken', label: 'Access Token', hint: 'Cópialo del mismo ambiente: Prueba o Producción', secret: true },
      { key: 'webhookSecret', label: 'Clave secreta de webhooks', hint: 'La que muestra Mercado Pago al configurar notificaciones', secret: true },
    ],
    instructions: 'En developers/panel crea tu aplicación, copia Public Key y Access Token del ambiente elegido y en Webhooks pega la URL de Zeply activando el evento de pagos; copia la clave secreta que te muestra.',
  },
  {
    id: 'bold', name: 'Bold', logo: '/pagos/bold.svg', logoHeight: 24,
    tagline: 'Tarjetas, PSE, Nequi y Bre-B con botón de pagos',
    docsUrl: 'https://developers.bold.co/boton-de-pagos',
    dashboardUrl: 'https://bold.co',
    fields: [
      { key: 'identityKey', label: 'Llave de identidad', hint: 'La llave pública de tu comercio Bold' },
      { key: 'secretKey', label: 'Llave secreta', hint: 'Nunca la compartas por chat', secret: true },
    ],
    instructions: 'En bold.co entra a Integraciones → Llaves de integración → Botón de pagos y copia la llave de identidad y la secreta del ambiente elegido. Luego en Integraciones → Webhooks registra la URL de Zeply.',
  },
];

export const GATEWAYS_SQL = `-- ZEPLY - PASARELAS DE PAGO POR TIENDA (Wompi, Mercado Pago, Bold)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.store_gateways (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
    provider TEXT NOT NULL CHECK (provider IN ('wompi','mercadopago','bold')),
    environment TEXT NOT NULL DEFAULT 'sandbox' CHECK (environment IN ('sandbox','production')),
    status TEXT NOT NULL DEFAULT 'CONNECTED' CHECK (status IN ('CONNECTED','PAUSED','DISCONNECTED')),
    credentials_encrypted TEXT NOT NULL,
    public_key_hint TEXT,
    connected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_event_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE (tenant_id, provider, environment)
);

CREATE TABLE IF NOT EXISTS public.gateway_payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
    provider TEXT NOT NULL CHECK (provider IN ('wompi','mercadopago','bold')),
    environment TEXT NOT NULL CHECK (environment IN ('sandbox','production')),
    reference TEXT NOT NULL UNIQUE,
    amount_cop NUMERIC(14,2) NOT NULL,
    currency TEXT NOT NULL DEFAULT 'COP',
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING','APPROVED','DECLINED','VOIDED','ERROR')),
    provider_payment_id TEXT,
    customer JSONB NOT NULL DEFAULT '{}'::jsonb,
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.gateway_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    provider TEXT NOT NULL,
    tenant_id UUID REFERENCES public.tenants(id) ON DELETE SET NULL,
    event_type TEXT NOT NULL,
    external_id TEXT,
    reference TEXT,
    status TEXT,
    amount_cop NUMERIC(14,2),
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    processed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_store_gateways_tenant ON public.store_gateways(tenant_id, provider);
CREATE INDEX IF NOT EXISTS idx_gateway_payments_tenant ON public.gateway_payments(tenant_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_gateway_events_reference ON public.gateway_events(reference);
CREATE UNIQUE INDEX IF NOT EXISTS uq_gateway_events_idem
    ON public.gateway_events(provider, external_id, event_type)
    WHERE external_id IS NOT NULL;

ALTER TABLE public.store_gateways ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gateway_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gateway_events ENABLE ROW LEVEL SECURITY;

-- Las credenciales cifradas NUNCA se leen desde el navegador: solo el
-- servidor (service_role) accede a credentials_encrypted. El panel maestro
-- lee columnas seguras y solo puede pausar/reactivar (status).
REVOKE ALL ON public.store_gateways FROM anon, authenticated;
GRANT SELECT (id, tenant_id, provider, environment, status, public_key_hint, connected_at, last_event_at, created_at, updated_at)
    ON public.store_gateways TO anon, authenticated;
GRANT UPDATE (status, updated_at) ON public.store_gateways TO anon, authenticated;
DROP POLICY IF EXISTS "gateways_select_safe" ON public.store_gateways;
CREATE POLICY "gateways_select_safe" ON public.store_gateways FOR SELECT USING (true);
DROP POLICY IF EXISTS "gateways_update_status" ON public.store_gateways;
CREATE POLICY "gateways_update_status" ON public.store_gateways FOR UPDATE USING (true) WITH CHECK (true);

REVOKE ALL ON public.gateway_payments FROM anon, authenticated;
GRANT SELECT (id, tenant_id, provider, environment, reference, amount_cop, currency, status, created_at, updated_at)
    ON public.gateway_payments TO anon, authenticated;
DROP POLICY IF EXISTS "gateway_payments_select_safe" ON public.gateway_payments;
CREATE POLICY "gateway_payments_select_safe" ON public.gateway_payments FOR SELECT USING (true);

REVOKE ALL ON public.gateway_events FROM anon, authenticated;

-- Beneficio anunciado sincronizado panel/landing (solo lo que el sistema cumple).
UPDATE public.platform_plans
SET features = REPLACE(features::text,
    'Pasarela de pago en línea: cobra con Nequi y Bre-B (Wava)',
    'Pasarela de pago en línea: Wompi, Mercado Pago, Bold y Wava (Nequi y Bre-B)')::jsonb,
    updated_at = NOW()
WHERE id IN ('STARTER','PRO');
`;

function isMissing(error) {
  return /does not exist|schema cache|relation|PGRST205/i.test(error?.message || '');
}

// Panel maestro: estado por tienda/pasarela sin credenciales.
export async function fetchAllGateways() {
  const { data, error } = await supabase
    .from('store_gateways')
    .select('id, tenant_id, provider, environment, status, public_key_hint, connected_at, last_event_at')
    .order('created_at', { ascending: false });
  if (error) return { gateways: [], missingSchema: isMissing(error), error: error.message };
  return { gateways: data || [], missingSchema: false, error: null };
}

export async function setGatewayStatus(id, status) {
  const { error } = await supabase
    .from('store_gateways')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id);
  return { ok: !error, error: error?.message || null };
}

export async function fetchStoreGateways(tenantId) {
  try {
    const res = await fetch(`/api/gateways/status?tenantId=${encodeURIComponent(tenantId || '')}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { gateways: [], missingSchema: Boolean(data.missingSchema), message: data.message || '' };
    return { gateways: data.gateways || [], missingSchema: Boolean(data.missingSchema), message: '' };
  } catch {
    return { gateways: [], missingSchema: false, message: 'No se pudo consultar el estado de pasarelas. Recarga la página.' };
  }
}

export async function connectGateway(payload) {
  try {
    const res = await fetch('/api/gateways/connect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok && data.ok, ...data };
  } catch {
    return { ok: false, message: 'No se pudo conectar con el servidor de Zeply. Inténtalo de nuevo.' };
  }
}

export async function fetchAvailableGateways(slug) {
  try {
    const res = await fetch(`/api/gateways/available?slug=${encodeURIComponent(slug || '')}`);
    const data = await res.json().catch(() => ({}));
    return res.ok ? data.gateways || [] : [];
  } catch {
    return [];
  }
}

export function webhookUrlFor(provider, tenantId, environment) {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://tienda-zeply.vercel.app';
  return `${origin}/api/gateways/webhook/${provider}?tenant=${tenantId}&env=${environment}`;
}
