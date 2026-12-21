// Utilidades de servidor para Wava Partner. Ningún secreto sale al frontend:
// solo se informan los NOMBRES de las variables que faltan.
import crypto from 'node:crypto';

export const REQUIRED_ENV = [
  'WAVA_PARTNER_PLATFORM',
  'WAVA_PARTNER_API_KEY',
  'WAVA_PARTNER_API_SECRET',
  'WAVA_WEBHOOK_SIGNING_KEY',
  'WAVA_ENCRYPTION_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
];

export function missingEnv() {
  return REQUIRED_ENV.filter((name) => !process.env[name]);
}

export function supabaseUrl() {
  return process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
}

// Cifrado AES-256-GCM de la merchant_key de cada tienda.
// WAVA_ENCRYPTION_KEY debe ser 32 bytes en base64 o hex.
export function encryptSecret(plain) {
  const raw = process.env.WAVA_ENCRYPTION_KEY || '';
  const key = /^[0-9a-fA-F]{64}$/.test(raw)
    ? Buffer.from(raw, 'hex')
    : Buffer.from(raw, 'base64');
  if (key.length !== 32) throw new Error('WAVA_ENCRYPTION_KEY inválida (deben ser 32 bytes)');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const enc = Buffer.concat([cipher.update(String(plain), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [iv, tag, enc].map((b) => b.toString('base64')).join('.');
}

// Verificación de firma del webhook (HMAC-SHA256 sobre el cuerpo crudo).
export function verifySignature(rawBody, signature) {
  const secret = process.env.WAVA_WEBHOOK_SIGNING_KEY || '';
  if (!secret || !signature) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const given = String(signature).replace(/^sha256=/i, '').trim().toLowerCase();
  if (given.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected));
}

// Interruptor maestro de Wava (platform_gateways). Si la tabla aún no
// existe o falta configuración, se considera habilitada.
export async function wavaPlatformEnabled() {
  if (!supabaseUrl() || !process.env.SUPABASE_SERVICE_ROLE_KEY) return true;
  try {
    const r = await supabaseRest('platform_gateways?provider=eq.wava&select=enabled&limit=1');
    if (!r.ok || !Array.isArray(r.data) || !r.data.length) return true;
    return r.data[0].enabled !== false;
  } catch {
    return true;
  }
}

export async function supabaseRest(path, { method = 'GET', body, prefer } = {}) {
  const res = await fetch(`${supabaseUrl()}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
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
