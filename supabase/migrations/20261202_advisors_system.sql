-- ==============================================================================
-- ZEPLY - MÓDULO DE ASESORAS, COMISIONES RECURRENTES Y OFERTAS DE PLANES
-- Ejecutar en Supabase Dashboard -> SQL Editor (idempotente)
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. CATÁLOGO DE PLANES, OFERTAS DE PREPAGO Y % DE COMISIONES
CREATE TABLE IF NOT EXISTS public.platform_plans (
    id TEXT PRIMARY KEY,                              -- 'BASIC', 'STARTER', 'PRO'
    name TEXT NOT NULL,
    subtitle TEXT,
    price_cop NUMERIC(14, 2) NOT NULL DEFAULT 21900,
    bimonthly_discount_pct NUMERIC(5, 2) NOT NULL DEFAULT 10,
    annual_discount_pct NUMERIC(5, 2) NOT NULL DEFAULT 10,
    annual_fixed_savings_cop NUMERIC(14, 2) NOT NULL DEFAULT 0,
    commission_pct NUMERIC(5, 2) NOT NULL DEFAULT 20, -- % comisión asesora por venta/renovación
    max_products INT NOT NULL DEFAULT 30,
    max_banners INT NOT NULL DEFAULT 2,
    is_popular BOOLEAN NOT NULL DEFAULT FALSE,
    features JSONB NOT NULL DEFAULT '[]'::jsonb,
    sort_order INT NOT NULL DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Semilla inicial de los 3 planes con descuentos anuales moderados para proteger margen
INSERT INTO public.platform_plans (
    id, name, subtitle, price_cop, bimonthly_discount_pct, annual_discount_pct,
    annual_fixed_savings_cop, commission_pct, max_products, max_banners, is_popular, sort_order, features
) VALUES
(
    'BASIC',
    'Plan Básico',
    'Ideal para nuevos negocios',
    21900,
    10,
    10,
    0,
    20,
    30,
    2,
    FALSE,
    1,
    '["Hasta 30 productos en inventario", "Tienda online oficial con subdominio", "Ventas y pedidos directos por WhatsApp", "Código QR para compartir tienda con clientes", "Gestión de stock e inventario en tiempo real"]'::jsonb
),
(
    'STARTER',
    'Plan Starter',
    'Para marcas en crecimiento',
    49900,
    10,
    10,
    0,
    25,
    100,
    3,
    TRUE,
    2,
    '["Hasta 100 productos en catálogo", "Todo lo del Plan Básico incluido", "Conexión de Dominio Propio (.com / .co)", "Revista Digital Flipbook 3D interactiva", "Variaciones completas (tallas, colores, stock)"]'::jsonb
),
(
    'PRO',
    'Plan Pro VIP',
    'Máximo rendimiento & escala',
    89900,
    15,
    0,
    90000,
    25,
    9999,
    6,
    FALSE,
    3,
    '["Más de 200 productos en catálogo", "Todo lo del Plan Starter incluido", "Checkout en línea y pasarelas (Wompi, PSE, Nequi)", "Conexión de Dominio Propio (.com / .co)", "Soporte prioritario 7 días + Asesor VIP 24/7"]'::jsonb
)
ON CONFLICT (id) DO NOTHING;

-- 2. ASESORAS COMERCIALES
CREATE TABLE IF NOT EXISTS public.advisors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    whatsapp TEXT NOT NULL,
    document_id TEXT,
    password_hash TEXT NOT NULL,
    referral_code TEXT UNIQUE NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'PENDING', 'SUSPENDED')),
    bank_name TEXT,
    account_type TEXT,
    account_number TEXT,
    account_holder_name TEXT,
    account_holder_doc TEXT,
    monthly_goal_cop NUMERIC(14, 2) NOT NULL DEFAULT 500000,
    reset_token TEXT,
    reset_token_expires_at TIMESTAMP WITH TIME ZONE,
    created_by TEXT DEFAULT 'MASTER_ADMIN',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.advisors
    ADD COLUMN IF NOT EXISTS reset_token TEXT,
    ADD COLUMN IF NOT EXISTS reset_token_expires_at TIMESTAMP WITH TIME ZONE;

-- 3. EXTENSIÓN DE TENANTS PARA VÍNCULO PERMANENTE CON ASESORA Y FACTURACIÓN
ALTER TABLE public.tenants
    DROP CONSTRAINT IF EXISTS tenants_plan_check;

ALTER TABLE public.tenants
    ADD CONSTRAINT tenants_plan_check CHECK (plan IN ('FREE_TRIAL', 'BASIC', 'STARTER', 'PRO', 'ENTERPRISE'));

