import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import JewelryThemeCustomizer from '../components/dashboard/JewelryThemeCustomizer';
import FragranceNoirCustomizer from '../components/dashboard/FragranceNoirCustomizer';
import { 
  Store, 
  Package, 
  ShoppingBag, 
  BookOpen, 
  Settings, 
  LogOut, 
  Plus, 
  Search, 
  Trash2, 
  Edit, 
  ExternalLink, 
  Download, 
  QrCode, 
  MessageCircle, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  Truck, 
  XCircle, 
  DollarSign, 
  Sparkles, 
  Share2, 
  Check, 
  AlertCircle,
  Eye,
  Filter,
  Layers,
  ArrowRight,
  Palette,
  Tag,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Upload,
  Image as ImageIcon,
  Copy,
  RotateCcw,
  Calendar,
  Percent,
  BarChart3,
  PieChart,
  Sliders,
  HelpCircle,
  MapPin,
  Globe,
  FileText,
  Star,
  Activity,
  Home,
  ShoppingCart,
  Users,
  Rocket,
  Bell,
  Heart
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { downloadStorePdfCatalog } from '../lib/pdfGenerator';
import { processImageToWebP } from '../lib/imageProcessor';
import confetti from 'canvas-confetti';
import EmyLandingFunnel, { LANDING_PALETTES, SALES_ANGLES } from '../components/EmyLandingFunnel';
import EmyLandingProgressModal from '../components/EmyLandingProgressModal';
import DashboardOverview from '../components/dashboard/DashboardOverview';

// Iconos oficiales de Redes Sociales en SVG de alta resolución
const InstagramLogo = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#ig-grad-dashboard)" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    <defs>
      <linearGradient id="ig-grad-dashboard" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f58529" />
        <stop offset="0.5" stopColor="#dd2a7b" />
        <stop offset="1" stopColor="#8134af" />
      </linearGradient>
    </defs>
  </svg>
);

const TikTokLogo = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-2.891 2.891 2.897 2.897 0 0 1-2.892-2.891 2.897 2.897 0 0 1 2.892-2.891c.338 0 .66.059.958.167V9.452a6.333 6.333 0 0 0-.958-.073A6.344 6.344 0 0 0 3.09 15.723a6.344 6.344 0 0 0 6.344 6.344 6.344 6.344 0 0 0 6.344-6.344V8.411a8.214 8.214 0 0 0 3.811 1.488V6.686z" fill="#000000" />
  </svg>
);

const FacebookLogo = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#1877F2">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const WhatsAppOfficialLogo = ({ size = 20, color = '#25D366' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);


// Presets de opciones dinámicas según nicho de negocio
const NICHE_OPTIONS = {
  calzado: {
    label: 'Calzado, Sneakers & Zapatos',
    sizes: ['35', '36', '37', '38', '39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Negro', hex: '#0f172a' },
      { name: 'Blanco', hex: '#ffffff' },
      { name: 'Gris Asfalto', hex: '#64748b' },
      { name: 'Azul Marino', hex: '#1e3a8a' },
      { name: 'Café Miel', hex: '#854d0e' },
      { name: 'Rojo Deportivo', hex: '#dc2626' },
      { name: 'Beige / Arena', hex: '#d4b996' },
    ],
    categories: ['Sneakers Urbanos', 'Calzado Deportivo', 'Botas de Cuero', 'Mocasines Formales', 'Sandalias'],
    defaultImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
  },
  relojes: {
    label: 'Relojería Fina & Cronógrafos',
    sizes: ['Caja 38mm', 'Caja 40mm', 'Caja 42mm', 'Caja 44mm', 'Caja 46mm', 'Correa Ajustable'],
    colors: [
      { name: 'Plata Acero', hex: '#cbd5e1' },
      { name: 'Negro Mate', hex: '#0f172a' },
      { name: 'Oro Clásico', hex: '#eab308' },
      { name: 'Oro Rosa', hex: '#fb7185' },
      { name: 'Cuero Café', hex: '#78350f' },
    ],
    categories: ['Cronógrafos Automáticos', 'Relojes de Lujo', 'Smartwatches Híbridos', 'Relojes Deportivos', 'Correas'],
    defaultImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80',
  },

  ropa: {
    label: 'Ropa & Moda Streetwear',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Negro', hex: '#0f172a' },
      { name: 'Blanco', hex: '#ffffff' },
      { name: 'Beige', hex: '#d4b996' },
      { name: 'Azul Navy', hex: '#1e3a8a' },
      { name: 'Verde Militar', hex: '#3f6212' },
      { name: 'Rosa Pastel', hex: '#f472b6' },
      { name: 'Rojo Carmesí', hex: '#dc2626' },
    ],
    categories: ['Chaquetas & Abrigos', 'Vestidos', 'Camisas & Tops', 'Pantalones & Jeans', 'Conjuntos', 'Básicos'],
    defaultImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
  },
  joyeria: {
    label: 'Joyería & Relojería Fina',
    materials: ['Oro 18K', 'Plata Ley 925', 'Baño de Oro 24K', 'Acero Quirúrgico 316L', 'Oro Rosa'],
    sizes: ['Talla 5', 'Talla 6', 'Talla 7', 'Talla 8', 'Talla 9', 'Cadena 45cm', 'Cadena 50cm', 'Cadena 55cm'],
    categories: ['Anillos Solitarios', 'Relojes Cronógrafo', 'Cadenas & Dijes', 'Aretes & Candongas', 'Pulseras Tennis'],
    colors: [
      { name: 'Oro Amarillo', hex: '#eab308' },
      { name: 'Plata', hex: '#cbd5e1' },
      { name: 'Oro Rosa', hex: '#fb7185' },
      { name: 'Negro Titanio', hex: '#1e293b' },
    ],
    defaultImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
  },
  perfumeria: {
    label: 'Perfumería & Fragancias',
    sizes: ['30 ml', '50 ml', '75 ml', '100 ml', '200 ml'],
    concentrations: ['Parfum Concentré', 'Eau de Parfum (EDP)', 'Eau de Toilette (EDT)', 'Body Splash'],
    categories: ['Perfumes Masculinos', 'Fragancias Femeninas', 'Unisex Nicho', 'Decants & Sets de Regalo'],
    colors: [
      { name: 'Dorado Ámbar', hex: '#d97706' },
      { name: 'Cristalino', hex: '#e2e8f0' },
      { name: 'Azul Marino', hex: '#1d4ed8' },
    ],
    defaultImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format&fit=crop&q=80',
  },
  celulares: {
    label: 'Celulares & Tecnología',
    sizes: ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB'],
    conditions: ['Nuevo Sellado en Caja', 'Open Box Garantizado', 'Reacondicionado Grado A'],
    categories: ['iPhones Libres', 'Samsung Galaxy', 'AirPods & Audífonos', 'Smartwatches', 'Accesorios MagSafe'],
    colors: [
      { name: 'Negro Espacial', hex: '#0f172a' },
      { name: 'Titanio Natural', hex: '#94a3b8' },
      { name: 'Blanco Estelar', hex: '#f8fafc' },
      { name: 'Azul Sierra', hex: '#38bdf8' },
    ],
    defaultImage: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
  },
  default: {
    label: 'Tienda General Multicategoría',
    sizes: ['Estándar', 'Pequeño', 'Mediano', 'Grande'],
    colors: [
      { name: 'Negro', hex: '#0f172a' },
      { name: 'Blanco', hex: '#ffffff' },
      { name: 'Azul', hex: '#0284c7' },
      { name: 'Dorado', hex: '#d97706' },
    ],
    categories: ['Destacados', 'Ofertas de Temporada', 'Nuevos Ingresos', 'Más Vendidos'],
    defaultImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
  },
};

// Límites según plan
const PLAN_LIMITS = {
  BASIC: { maxProducts: 30, maxBanners: 2, name: 'Plan Básico', priceCOP: 29900 },
  STARTER: { maxProducts: 100, maxBanners: 3, name: 'Plan Starter', priceCOP: 49900 },
  PRO: { maxProducts: 9999, maxBanners: 6, name: 'Plan Pro VIP', priceCOP: 89900 },
};

