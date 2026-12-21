import { isUuid, listGateways, publicGateway, serverReady } from './_shared.js';

// Estado de pasarelas de una tienda (sin credenciales).
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ message: 'Método no permitido.' });
  const tenantId = req.query?.tenantId;
  if (!isUuid(tenantId)) return res.status(200).json({ gateways: [], missingSchema: false });
  if (!serverReady()) return res.status(503).json({ gateways: [], message: 'Servidor de pasarelas sin configurar.' });
  const { rows, missingSchema } = await listGateways(tenantId);
  return res.status(200).json({ gateways: rows.map(publicGateway), missingSchema });
}
