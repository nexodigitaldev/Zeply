import { supabase } from './supabase';

// Configuración global de Zeply guardada en Supabase (tabla platform_settings,
// clave/valor). Antes vivía solo en localStorage del navegador del maestro:
// se perdía al cambiar de equipo y no aplicaba en ningún otro lado.
//
// Alcance real de cada campo (sin prometer de más):
// - platformName: nombre interno que usan el panel maestro y los documentos
//   de cobro. NO cambia el logo ni la marca pública de la landing.
// - supportWhatsapp: WhatsApp de soporte central. Lo usan la pestaña Soporte
//   del panel maestro y el botón de WhatsApp de preguntas frecuentes.
// - trialDays: días de prueba gratis. Lo usa el registro de tiendas nuevas
//   para calcular trial_ends_at. La landing y los términos dicen hoy
//   «7 días» en texto fijo: si se cambia este número hay que actualizarlos.

export const DEFAULT_PLATFORM_SETTINGS = {
  platformName: 'Zeply',
  supportWhatsapp: '3184804720',
  trialDays: 7,
};

const KEY_BY_FIELD = {
  platformName: 'platform_name',
  supportWhatsapp: 'support_whatsapp',
  trialDays: 'trial_days',
};

export const PLATFORM_SETTINGS_SQL = `-- ZEPLY - CONFIGURACIÓN GLOBAL DE LA PLATAFORMA
CREATE TABLE IF NOT EXISTS public.platform_settings (
    key TEXT PRIMARY KEY CHECK (key IN ('platform_name', 'support_whatsapp', 'trial_days')),
    value TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO public.platform_settings (key, value) VALUES
    ('platform_name', 'Zeply'),
    ('support_whatsapp', '3184804720'),
    ('trial_days', '7')
ON CONFLICT (key) DO NOTHING;

ALTER TABLE public.platform_settings ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.platform_settings FROM anon, authenticated;
-- Lectura pública: son datos ya públicos (nombre, WhatsApp de soporte
-- publicado en la landing y días de prueba anunciados). El registro de
-- tiendas nuevas necesita leer trial_days sin sesión.
GRANT SELECT (key, value, updated_at) ON public.platform_settings TO anon, authenticated;
-- El upsert del panel actualiza también la columna key: el permiso debe
-- ser de tabla completa. La escritura sigue restringida por RLS al maestro.
GRANT INSERT, UPDATE ON public.platform_settings TO authenticated;

DROP POLICY IF EXISTS "platform_settings_select_public" ON public.platform_settings;
CREATE POLICY "platform_settings_select_public" ON public.platform_settings
    FOR SELECT USING (true);

DROP POLICY IF EXISTS "platform_settings_insert_master" ON public.platform_settings;
CREATE POLICY "platform_settings_insert_master" ON public.platform_settings
    FOR INSERT WITH CHECK ((auth.jwt() ->> 'email') = 'nexodigitaldev@gmail.com');

DROP POLICY IF EXISTS "platform_settings_update_master" ON public.platform_settings;
CREATE POLICY "platform_settings_update_master" ON public.platform_settings
    FOR UPDATE USING ((auth.jwt() ->> 'email') = 'nexodigitaldev@gmail.com')
    WITH CHECK ((auth.jwt() ->> 'email') = 'nexodigitaldev@gmail.com');
`;

function isMissing(error) {
  return /does not exist|schema cache|relation|PGRST205/i.test(error?.message || '');
}

// Nunca mostrar el error crudo de Supabase (viene en inglés).
export function friendlySettingsError(error) {
  if (!error) return null;
  const msg = `${error.code || ''} ${error.message || ''}`;
  if (isMissing(error)) {
    return 'Falta activar la tabla de configuración en Supabase. Copia el SQL del aviso amarillo, pégalo en el SQL Editor, presiona Run y luego Verificar conexión.';
  }
  if (/permission denied|row-level security|42501|not authorized|unauthorized/i.test(msg)) {
    return 'No tienes permiso para guardar la configuración. Entra con el correo maestro de Zeply e inténtalo de nuevo.';
  }
  if (/jwt|token|session|auth/i.test(msg)) {
    return 'Tu sesión venció. Cierra sesión, entra de nuevo con el correo maestro de Zeply e inténtalo otra vez.';
  }
  if (/fetch|network|failed to/i.test(msg)) {
    return 'No hubo conexión con la base de datos. Revisa tu internet e inténtalo de nuevo.';
  }
  return 'No se pudo guardar la configuración en la base de datos. Inténtalo de nuevo en unos segundos.';
}

