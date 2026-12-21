// Servidor de pasarelas de Zeply (Wompi, Mercado Pago, Bold).
// Las credenciales de cada tienda viven cifradas en Supabase y nunca
// salen al frontend: solo se devuelve estado, ambiente y últimos dígitos.
import crypto from 'node:crypto';

export const PROVIDERS = ['wompi', 'mercadopago', 'bold'];
export const GATEWAY_PLANS = ['STARTER', 'PRO', 'ENTERPRISE'];

export function supabaseUrl() {
  return process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
}

export function serverReady() {
  return Boolean(supabaseUrl() && process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.WAVA_ENCRYPTION_KEY);
}

export async function supabaseRest(path, { method = 'GET', body, prefer } = {}) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  const res = await fetch(`${supabaseUrl()}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  return { ok: res.ok, status: res.status, data };
}

function encryptionKey() {
  const raw = process.env.WAVA_ENCRYPTION_KEY || '';
  const key = /^[0-9a-fA-F]{64}$/.test(raw) ? Buffer.from(raw, 'hex') : Buffer.from(raw, 'base64');
  if (key.length !== 32) throw new Error('Clave de cifrado del servidor inválida');
  return key;
}

export function encryptJson(obj) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', encryptionKey(), iv);
  const enc = Buffer.concat([cipher.update(JSON.stringify(obj), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [iv, tag, enc].map((b) => b.toString('base64')).join('.');
}

export function decryptJson(payload) {
  const [iv, tag, enc] = String(payload || '').split('.').map((p) => Buffer.from(p, 'base64'));
  const decipher = crypto.createDecipheriv('aes-256-gcm', encryptionKey(), iv);
  decipher.setAuthTag(tag);
  const plain = Buffer.concat([decipher.update(enc), decipher.final()]).toString('utf8');
  return JSON.parse(plain);
}

export function sha256Hex(text) {
  return crypto.createHash('sha256').update(String(text), 'utf8').digest('hex');
}

export function hmacSha256Hex(secret, text) {
  return crypto.createHmac('sha256', String(secret)).update(String(text), 'utf8').digest('hex');
}

export function safeEqualHex(a, b) {
  const x = String(a || '').trim().toLowerCase();
  const y = String(b || '').trim().toLowerCase();
  if (!x || x.length !== y.length) return false;
  return crypto.timingSafeEqual(Buffer.from(x), Buffer.from(y));
}

export async function readRawBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

export function isUuid(v) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v || ''));
}

export async function getTenantById(id) {
  if (!isUuid(id)) return null;
  const r = await supabaseRest(`tenants?id=eq.${id}&select=id,name,slug,plan,status,owner_email,whatsapp&limit=1`);
  return r.ok && Array.isArray(r.data) ? r.data[0] || null : null;
}

export async function getTenantBySlug(slug) {
  const clean = String(slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (!clean) return null;
  const r = await supabaseRest(`tenants?slug=eq.${encodeURIComponent(clean)}&select=id,name,slug,plan,status,owner_email,whatsapp&limit=1`);
  return r.ok && Array.isArray(r.data) ? r.data[0] || null : null;
}

// Interruptor maestro por pasarela (platform_gateways). Si la tabla aún
// no existe o no hay fila, la pasarela se considera habilitada.
export async function platformGatewayEnabled(provider) {
  try {
    const r = await supabaseRest(
      `platform_gateways?provider=eq.${encodeURIComponent(provider)}&select=enabled&limit=1`
    );
    if (!r.ok || !Array.isArray(r.data) || !r.data.length) return true;
    return r.data[0].enabled !== false;
  } catch {
    return true;
  }
}

export async function disabledPlatformGateways() {
  try {
    const r = await supabaseRest('platform_gateways?enabled=eq.false&select=provider');
    if (!r.ok || !Array.isArray(r.data)) return new Set();
    return new Set(r.data.map((row) => row.provider));
  } catch {
    return new Set();
  }
}

export function planHasGateway(plan) {
  return GATEWAY_PLANS.includes(String(plan || '').toUpperCase());
}

// Valida propiedad con el correo dueño registrado de la tienda.
// (La sesión del panel hoy es local; este es el control de servidor vigente.)
export function ownerMatches(tenant, ownerEmail) {
  const registered = String(tenant?.owner_email || '').trim().toLowerCase();
  const given = String(ownerEmail || '').trim().toLowerCase();
  if (!registered) return false;
  return registered === given;
}

export async function getGateway(tenantId, provider, environment) {
  const r = await supabaseRest(
    `store_gateways?tenant_id=eq.${tenantId}&provider=eq.${provider}&environment=eq.${environment}&select=*&limit=1`
  );
  return r.ok && Array.isArray(r.data) ? r.data[0] || null : null;
}

export async function listGateways(tenantId) {
  const r = await supabaseRest(
    `store_gateways?tenant_id=eq.${tenantId}&select=id,tenant_id,provider,environment,status,public_key_hint,connected_at,last_event_at,created_at,updated_at&order=provider.asc,environment.asc`
  );
  if (!r.ok) return { rows: [], missingSchema: isMissingSchema(r) };
  return { rows: r.data || [], missingSchema: false };
}

export function isMissingSchema(r) {
  const msg = JSON.stringify(r?.data || '');
  return r?.status === 404 || /does not exist|schema cache|relation|PGRST205/i.test(msg);
}

export function publicGateway(row) {
  if (!row) return null;
  return {
    id: row.id,
    provider: row.provider,
    environment: row.environment,
    status: row.status,
    publicKeyHint: row.public_key_hint || null,
    connectedAt: row.connected_at || null,
    lastEventAt: row.last_event_at || null,
  };
}

// Definición de credenciales por pasarela según documentación oficial.
export const CREDENTIAL_FIELDS = {
  wompi: [
    { key: 'publicKey', label: 'Llave pública', prefix: { sandbox: 'pub_test_', production: 'pub_prod_' } },
    { key: 'privateKey', label: 'Llave privada', prefix: { sandbox: 'prv_test_', production: 'prv_prod_' } },
    { key: 'integritySecret', label: 'Secreto de integridad', prefix: { sandbox: 'test_integrity_', production: 'prod_integrity_' } },
    { key: 'eventsSecret', label: 'Secreto de eventos', prefix: { sandbox: 'test_events_', production: 'prod_events_' } },
  ],
  mercadopago: [
    { key: 'publicKey', label: 'Public Key', prefix: null },
    { key: 'accessToken', label: 'Access Token', prefix: null },
    { key: 'webhookSecret', label: 'Clave secreta de webhooks', prefix: null },
  ],
  bold: [
    { key: 'identityKey', label: 'Llave de identidad', prefix: null },
    { key: 'secretKey', label: 'Llave secreta', prefix: null },
  ],
};

export function validateCredentials(provider, environment, credentials) {
  const fields = CREDENTIAL_FIELDS[provider];
  if (!fields) return 'Pasarela no soportada.';
  for (const f of fields) {
    const value = String(credentials?.[f.key] || '').trim();
    if (value.length < 8) return `Falta ${f.label} o es demasiado corta. Revisa las credenciales en el panel de la pasarela.`;
    const prefix = f.prefix?.[environment];
    if (prefix && !value.startsWith(prefix)) {
      return environment === 'sandbox'
        ? `${f.label} no parece de pruebas: en sandbox debe empezar por ${prefix}.`
        : `${f.label} no parece de producción: debe empezar por ${prefix}. Si es de pruebas, cambia el ambiente a Pruebas.`;
    }
  }
  return null;
}

export function hintOf(value) {
  const v = String(value || '').trim();
  return v.length > 4 ? `••••${v.slice(-4)}` : '••••';
}

export function siteOrigin(req) {
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'tienda-zeply.vercel.app';
  return `${proto}://${host}`;
}
