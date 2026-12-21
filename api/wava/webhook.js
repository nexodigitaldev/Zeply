import { encryptSecret, missingEnv, supabaseRest, verifySignature } from './_shared.js';

export const config = { api: { bodyParser: false } };

async function readRawBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

// Webhook partner de Wava: store_onboarded vincula la tienda (idempotente,
// un evento repetido actualiza la misma fila sin duplicar). La merchant_key
// se guarda cifrada en servidor y nunca llega al frontend.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  if (missingEnv().length > 0) {
    return res.status(503).json({ error: 'Configuración partner pendiente' });
  }

  const rawBody = await readRawBody(req);
  const signature =
    req.headers['x-wava-signature'] || req.headers['x-signature'] || req.headers['signature'];
  if (!verifySignature(rawBody, signature)) {
    return res.status(401).json({ error: 'Firma inválida' });
  }

  let event;
  try { event = JSON.parse(rawBody); } catch { return res.status(400).json({ error: 'JSON inválido' }); }

  const type = event.type || event.event || '';
  const data = event.data || event;
  const externalStoreId = data.external_store_id || data.eid || null;
  const wavaStoreId = data.id_store || data.store_id || data.id || null;

  // Registro del evento para auditoría/reconciliación.
  await supabaseRest('wava_partner_events', {
    method: 'POST',
    body: [{ event_type: type || 'unknown', external_store_id: externalStoreId, wava_store_id: wavaStoreId ? String(wavaStoreId) : null, payload: event }],
    prefer: 'return=minimal',
  }).catch(() => null);

  if (type === 'store_onboarded') {
    if (!externalStoreId || !data.merchant_key) {
      return res.status(400).json({ error: 'Evento incompleto: falta external_store_id o merchant_key' });
    }
    const now = new Date().toISOString();
    const row = {
      tenant_id: externalStoreId,
      external_store_id: String(externalStoreId),
      wava_store_id: wavaStoreId ? String(wavaStoreId) : null,
      status: 'CONNECTED',
      merchant_key_encrypted: encryptSecret(data.merchant_key),
      connected_at: now,
      last_event_at: now,
      updated_at: now,
    };
    // Upsert idempotente por external_store_id: repetir el evento no duplica.
    const result = await supabaseRest('wava_partner_stores?on_conflict=external_store_id', {
      method: 'POST',
      body: [row],
      prefer: 'resolution=merge-duplicates,return=minimal',
    });
    if (!result.ok) {
      return res.status(500).json({ error: 'No se pudo guardar la vinculación' });
    }
    return res.status(200).json({ ok: true, linked: true });
  }

  // order_payment / link_paid y demás eventos: quedan registrados arriba;
  // la confirmación de pagos de tienda se procesa contra la orden al cobrar.
  return res.status(200).json({ ok: true, received: type || 'unknown' });
}
