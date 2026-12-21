import { disabledPlatformGateways, getTenantBySlug, planHasGateway, serverReady, supabaseRest } from './_shared.js';

// Pasarelas activas que una tienda ofrece en su checkout público.
// Producción manda: si hay producción conectada se cobra real; si solo
// hay pruebas, se ofrece rotulada como prueba.
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ message: 'Método no permitido.' });
  if (!serverReady()) return res.status(200).json({ gateways: [] });
  const tenant = await getTenantBySlug(req.query?.slug);
  if (!tenant || !planHasGateway(tenant.plan)) return res.status(200).json({ gateways: [] });
  const r = await supabaseRest(
    `store_gateways?tenant_id=eq.${tenant.id}&status=eq.CONNECTED&select=provider,environment`
  );
  if (!r.ok) return res.status(200).json({ gateways: [] });
  const disabled = await disabledPlatformGateways();
  const byProvider = new Map();
  for (const row of r.data || []) {
    if (disabled.has(row.provider)) continue;
    const current = byProvider.get(row.provider);
    if (!current || row.environment === 'production') {
      byProvider.set(row.provider, { provider: row.provider, environment: row.environment });
    }
  }
  return res.status(200).json({ gateways: [...byProvider.values()] });
}
