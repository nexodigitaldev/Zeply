import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Sparkles,
  Rocket,
  ShoppingBag,
  Globe,
  Check,
  Eye,
  EyeOff
} from 'lucide-react';
import ZeplyLogo from '../components/ZeplyLogo';
import { WhatsAppIcon } from '../components/landing/theme';
import { supabase } from '../lib/supabase';
import {
  captureReferralCode,
  lookupAdvisorByCode,
  processTenantSubscriptionEvent,
} from '../lib/advisorService';
import { DEFAULT_PLATFORM_PLANS, calculatePlanPricing, fetchPlatformPlans, formatCOP } from '../lib/plansCatalog';
import { DEFAULT_PLATFORM_SETTINGS, fetchPlatformSettings } from '../lib/platformSettings';

const COUNTRY_OPTIONS = [
  { code: 'CO', name: 'Colombia 🇨🇴', country: 'Colombia', currency: 'COP', symbol: '$', prefix: '+57' },
  { code: 'MX', name: 'México 🇲🇽', country: 'México', currency: 'MXN', symbol: '$', prefix: '+52' },
  { code: 'CL', name: 'Chile 🇨🇱', country: 'Chile', currency: 'CLP', symbol: '$', prefix: '+56' },
  { code: 'PE', name: 'Perú 🇵🇪', country: 'Perú', currency: 'PEN', symbol: 'S/', prefix: '+51' },
  { code: 'AR', name: 'Argentina 🇦🇷', country: 'Argentina', currency: 'ARS', symbol: '$', prefix: '+54' },
  { code: 'ES', name: 'España 🇪🇸', country: 'España', currency: 'EUR', symbol: '€', prefix: '+34' },
  { code: 'US', name: 'Estados Unidos 🇺🇸', country: 'Estados Unidos', currency: 'USD', symbol: '$', prefix: '+1' },
  { code: 'EC', name: 'Ecuador 🇪🇨', country: 'Ecuador', currency: 'USD', symbol: '$', prefix: '+593' },
  { code: 'PA', name: 'Panamá 🇵🇦', country: 'Panamá', currency: 'USD', symbol: '$', prefix: '+507' },
  { code: 'CR', name: 'Costa Rica 🇨🇷', country: 'Costa Rica', currency: 'CRC', symbol: '₡', prefix: '+506' },
  { code: 'DO', name: 'República Dominicana 🇩🇴', country: 'República Dominicana', currency: 'DOP', symbol: 'RD$', prefix: '+1' },
  { code: 'UY', name: 'Uruguay 🇺🇾', country: 'Uruguay', currency: 'UYU', symbol: '$', prefix: '+598' },
  { code: 'GT', name: 'Guatemala 🇬🇹', country: 'Guatemala', currency: 'GTQ', symbol: 'Q', prefix: '+502' }
];

