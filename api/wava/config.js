import { missingEnv } from './_shared.js';

// Estado de configuración partner: solo nombres de variables faltantes.
export default function handler(req, res) {
  const missing = missingEnv();
  res.status(200).json({ configured: missing.length === 0, missing });
}
