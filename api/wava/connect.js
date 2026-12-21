import { missingEnv, wavaPlatformEnabled } from './_shared.js';

// Devuelve el enlace de registro de Wava para una tienda Zeply.
// Mientras Wava no cree la cuenta partner, responde pendiente con mensaje claro.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Método no permitido.' });
  }
  const tenantId = req.body?.tenantId;
  if (!tenantId) {
    return res.status(400).json({ message: 'Falta el identificador de tu tienda. Recarga la página e inténtalo de nuevo.' });
  }
  if (!(await wavaPlatformEnabled())) {
    return res.status(403).json({
      disabled: true,
      message:
        'Esta pasarela está deshabilitada por Zeply por ahora. Cuando Zeply la rehabilite podrás conectar tu tienda para cobrar por Nequi y Bre-B.',
    });
  }
  const missing = missingEnv();
  if (missing.length > 0) {
    return res.status(503).json({
      pending: true,
      message:
        'La conexión con Wava aún no está habilitada por Zeply. Estamos esperando la cuenta partner de Wava; te avisaremos cuando puedas conectar tu tienda para cobrar por Nequi y Bre-B.',
    });
  }
  const platform = encodeURIComponent(process.env.WAVA_PARTNER_PLATFORM);
  const eid = encodeURIComponent(tenantId);
  return res.status(200).json({ url: `https://app.wava.co/signup?platform=${platform}&eid=${eid}` });
}