export default function ClientRegister() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const planParam = searchParams.get('plan') || 'STARTER';
  const cicloParam = searchParams.get('ciclo') || 'MONTHLY';
  const refParam = searchParams.get('ref') || searchParams.get('asesora') || '';

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [linkedAdvisor, setLinkedAdvisor] = useState(null);
  const [startMode, setStartMode] = useState(cicloParam !== 'MONTHLY' ? 'PAID' : 'TRIAL');
  const [billingCycle, setBillingCycle] = useState(cicloParam);
  const [plansCatalog, setPlansCatalog] = useState(DEFAULT_PLATFORM_PLANS);
  const [trialDays, setTrialDays] = useState(DEFAULT_PLATFORM_SETTINGS.trialDays);

  useEffect(() => {
    const code = refParam ? refParam.trim().toUpperCase() : captureReferralCode();
    if (code) {
      localStorage.setItem('zeply_referral_code', code);
      lookupAdvisorByCode(code).then(({ advisor }) => {
        if (advisor) setLinkedAdvisor(advisor);
      });
    }
    fetchPlatformPlans().then(({ plans }) => {
      if (plans?.length) setPlansCatalog(plans);
    });
    // Días de prueba definidos por el maestro en Configuración (Supabase).
    // Si la tabla aún no existe, quedan los 7 días por defecto.
    fetchPlatformSettings().then(({ settings }) => {
      if (settings?.trialDays) setTrialDays(settings.trialDays);
    });
  }, [refParam]);

  // Form State Inicial con País y Moneda Automática
  const [formData, setFormData] = useState({
    storeName: '',
    niche: 'ropa',
    countryCode: 'CO',
    country: 'Colombia',
    currency: 'COP',
    currencySymbol: '$',
    country_code: '+57',
    ownerName: '',
    email: '',
    password: '',
    whatsapp: '',
    plan: planParam,
  });

  const handleCountryChange = (cCode) => {
    const found = COUNTRY_OPTIONS.find((c) => c.code === cCode) || COUNTRY_OPTIONS[0];
    setFormData((prev) => ({
      ...prev,
      countryCode: found.code,
      country: found.country,
      currency: found.currency,
      currencySymbol: found.symbol,
      country_code: found.prefix
    }));
  };

  // Estado del Onboarding Modal tipo Tiendanube
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [selectedChannels, setSelectedChannels] = useState(['online']);
  const [selectedCurrentSelling, setSelectedCurrentSelling] = useState(['starting']);
  const [selectedProductType, setSelectedProductType] = useState(['physical']);
  const [launchProgress, setLaunchProgress] = useState(0);

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!formData.storeName || !formData.email || !formData.password) {
      setErrorMsg('Por favor completa todos los campos obligatorios.');
      return;
    }
    setErrorMsg('');
    setShowOnboarding(true);
    setOnboardingStep(1);
  };

  const handleFinishOnboarding = async () => {
    setLoading(true);
    setOnboardingStep(4); // Animación de despegue

    // Simular progreso de lanzamiento de 0 a 100%
    let p = 0;
    const interval = setInterval(() => {
      p += 20;
      setLaunchProgress(p);
      if (p >= 100) {
        clearInterval(interval);
      }
    }, 250);

    const slug = formData.storeName
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '') || `tienda-${Date.now()}`;

    const selectedNiche = formData.niche || 'ropa';

    let defaultTheme = 'toluca';
    if (selectedNiche === 'joyeria') defaultTheme = 'jewelry-luxury';
    if (selectedNiche === 'ropa' || selectedNiche === 'calzado') defaultTheme = 'clothing-and-shoes';
    if (selectedNiche === 'perfumeria' || selectedNiche === 'perfumes') defaultTheme = 'fragrance-noir';

    const isImmediatePaid = startMode === 'PAID';
    const effectivePlan = isImmediatePaid ? (formData.plan === 'FREE_TRIAL' ? 'STARTER' : formData.plan) : 'FREE_TRIAL';
    const selectedPlanObj = plansCatalog.find((p) => p.id === effectivePlan);
    const pricingSummary = isImmediatePaid && selectedPlanObj ? calculatePlanPricing(selectedPlanObj, billingCycle) : { totalCOP: 0 };

    const newTenant = {
      name: formData.storeName,
      slug: slug,
      niche: selectedNiche,
      selected_theme: defaultTheme,
      country: formData.country || 'Colombia',
      country_code: formData.country_code || '+57',
      whatsapp: formData.whatsapp || '573124567890',
      currency: formData.currency || 'COP',
      currency_symbol: formData.currencySymbol || '$',
      primary_color: '#0647E8',
      status: isImmediatePaid ? 'ACTIVE' : 'TRIAL',
      plan: effectivePlan,
      advisor_id: linkedAdvisor?.id || null,
      advisor_code: linkedAdvisor?.referral_code || null,
      owner_name: formData.ownerName || formData.storeName,
      owner_email: formData.email,
      billing_cycle: billingCycle,
      plan_price_paid: pricingSummary.totalCOP || 0,
      trial_ends_at: new Date(Date.now() + trialDays * 86400000).toISOString(),
      catalog_title: `Catálogo Oficial • ${formData.storeName}`,
      catalog_description: 'Haz tu pedido directo con envío nacional y pago contraentrega en WhatsApp.',
    };

    let tenantId = `tenant-${Date.now()}`;
    let createdTenantRow = null;

    try {
      const { data: dbData, error: insertErr } = await supabase
        .from('tenants')
        .insert([newTenant])
        .select()
        .single();

      if (dbData) {
        tenantId = dbData.id;
        createdTenantRow = dbData;
      } else if (insertErr) {
        const legacyTenant = {
          name: newTenant.name,
          slug: newTenant.slug,
          niche: newTenant.niche,
          country: newTenant.country,
          country_code: newTenant.country_code,
          whatsapp: newTenant.whatsapp,
          currency: newTenant.currency,
          currency_symbol: newTenant.currency_symbol,
          primary_color: newTenant.primary_color,
          status: newTenant.status,
          plan: newTenant.plan,
          catalog_title: newTenant.catalog_title,
          catalog_description: newTenant.catalog_description,
        };
        const { data: fallbackRow } = await supabase.from('tenants').insert([legacyTenant]).select().single();
        if (fallbackRow) {
          tenantId = fallbackRow.id;
          createdTenantRow = fallbackRow;
        }
      }
    } catch (err) {
      console.warn('Registro fallback local', err);
    }

    if (isImmediatePaid && createdTenantRow && linkedAdvisor?.id) {
      await processTenantSubscriptionEvent({
        tenant: createdTenantRow,
        newPlanId: effectivePlan,
        billingCycle,
        eventTypeOverride: 'NEW_SUBSCRIPTION',
      });
    }

    const clientSession = {
      id: tenantId,
      ...newTenant,
      ownerName: formData.ownerName || formData.storeName,
      email: formData.email,
      channels: selectedChannels,
      sellingStage: selectedCurrentSelling,
      productType: selectedProductType,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem('zeply_client_session', JSON.stringify(clientSession));

    // Crear productos de muestra para el catálogo de la tienda según el nicho elegido
    let defaultProducts = [];
    if (selectedNiche === 'calzado') {
      defaultProducts = [
        {
          id: `p-${Date.now()}-1`,
          tenant_id: tenantId,
          name: 'Sneakers Retro Classic Street 90s',
          price: 320000,
          compare_at_price: 390000,
          stock: 25,
          sku: 'SNK-01',
          category: 'Sneakers Urbanos',
          image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
          variations: ['38', '39', '40', '41', '42'],
          is_active: true,
        },
        {
          id: `p-${Date.now()}-2`,
          tenant_id: tenantId,
          name: 'Botines Chelsea Cuero Nobuk',
          price: 285000,
          compare_at_price: 350000,
          stock: 15,
          sku: 'BOT-02',
          category: 'Botas de Cuero',
          image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&auto=format&fit=crop&q=80',
          variations: ['39', '40', '41', '42'],
          is_active: true,
        },
        {
          id: `p-${Date.now()}-3`,
          tenant_id: tenantId,
          name: 'Tenis Running Ultralight Pro',
          price: 215000,
          compare_at_price: 260000,
          stock: 30,
          sku: 'RUN-03',
          category: 'Calzado Deportivo',
          image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80',
          variations: ['37', '38', '39', '40', '41'],
          is_active: true,
        },
      ];
    } else if (selectedNiche === 'joyeria') {
      defaultProducts = [
        {
          id: `p-${Date.now()}-1`,
          tenant_id: tenantId,
          name: 'Anillo Solitario Oro 18K & Circonia Suiza',
          price: 289000,
          compare_at_price: 350000,
          stock: 14,
          sku: 'ANI-01',
          category: 'Anillos Solitarios',
          image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
          variations: ['Talla 6', 'Talla 7', 'Talla 8'],
          is_active: true,
        },
        {
          id: `p-${Date.now()}-2`,
          tenant_id: tenantId,
          name: 'Cadena Tejido Cubano Plata Ley 925',
          price: 195000,
          compare_at_price: 240000,
          stock: 18,
          sku: 'CAD-02',
          category: 'Cadenas & Dijes',
          image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
          variations: ['Cadena 50cm', 'Cadena 55cm'],
          is_active: true,
        },
        {
          id: `p-${Date.now()}-3`,
          tenant_id: tenantId,
          name: 'Pulsera Tennis Baño de Oro Rosa',
          price: 165000,
          compare_at_price: 210000,
          stock: 20,
          sku: 'PUL-03',
          category: 'Pulseras Tennis',
          image: 'https://images.unsplash.com/photo-1611591475819-79b7b9148d52?w=600&auto=format&fit=crop&q=80',
          variations: ['Única Ajustable'],
          is_active: true,
        },
      ];
    } else if (selectedNiche === 'relojes') {
      defaultProducts = [
        {
          id: `p-${Date.now()}-1`,
          tenant_id: tenantId,
          name: 'Reloj Cronógrafo Signature Black Edition',
          price: 420000,
          compare_at_price: 490000,
          stock: 10,
          sku: 'REL-01',
          category: 'Cronógrafos Automáticos',
          image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80',
          variations: ['Negro Mate', 'Plata Acero'],
          is_active: true,
        },
        {
          id: `p-${Date.now()}-2`,
          tenant_id: tenantId,
          name: 'Reloj Clásico Correa Cuero Genuino',
          price: 310000,
          compare_at_price: 380000,
          stock: 16,
          sku: 'REL-02',
          category: 'Relojes de Lujo',
          image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80',
          variations: ['Cuero Café', 'Cuero Negro'],
          is_active: true,
        },
      ];
    } else if (selectedNiche === 'perfumeria') {
      defaultProducts = [
        {
          id: `p-${Date.now()}-1`,
          tenant_id: tenantId,
          name: 'Eau de Parfum Amber & Wood 100ml',
          price: 280000,
          compare_at_price: 340000,
          stock: 20,
          sku: 'PER-01',
          category: 'Perfumes Masculinos',
          image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format&fit=crop&q=80',
          variations: ['100 ml', '50 ml'],
          is_active: true,
        },
        {
          id: `p-${Date.now()}-2`,
          tenant_id: tenantId,
          name: 'Fragancia Floral Velvet Rose 100ml',
          price: 260000,
          compare_at_price: 310000,
          stock: 22,
          sku: 'PER-02',
          category: 'Fragancias Femeninas',
          image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=80',
          variations: ['100 ml'],
          is_active: true,
        },
      ];
    } else if (selectedNiche === 'celulares') {
      defaultProducts = [
        {
          id: `p-${Date.now()}-1`,
          tenant_id: tenantId,
          name: 'iPhone 15 Pro 128GB Titanio Natural',
          price: 4350000,
          compare_at_price: 4800000,
          stock: 8,
          sku: 'CEL-01',
          category: 'iPhones Libres',
          image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
          variations: ['128 GB', '256 GB'],
          is_active: true,
        },
        {
          id: `p-${Date.now()}-2`,
          tenant_id: tenantId,
          name: 'Audífonos Inalámbricos Pro Noise Cancelling',
          price: 390000,
          compare_at_price: 460000,
          stock: 18,
          sku: 'AUD-02',
          category: 'AirPods & Audífonos',
          image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
          variations: ['Blanco', 'Negro'],
          is_active: true,
        },
      ];
    } else {
      // Por defecto: ropa / moda
      defaultProducts = [
        {
          id: `p-${Date.now()}-1`,
          tenant_id: tenantId,
          name: 'Chaqueta Bomber Aviator Cuero Genuino',
          price: 295000,
          compare_at_price: 360000,
          stock: 18,
          sku: 'BCM-01',
          category: 'Chaquetas & Abrigos',
          image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
          variations: ['Negro', 'Café'],
          is_active: true,
        },
        {
          id: `p-${Date.now()}-2`,
          tenant_id: tenantId,
          name: 'Vestido Midi Silk Floral Garden',
          price: 189000,
          compare_at_price: 250000,
          stock: 12,
          sku: 'VES-02',
          category: 'Vestidos',
          image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80',
          variations: ['Rojo Carmesí', 'Blanco'],
          is_active: true,
        },
        {
          id: `p-${Date.now()}-3`,
          tenant_id: tenantId,
          name: 'Camisa Oversize Algodón Pima',
          price: 125000,
          compare_at_price: 160000,
          stock: 30,
          sku: 'CAM-03',
          category: 'Camisas',
          image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop&q=80',
          variations: ['Beige', 'Blanco'],
          is_active: true,
        },
      ];
    }

    localStorage.setItem(`zeply_store_products_${slug}`, JSON.stringify(defaultProducts));

    setTimeout(() => {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      navigate('/portal/dashboard');
    }, 1800);
  };

  // Vista previa visual del enlace de la tienda (no cambia la lógica ni los campos enviados)
  const storeSlugPreview = formData.storeName
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return (
    <div
      style={{
        height: '100dvh',
        maxHeight: '100dvh',
        display: 'flex',
        backgroundColor: '#F7F9FC',
        fontFamily: "'Inter', system-ui, sans-serif",
        overflow: 'hidden',
      }}
    >
      {/* ============================================================== */}
      {/* COLUMNA IZQUIERDA: FORMULARIO ELEGANTE ESTILO TIENDANUBE       */}
      {/* ============================================================== */}
      <div
        className="zeply-auth-form-col"
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px 28px',
          height: '100dvh',
          boxSizing: 'border-box',
          overflowY: 'auto',
        }}
      >
        <div style={{ width: '100%', maxWidth: '440px' }}>
          {/* Logo Zeply grande tinta (móvil; en escritorio va blanco en el panel) */}
          <div className="zeply-auth-mobile-logo" style={{ justifyContent: 'flex-start', marginBottom: '14px' }}>
            <Link to="/" aria-label="Zeply, ir al inicio" style={{ display: 'inline-flex', textDecoration: 'none' }}>
              <ZeplyLogo height={42} light={false} className="zeply-logo-word" />
            </Link>
          </div>

          <div className="zeply-auth-head" style={{ marginBottom: '12px' }}>
            <h1
              className="zeply-auth-title"
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                fontSize: '1.65rem',
                fontWeight: 800,
                color: '#07111F',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                margin: '0 0 4px',
              }}
            >
              Crea tu tienda gratis
            </h1>
            <p className="zeply-auth-subtitle" style={{ fontSize: '0.85rem', color: '#4A5A70', margin: '0 0 10px', lineHeight: 1.4 }}>
              Tu catálogo en un enlace para vender por WhatsApp y en línea, según tu plan.
            </p>

            {/* Microcopy de prueba gratis */}
            <div
              className="zeply-auth-badge"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#EAF7F2',
                border: '1px solid #BFE9DB',
                padding: '6px 12px',
                borderRadius: '999px',
                marginBottom: '4px',
              }}
            >
              <Sparkles size={14} color="#0B7A5C" />
              <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#0B7A5C' }}>
                {trialDays} días gratis · Sin tarjeta · 0% comisión
              </span>
            </div>
          </div>

          {errorMsg && (
            <div
              style={{
                padding: '8px 12px',
                borderRadius: '8px',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#dc2626',
                fontSize: '0.78rem',
                marginBottom: '10px',
              }}
            >
              {errorMsg}
            </div>
          )}

          {linkedAdvisor && (
            <div
              style={{
                padding: '8px 12px',
                borderRadius: '10px',
                backgroundColor: '#EAF0FE',
                border: '1px solid #C9D6EA',
                color: '#0647E8',
                fontSize: '0.76rem',
                fontWeight: 700,
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <span>Asesora asignada: <strong>{linkedAdvisor.full_name}</strong></span>
              <span style={{ backgroundColor: '#ffffff', padding: '2px 7px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 800 }}>
                {linkedAdvisor.referral_code}
              </span>
            </div>
          )}

          {/* Formulario Tradicional Manual Compacto Sin Scroll */}
          <form onSubmit={handleRegisterSubmit} className="zeply-auth-form" style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label htmlFor="register-owner-name" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#07111F', display: 'block', marginBottom: '3px' }}>
                  Tu nombre completo *
                </label>
                <input
                  id="register-owner-name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Ej: Laura Méndez"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #E3EAF3', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label htmlFor="register-store-name" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#07111F', display: 'block', marginBottom: '3px' }}>
                  Nombre de tu tienda *
                </label>
                <input
                  id="register-store-name"
                  type="text"
                  autoComplete="organization"
                  required
                  placeholder="Ej: Aura Joyas"
                  value={formData.storeName}
                  onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #E3EAF3', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            {/* Vista previa del enlace de la tienda (solo visual) */}
            <div
              className="zeply-auth-slug"
              aria-live="polite"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                minHeight: '32px',
                padding: '6px 10px',
                borderRadius: '10px',
                border: '1px solid #E3EAF3',
                backgroundColor: '#ffffff',
                fontSize: '0.78rem',
                color: '#71829A',
                boxSizing: 'border-box',
              }}
            >
              <Globe size={14} color="#0647E8" style={{ flexShrink: 0 }} />
              {storeSlugPreview ? (
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Tu enlace:{' '}
                  <strong style={{ color: '#07111F', fontWeight: 800 }}>{storeSlugPreview}.zeply.app</strong>
                </span>
              ) : (
                <span>
                  Tu enlace: <strong style={{ color: '#71829A', fontWeight: 700 }}>tutienda.zeply.app</strong>
                </span>
              )}
            </div>

            <div>
              <label htmlFor="register-niche" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#07111F', display: 'block', marginBottom: '3px' }}>
                Nicho o Categoría principal de tu negocio *
              </label>
              <select
                id="register-niche"
                required
                value={formData.niche}
                onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1.5px solid #E3EAF3',
                  fontSize: '0.82rem',
                  outline: 'none',
                  backgroundColor: '#ffffff',
                  fontWeight: 600,
                  color: '#07111F',
                  boxSizing: 'border-box',
                  cursor: 'pointer',
                }}
              >
                <option value="ropa">Ropa, Moda & Streetwear</option>
                <option value="calzado">Calzado, Sneakers & Zapatos</option>
                <option value="joyeria">Joyería & Bisutería Fina</option>
                <option value="relojes">Relojería Fina & Cronógrafos</option>
                <option value="perfumeria">Perfumería, Belleza & Fragancias</option>
                <option value="celulares">Celulares, Tecnología & Audio</option>
                <option value="hogar">Hogar, Decoración & Muebles</option>
                <option value="default">Tienda General Multicategoría</option>
              </select>
            </div>

            {/* Selector de País con Autodetección de Moneda */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '8px' }}>
              <div>
                <label htmlFor="register-country" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#07111F', display: 'block', marginBottom: '3px' }}>
                  País de la tienda *
                </label>
                <select
                  id="register-country"
                  required
                  value={formData.countryCode}
                  onChange={(e) => handleCountryChange(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    border: '1.5px solid #E3EAF3',
                    fontSize: '0.8rem',
                    outline: 'none',
                    backgroundColor: '#ffffff',
                    fontWeight: 700,
                    color: '#07111F',
                    boxSizing: 'border-box',
                    cursor: 'pointer',
                  }}
                >
                  {COUNTRY_OPTIONS.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#07111F', display: 'block', marginBottom: '2px' }}>
                  Moneda automática
                </label>
                <div
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    border: '1.5px solid #E3EAF3',
                    backgroundColor: '#EAF0FE',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    color: '#0647E8',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxSizing: 'border-box'
                  }}
                  title="Detectada automáticamente según tu país. Puedes cambiarla cuando desees desde tu panel admin."
                >
                  <Check size={14} color="#16C79A" strokeWidth={3} />
                  <span>{formData.currency} ({formData.currencySymbol})</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
              <div>
                <label htmlFor="register-whatsapp" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#07111F', display: 'block', marginBottom: '3px' }}>
                  WhatsApp pedidos *
                </label>
                <input
                  id="register-whatsapp"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="312 456 7890"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #E3EAF3', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label htmlFor="register-password" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#07111F', display: 'block', marginBottom: '3px' }}>
                  Contraseña *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="register-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    placeholder="Mínimo 6 car."
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    style={{ width: '100%', padding: '8px 34px 8px 12px', borderRadius: '8px', border: '1.5px solid #E3EAF3', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'none', cursor: 'pointer', color: '#4A5A70', display: 'flex', alignItems: 'center', padding: '2px' }}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                    title={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="register-email" style={{ fontSize: '0.76rem', fontWeight: 700, color: '#07111F', display: 'block', marginBottom: '3px' }}>
                Correo electrónico *
              </label>
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                required
                placeholder="tu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #E3EAF3', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            {/* Selector de Inicio: Prueba Gratis 7 días vs Plan Activo */}
            <div className="zeply-auth-startmode" style={{ backgroundColor: '#ffffff', border: '1px solid #E3EAF3', borderRadius: '12px', padding: '9px 10px' }}>
              <div style={{ display: 'flex', gap: '6px', marginBottom: startMode === 'PAID' ? '8px' : '0' }}>
                <button
                  type="button"
                  onClick={() => setStartMode('TRIAL')}
                  style={{
                    flex: 1,
                    padding: '6px 8px',
                    borderRadius: '7px',
                    border: startMode === 'TRIAL' ? '1.5px solid #0B7A5C' : '1px solid #E3EAF3',
                    backgroundColor: startMode === 'TRIAL' ? '#EAF7F2' : '#ffffff',
                    color: startMode === 'TRIAL' ? '#0B7A5C' : '#4A5A70',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {trialDays} días Prueba Gratis
                </button>
                <button
                  type="button"
                  onClick={() => setStartMode('PAID')}
                  style={{
                    flex: 1,
                    padding: '6px 8px',
                    borderRadius: '7px',
                    border: startMode === 'PAID' ? '1.5px solid #0647E8' : '1px solid #E3EAF3',
                    backgroundColor: startMode === 'PAID' ? '#EAF0FE' : '#ffffff',
                    color: startMode === 'PAID' ? '#0647E8' : '#4A5A70',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  Activar Plan Hoy
                </button>
              </div>
              {startMode === 'PAID' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                  <select
                    value={formData.plan === 'FREE_TRIAL' ? 'STARTER' : formData.plan}
                    onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                    style={{ width: '100%', padding: '6px 8px', borderRadius: '7px', border: '1px solid #E3EAF3', fontSize: '0.74rem', fontWeight: 700, backgroundColor: '#ffffff' }}
                  >
                    {plansCatalog.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({formatCOP(p.priceCOP)}/mes)
                      </option>
                    ))}
                  </select>
                  <select
                    value={billingCycle}
                    onChange={(e) => setBillingCycle(e.target.value)}
                    style={{ width: '100%', padding: '6px 8px', borderRadius: '7px', border: '1px solid #E3EAF3', fontSize: '0.74rem', fontWeight: 700, backgroundColor: '#ffffff' }}
                  >
                    <option value="MONTHLY">Mensual</option>
                    <option value="BIMONTHLY">2 Meses (-10%/-15%)</option>
                    <option value="ANNUAL">Anual (Ahorro Pro VIP)</option>
                  </select>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="zeply-auth-primary"
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '10px',
                backgroundColor: '#0647E8',
                fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                color: '#ffffff',
                border: 'none',
                fontWeight: 800,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginTop: '4px',
                boxShadow: 'none',
              }}
            >
              <span>{startMode === 'PAID' ? 'Crear tienda y activar plan' : 'Crear mi tienda gratis'}</span>
              <ArrowRight size={15} />
            </button>
          </form>

          <p className="zeply-auth-terms" style={{ fontSize: '0.7rem', color: '#71829A', textAlign: 'center', marginTop: '10px', marginBottom: 0 }}>
            Al continuar, aceptas las políticas y términos de Zeply.
          </p>

          <div className="zeply-auth-switch" style={{ textAlign: 'center', marginTop: '14px', borderTop: '1px solid #E3EAF3', paddingTop: '10px' }}>
            <span style={{ fontSize: '0.8rem', color: '#4A5A70' }}>¿Ya tienes una tienda? </span>
            <Link to="/portal/login" style={{ fontSize: '0.8rem', color: '#0647E8', fontWeight: 800, textDecoration: 'none' }}>
              Accede ahora &gt;
            </Link>
          </div>
        </div>
      </div>

      {/* Panel tinta Zeply: logo grande blanco + tienda de ejemplo (solo escritorio) */}
      <div
        className="zeply-auth-panel"
        style={{
          flex: 1.05,
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#07111F',
          color: '#ffffff',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '32px 44px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ width: '100%', maxWidth: '440px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <Link to="/" aria-label="Zeply, ir al inicio" style={{ alignSelf: 'flex-start', textDecoration: 'none' }}>
            <ZeplyLogo height={42} light />
          </Link>

          <div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                fontSize: '1.7rem',
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                margin: 0,
              }}
            >
              Tu tienda lista para vender en línea y por WhatsApp.
            </h2>
            <p style={{ fontSize: '0.92rem', lineHeight: 1.5, color: '#C7D2E3', margin: '8px 0 0' }}>
              Crea tu catálogo en minutos, sin programar, y compártelo con un solo enlace.
            </p>
          </div>

          {/* Tienda de ejemplo */}
          <div
            aria-label="Ejemplo de tienda creada con Zeply"
            style={{
              backgroundColor: '#ffffff',
              color: '#07111F',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 18px 40px rgba(0, 0, 0, 0.28)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                padding: '13px 16px',
                borderBottom: '1px solid #EEF2F7',
              }}
            >
              <div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif", fontWeight: 800, fontSize: '0.98rem' }}>
                  Aura Joyas
                </div>
                <div style={{ fontSize: '0.78rem', color: '#71829A' }}>Joyería y bisutería</div>
              </div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#F1F5FA',
                  borderRadius: '999px',
                  padding: '5px 10px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                }}
              >
                <ShoppingBag size={14} /> Carrito · 1
              </span>
            </div>
            <img
              src="/landing/joyeria.svg"
              alt="Collar de perlas en foto de producto"
              style={{ width: '100%', height: 'clamp(165px, 27vh, 235px)', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '15px 16px 16px' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Collar de perlas Aura</div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  margin: '5px 0 2px',
                }}
              >
                $129.000 COP
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0B7A5C' }}>Envío a todo Colombia</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '13px' }}>
                <span
                  style={{
                    backgroundColor: '#0647E8',
                    color: '#ffffff',
                    textAlign: 'center',
                    fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    padding: '11px 8px',
                    borderRadius: '10px',
                  }}
                >
                  Comprar ahora
                </span>
                <span
                  style={{
                    backgroundColor: '#25D366',
                    color: '#06351B',
                    textAlign: 'center',
                    fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    padding: '11px 8px',
                    borderRadius: '10px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <WhatsAppIcon size={16} /> Pedir por WhatsApp
                </span>
              </div>
            </div>
          </div>

          <p style={{ fontSize: '0.78rem', color: '#93A5BC', margin: 0, textAlign: 'center' }}>
            Así se ve una tienda creada con Zeply.
          </p>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MODAL INTERACTIVO DE ONBOARDING (ESTILO EXACTO TIENDANUBE)     */}
      {/* ============================================================== */}
      {showOnboarding && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(7, 17, 31, 0.72)',
            padding: '16px',
          }}
        >
          <div
            className="zeply-auth-modal"
            style={{
              width: '100%',
              maxWidth: '640px',
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 18px 40px rgba(7, 17, 31, 0.18)',
              position: 'relative',
            }}
          >
            {/* Header del Modal */}
            <div className="zeply-auth-modal-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <ZeplyLogo height={28} light={false} />
              <button
                type="button"
                onClick={handleFinishOnboarding}
                style={{ border: 'none', background: 'none', color: '#0647E8', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}
              >
                Omitir
              </button>
            </div>

            {/* PASO 1: ¿Por dónde vas a vender? (Captura 9 Tiendanube) */}
            {onboardingStep === 1 && (
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#07111F', margin: '0 0 6px' }}>
                  ¿Por dónde vas a vender con Zeply?
                </h2>
                <p style={{ fontSize: '0.88rem', color: '#4A5A70', margin: '0 0 20px' }}>
                  Esto nos ayuda a personalizar tu experiencia.
                </p>

                <div className="zeply-auth-options" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                  {[
                    { id: 'online', title: 'Tienda en línea', desc: 'Impulsa tu marca y ofrece una experiencia de compra personalizada' },
                    { id: 'physical', title: 'Tienda física', desc: 'Vende en tu tienda física o registra ventas directas' },
                    { id: 'social', title: 'Redes sociales', desc: 'Vende por Instagram, Facebook, TikTok y WhatsApp' },
                    { id: 'marketplace', title: 'Marketplaces', desc: 'Potencia tus ventas en diversas plataformas' },
                  ].map((item) => {
                    const isSelected = selectedChannels.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className="zeply-auth-option"
                        onClick={() => {
                          if (isSelected) {
                            setSelectedChannels(selectedChannels.filter((c) => c !== item.id));
                          } else {
                            setSelectedChannels([...selectedChannels, item.id]);
                          }
                        }}
                        style={{
                          padding: '14px 18px',
                          borderRadius: '14px',
                          border: isSelected ? '2px solid #0647E8' : '1px solid #E3EAF3',
                          backgroundColor: isSelected ? '#EAF0FE' : '#ffffff',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <div
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '6px',
                            border: isSelected ? '2px solid #0647E8' : '2px solid #E3EAF3',
                            backgroundColor: isSelected ? '#0647E8' : '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#ffffff',
                            flexShrink: 0,
                          }}
                        >
                          {isSelected && <Check size={14} />}
                        </div>
                        <div>
                          <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#07111F' }}>{item.title}</div>
                          <div style={{ fontSize: '0.78rem', color: '#4A5A70' }}>{item.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Barra de progreso inferior */}
                <div style={{ width: '100%', height: '4px', backgroundColor: '#E3EAF3', borderRadius: '999px', marginBottom: '20px', overflow: 'hidden' }}>
                  <div style={{ width: '33%', height: '100%', backgroundColor: '#0647E8', borderRadius: '999px' }} />
                </div>

                <button
                  type="button"
                  onClick={() => setOnboardingStep(2)}
                  style={{
                    padding: '12px 28px',
                    borderRadius: '10px',
                    fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                    backgroundColor: '#0647E8',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span>Continuar</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            )}

            {/* PASO 2: ¿Ya estás vendiendo? (Captura 10 Tiendanube) */}
            {onboardingStep === 2 && (
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#07111F', margin: '0 0 6px' }}>
                  ¿Ya estás vendiendo?
                </h2>
                <p style={{ fontSize: '0.88rem', color: '#4A5A70', margin: '0 0 20px' }}>
                  Selecciona una o varias opciones que describan tu situación actual.
                </p>

                <div className="zeply-auth-options" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                  {[
                    { id: 'other_platform', title: 'Vendo por una tienda en línea en otra plataforma', sub: 'Ej.: Shopify, Jumpseller, Wix' },
                    { id: 'social_selling', title: 'Vendo por redes sociales', sub: 'Ej.: Instagram, Facebook, TikTok, WhatsApp' },
                    { id: 'pos_physical', title: 'Vendo en una tienda física o presencialmente', sub: 'Ej.: Siigo POS, Alegra POS' },
                    { id: 'marketplaces', title: 'Vendo por marketplaces', sub: 'Ej.: Mercado Libre, Facebook Marketplace' },
                    { id: 'starting', title: 'Todavía no vendo, estoy empezando', sub: 'Configuraremos todo desde cero paso a paso' },
                  ].map((opt) => {
                    const isSelected = selectedCurrentSelling.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        className="zeply-auth-option"
                        onClick={() => {
                          if (opt.id === 'starting') {
                            setSelectedCurrentSelling(['starting']);
                          } else {
                            const withoutStarting = selectedCurrentSelling.filter((id) => id !== 'starting');
                            if (withoutStarting.includes(opt.id)) {
                              const remaining = withoutStarting.filter((id) => id !== opt.id);
                              setSelectedCurrentSelling(remaining.length > 0 ? remaining : ['starting']);
                            } else {
                              setSelectedCurrentSelling([...withoutStarting, opt.id]);
                            }
                          }
                        }}
                        style={{
                          padding: '14px 18px',
                          borderRadius: '14px',
                          border: isSelected ? '2px solid #0647E8' : '1px solid #E3EAF3',
                          backgroundColor: isSelected ? '#EAF0FE' : '#ffffff',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <div
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '6px',
                            border: isSelected ? '2px solid #0647E8' : '2px solid #E3EAF3',
                            backgroundColor: isSelected ? '#0647E8' : '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#ffffff',
                            flexShrink: 0,
                            transition: 'all 0.15s ease',
                          }}
                        >
                          {isSelected && <Check size={14} />}
                        </div>
                        <div>
                          <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#07111F' }}>{opt.title}</div>
                          <div style={{ fontSize: '0.78rem', color: '#4A5A70' }}>{opt.sub}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Barra de progreso inferior */}
                <div style={{ width: '100%', height: '4px', backgroundColor: '#E3EAF3', borderRadius: '999px', marginBottom: '20px', overflow: 'hidden' }}>
                  <div style={{ width: '66%', height: '100%', backgroundColor: '#0647E8', borderRadius: '999px' }} />
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setOnboardingStep(1)}
                    style={{ padding: '12px 20px', borderRadius: '10px', border: '1px solid #E3EAF3', backgroundColor: '#fff', color: '#4A5A70', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Atrás
                  </button>
                  <button
                    type="button"
                    onClick={() => setOnboardingStep(3)}
                    style={{
                      padding: '12px 28px',
                      borderRadius: '999px',
                      backgroundColor: '#0647E8',
                      color: '#ffffff',
                      border: 'none',
                      fontWeight: 800,
                      fontSize: '0.92rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span>Continuar</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 3: ¿Qué tipo de productos vendes? */}
            {onboardingStep === 3 && (
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#07111F', margin: '0 0 6px' }}>
                  ¿Qué tipo de productos vas a vender?
                </h2>
                <p style={{ fontSize: '0.88rem', color: '#4A5A70', margin: '0 0 20px' }}>
                  Puedes seleccionar varias opciones (físicos, dropshipping, etc.).
                </p>

                <div className="zeply-auth-options" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '28px' }}>
                  {[
                    { id: 'physical', title: 'Productos Físicos', desc: 'Ropa, calzado, joyas, tecnología, accesorios' },
                    { id: 'dropshipping', title: 'Terceros / Dropshipping', desc: 'Despacho con bodegas aliadas o proveedores' },
                    { id: 'digital', title: 'Productos Digitales', desc: 'Cursos, ebooks, archivos descargables' },
                    { id: 'services', title: 'Servicios & Citas', desc: 'Asesorías, reservas, tratamientos' },
                  ].map((p) => {
                    const isSelected = selectedProductType.includes(p.id);
                    return (
                      <div
                        key={p.id}
                        className="zeply-auth-option"
                        onClick={() => {
                          if (selectedProductType.includes(p.id)) {
                            if (selectedProductType.length > 1) {
                              setSelectedProductType(selectedProductType.filter((x) => x !== p.id));
                            }
                          } else {
                            setSelectedProductType([...selectedProductType, p.id]);
                          }
                        }}
                        style={{
                          padding: '16px',
                          borderRadius: '14px',
                          border: isSelected ? '2px solid #0647E8' : '1px solid #E3EAF3',
                          backgroundColor: isSelected ? '#EAF0FE' : '#ffffff',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#07111F' }}>
                              {p.title}
                            </div>
                            <div
                              style={{
                                width: '18px',
                                height: '18px',
                                borderRadius: '5px',
                                border: isSelected ? '2px solid #0647E8' : '2px solid #E3EAF3',
                                backgroundColor: isSelected ? '#0647E8' : '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#ffffff',
                                flexShrink: 0,
                              }}
                            >
                              {isSelected && <Check size={12} />}
                            </div>
                          </div>
                          <div style={{ fontSize: '0.76rem', color: '#4A5A70' }}>{p.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Barra de progreso inferior */}
                <div style={{ width: '100%', height: '4px', backgroundColor: '#E3EAF3', borderRadius: '999px', marginBottom: '20px', overflow: 'hidden' }}>
                  <div style={{ width: '90%', height: '100%', backgroundColor: '#0647E8', borderRadius: '999px' }} />
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setOnboardingStep(2)}
                    style={{ padding: '12px 20px', borderRadius: '10px', border: '1px solid #E3EAF3', backgroundColor: '#fff', color: '#4A5A70', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Atrás
                  </button>
                  <button
                    type="button"
                    onClick={handleFinishOnboarding}
                    style={{
                      padding: '12px 28px',
                      borderRadius: '999px',
                      backgroundColor: '#0647E8',
                      color: '#ffffff',
                      border: 'none',
                      fontWeight: 800,
                      fontSize: '0.92rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: 'none',
                    }}
                  >
                    <span>Ingresar a tu tienda</span>
                    <Rocket size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 4: Pantalla de Animación de Despegue (Todo listo para que tu marca despegue) */}
            {onboardingStep === 4 && (
              <div style={{ textAlign: 'center', padding: '30px 10px' }}>
                <div
                  style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '50%',
                    backgroundColor: '#EAF0FE',
                    color: '#0647E8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                    boxShadow: 'none',
                  }}
                >
                  <Rocket size={34} style={{ transform: 'rotate(-45deg)' }} />
                </div>

                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#07111F', margin: '0 0 8px' }}>
                  ¡Todo listo para que tu marca despegue!
                </h2>
                <p style={{ fontSize: '0.92rem', color: '#4A5A70', margin: '0 auto 24px', maxWidth: '420px' }}>
                  Estamos preparando tu catálogo, configuración de WhatsApp y transportadoras aliadas...
                </p>

                {/* Barra de Carga */}
                <div style={{ width: '100%', maxWidth: '380px', height: '8px', backgroundColor: '#E3EAF3', borderRadius: '999px', margin: '0 auto 10px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${launchProgress}%`,
                      height: '100%',
                      backgroundColor: '#0647E8',
                      borderRadius: '999px',
                      transition: 'width 0.25s ease',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0647E8' }}>
                  {launchProgress}% Completado
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        .zeply-auth-panel { display: none; }
        .zeply-auth-mobile-logo { display: flex; }
        .zeply-auth-form input,
        .zeply-auth-form select {
          border: 1px solid #E3EAF3 !important;
          border-radius: 10px !important;
          background-color: #ffffff;
          color: #07111F;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .zeply-auth-form input:focus,
        .zeply-auth-form select:focus {
          border-color: #0647E8 !important;
          box-shadow: 0 0 0 3px rgba(6, 71, 232, 0.14);
          outline: none;
        }
        .zeply-auth-modal h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
          letter-spacing: -0.02em;
        }
        @media (min-width: 900px) {
          .zeply-auth-panel { display: flex; }
          .zeply-auth-mobile-logo { display: none !important; }
        }
        @media (max-width: 899px) {
          .zeply-auth-form-col { padding: 16px 18px !important; }
        }
        @media (max-height: 780px) {
          .zeply-auth-mobile-logo { margin-bottom: 8px !important; }
          .zeply-auth-mobile-logo .zeply-logo-word { font-size: 32px !important; }
          .zeply-auth-head { margin-bottom: 10px !important; }
          .zeply-auth-title { font-size: 1.35rem !important; }
          .zeply-auth-subtitle { display: none; }
          .zeply-auth-form { gap: 6px !important; }
          .zeply-auth-form input,
          .zeply-auth-form select {
            padding-top: 6px !important;
            padding-bottom: 6px !important;
          }
          .zeply-auth-form-col { padding-top: 12px !important; padding-bottom: 12px !important; }
          .zeply-auth-badge { padding: 4px 10px !important; }
          .zeply-auth-slug { min-height: 28px !important; padding-top: 4px !important; padding-bottom: 4px !important; }
          .zeply-auth-startmode { padding: 7px 8px !important; }
          .zeply-auth-primary { padding-top: 10px !important; padding-bottom: 10px !important; }
          .zeply-auth-terms { margin-top: 6px !important; }
          .zeply-auth-switch { margin-top: 6px !important; padding-top: 7px !important; }
          .zeply-auth-head { margin-bottom: 8px !important; }
          .zeply-auth-badge { margin-bottom: 0 !important; }
          .zeply-auth-form label { margin-bottom: 2px !important; }
          .zeply-auth-modal { padding: 20px 18px !important; }
          .zeply-auth-modal h2 { font-size: 1.25rem !important; }
          .zeply-auth-modal-head { margin-bottom: 14px !important; }
          .zeply-auth-options { gap: 8px !important; margin-bottom: 16px !important; }
          .zeply-auth-option { padding: 10px 14px !important; }
        }
        @media (max-width: 640px) {
          .zeply-auth-modal {
            padding: 22px 18px !important;
            max-height: calc(100dvh - 24px);
            overflow-y: auto;
          }
        }
      `}</style>
    </div>
  );
}
