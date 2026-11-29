import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingBag,
  Star,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Clock,
  Sparkles,
  ArrowRight,
  ChevronDown,
  X,
  ExternalLink,
  Flame,
  Users,
  Eye,
  Award,
  Gift,
  HelpCircle,
  ThumbsUp,
  Percent,
  RefreshCw,
  Zap,
  Phone,
  MapPin,
  Building,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

const WhatsAppIcon = ({ size = 20, color = '#25D366' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

const COLOMBIAN_DEPARTMENTS = [
  'Antioquia', 'Atlántico', 'Bogotá D.C.', 'Bolívar', 'Boyacá', 'Caldas',
  'Caquetá', 'Casanare', 'Cauca', 'Cesar', 'Córdoba', 'Cundinamarca',
  'Huila', 'La Guajira', 'Magdalena', 'Meta', 'Nariño', 'Norte de Santander',
  'Quindío', 'Risaralda', 'Santander', 'Sucre', 'Tolima', 'Valle del Cauca'
];

export const LANDING_PALETTES = [
  { id: 'cod-claro', name: 'COD claro', bg: '#ffffff', surface: '#f8fafc', text: '#0f172a', textMuted: '#64748b', primary: '#0284c7', primaryLight: '#e0f2fe', accent: '#f59e0b', border: '#e2e8f0', isDark: false },
  { id: 'oferta-coral', name: 'Oferta coral', bg: '#ffffff', surface: '#fff1f2', text: '#881337', textMuted: '#9f1239', primary: '#f43f5e', primaryLight: '#ffe4e6', accent: '#fbbf24', border: '#fecdd3', isDark: false },
  { id: 'premium-grafito', name: 'Premium grafito', bg: '#0b1622', surface: '#112233', text: '#f8fafc', textMuted: '#94a3b8', primary: '#f59e0b', primaryLight: 'rgba(245,158,11,0.15)', accent: '#06b6d4', border: '#1e3851', isDark: true },
  { id: 'botanico-menta', name: 'Botánico menta', bg: '#062920', surface: '#0c3d31', text: '#ecfdf5', textMuted: '#a7f3d0', primary: '#10b981', primaryLight: 'rgba(16,185,129,0.15)', accent: '#facc15', border: '#134e4a', isDark: true },
  { id: 'prueba-social-azul', name: 'Prueba social azul', bg: '#08172e', surface: '#0e264a', text: '#f8fafc', textMuted: '#93c5fd', primary: '#38bdf8', primaryLight: 'rgba(56,189,248,0.15)', accent: '#f59e0b', border: '#1e3a8a', isDark: true },
  { id: 'lino', name: 'Lino', bg: '#fdfbf7', surface: '#f5f0e6', text: '#292524', textMuted: '#78716c', primary: '#854d0e', primaryLight: '#fef3c7', accent: '#d97706', border: '#e7e5e4', isDark: false },
  { id: 'medianoche', name: 'Medianoche', bg: '#020617', surface: '#0f172a', text: '#f8fafc', textMuted: '#94a3b8', primary: '#38bdf8', primaryLight: 'rgba(56,189,248,0.15)', accent: '#a855f7', border: '#1e293b', isDark: true },
  { id: 'marea', name: 'Marea', bg: '#041f2e', surface: '#08334c', text: '#ecfeff', textMuted: '#67e8f9', primary: '#06b6d4', primaryLight: 'rgba(6,182,212,0.15)', accent: '#f59e0b', border: '#0e7490', isDark: true },
  { id: 'orquidea', name: 'Orquídea', bg: '#1f0933', surface: '#331252', text: '#faf5ff', textMuted: '#d8b4fe', primary: '#c084fc', primaryLight: 'rgba(192,132,252,0.15)', accent: '#f43f5e', border: '#581c87', isDark: true },
  { id: 'citrico', name: 'Cítrico', bg: '#291003', surface: '#451a03', text: '#fff7ed', textMuted: '#fdba74', primary: '#f97316', primaryLight: 'rgba(249,115,22,0.15)', accent: '#eab308', border: '#7c2d12', isDark: true },
  { id: 'bosque', name: 'Bosque', bg: '#092113', surface: '#113520', text: '#f7fee7', textMuted: '#bef264', primary: '#84cc16', primaryLight: 'rgba(132,204,22,0.15)', accent: '#eab308', border: '#166534', isDark: true },
  { id: 'indigo', name: 'Índigo', bg: '#0f0e26', surface: '#1b1947', text: '#e0e7ff', textMuted: '#a5b4fc', primary: '#818cf8', primaryLight: 'rgba(129,140,248,0.15)', accent: '#ec4899', border: '#3730a3', isDark: true },
  { id: 'arcilla', name: 'Arcilla', bg: '#260c04', surface: '#3d1608', text: '#fff7ed', textMuted: '#fed7aa', primary: '#fb923c', primaryLight: 'rgba(251,146,60,0.15)', accent: '#eab308', border: '#7c2d12', isDark: true },
  { id: 'nieve', name: 'Nieve', bg: '#f8fafc', surface: '#ffffff', text: '#0f172a', textMuted: '#64748b', primary: '#2563eb', primaryLight: '#dbeafe', accent: '#f59e0b', border: '#e2e8f0', isDark: false },
];

export const SALES_ANGLES = [
  { id: 'dolor', name: 'Dolor diario', tag: 'Alivio Inmediato', desc: 'Resuelve la frustración cotidiana del cliente de forma inmediata' },
  { id: 'facil', name: 'Uso fácil y rápido', tag: 'Cero Complicaciones', desc: 'Ahorra tiempo y esfuerzo sin complicaciones técnicas' },
  { id: 'aspiracional', name: 'Estilo aspiracional', tag: 'Estatus & Estilo', desc: 'Estatus, elegancia y destacar frente a los demás' },
  { id: 'inteligente', name: 'Compra inteligente', tag: 'Máximo Ahorro', desc: 'Máxima relación calidad-precio y ahorro a largo plazo' },
  { id: 'social', name: 'Prueba social', tag: 'Tendencia Viral', desc: 'Tendencia viral y miles de clientes que ya lo recomiendan' },
];

export default function EmyLandingFunnel({
  product,
  store,
  paletteId = 'premium-grafito',
  angleId = 'dolor',
  sections = {
    marquee: true,
    hero: true,
    notices: true,
    benefits: true,
    gallery: true,
    painSituations: true,
    howItWorks: true,
    technicalSpecs: true,
    trustBadges: true,
    testimonials: true,
    bundles: true,
    comparison: true,
    faq: true,
    stickyCta: true,
    recentSalesToast: true,
  },
  widgets = {
    countdown: true,
    limitedStock: true,
    liveViewers: true,
    exitPopup: true,
    ctaAnimation: 'pulse', // 'pulse', 'shake', 'glow'
  },
  customCopy = null,
  onClose = null,
  isModal = false,
}) {
  // Paleta activa
  const pal = LANDING_PALETTES.find((p) => p.id === paletteId) || LANDING_PALETTES[2];
  const angle = SALES_ANGLES.find((a) => a.id === angleId) || SALES_ANGLES[0];

  // Estado de imágenes y variantes
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedCombo, setSelectedCombo] = useState(2); // 1, 2 o 3 unidades

  // Modales
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isExitPopupOpen, setIsExitPopupOpen] = useState(false);
  const [hasShownExitPopup, setHasShownExitPopup] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Temporizador de Cuenta Regresiva (14:59)
  const [timeLeft, setTimeLeft] = useState(899); // 14 mins 59 secs
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 899));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Toast flotante de compras recientes
  const [recentToast, setRecentToast] = useState(null);
  useEffect(() => {
    if (!sections.recentSalesToast) return;
    const cities = ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Bucaramanga', 'Pereira', 'Cartagena'];
    const names = ['Camila R.', 'Sebastián M.', 'Valentina G.', 'Carlos P.', 'Daniela V.', 'Andrés L.'];

    const showRandomToast = () => {
      const city = cities[Math.floor(Math.random() * cities.length)];
      const name = names[Math.floor(Math.random() * names.length)];
      const mins = Math.floor(Math.random() * 8) + 1;
      setRecentToast({ name, city, mins });
      setTimeout(() => setRecentToast(null), 5000);
    };

    const initialTimer = setTimeout(showRandomToast, 4000);
    const intervalTimer = setInterval(showRandomToast, 22000);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, [sections.recentSalesToast]);

  // Detección de Exit-Intent (Intención de salida del cursor hacia arriba)
  useEffect(() => {
    if (!widgets.exitPopup || hasShownExitPopup || isModal) return;

    const handleMouseLeave = (e) => {
      if (e.clientY <= 10 && !hasShownExitPopup) {
        setIsExitPopupOpen(true);
        setHasShownExitPopup(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [widgets.exitPopup, hasShownExitPopup, isModal]);

  // Formulario COD de Pago Contraentrega
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    phone: '',
    department: 'Cundinamarca',
    city: 'Bogotá D.C.',
    barrio: '',
    address: '',
    notes: '',
  });
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  // Precios calculados
  const unitPrice = Number(product?.price || 120000);
  const comparePrice = Number(product?.compare_at_price || unitPrice * 1.35);

  const comboPrices = {
    1: { units: 1, total: unitPrice, label: '1 Unidad', discount: 'Precio normal', badge: '' },
    2: { units: 2, total: Math.round(unitPrice * 1.35), label: '2 Unidades (Pack Dúo)', discount: '¡Ahorras 35% + Envío Gratis!', badge: 'MÁS POPULAR' },
    3: { units: 3, total: Math.round(unitPrice * 1.55), label: '3 Unidades (Pack Familiar)', discount: '¡50% OFF + Regalo Sorpresa!', badge: 'MÁXIMO AHORRO' },
  };

  const currentCombo = comboPrices[selectedCombo] || comboPrices[2];

  // Imágenes del producto
  const productImages = product?.images && product.images.length > 0 
    ? product.images 
    : [product?.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'];

  // Acciones de Checkout
  const handleConfirmCodOrder = (e) => {
    e.preventDefault();
    if (!checkoutData.name || !checkoutData.phone || !checkoutData.address || !checkoutData.city) {
      alert('Por favor completa tu nombre, teléfono celular, ciudad y dirección de entrega.');
      return;
    }

    setCheckoutLoading(true);

    const storeSlug = store?.slug || 'tienda';
    const storeWhatsapp = (store?.whatsapp || '573124567890').replace(/\D/g, '');
    const orderId = `COD-${Date.now().toString().slice(-6)}`;

    // 1. Guardar orden en localStorage de la tienda para que aparezca en el panel admin
    const newOrder = {
      id: orderId,
      order_id: orderId,
      created_at: new Date().toISOString(),
      customer_name: checkoutData.name,
      customer_phone: checkoutData.phone,
      customer_city: checkoutData.city,
      customer_department: checkoutData.department,
      customer_barrio: checkoutData.barrio,
      customer_address: checkoutData.address,
      customer_notes: checkoutData.notes,
      total: currentCombo.total,
      subtotal: currentCombo.total,
      shipping_cost: 0,
      payment_method: 'PAGO CONTRAENTREGA (COD)',
      status: 'CONFIRMED',
      source: 'Landing Funnel',
      items: [
        {
          id: product?.id,
          name: `${product?.name} (${currentCombo.label})`,
          price: currentCombo.total,
          quantity: currentCombo.units,
          variant: `${selectedSize ? `Talla: ${selectedSize}` : ''} ${selectedColor ? `Color: ${selectedColor}` : ''}`.trim(),
          image: productImages[0],
        }
      ]
    };

    try {
      const existingKey = `zeply_store_orders_${storeSlug}`;
      const prevOrders = JSON.parse(localStorage.getItem(existingKey) || '[]');
      localStorage.setItem(existingKey, JSON.stringify([newOrder, ...prevOrders]));
    } catch (err) {
      console.warn('Error saving order local:', err);
    }

    confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });

    // 2. Construir mensaje de WhatsApp con formato profesional
    const waText = `🛍️ *¡NUEVO PEDIDO CONTRAENTREGA DESDE LANDING!*
━━━━━━━━━━━━━━━━━━━
📦 *Orden:* #${orderId}
⭐ *Producto:* ${product?.name}
🎁 *Opción:* ${currentCombo.label} (${currentCombo.discount})
${selectedSize ? `📏 *Talla:* ${selectedSize}\n` : ''}${selectedColor ? `🎨 *Color:* ${selectedColor}\n` : ''}💰 *Total a Pagar en Casa:* $${currentCombo.total.toLocaleString('es-CO')} COP
🚚 *Método:* Pago Contraentrega al Recibir (Envío Asegurado)

👤 *DATOS DE ENTREGA DEL CLIENTE:*
• *Nombre:* ${checkoutData.name}
• *Teléfono:* ${checkoutData.phone}
• *Departamento:* ${checkoutData.department}
• *Ciudad:* ${checkoutData.city}
• *Barrio:* ${checkoutData.barrio || 'No especificado'}
• *Dirección:* ${checkoutData.address}
${checkoutData.notes ? `• *Indicaciones:* ${checkoutData.notes}\n` : ''}━━━━━━━━━━━━━━━━━━━
✅ _Solicito confirmación de despacho para recibir en mi casa._`;

    const waUrl = `https://api.whatsapp.com/send?phone=${storeWhatsapp}&text=${encodeURIComponent(waText)}`;

    setTimeout(() => {
      setCheckoutLoading(false);
      setIsCheckoutModalOpen(false);
      window.open(waUrl, '_blank');
    }, 700);
  };

  return (
    <div
      style={{
        backgroundColor: pal.bg,
        color: pal.text,
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
        minHeight: '100vh',
        width: '100%',
        position: 'relative',
        boxSizing: 'border-box',
        overflowX: 'hidden',
      }}
    >
      {/* ============================================================== */}
      {/* 1. ATENCIÓN: BANNER MARQUESINA SUPERIOR                        */}
      {/* ============================================================== */}
      {sections.marquee && (
        <div
          style={{
            backgroundColor: pal.primary,
            color: pal.isDark ? '#0b1528' : '#ffffff',
            padding: '9px 12px',
            fontSize: '0.8rem',
            fontWeight: 900,
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', animation: 'marqueeScroll 25s linear infinite' }}>
            <span>🇨🇴 PAGO CONTRAENTREGA EN TODA COLOMBIA</span>
            <span>•</span>
            <span>🚚 ENVÍOS ASEGURADOS POR TRANSPORTADORA</span>
            <span>•</span>
            <span>⚡ COMPRA FÁCIL Y RÁPIDA EN 1 MINUTO</span>
            <span>•</span>
            <span>🛡️ GARANTÍA DE CAMBIO Y CALIDAD 100%</span>
            <span>•</span>
            <span>🇨🇴 PAGO CONTRAENTREGA EN TODA COLOMBIA</span>
            <span>•</span>
            <span>🚚 ENVÍOS ASEGURADOS POR TRANSPORTADORA</span>
          </div>
        </div>
      )}

      {/* Barra de Navegación Simple con Tienda */}
      <header
        style={{
          padding: '14px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `1px solid ${pal.border}`,
          backgroundColor: pal.surface,
          position: 'sticky',
          top: 0,
          zIndex: 40,
          backdropFilter: 'blur(10px)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: pal.primary,
              color: pal.isDark ? '#0b1528' : '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              fontSize: '1rem',
            }}
          >
            {store?.name?.[0] || 'Z'}
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: '0.95rem', color: pal.text, lineHeight: 1.2 }}>
              {store?.name || 'Tienda Oficial'}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#10b981', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              Tienda Oficial Verificada
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {widgets.liveViewers && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '999px',
                backgroundColor: pal.isDark ? 'rgba(239, 68, 68, 0.18)' : '#fef2f2',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#ef4444',
                fontSize: '0.75rem',
                fontWeight: 800,
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444', animation: 'pulse 1.5s infinite' }} />
              <span>24 personas viendo ahora</span>
            </div>
          )}

          {isModal && onClose && (
            <button
              onClick={onClose}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: pal.isDark ? 'rgba(255,255,255,0.1)' : '#f1f5f9',
                color: pal.text,
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>
      </header>

      {/* Contenedor Central */}
      <div style={{ maxWidth: '1020px', margin: '0 auto', padding: '24px 16px 100px' }}>
        
        {/* ============================================================== */}
        {/* 2. BARRA DE URGENCIA Y TEMPORIZADOR REGRESIVO                  */}
        {/* ============================================================== */}
        {widgets.countdown && (
          <div
            style={{
              backgroundColor: '#dc2626',
              color: '#ffffff',
              padding: '11px 18px',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
              marginBottom: '24px',
              boxShadow: '0 8px 20px rgba(220, 38, 38, 0.25)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900, fontSize: '0.85rem' }}>
              <Flame size={20} />
              <span>OFERTA FLASH DE TEMPORADA • PAGAS AL RECIBIR EN CASA</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900, fontSize: '0.85rem' }}>
              <Clock size={16} />
              <span>Termina en:</span>
              <span
                style={{
                  backgroundColor: '#ffffff',
                  color: '#dc2626',
                  padding: '3px 10px',
                  borderRadius: '6px',
                  fontWeight: 900,
                  fontSize: '0.92rem',
                  fontFamily: 'monospace',
                }}
              >
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 3. HERO PRINCIPAL: GALERÍA + COMPRA RÁPIDA                      */}
        {/* ============================================================== */}
        {sections.hero && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '36px',
              alignItems: 'start',
              marginBottom: '48px',
            }}
          >
            {/* Galería de Fotos */}
            <div>
              <div
                style={{
                  position: 'relative',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  backgroundColor: pal.surface,
                  border: `1px solid ${pal.border}`,
                  boxShadow: '0 20px 40px -15px rgba(0,0,0,0.25)',
                  marginBottom: '14px',
                  aspectRatio: '1 / 1',
                }}
              >
                <img
                  src={productImages[selectedImageIndex] || productImages[0]}
                  alt={product?.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'all 0.3s ease',
                  }}
                />

                {/* Badge de Oferta */}
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    backgroundColor: pal.primary,
                    color: pal.isDark ? '#0b1528' : '#ffffff',
                    padding: '6px 14px',
                    borderRadius: '999px',
                    fontSize: '0.78rem',
                    fontWeight: 900,
                    letterSpacing: '0.5px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                  }}
                >
                  ✓ PAGO CONTRAENTREGA
                </div>

                {widgets.limitedStock && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '16px',
                      left: '16px',
                      right: '16px',
                      backgroundColor: 'rgba(15, 23, 42, 0.85)',
                      backdropFilter: 'blur(6px)',
                      color: '#ffffff',
                      padding: '8px 14px',
                      borderRadius: '12px',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>⚠️ Stock crítico en bodega nacional</span>
                    <span style={{ color: '#f59e0b', fontWeight: 900 }}>¡Solo 4 unidades!</span>
                  </div>
                )}
              </div>

              {/* Miniaturas de Fotos */}
              {productImages.length > 1 && (
                <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '6px' }}>
                  {productImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedImageIndex(i)}
                      style={{
                        width: '74px',
                        height: '74px',
                        borderRadius: '14px',
                        overflow: 'hidden',
                        border: selectedImageIndex === i ? `3px solid ${pal.primary}` : `1px solid ${pal.border}`,
                        padding: 0,
                        backgroundColor: pal.surface,
                        cursor: 'pointer',
                        flexShrink: 0,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <img src={img} alt="Thumb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Columna Derecha: Información Clave & Llamado a la Acción */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Estrellas y Reseñas */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', color: '#f59e0b' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={17} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <span style={{ fontWeight: 900, fontSize: '0.85rem', color: pal.text }}>
                  4.9 / 5.0
                </span>
                <span style={{ fontSize: '0.8rem', color: pal.textMuted }}>
                  (Más de 380 clientes satisfechos en Colombia)
                </span>
              </div>

              {/* Título de Producto */}
              <div>
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '0.75rem',
                    fontWeight: 900,
                    color: pal.primary,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    marginBottom: '6px',
                  }}
                >
                  ✦ {angle.tag} • ENVÍO PRIORITARIO
                </span>
                <h1
                  style={{
                    fontSize: 'clamp(1.5rem, 3.5vw, 2.1rem)',
                    fontWeight: 900,
                    color: pal.text,
                    lineHeight: 1.2,
                    margin: 0,
                  }}
                >
                  {customCopy?.hook || product?.name || 'Producto Exclusivo de Temporada'}
                </h1>
              </div>

              {/* Precios Destacados */}
              <div
                style={{
                  backgroundColor: pal.surface,
                  padding: '16px 20px',
                  borderRadius: '16px',
                  border: `1px solid ${pal.border}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.8rem', fontWeight: 900, color: pal.primary }}>
                    ${unitPrice.toLocaleString('es-CO')} COP
                  </span>
                  {comparePrice > unitPrice && (
                    <span style={{ fontSize: '1.05rem', color: pal.textMuted, textDecoration: 'line-through' }}>
                      ${comparePrice.toLocaleString('es-CO')} COP
                    </span>
                  )}
                  <span
                    style={{
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 900,
                      padding: '3px 10px',
                      borderRadius: '999px',
                    }}
                  >
                    AHORRAS 30% HOY
                  </span>
                </div>
                <div style={{ fontSize: '0.82rem', color: pal.textMuted, marginTop: '6px' }}>
                  ✓ Pagas únicamente cuando el mensajero entregue el paquete en la puerta de tu casa.
                </div>
              </div>

              {/* Selector de Talla si Aplica */}
              {product?.variations?.sizes?.length > 0 && (
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 800, color: pal.text, display: 'block', marginBottom: '8px' }}>
                    Selecciona tu Talla:
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {product.variations.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedSize(s)}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '10px',
                          border: (selectedSize || product.variations.sizes[0]) === s ? `2px solid ${pal.primary}` : `1px solid ${pal.border}`,
                          backgroundColor: (selectedSize || product.variations.sizes[0]) === s ? pal.primaryLight : pal.surface,
                          color: (selectedSize || product.variations.sizes[0]) === s ? pal.primary : pal.text,
                          fontWeight: 800,
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Selector de Color si Aplica */}
              {product?.variations?.colors?.length > 0 && (
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 800, color: pal.text, display: 'block', marginBottom: '8px' }}>
                    Selecciona tu Color:
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {product.variations.colors.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setSelectedColor(c)}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '10px',
                          border: (selectedColor || product.variations.colors[0]) === c ? `2px solid ${pal.primary}` : `1px solid ${pal.border}`,
                          backgroundColor: (selectedColor || product.variations.colors[0]) === c ? pal.primaryLight : pal.surface,
                          color: (selectedColor || product.variations.colors[0]) === c ? pal.primary : pal.text,
                          fontWeight: 800,
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                        }}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Botón Principal de Conversión */}
              <button
                type="button"
                onClick={() => setIsCheckoutModalOpen(true)}
                className={`cta-funnel-btn ${widgets.ctaAnimation}`}
                style={{
                  width: '100%',
                  padding: '18px 24px',
                  borderRadius: '18px',
                  backgroundColor: pal.primary,
                  color: pal.isDark ? '#0b1528' : '#ffffff',
                  border: 'none',
                  fontWeight: 900,
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  boxShadow: `0 10px 25px -5px ${pal.primary}70`,
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <ShoppingBag size={22} />
                  <span>PEDIR ESTE PRODUCTO</span>
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, opacity: 0.9 }}>
                  Pagas al recibir tu pedido en casa • Envío Gratis
                </span>
              </button>

              {/* Mini Sellos de Seguridad */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', textAlign: 'center', paddingTop: '8px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: pal.textMuted }}>
                  <Truck size={18} color={pal.primary} />
                  <span style={{ fontWeight: 800, color: pal.text }}>Envío Asegurado</span>
                  <span>2 a 4 días hábiles</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: pal.textMuted }}>
                  <ShieldCheck size={18} color={pal.primary} />
                  <span style={{ fontWeight: 800, color: pal.text }}>Pagas al Recibir</span>
                  <span>Cero riesgo para ti</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: pal.textMuted }}>
                  <Award size={18} color={pal.primary} />
                  <span style={{ fontWeight: 800, color: pal.text }}>Garantía Total</span>
                  <span>Cambio inmediato</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 4. INTERÉS: BENEFICIOS DESTACADOS                              */}
        {/* ============================================================== */}
        {sections.benefits && (
          <div style={{ marginBottom: '56px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 900, color: pal.primary, textTransform: 'uppercase', letterSpacing: '1px' }}>
                ✦ BENEFICIOS EXCLUSIVOS
              </span>
              <h2 style={{ fontSize: '1.7rem', fontWeight: 900, color: pal.text, margin: '6px 0 0' }}>
                Diseñado para darte la mejor experiencia
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
              {[
                {
                  icon: <Zap size={24} color={pal.primary} />,
                  title: 'Material de Alta Gama',
                  desc: 'Elaborado con acabados premium certificados que garantizan máxima durabilidad y confort.',
                },
                {
                  icon: <Truck size={24} color={pal.primary} />,
                  title: 'Despacho Rápido Nacional',
                  desc: 'Convenio directo con Servientrega, Coordinadora e Inter Rapidísimo con guía rastreable.',
                },
                {
                  icon: <ShieldCheck size={24} color={pal.primary} />,
                  title: 'Pago Contraentrega 100% Seguro',
                  desc: 'No necesitas tarjetas de crédito ni transferencias previas. Pagas en efectivo al mensajero.',
                },
              ].map((b, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: pal.surface,
                    padding: '24px',
                    borderRadius: '20px',
                    border: `1px solid ${pal.border}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      backgroundColor: pal.primaryLight,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {b.icon}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: pal.text, margin: 0 }}>
                    {b.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: pal.textMuted, margin: 0, lineHeight: 1.5 }}>
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 5. INTERÉS: SITUACIONES DE DOLOR ("¿Te identificas con esto?") */}
        {/* ============================================================== */}
        {sections.painSituations && (
          <div
            style={{
              backgroundColor: pal.surface,
              borderRadius: '24px',
              padding: '36px 28px',
              border: `1px solid ${pal.border}`,
              marginBottom: '56px',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 900, color: '#ef4444', textTransform: 'uppercase', letterSpacing: '1px' }}>
                ¿TE IDENTIFICAS CON ALGUNA DE ESTAS SITUACIONES?
              </span>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: pal.text, margin: '6px 0 0' }}>
                Por fin una solución real y garantizada
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {[
                '¿Cansado de comprar productos que en fotos lucen bien pero llegan en mala calidad?',
                '¿Desconfías de páginas que te exigen pagar por adelantado sin saber si llegará?',
                '¿Prendas o accesorios que se desgastan, decoloran o pierden su forma a las pocas semanas?',
                '¿Demoras interminables de 10 a 15 días con pésima atención al cliente?',
              ].map((p, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    padding: '16px',
                    borderRadius: '16px',
                    backgroundColor: pal.isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                    border: `1px solid ${pal.border}`,
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: '#fef2f2',
                      color: '#ef4444',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: '0.8rem',
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    ✕
                  </div>
                  <span style={{ fontSize: '0.88rem', color: pal.text, fontWeight: 600, lineHeight: 1.4 }}>
                    {p}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '24px',
                padding: '16px 20px',
                borderRadius: '16px',
                backgroundColor: '#f0fdf4',
                border: '1px solid #bbf7d0',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: '#166534',
              }}
            >
              <CheckCircle2 size={24} style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '0.88rem', fontWeight: 800 }}>
                Con Zeply compras con tranquilidad: Pagas al mensajero en la puerta de tu casa y te brindamos asesoría directa por WhatsApp 24/7.
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 6. DESEO: CÓMO FUNCIONA ("Así de fácil en 3 pasos")            */}
        {/* ============================================================== */}
        {sections.howItWorks && (
          <div style={{ marginBottom: '56px', textAlign: 'center' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 900, color: pal.primary, textTransform: 'uppercase', letterSpacing: '1px' }}>
              ✦ EXPERIENCIA DE COMPRA
            </span>
            <h2 style={{ fontSize: '1.7rem', fontWeight: 900, color: pal.text, margin: '6px 0 32px' }}>
              Así de fácil recibirás tu pedido en casa
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
              {[
                {
                  step: '01',
                  title: 'Completa tus Datos',
                  desc: 'Llena tu nombre, ciudad y dirección sin necesidad de ingresar tarjetas de crédito.',
                },
                {
                  step: '02',
                  title: 'Despachamos tu Orden',
                  desc: 'Preparamos tu paquete y te enviamos la guía rastreable directamente a tu WhatsApp.',
                },
                {
                  step: '03',
                  title: 'Pagas al Recibir',
                  desc: 'El repartidor llega a tu puerta, recibes tu producto y le cancelas el valor pactado.',
                },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: pal.surface,
                    padding: '28px 20px',
                    borderRadius: '20px',
                    border: `1px solid ${pal.border}`,
                    position: 'relative',
                  }}
                >
                  <span
                    style={{
                      fontSize: '2.5rem',
                      fontWeight: 900,
                      color: pal.primary,
                      opacity: 0.25,
                      position: 'absolute',
                      top: '12px',
                      right: '16px',
                    }}
                  >
                    {s.step}
                  </span>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: pal.primary,
                      color: pal.isDark ? '#0b1528' : '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      marginBottom: '16px',
                    }}
                  >
                    {i + 1}
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: pal.text, margin: '0 0 8px' }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: pal.textMuted, margin: 0, lineHeight: 1.5 }}>
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 7. ACCIÓN: COMBOS Y PAQUETES CON DESCUENTO                     */}
        {/* ============================================================== */}
        {sections.bundles && (
          <div style={{ marginBottom: '56px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 900, color: pal.primary, textTransform: 'uppercase', letterSpacing: '1px' }}>
                ✦ LA OPCIÓN QUE MÁS TE DA
              </span>
              <h2 style={{ fontSize: '1.7rem', fontWeight: 900, color: pal.text, margin: '6px 0 8px' }}>
                Elige tu Paquete con Envío Gratis y Pago en Casa
              </h2>
              <p style={{ fontSize: '0.88rem', color: pal.textMuted, margin: 0 }}>
                Aprovecha los descuentos por volumen antes de agotar existencia en bodega
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
              {/* Combo 1 */}
              <div
                onClick={() => setSelectedCombo(1)}
                style={{
                  backgroundColor: selectedCombo === 1 ? pal.primaryLight : pal.surface,
                  border: selectedCombo === 1 ? `2.5px solid ${pal.primary}` : `1px solid ${pal.border}`,
                  borderRadius: '20px',
                  padding: '24px',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.2s ease',
                }}
              >
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: pal.text, margin: '0 0 6px' }}>
                    1 Unidad
                  </h3>
                  <div style={{ fontSize: '1.6rem', fontWeight: 900, color: pal.primary, marginBottom: '6px' }}>
                    ${comboPrices[1].total.toLocaleString('es-CO')}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: pal.textMuted, marginBottom: '16px' }}>
                    Precio individual regular
                  </div>
                  <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '0.82rem', color: pal.text, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li>1x {product?.name || 'Artículo'}</li>
                    <li>Pago Contraentrega</li>
                    <li>Garantía de Satisfacción</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCombo(1);
                    setIsCheckoutModalOpen(true);
                  }}
                  style={{
                    marginTop: '20px',
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    backgroundColor: selectedCombo === 1 ? pal.primary : pal.surface,
                    color: selectedCombo === 1 ? (pal.isDark ? '#0b1528' : '#ffffff') : pal.text,
                    border: `1px solid ${pal.primary}`,
                    fontWeight: 900,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                  }}
                >
                  Elegir 1 Unidad
                </button>
              </div>

              {/* Combo 2 (Popular) */}
              <div
                onClick={() => setSelectedCombo(2)}
                style={{
                  backgroundColor: selectedCombo === 2 ? pal.primaryLight : pal.surface,
                  border: selectedCombo === 2 ? `2.5px solid ${pal.primary}` : `1.5px solid ${pal.primary}`,
                  borderRadius: '20px',
                  padding: '24px',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: `0 12px 30px -10px ${pal.primary}40`,
                  transition: 'all 0.2s ease',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: pal.primary,
                    color: pal.isDark ? '#0b1528' : '#ffffff',
                    padding: '4px 14px',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    letterSpacing: '0.5px',
                  }}
                >
                  ★ MÁS VENDIDO (RECOMENDADO)
                </div>

                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: pal.text, margin: '6px 0 6px' }}>
                    Lleva 2 Unidades
                  </h3>
                  <div style={{ fontSize: '1.6rem', fontWeight: 900, color: pal.primary, marginBottom: '6px' }}>
                    ${comboPrices[2].total.toLocaleString('es-CO')}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#16a34a', fontWeight: 800, marginBottom: '16px' }}>
                    ¡Ahorras 35% + Envío Nacional Gratis!
                  </div>
                  <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '0.82rem', color: pal.text, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li><strong>2x {product?.name || 'Artículos'}</strong></li>
                    <li>Envío Prioritario Gratis</li>
                    <li>Pago Contraentrega al Recibir</li>
                    <li>Garantía de Cambio sin Costo</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCombo(2);
                    setIsCheckoutModalOpen(true);
                  }}
                  style={{
                    marginTop: '20px',
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    backgroundColor: pal.primary,
                    color: pal.isDark ? '#0b1528' : '#ffffff',
                    border: 'none',
                    fontWeight: 900,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                  }}
                >
                  Pedir Pack Dúo (35% OFF)
                </button>
              </div>

              {/* Combo 3 */}
              <div
                onClick={() => setSelectedCombo(3)}
                style={{
                  backgroundColor: selectedCombo === 3 ? pal.primaryLight : pal.surface,
                  border: selectedCombo === 3 ? `2.5px solid ${pal.primary}` : `1px solid ${pal.border}`,
                  borderRadius: '20px',
                  padding: '24px',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.2s ease',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    right: '16px',
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '0.7rem',
                    fontWeight: 900,
                  }}
                >
                  50% OFF
                </div>

                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: pal.text, margin: '6px 0 6px' }}>
                    Lleva 3 Unidades
                  </h3>
                  <div style={{ fontSize: '1.6rem', fontWeight: 900, color: pal.primary, marginBottom: '6px' }}>
                    ${comboPrices[3].total.toLocaleString('es-CO')}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#16a34a', fontWeight: 800, marginBottom: '16px' }}>
                    ¡50% Descuento + Regalo Sorpresa!
                  </div>
                  <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '0.82rem', color: pal.text, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li><strong>3x {product?.name || 'Artículos'}</strong></li>
                    <li>Envío Exprés Gratis a Casa</li>
                    <li>Regalo Sorpresa Exclusivo</li>
                    <li>Pago Contraentrega en Efectivo</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCombo(3);
                    setIsCheckoutModalOpen(true);
                  }}
                  style={{
                    marginTop: '20px',
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    backgroundColor: selectedCombo === 3 ? pal.primary : pal.surface,
                    color: selectedCombo === 3 ? (pal.isDark ? '#0b1528' : '#ffffff') : pal.text,
                    border: `1px solid ${pal.primary}`,
                    fontWeight: 900,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                  }}
                >
                  Pedir Pack Familiar (50% OFF)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 8. DESEO: TESTIMONIOS CON FOTOS Y OPINIONES VERIFICADAS        */}
        {/* ============================================================== */}
        {sections.testimonials && (
          <div style={{ marginBottom: '56px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 900, color: pal.primary, textTransform: 'uppercase', letterSpacing: '1px' }}>
                ✦ CLIENTES VERIFICADOS
              </span>
              <h2 style={{ fontSize: '1.7rem', fontWeight: 900, color: pal.text, margin: '6px 0 0' }}>
                Lo que dicen quienes ya compraron en Colombia
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {[
                {
                  name: 'Camila Restrepo',
                  city: 'Bogotá D.C.',
                  stars: 5,
                  comment: '¡Me llegó en solo 2 días a Bogotá! La calidad de los materiales superó todas mis expectativas y el pago contraentrega me dio total confianza. 10/10.',
                  photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
                },
                {
                  name: 'Santiago Morales',
                  city: 'Medellín, Antioquia',
                  stars: 5,
                  comment: 'Aproveché la oferta de 2 unidades para regalarle una a mi hermano. La atención por WhatsApp fue inmediata y el repartidor muy amable.',
                  photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
                },
                {
                  name: 'Valeria Gómez',
                  city: 'Cali, Valle',
                  stars: 5,
                  comment: 'Tenía miedo de que fuera publicidad engañosa pero al abrir el paquete comprobé que es idéntico a las fotos. Lo recomiendo con los ojos cerrados.',
                  photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                },
              ].map((t, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: pal.surface,
                    padding: '24px',
                    borderRadius: '20px',
                    border: `1px solid ${pal.border}`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                      <img
                        src={t.photo}
                        alt={t.name}
                        style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 900, fontSize: '0.92rem', color: pal.text }}>
                          {t.name}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: pal.textMuted }}>
                          {t.city} • <span style={{ color: '#16a34a', fontWeight: 800 }}>✓ Compra Verificada</span>
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', color: '#f59e0b', marginBottom: '8px' }}>
                      {[...Array(t.stars)].map((_, s) => (
                        <Star key={s} size={15} fill="#f59e0b" color="#f59e0b" />
                      ))}
                    </div>
                    <p style={{ fontSize: '0.85rem', color: pal.text, margin: 0, lineHeight: 1.5, fontStyle: 'italic' }}>
                      "{t.comment}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 9. ACCIÓN: PREGUNTAS FRECUENTES (FAQ ACORDEÓN)                */}
        {/* ============================================================== */}
        {sections.faq && (
          <div style={{ maxWidth: '720px', margin: '0 auto 56px' }}>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 900, color: pal.primary, textTransform: 'uppercase', letterSpacing: '1px' }}>
                ✦ RESOLVEMOS TUS DUDAS
              </span>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: pal.text, margin: '6px 0 0' }}>
                Preguntas Frecuentes
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                {
                  q: '¿Cómo funciona el pago contraentrega?',
                  a: 'Es muy sencillo: Haces tu pedido completando el formulario. Nosotros despachamos el paquete y tú le pagas en efectivo o transferencia directa al mensajero cuando llegue a tu casa u oficina.',
                },
                {
                  q: '¿Cuánto tiempo tarda en llegar mi pedido?',
                  a: 'En ciudades principales como Bogotá, Medellín y Cali tarda de 1 a 2 días hábiles. En otras ciudades y municipios de Colombia tarda de 2 a 4 días hábiles.',
                },
                {
                  q: '¿Qué pasa si el producto no es lo que esperaba o llega con daños?',
                  a: 'Contamos con Garantía de Satisfacción 100%. Nos escribes directamente por WhatsApp y gestionamos el cambio inmediato o solución sin costo para ti.',
                },
                {
                  q: '¿El envío tiene algún costo extra?',
                  a: '¡Hoy el envío es 100% GRATIS a nivel nacional si compras los paquetes de 2 o 3 unidades!',
                },
              ].map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: pal.surface,
                      borderRadius: '16px',
                      border: `1px solid ${pal.border}`,
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '16px 20px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: pal.text,
                        fontWeight: 800,
                        fontSize: '0.92rem',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                          color: pal.primary,
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: '0 20px 18px',
                          fontSize: '0.85rem',
                          color: pal.textMuted,
                          lineHeight: 1.5,
                        }}
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer simple de la tienda */}
        <footer
          style={{
            borderTop: `1px solid ${pal.border}`,
            paddingTop: '24px',
            textAlign: 'center',
            fontSize: '0.78rem',
            color: pal.textMuted,
          }}
        >
          <p style={{ margin: '0 0 6px', fontWeight: 700, color: pal.text }}>
            {store?.name || 'Tienda Oficial'} • Envíos Seguros a Toda Colombia
          </p>
          <p style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '6px', justifyContent: 'center' }}>
            <span>Tecnología y logística impulsada por</span>
            <img src="/zeply-logo.png" alt="Zeply" style={{ height: '16px', width: 'auto', filter: pal.isDark ? 'brightness(0) invert(1)' : 'none' }} />
          </p>
        </footer>
      </div>

      {/* ============================================================== */}
      {/* 10. STICKY BOTTOM BAR: BARRA FLOTANTE DE COMPRA                */}
      {/* ============================================================== */}
      {sections.stickyCta && (
        <div
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 60,
            backgroundColor: pal.surface,
            borderTop: `1px solid ${pal.border}`,
            padding: '12px 20px',
            boxShadow: '0 -10px 25px rgba(0,0,0,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div style={{ display: 'none', alignItems: 'center', gap: '12px' }} className="show-desktop-bar">
            <img
              src={productImages[0]}
              alt={product?.name}
              style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover' }}
            />
            <div>
              <div style={{ fontWeight: 900, fontSize: '0.9rem', color: pal.text }}>
                {product?.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: pal.primary, fontWeight: 800 }}>
                ${currentCombo.total.toLocaleString('es-CO')} COP • {currentCombo.label}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', maxWidth: '420px', marginLeft: 'auto' }}>
            <button
              type="button"
              onClick={() => setIsCheckoutModalOpen(true)}
              className={`cta-funnel-btn ${widgets.ctaAnimation}`}
              style={{
                flex: 1,
                padding: '14px 18px',
                borderRadius: '14px',
                backgroundColor: pal.primary,
                color: pal.isDark ? '#0b1528' : '#ffffff',
                border: 'none',
                fontWeight: 900,
                fontSize: '0.95rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: `0 6px 18px ${pal.primary}50`,
              }}
            >
              <ShoppingBag size={18} />
              <span>PEDIR AHORA • PAGO CONTRAENTREGA</span>
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 11. TOAST FLOTANTE DE COMPRAS RECIENTES                        */}
      {/* ============================================================== */}
      {recentToast && (
        <div
          style={{
            position: 'fixed',
            bottom: '84px',
            left: '20px',
            zIndex: 70,
            backgroundColor: pal.isDark ? '#0f172a' : '#ffffff',
            color: pal.text,
            padding: '12px 16px',
            borderRadius: '16px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
            border: `1px solid ${pal.border}`,
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            maxWidth: '320px',
            animation: 'slideInToast 0.4s ease',
          }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: '#dcfce7',
              color: '#16a34a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              fontSize: '1rem',
              flexShrink: 0,
            }}
          >
            ✓
          </div>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 900, color: pal.text }}>
              {recentToast.name} de {recentToast.city}
            </div>
            <div style={{ fontSize: '0.72rem', color: pal.textMuted }}>
              Acaba de pedir con pago contraentrega hace {recentToast.mins} min
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 12. MODAL OFICIAL: CHECKOUT DE PAGO CONTRAENTREGA (COD)        */}
      {/* ============================================================== */}
      {isCheckoutModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: 'rgba(11, 21, 40, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
          onClick={() => setIsCheckoutModalOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '540px',
              maxHeight: '92vh',
              overflowY: 'auto',
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '24px',
              position: 'relative',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.4)',
              border: '1px solid #e2e8f0',
              color: '#0f172a',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón Cerrar */}
            <button
              onClick={() => setIsCheckoutModalOpen(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#f1f5f9',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#64748b',
              }}
            >
              <X size={16} />
            </button>

            {/* Encabezado del Modal */}
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#dcfce7',
                  color: '#16a34a',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontWeight: 900,
                  marginBottom: '8px',
                }}
              >
                <span>🇨🇴 PAGO CONTRAENTREGA</span>
              </div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0f172a', margin: '0 0 4px' }}>
                Completa tus datos de envío
              </h2>
              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
                Pagas en efectivo al recibir tu paquete en casa
              </p>
            </div>

            {/* Resumen del Paquete Seleccionado */}
            <div
              style={{
                backgroundColor: '#f8fafc',
                padding: '14px',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img
                  src={productImages[0]}
                  alt="Thumb"
                  style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a' }}>
                    {product?.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    {currentCombo.label} {selectedSize ? `• ${selectedSize}` : ''} {selectedColor ? `• ${selectedColor}` : ''}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 900, fontSize: '1.05rem', color: '#16a34a' }}>
                  ${currentCombo.total.toLocaleString('es-CO')}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#16a34a', fontWeight: 800 }}>Envío Gratis</div>
              </div>
            </div>

            {/* Selector Rápido de Unidades en Modal */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '6px' }}>
                ¿Deseas cambiar tu combo con descuento?
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {[1, 2, 3].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setSelectedCombo(num)}
                    style={{
                      padding: '8px 6px',
                      borderRadius: '10px',
                      border: selectedCombo === num ? '2px solid #0050f0' : '1px solid #cbd5e1',
                      backgroundColor: selectedCombo === num ? '#eff6ff' : '#ffffff',
                      color: selectedCombo === num ? '#0050f0' : '#475569',
                      fontWeight: 800,
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      textAlign: 'center',
                    }}
                  >
                    <div>{num} {num === 1 ? 'Unidad' : 'Unidades'}</div>
                    <div style={{ fontWeight: 900 }}>${comboPrices[num].total.toLocaleString('es-CO')}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Formulario de Datos del Cliente */}
            <form onSubmit={handleConfirmCodOrder} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                  Nombre y Apellidos *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Camila Restrepo"
                  value={checkoutData.name}
                  onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                  Número de Celular / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Ej: 312 456 7890"
                  value={checkoutData.phone}
                  onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                    Departamento *
                  </label>
                  <select
                    value={checkoutData.department}
                    onChange={(e) => setCheckoutData({ ...checkoutData, department: e.target.value })}
                    style={{ width: '100%', padding: '9px 10px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', backgroundColor: '#fff', boxSizing: 'border-box' }}
                  >
                    {COLOMBIAN_DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                    Ciudad o Municipio *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Medellín"
                    value={checkoutData.city}
                    onChange={(e) => setCheckoutData({ ...checkoutData, city: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                    Barrio
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Poblado"
                    value={checkoutData.barrio}
                    onChange={(e) => setCheckoutData({ ...checkoutData, barrio: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                    Dirección Exacta de Entrega *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Calle, Carrera, Apto, Torre"
                    value={checkoutData.address}
                    onChange={(e) => setCheckoutData({ ...checkoutData, address: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                  Notas para el Mensajero (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ej: Dejar en portería si no estoy..."
                  value={checkoutData.notes}
                  onChange={(e) => setCheckoutData({ ...checkoutData, notes: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.82rem', boxSizing: 'border-box' }}
                />
              </div>

              {/* Botón de Confirmación Directo a WhatsApp */}
              <button
                type="submit"
                disabled={checkoutLoading}
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '16px',
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  border: 'none',
                  fontWeight: 900,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  marginTop: '10px',
                  boxShadow: '0 8px 20px rgba(22, 163, 74, 0.4)',
                }}
              >
                <WhatsAppIcon size={22} color="#ffffff" />
                <span>{checkoutLoading ? 'Procesando Orden...' : 'CONFIRMAR PEDIDO CONTRAENTREGA'}</span>
              </button>

              <div style={{ textAlign: 'center', fontSize: '0.72rem', color: '#64748b', marginTop: '4px' }}>
                🔒 Tus datos están 100% protegidos. Te enviaremos el número de guía por WhatsApp.
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 13. EXIT-INTENT POPUP (RETENCIÓN DE SALIDA CON DESCUENTO)       */}
      {/* ============================================================== */}
      {isExitPopupOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
          onClick={() => setIsExitPopupOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '440px',
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '28px 24px',
              textAlign: 'center',
              position: 'relative',
              boxShadow: '0 25px 60px -15px rgba(0,0,0,0.4)',
              color: '#0f172a',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsExitPopupOpen(false)}
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                backgroundColor: '#f1f5f9',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#64748b',
              }}
            >
              <X size={16} />
            </button>

            <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🎁</div>
            <span
              style={{
                backgroundColor: '#fef3c7',
                color: '#b45309',
                fontSize: '0.72rem',
                fontWeight: 900,
                padding: '3px 10px',
                borderRadius: '999px',
                display: 'inline-block',
                marginBottom: '8px',
              }}
            >
              ¡ESPERA! NO TE VAYAS CON LAS MANOS VACÍAS
            </span>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0f172a', margin: '0 0 8px' }}>
              Te regalamos 10% adicional HOY
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '0 auto 20px', lineHeight: 1.4 }}>
              Si confirmas tu pedido en los próximos 5 minutos, aplicamos 10% de descuento directo en tu orden con pago contraentrega.
            </p>

            <button
              type="button"
              onClick={() => {
                setIsExitPopupOpen(false);
                setIsCheckoutModalOpen(true);
              }}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '14px',
                backgroundColor: '#16a34a',
                color: '#ffffff',
                border: 'none',
                fontWeight: 900,
                fontSize: '0.95rem',
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(22, 163, 74, 0.4)',
              }}
            >
              ¡SÍ, APROVECHAR 10% EXTRA AHORA!
            </button>

            <button
              type="button"
              onClick={() => setIsExitPopupOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#94a3b8',
                fontSize: '0.78rem',
                marginTop: '12px',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              No gracias, prefiero pagar el precio regular
            </button>
          </div>
        </div>
      )}

      {/* Estilos Dinámicos de Animación */}
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes slideInToast {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.02); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-4px); }
          40%, 80% { transform: translateX(4px); }
        }
        .cta-funnel-btn.pulse {
          animation: pulse 2s infinite;
        }
        .cta-funnel-btn.shake {
          animation: shake 3s infinite;
        }
        @media (min-width: 768px) {
          .show-desktop-bar {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
}
