import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  Rocket,
  ShoppingBag,
  Globe,
  Share2,
  Building,
  Check,
  Eye,
  EyeOff
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import {
  captureReferralCode,
  lookupAdvisorByCode,
  processTenantSubscriptionEvent,
} from '../lib/advisorService';
import { DEFAULT_PLATFORM_PLANS, calculatePlanPricing, fetchPlatformPlans, formatCOP } from '../lib/plansCatalog';

const ENTREPRENEUR_PHOTOS = [
  {
    url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=80',
    title: 'Moda Femenina & Vestidos de Fiesta',
    brand: 'Aura Boutique • Medellín',
  },
  {
    url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1200&auto=format&fit=crop&q=80',
    title: 'Joyería Fina en Oro & Plata 925',
    brand: 'Lumière Joyas • Bogotá',
  },
  {
    url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&auto=format&fit=crop&q=80',
    title: 'Cosmética & Skincare Natural',
    brand: 'Élixir Botanicals • Cali',
  },
  {
    url: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&auto=format&fit=crop&q=80',
    title: 'Sneakers & Streetwear Urbano',
    brand: 'Urban Kicks • Barranquilla',
  },
  {
    url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&auto=format&fit=crop&q=80',
    title: 'Gafas de Sol & Accesorios de Lujo',
    brand: 'Optik Studio • Bucaramanga',
  },
  {
    url: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=1200&auto=format&fit=crop&q=80',
    title: 'Perfumería de Nicho & Fragancias',
    brand: 'Parfum Privé • Cartagena',
  },
  {
    url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1200&auto=format&fit=crop&q=80',
    title: 'Decoración & Velas Aromáticas',
    brand: 'Casa & Hogar • Manizales',
  },
  {
    url: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=1200&auto=format&fit=crop&q=80',
    title: 'Envíos Diarios a Toda Colombia',
    brand: 'Emprendedores Zeply • Pereira',
  },
];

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
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [linkedAdvisor, setLinkedAdvisor] = useState(null);
  const [startMode, setStartMode] = useState(cicloParam !== 'MONTHLY' ? 'PAID' : 'TRIAL');
  const [billingCycle, setBillingCycle] = useState(cicloParam);
  const [plansCatalog, setPlansCatalog] = useState(DEFAULT_PLATFORM_PLANS);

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
  }, [refParam]);

  useEffect(() => {
    const photoTimer = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % ENTREPRENEUR_PHOTOS.length);
    }, 4500);
    return () => clearInterval(photoTimer);
  }, []);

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
      primary_color: '#0050f0',
      status: isImmediatePaid ? 'ACTIVE' : 'TRIAL',
      plan: effectivePlan,
      advisor_id: linkedAdvisor?.id || null,
      advisor_code: linkedAdvisor?.referral_code || null,
      owner_name: formData.ownerName || formData.storeName,
      owner_email: formData.email,
      billing_cycle: billingCycle,
      plan_price_paid: pricingSummary.totalCOP || 0,
      trial_ends_at: new Date(Date.now() + 7 * 86400000).toISOString(),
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

  return (
    <div
      style={{
        height: '100vh',
        maxHeight: '100vh',
        display: 'flex',
        backgroundColor: '#ffffff',
        fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
        overflow: 'hidden',
      }}
    >
      {/* ============================================================== */}
      {/* COLUMNA IZQUIERDA: FORMULARIO ELEGANTE ESTILO TIENDANUBE       */}
      {/* ============================================================== */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '24px 32px',
          maxWidth: '540px',
          margin: '0 auto',
          height: '100vh',
          boxSizing: 'border-box',
          overflowY: 'auto',
        }}
      >
        <div style={{ width: '100%', maxWidth: '390px' }}>
          {/* Logo Zeply Centrado y Más Arriba */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
              }}
            >
              <img
                src="/zeply-logo.png"
                alt="Zeply"
                style={{
                  height: '44px',
                  width: 'auto',
                  display: 'block',
                  imageRendering: '-webkit-optimize-contrast',
                  filter: 'drop-shadow(0 2px 8px rgba(0, 139, 229, 0.15))',
                }}
              />
            </Link>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '14px' }}>
            <h1
              style={{
                fontSize: '1.65rem',
                fontWeight: 900,
                color: '#0b1528',
                letterSpacing: '-0.02em',
                margin: '0 0 4px',
              }}
            >
              Crea tu tienda gratis
            </h1>
            <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0 0 10px', lineHeight: 1.35 }}>
              Todo lo que necesitas para impulsar tu marca por WhatsApp y web.
            </p>

            {/* Insignia de 7 Días de Prueba Gratis */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#ecfdf5',
                border: '1px solid #a7f3d0',
                padding: '6px 12px',
                borderRadius: '999px',
                marginBottom: '4px',
              }}
            >
              <Sparkles size={14} color="#059669" />
              <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#065f46' }}>
                7 Días de Prueba Gratis sin Tarjeta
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
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                color: '#1e40af',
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
          <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e293b', display: 'block', marginBottom: '2px' }}>
                  Tu nombre completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Laura Méndez"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e293b', display: 'block', marginBottom: '2px' }}>
                  Nombre de tu tienda *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Urban Moda, Aura..."
                  value={formData.storeName}
                  onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e293b', display: 'block', marginBottom: '2px' }}>
                Nicho o Categoría principal de tu negocio *
              </label>
              <select
                required
                value={formData.niche}
                onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1.5px solid #cbd5e1',
                  fontSize: '0.82rem',
                  outline: 'none',
                  backgroundColor: '#ffffff',
                  fontWeight: 600,
                  color: '#0b1528',
                  boxSizing: 'border-box',
                  cursor: 'pointer',
                }}
              >
                <option value="ropa">👗 Ropa, Moda & Streetwear</option>
                <option value="calzado">👟 Calzado, Sneakers & Zapatos</option>
                <option value="joyeria">💎 Joyería & Bisutería Fina</option>
                <option value="relojes">⌚ Relojería Fina & Cronógrafos</option>
                <option value="perfumeria">✨ Perfumería, Belleza & Fragancias</option>
                <option value="celulares">📱 Celulares, Tecnología & Audio</option>
                <option value="hogar">🏠 Hogar, Decoración & Muebles</option>
                <option value="default">🛍️ Tienda General Multicategoría</option>
              </select>
            </div>

            {/* Selector de País con Autodetección de Moneda */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e293b', display: 'block', marginBottom: '2px' }}>
                  País de la tienda *
                </label>
                <select
                  required
                  value={formData.countryCode}
                  onChange={(e) => handleCountryChange(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.8rem',
                    outline: 'none',
                    backgroundColor: '#ffffff',
                    fontWeight: 700,
                    color: '#0b1528',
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
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e293b', display: 'block', marginBottom: '2px' }}>
                  Moneda automática
                </label>
                <div
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    border: '1.5px solid #dbeafe',
                    backgroundColor: '#eff6ff',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    color: '#0050f0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxSizing: 'border-box'
                  }}
                  title="Detectada automáticamente según tu país. Puedes cambiarla cuando desees desde tu panel admin."
                >
                  <span>💵</span>
                  <span>{formData.currency} ({formData.currencySymbol})</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e293b', display: 'block', marginBottom: '2px' }}>
                  WhatsApp pedidos *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="312 456 7890"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e293b', display: 'block', marginBottom: '2px' }}>
                  Contraseña *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Mínimo 6 car."
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    style={{ width: '100%', padding: '8px 34px 8px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'none', cursor: 'pointer', color: '#64748b', display: 'flex', alignItems: 'center', padding: '2px' }}
                    title={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e293b', display: 'block', marginBottom: '2px' }}>
                Correo electrónico *
              </label>
              <input
                type="email"
                required
                placeholder="tu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            {/* Selector de Inicio: Prueba Gratis 7 días vs Plan Activo */}
            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '9px 10px' }}>
              <div style={{ display: 'flex', gap: '6px', marginBottom: startMode === 'PAID' ? '8px' : '0' }}>
                <button
                  type="button"
                  onClick={() => setStartMode('TRIAL')}
                  style={{
                    flex: 1,
                    padding: '6px 8px',
                    borderRadius: '7px',
                    border: startMode === 'TRIAL' ? '1.5px solid #059669' : '1px solid #cbd5e1',
                    backgroundColor: startMode === 'TRIAL' ? '#ecfdf5' : '#ffffff',
                    color: startMode === 'TRIAL' ? '#065f46' : '#475569',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  7 días Prueba Gratis
                </button>
                <button
                  type="button"
                  onClick={() => setStartMode('PAID')}
                  style={{
                    flex: 1,
                    padding: '6px 8px',
                    borderRadius: '7px',
                    border: startMode === 'PAID' ? '1.5px solid #0050f0' : '1px solid #cbd5e1',
                    backgroundColor: startMode === 'PAID' ? '#eff6ff' : '#ffffff',
                    color: startMode === 'PAID' ? '#0050f0' : '#475569',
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
                    style={{ width: '100%', padding: '6px 8px', borderRadius: '7px', border: '1px solid #cbd5e1', fontSize: '0.74rem', fontWeight: 700, backgroundColor: '#ffffff' }}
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
                    style={{ width: '100%', padding: '6px 8px', borderRadius: '7px', border: '1px solid #cbd5e1', fontSize: '0.74rem', fontWeight: 700, backgroundColor: '#ffffff' }}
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
              style={{
                width: '100%',
                padding: '11px 16px',
                borderRadius: '999px',
                backgroundColor: '#0050f0',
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
                boxShadow: '0 4px 14px rgba(0, 80, 240, 0.3)',
              }}
            >
              <span>{startMode === 'PAID' ? 'Crear tienda y activar plan' : 'Crear mi tienda gratis'}</span>
              <ArrowRight size={15} />
            </button>
          </form>

          <p style={{ fontSize: '0.7rem', color: '#94a3b8', textAlign: 'center', marginTop: '10px', marginBottom: 0 }}>
            Al continuar, aceptas las políticas y términos de Zeply.
          </p>

          <div style={{ textAlign: 'center', marginTop: '14px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>¿Ya tienes una tienda? </span>
            <Link to="/portal/login" style={{ fontSize: '0.8rem', color: '#0050f0', fontWeight: 800, textDecoration: 'none' }}>
              Accede ahora &gt;
            </Link>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* COLUMNA DERECHA: CARRUSEL DE 8 FOTOS EDITORIALES MINIMALISTAS   */}
      {/* ============================================================== */}
      <div
        style={{
          flex: 1.1,
          display: 'none',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#0b1528',
        }}
        className="hide-mobile"
      >
        <img
          src={ENTREPRENEUR_PHOTOS[currentPhotoIndex].url}
          alt={ENTREPRENEUR_PHOTOS[currentPhotoIndex].title}
          key={currentPhotoIndex}
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=80';
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 25%',
            opacity: 0.9,
            transition: 'opacity 0.8s ease-in-out',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 30%, rgba(11,21,40,0.92) 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '48px',
            color: '#ffffff',
          }}
        >
          <div style={{ marginBottom: '14px' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>
              ✦ Marcas Creadas en Zeply
            </span>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 900, margin: '0 0 4px', lineHeight: 1.3 }}>
              {ENTREPRENEUR_PHOTOS[currentPhotoIndex].title}
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#cbd5e1', margin: 0 }}>
              {ENTREPRENEUR_PHOTOS[currentPhotoIndex].brand}
            </p>
          </div>

          {/* Indicadores de las 8 Fotos */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {ENTREPRENEUR_PHOTOS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentPhotoIndex(i)}
                style={{
                  width: i === currentPhotoIndex ? '20px' : '6px',
                  height: '6px',
                  borderRadius: '999px',
                  backgroundColor: i === currentPhotoIndex ? '#38bdf8' : 'rgba(255,255,255,0.3)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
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
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(5px)',
            padding: '16px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '640px',
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '36px',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.3)',
              position: 'relative',
            }}
          >
            {/* Header del Modal */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <img
                src="/zeply-logo.png"
                alt="Zeply"
                style={{
                  height: '28px',
                  width: 'auto',
                  display: 'block',
                  imageRendering: '-webkit-optimize-contrast',
                }}
              />
              <button
                type="button"
                onClick={handleFinishOnboarding}
                style={{ border: 'none', background: 'none', color: '#0050f0', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}
              >
                Omitir
              </button>
            </div>

            {/* PASO 1: ¿Por dónde vas a vender? (Captura 9 Tiendanube) */}
            {onboardingStep === 1 && (
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
                  ¿Por dónde vas a vender con Zeply?
                </h2>
                <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '0 0 20px' }}>
                  Esto nos ayuda a personalizar tu experiencia.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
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
                          border: isSelected ? '2px solid #0050f0' : '1px solid #e2e8f0',
                          backgroundColor: isSelected ? '#eff6ff' : '#ffffff',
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
                            border: isSelected ? '2px solid #0050f0' : '2px solid #cbd5e1',
                            backgroundColor: isSelected ? '#0050f0' : '#ffffff',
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
                          <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0b1528' }}>{item.title}</div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{item.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Barra de progreso inferior */}
                <div style={{ width: '100%', height: '4px', backgroundColor: '#e2e8f0', borderRadius: '999px', marginBottom: '20px', overflow: 'hidden' }}>
                  <div style={{ width: '33%', height: '100%', backgroundColor: '#0050f0', borderRadius: '999px' }} />
                </div>

                <button
                  type="button"
                  onClick={() => setOnboardingStep(2)}
                  style={{
                    padding: '12px 28px',
                    borderRadius: '999px',
                    backgroundColor: '#0050f0',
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
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
                  ¿Ya estás vendiendo?
                </h2>
                <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '0 0 20px' }}>
                  Selecciona una o varias opciones que describan tu situación actual.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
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
                          border: isSelected ? '2px solid #0050f0' : '1px solid #e2e8f0',
                          backgroundColor: isSelected ? '#eff6ff' : '#ffffff',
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
                            border: isSelected ? '2px solid #0050f0' : '2px solid #cbd5e1',
                            backgroundColor: isSelected ? '#0050f0' : '#ffffff',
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
                          <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0b1528' }}>{opt.title}</div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{opt.sub}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Barra de progreso inferior */}
                <div style={{ width: '100%', height: '4px', backgroundColor: '#e2e8f0', borderRadius: '999px', marginBottom: '20px', overflow: 'hidden' }}>
                  <div style={{ width: '66%', height: '100%', backgroundColor: '#0050f0', borderRadius: '999px' }} />
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setOnboardingStep(1)}
                    style={{ padding: '12px 20px', borderRadius: '999px', border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#64748b', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Atrás
                  </button>
                  <button
                    type="button"
                    onClick={() => setOnboardingStep(3)}
                    style={{
                      padding: '12px 28px',
                      borderRadius: '999px',
                      backgroundColor: '#0050f0',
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
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
                  ¿Qué tipo de productos vas a vender?
                </h2>
                <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '0 0 20px' }}>
                  Puedes seleccionar varias opciones (físicos, dropshipping, etc.).
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '28px' }}>
                  {[
                    { id: 'physical', title: '📦 Productos Físicos', desc: 'Ropa, calzado, joyas, tecnología, accesorios' },
                    { id: 'dropshipping', title: '🚚 Terceros / Dropshipping', desc: 'Despacho con bodegas aliadas o proveedores' },
                    { id: 'digital', title: '💻 Productos Digitales', desc: 'Cursos, ebooks, archivos descargables' },
                    { id: 'services', title: '✂️ Servicios & Citas', desc: 'Asesorías, reservas, tratamientos' },
                  ].map((p) => {
                    const isSelected = selectedProductType.includes(p.id);
                    return (
                      <div
                        key={p.id}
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
                          border: isSelected ? '2px solid #0050f0' : '1px solid #e2e8f0',
                          backgroundColor: isSelected ? '#eff6ff' : '#ffffff',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0b1528' }}>
                              {p.title}
                            </div>
                            <div
                              style={{
                                width: '18px',
                                height: '18px',
                                borderRadius: '5px',
                                border: isSelected ? '2px solid #0050f0' : '2px solid #cbd5e1',
                                backgroundColor: isSelected ? '#0050f0' : '#ffffff',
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
                          <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{p.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Barra de progreso inferior */}
                <div style={{ width: '100%', height: '4px', backgroundColor: '#e2e8f0', borderRadius: '999px', marginBottom: '20px', overflow: 'hidden' }}>
                  <div style={{ width: '90%', height: '100%', backgroundColor: '#0050f0', borderRadius: '999px' }} />
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setOnboardingStep(2)}
                    style={{ padding: '12px 20px', borderRadius: '999px', border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#64748b', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Atrás
                  </button>
                  <button
                    type="button"
                    onClick={handleFinishOnboarding}
                    style={{
                      padding: '12px 28px',
                      borderRadius: '999px',
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      border: 'none',
                      fontWeight: 800,
                      fontSize: '0.92rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 14px rgba(22, 163, 74, 0.3)',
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
                    backgroundColor: '#eff6ff',
                    color: '#0050f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                    boxShadow: '0 0 20px rgba(0, 80, 240, 0.2)',
                  }}
                >
                  <Rocket size={34} style={{ transform: 'rotate(-45deg)' }} />
                </div>

                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0b1528', margin: '0 0 8px' }}>
                  ¡Todo listo para que tu marca despegue!
                </h2>
                <p style={{ fontSize: '0.92rem', color: '#64748b', margin: '0 auto 24px', maxWidth: '420px' }}>
                  Estamos preparando tu catálogo, configuración de WhatsApp y transportadoras aliadas...
                </p>

                {/* Barra de Carga */}
                <div style={{ width: '100%', maxWidth: '380px', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '999px', margin: '0 auto 10px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${launchProgress}%`,
                      height: '100%',
                      backgroundColor: '#0050f0',
                      borderRadius: '999px',
                      transition: 'width 0.25s ease',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0050f0' }}>
                  {launchProgress}% Completado
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 900px) {
          .hide-mobile {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
}
