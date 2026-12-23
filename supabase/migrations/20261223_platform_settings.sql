-- ZEPLY - CONFIGURACIÓN GLOBAL DE LA PLATAFORMA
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
