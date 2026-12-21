import {
  PROVIDERS, decryptJson, getGateway, hmacSha256Hex, isUuid,
  readRawBody, safeEqualHex, serverReady, sha256Hex, supabaseRest,
} from '../_shared.js';

export const config = { api: { bodyParser: false } };

function getPath(obj, path) {
  return String(path).split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
}

async function recordEvent(row) {
  // Idempotente por índice único (provider, external_id, event_type).
  await supabaseRest('gateway_events', {
    method: 'POST', body: [row], prefer: 'resolution=ignore-duplicates,return=minimal',
  }).catch(() => null);
}

async function updatePayment(reference, patch) {
  if (!reference) return null;
  const r = await supabaseRest(`gateway_payments?reference=eq.${encodeURIComponent(reference)}`, {
    method: 'PATCH',
    body: { ...patch, updated_at: new Date().toISOString() },
    prefer: 'return=representation',
  });
  return r.ok && Array.isArray(r.data) ? r.data[0] || null : null;
}

async function getPayment(reference) {
  if (!reference) return null;
  const r = await supabaseRest(`gateway_payments?reference=eq.${encodeURIComponent(reference)}&select=*&limit=1`);
  return r.ok && Array.isArray(r.data) ? r.data[0] || null : null;
}

async function touchGateway(tenantId, provider, environment) {
  await supabaseRest(
    `store_gateways?tenant_id=eq.${tenantId}&provider=eq.${provider}&environment=eq.${environment}`,
    { method: 'PATCH', body: { last_event_at: new Date().toISOString() }, prefer: 'return=minimal' }
  ).catch(() => null);
}

