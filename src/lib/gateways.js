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
    id: 'bold', name: 'Bold', logo: '/pagos/bold.svg', logoHeight: 46,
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


export const PLATFORM_GATEWAYS_SQL = `-- ZEPLY - INTERRUPTOR MAESTRO DE PASARELAS
CREATE TABLE IF NOT EXISTS public.platform_gateways (
    provider TEXT PRIMARY KEY CHECK (provider IN ('wava','wompi','mercadopago','bold')),
    enabled BOOLEAN NOT NULL DEFAULT true,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO public.platform_gateways (provider, enabled) VALUES
    ('wava', true),
    ('wompi', true),
    ('mercadopago', true),
    ('bold', true)
ON CONFLICT (provider) DO NOTHING;

ALTER TABLE public.platform_gateways ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.platform_gateways FROM anon, authenticated;
GRANT SELECT (provider, enabled, updated_at) ON public.platform_gateways TO anon, authenticated;
-- El upsert del panel actualiza también la columna provider: el permiso debe
-- ser de tabla completa. La escritura sigue restringida por RLS al maestro.
GRANT INSERT, UPDATE ON public.platform_gateways TO authenticated;

DROP POLICY IF EXISTS "platform_gateways_select_public" ON public.platform_gateways;
CREATE POLICY "platform_gateways_select_public" ON public.platform_gateways
    FOR SELECT USING (true);

DROP POLICY IF EXISTS "platform_gateways_insert_master" ON public.platform_gateways;
CREATE POLICY "platform_gateways_insert_master" ON public.platform_gateways
    FOR INSERT WITH CHECK ((auth.jwt() ->> 'email') = 'nexodigitaldev@gmail.com');

DROP POLICY IF EXISTS "platform_gateways_update_master" ON public.platform_gateways;
CREATE POLICY "platform_gateways_update_master" ON public.platform_gateways
    FOR UPDATE USING ((auth.jwt() ->> 'email') = 'nexodigitaldev@gmail.com')
    WITH CHECK ((auth.jwt() ->> 'email') = 'nexodigitaldev@gmail.com');
`;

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
${PLATFORM_GATEWAYS_SQL}`;

function isMissing(error) {
  return /does not exist|schema cache|relation|PGRST205/i.test(error?.message || '');
}


// Interruptor maestro por pasarela (platform_gateways). Si la tabla aún
// no existe, todo queda habilitado por defecto y se avisa en el panel.
export const DEFAULT_PLATFORM_GATEWAYS = { wava: true, wompi: true, mercadopago: true, bold: true };

export async function fetchPlatformGateways() {
  const { data, error } = await supabase
    .from('platform_gateways')
    .select('provider, enabled');
  if (error) {
    return { states: { ...DEFAULT_PLATFORM_GATEWAYS }, missingSchema: isMissing(error), error: error.message };
  }
  const states = { ...DEFAULT_PLATFORM_GATEWAYS };
  (data || []).forEach((row) => { states[row.provider] = row.enabled !== false; });
  return { states, missingSchema: false, error: null };
}

// Nunca mostrar el error crudo de Supabase (viene en inglés): se traduce a
// un mensaje claro en español para el panel maestro.
function friendlyGatewayError(error) {
  if (!error) return null;
  const msg = `${error.code || ''} ${error.message || ''}`;
  if (/permission denied|row-level security|42501|not authorized|unauthorized/i.test(msg)) {
    return 'No tienes permiso para cambiar esta pasarela. Entra con el correo maestro de Zeply e inténtalo de nuevo.';
  }
  if (/jwt|token|session|auth/i.test(msg)) {
    return 'Tu sesión venció. Cierra sesión, entra de nuevo con el correo maestro de Zeply e inténtalo otra vez.';
  }
  if (/fetch|network|failed to/i.test(msg)) {
    return 'No hubo conexión con la base de datos. Revisa tu internet e inténtalo de nuevo.';
  }
  return 'No se pudo guardar el cambio en la base de datos. Inténtalo de nuevo en unos segundos.';
}

export async function setPlatformGatewayEnabled(provider, enabled) {
  const { error } = await supabase
    .from('platform_gateways')
    .upsert(
      { provider, enabled, updated_at: new Date().toISOString() },
      { onConflict: 'provider' }
    );
  return { ok: !error, missingSchema: error ? isMissing(error) : false, error: friendlyGatewayError(error) };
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
  return { ok: !error, error: friendlyGatewayError(error) };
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