const MONTH_NAMES = [
  'Todo el Año',
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

// Datos simulados por mes para que el filtro de meses sea 100% interactivo
const MONTH_MULTIPLIERS = {
  'Todo el Año': { factor: 1.0, ordersCount: 14, visits: 2450, growth: '+18.4%' },
  'Enero': { factor: 0.65, ordersCount: 7, visits: 1350, growth: '+8.2%' },
  'Febrero': { factor: 0.78, ordersCount: 9, visits: 1600, growth: '+12.1%' },
  'Marzo': { factor: 0.92, ordersCount: 11, visits: 1950, growth: '+15.3%' },
  'Abril': { factor: 0.88, ordersCount: 10, visits: 1820, growth: '+10.5%' },
  'Mayo': { factor: 1.25, ordersCount: 16, visits: 2780, growth: '+28.0%' }, // Mes de Madres
  'Junio': { factor: 1.05, ordersCount: 13, visits: 2200, growth: '+14.2%' },
  'Julio': { factor: 0.95, ordersCount: 11, visits: 1900, growth: '+9.8%' },
  'Agosto': { factor: 0.90, ordersCount: 10, visits: 1850, growth: '+11.0%' },
  'Septiembre': { factor: 1.15, ordersCount: 14, visits: 2400, growth: '+21.5%' }, // Amor y Amistad
  'Octubre': { factor: 1.10, ordersCount: 13, visits: 2350, growth: '+17.3%' },
  'Noviembre': { factor: 1.45, ordersCount: 19, visits: 3200, growth: '+35.6%' }, // Black Friday
  'Diciembre': { factor: 1.85, ordersCount: 26, visits: 4500, growth: '+52.4%' }, // Navidad
};

export default function ClientDashboard() {
  const navigate = useNavigate();

  // Estados de Tienda y Navegación
  const [store, setStore] = useState(null);
  const [activeTab, setActiveTab] = useState('overview'); // overview, createProduct, inventory, banners, orders, shipping, branding, plan
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Productos, Pedidos y Banners
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [banners, setBanners] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [toastMsg, setToastMsg] = useState('');
  // Personalización de Colores Multi-Token
  const [brandColors, setBrandColors] = useState({
    primary: '#0284c7',
    cartButton: '#0284c7',
    addToCart: '#0284c7',
    discountBadge: '#ef4444',
    titles: '#0b1528',
  });

  // Redes Sociales Oficiales
  const [socialLinks, setSocialLinks] = useState({
    instagram: 'auramodacol',
    tiktok: 'auramodaofficial',
    facebook: 'auramodajoyeria',
    whatsapp: '573124567890',
  });

  // Dominio Propio (Starter & Pro)
  const [customDomainInput, setCustomDomainInput] = useState('');
  const [customDomainSaved, setCustomDomainSaved] = useState('');

  // Edición Inline de Tarifas de Envíos
  const [editingRateId, setEditingRateId] = useState(null);
  const [editingRatePrice, setEditingRatePrice] = useState('');


  // Filtros del Dashboard Analítico
  const [dashboardMonth, setDashboardMonth] = useState('Todo el Año');
  const [dashboardOrderTimeFilter, setDashboardOrderTimeFilter] = useState('ALL'); // ALL, TODAY, YESTERDAY, 7DAYS, MONTH

  // Categorías personalizadas del comerciante
  const [customCategories, setCustomCategories] = useState([]);
  const [newCatInput, setNewCatInput] = useState('');
  const [isAddingCategory, setIsAddingCategory] = useState(false);

  // Colores personalizados del comerciante
  const [availableColors, setAvailableColors] = useState([]);
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#0284c7');
  const [isAddingColor, setIsAddingColor] = useState(false);

  // Estados de carga de imágenes a WebP
  const [isConvertingImage, setIsConvertingImage] = useState(false);
  const [isConvertingBanner, setIsConvertingBanner] = useState(false);

  // Módulo de Configuración de Envíos y Transportadoras
  const [shippingConfig, setShippingConfig] = useState({
    freeShippingThreshold: 150000,
    rates: [
      { id: '1', city: 'Bogotá D.C. (Local)', price: 9500, time: '1 a 2 días hábiles' },
      { id: '2', city: 'Medellín & Valle de Aburrá', price: 12000, time: '1 a 2 días hábiles' },
      { id: '3', city: 'Cali & Valle del Cauca', price: 13000, time: '2 a 3 días hábiles' },
      { id: '4', city: 'Barranquilla & Costa Atlántica', price: 14500, time: '2 a 3 días hábiles' },
      { id: '5', city: 'Bucaramanga & Santanderes', price: 13500, time: '2 días hábiles' },
      { id: '6', city: 'Eje Cafetero (Pereira, Manizales, Armenia)', price: 12500, time: '2 días hábiles' },
      { id: '7', city: 'Resto del País / Destinos Especiales', price: 18000, time: '3 a 5 días hábiles' },
    ],
    carriers: [
      { name: 'Inter Rapidísimo', active: true },
      { name: 'Coordinadora', active: true },
      { name: 'Servientrega', active: true },
      { name: 'Envía', active: true },
      { name: 'TCC', active: true },
      { name: 'Domicilio Express en Moto', active: true },
    ],
  });

  const [newCityRate, setNewCityRate] = useState({ city: '', price: '', time: '2 a 3 días hábiles' });
  const [newCarrierName, setNewCarrierName] = useState('');

  // Formulario Dinámico de Creación de Producto
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    category: '',
    brand: '',
    price: '',
    compare_at_price: '',
    cost_price: '',
    sku: '',
    stock: 15,
    selectedSizes: ['S', 'M', 'L'],
    selectedColors: ['Negro', 'Blanco'],
    images: ['', '', ''],
    colorImages: {},
    is_active: true,
    free_shipping: false,
    allow_cod: true,
    tags: '',
    seo_title: '',
    seo_description: '',
    slug: '',
  });

  // Módulo de Cupones y Descuentos (Estilo Tiendanube)
  const [coupons, setCoupons] = useState([
    { id: 'c-1', code: 'PROMO10', type: 'percentage', value: 10, minPurchase: 100000, active: true, uses: 14 },
    { id: 'c-2', code: 'ENVIOGRATIS', type: 'free_shipping', value: 0, minPurchase: 150000, active: true, uses: 32 },
    { id: 'c-3', code: 'VIP20K', type: 'fixed', value: 20000, minPurchase: 200000, active: true, uses: 8 },
  ]);
  const [showNewCouponModal, setShowNewCouponModal] = useState(false);
  const [newCouponForm, setNewCouponForm] = useState({
    code: '',
    type: 'percentage',
    value: 10,
    minPurchase: 0,
  });

  // Módulo Escoge tu Diseño / Temas de Tienda (Estilo Tiendanube)
  const [selectedTheme, setSelectedTheme] = useState('atlantico-moda');

  // Formulario de Banners con soporte de texto en imagen vs overlay
  const [bannerForm, setBannerForm] = useState({
    title: '',
    subtitle: '',
    buttonText: 'Ver Colección',
    linkCategory: '',
    image: '',
    textMode: 'overlay', // 'overlay' | 'image_only'
    active: true,
  });

  // Modales y Gestión de Pedidos CRM
  const safeGetOrderItems = (rawItems) => {
    if (!rawItems) return [];
    if (Array.isArray(rawItems)) return rawItems;
    if (typeof rawItems === 'string') {
      try {
        const parsed = JSON.parse(rawItems);
        if (Array.isArray(parsed)) return parsed;
        if (typeof parsed === 'object' && parsed !== null) return Object.values(parsed);
      } catch (e) {
        return [];
      }
    }
    if (typeof rawItems === 'object' && rawItems !== null) {
      return Object.values(rawItems);
    }
    return [];
  };

  const [selectedOrderForModal, setSelectedOrderForModal] = useState(null);
  const [dispatchOrderModal, setDispatchOrderModal] = useState(null);
  const [dispatchCarrier, setDispatchCarrier] = useState('Coordinadora');
  const [dispatchTrackingNumber, setDispatchTrackingNumber] = useState('');
  const [notificationModalOrder, setNotificationModalOrder] = useState(null);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [copiedToast, setCopiedToast] = useState(false);

  // Paginación de Inventario (20 por página)
  const [inventoryPage, setInventoryPage] = useState(1);

  // Sub-pestaña para Perfil & Ajustes ('general' | 'policies')
  const [profileSubTab, setProfileSubTab] = useState('general');

  // Control de Stock por Talla / Variante
  const [useSizeStock, setUseSizeStock] = useState(false);
  const [stockBySize, setStockBySize] = useState({});

  // Creador de Landing de Producto ($1.000 COP)
  const [landingProductId, setLandingProductId] = useState('');
  const [landingPaletteId, setLandingPaletteId] = useState('premium-grafito');
  const [landingFormat, setLandingFormat] = useState('web'); // 'web' vs 'image'
  const [landingAngleId, setLandingAngleId] = useState('dolor');
  const [landingSections, setLandingSections] = useState({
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
  });
  const [landingWidgets, setLandingWidgets] = useState({
    countdown: true,
    limitedStock: true,
    liveViewers: true,
    exitPopup: true,
    ctaAnimation: 'pulse', // 'pulse', 'shake', 'glow'
  });
  const [isProgressModalOpen, setIsProgressModalOpen] = useState(false);
  const [landingHook, setLandingHook] = useState('');
  const [landingPain, setLandingPain] = useState('');
  const [landingBenefit1, setLandingBenefit1] = useState('');
  const [landingBenefit2, setLandingBenefit2] = useState('');
  const [landingBenefit3, setLandingBenefit3] = useState('');
  const [landingOffer, setLandingOffer] = useState('Paga al Recibir en Casa (Contraentrega) + 30% Descuento');
  const [landingUrgency, setLandingUrgency] = useState('Oferta válida solo por los próximos 15 minutos');
  const [isGeneratingLanding, setIsGeneratingLanding] = useState(false);
  const [generatedLanding, setGeneratedLanding] = useState(null);
  const [landingCopied, setLandingCopied] = useState(false);
  const [showLandingPreviewModal, setShowLandingPreviewModal] = useState(false);
  const [selectedFunnelCombo, setSelectedFunnelCombo] = useState(2);
  const [funnelSelectedImage, setFunnelSelectedImage] = useState(0);
  const [funnelSelectedSize, setFunnelSelectedSize] = useState('');
  const [funnelSelectedColor, setFunnelSelectedColor] = useState('');

  // Banner Intermedio / Temático de Sección
  const [interstitialBannerForm, setInterstitialBannerForm] = useState({
    tag: 'ALTA TECNOLOGÍA & AUDIO',
    title: 'Sonido Inmersivo de Alta Fidelidad',
    subtitle: 'Cancelación de ruido activa y hasta 40 horas de batería continua.',
    btnText: 'Ver Audífonos & Sonido →',
    category: 'Accesorios',
    bg: 'linear-gradient(135deg, #0284c7 0%, #1e1b4b 100%)',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
  });

  // Formulario de Perfil & Ajustes de Tienda
  const [profileForm, setProfileForm] = useState({
    name: '',
    slogan: '',
    niche: 'ropa',
    whatsapp: '',
    support_whatsapp: '',
    floating_whatsapp: true,
    instagram: '',
    tiktok: '',
    facebook: '',
    shipping_policy: '',
    returns_policy: '',
    terms_policy: '',
  });

  // Configuración de Secciones y Banners de la Landing de Ropa y Calzado & Temas
  const [clothingCustomConfig, setClothingCustomConfig] = useState({
    currency: 'COP',
    announcementText: '⚡ OFERTA DE TEMPORADA: Hasta 40% OFF en Calzado y 2x1 en Ropa Seleccionada • Envío Gratis en compras > $150.000 COP',
    freeShippingThreshold: 150000,
    promoTimerHours: 4,
    // Hero Banner Principal
    hero_title: 'Calzado Ergonómico y Moda Urbana Sin Límites.',
    hero_subtitle: 'Descubre sneakers de alto rendimiento y prendas streetwear fabricadas con tejidos pesados de máxima durabilidad. Tallas exactas, entrega rápida y pago 100% seguro.',
    hero_cta_explore: 'Explorar Todo el Catálogo',
    hero_cta_promo: 'Aprovechar 2x1 en Calzado',
    hero_images: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80\nhttps://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80\nhttps://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80\nhttps://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=800&q=80',
    // Banners de Ofertas Clave
    banner2x1_title: '2x1 en Sneakers Urbanos',
    banner2x1_desc: 'Lleva 2 pares y el de menor valor te sale gratis. ¡Aplica automáticamente en el checkout!',
    banner2x1_cta: 'Aprovechar 2x1 →',
    banner40_title: 'Hoodies & Chaquetas',
    banner40_desc: 'Prendas urbanas de colección con hasta 40% de descuento directo en referencias seleccionadas.',
    banner40_cta: 'Comprar Ropa →',
    bannerFree_title: 'Arma tu Look & Ahorra',
    bannerFree_desc: 'Arma tu combo con 1 calzado + 1 prenda y recibe flete prioritario gratis a toda Colombia.',
    bannerFree_cta: 'Crear mi Outfit →',
    // Especialidades de la Tienda (Categorías)
    cat1_title: 'Sneakers & Calzado',
    cat1_image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80',
    cat2_title: 'Chaquetas & Hoodies',
    cat2_image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
    cat3_title: 'Camisetas & Tops',
    cat3_image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80',
    cat4_title: 'Pantalones & Joggers',
    cat4_image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80',
    // Banners Verticales Editoriales
    vertical1_tag: '🔥 Drop Exclusivo',
    vertical1_title: 'Sneakers High-Top & Siluetas Urbanas',
    vertical1_desc: 'Ediciones limitadas diseñadas para resistir el asfalto. Amortiguación reactiva y estilo contemporáneo.',
    vertical1_cta: 'Explorar Calzado',
    vertical1_image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    vertical2_tag: '⚡ Streetwear Heavyweight',
    vertical2_title: 'Chaquetas & Capuchas 100% Algodón',
    vertical2_desc: 'Prendas confeccionadas con gramaje pesado para máxima estructura, caída impecable y calidez.',
    vertical2_cta: 'Ver Colección Ropa',
    vertical2_image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    // Lookbook Outfit Urbano All-Black
    lookbook_title: 'Outfit Urbano All-Black',
    lookbook_subtitle: 'Hoodie Oversize Pesado 320g + Jogger Cargo Táctico + Sneakers High Pro',
    lookbook_price: 369000,
    lookbook_image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    // Banners para otros temas
    other_tag: 'EDICIÓN ESPECIAL & LANZAMIENTOS',
    other_title: 'Colección Destacada con Envíos Prioritarios',
    other_subtitle: 'Productos seleccionados con la mejor calidad y garantía garantizada.',
    other_btnText: 'Explorar Colección →',
    other_image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80'
  });

  useEffect(() => {
    loadSessionAndData();
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  const handleSaveClothingConfig = async () => {
    const slug = store?.slug || 'tienda-demo';
    const currentTheme = selectedTheme || 'clothing-and-shoes';
    localStorage.setItem(`zeply_clothing_config_${slug}`, JSON.stringify(clothingCustomConfig));
    localStorage.setItem(`zeply_theme_${slug}`, currentTheme);
    localStorage.setItem(`zeply_store_currency_${slug}`, clothingCustomConfig.currency);

    const updatedBanners = [
      {
        id: 'b1',
        campaign: '2x1',
        tag: 'OFERTA FLASH CALZADO',
        title: clothingCustomConfig.banner2x1_title,
        desc: clothingCustomConfig.banner2x1_desc,
        cta: clothingCustomConfig.banner2x1_cta,
        btnBg: '#ffffff',
        btnText: '#be123c',
        bgGradient: 'linear-gradient(135deg, #dc2626 0%, #be123c 100%)',
        tagBg: 'rgba(0, 0, 0, 0.3)'
      },
      {
        id: 'b2',
        campaign: '40off',
        tag: 'CUPÓN -40% OFF',
        title: clothingCustomConfig.banner40_title,
        desc: clothingCustomConfig.banner40_desc,
        cta: clothingCustomConfig.banner40_cta,
        btnBg: '#fbbf24',
        btnText: '#0f172a',
        bgGradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        tagBg: '#fbbf24',
        tagText: '#0f172a'
      },
      {
        id: 'b3',
        campaign: 'envio-gratis',
        tag: 'OUTFIT COMPLETO',
        title: clothingCustomConfig.bannerFree_title,
        desc: clothingCustomConfig.bannerFree_desc,
        cta: clothingCustomConfig.bannerFree_cta,
        btnBg: '#ffffff',
        btnText: '#065f46',
        bgGradient: 'linear-gradient(135deg, #047857 0%, #0f766e 100%)',
        tagBg: 'rgba(0, 0, 0, 0.3)'
      }
    ];

    localStorage.setItem(`zeply_clothing_banners_${slug}`, JSON.stringify(updatedBanners));

    const otherThemeBanner = {
      tag: clothingCustomConfig.other_tag,
      title: clothingCustomConfig.other_title,
      subtitle: clothingCustomConfig.other_subtitle,
      btnText: clothingCustomConfig.other_btnText,
      img: clothingCustomConfig.other_image,
      bg: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
    };
    localStorage.setItem(`zeply_theme_banner_${slug}`, JSON.stringify(otherThemeBanner));

    if (store?.id) {
      try {
        await supabase
          .from('tenants')
          .update({
            currency: clothingCustomConfig.currency,
            promotional_banners: updatedBanners,
            interstitial_banner: otherThemeBanner,
            selected_theme: currentTheme,
            free_shipping_threshold: clothingCustomConfig.freeShippingThreshold
          })
          .eq('id', store.id);
      } catch (err) {
        console.warn('Fallback local para tenants');
      }
    }

    setStore((prev) => ({
      ...prev,
      currency: clothingCustomConfig.currency,
      free_shipping_threshold: clothingCustomConfig.freeShippingThreshold,
      promotional_banners: updatedBanners,
      interstitial_banner: otherThemeBanner,
      selected_theme: currentTheme
    }));

    confetti({ particleCount: 70, spread: 70 });
    showToast('✓ Ajustes de la tienda, secciones, ofertas y moneda guardados correctamente.');
  };

  const loadSessionAndData = async () => {
    // 1. Obtener sesión de cliente
    const localSession = localStorage.getItem('zeply_client_session');
    let currentStore = null;

    if (localSession) {
      try {
        currentStore = JSON.parse(localSession);
        if (currentStore && !currentStore.name && currentStore.storeName) {
          currentStore.name = currentStore.storeName;
        }
      } catch (e) {
        console.warn('Error reading session');
      }
    }

    if (!currentStore) {
      currentStore = {
        id: 'tenant-demo',
        name: 'Aura Moda & Joyería',
        slug: 'aura-moda',
        whatsapp: '573124567890',
        niche: 'ropa',
        primary_color: '#0284c7',
        currency: 'COP',
        currency_symbol: '$',
        plan: 'STARTER',
        email: 'contacto@auramoda.com',
        ownerName: 'Carolina Restrepo',
      };
      localStorage.setItem('zeply_client_session', JSON.stringify(currentStore));
    }

    setStore(currentStore);

    // Inicializar configuración según nicho
    const nicheConf = NICHE_OPTIONS[currentStore.niche] || NICHE_OPTIONS.default;
    
    // Categorías base + personalizadas
    const storedCats = localStorage.getItem(`zeply_store_custom_cats_${currentStore.slug}`);
    const initialCats = storedCats ? JSON.parse(storedCats) : nicheConf.categories;
    setCustomCategories(initialCats);

    // Colores base + personalizados
    const storedColors = localStorage.getItem(`zeply_store_custom_colors_${currentStore.slug}`);
    const initialColors = storedColors ? JSON.parse(storedColors) : (nicheConf.colors || []);
    setAvailableColors(initialColors);

    // Cargar colores multi-token
    const storedTokens = localStorage.getItem(`zeply_store_colors_${currentStore.slug}`);
    if (storedTokens) {
      try {
        setBrandColors(JSON.parse(storedTokens));
      } catch (e) {
        console.warn(e);
      }
    } else if (currentStore.primary_color) {
      setBrandColors({
        primary: currentStore.primary_color,
        cartButton: currentStore.primary_color,
        addToCart: currentStore.primary_color,
        discountBadge: '#ef4444',
        titles: '#0b1528',
      });
    }

    // Cargar redes sociales y perfil
    let parsedSocial = { instagram: 'auramodacol', tiktok: 'auramodaofficial', facebook: 'auramodajoyeria', whatsapp: currentStore.whatsapp || '573124567890' };
    const storedSocial = localStorage.getItem(`zeply_store_social_${currentStore.slug}`);
    if (storedSocial) {
      try {
        parsedSocial = { ...parsedSocial, ...JSON.parse(storedSocial) };
        setSocialLinks(parsedSocial);
      } catch (e) {
        console.warn(e);
      }
    }

    setProfileForm({
      name: currentStore.name || 'Aura Moda & Joyería',
      slogan: currentStore.slogan || 'Moda y Joyería Exclusiva con despacho a toda Colombia',
      niche: currentStore.niche || 'ropa',
      whatsapp: currentStore.whatsapp || '573124567890',
      support_whatsapp: currentStore.support_whatsapp || currentStore.whatsapp || '573124567890',
      floating_whatsapp: currentStore.floating_whatsapp !== false,
      instagram: parsedSocial.instagram || 'auramodacol',
      tiktok: parsedSocial.tiktok || 'auramodaofficial',
      facebook: parsedSocial.facebook || 'auramodajoyeria',
      shipping_policy: currentStore.shipping_policy || '',
      returns_policy: currentStore.returns_policy || '',
      terms_policy: currentStore.terms_policy || '',
    });

    // Cargar dominio propio si existe
    const storedDomain = localStorage.getItem(`zeply_store_domain_${currentStore.slug}`);
    if (storedDomain) {
      setCustomDomainSaved(storedDomain);
      setCustomDomainInput(storedDomain);
    }

    // Cargar cupones guardados (Estilo Tiendanube)
    const storedCoupons = localStorage.getItem(`zeply_coupons_${currentStore.slug}`);
    if (storedCoupons) {
      try {
        setCoupons(JSON.parse(storedCoupons));
      } catch (e) {
        console.warn(e);
      }
    } else {
      localStorage.setItem(`zeply_coupons_${currentStore.slug}`, JSON.stringify([
        { id: 'c-1', code: 'PROMO10', type: 'percentage', value: 10, minPurchase: 100000, active: true, uses: 14 },
        { id: 'c-2', code: 'ENVIOGRATIS', type: 'free_shipping', value: 0, minPurchase: 150000, active: true, uses: 32 },
        { id: 'c-3', code: 'VIP20K', type: 'fixed', value: 20000, minPurchase: 200000, active: true, uses: 8 },
      ]));
    }

    // Cargar tema guardado
    const storedTheme = localStorage.getItem(`zeply_theme_${currentStore.slug}`);
    if (storedTheme) {
      setSelectedTheme(storedTheme);
    }

    // Cargar personalización de plantilla de Ropa & Calzado
    const storedClothingConfig = localStorage.getItem(`zeply_clothing_config_${currentStore.slug}`);
    if (storedClothingConfig) {
      try {
        setClothingCustomConfig((prev) => ({ ...prev, ...JSON.parse(storedClothingConfig) }));
      } catch (e) {
        console.warn(e);
      }
    } else if (currentStore.currency) {
      setClothingCustomConfig((prev) => ({ ...prev, currency: currentStore.currency }));
    }

    // Cargar banner intermedio guardado
    const storedInterstitial = localStorage.getItem(`zeply_interstitial_${currentStore.slug}`);
    if (storedInterstitial) {
      try {
        setInterstitialBannerForm(JSON.parse(storedInterstitial));
      } catch (e) {
        console.warn(e);
      }
    }

    setProductForm((prev) => ({
      ...prev,
      category: initialCats[0] || 'General',
      brand: currentStore.name ? currentStore.name.split(' ')[0] : 'Aura',
      images: [nicheConf.defaultImage, '', ''],
    }));

    // Cargar envíos
    const storedShipping = localStorage.getItem(`zeply_store_shipping_${currentStore.slug}`);
    if (storedShipping) {
      try {
        setShippingConfig(JSON.parse(storedShipping));
      } catch (e) {
        console.warn(e);
      }
    }

    // 2. Cargar productos
    const localProducts = localStorage.getItem(`zeply_store_products_${currentStore.slug}`);
    if (localProducts) {
      try {
        setProducts(JSON.parse(localProducts));
      } catch (e) {
        initDefaultProducts(currentStore);
      }
    } else {
      initDefaultProducts(currentStore);
    }

    // 3. Cargar pedidos
    const localOrders = localStorage.getItem(`zeply_store_orders_${currentStore.slug}`);
    if (localOrders) {
      try {
        setOrders(JSON.parse(localOrders));
      } catch (e) {
        initDefaultOrders(currentStore);
      }
    } else {
      initDefaultOrders(currentStore);
    }

    // 4. Cargar Banners
    const localBanners = localStorage.getItem(`zeply_store_banners_${currentStore.slug}`);
    if (localBanners) {
      try {
        setBanners(JSON.parse(localBanners));
      } catch (e) {
        initDefaultBanners(currentStore);
      }
    } else {
      initDefaultBanners(currentStore);
    }
  };

  const initDefaultProducts = (curr) => {
    const isClothing = curr.niche === 'ropa';
    const demoItems = isClothing
      ? [
          {
            id: 'prod-1',
            name: 'Chaqueta Bomber Aviator Cuero Genuino',
            description: 'Cuero premium con forro térmico satinado y cremalleras metálicas reforzadas.',
            price: 295000,
            compare_at_price: 390000,
            cost_price: 145000,
            category: 'Chaquetas & Abrigos',
            stock: 18,
            sku: 'BOM-01',
            images: [
              'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&auto=format&fit=crop&q=80',
            ],
            variations: { sizes: ['S', 'M', 'L', 'XL'], colors: ['Negro', 'Beige'] },
            sales_count: 24,
            is_active: true,
          },
          {
            id: 'prod-2',
            name: 'Vestido Midi Silk Floral Garden',
            description: 'Confección en seda estampada con caída fluida y lazo en cintura.',
            price: 189000,
            compare_at_price: 250000,
            cost_price: 85000,
            category: 'Vestidos',
            stock: 12,
            sku: 'VES-02',
            images: [
              'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80',
            ],
            variations: { sizes: ['XS', 'S', 'M'], colors: ['Rosa Pastel', 'Azul Navy'] },
            sales_count: 19,
            is_active: true,
          },
          {
            id: 'prod-3',
            name: 'Reloj Cronógrafo Signature Black Edition',
            description: 'Maquinaria de cuarzo japonesa, cristal de zafiro antirreflejo y correa de cuero genuino.',
            price: 420000,
            compare_at_price: 490000,
            cost_price: 210000,
            category: 'Relojes & Accesorios',
            stock: 8,
            sku: 'REL-03',
            images: [
              'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
            ],
            variations: { sizes: ['Única'], colors: ['Negro Mate', 'Plata'] },
            sales_count: 15,
            is_active: true,
          },
          {
            id: 'prod-4',
            name: 'Anillo Solitario Oro 18K & Circonia Suiza',
            description: 'Engaste clásico de 6 uñas con gema central de 2 quilates certificada.',
            price: 289000,
            compare_at_price: 350000,
            cost_price: 130000,
            category: 'Joyería Fina',
            stock: 14,
            sku: 'ANI-04',
            images: [
              'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
            ],
            variations: { sizes: ['Talla 6', 'Talla 7', 'Talla 8'], colors: ['Oro Amarillo', 'Plata'] },
            sales_count: 16,
            is_active: true,
          },
          {
            id: 'prod-5',
            name: 'Pantalón Cargo Wide-Leg Oversize Drill',
            description: 'Algodón drill de alto gramaje con bolsillos funcionales y ajuste tobillero.',
            price: 165000,
            compare_at_price: 210000,
            cost_price: 75000,
            category: 'Pantalones & Jeans',
            stock: 22,
            sku: 'CAR-05',
            images: [
              'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80',
            ],
            variations: { sizes: ['S', 'M', 'L'], colors: ['Verde Militar', 'Negro'] },
            sales_count: 14,
            is_active: true,
          },
          {
            id: 'prod-6',
            name: 'Blazer Entallado Crepe Elegance',
            description: 'Sastrería contemporánea con solapas italianas y botones dorados de colección.',
            price: 245000,
            compare_at_price: 320000,
            cost_price: 115000,
            category: 'Chaquetas & Abrigos',
            stock: 9,
            sku: 'BLZ-06',
            images: [
              'https://images.unsplash.com/photo-1548624149-f9b1859aa9d0?w=600&auto=format&fit=crop&q=80',
            ],
            variations: { sizes: ['XS', 'S', 'M', 'L'], colors: ['Blanco', 'Negro'] },
            sales_count: 11,
            is_active: true,
          },
          {
            id: 'prod-7',
            name: 'Camisa Lino Italiano Relaxed Fit',
            description: 'Fibra 100% natural transpirable con cuello francés y botones de nácar.',
            price: 149000,
            compare_at_price: 190000,
            cost_price: 68000,
            category: 'Camisas & Tops',
            stock: 25,
            sku: 'CAM-07',
            images: [
              'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80',
            ],
            variations: { sizes: ['S', 'M', 'L', 'XL'], colors: ['Beige', 'Blanco', 'Azul Navy'] },
            sales_count: 18,
            is_active: true,
          },
          {
            id: 'prod-8',
            name: 'Cadena Eslabón Cubano Plata Ley 925',
            description: 'Eslabones macizos diamantados de 55cm con broche de seguridad reforzado.',
            price: 185000,
            compare_at_price: 220000,
            cost_price: 82000,
            category: 'Joyería Fina',
            stock: 15,
            sku: 'CAD-08',
            images: [
              'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
            ],
            variations: { sizes: ['50 cm', '55 cm', '60 cm'], colors: ['Plata Brillante'] },
            sales_count: 12,
            is_active: true,
          },
        ]
      : [];

    setProducts(demoItems);
    localStorage.setItem(`zeply_store_products_${curr.slug}`, JSON.stringify(demoItems));
  };

  const initDefaultOrders = (curr) => {
    const demoOrders = [
      {
        id: 'ord-1044',
        order_number: '#1044',
        customer_name: 'Camila Restrepo',
        customer_phone: '573001234567',
        city: 'Medellín',
        barrio: 'El Poblado',
        address: 'Cra 43A # 1Sur-180 Apto 902',
        notes: 'Entregar en recepción con portería 24h',
        carrier: 'Coordinadora',
        tracking_number: 'CR-90234120',
        items: [{ product_name: 'Chaqueta Bomber Cuero', quantity: 1, size: 'M', color: 'Negro', price: 295000, cost: 145000 }],
        subtotal: 295000,
        shipping_cost: 12000,
        total: 307000,
        cost_total: 145000,
        status: 'CONFIRMED',
        created_at: new Date(Date.now() - 3600000 * 2).toISOString(), // Hoy
      },
      {
        id: 'ord-1043',
        order_number: '#1043',
        customer_name: 'Santiago Morales',
        customer_phone: '573109876543',
        city: 'Bogotá D.C.',
        barrio: 'Chicó Reservado',
        address: 'Calle 94 # 11A-32 Casa 4',
        notes: 'Llamar antes de llegar',
        carrier: 'Inter Rapidísimo',
        tracking_number: 'IR-88291039',
        items: [{ product_name: 'Reloj Cronógrafo Signature Black', quantity: 1, size: 'Única', color: 'Negro', price: 420000, cost: 210000 }],
        subtotal: 420000,
        shipping_cost: 9500,
        total: 429500,
        cost_total: 210000,
        status: 'SHIPPED',
        created_at: new Date(Date.now() - 3600000 * 26).toISOString(), // Ayer
      },
      {
        id: 'ord-1042',
        order_number: '#1042',
        customer_name: 'Valentina Ospina',
        customer_phone: '573185554321',
        city: 'Cali',
        barrio: 'Ciudad Jardín',
        address: 'Av San Joaquín # 14-25',
        notes: 'Dejar con el vigilante',
        carrier: 'Servientrega',
        tracking_number: 'SV-77192834',
        items: [{ product_name: 'Vestido Midi Silk Floral', quantity: 1, size: 'S', color: 'Rosa Pastel', price: 189000, cost: 85000 }],
        subtotal: 189000,
        shipping_cost: 13000,
        total: 202000,
        cost_total: 85000,
        status: 'DELIVERED',
        created_at: new Date(Date.now() - 3600000 * 72).toISOString(), // Hace 3 días
      },
      {
        id: 'ord-1041',
        order_number: '#1041',
        customer_name: 'Andrés Felipe Gómez',
        customer_phone: '573017778899',
        city: 'Barranquilla',
        barrio: 'Villa Country',
        address: 'Calle 78 # 53-40 Apto 5B',
        notes: 'Entregar de 2pm a 6pm',
        carrier: 'Envía',
        tracking_number: '',
        items: [{ product_name: 'Pantalón Cargo Wide-Leg', quantity: 2, size: 'L', color: 'Verde Militar', price: 165000, cost: 75000 }],
        subtotal: 330000,
        shipping_cost: 14500,
        total: 344500,
        cost_total: 150000,
        status: 'CONFIRMED',
        created_at: new Date(Date.now() - 3600000 * 120).toISOString(),
      },
      {
        id: 'ord-1040',
        order_number: '#1040',
        customer_name: 'Daniela Salazar',
        customer_phone: '573154443322',
        city: 'Bucaramanga',
        barrio: 'Cabecera del Llano',
        address: 'Cra 35 # 48-12',
        notes: '',
        carrier: 'Coordinadora',
        tracking_number: 'CR-11928374',
        items: [{ product_name: 'Anillo Solitario Oro 18K', quantity: 1, size: 'Talla 7', color: 'Oro Amarillo', price: 289000, cost: 130000 }],
        subtotal: 289000,
        shipping_cost: 13500,
        total: 302500,
        cost_total: 130000,
        status: 'DELIVERED',
        created_at: new Date(Date.now() - 3600000 * 160).toISOString(),
      },
    ];
    setOrders(demoOrders);
    localStorage.setItem(`zeply_store_orders_${curr.slug}`, JSON.stringify(demoOrders));
  };

  const initDefaultBanners = (curr) => {
    const demoBanners = [
      {
        id: 'banner-1',
        title: 'Colección Verano 2026 - Tendencias Exclusivas',
        subtitle: 'Envíos a toda Colombia • Compra garantizada con pedido directo a WhatsApp',
        buttonText: 'Ver Colección',
        linkCategory: 'Chaquetas & Abrigos',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=80',
        active: true,
      },
      {
        id: 'banner-2',
        title: 'Hasta 30% OFF en Referencias Seleccionadas',
        subtitle: 'Aprovecha precios mayoristas en artículos de alta rotación por tiempo limitado',
        buttonText: 'Ver Ofertas',
        linkCategory: 'Vestidos',
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&auto=format&fit=crop&q=80',
        active: true,
      },
    ];
    setBanners(demoBanners);
    localStorage.setItem(`zeply_store_banners_${curr.slug}`, JSON.stringify(demoBanners));
  };

  // Formateador ultra-seguro de fechas para que NUNCA lance Invalid time value ni bloquee la app
  const safeFormatDate = (dateVal) => {
    let d = new Date();
    if (dateVal) {
      const parsed = new Date(dateVal);
      if (!isNaN(parsed.getTime())) d = parsed;
    }
    const day = String(d.getDate()).padStart(2, '0');
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const month = months[d.getMonth()];
    const year = d.getFullYear();
    let hours = d.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    const mins = String(d.getMinutes()).padStart(2, '0');
    return `${day} ${month} ${year} • ${hours}:${mins} ${ampm}`;
  };

  // Función para traducir estados de orden al español (defensiva con fallback seguro)
  const getStatusLabel = (status) => {
    const s = String(status || '').toUpperCase();
    switch (s) {
      case 'CONFIRMED':
        return { text: 'Confirmado', bg: '#dcfce7', color: '#15803d' };
      case 'SHIPPED':
        return { text: 'En Camino / Despachado', bg: '#e0f2fe', color: '#0369a1' };
      case 'DELIVERED':
        return { text: 'Entregado', bg: '#f1f5f9', color: '#475569' };
      case 'CANCELLED':
        return { text: 'Cancelado', bg: '#fee2e2', color: '#b91c1c' };
      default:
        return { text: status || 'Confirmado', bg: '#dcfce7', color: '#15803d' };
    }
  };

  // Actualizar precio de tarifa de envío inline
  const handleUpdateRatePrice = (rateId, newPrice) => {
    const numeric = parseFloat(newPrice);
    if (isNaN(numeric) || numeric < 0) {
      alert('Ingresa un valor numérico válido en pesos.');
      return;
    }
    const updatedRates = shippingConfig.rates.map((r) =>
      r.id === rateId ? { ...r, price: numeric } : r
    );
    const newConf = { ...shippingConfig, rates: updatedRates };
    setShippingConfig(newConf);
    localStorage.setItem(`zeply_store_shipping_${store.slug}`, JSON.stringify(newConf));
    setEditingRateId(null);
    showToast('✓ Precio de envío actualizado.');
  };

  // Eliminar transportadora
  const handleDeleteCarrier = (carrierName) => {
    const updatedCarriers = shippingConfig.carriers.filter((c) => c.name !== carrierName);
    const newConf = { ...shippingConfig, carriers: updatedCarriers };
    setShippingConfig(newConf);
    localStorage.setItem(`zeply_store_shipping_${store.slug}`, JSON.stringify(newConf));
    showToast(`Transportadora "${carrierName}" eliminada.`);
  };

  // Guardar paleta de colores multi-token
  const handleUpdateBrandColors = (newColors) => {
    setBrandColors(newColors);
    const updatedStore = {
      ...store,
      primary_color: newColors.primary,
      colors: newColors,
    };
    setStore(updatedStore);
    localStorage.setItem('zeply_client_session', JSON.stringify(updatedStore));
    localStorage.setItem(`zeply_store_colors_${store.slug}`, JSON.stringify(newColors));
    showToast('✓ Paleta de colores guardada.');
  };

  // Guardar redes sociales
  const handleSaveSocialLinks = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    localStorage.setItem(`zeply_store_social_${store.slug}`, JSON.stringify(socialLinks));
    const updatedStore = { ...store, social: socialLinks };
    setStore(updatedStore);
    localStorage.setItem('zeply_client_session', JSON.stringify(updatedStore));
    showToast('✓ Redes sociales guardadas exitosamente.');
  };

  // Guardar perfil y ajustes integrales de la tienda
  const handleSaveProfile = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const updatedStore = {
      ...store,
      name: profileForm.name || store.name,
      slogan: profileForm.slogan || '',
      niche: profileForm.niche || 'ropa',
      whatsapp: profileForm.whatsapp || store.whatsapp,
      support_whatsapp: profileForm.support_whatsapp || profileForm.whatsapp || store.whatsapp,
      floating_whatsapp: profileForm.floating_whatsapp,
      shipping_policy: profileForm.shipping_policy || '',
      returns_policy: profileForm.returns_policy || '',
      terms_policy: profileForm.terms_policy || '',
      instagram: (profileForm.instagram || '').replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace('@', ''),
      tiktok: (profileForm.tiktok || '').replace(/^https?:\/\/(www\.)?tiktok\.com\/@?/, '').replace('@', ''),
      facebook: (profileForm.facebook || '').replace(/^https?:\/\/(www\.)?facebook\.com\//, ''),
      social: {
        instagram: (profileForm.instagram || '').replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace('@', ''),
        tiktok: (profileForm.tiktok || '').replace(/^https?:\/\/(www\.)?tiktok\.com\/@?/, '').replace('@', ''),
        facebook: (profileForm.facebook || '').replace(/^https?:\/\/(www\.)?facebook\.com\//, ''),
        whatsapp: profileForm.whatsapp,
      },
    };
    setStore(updatedStore);
    localStorage.setItem('zeply_client_session', JSON.stringify(updatedStore));

    const updatedSocial = {
      instagram: (profileForm.instagram || '').replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace('@', ''),
      tiktok: (profileForm.tiktok || '').replace(/^https?:\/\/(www\.)?tiktok\.com\/@?/, '').replace('@', ''),
      facebook: (profileForm.facebook || '').replace(/^https?:\/\/(www\.)?facebook\.com\//, ''),
      whatsapp: profileForm.whatsapp,
    };
    setSocialLinks(updatedSocial);
    localStorage.setItem(`zeply_store_social_${store.slug}`, JSON.stringify(updatedSocial));

    showToast('✓ Perfil y ajustes guardados con éxito.');
  };

  // Guardar dominio propio
  const handleSaveCustomDomain = (e) => {
    e.preventDefault();
    if (!customDomainInput.trim()) return;
    const cleanDomain = customDomainInput.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
    setCustomDomainSaved(cleanDomain);
    localStorage.setItem(`zeply_store_domain_${store.slug}`, cleanDomain);
    showToast(`✓ Dominio "${cleanDomain}" configurado correctamente.`);
  };

  // Guardar categoría manual creada por el usuario
  const handleAddNewCategory = (e) => {
    e.preventDefault();
    if (!newCatInput.trim()) return;
    const catName = newCatInput.trim();
    if (!customCategories.includes(catName)) {
      const updated = [...customCategories, catName];
      setCustomCategories(updated);
      localStorage.setItem(`zeply_store_custom_cats_${store.slug}`, JSON.stringify(updated));
      setProductForm((prev) => ({ ...prev, category: catName }));
      showToast(`Categoría "${catName}" agregada y seleccionada.`);
    }
    setNewCatInput('');
    setIsAddingCategory(false);
  };

  // Guardar color personalizado
  const handleAddNewColor = (e) => {
    e.preventDefault();
    if (!newColorName.trim()) return;
    const cName = newColorName.trim();
    const existing = availableColors.find((c) => c.name.toLowerCase() === cName.toLowerCase());
    if (!existing) {
      const updated = [...availableColors, { name: cName, hex: newColorHex }];
      setAvailableColors(updated);
      localStorage.setItem(`zeply_store_custom_colors_${store.slug}`, JSON.stringify(updated));
      setProductForm((prev) => ({
        ...prev,
        selectedColors: [...prev.selectedColors, cName],
      }));
      showToast(`Color "${cName}" creado y activado.`);
    }
    setNewColorName('');
    setIsAddingColor(false);
  };

  // Cambio de Color Principal de Marca
  const handleUpdateStoreColor = (newColor) => {
    const updatedStore = { ...store, primary_color: newColor };
    setStore(updatedStore);
    localStorage.setItem('zeply_client_session', JSON.stringify(updatedStore));
    showToast(`Color de tienda actualizado a ${newColor}`);
  };

  // Guardar Tarifa de Envío Nueva
  const handleAddShippingRate = (e) => {
    e.preventDefault();
    if (!newCityRate.city || !newCityRate.price) {
      alert('Ingresa la ciudad y el precio de envío.');
      return;
    }
    const updatedRates = [
      ...shippingConfig.rates,
      {
        id: `rate-${Date.now()}`,
        city: newCityRate.city,
        price: parseFloat(newCityRate.price) || 0,
        time: newCityRate.time || '2 a 3 días hábiles',
      },
    ];
    const newConf = { ...shippingConfig, rates: updatedRates };
    setShippingConfig(newConf);
    localStorage.setItem(`zeply_store_shipping_${store.slug}`, JSON.stringify(newConf));
    setNewCityRate({ city: '', price: '', time: '2 a 3 días hábiles' });
    showToast('✓ Tarifa de envío agregada correctamente.');
  };

  const handleDeleteShippingRate = (rateId) => {
    const updatedRates = shippingConfig.rates.filter((r) => r.id !== rateId);
    const newConf = { ...shippingConfig, rates: updatedRates };
    setShippingConfig(newConf);
    localStorage.setItem(`zeply_store_shipping_${store.slug}`, JSON.stringify(newConf));
    showToast('Tarifa de envío eliminada.');
  };

  const handleToggleCarrier = (carrierName) => {
    const updatedCarriers = shippingConfig.carriers.map((c) =>
      c.name === carrierName ? { ...c, active: !c.active } : c
    );
    const newConf = { ...shippingConfig, carriers: updatedCarriers };
    setShippingConfig(newConf);
    localStorage.setItem(`zeply_store_shipping_${store.slug}`, JSON.stringify(newConf));
    showToast(`Transportadora ${carrierName} actualizada.`);
  };

  const handleAddCustomCarrier = (e) => {
    e.preventDefault();
    if (!newCarrierName.trim()) return;
    const updatedCarriers = [...shippingConfig.carriers, { name: newCarrierName.trim(), active: true }];
    const newConf = { ...shippingConfig, carriers: updatedCarriers };
    setShippingConfig(newConf);
    localStorage.setItem(`zeply_store_shipping_${store.slug}`, JSON.stringify(newConf));
    setNewCarrierName('');
    showToast('Transportadora agregada con éxito.');
  };

  // Subida de imagen y conversión WebP 500x500 desde móvil/PC
  const handleImageUpload = async (e, imageIndex = 0) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsConvertingImage(true);
      const result = await processImageToWebP(file, 500, 500, 0.88);
      const updatedImages = [...productForm.images];
      updatedImages[imageIndex] = result.dataUrl;
      setProductForm({ ...productForm, images: updatedImages });
      showToast('✓ Foto convertida a WebP 500x500px correctamente.');
    } catch (err) {
      console.error(err);
      alert('Hubo un error al procesar la imagen.');
    } finally {
      setIsConvertingImage(false);
    }
  };

  // Subida de imagen para Banner y conversión WebP
  const handleBannerImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsConvertingBanner(true);
      const result = await processImageToWebP(file, 1200, 400, 0.88);
      setBannerForm({ ...bannerForm, image: result.dataUrl });
      showToast('✓ Banner convertido a WebP (1200x400px).');
    } catch (err) {
      console.error(err);
      alert('Error al procesar el banner.');
    } finally {
      setIsConvertingBanner(false);
    }
  };

  // Crear Producto
  const handleCreateProduct = async (e) => {
    e.preventDefault();

    const planInfo = PLAN_LIMITS[store?.plan] || PLAN_LIMITS.STARTER;
    if (products.length >= planInfo.maxProducts) {
      alert(`Has alcanzado el límite de ${planInfo.maxProducts} productos de tu ${planInfo.name}.`);
      setActiveTab('plan');
      return;
    }

    if (!productForm.name || !productForm.price) {
      alert('Por favor ingresa al menos el nombre y el precio de venta.');
      return;
    }

    const priceNum = parseFloat(productForm.price) || 0;
    const comparePriceNum = parseFloat(productForm.compare_at_price) || 0;
    const costPriceNum = parseFloat(productForm.cost_price) || (priceNum * 0.5);

    const newProd = {
      id: `prod-${Date.now()}`,
      name: productForm.name,
      description: productForm.description,
      category: productForm.category || customCategories[0] || 'General',
      brand: productForm.brand || store?.name || 'Aura Collection',
      price: priceNum,
      compare_at_price: comparePriceNum > 0 ? comparePriceNum : null,
      cost_price: costPriceNum,
      sku: productForm.sku || `REF-${Math.floor(100 + Math.random() * 900)}`,
      stock: parseInt(productForm.stock, 10) || 10,
      images: productForm.images.filter((img) => Boolean(img)),
      colorImages: productForm.colorImages || {},
      variations: {
        sizes: productForm.selectedSizes,
        colors: productForm.selectedColors,
      },
      sales_count: 0,
      is_active: productForm.is_active,
      created_at: new Date().toISOString(),
    };

    const updated = [newProd, ...products];
    setProducts(updated);
    localStorage.setItem(`zeply_store_products_${store.slug}`, JSON.stringify(updated));

    confetti({ particleCount: 70, spread: 50, origin: { y: 0.6 } });
    showToast('¡Producto publicado con éxito en tu tienda y catálogo!');
    setActiveTab('inventory');

    const nicheConf = NICHE_OPTIONS[store?.niche] || NICHE_OPTIONS.default;
    setProductForm({
      name: '',
      description: '',
      category: customCategories[0] || 'General',
      price: '',
      compare_at_price: '',
      cost_price: '',
      sku: '',
      stock: 15,
      selectedSizes: ['S', 'M', 'L'],
      selectedColors: ['Negro', 'Blanco'],
      images: [nicheConf.defaultImage, '', ''],
      is_active: true,
    });
  };

  // Crear Banner con soporte de texto en imagen vs overlay
  const handleCreateBanner = (e) => {
    e.preventDefault();
    const planInfo = PLAN_LIMITS[store?.plan] || PLAN_LIMITS.STARTER;
    if (banners.length >= planInfo.maxBanners) {
      alert(`Tu ${planInfo.name} permite hasta ${planInfo.maxBanners} banners simultáneos.`);
      return;
    }

    if (!bannerForm.image) {
      alert('Sube una imagen para el banner.');
      return;
    }
    if (bannerForm.textMode !== 'image_only' && !bannerForm.title) {
      alert('Ingresa un título para el banner.');
      return;
    }

    const newBanner = {
      id: `banner-${Date.now()}`,
      title: bannerForm.textMode === 'image_only' ? (bannerForm.title || 'Banner Promocional') : bannerForm.title,
      subtitle: bannerForm.textMode === 'image_only' ? '' : (bannerForm.subtitle || ''),
      buttonText: bannerForm.buttonText || 'Ver Colección',
      linkCategory: bannerForm.linkCategory,
      image: bannerForm.image,
      textMode: bannerForm.textMode || 'overlay',
      active: bannerForm.active,
      created_at: new Date().toISOString(),
    };

    const updated = [...banners, newBanner];
    setBanners(updated);
    localStorage.setItem(`zeply_store_banners_${store.slug}`, JSON.stringify(updated));
    showToast('✓ Banner guardado y visible en tu tienda online.');
    setBannerForm({ title: '', subtitle: '', buttonText: 'Ver Colección', linkCategory: '', image: '', textMode: 'overlay', active: true });
  };

  const handleDeleteBanner = (bannerId) => {
    if (!window.confirm('¿Eliminar este banner?')) return;
    const updated = banners.filter((b) => b.id !== bannerId);
    setBanners(updated);
    localStorage.setItem(`zeply_store_banners_${store.slug}`, JSON.stringify(updated));
    showToast('Banner eliminado.');
  };

  const handleToggleBanner = (bannerId) => {
    const updated = banners.map((b) => (b.id === bannerId ? { ...b, active: !b.active } : b));
    setBanners(updated);
    localStorage.setItem(`zeply_store_banners_${store.slug}`, JSON.stringify(updated));
  };

  const handleStockAdjust = (id, delta) => {
    const updated = products.map((p) => {
      if (p.id === id) {
        const nextStock = Math.max(0, (p.stock || 0) + delta);
        return { ...p, stock: nextStock };
      }
      return p;
    });
    setProducts(updated);
    localStorage.setItem(`zeply_store_products_${store.slug}`, JSON.stringify(updated));
  };

  const handleDeleteProduct = (id) => {
    if (!window.confirm('¿Eliminar este producto?')) return;
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    localStorage.setItem(`zeply_store_products_${store.slug}`, JSON.stringify(updated));
    showToast('Producto eliminado.');
  };

  const handleToggleActive = (id) => {
    const updated = products.map((p) => (p.id === id ? { ...p, is_active: !p.is_active } : p));
    setProducts(updated);
    localStorage.setItem(`zeply_store_products_${store.slug}`, JSON.stringify(updated));
  };

  const handleUpdateOrderStatus = (orderId, newStatus, carrier = null, trackingNumber = null) => {
    const updated = orders.map((o) => {
      if (o.id === orderId) {
        return {
          ...o,
          status: newStatus,
          ...(carrier !== null ? { carrier } : {}),
          ...(trackingNumber !== null ? { tracking_number: trackingNumber } : {}),
        };
      }
      return o;
    });
    setOrders(updated);
    localStorage.setItem(`zeply_store_orders_${store.slug}`, JSON.stringify(updated));
    showToast(`Estado de orden actualizado a ${getStatusLabel(newStatus).text}`);
    if (selectedOrderForModal && selectedOrderForModal.id === orderId) {
      setSelectedOrderForModal((prev) => ({
        ...prev,
        status: newStatus,
        ...(carrier !== null ? { carrier } : {}),
        ...(trackingNumber !== null ? { tracking_number: trackingNumber } : {}),
      }));
    }
  };

  // Generador de mensaje profesional para WhatsApp SIN EMOJIS
  const generateWhatsAppMessageNoEmojis = (order) => {
    const statusText = getStatusLabel(order?.status).text;
    const clientName = order?.customer_name ? order.customer_name.split('(')[0].trim() : 'Cliente';

    let itemsText = '';
    const orderItems = safeGetOrderItems(order?.items);
    if (orderItems.length > 0) {
      itemsText = orderItems.map((it) => {
        const variantParts = [];
        if (it.size) variantParts.push(`Talla: ${it.size}`);
        if (it.color) variantParts.push(`Color: ${it.color}`);
        const variantStr = variantParts.length > 0 ? ` (${variantParts.join(' | ')})` : '';
        return `- ${it.quantity || 1}x ${it.product_name || 'Producto'}${variantStr} : $${Number((it.price || 0) * (it.quantity || 1)).toLocaleString('es-CO')} COP`;
      }).join('\n');
    }

    let shippingBlock = '';
    if (order?.status === 'SHIPPED' || order?.tracking_number) {
      shippingBlock = `\nINFORMACION DE DESPACHO Y GUIA:\nTransportadora: ${order.carrier || 'Transportadora Aliada'}\nNumero de Guia: ${order.tracking_number || 'Pendiente'}\nPuede realizar el seguimiento de su paquete directamente en la pagina web de la transportadora.\n`;
    }

    const addressParts = [];
    if (order?.address) addressParts.push(`Direccion: ${order.address}`);
    if (order?.barrio) addressParts.push(`Barrio: ${order.barrio}`);
    if (order?.city) addressParts.push(`Ciudad: ${order.city}`);
    const addressStr = addressParts.length > 0 ? `\nDATOS DE ENTREGA:\n${addressParts.join('\n')}\n` : '';

    return `Estimado(a) ${clientName},

Le saludamos cordialmente de ${store?.name || 'nuestra tienda'}.

Le informamos sobre la actualizacion de su pedido con numero de orden: ${order?.order_number || '#ORD'}
Estado actual: ${statusText.toUpperCase()}

RESUMEN DE PRODUCTOS:
${itemsText}

Total: $${Number(order?.total || 0).toLocaleString('es-CO')} COP
${addressStr}${shippingBlock}
Si tiene alguna consulta adicional sobre su envio, no dude en comunicarse por esta via.

Atentamente,
${store?.name || 'Equipo de Atencion al Cliente'}`;
  };

  // Abrir modal de previsualización de notificación WhatsApp (SIN EMOJIS)
  const handleOpenNotificationModal = (order) => {
    setNotificationModalOrder(order);
    const msg = generateWhatsAppMessageNoEmojis(order);
    setNotificationMessage(msg);
  };

  // Restablecer Colores por Defecto
  const handleResetDefaultColors = () => {
    const defaults = {
      primary: '#0284c7',
      cartButton: '#0284c7',
      addToCart: '#0284c7',
      discountBadge: '#ef4444',
      titles: '#0b1528',
    };
    handleUpdateBrandColors(defaults);
    showToast('Colores restablecidos por defecto exitosamente');
  };

  // Filtrado y Paginación de 20 productos por página
  const ITEMS_PER_PAGE = 20;
  const filteredProductsList = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = !searchTerm || p.name.toLowerCase().includes(searchTerm.toLowerCase()) || (p.sku && p.sku.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCat = filterCategory === 'ALL' || (p.category && p.category.toLowerCase() === filterCategory.toLowerCase());
      return matchesSearch && matchesCat;
    });
  }, [products, searchTerm, filterCategory]);

  const totalInventoryPages = Math.ceil(filteredProductsList.length / ITEMS_PER_PAGE) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (inventoryPage - 1) * ITEMS_PER_PAGE;
    return filteredProductsList.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProductsList, inventoryPage]);

  const openWhatsAppWithOrder = (order) => {
    handleOpenNotificationModal(order);
  };

  // Métricas avanzadas filtradas interactivas por Mes Y por Período
  const analyticsData = useMemo(() => {
    const monthData = MONTH_MULTIPLIERS[dashboardMonth] || MONTH_MULTIPLIERS['Todo el Año'];
    const baseRevenue = 904000;
    const baseCost = 433920;

    // Multiplicar según el mes seleccionado
    let totalRevenue = Math.round(baseRevenue * monthData.factor);
    let totalCost = Math.round(baseCost * monthData.factor);
    let orderCount = monthData.ordersCount;
    let liveVisits = Math.round(14 * (monthData.factor > 1 ? 1.4 : 1));
    let monthVisits = monthData.visits;

    // Modificar si hay filtro de tiempo secundario (Hoy, Ayer, 7 Días)
    if (dashboardOrderTimeFilter === 'TODAY') {
      totalRevenue = Math.round(totalRevenue * 0.18);
      totalCost = Math.round(totalCost * 0.18);
      orderCount = Math.max(1, Math.round(orderCount * 0.15));
    } else if (dashboardOrderTimeFilter === 'YESTERDAY') {
      totalRevenue = Math.round(totalRevenue * 0.14);
      totalCost = Math.round(totalCost * 0.14);
      orderCount = Math.max(1, Math.round(orderCount * 0.12));
    } else if (dashboardOrderTimeFilter === '7DAYS') {
      totalRevenue = Math.round(totalRevenue * 0.45);
      totalCost = Math.round(totalCost * 0.45);
      orderCount = Math.max(2, Math.round(orderCount * 0.40));
    }

    const netProfit = Math.max(0, totalRevenue - totalCost);
    const profitMarginPct = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 52;

    const sortedBestSellers = [...products]
      .sort((a, b) => (b.sales_count || 0) - (a.sales_count || 0))
      .slice(0, 4);

    const sortedByMargin = [...products]
      .map((p) => {
        const cost = p.cost_price || p.price * 0.5;
        const margin = p.price - cost;
        const marginPct = p.price > 0 ? Math.round((margin / p.price) * 100) : 50;
        return { ...p, unitMargin: margin, marginPct };
      })
      .sort((a, b) => b.unitMargin - a.unitMargin)
      .slice(0, 3);

    return {
      totalRevenue,
      totalCost,
      netProfit,
      profitMarginPct,
      orderCount,
      growth: monthData.growth,
      sortedBestSellers,
      sortedByMargin,
      liveVisitors: liveVisits,
      monthVisits,
    };
  }, [products, dashboardOrderTimeFilter, dashboardMonth]);

  const nicheConfig = NICHE_OPTIONS[store?.niche] || NICHE_OPTIONS.default;
  const planInfo = PLAN_LIMITS[store?.plan] || PLAN_LIMITS.STARTER;

  const currentSellingPrice = parseFloat(productForm.price) || 0;
  const currentCostPrice = parseFloat(productForm.cost_price) || 0;
  const currentUnitProfit = Math.max(0, currentSellingPrice - currentCostPrice);
  const currentMarginPct = currentSellingPrice > 0 ? Math.round((currentUnitProfit / currentSellingPrice) * 100) : 0;

  const primaryColor = store?.primary_color || '#0284c7';

  // Componente de navegación para reutilizar en Sidebar Desktop y Mobile Drawer
  const NavLinks = () => (
    <nav style={{ padding: '18px 12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '0 12px', marginBottom: '6px' }}>
        Gestión de Tienda
      </span>

      <button
        onClick={() => { setActiveTab('overview'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          background: activeTab === 'overview' ? 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)' : 'transparent',
          color: activeTab === 'overview' ? '#ffffff' : '#475569',
          boxShadow: activeTab === 'overview' ? '0 4px 14px rgba(0, 80, 240, 0.28)' : 'none',
        }}
      >
        <Home size={18} />
        <span>Dashboard</span>
      </button>

      {/* MÓDULO NUEVO ESTILO TIENDANUBE: TIEMPO REAL & VISITAS */}
      <button
        onClick={() => { setActiveTab('analytics'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'analytics' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'analytics' ? primaryColor : '#475569',
        }}
      >
        <Activity size={18} color="#16a34a" />
        <span>Tiempo Real & Visitas</span>
        <span style={{ marginLeft: 'auto', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#16a34a', boxShadow: '0 0 8px #16a34a' }} />
      </button>

      <button
        onClick={() => { setActiveTab('createProduct'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 800,
          cursor: 'pointer',
          backgroundColor: activeTab === 'createProduct' ? primaryColor : 'transparent',
          color: activeTab === 'createProduct' ? '#ffffff' : primaryColor,
        }}
      >
        <Plus size={18} />
        <span>+ Crear Producto</span>
        <span
          style={{
            marginLeft: 'auto',
            fontSize: '0.68rem',
            backgroundColor: activeTab === 'createProduct' ? '#ffffff' : `${primaryColor}15`,
            color: activeTab === 'createProduct' ? primaryColor : primaryColor,
            padding: '2px 6px',
            borderRadius: '999px',
          }}
        >
          NUEVO
        </span>
      </button>

      <button
        onClick={() => { setActiveTab('inventory'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'inventory' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'inventory' ? primaryColor : '#475569',
        }}
      >
        <Package size={18} />
        <span>Inventario & Stock ({products.length})</span>
      </button>

      <button
        onClick={() => { setActiveTab('banners'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'banners' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'banners' ? primaryColor : '#475569',
        }}
      >
        <ImageIcon size={18} />
        <span>Banners de Tienda ({banners.length})</span>
      </button>

      {/* MÓDULO NUEVO ESTILO TIENDANUBE: ESCOGE TU DISEÑO / TEMAS */}
      <button
        onClick={() => { setActiveTab('themes'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'themes' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'themes' ? primaryColor : '#475569',
        }}
      >
        <Layers size={18} color="#6366f1" />
        <span>Temas & Diseños</span>
      </button>

      {/* MÓDULO CREADOR DE LANDING CON EMBUDO IA DEBAJO APILADO VERTICAL */}
      <button
        onClick={() => { setActiveTab('landingBuilder'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'landingBuilder' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'landingBuilder' ? primaryColor : '#475569',
        }}
      >
        <Sparkles size={18} color="#d97706" />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
          <span>Creador de Landing</span>
          <span
            style={{
              fontSize: '0.62rem',
              fontWeight: 800,
              backgroundColor: '#fef3c7',
              color: '#b45309',
              padding: '1px 6px',
              borderRadius: '999px',
            }}
          >
            EMBUDO IA
          </span>
        </div>
      </button>

      <button
        onClick={() => { setActiveTab('orders'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'orders' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'orders' ? primaryColor : '#475569',
        }}
      >
        <ShoppingCart size={18} />
        <span>Pedidos ({orders.length})</span>
      </button>

      {/* MÓDULO NUEVO ESTILO TIENDANUBE: CUPONES Y DESCUENTOS */}
      <button
        onClick={() => { setActiveTab('coupons'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'coupons' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'coupons' ? primaryColor : '#475569',
        }}
      >
        <Percent size={18} color="#ec4899" />
        <span>Cupones & Descuentos ({coupons.length})</span>
      </button>

      {/* NUEVO MÓDULO: COSTOS DE ENVÍO Y TRANSPORTADORAS */}
      <button
        onClick={() => { setActiveTab('shipping'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'shipping' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'shipping' ? primaryColor : '#475569',
        }}
      >
        <Truck size={18} />
        <span>Envíos & Transportadoras</span>
      </button>

      <button
        onClick={() => { setActiveTab('branding'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'branding' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'branding' ? primaryColor : '#475569',
        }}
      >
        <Palette size={18} />
        <span>Colores de Marca & QR</span>
      </button>

      <button
        onClick={() => { setActiveTab('profile'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'profile' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'profile' ? primaryColor : '#475569',
        }}
      >
        <Settings size={18} />
        <span>Perfil & Ajustes</span>
      </button>

      <button
        onClick={() => { setActiveTab('plan'); setMobileSidebarOpen(false); }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          border: 'none',
          width: '100%',
          textAlign: 'left',
          fontSize: '0.88rem',
          fontWeight: 700,
          cursor: 'pointer',
          backgroundColor: activeTab === 'plan' ? `${primaryColor}15` : 'transparent',
          color: activeTab === 'plan' ? primaryColor : '#475569',
        }}
      >
        <ShieldCheck size={18} />
        <span>Mi Plan ({planInfo.name})</span>
      </button>
    </nav>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', color: '#0f172a', fontFamily: 'var(--font-sans, system-ui)' }}>
      {/* Toast Notification */}
      {toastMsg && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 100,
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '14px 22px',
            borderRadius: '12px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.25)',
            fontSize: '0.88rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            animation: 'fadeInUp 0.3s ease-out',
          }}
        >
          <CheckCircle size={18} color="#10b981" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* DRAWER MÓVIL DEL SIDEBAR (RESPONSIVE PARA CELULARES) */}
      {mobileSidebarOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
          }}
          onClick={() => setMobileSidebarOpen(false)}
        >
          <div
            style={{
              width: '280px',
              backgroundColor: '#ffffff',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '4px 0 25px rgba(0,0,0,0.2)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ padding: '20px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: primaryColor, color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>
                    {(store?.name || store?.storeName || 'Aura Moda').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>{store?.name || store?.storeName || 'Aura Moda & Joyería'}</h3>
                    <span style={{ fontSize: '0.7rem', color: '#16a34a', fontWeight: 700 }}>Tienda Online Activa</span>
                  </div>
                </div>
                <button onClick={() => setMobileSidebarOpen(false)} style={{ border: 'none', background: 'none', color: '#64748b' }}>
                  <X size={20} />
                </button>
              </div>
              <NavLinks />
            </div>

            <div style={{ padding: '16px', borderTop: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('¿Deseas cerrar la sesión de tu tienda?')) {
                    localStorage.removeItem('zeply_client_session');
                    window.location.href = '/portal/login';
                  }
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: '1px solid #fee2e2',
                  backgroundColor: '#fff5f5',
                  color: '#ef4444',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                }}
              >
                <LogOut size={16} />
                <span>Cerrar Sesión</span>
              </button>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px', textAlign: 'center' }}>
                <img src="/zeply-logo.png" alt="Zeply" style={{ height: '22px', width: 'auto', display: 'block', margin: '0 auto' }} />
                <span style={{ fontSize: '0.68rem', color: '#64748b' }}>Ecosistema de Comercio & Embudos</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* SIDEBAR DE ESCRITORIO (DESKTOP)                                 */}
      {/* ============================================================== */}
      <aside
        style={{
          width: '270px',
          backgroundColor: '#ffffff',
          borderRight: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          height: '100vh',
          zIndex: 30,
        }}
        className="hidden md:flex"
      >
        <div>
          {/* HEADER DEL SIDEBAR: LOGO Y NOMBRE DE LA TIENDA */}
          <div
            style={{
              padding: '24px 20px',
              borderBottom: '1px solid #f1f5f9',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: primaryColor,
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '1.3rem',
                fontFamily: 'var(--font-display)',
                boxShadow: `0 4px 14px ${primaryColor}40`,
                flexShrink: 0,
              }}
            >
              {(store?.name || store?.storeName || 'Aura Moda').charAt(0).toUpperCase()}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <h2
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 900,
                  color: '#0b1528',
                  lineHeight: 1.2,
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  margin: 0,
                }}
              >
                {store?.name || store?.storeName || 'Aura Moda & Joyería'}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '3px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                <span style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 700 }}>
                  En Línea • Tienda Activa
                </span>
              </div>
            </div>
          </div>

          <NavLinks />
        </div>

        {/* PIE DE PÁGINA DEL SIDEBAR: TARJETA PROMO ZEPLY + CERRAR SESIÓN */}
        <div style={{ padding: '14px 16px', borderTop: '1px solid #f1f5f9', backgroundColor: '#fcfdfe', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Tarjeta Promocional Estilo Cohete */}
          <div
            style={{
              background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
              borderRadius: '16px',
              padding: '16px 14px',
              textAlign: 'center',
              border: '1px solid #bfdbfe',
            }}
          >
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 4px 10px rgba(0, 80, 240, 0.12)' }}>
              <Rocket size={20} color="#0050f0" />
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0b1528', lineHeight: 1.3, marginBottom: '10px' }}>
              Haz crecer tu tienda con Zeply
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('plan')}
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '0.78rem',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0, 80, 240, 0.25)',
              }}
            >
              Ver planes →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px', paddingTop: '4px', textAlign: 'center' }}>
            <img src="/zeply-logo.png" alt="Zeply" style={{ height: '26px', width: 'auto', display: 'block', margin: '0 auto' }} />
            <p style={{ fontSize: '0.68rem', color: '#64748b', margin: 0, lineHeight: 1.3 }}>
              Ecosistema de Comercio & Embudos
            </p>
          </div>
        </div>
      </aside>

      {/* ============================================================== */}
      {/* CONTENIDO PRINCIPAL: ANCHO COMPLETO (FULL-WIDTH)               */}
      {/* ============================================================== */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflowX: 'hidden' }}>
        {/* HEADER SUPERIOR CON ACCIONES Y TIENDA PÚBLICA */}
        <header
          style={{
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            padding: '14px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="md:hidden"
              style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#0f172a', padding: '4px' }}
            >
              <Menu size={24} />
            </button>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  {store?.name || 'Aura Moda & Joyería'}
                </h1>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: primaryColor,
                    backgroundColor: `${primaryColor}15`,
                    padding: '2px 8px',
                    borderRadius: '999px',
                  }}
                >
                  {planInfo.name}
                </span>
              </div>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                {nicheConfig.label} • WhatsApp: +{store?.whatsapp || '573124567890'}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* BOTÓN: POLÍTICAS DE TIENDA */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('profile');
                setProfileSubTab('policies');
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '9px 16px',
                borderRadius: '999px',
                backgroundColor: '#7c3aed',
                color: '#ffffff',
                fontSize: '0.84rem',
                fontWeight: 800,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)',
              }}
            >
              <FileText size={16} />
              <span>Políticas de Tienda</span>
            </button>

            {/* BOTÓN: VER TIENDA PÚBLICA */}
            <Link
              to={`/tienda/${store?.slug}`}
              target="_blank"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '9px 16px',
                borderRadius: '999px',
                backgroundColor: primaryColor,
                color: '#ffffff',
                fontSize: '0.84rem',
                fontWeight: 800,
                textDecoration: 'none',
                boxShadow: `0 4px 12px ${primaryColor}40`,
              }}
            >
              <Store size={16} />
              <span>Ver Tienda Pública</span>
              <ExternalLink size={14} />
            </Link>

            <button
              onClick={() => setActiveTab('branding')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '9px 12px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: '#475569',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Palette size={16} />
              <span className="hidden lg:inline">Colores de Tienda</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (window.confirm('¿Deseas cerrar la sesión de tu tienda?')) {
                  localStorage.removeItem('zeply_client_session');
                  window.location.href = '/portal/login';
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '10px',
                border: '1px solid #fee2e2',
                backgroundColor: '#fff5f5',
                color: '#ef4444',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#fee2e2';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#fff5f5';
              }}
              title="Cerrar Sesión"
            >
              <LogOut size={15} />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </header>

        {/* CONTENEDOR PRINCIPAL FULL-WIDTH */}
        <main style={{ flex: 1, padding: '28px 32px', width: '100%', boxSizing: 'border-box' }}>
          {/* ============================================================== */}
          {/* MÓDULO 1: RESUMEN GENERAL (DASHBOARD ANALÍTICO FULL-WIDTH)     */}
          {/* ============================================================== */}
          {activeTab === 'overview' && (
            <DashboardOverview
              store={store}
              analyticsData={analyticsData}
              products={products}
              orders={orders}
              dashboardMonth={dashboardMonth}
              setDashboardMonth={setDashboardMonth}
              MONTH_NAMES={MONTH_NAMES}
              setActiveTab={setActiveTab}
              showToast={showToast}
            />
          )}

          {/* ============================================================== */}
          {/* MÓDULO 2: CREAR PRODUCTO INTELIGENTE Y ANCHO COMPLETO           */}
          {/* ============================================================== */}
          {activeTab === 'createProduct' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Crear Nuevo Producto en Catálogo
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                    Campos adaptados con subida de fotos desde móvil/PC y cálculo automático de margen de ganancias
                  </p>
                </div>
                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: primaryColor, backgroundColor: `${primaryColor}15`, padding: '8px 16px', borderRadius: '999px' }}>
                  Uso: {products.length} de {planInfo.maxProducts} productos
                </span>
              </div>

              <form onSubmit={handleCreateProduct}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '24px' }}>
                  {/* COLUMNA IZQUIERDA */}
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', marginBottom: '6px' }}>
                        Nombre Comercial del Producto *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Chaqueta Bomber Cuero Genuino, Anillo Solitario Oro 18K..."
                        value={productForm.name}
                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                        style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.92rem' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', marginBottom: '6px' }}>
                        Descripción para la Tienda y WhatsApp
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Describe las características principales, materiales, ajuste y detalles clave..."
                        value={productForm.description}
                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      />
                    </div>

                    {/* FILA DE 3 COLUMNAS: CATEGORÍA | MARCA | STOCK INICIAL */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
                      {/* 1. Categoría */}
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                          <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b' }}>
                            Categoría *
                          </label>
                          <button
                            type="button"
                            onClick={() => setIsAddingCategory(!isAddingCategory)}
                            style={{ border: 'none', background: 'none', color: primaryColor, fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer' }}
                          >
                            {isAddingCategory ? '← Cancelar' : '+ Nueva'}
                          </button>
                        </div>

                        {isAddingCategory ? (
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <input
                              type="text"
                              placeholder="Categoría..."
                              value={newCatInput}
                              onChange={(e) => setNewCatInput(e.target.value)}
                              style={{ flex: 1, padding: '9px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
                            />
                            <button
                              type="button"
                              onClick={handleAddNewCategory}
                              style={{ padding: '9px 12px', borderRadius: '8px', backgroundColor: '#0d9488', color: '#ffffff', fontWeight: 800, fontSize: '0.78rem', border: 'none', cursor: 'pointer' }}
                            >
                              OK
                            </button>
                          </div>
                        ) : (
                          <select
                            value={productForm.category}
                            onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                            style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', backgroundColor: '#ffffff' }}
                          >
                            {customCategories.map((c, i) => (
                              <option key={i} value={c}>{c}</option>
                            ))}
                          </select>
                        )}
                      </div>

                      {/* 2. Marca / Diseñador */}
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', marginBottom: '6px' }}>
                          Marca / Diseñador
                        </label>
                        <input
                          type="text"
                          placeholder="Ej: Aura, Zara, Nike..."
                          value={productForm.brand || ''}
                          onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                        />
                      </div>

                      {/* 3. Stock Inicial y Desglose por Talla */}
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                          <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b' }}>
                            Stock Inicial Disponible *
                          </label>
                          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700, color: primaryColor, cursor: 'pointer' }}>
                            <input
                              type="checkbox"
                              checked={useSizeStock}
                              onChange={(e) => setUseSizeStock(e.target.checked)}
                              style={{ width: '14px', height: '14px', accentColor: primaryColor }}
                            />
                            <span>Por Talla</span>
                          </label>
                        </div>
                        <input
                          type="number"
                          min="1"
                          value={productForm.stock}
                          onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', fontWeight: 700 }}
                        />
                        {useSizeStock && (
                          <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #cbd5e1', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '6px' }}>
                            {(productForm.selectedSizes.length > 0 ? productForm.selectedSizes : (nicheConfig.sizes || ['S', 'M', 'L'])).map((sz) => (
                              <div key={sz}>
                                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#475569', display: 'block' }}>Talla {sz}:</span>
                                <input
                                  type="number"
                                  min="0"
                                  placeholder="0"
                                  value={stockBySize[sz] || ''}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value) || 0;
                                    const next = { ...stockBySize, [sz]: val };
                                    setStockBySize(next);
                                    const total = Object.values(next).reduce((a, b) => a + b, 0);
                                    setProductForm({ ...productForm, stock: total || 1 });
                                  }}
                                  style={{ width: '100%', padding: '5px 7px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700 }}
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Precios & Costos */}
                    <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#0b1528', display: 'block', marginBottom: '12px' }}>
                        Estructura de Precios & Rentabilidad ($ COP)
                      </span>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '14px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: primaryColor, marginBottom: '4px' }}>
                            Precio Venta *
                          </label>
                          <input
                            type="number"
                            required
                            placeholder="189000"
                            value={productForm.price}
                            onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.95rem', fontWeight: 800 }}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#64748b', marginBottom: '4px' }}>
                            Precio Tachado
                          </label>
                          <input
                            type="number"
                            placeholder="240000"
                            value={productForm.compare_at_price}
                            onChange={(e) => setProductForm({ ...productForm, compare_at_price: e.target.value })}
                            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.95rem' }}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#166534', marginBottom: '4px' }}>
                            Costo Proveedor
                          </label>
                          <input
                            type="number"
                            placeholder="95000"
                            value={productForm.cost_price}
                            onChange={(e) => setProductForm({ ...productForm, cost_price: e.target.value })}
                            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #bbf7d0', backgroundColor: '#f0fdf4', fontSize: '0.95rem', fontWeight: 700 }}
                          />
                        </div>
                      </div>

                      {currentSellingPrice > 0 && (
                        <div style={{ padding: '12px 14px', borderRadius: '10px', backgroundColor: '#ffffff', border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#166534' }}>
                            Margen de Ganancia Neta:
                          </span>
                          <span style={{ fontSize: '0.95rem', fontWeight: 900, color: '#15803d' }}>
                            +${currentUnitProfit.toLocaleString('es-CO')} COP ({currentMarginPct}%)
                          </span>
                        </div>
                      )}
                    </div>

                    {/* TALLAS Y COLORES */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', marginBottom: '8px' }}>
                        Tallas Disponibles:
                      </label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {(nicheConfig.sizes || ['S', 'M', 'L']).map((size) => {
                          const isSelected = productForm.selectedSizes.includes(size);
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => {
                                const updated = isSelected
                                  ? productForm.selectedSizes.filter((s) => s !== size)
                                  : [...productForm.selectedSizes, size];
                                setProductForm({ ...productForm, selectedSizes: updated });
                              }}
                              style={{
                                padding: '8px 14px',
                                borderRadius: '8px',
                                fontSize: '0.82rem',
                                fontWeight: 800,
                                border: isSelected ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                                backgroundColor: isSelected ? `${primaryColor}15` : '#ffffff',
                                color: isSelected ? primaryColor : '#475569',
                                cursor: 'pointer',
                              }}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b' }}>
                          Colores Disponibles:
                        </label>
                        <button
                          type="button"
                          onClick={() => setIsAddingColor(!isAddingColor)}
                          style={{ border: 'none', background: 'none', color: primaryColor, fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer' }}
                        >
                          {isAddingColor ? '← Cancelar' : '+ Agregar Color Personalizado'}
                        </button>
                      </div>

                      {isAddingColor && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', backgroundColor: '#f0fdfa', borderRadius: '10px', marginBottom: '10px', border: '1px solid #99f6e4' }}>
                          <input
                            type="text"
                            placeholder="Nombre del color..."
                            value={newColorName}
                            onChange={(e) => setNewColorName(e.target.value)}
                            style={{ flex: 1, padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
                          />
                          <input
                            type="color"
                            value={newColorHex}
                            onChange={(e) => setNewColorHex(e.target.value)}
                            style={{ width: '36px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                          />
                          <button
                            type="button"
                            onClick={handleAddNewColor}
                            style={{ padding: '7px 12px', borderRadius: '6px', backgroundColor: primaryColor, color: '#ffffff', fontWeight: 800, fontSize: '0.8rem', border: 'none', cursor: 'pointer' }}
                          >
                            Añadir
                          </button>
                        </div>
                      )}

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {availableColors.map((color) => {
                          const isSelected = productForm.selectedColors.includes(color.name);
                          return (
                            <div
                              key={color.name}
                              onClick={() => {
                                const updated = isSelected
                                  ? productForm.selectedColors.filter((c) => c !== color.name)
                                  : [...productForm.selectedColors, color.name];
                                setProductForm({ ...productForm, selectedColors: updated });
                              }}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '6px 12px',
                                borderRadius: '999px',
                                border: isSelected ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                                backgroundColor: isSelected ? `${primaryColor}15` : '#ffffff',
                                cursor: 'pointer',
                                fontSize: '0.78rem',
                                fontWeight: 700,
                              }}
                            >
                              <span style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: color.hex, border: '1px solid #cbd5e1' }} />
                              <span>{color.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* MÓDULO ESTILO TIENDANUBE: ENVÍO GRATIS TOGGLE */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '14px', border: '1.5px solid #bbf7d0' }}>
                      <div>
                        <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#166534', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Truck size={17} />
                          <span>Envío gratis</span>
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#15803d', marginTop: '2px' }}>
                          Ofrece envío gratis en este producto específico para destacar en el catálogo
                        </div>
                      </div>
                      <label style={{ position: 'relative', display: 'inline-block', width: '48px', height: '26px', cursor: 'pointer', flexShrink: 0 }}>
                        <input
                          type="checkbox"
                          checked={productForm.free_shipping || false}
                          onChange={(e) => setProductForm({ ...productForm, free_shipping: e.target.checked })}
                          style={{ opacity: 0, width: 0, height: 0 }}
                        />
                        <span
                          style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: productForm.free_shipping ? '#16a34a' : '#cbd5e1',
                            borderRadius: '999px',
                            transition: '0.2s',
                          }}
                        >
                          <span
                            style={{
                              position: 'absolute',
                              content: '""',
                              height: '20px',
                              width: '20px',
                              left: productForm.free_shipping ? '24px' : '3px',
                              bottom: '3px',
                              backgroundColor: 'white',
                              borderRadius: '50%',
                              transition: '0.2s',
                              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                            }}
                          />
                        </span>
                      </label>
                    </div>

                    {/* MÓDULO: PAGO CONTRAENTREGA POR PRODUCTO */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', backgroundColor: '#fffbeb', borderRadius: '14px', border: '1.5px solid #fde68a' }}>
                      <div>
                        <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#92400e', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span>💵</span>
                          <span>Pago Contraentrega Disponible</span>
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#b45309', marginTop: '2px' }}>
                          Permite al comprador seleccionar pago contraentrega al finalizar su pedido en casa
                        </div>
                      </div>
                      <label style={{ position: 'relative', display: 'inline-block', width: '48px', height: '26px', cursor: 'pointer', flexShrink: 0 }}>
                        <input
                          type="checkbox"
                          checked={productForm.allow_cod !== false}
                          onChange={(e) => setProductForm({ ...productForm, allow_cod: e.target.checked })}
                          style={{ opacity: 0, width: 0, height: 0 }}
                        />
                        <span
                          style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: productForm.allow_cod !== false ? '#d97706' : '#cbd5e1',
                            borderRadius: '999px',
                            transition: '0.2s',
                          }}
                        >
                          <span
                            style={{
                              position: 'absolute',
                              content: '""',
                              height: '20px',
                              width: '20px',
                              left: productForm.allow_cod !== false ? '24px' : '3px',
                              bottom: '3px',
                              backgroundColor: 'white',
                              borderRadius: '50%',
                              transition: '0.2s',
                              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                            }}
                          />
                        </span>
                      </label>
                    </div>

                    {/* MÓDULO ESTILO TIENDANUBE: SEO Y BÚSQUEDA EN LA TIENDA */}
                    <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 6px rgba(0,0,0,0.02)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#0b1528' }}>
                          SEO y búsqueda en la tienda
                        </div>
                        <span style={{ fontSize: '0.72rem', color: '#64748b', backgroundColor: '#f1f5f9', padding: '2px 8px', borderRadius: '6px' }}>
                          Google & Tienda
                        </span>
                      </div>
                      <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0 0 16px' }}>
                        Muestra tu producto en las búsquedas de Google y de tu tienda web.
                      </p>

                      {/* Tags */}
                      <div style={{ marginBottom: '14px' }}>
                        <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                          Tags (Palabras clave)
                        </label>
                        <p style={{ fontSize: '0.74rem', color: '#64748b', margin: '0 0 6px' }}>
                          Palabras clave que ayudan a los clientes a encontrar este producto en la tienda.
                        </p>
                        <input
                          type="text"
                          placeholder="Ej: chaqueta, cuero, moda, aviator, invierno"
                          value={productForm.tags || ''}
                          onChange={(e) => setProductForm({ ...productForm, tags: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                        />
                      </div>

                      {/* Título SEO */}
                      <div style={{ marginBottom: '14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b' }}>
                            Título SEO
                          </label>
                          <span style={{ fontSize: '0.72rem', color: (productForm.seo_title || '').length > 60 ? '#f59e0b' : '#64748b' }}>
                            {(productForm.seo_title || '').length}/70 caracteres
                          </span>
                        </div>
                        <input
                          type="text"
                          maxLength={70}
                          placeholder="Ej: Chaqueta Bomber Aviator Cuero Genuino | Envío Colombia"
                          value={productForm.seo_title || ''}
                          onChange={(e) => setProductForm({ ...productForm, seo_title: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                        />
                      </div>

                      {/* Descripción SEO */}
                      <div style={{ marginBottom: '14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b' }}>
                            Descripción SEO
                          </label>
                          <span style={{ fontSize: '0.72rem', color: (productForm.seo_description || '').length > 140 ? '#f59e0b' : '#64748b' }}>
                            {(productForm.seo_description || '').length}/160 caracteres
                          </span>
                        </div>
                        <textarea
                          rows={2}
                          maxLength={160}
                          placeholder="Ej: Compra la chaqueta bomber aviator de cuero genuino. Paga al recibir en la puerta de tu casa con envío rápido a toda Colombia."
                          value={productForm.seo_description || ''}
                          onChange={(e) => setProductForm({ ...productForm, seo_description: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                        />
                      </div>

                      {/* URL del producto */}
                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                          URL del producto
                        </label>
                        <p style={{ fontSize: '0.74rem', color: '#64748b', margin: '0 0 6px' }}>
                          Crea una URL corta para el producto.
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #cbd5e1', padding: '0 12px' }}>
                          <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>https://zeply.co/p/</span>
                          <input
                            type="text"
                            placeholder="chaqueta-bomber-aviator"
                            value={productForm.slug || ''}
                            onChange={(e) => setProductForm({ ...productForm, slug: e.target.value.toLowerCase().replace(/[\s_]+/g, '-') })}
                            style={{ flex: 1, padding: '10px 6px', border: 'none', backgroundColor: 'transparent', fontSize: '0.85rem', fontWeight: 700, outline: 'none' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* COLUMNA DERECHA: FOTOS CONVERTIDAS A WEBP 500x500 */}
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ marginBottom: '16px' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
                          Fotos del Producto (Desde tu Dispositivo o Móvil)
                        </h4>
                        <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                          📐 <strong>Medida obligatoria:</strong> 500 x 500 px (cuadrado 1:1) • Conversión automática a WebP ultraliviano.
                        </p>
                      </div>

                      <div style={{ width: '100%', paddingTop: '80%', position: 'relative', borderRadius: '16px', overflow: 'hidden', backgroundColor: '#f1f5f9', marginBottom: '16px', border: '2px dashed #cbd5e1' }}>
                        {productForm.images[0] ? (
                          <>
                            <img src={productForm.images[0]} alt="Preview" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                            <span style={{ position: 'absolute', bottom: '10px', right: '10px', backgroundColor: 'rgba(15, 23, 42, 0.8)', color: '#ffffff', fontSize: '0.72rem', fontWeight: 800, padding: '4px 8px', borderRadius: '6px' }}>
                              ✓ WebP 500x500 px
                            </span>
                          </>
                        ) : (
                          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                            <Upload size={36} />
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, marginTop: '8px' }}>Elige una foto desde tu galería</span>
                          </div>
                        )}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderRadius: '10px', border: `1px solid ${primaryColor}`, backgroundColor: `${primaryColor}15`, color: primaryColor, fontSize: '0.85rem', fontWeight: 800, cursor: 'pointer' }}>
                          <Upload size={16} />
                          <span>{isConvertingImage ? 'Convirtiendo a WebP...' : '📱 Subir Foto Principal (500x500 px)'}</span>
                          <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 0)} style={{ display: 'none' }} />
                        </label>

                        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#475569', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer' }}>
                          <Upload size={16} />
                          <span>{productForm.images[1] ? '✓ Foto Secundaria Lista' : 'Subir Segunda Foto (500x500)'}</span>
                          <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 1)} style={{ display: 'none' }} />
                        </label>
                      </div>

                      {/* ASOCIACIÓN DE FOTOS A COLORES */}
                      {productForm.selectedColors.length > 0 && (productForm.images[0] || productForm.images[1]) && (
                        <div style={{ marginTop: '10px', marginBottom: '16px', padding: '14px', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0b1528', display: 'block', marginBottom: '8px' }}>
                            🎨 Asociar foto a un color (El catálogo cambiará la imagen al elegir el color):
                          </span>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {productForm.images[0] && (
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Foto Principal:</span>
                                <select
                                  value={Object.keys(productForm.colorImages || {}).find((k) => productForm.colorImages[k] === productForm.images[0]) || ''}
                                  onChange={(e) => {
                                    const c = e.target.value;
                                    setProductForm({
                                      ...productForm,
                                      colorImages: { ...(productForm.colorImages || {}), ...(c ? { [c]: productForm.images[0] } : {}) },
                                    });
                                  }}
                                  style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.78rem', backgroundColor: '#fff' }}
                                >
                                  <option value="">Ninguno / Foto General</option>
                                  {[...new Set([...availableColors.map(c => c.name), ...productForm.selectedColors])].map((col) => (
                                    <option key={col} value={col}>Color: {col}</option>
                                  ))}
                                </select>
                              </div>
                            )}

                            {productForm.images[1] && (
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>Foto Secundaria:</span>
                                <select
                                  value={Object.keys(productForm.colorImages || {}).find((k) => productForm.colorImages[k] === productForm.images[1]) || ''}
                                  onChange={(e) => {
                                    const c = e.target.value;
                                    setProductForm({
                                      ...productForm,
                                      colorImages: { ...(productForm.colorImages || {}), ...(c ? { [c]: productForm.images[1] } : {}) },
                                    });
                                  }}
                                  style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.78rem', backgroundColor: '#fff' }}
                                >
                                  <option value="">Ninguno / Foto General</option>
                                  {[...new Set([...availableColors.map(c => c.name), ...productForm.selectedColors])].map((col) => (
                                    <option key={col} value={col}>Color: {col}</option>
                                  ))}
                                </select>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px', backgroundColor: '#f0fdfa', borderRadius: '12px', border: '1px solid #ccfbf1' }}>
                        <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f766e' }}>Publicar Inmediatamente en Tienda</span>
                        <input type="checkbox" checked={productForm.is_active} onChange={(e) => setProductForm({ ...productForm, is_active: e.target.checked })} style={{ width: '18px', height: '18px', accentColor: '#0d9488' }} />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isConvertingImage}
                      style={{
                        marginTop: '20px',
                        width: '100%',
                        padding: '15px',
                        borderRadius: '14px',
                        backgroundColor: primaryColor,
                        color: '#ffffff',
                        border: 'none',
                        fontWeight: 900,
                        fontSize: '1rem',
                        cursor: 'pointer',
                        boxShadow: `0 6px 18px ${primaryColor}40`,
                      }}
                    >
                      Guardar y Publicar en Tienda
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 3: GESTIÓN DE BANNERS                                    */}
          {/* ============================================================== */}
          {activeTab === 'banners' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Banners Promocionales de Tienda
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                    Medidas recomendadas: <strong>1200x400 px (Escritorio) / 800x450 px (Móvil)</strong> en formato WebP.
                  </p>
                </div>
                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: primaryColor, backgroundColor: `${primaryColor}15`, padding: '8px 16px', borderRadius: '999px' }}>
                  Banners usados: {banners.length} de {planInfo.maxBanners}
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '24px' }}>
                {/* Formulario */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', marginBottom: '16px' }}>+ Añadir Nuevo Banner</h3>
                  <form onSubmit={handleCreateBanner} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    
                    {/* Selector de Tipo de Banner */}
                    <div>
                      <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
                        Diseño y Estilo del Banner:
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                        <button
                          type="button"
                          onClick={() => setBannerForm({ ...bannerForm, textMode: 'overlay' })}
                          style={{
                            padding: '10px 8px',
                            borderRadius: '10px',
                            border: bannerForm.textMode === 'overlay' ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                            backgroundColor: bannerForm.textMode === 'overlay' ? `${primaryColor}15` : '#ffffff',
                            color: bannerForm.textMode === 'overlay' ? primaryColor : '#475569',
                            fontWeight: 800,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            textAlign: 'center',
                          }}
                        >
                          Texto Superpuesto (Título y Botón)
                        </button>
                        <button
                          type="button"
                          onClick={() => setBannerForm({ ...bannerForm, textMode: 'image_only' })}
                          style={{
                            padding: '10px 8px',
                            borderRadius: '10px',
                            border: bannerForm.textMode === 'image_only' ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                            backgroundColor: bannerForm.textMode === 'image_only' ? `${primaryColor}15` : '#ffffff',
                            color: bannerForm.textMode === 'image_only' ? primaryColor : '#475569',
                            fontWeight: 800,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            textAlign: 'center',
                          }}
                        >
                          Texto Integrado en la Foto (Solo Imagen)
                        </button>
                      </div>
                    </div>

                    <input
                      type="text"
                      required={bannerForm.textMode !== 'image_only'}
                      placeholder={bannerForm.textMode === 'image_only' ? '(Opcional) Nombre interno del banner' : 'Título Principal (ej. Gran Liquidación)'}
                      value={bannerForm.title}
                      onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                      style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                    />
                    
                    {bannerForm.textMode !== 'image_only' && (
                      <input
                        type="text"
                        placeholder="Subtítulo (ej. Envíos a toda Colombia directos a WhatsApp)"
                        value={bannerForm.subtitle}
                        onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                        style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      />
                    )}

                    <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderRadius: '10px', border: `1px dashed ${primaryColor}`, backgroundColor: `${primaryColor}10`, color: primaryColor, fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer' }}>
                      <Upload size={16} />
                      <span>{isConvertingBanner ? 'Procesando a WebP...' : '📱 Subir Imagen de Banner (1200x400)'}</span>
                      <input type="file" accept="image/*" onChange={handleBannerImageUpload} style={{ display: 'none' }} />
                    </label>

                    {bannerForm.image && (
                      <div style={{ height: '120px', borderRadius: '10px', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
                        <img src={bannerForm.image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isConvertingBanner || banners.length >= planInfo.maxBanners}
                      style={{ padding: '12px', borderRadius: '10px', backgroundColor: primaryColor, color: '#ffffff', border: 'none', fontWeight: 900, cursor: 'pointer' }}
                    >
                      Guardar Banner
                    </button>
                  </form>
                </div>

                {/* Lista */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Banners en Tu Tienda ({banners.length})</h3>
                  {banners.map((b) => (
                    <div key={b.id} style={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                      <div style={{ height: '140px', position: 'relative' }}>
                        <img src={b.image} alt={b.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        {b.textMode !== 'image_only' ? (
                          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', padding: '16px', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                            <h4 style={{ margin: '0 0 2px', fontSize: '1rem', fontWeight: 900 }}>{b.title}</h4>
                            <p style={{ margin: 0, fontSize: '0.75rem' }}>{b.subtitle}</p>
                          </div>
                        ) : (
                          <span style={{ position: 'absolute', top: '10px', right: '10px', backgroundColor: 'rgba(15, 23, 42, 0.8)', color: '#fff', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '6px' }}>
                            ✓ Banner de Imagen Completa (Sin texto superpuesto)
                          </span>
                        )}
                      </div>
                      <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <button onClick={() => handleToggleBanner(b.id)} style={{ border: 'none', background: 'none', color: b.active ? '#16a34a' : '#64748b', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                          {b.active ? '● Activo en Tienda' : '○ Pausado'}
                        </button>
                        <button onClick={() => handleDeleteBanner(b.id)} style={{ border: 'none', background: 'none', color: '#ef4444', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECCIÓN ADICIONAL: BANNER DESTACADO INTERMEDIO ENTRE PRODUCTOS */}
              <div style={{ marginTop: '36px', backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                      Banner Destacado Intermedio (Nicho & Colección Especial)
                    </h3>
                    <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '4px 0 0' }}>
                      Este banner divide las secciones de tu tienda pública y promueve una categoría de alto impacto (Tecnología, Moda, Joyería, etc.).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const updatedStore = {
                        ...store,
                        interstitial_banner: interstitialBannerForm,
                      };
                      setStore(updatedStore);
                      localStorage.setItem(`zeply_interstitial_${store.slug}`, JSON.stringify(interstitialBannerForm));
                      const customProfile = localStorage.getItem('zeply_custom_store_profile');
                      let prof = customProfile ? JSON.parse(customProfile) : {};
                      prof.interstitial_banner = interstitialBannerForm;
                      localStorage.setItem('zeply_custom_store_profile', JSON.stringify(prof));
                      showToast('✓ Banner intermedio actualizado correctamente.');
                    }}
                    style={{
                      padding: '10px 20px',
                      borderRadius: '10px',
                      backgroundColor: primaryColor,
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Guardar Banner Intermedio
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                      Tag Superior (ej. ALTA TECNOLOGÍA & AUDIO)
                    </label>
                    <input
                      type="text"
                      value={interstitialBannerForm.tag}
                      onChange={(e) => setInterstitialBannerForm({ ...interstitialBannerForm, tag: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                      Título Principal
                    </label>
                    <input
                      type="text"
                      value={interstitialBannerForm.title}
                      onChange={(e) => setInterstitialBannerForm({ ...interstitialBannerForm, title: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                      Subtítulo Descriptivo
                    </label>
                    <input
                      type="text"
                      value={interstitialBannerForm.subtitle}
                      onChange={(e) => setInterstitialBannerForm({ ...interstitialBannerForm, subtitle: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                      Texto del Botón CTA
                    </label>
                    <input
                      type="text"
                      value={interstitialBannerForm.btnText}
                      onChange={(e) => setInterstitialBannerForm({ ...interstitialBannerForm, btnText: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                      URL de la Foto de Fondo
                    </label>
                    <input
                      type="text"
                      value={interstitialBannerForm.img}
                      onChange={(e) => setInterstitialBannerForm({ ...interstitialBannerForm, img: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                      Fondo Degradado / Color CSS
                    </label>
                    <input
                      type="text"
                      value={interstitialBannerForm.bg}
                      onChange={(e) => setInterstitialBannerForm({ ...interstitialBannerForm, bg: e.target.value })}
                      placeholder="linear-gradient(135deg, #0284c7 0%, #1e1b4b 100%)"
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                  </div>
                </div>

                {/* Previsualización del banner intermedio */}
                <div style={{ marginTop: '20px', borderRadius: '16px', overflow: 'hidden', background: interstitialBannerForm.bg || 'linear-gradient(135deg, #0284c7 0%, #1e1b4b 100%)', padding: '24px', color: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                  <div style={{ maxWidth: '520px' }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', color: '#facc15', backgroundColor: 'rgba(250,204,21,0.2)', padding: '3px 10px', borderRadius: '999px', display: 'inline-block', marginBottom: '8px' }}>
                      {interstitialBannerForm.tag || 'COLECCIÓN ESPECIAL'}
                    </span>
                    <h4 style={{ margin: '0 0 6px', fontSize: '1.2rem', fontWeight: 900 }}>{interstitialBannerForm.title || 'Título del banner'}</h4>
                    <p style={{ margin: 0, fontSize: '0.82rem', opacity: 0.9 }}>{interstitialBannerForm.subtitle || 'Subtítulo del banner'}</p>
                  </div>
                  {interstitialBannerForm.img && (
                    <img src={interstitialBannerForm.img} alt="Preview" style={{ width: '110px', height: '110px', borderRadius: '12px', objectFit: 'cover' }} />
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 4: INVENTARIO & STOCK CON PAGINACIÓN DE 20 ARTÍCULOS    */}
          {/* ============================================================== */}
          {activeTab === 'inventory' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Inventario & Stock de Productos ({products.length})
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                    Paginación automática de 20 artículos por página con búsqueda y filtro de categorías
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('createProduct')}
                  style={{ padding: '10px 18px', borderRadius: '999px', backgroundColor: primaryColor, color: '#ffffff', fontWeight: 800, fontSize: '0.85rem', border: 'none', cursor: 'pointer', boxShadow: `0 4px 12px ${primaryColor}40` }}
                >
                  + Crear Producto
                </button>
              </div>

              {/* BARRA DE BÚSQUEDA Y FILTRO */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '14px 18px', border: '1px solid #e2e8f0', marginBottom: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: '240px', backgroundColor: '#f8fafc', padding: '8px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  <Search size={16} color="#94a3b8" />
                  <input
                    type="text"
                    placeholder="Buscar por nombre o SKU..."
                    value={searchTerm}
                    onChange={(e) => { setSearchTerm(e.target.value); setInventoryPage(1); }}
                    style={{ border: 'none', background: 'none', outline: 'none', width: '100%', fontSize: '0.85rem' }}
                  />
                  {searchTerm && (
                    <button onClick={() => setSearchTerm('')} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#94a3b8' }}>
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#64748b' }}>Categoría:</span>
                  <select
                    value={filterCategory}
                    onChange={(e) => { setFilterCategory(e.target.value); setInventoryPage(1); }}
                    style={{ padding: '8px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.82rem', backgroundColor: '#ffffff', fontWeight: 700 }}
                  >
                    <option value="ALL">Todas las categorías</option>
                    {customCategories.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.78rem', textTransform: 'uppercase' }}>
                      <th style={{ padding: '14px 18px' }}>Producto</th>
                      <th style={{ padding: '14px 18px' }}>Categoría & SKU</th>
                      <th style={{ padding: '14px 18px' }}>Precio Venta</th>
                      <th style={{ padding: '14px 18px' }}>Costo / Margen</th>
                      <th style={{ padding: '14px 18px' }}>Stock</th>
                      <th style={{ padding: '14px 18px' }}>Estado</th>
                      <th style={{ padding: '14px 18px', textAlign: 'right' }}>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedProducts.length === 0 ? (
                      <tr>
                        <td colSpan={7} style={{ padding: '40px 18px', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
                          No se encontraron artículos con los filtros aplicados.
                        </td>
                      </tr>
                    ) : (
                      paginatedProducts.map((prod) => {
                        const cost = prod.cost_price || prod.price * 0.5;
                        const profit = prod.price - cost;
                        const marginPct = prod.price > 0 ? Math.round((profit / prod.price) * 100) : 50;
                        return (
                          <tr key={prod.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                            <td style={{ padding: '14px 18px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <img src={prod.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'} alt={prod.name} style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover' }} />
                                <div>
                                  <div style={{ fontWeight: 800, color: '#0b1528' }}>{prod.name}</div>
                                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}>{prod.variations?.sizes?.join(', ')}</span>
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: '14px 18px' }}>
                              <div>{prod.category}</div>
                              <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Ref: {prod.sku}</span>
                            </td>
                            <td style={{ padding: '14px 18px', fontWeight: 900 }}>${prod.price.toLocaleString('es-CO')}</td>
                            <td style={{ padding: '14px 18px' }}>
                              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Costo: ${Math.round(cost).toLocaleString('es-CO')}</div>
                              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#16a34a' }}>+${Math.round(profit).toLocaleString('es-CO')} ({marginPct}%)</span>
                            </td>
                            <td style={{ padding: '14px 18px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <button onClick={() => handleStockAdjust(prod.id, -1)} style={{ width: '26px', height: '26px', borderRadius: '6px', border: '1px solid #cbd5e1', cursor: 'pointer' }}>-</button>
                                <span style={{ fontWeight: 800 }}>{prod.stock}</span>
                                <button onClick={() => handleStockAdjust(prod.id, 1)} style={{ width: '26px', height: '26px', borderRadius: '6px', border: '1px solid #cbd5e1', cursor: 'pointer' }}>+</button>
                              </div>
                            </td>
                            <td style={{ padding: '14px 18px' }}>
                              <button onClick={() => handleToggleActive(prod.id)} style={{ border: 'none', borderRadius: '999px', padding: '4px 10px', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer', backgroundColor: prod.is_active ? '#dcfce7' : '#f1f5f9', color: prod.is_active ? '#16a34a' : '#64748b' }}>
                                {prod.is_active ? 'Visible' : 'Pausado'}
                              </button>
                            </td>
                            <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                              <button onClick={() => handleDeleteProduct(prod.id)} style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>

                {/* CONTROLES DE PAGINACIÓN */}
                {totalInventoryPages > 1 && (
                  <div style={{ padding: '14px 20px', borderTop: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', backgroundColor: '#f8fafc' }}>
                    <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                      Mostrando {(inventoryPage - 1) * ITEMS_PER_PAGE + 1} a {Math.min(inventoryPage * ITEMS_PER_PAGE, filteredProductsList.length)} de {filteredProductsList.length} artículos (Página {inventoryPage} de {totalInventoryPages})
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <button
                        disabled={inventoryPage === 1}
                        onClick={() => setInventoryPage(Math.max(1, inventoryPage - 1))}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          color: inventoryPage === 1 ? '#94a3b8' : '#0b1528',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          cursor: inventoryPage === 1 ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <ChevronLeft size={14} />
                        <span>Anterior</span>
                      </button>

                      {Array.from({ length: totalInventoryPages }, (_, idx) => idx + 1).map((pg) => (
                        <button
                          key={pg}
                          onClick={() => setInventoryPage(pg)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            border: inventoryPage === pg ? `1px solid ${primaryColor}` : '1px solid #cbd5e1',
                            backgroundColor: inventoryPage === pg ? primaryColor : '#ffffff',
                            color: inventoryPage === pg ? '#ffffff' : '#475569',
                            fontWeight: 800,
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                          }}
                        >
                          {pg}
                        </button>
                      ))}

                      <button
                        disabled={inventoryPage === totalInventoryPages}
                        onClick={() => setInventoryPage(Math.min(totalInventoryPages, inventoryPage + 1))}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          color: inventoryPage === totalInventoryPages ? '#94a3b8' : '#0b1528',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          cursor: inventoryPage === totalInventoryPages ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <span>Siguiente</span>
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 5: PEDIDOS WHATSAPP CRM (EN ESPAÑOL, DEFENSIVO Y COMPLETO) */}
          {activeTab === 'orders' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Gestión Completa de Pedidos de WhatsApp ({orders ? orders.length : 0})
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                    Actualiza el estado de las órdenes en español y envía notificaciones directas al cliente
                  </p>
                </div>
                <button
                  onClick={() => window.open(`/tienda/${store?.slug}`, '_blank')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 16px',
                    borderRadius: '10px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    color: '#0b1528',
                    fontWeight: 800,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                  }}
                >
                  <Eye size={15} />
                  <span>Ver Tienda en Vivo</span>
                </button>
              </div>

              {(!orders || orders.length === 0) ? (
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '60px 24px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <ShoppingBag size={32} color="#94a3b8" />
                  </div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', margin: '0 0 8px' }}>
                    Aún no tienes pedidos de WhatsApp registrados
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#64748b', maxWidth: '440px', margin: '0 auto 20px' }}>
                    Tus clientes arman su carrito en tu tienda online y al confirmar el pedido, recibirás el mensaje en tu WhatsApp oficial y quedará registrado aquí.
                  </p>
                  <button
                    onClick={() => window.open(`/tienda/${store?.slug}`, '_blank')}
                    style={{
                      padding: '11px 22px',
                      borderRadius: '12px',
                      backgroundColor: primaryColor,
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.88rem',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Probar Tienda Pública
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {orders.map((o) => {
                    const statusObj = getStatusLabel(o?.status);
                    const totalNumber = Number(o?.total || 0);
                    return (
                      <div
                        key={o?.id || Math.random()}
                        style={{
                          backgroundColor: '#ffffff',
                          borderRadius: '16px',
                          padding: '20px',
                          border: '1px solid #e2e8f0',
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '16px',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                        }}
                      >
                        <div style={{ flex: '1 1 360px', minWidth: '280px' }}>
                          {/* Fila principal: Nombre del cliente, número de orden y fecha al lado sin teléfono */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528' }}>
                              👤 {o?.customer_name || 'Cliente'}
                            </span>
                            <span
                              style={{
                                fontSize: '0.82rem',
                                fontWeight: 900,
                                color: primaryColor,
                                backgroundColor: `${primaryColor}15`,
                                padding: '3px 10px',
                                borderRadius: '999px',
                                letterSpacing: '0.4px',
                              }}
                            >
                              {o?.order_number || `#ORD-${o?.id || '100'}`}
                            </span>
                            <span
                              style={{
                                fontSize: '0.78rem',
                                color: '#475569',
                                backgroundColor: '#f1f5f9',
                                padding: '3px 9px',
                                borderRadius: '6px',
                                fontWeight: 700,
                              }}
                            >
                              📅 {safeFormatDate(o?.created_at)}
                            </span>
                          </div>

                          {(o?.city || o?.barrio || o?.address) && (
                            <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                              <span>📍 {o?.address || 'Dirección no especificada'}</span>
                              {o?.barrio && (
                                <span style={{ backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '2px 8px', borderRadius: '6px', fontWeight: 700 }}>
                                  Barrio: {o.barrio}
                                </span>
                              )}
                              {o?.city && (
                                <span style={{ fontWeight: 700, color: '#475569' }}>
                                  • {o.city}
                                </span>
                              )}
                            </div>
                          )}
                          {o?.carrier && (
                            <div style={{ fontSize: '0.76rem', color: '#0d9488', marginTop: '4px', fontWeight: 700 }}>
                              🚚 Despachado por: <strong>{o.carrier}</strong> {o.tracking_number ? `(Guía: ${o.tracking_number})` : ''}
                            </div>
                          )}
                          <div style={{ fontSize: '0.82rem', color: '#475569', marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {safeGetOrderItems(o?.items).map((it, idx) => (
                              <span key={idx} style={{ backgroundColor: '#f8fafc', padding: '4px 9px', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '0.78rem' }}>
                                🛍️ {it?.quantity || 1}x {it?.product_name || 'Producto'} {it?.size ? `(${it.size})` : ''} {it?.color ? `• ${it.color}` : ''}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* 2. Precio centrado sin 'sin comisiones 0%' */}
                        <div style={{ minWidth: '130px', textAlign: 'center', padding: '0 12px' }}>
                          <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 800, textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                            Total Pedido
                          </span>
                          <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528' }}>
                            ${totalNumber.toLocaleString('es-CO')}
                          </div>
                        </div>

                        {/* 3. Acciones a la derecha: Estado, Ver, Notificar WhatsApp */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                          {/* SELECTOR EN ESPAÑOL */}
                          <select
                            value={o?.status || 'CONFIRMED'}
                            onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                            style={{
                              padding: '8px 12px',
                              borderRadius: '8px',
                              border: '1px solid #cbd5e1',
                              fontSize: '0.82rem',
                              fontWeight: 700,
                              backgroundColor: statusObj.bg,
                              color: statusObj.color,
                              cursor: 'pointer',
                            }}
                          >
                            <option value="CONFIRMED">Confirmado</option>
                            <option value="SHIPPED">En Camino / Despachado</option>
                            <option value="DELIVERED">Entregado</option>
                            <option value="CANCELLED">Cancelado</option>
                          </select>

                          {/* BOTÓN VER AL LADO DERECHO JUNTO A NOTIFICAR WHATSAPP */}
                          <button
                            type="button"
                            onClick={() => setSelectedOrderForModal(o)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '9px 14px',
                              borderRadius: '10px',
                              backgroundColor: '#ffffff',
                              border: '1px solid #cbd5e1',
                              color: '#0b1528',
                              fontWeight: 800,
                              fontSize: '0.82rem',
                              cursor: 'pointer',
                              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                            }}
                          >
                            <Eye size={15} color={primaryColor} />
                            <span>Ver</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleOpenNotificationModal(o)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '9px 15px',
                              borderRadius: '10px',
                              backgroundColor: '#16a34a',
                              color: '#ffffff',
                              fontWeight: 800,
                              fontSize: '0.82rem',
                              border: 'none',
                              cursor: 'pointer',
                            }}
                          >
                            <MessageCircle size={15} />
                            <span>Notificar WhatsApp</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 6: ENVIOS Y TRANSPORTADORAS MEJORADO                    */}
          {/* ============================================================== */}
          {activeTab === 'shipping' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  🚚 Configuración de Envíos, Barrios y Transportadoras
                </h2>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                  Define tarifas personalizadas por ciudad o barrio, edita precios inline y administra tus transportadoras aliadas
                </p>
              </div>

              {/* TARJETA DE CONSEJOS LOGÍSTICOS EN COLOMBIA */}
              <div style={{ backgroundColor: '#eff6ff', borderRadius: '16px', padding: '18px 20px', border: '1px solid #bfdbfe', marginBottom: '24px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#3b82f6', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Truck size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#1e3a8a', margin: '0 0 4px' }}>
                    💡 Consejos para Optimizar tus Envíos en Colombia
                  </h4>
                  <p style={{ fontSize: '0.82rem', color: '#1e40af', margin: 0, lineHeight: 1.5 }}>
                    • Las compras aumentan un <strong>35%</strong> cuando ofreces <strong>Envío Gratis</strong> a partir de $150.000 COP.<br/>
                    • Para entregas el mismo día en tu ciudad, activa <strong>Domicilio Express en Moto</strong> o agrega barrios específicos (ej. Chapinero, Poblado, Cabecera).<br/>
                    • Puedes editar el precio de cualquier ciudad o barrio haciendo clic en el botón <strong>Editar</strong>.
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '24px' }}>
                {/* 1. Tarifas por Ciudad y Barrios */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                        Tarifas de Despacho ({shippingConfig.rates.length})
                      </h3>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Ciudades principales y cobertura por barrios</span>
                    </div>
                  </div>

                  {/* FORMULARIO BALANCEADO CON CAMPO DE CIUDAD CORTO Y COSTO AMPLIO */}
                  <form onSubmit={handleAddShippingRate} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px', backgroundColor: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <div style={{ flex: '1 1 170px' }}>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#475569', marginBottom: '4px' }}>
                        Ciudad o Barrio *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Cartagena o El Poblado"
                        value={newCityRate.city}
                        onChange={(e) => setNewCityRate({ ...newCityRate, city: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                      />
                    </div>

                    <div style={{ flex: '1 1 140px' }}>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: primaryColor, marginBottom: '4px' }}>
                        Costo COP ($) *
                      </label>
                      <input
                        type="number"
                        required
                        placeholder="Costo COP ($)"
                        value={newCityRate.price}
                        onChange={(e) => setNewCityRate({ ...newCityRate, price: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', fontWeight: 800 }}
                      />
                    </div>

                    <div style={{ flex: '1 1 150px' }}>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#475569', marginBottom: '4px' }}>
                        Tiempo de Entrega
                      </label>
                      <input
                        type="text"
                        placeholder="1 a 2 días hábiles"
                        value={newCityRate.time}
                        onChange={(e) => setNewCityRate({ ...newCityRate, time: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                      />
                    </div>

                    <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
                      <button
                        type="submit"
                        style={{
                          padding: '9px 18px',
                          borderRadius: '8px',
                          backgroundColor: primaryColor,
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.84rem',
                          border: 'none',
                          cursor: 'pointer',
                        }}
                      >
                        + Añadir Tarifa
                      </button>
                    </div>
                  </form>

                  {/* LISTA DE TARIFAS CON EDICIÓN INLINE DE PRECIO */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {shippingConfig.rates.map((rate) => {
                      const isEditing = editingRateId === rate.id;
                      return (
                        <div
                          key={rate.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '12px 14px',
                            borderRadius: '12px',
                            border: isEditing ? `2px solid ${primaryColor}` : '1px solid #f1f5f9',
                            backgroundColor: isEditing ? `${primaryColor}08` : '#f8fafc',
                            gap: '12px',
                            flexWrap: 'wrap',
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0b1528' }}>{rate.city}</div>
                            <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Tiempo estimado: {rate.time}</span>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {isEditing ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0b1528' }}>$</span>
                                <input
                                  type="number"
                                  value={editingRatePrice}
                                  onChange={(e) => setEditingRatePrice(e.target.value)}
                                  style={{
                                    width: '100px',
                                    padding: '6px 8px',
                                    borderRadius: '6px',
                                    border: `1px solid ${primaryColor}`,
                                    fontSize: '0.88rem',
                                    fontWeight: 800,
                                  }}
                                  autoFocus
                                />
                                <button
                                  type="button"
                                  onClick={() => handleUpdateRatePrice(rate.id, editingRatePrice)}
                                  style={{
                                    padding: '6px 10px',
                                    borderRadius: '6px',
                                    backgroundColor: '#16a34a',
                                    color: '#ffffff',
                                    border: 'none',
                                    fontWeight: 800,
                                    fontSize: '0.75rem',
                                    cursor: 'pointer',
                                  }}
                                >
                                  Guardar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingRateId(null)}
                                  style={{
                                    padding: '6px 10px',
                                    borderRadius: '6px',
                                    backgroundColor: '#e2e8f0',
                                    color: '#475569',
                                    border: 'none',
                                    fontWeight: 800,
                                    fontSize: '0.75rem',
                                    cursor: 'pointer',
                                  }}
                                >
                                  Cancelar
                                </button>
                              </div>
                            ) : (
                              <>
                                <span style={{ fontWeight: 900, color: '#0b1528', fontSize: '0.95rem' }}>
                                  ${Number(rate.price || 0).toLocaleString('es-CO')} COP
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingRateId(rate.id);
                                    setEditingRatePrice(rate.price);
                                  }}
                                  title="Editar precio"
                                  style={{
                                    backgroundColor: '#ffffff',
                                    color: primaryColor,
                                    padding: '6px 9px',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    fontSize: '0.75rem',
                                    fontWeight: 700,
                                    border: '1px solid #cbd5e1',
                                  }}
                                >
                                  <Edit size={12} />
                                  <span>Editar</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteShippingRate(rate.id)}
                                  title="Eliminar tarifa"
                                  style={{
                                    border: 'none',
                                    backgroundColor: '#fee2e2',
                                    color: '#dc2626',
                                    padding: '6px 8px',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Transportadoras Habilitadas (Eliminar y Agregar) */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', marginBottom: '6px' }}>
                    Transportadoras Aliadas ({shippingConfig.carriers.length})
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 16px' }}>
                    Activa las empresas con las que despachas, elimina las que no uses o añade transportadoras locales
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                    {shippingConfig.carriers.map((carrier) => (
                      <div
                        key={carrier.name}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '12px 16px',
                          borderRadius: '12px',
                          border: carrier.active ? `1px solid ${primaryColor}` : '1px solid #e2e8f0',
                          backgroundColor: carrier.active ? `${primaryColor}08` : '#ffffff',
                        }}
                      >
                        <div
                          onClick={() => handleToggleCarrier(carrier.name)}
                          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', flex: 1 }}
                        >
                          <Truck size={18} color={carrier.active ? primaryColor : '#94a3b8'} />
                          <span style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0b1528' }}>{carrier.name}</span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <input
                            type="checkbox"
                            checked={carrier.active}
                            onChange={() => handleToggleCarrier(carrier.name)}
                            style={{ width: '18px', height: '18px', accentColor: primaryColor, cursor: 'pointer' }}
                          />
                          <button
                            type="button"
                            onClick={() => handleDeleteCarrier(carrier.name)}
                            title="Eliminar transportadora"
                            style={{
                              border: 'none',
                              backgroundColor: '#fee2e2',
                              color: '#dc2626',
                              padding: '5px 7px',
                              borderRadius: '6px',
                              cursor: 'pointer',
                            }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* FORMULARIO AGREGAR TRANSPORTADORA */}
                  <form onSubmit={handleAddCustomCarrier} style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="text"
                      placeholder="Nueva transportadora (ej. Flota La Macarena, Domiciliario Propio)..."
                      value={newCarrierName}
                      onChange={(e) => setNewCarrierName(e.target.value)}
                      style={{ flex: 1, padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    />
                    <button
                      type="submit"
                      style={{
                        padding: '9px 16px',
                        borderRadius: '8px',
                        backgroundColor: '#0f172a',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      + Agregar
                    </button>
                  </form>
                </div>
              </div>

              {/* ALIANZA ESTRATÉGICA CON ENVÍA Y TRANSPORTADORAS (2 COLUMNAS PERFECTAS) */}
              <div
                style={{
                  marginTop: '28px',
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  padding: '28px',
                  border: '2px solid #10b981',
                  boxShadow: '0 8px 25px rgba(16, 185, 129, 0.08)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                  gap: '24px',
                  alignItems: 'center',
                }}
              >
                {/* Columna Izquierda: Información del Convenio */}
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#ecfdf5', color: '#047857', padding: '4px 10px', borderRadius: '6px', fontSize: '0.74rem', fontWeight: 800, marginBottom: '8px' }}>
                    <ShieldCheck size={14} />
                    <span>ALIANZA CORPORATIVA OFICIAL ZEPLY</span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: '0 0 8px' }}>
                    Convenio Logístico con Envía & Transportadoras Nacionales
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: '#475569', margin: 0, lineHeight: 1.6 }}>
                    Por tener tu tienda activa en Zeply, obtienes tarifas corporativas preferenciales con descuento exclusivo en tus guías de <strong>Envía, Coordinadora e Inter Rapidísimo</strong>. Recogida programada directamente en la puerta de tu bodega o casa sin costo adicional y liquidación contraentrega directa.
                  </p>
                </div>

                {/* Columna Derecha: Beneficios + Botón de WhatsApp */}
                <div style={{ backgroundColor: '#f0fdf4', borderRadius: '16px', padding: '20px', border: '1px solid #bbf7d0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', color: '#166534', fontWeight: 800 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle size={16} color="#16a34a" />
                      <span>Recogidas programadas gratis en tu puerta</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle size={16} color="#16a34a" />
                      <span>Tarifas corporativas desde $8.500 COP</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle size={16} color="#16a34a" />
                      <span>Rastreo en vivo de cada paquete</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle size={16} color="#16a34a" />
                      <span>Pago contraentrega en todo el país</span>
                    </div>
                  </div>

                  <a
                    href="https://api.whatsapp.com/send?phone=573124567890&text=Hola,%20soy%20cliente%20de%20Zeply%20y%20quiero%20activar%20las%20tarifas%20corporativas%20de%20la%20Alianza%20con%20Env%C3%ADa%20para%20mi%20tienda"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '13px 20px',
                      borderRadius: '12px',
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.88rem',
                      textDecoration: 'none',
                      boxShadow: '0 4px 14px rgba(22, 163, 74, 0.3)',
                    }}
                  >
                    <MessageCircle size={18} />
                    <span>Activar Alianza con Asesor Envía por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 7: COLORES DE MARCA, REDES SOCIALES & CÓDIGO QR         */}
          {/* ============================================================== */}
          {activeTab === 'branding' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  🎨 Colores de Marca, Redes Sociales & Código QR
                </h2>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                  Personaliza cada token de color de tu tienda (carrito, botones, descuentos y títulos), conecta tus redes sociales y genera tu código QR
                </p>
              </div>

              {/* GUÍA EDUCATIVA DE COLORES Y PSICOLOGÍA DE CONVERSIÓN */}
              <div style={{ backgroundColor: '#faf5ff', borderRadius: '16px', padding: '18px 20px', border: '1px solid #e9d5ff', marginBottom: '24px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#9333ea', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Palette size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#581c87', margin: '0 0 4px' }}>
                    📘 Guía de Selección de Colores & Alta Conversión
                  </h4>
                  <p style={{ fontSize: '0.82rem', color: '#6b21a8', margin: 0, lineHeight: 1.5 }}>
                    • <strong>Color del Botón del Carrito y 'Agregar al Carrito':</strong> Utiliza un color con alto contraste frente al fondo blanco para que destaque instantáneamente (aumenta un 24% los clics).<br/>
                    • <strong>Etiqueta de Descuentos (% OFF):</strong> Recomendamos tonos vibrantes como Rojo (#ef4444) o Carmesí (#dc2626) para generar sensación de urgencia.<br/>
                    • <strong>Color de Títulos:</strong> Recomendamos tonos oscuros como Azul Medianoche (#0b1528) o Grafito (#1e293b) para máxima legibilidad en móviles.
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '24px', marginBottom: '28px' }}>
                {/* 1. SELECTOR MULTI-TOKEN DE COLORES */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                      Paletas Predefinidas (1-Clic)
                    </h3>
                    <button
                      type="button"
                      onClick={handleResetDefaultColors}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        borderRadius: '8px',
                        backgroundColor: '#ffffff',
                        border: '1px solid #cbd5e1',
                        color: '#475569',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                      title="Restablecer todos los colores a los valores por defecto"
                    >
                      <RotateCcw size={13} />
                      <span>↺ Restablecer por Defecto</span>
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px', marginBottom: '24px' }}>
                    {[
                      { name: 'Azul Zeply', primary: '#0284c7', cart: '#0284c7', add: '#0284c7', badge: '#ef4444', titles: '#0b1528' },
                      { name: 'Negro Streetwear', primary: '#0f172a', cart: '#0f172a', add: '#0f172a', badge: '#dc2626', titles: '#0f172a' },
                      { name: 'Rosa Magenta', primary: '#db2777', cart: '#db2777', add: '#db2777', badge: '#ef4444', titles: '#0b1528' },
                      { name: 'Oro Lujo', primary: '#d97706', cart: '#d97706', add: '#d97706', badge: '#b45309', titles: '#1e293b' },
                      { name: 'Verde Esmeralda', primary: '#059669', cart: '#059669', add: '#059669', badge: '#dc2626', titles: '#064e3b' },
                    ].map((pal) => (
                      <button
                        key={pal.name}
                        type="button"
                        onClick={() => handleUpdateBrandColors({
                          primary: pal.primary,
                          cartButton: pal.cart,
                          addToCart: pal.add,
                          discountBadge: pal.badge,
                          titles: pal.titles,
                        })}
                        style={{
                          padding: '10px',
                          borderRadius: '10px',
                          border: brandColors.primary === pal.primary ? '2px solid #0b1528' : '1px solid #e2e8f0',
                          backgroundColor: '#f8fafc',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          cursor: 'pointer',
                        }}
                      >
                        <span style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: pal.primary }} />
                        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b' }}>{pal.name}</span>
                      </button>
                    ))}
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', marginBottom: '14px', borderTop: '1px solid #f1f5f9', paddingTop: '16px' }}>
                    Personalización Individual por Elemento
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {/* Token 1: Primario */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', backgroundColor: '#f8fafc', borderRadius: '10px' }}>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0b1528' }}>Color Primario & Acentos</div>
                        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Banners, bordes y elementos activos</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="color"
                          value={brandColors.primary}
                          onChange={(e) => handleUpdateBrandColors({ ...brandColors, primary: e.target.value })}
                          style={{ width: '36px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                        />
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, fontFamily: 'monospace' }}>{brandColors.primary}</span>
                      </div>
                    </div>

                    {/* Token 2: Botón del Carrito */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', backgroundColor: '#f8fafc', borderRadius: '10px' }}>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0b1528' }}>Botón del Carrito</div>
                        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Botón del carrito en menú superior</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="color"
                          value={brandColors.cartButton || brandColors.primary}
                          onChange={(e) => handleUpdateBrandColors({ ...brandColors, cartButton: e.target.value })}
                          style={{ width: '36px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                        />
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, fontFamily: 'monospace' }}>{brandColors.cartButton}</span>
                      </div>
                    </div>

                    {/* Token 3: Botón Agregar al Carrito */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', backgroundColor: '#f8fafc', borderRadius: '10px' }}>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0b1528' }}>Botón 'Agregar al Carrito'</div>
                        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Botón de compra en catálogo y detalle</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="color"
                          value={brandColors.addToCart || brandColors.primary}
                          onChange={(e) => handleUpdateBrandColors({ ...brandColors, addToCart: e.target.value })}
                          style={{ width: '36px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                        />
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, fontFamily: 'monospace' }}>{brandColors.addToCart}</span>
                      </div>
                    </div>

                    {/* Token 4: Etiqueta de Descuentos */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', backgroundColor: '#f8fafc', borderRadius: '10px' }}>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0b1528' }}>Etiqueta de Descuentos (% OFF)</div>
                        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Badge en fotos con precio rebajado</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="color"
                          value={brandColors.discountBadge || '#ef4444'}
                          onChange={(e) => handleUpdateBrandColors({ ...brandColors, discountBadge: e.target.value })}
                          style={{ width: '36px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                        />
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, fontFamily: 'monospace' }}>{brandColors.discountBadge}</span>
                      </div>
                    </div>

                    {/* Token 5: Títulos y Encabezados */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', backgroundColor: '#f8fafc', borderRadius: '10px' }}>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0b1528' }}>Color de Títulos</div>
                        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Nombres de productos y secciones</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="color"
                          value={brandColors.titles || '#0b1528'}
                          onChange={(e) => handleUpdateBrandColors({ ...brandColors, titles: e.target.value })}
                          style={{ width: '36px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                        />
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, fontFamily: 'monospace' }}>{brandColors.titles}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. VISTA PREVIA INTERACTIVA DE ELEMENTOS */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', marginBottom: '6px' }}>
                      Vista Previa en Tiempo Real
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 18px' }}>
                      Así es como tus clientes verán los botones, badges y títulos en tu tienda online
                    </p>

                    {/* Mini Navbar Mockup */}
                    <div style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <span style={{ fontWeight: 900, color: brandColors.titles, fontSize: '0.9rem' }}>{store?.name}</span>
                      <button style={{ backgroundColor: brandColors.cartButton, color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <ShoppingBag size={12} />
                        <span>Carrito (2)</span>
                      </button>
                    </div>

                    {/* Mini Product Card Mockup */}
                    <div style={{ border: '1px solid #e2e8f0', borderRadius: '14px', padding: '14px', backgroundColor: '#ffffff', position: 'relative' }}>
                      <div style={{ height: '120px', borderRadius: '10px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', marginBottom: '10px' }}>
                        <span style={{ position: 'absolute', top: '8px', left: '8px', backgroundColor: brandColors.discountBadge, color: '#fff', padding: '3px 8px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 900 }}>
                          -25% OFF
                        </span>
                        <ImageIcon size={32} color="#cbd5e1" />
                      </div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 900, color: brandColors.titles, margin: '0 0 4px' }}>
                        Vestido Midi Seda Exclusivo
                      </h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                        <strong style={{ fontSize: '1rem', color: '#0b1528' }}>$189.000 COP</strong>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8', textDecoration: 'line-through' }}>$250.000</span>
                      </div>
                      <button style={{ width: '100%', padding: '9px', borderRadius: '8px', backgroundColor: brandColors.addToCart, color: '#ffffff', fontWeight: 800, fontSize: '0.8rem', border: 'none', cursor: 'pointer' }}>
                        Agregar al Carrito
                      </button>
                    </div>
                  </div>

                  <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f0fdf4', borderRadius: '10px', border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle size={16} color="#16a34a" />
                    <span style={{ fontSize: '0.78rem', color: '#166534', fontWeight: 700 }}>
                      ✓ Los cambios se reflejan de forma inmediata en tu tienda web pública
                    </span>
                  </div>
                </div>
              </div>

              {/* SECCIÓN REDES SOCIALES OFICIALES & CÓDIGO QR PROFESIONAL */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '24px' }}>
                {/* 1. CONFIGURACIÓN DE REDES SOCIALES CON LOGOS OFICIALES */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', marginBottom: '6px' }}>
                    Redes Sociales Oficiales de tu Marca
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 18px' }}>
                    El sistema detecta automáticamente los enlaces para mostrarlos en el menú de tu código QR y pie de tienda
                  </p>

                  <form onSubmit={handleSaveSocialLinks} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {/* WhatsApp */}
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                        <WhatsAppOfficialLogo size={16} />
                        <span>WhatsApp Oficial de Pedidos *</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. 573124567890"
                        value={socialLinks.whatsapp}
                        onChange={(e) => setSocialLinks({ ...socialLinks, whatsapp: e.target.value })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                      />
                    </div>

                    {/* Instagram */}
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                        <InstagramLogo size={16} />
                        <span>Instagram de la Tienda</span>
                      </label>
                      <input
                        type="text"
                        placeholder="instagram.com/tu_tienda o @tu_tienda"
                        value={socialLinks.instagram}
                        onChange={(e) => setSocialLinks({ ...socialLinks, instagram: e.target.value })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                      />
                    </div>

                    {/* TikTok */}
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                        <TikTokLogo size={16} />
                        <span>TikTok de la Tienda</span>
                      </label>
                      <input
                        type="text"
                        placeholder="tiktok.com/@tu_tienda o @tu_tienda"
                        value={socialLinks.tiktok}
                        onChange={(e) => setSocialLinks({ ...socialLinks, tiktok: e.target.value })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                      />
                    </div>

                    {/* Facebook */}
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                        <FacebookLogo size={16} />
                        <span>Página de Facebook</span>
                      </label>
                      <input
                        type="text"
                        placeholder="facebook.com/tu_tienda"
                        value={socialLinks.facebook}
                        onChange={(e) => setSocialLinks({ ...socialLinks, facebook: e.target.value })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                      />
                    </div>

                    <button
                      type="submit"
                      style={{
                        marginTop: '8px',
                        padding: '12px',
                        borderRadius: '10px',
                        backgroundColor: '#0f172a',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      Guardar Redes Sociales
                    </button>
                  </form>
                </div>

                {/* 2. CÓDIGO QR PROFESIONAL & MOCKUP DEL MENÚ LINK-IN-BIO */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <div style={{ width: '180px', height: '180px', padding: '12px', borderRadius: '16px', border: '2px solid #0b1528', backgroundColor: '#ffffff', marginBottom: '14px', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://tienda-zeply.vercel.app/tienda/${store?.slug}`}
                      alt="QR Tienda"
                      style={{ width: '100%', height: '100%' }}
                    />
                  </div>

                  <h4 style={{ fontWeight: 900, fontSize: '1.1rem', margin: '0 0 4px', color: '#0b1528' }}>{store?.name}</h4>
                  <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0 0 16px' }}>
                    Escanea para ver el menú digital con tienda oficial y redes sociales
                  </p>

                  <a
                    href={`https://api.qrserver.com/v1/create-qr-code/?size=1000x1000&data=https://tienda-zeply.vercel.app/tienda/${store?.slug}`}
                    download={`qr-${store?.slug}.png`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '11px 22px',
                      borderRadius: '999px',
                      backgroundColor: primaryColor,
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      textDecoration: 'none',
                      marginBottom: '20px',
                    }}
                  >
                    <Download size={15} />
                    <span>Descargar QR Alta Resolución (1000x1000 px)</span>
                  </a>

                  {/* VISTA PREVIA DEL MENÚ MÓVIL AL ESCANEAR EL QR */}
                  <div style={{ width: '100%', maxWidth: '320px', backgroundColor: '#f8fafc', borderRadius: '18px', padding: '16px', border: '1px solid #e2e8f0', textAlign: 'left' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', marginBottom: '10px', textAlign: 'center' }}>
                      📱 Vista Previa del Menú al Escanear el QR:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <button
                        onClick={() => window.open(`/tienda/${store?.slug}`, '_blank')}
                        style={{ padding: '9px 12px', borderRadius: '8px', backgroundColor: primaryColor, color: '#fff', border: 'none', fontWeight: 800, fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', cursor: 'pointer' }}
                      >
                        <Store size={14} />
                        <span>Ver Tienda Online Oficial</span>
                      </button>

                      {socialLinks.instagram && (
                        <div style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', fontWeight: 700, color: '#1e293b' }}>
                          <InstagramLogo size={16} />
                          <span>Seguir en Instagram</span>
                        </div>
                      )}

                      {socialLinks.tiktok && (
                        <div style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', fontWeight: 700, color: '#1e293b' }}>
                          <TikTokLogo size={16} />
                          <span>Seguir en TikTok</span>
                        </div>
                      )}

                      {socialLinks.facebook && (
                        <div style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', fontWeight: 700, color: '#1e293b' }}>
                          <FacebookLogo size={16} />
                          <span>Seguir en Facebook</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 8: PERFIL DE TIENDA & POLÍTICAS INDEPENDIENTES CON IA   */}
          {/* ============================================================== */}
          {activeTab === 'profile' && (
            <div style={{ width: '100%' }}>
              {/* Navegación Interna entre Ajustes Generales y Políticas */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px', marginBottom: '24px', borderBottom: '1px solid #e2e8f0', paddingBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setProfileSubTab('general')}
                    style={{
                      padding: '10px 18px',
                      borderRadius: '12px',
                      border: 'none',
                      fontWeight: 800,
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      backgroundColor: profileSubTab === 'general' ? primaryColor : '#f1f5f9',
                      color: profileSubTab === 'general' ? '#ffffff' : '#475569',
                      transition: 'all 0.2s',
                    }}
                  >
                    👤 Identidad & Contacto
                  </button>

                  <button
                    type="button"
                    onClick={() => setProfileSubTab('policies')}
                    style={{
                      padding: '10px 18px',
                      borderRadius: '12px',
                      border: 'none',
                      fontWeight: 800,
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      backgroundColor: profileSubTab === 'policies' ? '#7c3aed' : '#f5f3ff',
                      color: profileSubTab === 'policies' ? '#ffffff' : '#7c3aed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.2s',
                    }}
                  >
                    <FileText size={16} />
                    <span>📜 Políticas Comerciales con IA</span>
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button
                    onClick={() => window.open(`/tienda/${store?.slug}`, '_blank')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '9px 16px',
                      borderRadius: '10px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #cbd5e1',
                      color: '#0b1528',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                    }}
                  >
                    <Eye size={15} />
                    <span>Ver Tienda Pública</span>
                  </button>
                </div>
              </div>

              {/* SUB-VISTA 1: AJUSTES GENERALES (3 CARDS CENTRADAS) */}
              {profileSubTab === 'general' && (
                <div style={{ marginTop: '14px' }}>
                  <div style={{ marginBottom: '28px', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
                      ⚙️ Identidad Comercial & Redes Oficiales
                    </h2>
                    <p style={{ fontSize: '0.88rem', color: '#64748b', maxWidth: '640px', margin: '0 auto' }}>
                      Configura el nombre de tu marca, líneas de atención de WhatsApp y enlaces a tus redes sociales oficiales
                    </p>
                  </div>

                  <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
                      {/* Card 1: Identidad de Marca */}
                      <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                          <Store size={18} color={primaryColor} />
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                            Identidad Comercial
                          </h3>
                        </div>

                        <div>
                          <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                            Nombre de la Tienda *
                          </label>
                          <input
                            type="text"
                            required
                            value={profileForm.name}
                            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                            style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontWeight: 700 }}
                          />
                        </div>

                        <div>
                          <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                            Eslogan o Lema Comercial
                          </label>
                          <input
                            type="text"
                            placeholder="Ej: Moda y Joyería Exclusiva en Colombia"
                            value={profileForm.slogan}
                            onChange={(e) => setProfileForm({ ...profileForm, slogan: e.target.value })}
                            style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                          />
                        </div>

                        <div>
                          <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                            Nicho Comercial
                          </label>
                          <select
                            value={profileForm.niche}
                            onChange={(e) => setProfileForm({ ...profileForm, niche: e.target.value })}
                            style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem', backgroundColor: '#fff', fontWeight: 700 }}
                          >
                            <option value="ropa">Ropa, Streetwear & Accesorios</option>
                            <option value="calzado">Calzado, Sneakers & Zapatos</option>
                            <option value="joyeria">Joyería, Relojes & Bisutería Fina</option>
                            <option value="relojes">Relojería Fina & Cronógrafos</option>
                            <option value="belleza">Belleza, Skincare & Cosmética</option>
                            <option value="tecnologia">Tecnología, Gadgets & Audio</option>
                            <option value="hogar">Hogar, Decoración & Muebles</option>
                          </select>
                        </div>

                        <div style={{ padding: '10px 12px', backgroundColor: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '0.78rem', color: '#64748b' }}>
                          🔗 Enlace público: <strong>/tienda/{store?.slug}</strong>
                        </div>
                      </div>

                      {/* Card 2: Líneas de WhatsApp */}
                      <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                          <MessageCircle size={18} color="#16a34a" />
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                            Líneas de WhatsApp & Chat
                          </h3>
                        </div>

                        <div>
                          <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                            WhatsApp Oficial para Pedidos *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="573124567890"
                            value={profileForm.whatsapp}
                            onChange={(e) => setProfileForm({ ...profileForm, whatsapp: e.target.value })}
                            style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontWeight: 700 }}
                          />
                          <span style={{ fontSize: '0.72rem', color: '#64748b', display: 'block', marginTop: '3px' }}>
                            Aquí tus clientes enviarán sus carritos de compra confirmados.
                          </span>
                        </div>

                        <div>
                          <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                            WhatsApp Secundario de Soporte
                          </label>
                          <input
                            type="tel"
                            placeholder="573001234567"
                            value={profileForm.support_whatsapp}
                            onChange={(e) => setProfileForm({ ...profileForm, support_whatsapp: e.target.value })}
                            style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                          />
                        </div>

                        {/* Switch Botón Flotante */}
                        <div style={{ padding: '12px 14px', borderRadius: '12px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginTop: 'auto' }}>
                          <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#166534' }}>
                              Botón Flotante en Tienda
                            </div>
                            <span style={{ fontSize: '0.72rem', color: '#15803d' }}>
                              Burbuja interactiva con mensaje tipo chatbot
                            </span>
                          </div>
                          <label style={{ position: 'relative', display: 'inline-block', width: '46px', height: '24px' }}>
                            <input
                              type="checkbox"
                              checked={profileForm.floating_whatsapp}
                              onChange={(e) => setProfileForm({ ...profileForm, floating_whatsapp: e.target.checked })}
                              style={{ opacity: 0, width: 0, height: 0 }}
                            />
                            <span style={{
                              position: 'absolute', cursor: 'pointer', inset: 0,
                              backgroundColor: profileForm.floating_whatsapp ? '#16a34a' : '#cbd5e1',
                              borderRadius: '24px', transition: '0.3s'
                            }}>
                              <span style={{
                                position: 'absolute', content: "''", height: '18px', width: '18px', left: profileForm.floating_whatsapp ? '24px' : '3px', bottom: '3px',
                                backgroundColor: 'white', borderRadius: '50%', transition: '0.3s'
                              }} />
                            </span>
                          </label>
                        </div>
                      </div>

                      {/* Card 3: Redes Sociales Oficiales */}
                      <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                          <Globe size={18} color="#ec4899" />
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                            Redes Sociales Oficiales
                          </h3>
                        </div>
                        <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>
                          Se verán con sus iconos oficiales en el pie de página de tu tienda online:
                        </p>

                        <div>
                          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '3px' }}>
                            <InstagramLogo size={15} />
                            <span>Instagram</span>
                          </label>
                          <input
                            type="text"
                            placeholder="auramoda o https://instagram.com/auramoda"
                            value={profileForm.instagram}
                            onChange={(e) => setProfileForm({ ...profileForm, instagram: e.target.value })}
                            style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '3px' }}>
                            <TikTokLogo size={15} />
                            <span>TikTok</span>
                          </label>
                          <input
                            type="text"
                            placeholder="@auramoda o https://tiktok.com/@auramoda"
                            value={profileForm.tiktok}
                            onChange={(e) => setProfileForm({ ...profileForm, tiktok: e.target.value })}
                            style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '3px' }}>
                            <FacebookLogo size={15} />
                            <span>Facebook</span>
                          </label>
                          <input
                            type="text"
                            placeholder="auramodaoficial o link completo"
                            value={profileForm.facebook}
                            onChange={(e) => setProfileForm({ ...profileForm, facebook: e.target.value })}
                            style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Banner Informativo a Políticas de Tienda */}
                    <div style={{ backgroundColor: '#faf5ff', padding: '18px 22px', borderRadius: '16px', border: '1px solid #e9d5ff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#7c3aed', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <FileText size={18} />
                        </div>
                        <div>
                          <h4 style={{ margin: 0, fontSize: '0.92rem', fontWeight: 900, color: '#581c87' }}>
                            ¿Quieres redactar o autogenerar las Políticas de tu Tienda?
                          </h4>
                          <p style={{ margin: 0, fontSize: '0.78rem', color: '#7e22ce' }}>
                            Políticas de envío, cambios/garantías y términos de servicio protegidos por la ley colombiana.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setProfileSubTab('policies')}
                        style={{
                          padding: '9px 16px',
                          borderRadius: '10px',
                          backgroundColor: '#7c3aed',
                          color: '#ffffff',
                          border: 'none',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                        }}
                      >
                        Configurar Políticas con IA →
                      </button>
                    </div>

                    {/* Botón Guardar Perfil */}
                    <button
                      type="submit"
                      style={{
                        padding: '14px 28px',
                        borderRadius: '12px',
                        backgroundColor: primaryColor,
                        color: '#ffffff',
                        border: 'none',
                        fontWeight: 900,
                        fontSize: '0.98rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: `0 4px 14px ${primaryColor}40`,
                      }}
                    >
                      <Check size={18} />
                      <span>Guardar Ajustes de Identidad y Contacto</span>
                    </button>
                  </form>
                </div>
              )}

              {/* SUB-VISTA 2: 3 CARDS SEPARADAS DE POLÍTICAS CON GENERADOR INTELIGENTE */}
              {profileSubTab === 'policies' && (
                <div style={{ marginTop: '14px' }}>
                  <div style={{ marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontSize: '1.25rem' }}>📜</span>
                      <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                        Políticas Comerciales, Envíos y Privacidad de la Tienda
                      </h2>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                      Personaliza cada política individualmente o usa el <strong>Generador Inteligente con Plantilla Legal</strong> adaptado a tu tienda en Colombia.
                    </p>
                  </div>

                  <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
                      {/* CARD 1: POLÍTICAS DE ENVÍO */}
                      <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Truck size={18} color="#0284c7" />
                            <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                              1. Políticas de Envío & Tiempos
                            </h3>
                          </div>
                          <span style={{ fontSize: '0.72rem', backgroundColor: '#e0f2fe', color: '#0369a1', padding: '3px 8px', borderRadius: '6px', fontWeight: 800 }}>
                            Logística
                          </span>
                        </div>

                        <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>
                          Condiciones de despacho, empresas transportadoras y tiempos de entrega a nivel nacional.
                        </p>

                        {/* Generador Rápido con IA */}
                        <div style={{ backgroundColor: '#f0f9ff', padding: '12px', borderRadius: '12px', border: '1px solid #bae6fd' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0369a1', display: 'block', marginBottom: '6px' }}>
                            ⚡ Asistente de Redacción Rápida:
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const storeName = profileForm.name || store?.name || 'Nuestra Tienda';
                              const generated = `En ${storeName} despachamos tus pedidos con las transportadoras líderes de Colombia (Coordinadora, Envía, Inter Rapidísimo y Servientrega).\n\n• Tiempos de Entrega:\n- Bogotá y Medellín: 1 a 2 días hábiles.\n- Ciudades Principales (Cali, Barranquilla, Bucaramanga, Pereira): 2 a 3 días hábiles.\n- Resto de Colombia y Destinos Especiales: 3 a 5 días hábiles.\n\n• Despacho Diario: Los pedidos confirmados antes de las 2:00 PM se despachan el mismo día hábil.\n• Envío Gratis: Aplica automáticamente en compras superiores a $150.000 COP.\n• Número de Guía: Tan pronto se genere la guía, recibirás la notificación por WhatsApp para rastrear tu paquete en tiempo real.`;
                              setProfileForm({ ...profileForm, shipping_policy: generated });
                              showToast('✓ Política de Envío generada con éxito');
                            }}
                            style={{
                              width: '100%',
                              padding: '8px',
                              borderRadius: '8px',
                              backgroundColor: '#0284c7',
                              color: '#ffffff',
                              border: 'none',
                              fontSize: '0.78rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                            }}
                          >
                            ⚡ Generar Política de Envío para {profileForm.name || 'mi tienda'}
                          </button>
                        </div>

                        <textarea
                          rows={6}
                          placeholder="Describe tus condiciones de despacho..."
                          value={profileForm.shipping_policy}
                          onChange={(e) => setProfileForm({ ...profileForm, shipping_policy: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.82rem', lineHeight: 1.5, resize: 'vertical' }}
                        />
                      </div>

                      {/* CARD 2: POLÍTICAS DE CAMBIOS Y GARANTÍAS */}
                      <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <RotateCcw size={18} color="#d97706" />
                            <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                              2. Cambios & Garantías
                            </h3>
                          </div>
                          <span style={{ fontSize: '0.72rem', backgroundColor: '#fef3c7', color: '#92400e', padding: '3px 8px', borderRadius: '6px', fontWeight: 800 }}>
                            Satisfacción
                          </span>
                        </div>

                        <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>
                          Reglas para cambio de talla, cobertura por defectos y proceso de devolución.
                        </p>

                        {/* Generador Rápido con IA */}
                        <div style={{ backgroundColor: '#fffbeb', padding: '12px', borderRadius: '12px', border: '1px solid #fde68a' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#92400e', display: 'block', marginBottom: '6px' }}>
                            ⚡ Asistente de Redacción Rápida:
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const storeName = profileForm.name || store?.name || 'Nuestra Tienda';
                              const generated = `En ${storeName} nos aseguramos de que ames cada prenda o producto que recibes.\n\n• Plazo para Cambios: Cuentas con hasta 30 días calendario desde la fecha de entrega para solicitar cambio de talla o referencia.\n• Estado del Producto: El artículo debe encontrarse sin señales de uso, con sus etiquetas originales intactas y en su empaque original.\n• Garantía de Calidad: Todos nuestros productos cuentan con 60 días de garantía por defectos de confección, costura o materiales.\n• Proceso de Cambio: Comunícate a nuestro WhatsApp oficial con tu número de orden y una foto del producto; coordinaremos el cambio de inmediato.`;
                              setProfileForm({ ...profileForm, returns_policy: generated });
                              showToast('✓ Política de Cambios generada con éxito');
                            }}
                            style={{
                              width: '100%',
                              padding: '8px',
                              borderRadius: '8px',
                              backgroundColor: '#d97706',
                              color: '#ffffff',
                              border: 'none',
                              fontSize: '0.78rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                            }}
                          >
                            ⚡ Generar Política de Cambios para {profileForm.name || 'mi tienda'}
                          </button>
                        </div>

                        <textarea
                          rows={6}
                          placeholder="Describe tus condiciones de garantía y cambios..."
                          value={profileForm.returns_policy}
                          onChange={(e) => setProfileForm({ ...profileForm, returns_policy: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.82rem', lineHeight: 1.5, resize: 'vertical' }}
                        />
                      </div>

                      {/* CARD 3: TÉRMINOS DEL SERVICIO Y PRIVACIDAD */}
                      <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <ShieldCheck size={18} color="#16a34a" />
                            <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                              3. Términos & Privacidad
                            </h3>
                          </div>
                          <span style={{ fontSize: '0.72rem', backgroundColor: '#dcfce7', color: '#166534', padding: '3px 8px', borderRadius: '6px', fontWeight: 800 }}>
                            Legal Colombia
                          </span>
                        </div>

                        <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>
                          Cumplimiento de la Ley 1581 de 2012 (Habeas Data) y condiciones de compraventa.
                        </p>

                        {/* Generador Rápido con IA */}
                        <div style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#166534', display: 'block', marginBottom: '6px' }}>
                            ⚡ Asistente de Redacción Rápida:
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const storeName = profileForm.name || store?.name || 'Nuestra Tienda';
                              const generated = `Términos del Servicio y Tratamiento de Datos Personales de ${storeName}:\n\n1. Compra Directa: Las órdenes se procesan de forma segura y directa a través del canal oficial de WhatsApp.\n2. Precios y Moneda: Todos los valores están expresados en Pesos Colombianos (COP) e incluyen los impuestos aplicables.\n3. Protección de Datos (Ley 1581 de 2012): Los datos personales de nombre, dirección y teléfono son utilizados exclusivamente para la facturación, logística y despacho de su pedido, garantizando total confidencialidad.\n4. Canal de Atención: Para cualquier consulta, nuestro canal oficial de soporte es el WhatsApp registrado en esta tienda.`;
                              setProfileForm({ ...profileForm, terms_policy: generated });
                              showToast('✓ Términos y Privacidad generados con éxito');
                            }}
                            style={{
                              width: '100%',
                              padding: '8px',
                              borderRadius: '8px',
                              backgroundColor: '#16a34a',
                              color: '#ffffff',
                              border: 'none',
                              fontSize: '0.78rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                            }}
                          >
                            ⚡ Generar Términos Legales para {profileForm.name || 'mi tienda'}
                          </button>
                        </div>

                        <textarea
                          rows={6}
                          placeholder="Describe tus términos del servicio y política de privacidad..."
                          value={profileForm.terms_policy}
                          onChange={(e) => setProfileForm({ ...profileForm, terms_policy: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.82rem', lineHeight: 1.5, resize: 'vertical' }}
                        />
                      </div>
                    </div>

                    {/* Botón Guardar Políticas */}
                    <button
                      type="submit"
                      style={{
                        padding: '14px 28px',
                        borderRadius: '12px',
                        backgroundColor: '#7c3aed',
                        color: '#ffffff',
                        border: 'none',
                        fontWeight: 900,
                        fontSize: '0.98rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 4px 14px rgba(124, 58, 237, 0.35)',
                      }}
                    >
                      <Check size={18} />
                      <span>Guardar Todas las Políticas de la Tienda</span>
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO EMYCOMMERCE: CREADOR DE LANDING FUNNEL ($1.000 COP)     */}
          {/* ============================================================== */}
          {activeTab === 'landingBuilder' && (
            <div style={{ width: '100%' }}>
              {/* Encabezado Principal */}
              <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '1.4rem' }}>🚀</span>
                    <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                      Creador de Landing Page de Producto ($1.000 COP)
                    </h2>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, backgroundColor: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '999px' }}>
                      EMBUDO DE VENTAS IA
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                    Convierte cualquier artículo en una Landing Page tipo embudo inspirada en EmyCommerce para tus pautas de Meta, TikTok o Google. Tarifa: <strong>$1.000 COP</strong> por embudo generado.
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ padding: '8px 14px', borderRadius: '10px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', fontSize: '0.8rem', color: '#166534', fontWeight: 800 }}>
                    ✓ 2 Landings de Regalo Disponibles
                  </div>
                </div>
              </div>

              {/* Barra Superior de Configuración Estilo EmyCommerce */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  padding: '20px',
                  border: '1px solid #e2e8f0',
                  marginBottom: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', alignItems: 'flex-end' }}>
                  {/* Selector de Producto */}
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '6px' }}>
                      1. Producto a Promocionar *
                    </label>
                    <select
                      value={landingProductId}
                      onChange={(e) => {
                        const pid = e.target.value;
                        setLandingProductId(pid);
                        const prod = products.find((p) => String(p.id) === String(pid));
                        if (prod) {
                          setLandingHook(`¡Descubre el secreto para lucir el mejor estilo con ${prod.name}!`);
                          setLandingPain('¿Cansado de prendas genéricas que pierden su color o forma al primer lavado?');
                          setLandingBenefit1('100% Calidad Garantizada con materiales de exportación');
                          setLandingBenefit2('Pagas únicamente al recibir en la puerta de tu casa');
                          setLandingBenefit3('Envío exprés asegurado en 2 a 4 días hábiles');
                        }
                      }}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        border: '1.5px solid #cbd5e1',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        backgroundColor: '#ffffff',
                      }}
                    >
                      <option value="">-- Seleccionar producto del catálogo --</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} - ${Number(p.price || 0).toLocaleString('es-CO')} COP ({p.category || 'General'})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Formato: Componentes Web vs Bloques Imagen */}
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '6px' }}>
                      2. Formato de Construcción
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={() => setLandingFormat('web')}
                        style={{
                          flex: 1,
                          padding: '10px',
                          borderRadius: '10px',
                          border: landingFormat === 'web' ? '2px solid #0050f0' : '1px solid #cbd5e1',
                          backgroundColor: landingFormat === 'web' ? '#eff6ff' : '#ffffff',
                          color: landingFormat === 'web' ? '#0050f0' : '#475569',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                        }}
                      >
                        Componentes Web (Interactivo)
                      </button>
                      <button
                        type="button"
                        onClick={() => setLandingFormat('image')}
                        style={{
                          flex: 1,
                          padding: '10px',
                          borderRadius: '10px',
                          border: landingFormat === 'image' ? '2px solid #0050f0' : '1px solid #cbd5e1',
                          backgroundColor: landingFormat === 'image' ? '#eff6ff' : '#ffffff',
                          color: landingFormat === 'image' ? '#0050f0' : '#475569',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                        }}
                      >
                        Bloques Imagen (Visual)
                      </button>
                    </div>
                  </div>

                  {/* Ángulo de Venta */}
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '6px' }}>
                      3. Ángulo de Venta Psicológico
                    </label>
                    <select
                      value={landingAngleId}
                      onChange={(e) => setLandingAngleId(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        border: '1.5px solid #cbd5e1',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        backgroundColor: '#ffffff',
                      }}
                    >
                      {SALES_ANGLES.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name} ({a.tag})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Botón de Creación con Modal */}
                  <div>
                    <button
                      type="button"
                      disabled={!landingProductId}
                      onClick={() => {
                        const prod = products.find((p) => String(p.id) === String(landingProductId));
                        if (!prod) return;
                        setIsProgressModalOpen(true);
                      }}
                      style={{
                        width: '100%',
                        padding: '12px 18px',
                        borderRadius: '12px',
                        backgroundColor: landingProductId ? '#ea580c' : '#cbd5e1',
                        color: '#ffffff',
                        border: 'none',
                        fontWeight: 900,
                        fontSize: '0.92rem',
                        cursor: landingProductId ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: landingProductId ? '0 4px 14px rgba(234, 88, 12, 0.35)' : 'none',
                      }}
                    >
                      <Sparkles size={17} />
                      <span>⚡ Crear Landing con IA</span>
                    </button>
                  </div>
                </div>

                {/* Selector de las 14 Paletas de Colores de EmyCommerce */}
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
                    4. Paleta de Colores y Estilo Visual ({LANDING_PALETTES.length} estilos disponibles)
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {LANDING_PALETTES.map((pal) => {
                      const isSelected = landingPaletteId === pal.id;
                      return (
                        <button
                          key={pal.id}
                          type="button"
                          onClick={() => setLandingPaletteId(pal.id)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '6px 12px',
                            borderRadius: '999px',
                            border: isSelected ? '2px solid #0050f0' : '1px solid #cbd5e1',
                            backgroundColor: isSelected ? '#eff6ff' : '#ffffff',
                            color: isSelected ? '#0050f0' : '#475569',
                            fontWeight: 800,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          <span
                            style={{
                              width: '14px',
                              height: '14px',
                              borderRadius: '50%',
                              backgroundColor: pal.primary,
                              border: `1.5px solid ${pal.bg === '#ffffff' ? '#cbd5e1' : '#ffffff'}`,
                              display: 'inline-block',
                            }}
                          />
                          <span>{pal.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Grid de 2 Columnas: Secciones AIDA (Izquierda) y Widgets & Conversión (Derecha) */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
                {/* Columna Izquierda: Estructura de Secciones AIDA */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
                      Estructura de Secciones (AIDA)
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                      Activa o desactiva las secciones según el objetivo de tu campaña publicitaria.
                    </p>
                  </div>

                  {/* Grupo A: Atención */}
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '14px', padding: '14px' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#0050f0', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
                      1. Atención (Gancho Inicial)
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Banner marquesina animado superior</span>
                        <input
                          type="checkbox"
                          checked={landingSections.marquee}
                          onChange={(e) => setLandingSections({ ...landingSections, marquee: e.target.checked })}
                        />
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Portada Hero con galería y precio</span>
                        <input
                          type="checkbox"
                          checked={landingSections.hero}
                          onChange={(e) => setLandingSections({ ...landingSections, hero: e.target.checked })}
                        />
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Avisos de urgencia y stock bajo</span>
                        <input
                          type="checkbox"
                          checked={landingSections.notices}
                          onChange={(e) => setLandingSections({ ...landingSections, notices: e.target.checked })}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Grupo I: Interés */}
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '14px', padding: '14px' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#16a34a', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
                      2. Interés (Problema & Beneficios)
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Beneficios destacados en tarjetas</span>
                        <input
                          type="checkbox"
                          checked={landingSections.benefits}
                          onChange={(e) => setLandingSections({ ...landingSections, benefits: e.target.checked })}
                        />
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Situaciones de dolor ("¿Te identificas?")</span>
                        <input
                          type="checkbox"
                          checked={landingSections.painSituations}
                          onChange={(e) => setLandingSections({ ...landingSections, painSituations: e.target.checked })}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Grupo D: Deseo */}
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '14px', padding: '14px' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
                      3. Deseo (Prueba Social & Garantía)
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Paso a paso "Así de fácil recibes en casa"</span>
                        <input
                          type="checkbox"
                          checked={landingSections.howItWorks}
                          onChange={(e) => setLandingSections({ ...landingSections, howItWorks: e.target.checked })}
                        />
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Testimonios verificados con fotos</span>
                        <input
                          type="checkbox"
                          checked={landingSections.testimonials}
                          onChange={(e) => setLandingSections({ ...landingSections, testimonials: e.target.checked })}
                        />
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Notificaciones flotantes de compras en vivo</span>
                        <input
                          type="checkbox"
                          checked={landingSections.recentSalesToast}
                          onChange={(e) => setLandingSections({ ...landingSections, recentSalesToast: e.target.checked })}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Grupo A: Acción */}
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '14px', padding: '14px' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#dc2626', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
                      4. Acción (Ofertas & Cierre)
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Combos de compra (1, 2 o 3 unidades)</span>
                        <input
                          type="checkbox"
                          checked={landingSections.bundles}
                          onChange={(e) => setLandingSections({ ...landingSections, bundles: e.target.checked })}
                        />
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Preguntas Frecuentes (FAQ acordeón)</span>
                        <input
                          type="checkbox"
                          checked={landingSections.faq}
                          onChange={(e) => setLandingSections({ ...landingSections, faq: e.target.checked })}
                        />
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                        <span>Barra de compra sticky inferior fija</span>
                        <input
                          type="checkbox"
                          checked={landingSections.stickyCta}
                          onChange={(e) => setLandingSections({ ...landingSections, stickyCta: e.target.checked })}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Columna Derecha: Widgets de Conversión & Enlace */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
                      Widgets & Gatillos de Conversión
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                      Potencia las ventas con escasez real y retención de visitantes.
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#1e293b' }}>Temporizador regresivo flash (14:59)</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Genera urgencia inmediata para comprar hoy</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={landingWidgets.countdown}
                        onChange={(e) => setLandingWidgets({ ...landingWidgets, countdown: e.target.checked })}
                      />
                    </div>

                    <div style={{ padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#1e293b' }}>Badge de stock bajo crítico</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Muestra aviso de "Solo quedan 4 unidades en bodega"</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={landingWidgets.limitedStock}
                        onChange={(e) => setLandingWidgets({ ...landingWidgets, limitedStock: e.target.checked })}
                      />
                    </div>

                    <div style={{ padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#1e293b' }}>Contador de visitantes en vivo</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Indica cuántas personas están viendo la oferta</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={landingWidgets.liveViewers}
                        onChange={(e) => setLandingWidgets({ ...landingWidgets, liveViewers: e.target.checked })}
                      />
                    </div>

                    <div style={{ padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#1e293b' }}>Modal de salida (Exit-Intent Popup)</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Retiene al usuario antes de salir ofreciendo 10% adicional</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={landingWidgets.exitPopup}
                        onChange={(e) => setLandingWidgets({ ...landingWidgets, exitPopup: e.target.checked })}
                      />
                    </div>

                    <div style={{ padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#1e293b', marginBottom: '6px' }}>Animación del botón CTA</div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {['pulse', 'shake', 'none'].map((anim) => (
                          <button
                            key={anim}
                            type="button"
                            onClick={() => setLandingWidgets({ ...landingWidgets, ctaAnimation: anim })}
                            style={{
                              flex: 1,
                              padding: '8px',
                              borderRadius: '8px',
                              border: landingWidgets.ctaAnimation === anim ? '2px solid #0050f0' : '1px solid #cbd5e1',
                              backgroundColor: landingWidgets.ctaAnimation === anim ? '#eff6ff' : '#ffffff',
                              color: landingWidgets.ctaAnimation === anim ? '#0050f0' : '#475569',
                              fontWeight: 800,
                              fontSize: '0.78rem',
                              cursor: 'pointer',
                              textTransform: 'capitalize',
                            }}
                          >
                            {anim === 'pulse' ? 'Pulso Suave' : anim === 'shake' ? 'Vibración' : 'Estático'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Caja de Enlace Público y Vista Previa */}
                  {generatedLanding && (
                    <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
                        🔗 Enlace Oficial para Campañas de Pauta (Meta / TikTok Ads):
                      </span>
                      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                        <input
                          type="text"
                          readOnly
                          value={`https://tienda-zeply.vercel.app/tienda/${store?.slug}?landing=${generatedLanding.product?.id}`}
                          style={{ flex: 1, padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem', backgroundColor: '#ffffff' }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(`https://tienda-zeply.vercel.app/tienda/${store?.slug}?landing=${generatedLanding.product?.id}`);
                            setLandingCopied(true);
                            setTimeout(() => setLandingCopied(false), 2000);
                          }}
                          style={{ padding: '8px 14px', borderRadius: '8px', backgroundColor: '#0b1528', color: '#ffffff', border: 'none', fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer' }}
                        >
                          {landingCopied ? '✓ Copiado' : 'Copiar'}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowLandingPreviewModal(true)}
                        style={{
                          width: '100%',
                          padding: '12px 18px',
                          borderRadius: '12px',
                          backgroundColor: '#0050f0',
                          color: '#ffffff',
                          border: 'none',
                          fontWeight: 900,
                          fontSize: '0.9rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          boxShadow: '0 4px 14px rgba(0, 80, 240, 0.3)',
                        }}
                      >
                        <ExternalLink size={16} />
                        <span>👁️ Abrir Previsualización Completa del Embudo</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal de Progreso Exacto EmyCommerce */}
              <EmyLandingProgressModal
                isOpen={isProgressModalOpen}
                productName={products.find((p) => String(p.id) === String(landingProductId))?.name || 'Producto Seleccionado'}
                paletteName={LANDING_PALETTES.find((p) => p.id === landingPaletteId)?.name || 'Premium grafito'}
                angleName={SALES_ANGLES.find((a) => a.id === landingAngleId)?.name || 'Dolor diario'}
                onFinish={() => {
                  const prod = products.find((p) => String(p.id) === String(landingProductId));
                  if (prod) {
                    setGeneratedLanding({
                      product: prod,
                      paletteId: landingPaletteId,
                      angleId: landingAngleId,
                      sections: landingSections,
                      widgets: landingWidgets,
                      hook: landingHook,
                      pain: landingPain,
                      benefits: [landingBenefit1, landingBenefit2, landingBenefit3],
                      offer: landingOffer,
                      urgency: landingUrgency,
                      createdAt: new Date().toISOString(),
                    });
                  }
                  setIsProgressModalOpen(false);
                  setShowLandingPreviewModal(true);
                  confetti({ particleCount: 80, spread: 70 });
                }}
              />
            </div>
          )}


          {/* ============================================================== */}
          {activeTab === 'plan' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  Mi Suscripción & Límites de Plan
                </h2>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                  Conoce los beneficios de tu plan activo o sube de nivel para desbloquear dominio propio, revista 3D y pasarelas de pago
                </p>
              </div>

              {/* TARJETAS DE PLANES CON DIFERENCIACIÓN PRECISA */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                {/* 1. PLAN BÁSICO */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    padding: '28px',
                    border: store?.plan === 'BASIC' ? `2px solid ${primaryColor}` : '1px solid #e2e8f0',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  {store?.plan === 'BASIC' && (
                    <span style={{ position: 'absolute', top: '-12px', right: '24px', backgroundColor: primaryColor, color: '#ffffff', fontSize: '0.72rem', fontWeight: 900, padding: '4px 12px', borderRadius: '999px' }}>
                      Plan Activo
                    </span>
                  )}
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Plan Básico</h3>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '4px 0 14px' }}>Ideal para empezar a vender por WhatsApp</p>
                    <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b1528', margin: '0 0 16px' }}>
                      $29.900 <span style={{ fontSize: '0.85rem', color: '#64748b' }}>COP / mes</span>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.84rem', color: '#475569' }}>
                      <li>✓ Hasta <strong>30 productos</strong> en catálogo</li>
                      <li>✓ Hasta <strong>2 banners</strong> promocionales</li>
                      <li>✓ Tienda online con carrito deslizante inteligente</li>
                      <li>✓ Pedidos automáticos directos a WhatsApp</li>
                      <li>✓ Código QR estándar para empaques</li>
                      <li>✓ 0% comisiones por venta</li>
                      <li style={{ color: '#94a3b8' }}>✗ Sin conexión de dominio propio</li>
                      <li style={{ color: '#94a3b8' }}>✗ Sin Revista Flipbook 3D</li>
                    </ul>
                  </div>
                  <button
                    onClick={() => {
                      if (store?.plan === 'BASIC') return;
                      setStore({ ...store, plan: 'BASIC' });
                      localStorage.setItem('zeply_client_session', JSON.stringify({ ...store, plan: 'BASIC' }));
                      showToast('Plan cambiado a Básico');
                    }}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '12px',
                      backgroundColor: store?.plan === 'BASIC' ? '#f1f5f9' : '#0f172a',
                      color: store?.plan === 'BASIC' ? '#64748b' : '#ffffff',
                      border: 'none',
                      fontWeight: 800,
                      cursor: store?.plan === 'BASIC' ? 'default' : 'pointer',
                    }}
                  >
                    {store?.plan === 'BASIC' ? 'Plan Activo' : 'Elegir Plan Básico'}
                  </button>
                </div>

                {/* 2. PLAN STARTER (DESTACADO / RECOMENDADO) */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    padding: '28px',
                    border: `2px solid ${primaryColor}`,
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 10px 25px rgba(2, 132, 199, 0.1)',
                  }}
                >
                  <span style={{ position: 'absolute', top: '-12px', right: '24px', backgroundColor: primaryColor, color: '#ffffff', fontSize: '0.72rem', fontWeight: 900, padding: '4px 12px', borderRadius: '999px' }}>
                    {store?.plan === 'STARTER' ? 'Plan Activo' : '⭐ Más Popular'}
                  </span>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Plan Starter</h3>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '4px 0 14px' }}>Para marcas en crecimiento que quieren su propio dominio</p>
                    <div style={{ fontSize: '1.8rem', fontWeight: 900, color: primaryColor, margin: '0 0 16px' }}>
                      $49.900 <span style={{ fontSize: '0.85rem', color: '#64748b' }}>COP / mes</span>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.84rem', color: '#1e293b' }}>
                      <li>✓ Hasta <strong>100 productos</strong> en catálogo</li>
                      <li>✓ Hasta <strong>3 banners</strong> promocionales</li>
                      <li>✓ <strong>Conexión de Dominio Propio (.com, .co)</strong></li>
                      <li>✓ <strong>Revista Digital Flipbook 3D interactiva</strong></li>
                      <li>✓ Variaciones avanzadas de tallas, colores y fotos</li>
                      <li>✓ Tarifas personalizadas de envío por barrio/ciudad</li>
                      <li>✓ Soporte prioritario por WhatsApp 7 días a la semana</li>
                      <li>✓ 0% comisiones por venta</li>
                    </ul>
                  </div>
                  <button
                    onClick={() => {
                      if (store?.plan === 'STARTER') return;
                      setStore({ ...store, plan: 'STARTER' });
                      localStorage.setItem('zeply_client_session', JSON.stringify({ ...store, plan: 'STARTER' }));
                      showToast('Plan cambiado a Starter');
                    }}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '12px',
                      backgroundColor: primaryColor,
                      color: '#ffffff',
                      border: 'none',
                      fontWeight: 900,
                      cursor: store?.plan === 'STARTER' ? 'default' : 'pointer',
                    }}
                  >
                    {store?.plan === 'STARTER' ? 'Plan Activo' : 'Elegir Plan Starter'}
                  </button>
                </div>

                {/* 3. PLAN PRO VIP */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    padding: '28px',
                    border: store?.plan === 'PRO' ? `2px solid ${primaryColor}` : '1px solid #e2e8f0',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  {store?.plan === 'PRO' && (
                    <span style={{ position: 'absolute', top: '-12px', right: '24px', backgroundColor: '#7c3aed', color: '#ffffff', fontSize: '0.72rem', fontWeight: 900, padding: '4px 12px', borderRadius: '999px' }}>
                      Plan Activo
                    </span>
                  )}
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Plan Pro VIP</h3>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '4px 0 14px' }}>Comercio a gran escala con pasarelas de pago y CRM</p>
                    <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#7c3aed', margin: '0 0 16px' }}>
                      $89.900 <span style={{ fontSize: '0.85rem', color: '#64748b' }}>COP / mes</span>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.84rem', color: '#475569' }}>
                      <li>✓ <strong>Productos ilimitados</strong></li>
                      <li>✓ Hasta <strong>6 banners</strong> promocionales</li>
                      <li>✓ Dominio propio incluido</li>
                      <li>✓ <strong>Pasarelas de Pago Online (Wompi, PSE, Tarjetas)</strong></li>
                      <li>✓ Revista Digital Flipbook 3D interactiva</li>
                      <li>
                        ✓ <strong>CRM de WhatsApp Inteligente</strong>{' '}
                        <span style={{ backgroundColor: '#fef3c7', color: '#b45309', fontSize: '0.68rem', fontWeight: 900, padding: '2px 6px', borderRadius: '4px' }}>
                          Próximamente
                        </span>
                      </li>
                      <li>✓ Reportes analíticos de rentabilidad y exportación</li>
                      <li>✓ Soporte VIP 24/7 con asesor dedicado</li>
                    </ul>
                  </div>
                  <button
                    onClick={() => {
                      if (store?.plan === 'PRO') return;
                      setStore({ ...store, plan: 'PRO' });
                      localStorage.setItem('zeply_client_session', JSON.stringify({ ...store, plan: 'PRO' }));
                      showToast('Plan cambiado a Pro VIP');
                    }}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '12px',
                      backgroundColor: store?.plan === 'PRO' ? '#f1f5f9' : '#7c3aed',
                      color: store?.plan === 'PRO' ? '#64748b' : '#ffffff',
                      border: 'none',
                      fontWeight: 800,
                      cursor: store?.plan === 'PRO' ? 'default' : 'pointer',
                    }}
                  >
                    {store?.plan === 'PRO' ? 'Plan Activo' : 'Elegir Plan Pro VIP'}
                  </button>
                </div>
              </div>

              {/* CONEXIÓN DE DOMINIO PROPIO (DISPONIBLE PARA PLAN STARTER Y PRO) */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <Globe size={22} color={primaryColor} />
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Conexión de Dominio Propio (.com, .co, .shop)
                  </h3>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '6px' }}>
                    Disponible en Plan Starter & Pro
                  </span>
                </div>
                <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0 0 18px', maxWidth: '700px' }}>
                  Conecta tu propio nombre de dominio para que tus clientes entren directamente a <strong>www.mitienda.com</strong> manteniendo la infraestructura ultrarrápida de Zeply.
                </p>

                <form onSubmit={handleSaveCustomDomain} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
                  <input
                    type="text"
                    placeholder="ej. auramodacolombia.com o mitienda.co"
                    value={customDomainInput}
                    onChange={(e) => setCustomDomainInput(e.target.value)}
                    style={{ flex: '1 1 300px', padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                  />
                  <button
                    type="submit"
                    style={{ padding: '11px 22px', borderRadius: '10px', backgroundColor: primaryColor, color: '#ffffff', fontWeight: 800, border: 'none', cursor: 'pointer' }}
                  >
                    Vincular Dominio
                  </button>
                </form>

                {customDomainSaved && (
                  <div style={{ padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '12px', border: '1px solid #bbf7d0', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <CheckCircle size={16} color="#16a34a" />
                      <strong style={{ fontSize: '0.9rem', color: '#166534' }}>Dominio en Proceso de Enlace: www.{customDomainSaved}</strong>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#15803d', margin: 0 }}>
                      Apunta tu CNAME o registro A en tu proveedor (GoDaddy, Namecheap o DonDominio) a <strong>cname.zeply.co</strong>. La activación tarda entre 1 y 24 horas.
                    </p>
                  </div>
                )}

                <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', marginBottom: '8px' }}>
                    Instrucciones de Configuración DNS:
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', fontSize: '0.8rem', color: '#475569' }}>
                    <div><strong>Tipo:</strong> CNAME</div>
                    <div><strong>Host / Nombre:</strong> www</div>
                    <div><strong>Valor / Destino:</strong> cname.zeply.co</div>
                    <div><strong>TTL:</strong> Automático / 3600</div>
                  </div>
                </div>
              </div>

              {/* SECCIÓN EDUCATIVA: CONSEJOS DE MARKETING & ESCALAMIENTO POR WHATSAPP */}
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', marginBottom: '16px' }}>
                  🚀 Estrategias para Escalar Ventas por WhatsApp en Colombia
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                  <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>📢</div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
                      Campañas Meta Ads Directo a Catálogo
                    </h4>
                    <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                      Crea anuncios en Instagram con el enlace directo a tu tienda Zeply. El cliente arma su carrito sin distracciones y te llega la orden lista con el total liquidado.
                    </p>
                  </div>

                  <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>📦</div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
                      Empaques Inteligentes con Código QR
                    </h4>
                    <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                      Descarga tu QR en alta resolución e imprímelo en tus bolsas, cajas y tarjetas de agradecimiento. Facilita la recompra inmediata de tus clientes habituales.
                    </p>
                  </div>

                  <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>📖</div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
                      Lanzamientos Quincenales con la Revista 3D
                    </h4>
                    <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                      Envía el enlace de tu Revista Flipbook los días 15 y 30 a tus listas de difusión. La experiencia visual de pasar hojas genera un 40% más de interacción.
                    </p>
                  </div>
                </div>
              </div>

              {/* SECCIÓN PREGUNTAS FRECUENTES (FAQ) */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', marginBottom: '16px' }}>
                  ❓ Preguntas Frecuentes sobre Facturación & Planes
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #f1f5f9' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0b1528', marginBottom: '4px' }}>
                      ¿Zeply cobra comisiones por venta?
                    </div>
                    <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
                      No. En Zeply cobras el 100% de tus ventas directamente en tu cuenta de banco o por contraentrega. No cobramos comisiones por transacción.
                    </p>
                  </div>

                  <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #f1f5f9' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0b1528', marginBottom: '4px' }}>
                      ¿Puedo cambiar de plan o cancelar en cualquier momento?
                    </div>
                    <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
                      Sí, puedes subir o bajar de plan en cualquier momento sin penalizaciones ni cláusulas de permanencia.
                    </p>
                  </div>

                  <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #f1f5f9' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0b1528', marginBottom: '4px' }}>
                      ¿Cómo funciona el soporte prioritario?
                    </div>
                    <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
                      En los planes Starter y Pro tienes un canal VIP de WhatsApp con asesores especializados de Zeply que te ayudan a configurar tu dominio, banners y productos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO NUEVO: TIEMPO REAL & VISITAS (ESTILO EXACTO TIENDANUBE) */}
          {/* ============================================================== */}
          {activeTab === 'analytics' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#16a34a', boxShadow: '0 0 10px #16a34a' }} />
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                      Tiempo real
                    </h2>
                  </div>
                  <p style={{ fontSize: '0.86rem', color: '#64748b', margin: 0 }}>
                    Actividad de compradores en vivo en tu catálogo en los últimos 5 minutos
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '8px 16px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 800, color: '#166534' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#16a34a' }} />
                  <span>18 Compradores Activos Ahora</span>
                </div>
              </div>

              {/* Grid 1: Comportamiento en los últimos 5 min y Visitantes Activos */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px', marginBottom: '24px' }}>
                {/* Tarjeta 1: Comportamiento */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                  <h3 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#1e293b', marginBottom: '16px' }}>
                    Comportamiento de los visitantes (Últimos 5 min)
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { min: 'Hace 1 min', visits: 18, pct: 100 },
                      { min: 'Hace 2 min', visits: 14, pct: 78 },
                      { min: 'Hace 3 min', visits: 11, pct: 61 },
                      { min: 'Hace 4 min', visits: 8, pct: 44 },
                      { min: 'Hace 5 min', visits: 12, pct: 67 },
                    ].map((row, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '0.78rem', color: '#64748b', width: '70px', flexShrink: 0 }}>{row.min}</span>
                        <div style={{ flex: 1, height: '14px', backgroundColor: '#eff6ff', borderRadius: '999px', overflow: 'hidden' }}>
                          <div style={{ width: `${row.pct}%`, height: '100%', backgroundColor: '#0050f0', borderRadius: '999px' }} />
                        </div>
                        <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0b1528', width: '40px', textAlign: 'right' }}>
                          {row.visits}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tarjeta 2: Métricas de Tráfico en Vivo */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                  <h3 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#1e293b', marginBottom: '16px' }}>
                    Resumen de Sesiones en Vivo
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'block', marginBottom: '4px' }}>Viendo Catálogo</span>
                      <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0050f0' }}>12</span>
                      <span style={{ fontSize: '0.7rem', color: '#16a34a', display: 'block', marginTop: '2px', fontWeight: 700 }}>Explorando productos</span>
                    </div>

                    <div style={{ backgroundColor: '#f0fdf4', padding: '16px', borderRadius: '14px', border: '1px solid #bbf7d0' }}>
                      <span style={{ fontSize: '0.75rem', color: '#166534', display: 'block', marginBottom: '4px' }}>En Carrito / WhatsApp</span>
                      <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#16a34a' }}>6</span>
                      <span style={{ fontSize: '0.7rem', color: '#15803d', display: 'block', marginTop: '2px', fontWeight: 700 }}>A punto de confirmar</span>
                    </div>

                    <div style={{ backgroundColor: '#fff7ed', padding: '16px', borderRadius: '14px', border: '1px solid #fed7aa' }}>
                      <span style={{ fontSize: '0.75rem', color: '#9a3412', display: 'block', marginBottom: '4px' }}>Desde Celulares</span>
                      <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#ea580c' }}>88%</span>
                      <span style={{ fontSize: '0.7rem', color: '#c2410c', display: 'block', marginTop: '2px', fontWeight: 700 }}>Tráfico móvil prioritario</span>
                    </div>

                    <div style={{ backgroundColor: '#faf5ff', padding: '16px', borderRadius: '14px', border: '1px solid #e9d5ff' }}>
                      <span style={{ fontSize: '0.75rem', color: '#6b21a8', display: 'block', marginBottom: '4px' }}>Canal Principal</span>
                      <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#7c3aed' }}>WhatsApp</span>
                      <span style={{ fontSize: '0.7rem', color: '#7e22ce', display: 'block', marginTop: '2px', fontWeight: 700 }}>52% de compradores</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sección 2: Acumulado de hoy (Distribución de accesos y Canales) */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '26px', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', marginBottom: '16px' }}>
                  Acumulado de hoy • Visitantes y Canales de Venta
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                  {/* Canales de origen */}
                  <div>
                    <h4 style={{ fontSize: '0.84rem', fontWeight: 800, color: '#475569', marginBottom: '12px' }}>
                      VISITANTES POR ORIGEN (CANALES)
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { name: 'WhatsApp Directo / Enlaces en Chat', visits: '158 visitas', pct: 52, color: '#16a34a' },
                        { name: 'Instagram Bio & Stories', visits: '86 visitas', pct: 28, color: '#ec4899' },
                        { name: 'TikTok Ads / Reels', visits: '44 visitas', pct: 14, color: '#0b1528' },
                        { name: 'Búsqueda Directa / Dominio', visits: '18 visitas', pct: 6, color: '#0050f0' },
                      ].map((c, i) => (
                        <div key={i}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '4px' }}>
                            <span style={{ color: '#1e293b' }}>{c.name}</span>
                            <span style={{ color: c.color }}>{c.visits} ({c.pct}%)</span>
                          </div>
                          <div style={{ height: '8px', backgroundColor: '#f1f5f9', borderRadius: '999px', overflow: 'hidden' }}>
                            <div style={{ width: `${c.pct}%`, height: '100%', backgroundColor: c.color, borderRadius: '999px' }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Top productos en tiempo real */}
                  <div>
                    <h4 style={{ fontSize: '0.84rem', fontWeight: 800, color: '#475569', marginBottom: '12px' }}>
                      TOP PRODUCTOS MÁS VISTOS HOY EN CATÁLOGO
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {products.slice(0, 4).map((p, idx) => (
                        <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderRadius: '10px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontWeight: 900, color: '#94a3b8', fontSize: '0.82rem' }}>#{idx + 1}</span>
                            <div>
                              <div style={{ fontWeight: 800, fontSize: '0.82rem', color: '#0b1528' }}>{p.name}</div>
                              <div style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 700 }}>${Number(p.price || 0).toLocaleString('es-CO')} COP</div>
                            </div>
                          </div>
                          <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0050f0', backgroundColor: '#eff6ff', padding: '3px 8px', borderRadius: '6px' }}>
                            {48 - idx * 11} visitas
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO NUEVO: TEMAS & DISEÑOS (ESTILO EXACTO TIENDANUBE)       */}
          {/* ============================================================== */}
          {activeTab === 'themes' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
                    Escoge tu Diseño & Plantilla
                  </h2>
                  <p style={{ fontSize: '0.86rem', color: '#64748b', margin: 0 }}>
                    Plantillas profesionales optimizadas para alta conversión móvil y ventas fluidas por WhatsApp.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => window.open(`/tienda/${store?.slug}`, '_blank')}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px', borderRadius: '999px', backgroundColor: '#0050f0', color: '#ffffff', fontWeight: 800, fontSize: '0.84rem', border: 'none', cursor: 'pointer', boxShadow: '0 4px 14px rgba(0, 80, 240, 0.3)' }}
                >
                  <Eye size={16} />
                  <span>Ver Tienda Pública</span>
                </button>
              </div>

              {/* Grid de Temas Inspirado en Tiendanube */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                {[
                  {
                    id: 'clothing-and-shoes',
                    name: 'Urbano (Ropa, Sneakers & Streetwear)',
                    niche: 'Moda Urbana, Sneakers & Streetwear',
                    tag: '🔥 Nueva Landing Especializada',
                    plan: 'STARTER',
                    color: '#0f172a',
                    img: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700&auto=format&fit=crop&q=80',
                    desc: 'Landing independiente en React + Tailwind con banners de ofertas (2x1, -40%, envío gratis), catálogo con filtros de tallas (EUR/letras) y checkout optimizado.',
                  },
                  {
                    id: 'fragrance-noir',
                    name: 'Fragrance Lux Noir (Perfumería Cinematográfica)',
                    niche: 'Alta Perfumería, Árabes & Fragancias de Nicho',
                    tag: '✨ Humo WebGL 3D & CMS Total',
                    plan: 'STARTER',
                    color: '#c69238',
                    img: '/assets/fragrance-noir/hero-bleu.jpg',
                    desc: 'Hero oscuro con humo animado WebGL en piedra volcánica, rotación cada 60s, categorías con paginación c/12, login de clientes y páginas legales editables.',
                  },
                  {
                    id: 'fragrance-luxury',
                    name: 'Fragrance Lux Editorial (Tema Claro)',
                    niche: 'Alta Perfumería & Fragancias Clásicas',
                    tag: '✨ Edición Clara Premium',
                    plan: 'STARTER',
                    color: '#b45309',
                    img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&auto=format&fit=crop&q=80',
                    desc: 'Estética editorial clara estilo boutique francesa con carruseles, pirámide olfativa y checkout optimizado.',
                  },
                  {
                    id: 'jewelry-luxury',
                    name: 'Aura Luxe (Joyería Fina, Oro 18K & Relojes)',
                    niche: 'Alta Joyería, Oro Laminado & Relojería',
                    tag: '💎 Nueva Landing Especializada',
                    plan: 'STARTER',
                    color: '#d4af37',
                    img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700&auto=format&fit=crop&q=80',
                    desc: 'Landing extendida de lujo en obsidiana y oro champagne con marquee dinámico, carrusel macro, banners asimétricos, selector de material (amarillo/blanco/rosado), ofertas flash y checkout 2 pasos.',
                  },
                  {
                    id: 'toluca-electronics',
                    name: 'Toluca (Electrónica & Mega Menú)',
                    niche: 'Tecnología, Audio & Gadgets',
                    tag: 'Incluido Starter',
                    plan: 'STARTER',
                    color: '#0050f0',
                    img: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=700&auto=format&fit=crop&q=80',
                    desc: 'Incluye Mega Menú horizontal desplegable por categorías (tecnología, sonido, accesorios, periféricos).',
                  },
                  {
                    id: 'baires-jewelry',
                    name: 'Baires (Joyería Fina & Relojes)',
                    niche: 'Joyería de Lujo & Alta Relojería',
                    tag: 'Incluido Starter',
                    plan: 'STARTER',
                    color: '#d97706',
                    img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700&auto=format&fit=crop&q=80',
                    desc: 'Tonos dorados y negros con tarjetas elegantes para resaltar joyas, gemas y relojes de alta gama.',
                  },
                  {
                    id: 'elixir-perfume',
                    name: 'Élixir París (Alta Perfumería)',
                    niche: 'Perfumería, Fragancias & Esencias',
                    tag: 'Plan Pro / Premium',
                    plan: 'PRO',
                    color: '#831843',
                    img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&auto=format&fit=crop&q=80',
                    desc: 'Diseño sensorial estilo boutique parisina con pirámides olfativas y presentación de lujo.',
                  },
                  {
                    id: 'atlantico-moda',
                    name: 'Atlántico (Indumentaria & Boutique)',
                    niche: 'Moda, Ropa & Streetwear',
                    tag: 'Incluido Starter',
                    plan: 'STARTER',
                    color: '#db2777',
                    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&auto=format&fit=crop&q=80',
                    desc: 'Fotografía amplia estilo editorial, selector de tallas y colores visual y botón directo de compra por WhatsApp.',
                  },
                  {
                    id: 'ipanema-sports',
                    name: 'Ipanema (Ropa Deportiva & Calzado)',
                    niche: 'Sneakers, Calzado & Fitness',
                    tag: 'Plan Pro / Premium',
                    plan: 'PRO',
                    color: '#059669',
                    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=80',
                    desc: 'Diseño enérgico con llamadas a la acción en alto contraste, badges de descuentos y envío rápido garantizado.',
                  },
                  {
                    id: 'recife-deco',
                    name: 'Recife (Deco & Hogar)',
                    niche: 'Muebles, Plantas & Decoración',
                    tag: 'Plan Pro / Premium',
                    plan: 'PRO',
                    color: '#1b4332',
                    img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&auto=format&fit=crop&q=80',
                    desc: 'Paleta orgánica minimalista, tipografía refinada y visualizador de ambientes para el hogar.',
                  },
                ].map((thm) => {
                  const isCurrent = selectedTheme === thm.id;
                  return (
                    <div
                      key={thm.id}
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '20px',
                        border: isCurrent ? `3px solid ${thm.color}` : '1px solid #e2e8f0',
                        overflow: 'hidden',
                        boxShadow: isCurrent ? '0 12px 30px rgba(0, 80, 240, 0.15)' : '0 4px 12px rgba(0,0,0,0.03)',
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {/* Imagen Preview */}
                      <div style={{ height: '220px', position: 'relative', overflow: 'hidden', backgroundColor: '#f1f5f9' }}>
                        <img
                          src={thm.img}
                          alt={thm.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <span
                          style={{
                            position: 'absolute',
                            top: '12px',
                            left: '12px',
                            backgroundColor: 'rgba(15, 23, 42, 0.85)',
                            color: '#ffffff',
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            padding: '3px 8px',
                            borderRadius: '6px',
                          }}
                        >
                          {thm.tag}
                        </span>

                        {isCurrent && (
                          <span
                            style={{
                              position: 'absolute',
                              top: '12px',
                              right: '12px',
                              backgroundColor: '#16a34a',
                              color: '#ffffff',
                              fontSize: '0.72rem',
                              fontWeight: 900,
                              padding: '3px 10px',
                              borderRadius: '999px',
                              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                            }}
                          >
                            ✓ DISEÑO ACTUAL
                          </span>
                        )}
                      </div>

                      {/* Info del Tema */}
                      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                              {thm.name}
                            </h3>
                          </div>
                          <div style={{ fontSize: '0.78rem', color: thm.color, fontWeight: 800, marginBottom: '8px' }}>
                            {thm.niche}
                          </div>
                          <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 16px', lineHeight: 1.5 }}>
                            {thm.desc}
                          </p>
                        </div>

                        {/* Botones de Acción: Ver Demo en Vivo + Aplicar Tema */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '8px' }}>
                          <button
                            type="button"
                            onClick={() => {
                              const targetSlug = store?.slug || 'tienda-demo';
                              if (thm.id === 'clothing-and-shoes') {
                                window.open('/plantillas/ropa-calzado', '_blank');
                              } else if (thm.id === 'jewelry-luxury' || thm.id === 'baires-jewelry') {
                                window.open('/plantillas/joyeria', '_blank');
                              } else if (thm.id === 'fragrance-noir') {
                                window.open('/plantillas/perfumes-noir', '_blank');
                              } else if (thm.id === 'fragrance-luxury') {
                                window.open('/plantillas/perfumes', '_blank');
                              } else {
                                window.open(`/tienda/${targetSlug}?theme=${thm.id}&demo=true`, '_blank');
                              }
                            }}
                            style={{
                              padding: '10px 8px',
                              borderRadius: '12px',
                              backgroundColor: '#ffffff',
                              color: '#0f172a',
                              border: '1.5px solid #cbd5e1',
                              fontWeight: 800,
                              fontSize: '0.8rem',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '4px',
                              transition: 'all 0.2s',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
                          >
                            <span>👁️ Ver Demo</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              const targetSlug = store?.slug || 'tienda-demo';
                              setSelectedTheme(thm.id);
                              localStorage.setItem(`zeply_theme_${targetSlug}`, thm.id);
                              setPrimaryColor(thm.color);
                              setBrandColors({ ...brandColors, primary: thm.color, cartButton: thm.color, addToCart: thm.color });
                              localStorage.setItem(`zeply_store_colors_${targetSlug}`, JSON.stringify({ ...brandColors, primary: thm.color }));
                              confetti({ particleCount: 60, spread: 60 });
                              showToast(`✓ Tema ${thm.name} aplicado a tu tienda con éxito.`);
                            }}
                            style={{
                              padding: '10px 8px',
                              borderRadius: '12px',
                              backgroundColor: isCurrent ? '#16a34a' : thm.color,
                              color: '#ffffff',
                              fontWeight: 800,
                              fontSize: '0.8rem',
                              border: 'none',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '4px',
                            }}
                          >
                            {isCurrent ? '✓ Activo' : '⚡ Usar Tema'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Panel de Personalización y Administrador de Secciones del Tema Activo */}
              {selectedTheme && (
                <div style={{ marginTop: '32px', padding: '28px', backgroundColor: '#ffffff', borderRadius: '24px', border: '1.5px solid #0f172a', boxShadow: '0 12px 40px rgba(15, 23, 42, 0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px', borderBottom: '1px solid #e2e8f0', paddingBottom: '20px' }}>
                    <div>
                      <span style={{ fontSize: '0.72rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#e11d48', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                        <span>⚡</span>
                        <span>
                          Tema Seleccionado • {
                            selectedTheme === 'clothing-and-shoes' ? 'Urbano (Ropa, Sneakers & Streetwear)' :
                            selectedTheme === 'fragrance-noir' ? 'Fragrance Lux Noir (Perfumería Cinematográfica)' :
                            selectedTheme === 'fragrance-luxury' ? 'Fragrance Lux Editorial (Perfumería Clara)' :
                            selectedTheme === 'toluca-electronics' ? 'Toluca (Electrónica & Mega Menú)' :
                            selectedTheme === 'baires-jewelry' ? 'Baires (Joyería Fina & Relojes)' :
                            selectedTheme === 'elixir-perfume' ? 'Élixir París (Alta Perfumería)' :
                            selectedTheme === 'atlantico-moda' ? 'Atlántico (Indumentaria & Boutique)' :
                            selectedTheme === 'ipanema-sports' ? 'Ipanema (Ropa Deportiva & Calzado)' :
                            'Recife (Deco & Hogar)'
                          }
                        </span>
                      </span>
                      <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                        Administrador de Secciones, Ofertas & Moneda
                      </h3>
                      <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '4px 0 0' }}>
                        Modifica los títulos, textos de las zonas promocionales (2x1, -40%, Envíos), contador de oferta y la moneda de tu tienda en tiempo real.
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        type="button"
                        onClick={() => {
                          const targetSlug = store?.slug || 'tienda-demo';
                          if (selectedTheme === 'clothing-and-shoes') {
                            window.open('/plantillas/ropa-calzado', '_blank');
                          } else if (selectedTheme === 'jewelry-luxury' || selectedTheme === 'baires-jewelry') {
                            window.open('/plantillas/joyeria', '_blank');
                          } else {
                            window.open(`/tienda/${targetSlug}?theme=${selectedTheme}`, '_blank');
                          }
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '10px 16px',
                          borderRadius: '12px',
                          backgroundColor: '#ffffff',
                          color: '#0f172a',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          border: '1.5px solid #cbd5e1',
                          cursor: 'pointer',
                        }}
                      >
                        <Eye size={15} />
                        <span>Ver Mi Tienda</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleSaveClothingConfig}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '10px 22px',
                          borderRadius: '12px',
                          backgroundColor: '#16a34a',
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.84rem',
                          border: 'none',
                          cursor: 'pointer',
                          boxShadow: '0 4px 14px rgba(22, 163, 74, 0.3)',
                        }}
                      >
                        <span>💾 Guardar Cambios</span>
                      </button>
                    </div>
                  </div>

                  {/* Fila 1: Moneda, Colores y Shopify */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px', marginBottom: '28px' }}>
                    {/* Selector de Moneda */}
                    <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#334155', marginBottom: '6px' }}>
                        💰 Moneda de la Tienda:
                      </label>
                      <select
                        value={clothingCustomConfig.currency}
                        onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, currency: e.target.value })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem', fontWeight: 800, color: '#0f172a', backgroundColor: '#ffffff', cursor: 'pointer' }}
                      >
                        <option value="COP">COP ($ Pesos Colombianos)</option>
                        <option value="MXN">MXN ($ Pesos Mexicanos)</option>
                        <option value="USD">USD ($ Dólares Americanos)</option>
                        <option value="EUR">EUR (€ Euros)</option>
                        <option value="CLP">CLP ($ Pesos Chilenos)</option>
                        <option value="PEN">PEN (S/ Soles Peruanos)</option>
                        <option value="ARS">ARS ($ Pesos Argentinos)</option>
                      </select>
                      <span style={{ fontSize: '0.72rem', color: '#64748b', display: 'block', marginTop: '4px' }}>
                        Detectada al registrarte. Puedes cambiarla en cualquier momento.
                      </span>
                    </div>

                    {/* Color Primario */}
                    <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#334155', marginBottom: '6px' }}>
                        🎨 Color de Marca (Header & Títulos):
                      </label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input
                          type="color"
                          value={primaryColor}
                          onChange={(e) => {
                            setPrimaryColor(e.target.value);
                            setBrandColors({ ...brandColors, primary: e.target.value });
                            localStorage.setItem(`zeply_store_colors_${store?.slug}`, JSON.stringify({ ...brandColors, primary: e.target.value }));
                          }}
                          style={{ width: '42px', height: '42px', borderRadius: '12px', border: '1px solid #cbd5e1', cursor: 'pointer', padding: '2px' }}
                        />
                        <span style={{ fontFamily: 'monospace', fontWeight: 800, color: '#0f172a', fontSize: '0.9rem' }}>
                          {primaryColor}
                        </span>
                      </div>
                    </div>

                    {/* Conexión de Checkout Externo */}
                    <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#334155', marginBottom: '6px' }}>
                        💳 Pasarela o URL de Checkout (Opcional):
                      </label>
                      <input
                        type="text"
                        placeholder="checkout.tutienda.com o URL de pasarela externa"
                        value={store?.shopify_domain || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setStore({ ...store, shopify_domain: val });
                          localStorage.setItem(`zeply_shopify_domain_${store?.slug}`, val);
                        }}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem', fontWeight: 600, color: '#0f172a', boxSizing: 'border-box' }}
                      />
                    </div>

                    {/* Regla de Envío Gratis por Monto Mínimo */}
                    <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: '#ecfdf5', border: '1.5px solid #a7f3d0' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#065f46', marginBottom: '6px' }}>
                        🚚 Monto Mínimo para Envío Gratis ({clothingCustomConfig.currency}):
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="5000"
                        value={clothingCustomConfig.freeShippingThreshold || 150000}
                        onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, freeShippingThreshold: Number(e.target.value) })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #10b981', fontSize: '0.9rem', fontWeight: 800, color: '#065f46', boxSizing: 'border-box' }}
                        placeholder="150000"
                      />
                      <span style={{ fontSize: '0.72rem', color: '#047857', display: 'block', marginTop: '4px' }}>
                        Al superar este valor en la bolsa, el carrito aplica Envío Gratis automáticamente.
                      </span>
                    </div>

                    {/* Tiempo del Contador de Oferta */}
                    <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: '#fff1f2', border: '1.5px solid #fecdd3' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#9f1239', marginBottom: '6px' }}>
                        ⏱️ Duración del Contador de Oferta (Horas):
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="72"
                        value={clothingCustomConfig.promoTimerHours || 4}
                        onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, promoTimerHours: Number(e.target.value) })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #e11d48', fontSize: '0.9rem', fontWeight: 800, color: '#9f1239', boxSizing: 'border-box' }}
                        placeholder="4"
                      />
                      <span style={{ fontSize: '0.72rem', color: '#9f1239', display: 'block', marginTop: '4px' }}>
                        Tiempo de urgencia en la ficha de producto antes de volver al precio regular.
                      </span>
                    </div>
                  </div>

                  {/* Fila 2: Barra de Anuncio Superior */}
                  <div style={{ padding: '18px', borderRadius: '16px', backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0', marginBottom: '28px' }}>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                      📢 Texto de la Barra Superior de Anuncios:
                    </label>
                    <input
                      type="text"
                      value={clothingCustomConfig.announcementText}
                      onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, announcementText: e.target.value })}
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem', fontWeight: 600, color: '#0f172a', boxSizing: 'border-box' }}
                      placeholder="Ej: ⚡ OFERTA DE TEMPORADA: Hasta 40% OFF en Calzado y 2x1 en Ropa Seleccionada • Envío Gratis > $150.000 COP"
                    />
                  </div>

                  {/* Si el tema seleccionado es Urbano (Ropa & Sneakers): Editor Completo de Secciones */}
                  {selectedTheme === 'clothing-and-shoes' ? (
                    <>
                      {/* 1. Editor del Hero Banner Principal (Carrusel de Sneakers & Moda) */}
                      <div style={{ marginBottom: '28px', padding: '24px', borderRadius: '20px', backgroundColor: '#f8fafc', border: '1.5px solid #cbd5e1' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 900, backgroundColor: '#0f172a', color: '#ffffff', padding: '4px 10px', borderRadius: '8px' }}>
                            HERO PRINCIPAL
                          </span>
                          <strong style={{ fontSize: '1rem', color: '#0f172a' }}>Banner Principal & Carrusel de Sneakers</strong>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                          <div>
                            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>
                              Título Principal del Banner:
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.hero_title}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, hero_title: e.target.value })}
                              style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem', fontWeight: 700, color: '#0f172a', boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>
                              Subtítulo / Texto Descriptivo:
                            </label>
                            <textarea
                              rows={2}
                              value={clothingCustomConfig.hero_subtitle}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, hero_subtitle: e.target.value })}
                              style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.82rem', resize: 'none', color: '#0f172a', boxSizing: 'border-box' }}
                            />
                          </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                          <div>
                            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>
                              Texto Botón 1 (Catálogo):
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.hero_cta_explore}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, hero_cta_explore: e.target.value })}
                              style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem', fontWeight: 700, boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>
                              Texto Botón 2 (Promo 2x1):
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.hero_cta_promo}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, hero_cta_promo: e.target.value })}
                              style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem', fontWeight: 700, boxSizing: 'border-box' }}
                            />
                          </div>
                        </div>

                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>
                            👟 Imágenes del Carrusel de Calzado (Una URL por línea - 2, 4 o hasta 6 imágenes según tu plan):
                          </label>
                          <textarea
                            rows={3}
                            value={clothingCustomConfig.hero_images}
                            onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, hero_images: e.target.value })}
                            placeholder="https://images.unsplash.com/...&#10;https://images.unsplash.com/..."
                            style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.78rem', fontFamily: 'monospace', color: '#0f172a', boxSizing: 'border-box' }}
                          />
                          <span style={{ fontSize: '0.72rem', color: '#64748b', display: 'block', marginTop: '4px' }}>
                            El carrusel rota automáticamente y permite a los compradores deslizar entre los modelos destacados.
                          </span>
                        </div>
                      </div>

                      {/* 2. Editor de las 3 Secciones de Oferta Clave (2x1, -40%, Envíos) */}
                      <h4 style={{ fontSize: '1rem', fontWeight: 900, color: '#0b1528', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>🔥</span>
                        <span>Editor de Secciones Promocionales (Banners Home & Filtros):</span>
                      </h4>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px', marginBottom: '28px' }}>
                        {/* Sección 1: Zona 2x1 */}
                        <div style={{ padding: '20px', borderRadius: '18px', backgroundColor: '#fff1f2', border: '1.5px solid #fecdd3', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '0.68rem', fontWeight: 900, backgroundColor: '#e11d48', color: '#ffffff', padding: '3px 8px', borderRadius: '6px' }}>
                              SECCIÓN 1
                            </span>
                            <strong style={{ fontSize: '0.9rem', color: '#9f1239' }}>Zona 2x1 Flash</strong>
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#9f1239', display: 'block', marginBottom: '3px' }}>
                              Título del Banner:
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.banner2x1_title}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, banner2x1_title: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #f43f5e', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#9f1239', display: 'block', marginBottom: '3px' }}>
                              Descripción / Promoción:
                            </label>
                            <textarea
                              rows={2}
                              value={clothingCustomConfig.banner2x1_desc}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, banner2x1_desc: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #f43f5e', fontSize: '0.8rem', resize: 'none', boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#9f1239', display: 'block', marginBottom: '3px' }}>
                              Texto del Botón CTA:
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.banner2x1_cta}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, banner2x1_cta: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #f43f5e', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                            />
                          </div>
                        </div>

                        {/* Sección 2: Zona Liquidación -40% */}
                        <div style={{ padding: '20px', borderRadius: '18px', backgroundColor: '#f8fafc', border: '1.5px solid #cbd5e1', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '0.68rem', fontWeight: 900, backgroundColor: '#0f172a', color: '#fbbf24', padding: '3px 8px', borderRadius: '6px' }}>
                              SECCIÓN 2
                            </span>
                            <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>Zona Liquidación -40%</strong>
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                              Título del Banner:
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.banner40_title}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, banner40_title: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #94a3b8', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                              Descripción / Promoción:
                            </label>
                            <textarea
                              rows={2}
                              value={clothingCustomConfig.banner40_desc}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, banner40_desc: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #94a3b8', fontSize: '0.8rem', resize: 'none', boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                              Texto del Botón CTA:
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.banner40_cta}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, banner40_cta: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #94a3b8', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                            />
                          </div>
                        </div>

                        {/* Sección 3: Zona Envío Gratis */}
                        <div style={{ padding: '20px', borderRadius: '18px', backgroundColor: '#ecfdf5', border: '1.5px solid #a7f3d0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '0.68rem', fontWeight: 900, backgroundColor: '#059669', color: '#ffffff', padding: '3px 8px', borderRadius: '6px' }}>
                              SECCIÓN 3
                            </span>
                            <strong style={{ fontSize: '0.9rem', color: '#065f46' }}>Zona Envío Gratis</strong>
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#065f46', display: 'block', marginBottom: '3px' }}>
                              Título del Banner:
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.bannerFree_title}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, bannerFree_title: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #10b981', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#065f46', display: 'block', marginBottom: '3px' }}>
                              Descripción / Promoción:
                            </label>
                            <textarea
                              rows={2}
                              value={clothingCustomConfig.bannerFree_desc}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, bannerFree_desc: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #10b981', fontSize: '0.8rem', resize: 'none', boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#065f46', display: 'block', marginBottom: '3px' }}>
                              Texto del Botón CTA:
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.bannerFree_cta}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, bannerFree_cta: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #10b981', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* 3. Editor de Especialidades de la Tienda (4 Categorías Rápidas) */}
                      <div style={{ marginBottom: '28px', padding: '24px', borderRadius: '20px', backgroundColor: '#f8fafc', border: '1.5px solid #cbd5e1' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 900, backgroundColor: '#2563eb', color: '#ffffff', padding: '4px 10px', borderRadius: '8px' }}>
                            CATEGORÍAS
                          </span>
                          <strong style={{ fontSize: '1rem', color: '#0f172a' }}>Especialidades de la Tienda (4 Categorías Rápidas)</strong>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                          <div style={{ padding: '14px', borderRadius: '14px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0' }}>
                            <strong style={{ fontSize: '0.8rem', color: '#0f172a', display: 'block', marginBottom: '8px' }}>Categoría 1: Calzado</strong>
                            <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Título:</label>
                            <input
                              type="text"
                              value={clothingCustomConfig.cat1_title}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, cat1_title: e.target.value })}
                              style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700, marginBottom: '8px', boxSizing: 'border-box' }}
                            />
                            <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>URL de Imagen:</label>
                            <input
                              type="text"
                              value={clothingCustomConfig.cat1_image}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, cat1_image: e.target.value })}
                              style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.74rem', boxSizing: 'border-box' }}
                            />
                          </div>

                          <div style={{ padding: '14px', borderRadius: '14px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0' }}>
                            <strong style={{ fontSize: '0.8rem', color: '#0f172a', display: 'block', marginBottom: '8px' }}>Categoría 2: Chaquetas</strong>
                            <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Título:</label>
                            <input
                              type="text"
                              value={clothingCustomConfig.cat2_title}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, cat2_title: e.target.value })}
                              style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700, marginBottom: '8px', boxSizing: 'border-box' }}
                            />
                            <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>URL de Imagen:</label>
                            <input
                              type="text"
                              value={clothingCustomConfig.cat2_image}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, cat2_image: e.target.value })}
                              style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.74rem', boxSizing: 'border-box' }}
                            />
                          </div>

                          <div style={{ padding: '14px', borderRadius: '14px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0' }}>
                            <strong style={{ fontSize: '0.8rem', color: '#0f172a', display: 'block', marginBottom: '8px' }}>Categoría 3: Camisetas</strong>
                            <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Título:</label>
                            <input
                              type="text"
                              value={clothingCustomConfig.cat3_title}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, cat3_title: e.target.value })}
                              style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700, marginBottom: '8px', boxSizing: 'border-box' }}
                            />
                            <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>URL de Imagen:</label>
                            <input
                              type="text"
                              value={clothingCustomConfig.cat3_image}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, cat3_image: e.target.value })}
                              style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.74rem', boxSizing: 'border-box' }}
                            />
                          </div>

                          <div style={{ padding: '14px', borderRadius: '14px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0' }}>
                            <strong style={{ fontSize: '0.8rem', color: '#0f172a', display: 'block', marginBottom: '8px' }}>Categoría 4: Pantalones</strong>
                            <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Título:</label>
                            <input
                              type="text"
                              value={clothingCustomConfig.cat4_title}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, cat4_title: e.target.value })}
                              style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700, marginBottom: '8px', boxSizing: 'border-box' }}
                            />
                            <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>URL de Imagen:</label>
                            <input
                              type="text"
                              value={clothingCustomConfig.cat4_image}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, cat4_image: e.target.value })}
                              style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.74rem', boxSizing: 'border-box' }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* 4. Editor de Banners Verticales Editoriales (2 Columnas) */}
                      <div style={{ marginBottom: '28px', padding: '24px', borderRadius: '20px', backgroundColor: '#f8fafc', border: '1.5px solid #cbd5e1' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 900, backgroundColor: '#7c3aed', color: '#ffffff', padding: '4px 10px', borderRadius: '8px' }}>
                            SHOWCASE VERTICAL
                          </span>
                          <strong style={{ fontSize: '1rem', color: '#0f172a' }}>Banners Verticales Editoriales (2 Columnas)</strong>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                          {/* Banner Vertical 1 */}
                          <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <strong style={{ fontSize: '0.88rem', color: '#0f172a' }}>Banner Vertical 1 (Calzado / Drop)</strong>
                            <div>
                              <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Etiqueta / Tag:</label>
                              <input
                                type="text"
                                value={clothingCustomConfig.vertical1_tag}
                                onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, vertical1_tag: e.target.value })}
                                style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', boxSizing: 'border-box' }}
                              />
                            </div>
                            <div>
                              <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Título:</label>
                              <input
                                type="text"
                                value={clothingCustomConfig.vertical1_title}
                                onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, vertical1_title: e.target.value })}
                                style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                              />
                            </div>
                            <div>
                              <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Descripción:</label>
                              <textarea
                                rows={2}
                                value={clothingCustomConfig.vertical1_desc}
                                onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, vertical1_desc: e.target.value })}
                                style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem', resize: 'none', boxSizing: 'border-box' }}
                              />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                              <div>
                                <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Texto Botón CTA:</label>
                                <input
                                  type="text"
                                  value={clothingCustomConfig.vertical1_cta}
                                  onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, vertical1_cta: e.target.value })}
                                  style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700, boxSizing: 'border-box' }}
                                />
                              </div>
                              <div>
                                <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>URL de Imagen:</label>
                                <input
                                  type="text"
                                  value={clothingCustomConfig.vertical1_image}
                                  onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, vertical1_image: e.target.value })}
                                  style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.75rem', boxSizing: 'border-box' }}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Banner Vertical 2 */}
                          <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <strong style={{ fontSize: '0.88rem', color: '#0f172a' }}>Banner Vertical 2 (Ropa / Chaquetas)</strong>
                            <div>
                              <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Etiqueta / Tag:</label>
                              <input
                                type="text"
                                value={clothingCustomConfig.vertical2_tag}
                                onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, vertical2_tag: e.target.value })}
                                style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', boxSizing: 'border-box' }}
                              />
                            </div>
                            <div>
                              <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Título:</label>
                              <input
                                type="text"
                                value={clothingCustomConfig.vertical2_title}
                                onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, vertical2_title: e.target.value })}
                                style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                              />
                            </div>
                            <div>
                              <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Descripción:</label>
                              <textarea
                                rows={2}
                                value={clothingCustomConfig.vertical2_desc}
                                onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, vertical2_desc: e.target.value })}
                                style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem', resize: 'none', boxSizing: 'border-box' }}
                              />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                              <div>
                                <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>Texto Botón CTA:</label>
                                <input
                                  type="text"
                                  value={clothingCustomConfig.vertical2_cta}
                                  onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, vertical2_cta: e.target.value })}
                                  style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700, boxSizing: 'border-box' }}
                                />
                              </div>
                              <div>
                                <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '2px' }}>URL de Imagen:</label>
                                <input
                                  type="text"
                                  value={clothingCustomConfig.vertical2_image}
                                  onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, vertical2_image: e.target.value })}
                                  style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.75rem', boxSizing: 'border-box' }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 5. Editor de Carrusel Lookbook / Outfit Urbano */}
                      <div style={{ marginBottom: '28px', padding: '24px', borderRadius: '20px', backgroundColor: '#f8fafc', border: '1.5px solid #cbd5e1' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 900, backgroundColor: '#059669', color: '#ffffff', padding: '4px 10px', borderRadius: '8px' }}>
                            LOOKBOOK
                          </span>
                          <strong style={{ fontSize: '1rem', color: '#0f172a' }}>Carrusel de Outfits Completos & Combos</strong>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                              Título del Look / Outfit:
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.lookbook_title}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, lookbook_title: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                              Prendas Incluidas / Subtítulo:
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.lookbook_subtitle}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, lookbook_subtitle: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                              Precio Combo ({clothingCustomConfig.currency}):
                            </label>
                            <input
                              type="number"
                              value={clothingCustomConfig.lookbook_price}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, lookbook_price: Number(e.target.value) })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', fontWeight: 800, boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                              URL de Imagen del Outfit:
                            </label>
                            <input
                              type="text"
                              value={clothingCustomConfig.lookbook_image}
                              onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, lookbook_image: e.target.value })}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.75rem', boxSizing: 'border-box' }}
                            />
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (selectedTheme === 'jewelry-luxury' || selectedTheme === 'baires-jewelry') ? (
                    <JewelryThemeCustomizer store={store} setStore={setStore} />
                  ) : (selectedTheme === 'fragrance-noir' || selectedTheme === 'fragrance-luxury' || selectedTheme === 'elixir-perfume') ? (
                    <FragranceNoirCustomizer store={store} setStore={setStore} />
                  ) : (
                    /* Editor para otros temas (Toluca, Élixir, Atlántico, Ipanema, Recife) */
                    <div style={{ marginBottom: '28px', padding: '24px', borderRadius: '20px', backgroundColor: '#f8fafc', border: '1.5px solid #cbd5e1' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 900, backgroundColor: '#0f172a', color: '#ffffff', padding: '4px 10px', borderRadius: '8px' }}>
                          BANNER DESTACADO
                        </span>
                        <strong style={{ fontSize: '1rem', color: '#0f172a' }}>Banner Editorial Intermedio del Tema Activo</strong>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                        <div>
                          <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                            Etiqueta Superior / Tag:
                          </label>
                          <input
                            type="text"
                            value={clothingCustomConfig.other_tag}
                            onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, other_tag: e.target.value })}
                            style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', boxSizing: 'border-box' }}
                          />
                        </div>

                        <div>
                          <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                            Título Principal:
                          </label>
                          <input
                            type="text"
                            value={clothingCustomConfig.other_title}
                            onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, other_title: e.target.value })}
                            style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                          />
                        </div>

                        <div>
                          <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                            Subtítulo / Texto:
                          </label>
                          <input
                            type="text"
                            value={clothingCustomConfig.other_subtitle}
                            onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, other_subtitle: e.target.value })}
                            style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', boxSizing: 'border-box' }}
                          />
                        </div>

                        <div>
                          <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                            Texto Botón CTA:
                          </label>
                          <input
                            type="text"
                            value={clothingCustomConfig.other_btnText}
                            onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, other_btnText: e.target.value })}
                            style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', fontWeight: 700, boxSizing: 'border-box' }}
                          />
                        </div>

                        <div style={{ gridColumn: '1 / -1' }}>
                          <label style={{ fontSize: '0.74rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '3px' }}>
                            URL de Imagen de Fondo / Destacada:
                          </label>
                          <input
                            type="text"
                            value={clothingCustomConfig.other_image}
                            onChange={(e) => setClothingCustomConfig({ ...clothingCustomConfig, other_image: e.target.value })}
                            style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', boxSizing: 'border-box' }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Botón de Guardado Final */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid #e2e8f0' }}>
                    <button
                      type="button"
                      onClick={handleSaveClothingConfig}
                      style={{
                        padding: '14px 32px',
                        borderRadius: '14px',
                        backgroundColor: '#0f172a',
                        color: '#ffffff',
                        fontWeight: 900,
                        fontSize: '0.92rem',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 6px 20px rgba(15, 23, 42, 0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <span>💾 Guardar Todos los Ajustes del Tema y Secciones</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO NUEVO: CUPONES Y DESCUENTOS (ESTILO EXACTO TIENDANUBE)  */}
          {/* ============================================================== */}
          {activeTab === 'coupons' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
                    Crea cupones para vender más y fidelizar clientes
                  </h2>
                  <p style={{ fontSize: '0.86rem', color: '#64748b', margin: 0 }}>
                    Ofrece descuentos porcentuales o montos fijos para fechas especiales, pautas o clientes VIP.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowNewCouponModal(true)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '11px 20px',
                    borderRadius: '999px',
                    backgroundColor: '#0050f0',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(0, 80, 240, 0.3)',
                  }}
                >
                  <Plus size={16} />
                  <span>+ Crear cupón</span>
                </button>
              </div>

              {/* Lista de Cupones */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
                {coupons.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '16px',
                      padding: '20px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#eff6ff', color: '#0050f0', padding: '4px 10px', borderRadius: '8px', fontWeight: 900, fontSize: '1rem', letterSpacing: '1px', marginBottom: '6px' }}>
                          <Tag size={15} />
                          <span>{c.code}</span>
                        </div>
                        <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0b1528' }}>
                          {c.type === 'percentage' && `${c.value}% de Descuento en Carrito`}
                          {c.type === 'fixed' && `$${Number(c.value).toLocaleString('es-CO')} COP de Descuento Directo`}
                          {c.type === 'free_shipping' && '¡Envío Gratis Total en Todo el Pedido!'}
                        </div>
                        {c.minPurchase > 0 && (
                          <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '2px' }}>
                            Aplica en compras superiores a ${Number(c.minPurchase).toLocaleString('es-CO')} COP
                          </div>
                        )}
                      </div>

                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: c.active ? '#166534' : '#64748b', backgroundColor: c.active ? '#dcfce7' : '#f1f5f9', padding: '3px 8px', borderRadius: '6px' }}>
                        {c.active ? 'Activo' : 'Pausado'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
                      <span style={{ fontSize: '0.76rem', color: '#64748b' }}>
                        🎯 Usado {c.uses || 0} veces en WhatsApp
                      </span>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = coupons.map((item) => item.id === c.id ? { ...item, active: !item.active } : item);
                            setCoupons(updated);
                            localStorage.setItem(`zeply_coupons_${store?.slug}`, JSON.stringify(updated));
                          }}
                          style={{ border: '1px solid #cbd5e1', backgroundColor: '#fff', padding: '5px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
                        >
                          {c.active ? 'Pausar' : 'Activar'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = coupons.filter((item) => item.id !== c.id);
                            setCoupons(updated);
                            localStorage.setItem(`zeply_coupons_${store?.slug}`, JSON.stringify(updated));
                          }}
                          style={{ border: 'none', backgroundColor: '#fee2e2', color: '#dc2626', padding: '5px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Modal Crear Cupón */}
              {showNewCouponModal && (
                <div
                  style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 140,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'rgba(15, 23, 42, 0.75)',
                    backdropFilter: 'blur(4px)',
                    padding: '20px',
                  }}
                  onClick={() => setShowNewCouponModal(false)}
                >
                  <div
                    style={{
                      width: '100%',
                      maxWidth: '440px',
                      backgroundColor: '#ffffff',
                      borderRadius: '20px',
                      padding: '24px',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                        Crear Nuevo Cupón
                      </h3>
                      <button onClick={() => setShowNewCouponModal(false)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}>
                        <X size={18} />
                      </button>
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newCouponForm.code) return;
                        const newC = {
                          id: `c-${Date.now()}`,
                          code: newCouponForm.code.toUpperCase().trim(),
                          type: newCouponForm.type,
                          value: Number(newCouponForm.value || 0),
                          minPurchase: Number(newCouponForm.minPurchase || 0),
                          active: true,
                          uses: 0,
                        };
                        const updated = [newC, ...coupons];
                        setCoupons(updated);
                        localStorage.setItem(`zeply_coupons_${store?.slug}`, JSON.stringify(updated));
                        setShowNewCouponModal(false);
                        setNewCouponForm({ code: '', type: 'percentage', value: 10, minPurchase: 0 });
                        showToast(`✓ Cupón ${newC.code} creado exitosamente.`);
                      }}
                      style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                    >
                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                          Código del Cupón (En mayúsculas) *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Ej: NAVIDAD20, BLACKFRIDAY, BIENVENIDO10"
                          value={newCouponForm.code}
                          onChange={(e) => setNewCouponForm({ ...newCouponForm, code: e.target.value.toUpperCase() })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', fontWeight: 800 }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                          Tipo de Beneficio *
                        </label>
                        <select
                          value={newCouponForm.type}
                          onChange={(e) => setNewCouponForm({ ...newCouponForm, type: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', backgroundColor: '#fff' }}
                        >
                          <option value="percentage">Porcentaje de Descuento (%)</option>
                          <option value="fixed">Monto Fijo en COP ($)</option>
                          <option value="free_shipping">Envío Gratis Total</option>
                        </select>
                      </div>

                      {newCouponForm.type !== 'free_shipping' && (
                        <div>
                          <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                            {newCouponForm.type === 'percentage' ? 'Porcentaje (%)' : 'Monto de Descuento ($ COP)'} *
                          </label>
                          <input
                            type="number"
                            required
                            min="1"
                            value={newCouponForm.value}
                            onChange={(e) => setNewCouponForm({ ...newCouponForm, value: e.target.value })}
                            style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                          />
                        </div>
                      )}

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                          Compra Mínima Requerida ($ COP)
                        </label>
                        <input
                          type="number"
                          placeholder="0 para sin mínimo"
                          value={newCouponForm.minPurchase}
                          onChange={(e) => setNewCouponForm({ ...newCouponForm, minPurchase: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                        />
                      </div>

                      <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                        <button
                          type="button"
                          onClick={() => setShowNewCouponModal(false)}
                          style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#64748b', fontWeight: 700, cursor: 'pointer' }}
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          style={{ flex: 1.5, padding: '10px', borderRadius: '8px', border: 'none', backgroundColor: '#0050f0', color: '#ffffff', fontWeight: 800, cursor: 'pointer' }}
                        >
                          Guardar Cupón
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* ============================================================== */}
      {/* MODAL 1: DETALLE INTELIGENTE DEL PEDIDO CRM EN 2 COLUMNAS      */}
      {/* ============================================================== */}
      {selectedOrderForModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
            backdropFilter: 'blur(4px)',
            padding: '16px',
          }}
          onClick={() => setSelectedOrderForModal(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '920px',
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '24px 28px',
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.3)',
              maxHeight: '94vh',
              overflowY: 'auto',
              borderTop: `6px solid ${primaryColor}`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header del Modal */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  Orden {selectedOrderForModal.order_number || `#ORD-${selectedOrderForModal.id}`}
                </h3>
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    padding: '3px 10px',
                    borderRadius: '999px',
                    backgroundColor: getStatusLabel(selectedOrderForModal.status).bg,
                    color: getStatusLabel(selectedOrderForModal.status).color,
                  }}
                >
                  {getStatusLabel(selectedOrderForModal.status).text}
                </span>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                  📅 {safeFormatDate(selectedOrderForModal.created_at)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrderForModal(null)}
                style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer', padding: '4px' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* CUERPO DEL MODAL DIVIDIDO EN 2 SECCIONES */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '22px' }}>
              
              {/* SECCIÓN 1 (IZQUIERDA): CLIENTE & DESPACHO ASIGNADO */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {/* Datos del Cliente & Dirección */}
                <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 900, color: primaryColor, textTransform: 'uppercase', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>👤</span>
                    <span>Información del Cliente & Entrega</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', fontSize: '0.84rem' }}>
                    <div>
                      <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block' }}>Nombre:</span>
                      <strong>{selectedOrderForModal.customer_name}</strong>
                    </div>
                    <div>
                      <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block' }}>WhatsApp:</span>
                      <a
                        href={`https://api.whatsapp.com/send?phone=${(selectedOrderForModal.customer_phone || '').replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#16a34a', fontWeight: 800, textDecoration: 'none' }}
                      >
                        +{selectedOrderForModal.customer_phone}
                      </a>
                    </div>
                    <div>
                      <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block' }}>Ciudad:</span>
                      <strong>{selectedOrderForModal.city || 'No especificada'}</strong>
                    </div>
                    <div>
                      <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block' }}>Barrio / Sector:</span>
                      <strong style={{ color: '#1d4ed8', backgroundColor: '#eff6ff', padding: '2px 8px', borderRadius: '6px' }}>
                        {selectedOrderForModal.barrio || 'No especificado'}
                      </strong>
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <span style={{ color: '#64748b', fontSize: '0.72rem', display: 'block' }}>Dirección de Entrega:</span>
                      <strong>{selectedOrderForModal.address || 'Entrega en local / Punto acordado'}</strong>
                    </div>
                    {selectedOrderForModal.notes && (
                      <div style={{ gridColumn: '1 / -1', backgroundColor: '#fef3c7', padding: '8px 12px', borderRadius: '8px', color: '#92400e', fontSize: '0.78rem' }}>
                        <strong>Notas del Cliente:</strong> {selectedOrderForModal.notes}
                      </div>
                    )}
                  </div>
                </div>

                {/* Despacho Asignado */}
                <div style={{ backgroundColor: '#f0fdfa', padding: '14px 16px', borderRadius: '16px', border: '1px solid #ccfbf1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <span style={{ fontSize: '0.72rem', color: '#0f766e', fontWeight: 800, textTransform: 'uppercase' }}>
                      🚚 Despacho Asignado
                    </span>
                    <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#115e59', marginTop: '2px' }}>
                      {selectedOrderForModal.carrier || 'Sin asignar'} • Guía: {selectedOrderForModal.tracking_number || 'Pendiente'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDispatchOrderModal(selectedOrderForModal);
                      setDispatchCarrier(selectedOrderForModal.carrier || 'Coordinadora');
                      setDispatchTrackingNumber(selectedOrderForModal.tracking_number || '');
                    }}
                    style={{ border: '1px solid #0d9488', backgroundColor: '#ffffff', color: '#0d9488', padding: '6px 12px', borderRadius: '8px', fontSize: '0.76rem', fontWeight: 800, cursor: 'pointer' }}
                  >
                    {selectedOrderForModal.carrier ? 'Cambiar Guía' : '+ Asignar Guía'}
                  </button>
                </div>
              </div>

              {/* SECCIÓN 2 (DERECHA): ARTÍCULOS & ACCIONES DE ORDEN */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 900, color: '#0b1528', textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>🛍️</span>
                    <span>Artículos del Pedido</span>
                  </div>
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '14px', overflow: 'hidden', marginBottom: '12px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.82rem' }}>
                      <thead style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.72rem' }}>
                        <tr>
                          <th style={{ padding: '8px 12px' }}>Producto</th>
                          <th style={{ padding: '8px 12px' }}>Cant</th>
                          <th style={{ padding: '8px 12px', textAlign: 'right' }}>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {safeGetOrderItems(selectedOrderForModal.items).map((it, idx) => (
                          <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                            <td style={{ padding: '8px 12px' }}>
                              <div style={{ fontWeight: 800, color: '#0b1528' }}>{it.product_name}</div>
                              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                                {it.size ? `Talla: ${it.size}` : ''} {it.color ? `• Color: ${it.color}` : ''}
                              </div>
                            </td>
                            <td style={{ padding: '8px 12px', fontWeight: 700 }}>{it.quantity || 1}</td>
                            <td style={{ padding: '8px 12px', textAlign: 'right', fontWeight: 800 }}>
                              ${Number((it.price || 0) * (it.quantity || 1)).toLocaleString('es-CO')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Resumen Financiero */}
                  <div style={{ backgroundColor: '#f8fafc', padding: '12px 16px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: '#475569', marginBottom: '3px' }}>
                      <span>Subtotal Artículos:</span>
                      <strong>${Number(selectedOrderForModal.subtotal || selectedOrderForModal.total).toLocaleString('es-CO')} COP</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: '#475569', marginBottom: '6px' }}>
                      <span>Costo de Envío:</span>
                      <strong>{selectedOrderForModal.shipping_cost ? `$${Number(selectedOrderForModal.shipping_cost).toLocaleString('es-CO')} COP` : 'Calculado / Contraentrega'}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', borderTop: '1px dashed #cbd5e1', paddingTop: '6px' }}>
                      <span>Total a Cobrar:</span>
                      <span style={{ color: '#16a34a' }}>${Number(selectedOrderForModal.total || 0).toLocaleString('es-CO')} COP</span>
                    </div>
                  </div>
                </div>

                {/* Acciones de la Orden */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {selectedOrderForModal.status !== 'SHIPPED' && selectedOrderForModal.status !== 'DELIVERED' && (
                      <button
                        type="button"
                        onClick={() => {
                          setDispatchOrderModal(selectedOrderForModal);
                          setDispatchCarrier(selectedOrderForModal.carrier || 'Coordinadora');
                          setDispatchTrackingNumber(selectedOrderForModal.tracking_number || '');
                        }}
                        style={{ flex: 1, padding: '9px 12px', borderRadius: '9px', backgroundColor: `${primaryColor}15`, color: primaryColor, border: `1.5px solid ${primaryColor}`, fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer' }}
                      >
                        🚚 Asignar Guía
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleUpdateOrderStatus(selectedOrderForModal.id, 'SHIPPED', 'Despacho Directo', 'SIN-GUIA')}
                      style={{ padding: '9px 12px', borderRadius: '9px', backgroundColor: '#f1f5f9', color: '#334155', border: '1px solid #cbd5e1', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}
                    >
                      Despachar sin guía
                    </button>

                    {selectedOrderForModal.status !== 'DELIVERED' && (
                      <button
                        type="button"
                        onClick={() => handleUpdateOrderStatus(selectedOrderForModal.id, 'DELIVERED')}
                        style={{ flex: 1, padding: '9px 12px', borderRadius: '9px', backgroundColor: '#0f172a', color: '#ffffff', border: 'none', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer' }}
                      >
                        📦 Marcar Entregado
                      </button>
                    )}

                    {selectedOrderForModal.status !== 'CANCELLED' && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm('¿Deseas marcar esta orden como cancelada?')) {
                            handleUpdateOrderStatus(selectedOrderForModal.id, 'CANCELLED');
                          }
                        }}
                        style={{ padding: '9px 12px', borderRadius: '9px', backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}
                      >
                        Cancelar
                      </button>
                    )}
                  </div>

                  {/* Notificar por WhatsApp con plantilla lista */}
                  <button
                    type="button"
                    onClick={() => handleOpenNotificationModal(selectedOrderForModal)}
                    style={{
                      width: '100%',
                      padding: '11px',
                      borderRadius: '10px',
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      border: 'none',
                      fontWeight: 800,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 3px 10px rgba(22, 163, 74, 0.35)',
                    }}
                  >
                    <MessageCircle size={16} />
                    <span>Notificar al Cliente por WhatsApp (Ver Plantilla & Copiar)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL 2: ASIGNAR TRANSPORTADORA Y NÚMERO DE GUÍA               */}
      {/* ============================================================== */}
      {dispatchOrderModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(4px)',
            padding: '20px',
          }}
          onClick={() => setDispatchOrderModal(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '480px',
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '26px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Truck size={20} color={primaryColor} />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  Despachar Pedido {dispatchOrderModal.order_number}
                </h3>
              </div>
              <button onClick={() => setDispatchOrderModal(null)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '0 0 16px', lineHeight: 1.5 }}>
              Ingresa los datos del despacho. El pedido pasará a estado <strong>En Camino / Despachado</strong> y podrás notificar al cliente el número de guía por WhatsApp.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUpdateOrderStatus(dispatchOrderModal.id, 'SHIPPED', dispatchCarrier, dispatchTrackingNumber);
                setDispatchOrderModal(null);
                // Abrir automáticamente el modal de notificación sin emojis
                handleOpenNotificationModal({
                  ...dispatchOrderModal,
                  status: 'SHIPPED',
                  carrier: dispatchCarrier,
                  tracking_number: dispatchTrackingNumber,
                });
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                  Transportadora Aliada *
                </label>
                <select
                  value={dispatchCarrier}
                  onChange={(e) => setDispatchCarrier(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', backgroundColor: '#fff' }}
                >
                  {(shippingConfig?.carriers || []).map((c) => (
                    <option key={c.name} value={c.name}>{c.name}</option>
                  ))}
                  <option value="Inter Rapidísimo">Inter Rapidísimo</option>
                  <option value="Coordinadora">Coordinadora</option>
                  <option value="Servientrega">Servientrega</option>
                  <option value="Envía">Envía</option>
                  <option value="TCC">TCC</option>
                  <option value="Domicilio Express Propio">Domicilio Express Propio</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                  Número de Guía o Código de Rastreo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: CR-98432109, IR-7728192..."
                  value={dispatchTrackingNumber}
                  onChange={(e) => setDispatchTrackingNumber(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem', fontWeight: 700 }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setDispatchOrderModal(null)}
                  style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', color: '#475569', fontWeight: 800, cursor: 'pointer' }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  style={{ flex: 2, padding: '12px', borderRadius: '10px', border: 'none', backgroundColor: '#16a34a', color: '#ffffff', fontWeight: 900, cursor: 'pointer' }}
                >
                  Guardar y Preparar WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL 4: PREVISUALIZACIÓN DE EMBUDO COMPLETO DE VENTAS         */}
      {/* ============================================================== */}
      {showLandingPreviewModal && generatedLanding && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 130,
            backgroundColor: 'rgba(5, 14, 20, 0.9)',
            backdropFilter: 'blur(8px)',
            overflowY: 'auto',
          }}
        >
          <EmyLandingFunnel
            product={generatedLanding.product}
            store={store}
            paletteId={generatedLanding.paletteId || landingPaletteId}
            angleId={generatedLanding.angleId || landingAngleId}
            sections={generatedLanding.sections || landingSections}
            widgets={generatedLanding.widgets || landingWidgets}
            customCopy={{
              hook: generatedLanding.hook,
              pain: generatedLanding.pain,
              offer: generatedLanding.offer,
              urgency: generatedLanding.urgency,
            }}
            onClose={() => setShowLandingPreviewModal(false)}
            isModal={true}
          />
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