export function normalizePlatformSettings(raw = {}) {
  const platformName = String(raw.platformName ?? DEFAULT_PLATFORM_SETTINGS.platformName).trim();
  let supportWhatsapp = String(raw.supportWhatsapp ?? DEFAULT_PLATFORM_SETTINGS.supportWhatsapp).replace(/\D/g, '');
  if (supportWhatsapp.length === 12 && supportWhatsapp.startsWith('57')) {
    supportWhatsapp = supportWhatsapp.slice(2);
  }
  const trialDays = Math.round(Number(raw.trialDays));
  return { platformName, supportWhatsapp, trialDays };
}

export function validatePlatformSettings(settings) {
  const clean = normalizePlatformSettings(settings);
  if (clean.platformName.length < 2 || clean.platformName.length > 60) {
    return { ok: false, settings: clean, error: 'El nombre de la plataforma debe tener entre 2 y 60 caracteres.' };
  }
  if (!/^\d{10}$/.test(clean.supportWhatsapp)) {
    return { ok: false, settings: clean, error: 'El WhatsApp de soporte debe ser un número colombiano de 10 dígitos, sin el +57. Ejemplo: 3001234567.' };
  }
  if (!Number.isFinite(clean.trialDays) || clean.trialDays < 1 || clean.trialDays > 90) {
    return { ok: false, settings: clean, error: 'Los días de prueba gratis deben ser un número entre 1 y 90.' };
  }
  return { ok: true, settings: clean, error: null };
}

function rowsToSettings(rows) {
  const settings = { ...DEFAULT_PLATFORM_SETTINGS };
  let updatedAt = null;
  (rows || []).forEach((row) => {
    if (row.key === KEY_BY_FIELD.platformName && row.value) settings.platformName = row.value;
    if (row.key === KEY_BY_FIELD.supportWhatsapp && row.value) settings.supportWhatsapp = row.value;
    if (row.key === KEY_BY_FIELD.trialDays && row.value) {
      const days = Math.round(Number(row.value));
      if (Number.isFinite(days) && days >= 1 && days <= 90) settings.trialDays = days;
    }
    if (row.updated_at && (!updatedAt || row.updated_at > updatedAt)) updatedAt = row.updated_at;
  });
  return { settings: normalizePlatformSettings(settings), updatedAt };
}

// Devuelve siempre valores utilizables: si la tabla aún no existe se usan
// los valores por defecto y missingSchema avisa para mostrar el SQL.
export async function fetchPlatformSettings() {
  const { data, error } = await supabase
    .from('platform_settings')
    .select('key, value, updated_at');
  if (error) {
    return {
      settings: { ...DEFAULT_PLATFORM_SETTINGS },
      missingSchema: isMissing(error),
      error: friendlySettingsError(error),
      updatedAt: null,
      source: 'default',
    };
  }
  const { settings, updatedAt } = rowsToSettings(data);
  return { settings, missingSchema: false, error: null, updatedAt, source: 'supabase' };
}

export async function savePlatformSettings(rawSettings) {
  const validation = validatePlatformSettings(rawSettings);
  if (!validation.ok) {
    return { ok: false, missingSchema: false, error: validation.error, settings: validation.settings };
  }
  const clean = validation.settings;
  const now = new Date().toISOString();
  const rows = Object.entries(KEY_BY_FIELD).map(([field, key]) => ({
    key,
    value: String(clean[field]),
    updated_at: now,
  }));
  const { error } = await supabase
    .from('platform_settings')
    .upsert(rows, { onConflict: 'key' });
  if (error) {
    return { ok: false, missingSchema: isMissing(error), error: friendlySettingsError(error), settings: clean };
  }
  return { ok: true, missingSchema: false, error: null, settings: clean, updatedAt: now };
}