ALTER TABLE public.tenants
    ADD COLUMN IF NOT EXISTS advisor_id UUID REFERENCES public.advisors(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS advisor_code TEXT,
    ADD COLUMN IF NOT EXISTS owner_name TEXT,
    ADD COLUMN IF NOT EXISTS owner_email TEXT,
    ADD COLUMN IF NOT EXISTS selected_theme TEXT,
    ADD COLUMN IF NOT EXISTS billing_cycle TEXT NOT NULL DEFAULT 'MONTHLY' CHECK (billing_cycle IN ('MONTHLY', 'BIMONTHLY', 'ANNUAL')),
    ADD COLUMN IF NOT EXISTS plan_price_paid NUMERIC(14, 2) NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS trial_ends_at TIMESTAMP WITH TIME ZONE,
    ADD COLUMN IF NOT EXISTS plan_expires_at TIMESTAMP WITH TIME ZONE,
    ADD COLUMN IF NOT EXISTS last_payment_at TIMESTAMP WITH TIME ZONE;

-- 4. TRANSFERENCIAS / PAGOS A ASESORAS (CON COMPROBANTE)
CREATE TABLE IF NOT EXISTS public.advisor_payouts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    advisor_id UUID NOT NULL REFERENCES public.advisors(id) ON DELETE CASCADE,
    amount_cop NUMERIC(14, 2) NOT NULL DEFAULT 0,
    licenses_count INT NOT NULL DEFAULT 0,
    bank_name TEXT,
    account_type TEXT,
    account_number TEXT,
    account_holder_name TEXT,
    reference_code TEXT,
    receipt_url TEXT,
    receipt_filename TEXT,
    status TEXT NOT NULL DEFAULT 'COMPLETED' CHECK (status IN ('PROCESSING', 'COMPLETED', 'FAILED')),
    notes TEXT,
    paid_by TEXT DEFAULT 'Otto Donado',
    paid_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. LEDGER DE COMISIONES RECURRENTES (VENTA, CAMBIO DE PLAN, RENOVACIÓN)
CREATE TABLE IF NOT EXISTS public.advisor_commissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    advisor_id UUID NOT NULL REFERENCES public.advisors(id) ON DELETE CASCADE,
    tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
    tenant_name TEXT,
    tenant_slug TEXT,
    owner_name TEXT,
    owner_whatsapp TEXT,
    owner_email TEXT,
    event_type TEXT NOT NULL CHECK (event_type IN ('NEW_SUBSCRIPTION', 'RENEWAL', 'UPGRADE', 'DOWNGRADE')),
    previous_plan TEXT,
    plan_id TEXT NOT NULL,
    billing_cycle TEXT NOT NULL DEFAULT 'MONTHLY' CHECK (billing_cycle IN ('MONTHLY', 'BIMONTHLY', 'ANNUAL')),
    gross_amount_cop NUMERIC(14, 2) NOT NULL DEFAULT 0,
    commission_pct NUMERIC(5, 2) NOT NULL DEFAULT 20,
    commission_amount_cop NUMERIC(14, 2) NOT NULL DEFAULT 0,
    period_month TEXT NOT NULL,                          -- Formato 'YYYY-MM'
    status TEXT NOT NULL DEFAULT 'AVAILABLE' CHECK (status IN ('PENDING', 'AVAILABLE', 'PAID', 'CANCELLED')),
    payout_id UUID REFERENCES public.advisor_payouts(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. ÍNDICES DE RENDIMIENTO
CREATE INDEX IF NOT EXISTS idx_tenants_advisor ON public.tenants(advisor_id);
CREATE INDEX IF NOT EXISTS idx_advisors_code ON public.advisors(referral_code);
CREATE INDEX IF NOT EXISTS idx_commissions_advisor_period ON public.advisor_commissions(advisor_id, period_month);
CREATE INDEX IF NOT EXISTS idx_commissions_status ON public.advisor_commissions(status);
CREATE INDEX IF NOT EXISTS idx_payouts_advisor ON public.advisor_payouts(advisor_id);

-- 7. SEGURIDAD RLS COMPATIBLE CON PORTAL ZEPLY
ALTER TABLE public.platform_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advisors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advisor_commissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advisor_payouts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read platform plans" ON public.platform_plans;
CREATE POLICY "Public read platform plans" ON public.platform_plans FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "Manage platform plans" ON public.platform_plans;
CREATE POLICY "Manage platform plans" ON public.platform_plans FOR ALL USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Advisors portal access" ON public.advisors;
CREATE POLICY "Advisors portal access" ON public.advisors FOR ALL USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Commissions ledger access" ON public.advisor_commissions;
CREATE POLICY "Commissions ledger access" ON public.advisor_commissions FOR ALL USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Payouts ledger access" ON public.advisor_payouts;
CREATE POLICY "Payouts ledger access" ON public.advisor_payouts FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- Políticas en tenants para registro, renovación y vínculo de asesora directo con DB
DROP POLICY IF EXISTS "Public can insert tenants" ON public.tenants;
CREATE POLICY "Public can insert tenants" ON public.tenants FOR INSERT WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Portal can update tenants" ON public.tenants;
CREATE POLICY "Portal can update tenants" ON public.tenants FOR UPDATE USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Platform can view all tenants" ON public.tenants;
CREATE POLICY "Platform can view all tenants" ON public.tenants FOR SELECT USING (TRUE);

-- 8. BUCKET DE STORAGE PARA COMPROBANTES DE TRANSFERENCIA
INSERT INTO storage.buckets (id, name, public)
VALUES ('payout-receipts', 'payout-receipts', TRUE)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read payout receipts" ON storage.objects;
CREATE POLICY "Public read payout receipts"
ON storage.objects FOR SELECT
USING (bucket_id = 'payout-receipts');

DROP POLICY IF EXISTS "Upload payout receipts" ON storage.objects;
CREATE POLICY "Upload payout receipts"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'payout-receipts');
