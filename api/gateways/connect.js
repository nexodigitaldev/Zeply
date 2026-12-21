import {
  PROVIDERS, encryptJson, getTenantById, hintOf, isMissingSchema,
  ownerMatches, planHasGateway, platformGatewayEnabled, publicGateway,
  serverReady, supabaseRest, validateCredentials,
} from './_shared.js';

// Conecta/pausa/desconecta una pasarela de una tienda.
// Las credenciales se cifran en servidor y nunca se devuelven.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Método no permitido.' });
  if (!serverReady()) {
    return res.status(503).json({ message: 'El servidor de pasarelas de Zeply aún no está configurado. Escríbenos a soporte.' });
  }
  const { tenantId, ownerEmail, provider, environment, credentials, action } = req.body || {};
  if (!PROVIDERS.includes(provider)) return res.status(400).json({ message: 'Pasarela no soportada.' });
  if (!['sandbox', 'production'].includes(environment)) {
    return res.status(400).json({ message: 'Elige el ambiente: Pruebas o Producción.' });
  }
  const tenant = await getTenantById(tenantId);
  if (!tenant) return res.status(404).json({ message: 'No encontramos tu tienda. Cierra sesión, vuelve a entrar e inténtalo.' });
  if (!planHasGateway(tenant.plan)) {
    return res.status(403).json({ message: 'Tu plan vende con pedidos por WhatsApp. La pasarela de pago está disponible desde el Plan Starter.' });
  }
  if (!ownerMatches(tenant, ownerEmail)) {
    return res.status(403).json({
      message: tenant.owner_email
        ? 'Solo el correo dueño de la tienda puede conectar pasarelas. Entra con el correo con el que registraste tu tienda.'
        : 'Tu tienda no tiene correo dueño registrado. Escríbenos a soporte para registrarlo antes de conectar pasarelas.',
    });
  }

  // Interruptor maestro: deshabilitada no se conecta ni se reactiva.
  // Pausar/desconectar sí se permite siempre.
  if (action !== 'pause' && action !== 'disconnect') {
    if (!(await platformGatewayEnabled(provider))) {
      return res.status(403).json({
        message: 'Esta pasarela está deshabilitada por Zeply por ahora. Tus credenciales y tu conexión se conservan; cuando Zeply la rehabilite podrás usarla de nuevo.',
      });
    }
  }

  const now = new Date().toISOString();

  if (action === 'pause' || action === 'resume' || action === 'disconnect') {
    const status = action === 'pause' ? 'PAUSED' : action === 'resume' ? 'CONNECTED' : 'DISCONNECTED';
    const r = await supabaseRest(
      `store_gateways?tenant_id=eq.${tenant.id}&provider=eq.${provider}&environment=eq.${environment}`,
      { method: 'PATCH', body: { status, updated_at: now }, prefer: 'return=representation' }
    );
    if (!r.ok || !r.data?.length) {
      return res.status(404).json({ message: 'Esa pasarela no está conectada en este ambiente.' });
    }
    return res.status(200).json({ ok: true, gateway: publicGateway(r.data[0]) });
  }

  const error = validateCredentials(provider, environment, credentials);
  if (error) return res.status(400).json({ message: error });

  const clean = {};
  for (const [k, v] of Object.entries(credentials || {})) clean[k] = String(v).trim();
  const publicValue = clean.publicKey || clean.identityKey || '';

  const row = {
    tenant_id: tenant.id,
    provider,
    environment,
    status: 'CONNECTED',
    credentials_encrypted: encryptJson(clean),
    public_key_hint: hintOf(publicValue),
    connected_at: now,
    updated_at: now,
  };
  const r = await supabaseRest('store_gateways?on_conflict=tenant_id,provider,environment', {
    method: 'POST',
    body: [row],
    prefer: 'resolution=merge-duplicates,return=representation',
  });
  if (!r.ok) {
    if (isMissingSchema(r)) {
      return res.status(503).json({
        missingSchema: true,
        message: 'Falta activar las tablas de pasarelas en Zeply. Avísanos a soporte para habilitarlas.',
      });
    }
    return res.status(500).json({ message: 'No se pudo guardar la conexión. Inténtalo de nuevo.' });
  }
  return res.status(200).json({ ok: true, gateway: publicGateway(r.data?.[0]) });
}