// Webhooks por pasarela con verificación de firma según doc oficial.
// URL por tienda: /api/gateways/webhook/{provider}?tenant={id}&env={sandbox|production}
export default async function handler(req, res) {
  const provider = String(req.query?.provider || '');
  if (!PROVIDERS.includes(provider)) return res.status(404).json({ error: 'Pasarela no soportada' });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  if (!serverReady()) return res.status(503).json({ error: 'Servidor sin configurar' });

  const tenantId = req.query?.tenant;
  const environment = req.query?.env === 'production' ? 'production' : 'sandbox';
  if (!isUuid(tenantId)) return res.status(400).json({ error: 'Falta la tienda en la URL del webhook' });

  const gateway = await getGateway(tenantId, provider, environment);
  if (!gateway) return res.status(404).json({ error: 'Pasarela no conectada para esta tienda' });
  let credentials;
  try { credentials = decryptJson(gateway.credentials_encrypted); }
  catch { return res.status(500).json({ error: 'Configuración ilegible' }); }

  const rawBody = await readRawBody(req);
  let event;
  try { event = JSON.parse(rawBody || '{}'); } catch { return res.status(400).json({ error: 'JSON inválido' }); }

  let reference = null;
  let externalId = null;
  let status = null;
  let amountCop = null;
  let eventType = 'unknown';

  if (provider === 'wompi') {
    // Checksum: SHA256(valores de signature.properties + timestamp + secreto de eventos)
    const properties = event.signature?.properties || [];
    const checksum = req.headers['x-event-checksum'] || event.signature?.checksum || '';
    const concatenated = properties.map((p) => String(getPath(event.data, p) ?? '')).join('')
      + String(event.timestamp ?? '') + String(credentials.eventsSecret || '');
    if (!safeEqualHex(sha256Hex(concatenated), checksum)) {
      return res.status(401).json({ error: 'Firma inválida' });
    }
    const tx = event.data?.transaction || {};
    eventType = event.event || 'transaction.updated';
    externalId = tx.id ? String(tx.id) : null;
    reference = tx.reference || null;
    amountCop = tx.amount_in_cents != null ? Number(tx.amount_in_cents) / 100 : null;
    status = { APPROVED: 'APPROVED', DECLINED: 'DECLINED', VOIDED: 'VOIDED', ERROR: 'ERROR', PENDING: 'PENDING' }[tx.status] || null;
  }

  if (provider === 'bold') {
    // Firma: HMAC-SHA256(llave secreta, cuerpo en Base64) en x-bold-signature.
    // En sandbox Bold firma con cadena vacía como secreto (doc oficial).
    const signature = req.headers['x-bold-signature'] || '';
    const base64Body = Buffer.from(rawBody, 'utf8').toString('base64');
    const secret = environment === 'sandbox' ? '' : String(credentials.secretKey || '');
    const expected = hmacSha256Hex(secret, base64Body);
    const expectedWithKey = hmacSha256Hex(String(credentials.secretKey || ''), base64Body);
    if (!safeEqualHex(expected, signature) && !safeEqualHex(expectedWithKey, signature)) {
      return res.status(401).json({ error: 'Firma inválida' });
    }
    const data = event.data || {};
    eventType = event.type || 'unknown';
    externalId = data.payment_id ? String(data.payment_id) : null;
    reference = data.metadata?.reference || data.reference || null;
    amountCop = data.amount?.total != null ? Number(data.amount.total)
      : data.amount != null ? Number(data.amount) : null;
    status = {
      SALE_APPROVED: 'APPROVED', SALE_REJECTED: 'DECLINED',
      VOID_APPROVED: 'VOIDED', VOID_REJECTED: 'ERROR',
    }[eventType] || null;
  }

  if (provider === 'mercadopago') {
    // x-signature: ts=...,v1=... Manifest id:[data.id];request-id:[x-request-id];ts:[ts];
    const signatureHeader = String(req.headers['x-signature'] || '');
    const parts = Object.fromEntries(
      signatureHeader.split(',').map((p) => p.trim().split('=').map((s) => s.trim())).filter((p) => p.length === 2)
    );
    const dataId = String(event.data?.id || req.query?.['data.id'] || '');
    const requestId = String(req.headers['x-request-id'] || '');
    const manifest = `id:${dataId.toLowerCase()};request-id:${requestId};ts:${parts.ts || ''};`;
    const expected = hmacSha256Hex(String(credentials.webhookSecret || ''), manifest);
    if (!parts.v1 || !safeEqualHex(expected, parts.v1)) {
      return res.status(401).json({ error: 'Firma inválida' });
    }
    eventType = event.type || event.action || 'payment';
    externalId = dataId || null;
    if ((event.type === 'payment' || String(event.action || '').startsWith('payment')) && dataId) {
      // Confirmación servidor a servidor con el access token de la tienda.
      const payRes = await fetch(`https://api.mercadopago.com/v1/payments/${encodeURIComponent(dataId)}`, {
        headers: { Authorization: `Bearer ${credentials.accessToken}` },
      }).catch(() => null);
      const payment = payRes?.ok ? await payRes.json().catch(() => null) : null;
      if (payment) {
        reference = payment.external_reference || null;
        amountCop = payment.transaction_amount != null ? Number(payment.transaction_amount) : null;
        status = {
          approved: 'APPROVED', rejected: 'DECLINED', cancelled: 'VOIDED',
          refunded: 'VOIDED', charged_back: 'VOIDED',
          pending: 'PENDING', in_process: 'PENDING', in_mediation: 'PENDING',
        }[payment.status] || null;
      }
    }
  }

  await recordEvent({
    provider,
    tenant_id: tenantId,
    event_type: eventType,
    external_id: externalId,
    reference,
    status,
    amount_cop: amountCop,
    payload: event,
  });
  await touchGateway(tenantId, provider, environment);

  if (reference && status) {
    const payment = await getPayment(reference);
    if (payment && payment.tenant_id === tenantId && payment.provider === provider) {
      // Nunca aprobar con un monto distinto al creado en servidor.
      const amountOk = amountCop == null || Math.abs(Number(payment.amount_cop) - amountCop) < 1;
      if (amountOk && payment.status !== 'APPROVED') {
        await updatePayment(reference, { status, provider_payment_id: externalId });
      } else if (!amountOk) {
        await updatePayment(reference, { status: 'ERROR', provider_payment_id: externalId });
      }
    }
  }

  return res.status(200).json({ ok: true, received: eventType });
}
