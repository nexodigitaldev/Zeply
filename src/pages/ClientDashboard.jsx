import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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
  Menu,
  X,
  Upload,
  Image as ImageIcon,
  Calendar,
  Percent,
  BarChart3,
  PieChart,
  Sliders,
  HelpCircle
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { downloadStorePdfCatalog } from '../lib/pdfGenerator';
import { processImageToWebP } from '../lib/imageProcessor';
import confetti from 'canvas-confetti';

// Presets de opciones dinámicas según nicho de negocio
const NICHE_OPTIONS = {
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

export default function ClientDashboard() {
  const navigate = useNavigate();

  // Estados de Tienda y Navegación
  const [store, setStore] = useState(null);
  const [activeTab, setActiveTab] = useState('overview'); // overview, createProduct, inventory, banners, orders, magazine, branding, plan
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Productos, Pedidos y Banners
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [banners, setBanners] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [toastMsg, setToastMsg] = useState('');
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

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

  // Formulario Dinámico de Creación de Producto
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    compare_at_price: '',
    cost_price: '', // Costo de proveedor
    sku: '',
    stock: 15,
    selectedSizes: ['S', 'M', 'L'],
    selectedColors: ['Negro', 'Blanco'],
    images: ['', '', ''],
    is_active: true,
  });

  // Formulario de Banners
  const [bannerForm, setBannerForm] = useState({
    title: '',
    subtitle: '',
    buttonText: 'Ver Colección',
    linkCategory: '',
    image: '',
    active: true,
  });
  const [isConvertingBanner, setIsConvertingBanner] = useState(false);

  useEffect(() => {
    loadSessionAndData();
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  const loadSessionAndData = async () => {
    // 1. Obtener sesión de cliente
    const localSession = localStorage.getItem('zeply_client_session');
    let currentStore = null;

    if (localSession) {
      try {
        currentStore = JSON.parse(localSession);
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

    setProductForm((prev) => ({
      ...prev,
      category: initialCats[0] || 'General',
      images: [nicheConf.defaultImage, '', ''],
    }));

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
            name: 'Pantalón Cargo Wide-Leg Oversize',
            description: 'Algodón drill de alto gramaje con bolsillos funcionales y ajuste tobillero.',
            price: 165000,
            compare_at_price: 210000,
            cost_price: 75000,
            category: 'Pantalones & Jeans',
            stock: 22,
            sku: 'CAR-03',
            images: [
              'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80',
            ],
            variations: { sizes: ['S', 'M', 'L'], colors: ['Verde Militar', 'Negro'] },
            sales_count: 14,
            is_active: true,
          },
        ]
      : [
          {
            id: 'prod-1',
            name: 'Anillo Solitario Oro 18K & Circonia Suiza',
            description: 'Engaste clásico de 6 uñas con gema central de 2 quilates certificada.',
            price: 289000,
            compare_at_price: 350000,
            cost_price: 130000,
            category: 'Anillos Solitarios',
            stock: 8,
            sku: 'ANI-01',
            images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80'],
            variations: { sizes: ['Talla 6', 'Talla 7', 'Talla 8'], colors: ['Oro Amarillo', 'Plata'] },
            sales_count: 16,
            is_active: true,
          },
        ];

    setProducts(demoItems);
    localStorage.setItem(`zeply_store_products_${curr.slug}`, JSON.stringify(demoItems));
  };

  const initDefaultOrders = (curr) => {
    const demoOrders = [
      {
        id: 'ord-1042',
        order_number: '#1042',
        customer_name: 'Camila Restrepo (Medellín)',
        customer_phone: '573001234567',
        items: [{ product_name: 'Chaqueta Bomber Cuero', quantity: 1, size: 'M', color: 'Negro', price: 295000, cost: 145000 }],
        total: 295000,
        cost_total: 145000,
        status: 'CONFIRMED',
        created_at: new Date(Date.now() - 3600000 * 2).toISOString(), // Hoy
      },
      {
        id: 'ord-1041',
        order_number: '#1041',
        customer_name: 'Santiago Morales (Bogotá)',
        customer_phone: '573109876543',
        items: [{ product_name: 'Reloj Cronógrafo Signature Black', quantity: 1, size: 'Única', color: 'Negro', price: 420000, cost: 210000 }],
        total: 420000,
        cost_total: 210000,
        status: 'SHIPPED',
        created_at: new Date(Date.now() - 3600000 * 26).toISOString(), // Ayer
      },
      {
        id: 'ord-1040',
        order_number: '#1040',
        customer_name: 'Valentina Ospina (Cali)',
        customer_phone: '573185554321',
        items: [{ product_name: 'Vestido Midi Silk', quantity: 1, size: 'S', color: 'Rosa', price: 189000, cost: 85000 }],
        total: 189000,
        cost_total: 85000,
        status: 'DELIVERED',
        created_at: new Date(Date.now() - 3600000 * 72).toISOString(), // Hace 3 días
      },
      {
        id: 'ord-1039',
        order_number: '#1039',
        customer_name: 'Andrés Felipe (Barranquilla)',
        customer_phone: '573017778899',
        items: [{ product_name: 'Pantalón Cargo Wide-Leg', quantity: 2, size: 'L', color: 'Verde Militar', price: 165000, cost: 75000 }],
        total: 330000,
        cost_total: 150000,
        status: 'CONFIRMED',
        created_at: new Date(Date.now() - 3600000 * 120).toISOString(), // Esta semana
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

  // Guardar color personalizado creado por el usuario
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

  // Subida de imagen y conversión WebP 500x500 desde móvil/PC
  const handleImageUpload = async (e, imageIndex = 0) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsConvertingImage(true);
      // Conversión automática a 500x500 píxeles WebP con calidad alta
      const result = await processImageToWebP(file, 500, 500, 0.88);
      const updatedImages = [...productForm.images];
      updatedImages[imageIndex] = result.dataUrl;
      setProductForm({ ...productForm, images: updatedImages });
      showToast('✓ Foto convertida a WebP 500x500px correctamente.');
    } catch (err) {
      console.error(err);
      alert('Hubo un error al procesar la imagen. Intenta con otra foto.');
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
      // Banners recomendados 1200x400 WebP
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

  // Crear Producto con Validaciones y Límites de Plan
  const handleCreateProduct = async (e) => {
    e.preventDefault();

    const planInfo = PLAN_LIMITS[store?.plan] || PLAN_LIMITS.STARTER;
    if (products.length >= planInfo.maxProducts) {
      alert(`Has alcanzado el límite de ${planInfo.maxProducts} productos de tu ${planInfo.name}. Actualiza a Plan Pro para productos ilimitados.`);
      setActiveTab('plan');
      return;
    }

    if (!productForm.name || !productForm.price) {
      alert('Por favor ingresa al menos el nombre y el precio de venta del producto.');
      return;
    }

    const priceNum = parseFloat(productForm.price) || 0;
    const comparePriceNum = parseFloat(productForm.compare_at_price) || 0;
    const costPriceNum = parseFloat(productForm.cost_price) || (priceNum * 0.5); // Fallback al 50% si no lo llenan

    const newProd = {
      id: `prod-${Date.now()}`,
      name: productForm.name,
      description: productForm.description,
      category: productForm.category || customCategories[0] || 'General',
      price: priceNum,
      compare_at_price: comparePriceNum > 0 ? comparePriceNum : null,
      cost_price: costPriceNum,
      sku: productForm.sku || `REF-${Math.floor(100 + Math.random() * 900)}`,
      stock: parseInt(productForm.stock, 10) || 10,
      images: productForm.images.filter((img) => Boolean(img)),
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

    // Celebración visual
    confetti({
      particleCount: 70,
      spread: 50,
      origin: { y: 0.6 },
    });

    showToast('¡Producto publicado con éxito en tu tienda y catálogo!');
    setActiveTab('inventory');

    // Resetear formulario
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

  // Guardar Banner Nuevo
  const handleCreateBanner = (e) => {
    e.preventDefault();

    const planInfo = PLAN_LIMITS[store?.plan] || PLAN_LIMITS.STARTER;
    if (banners.length >= planInfo.maxBanners) {
      alert(`Tu ${planInfo.name} permite hasta ${planInfo.maxBanners} banners simultáneos. Actualiza tu plan para tener más banners promocionales.`);
      return;
    }

    if (!bannerForm.title || !bannerForm.image) {
      alert('Por favor ingresa un título y sube una imagen para el banner.');
      return;
    }

    const newBanner = {
      id: `banner-${Date.now()}`,
      title: bannerForm.title,
      subtitle: bannerForm.subtitle,
      buttonText: bannerForm.buttonText || 'Ver Colección',
      linkCategory: bannerForm.linkCategory,
      image: bannerForm.image,
      active: bannerForm.active,
      created_at: new Date().toISOString(),
    };

    const updated = [...banners, newBanner];
    setBanners(updated);
    localStorage.setItem(`zeply_store_banners_${store.slug}`, JSON.stringify(updated));

    showToast('✓ Banner guardado y visible en tu tienda online.');
    setBannerForm({
      title: '',
      subtitle: '',
      buttonText: 'Ver Colección',
      linkCategory: '',
      image: '',
      active: true,
    });
  };

  const handleDeleteBanner = (bannerId) => {
    if (!window.confirm('¿Seguro que deseas eliminar este banner?')) return;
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

  // Ajustador rápido de stock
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
    if (!window.confirm('¿Estás seguro de eliminar este producto del catálogo?')) return;
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    localStorage.setItem(`zeply_store_products_${store.slug}`, JSON.stringify(updated));
    showToast('Producto eliminado del catálogo.');
  };

  const handleToggleActive = (id) => {
    const updated = products.map((p) => (p.id === id ? { ...p, is_active: !p.is_active } : p));
    setProducts(updated);
    localStorage.setItem(`zeply_store_products_${store.slug}`, JSON.stringify(updated));
  };

  // Cambiar estado de orden y enviar mensaje WhatsApp
  const handleUpdateOrderStatus = (orderId, newStatus) => {
    const updated = orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o));
    setOrders(updated);
    localStorage.setItem(`zeply_store_orders_${store.slug}`, JSON.stringify(updated));
    showToast(`Estado de orden actualizado a ${newStatus}`);
  };

  const openWhatsAppWithOrder = (order) => {
    const clientPhone = (order.customer_phone || '').replace(/\D/g, '');
    const msg = `Hola ${order.customer_name}, te escribimos de *${store.name}* sobre tu orden *${order.order_number}*. Tu pedido se encuentra actualmente en estado: *${order.status}*. ¡Gracias por tu compra!`;
    const url = `https://api.whatsapp.com/send?phone=${clientPhone}&text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  // Métricas avanzadas filtradas para el Dashboard
  const analyticsData = useMemo(() => {
    const now = new Date();

    // Filtrar pedidos según tiempo
    const filteredOrders = orders.filter((o) => {
      if (dashboardOrderTimeFilter === 'ALL') return true;
      const orderDate = new Date(o.created_at);
      const diffHours = (now - orderDate) / (1000 * 60 * 60);

      if (dashboardOrderTimeFilter === 'TODAY') return diffHours <= 24;
      if (dashboardOrderTimeFilter === 'YESTERDAY') return diffHours > 24 && diffHours <= 48;
      if (dashboardOrderTimeFilter === '7DAYS') return diffHours <= 24 * 7;
      if (dashboardOrderTimeFilter === 'MONTH') return diffHours <= 24 * 30;
      return true;
    });

    const totalRevenue = filteredOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const totalCost = filteredOrders.reduce((sum, o) => {
      // Costo total de proveedores
      return sum + (o.cost_total || o.total * 0.48);
    }, 0);
    const netProfit = Math.max(0, totalRevenue - totalCost);
    const profitMarginPct = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 52;

    // Productos más vendidos
    const sortedBestSellers = [...products]
      .sort((a, b) => (b.sales_count || 0) - (a.sales_count || 0))
      .slice(0, 4);

    // Productos con mayor margen de ganancia unitario
    const sortedByMargin = [...products]
      .map((p) => {
        const cost = p.cost_price || p.price * 0.5;
        const margin = p.price - cost;
        const marginPct = p.price > 0 ? Math.round((margin / p.price) * 100) : 50;
        return { ...p, unitMargin: margin, marginPct };
      })
      .sort((a, b) => b.unitMargin - a.unitMargin)
      .slice(0, 3);

    // Distribución por categoría
    const catCounts = {};
    products.forEach((p) => {
      catCounts[p.category] = (catCounts[p.category] || 0) + 1;
    });

    return {
      totalRevenue,
      totalCost,
      netProfit,
      profitMarginPct,
      orderCount: filteredOrders.length,
      sortedBestSellers,
      sortedByMargin,
      catCounts,
      liveVisitors: 14,
      todayVisits: 185,
      monthVisits: 2450,
    };
  }, [orders, products, dashboardOrderTimeFilter, dashboardMonth]);

  const nicheConfig = NICHE_OPTIONS[store?.niche] || NICHE_OPTIONS.default;
  const planInfo = PLAN_LIMITS[store?.plan] || PLAN_LIMITS.STARTER;

  // Cálculo en vivo del margen mientras el comerciante crea un producto
  const currentSellingPrice = parseFloat(productForm.price) || 0;
  const currentCostPrice = parseFloat(productForm.cost_price) || 0;
  const currentUnitProfit = Math.max(0, currentSellingPrice - currentCostPrice);
  const currentMarginPct = currentSellingPrice > 0 ? Math.round((currentUnitProfit / currentSellingPrice) * 100) : 0;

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

      {/* ============================================================== */}
      {/* SIDEBAR DE NAVEGACIÓN (CON IDENTIDAD DE LA TIENDA DEL CLIENTE)  */}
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
          {/* HEADER DEL SIDEBAR: LOGO Y NOMBRE DE LA TIENDA DEL CLIENTE */}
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
                backgroundColor: store?.primary_color || '#0284c7',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '1.3rem',
                fontFamily: 'var(--font-display)',
                boxShadow: `0 4px 14px ${(store?.primary_color || '#0284c7')}40`,
                flexShrink: 0,
              }}
            >
              {store?.name?.charAt(0) || 'A'}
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
                {store?.name || 'Mi Tienda Online'}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '3px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                <span style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 700 }}>
                  En Línea • Tienda Activa
                </span>
              </div>
            </div>
          </div>

          {/* Menú de Módulos */}
          <nav style={{ padding: '18px 12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '0 12px', marginBottom: '6px' }}>
              Gestión de Tienda
            </span>

            <button
              onClick={() => setActiveTab('overview')}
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
                backgroundColor: activeTab === 'overview' ? '#e0f2fe' : 'transparent',
                color: activeTab === 'overview' ? '#0369a1' : '#475569',
              }}
            >
              <TrendingUp size={18} />
              <span>Resumen (Dashboard)</span>
            </button>

            <button
              onClick={() => setActiveTab('createProduct')}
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
                backgroundColor: activeTab === 'createProduct' ? '#0284c7' : 'transparent',
                color: activeTab === 'createProduct' ? '#ffffff' : '#0284c7',
              }}
            >
              <Plus size={18} />
              <span>+ Crear Producto</span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontSize: '0.68rem',
                  backgroundColor: activeTab === 'createProduct' ? '#ffffff' : '#e0f2fe',
                  color: activeTab === 'createProduct' ? '#0284c7' : '#0369a1',
                  padding: '2px 6px',
                  borderRadius: '999px',
                }}
              >
                NUEVO
              </span>
            </button>

            <button
              onClick={() => setActiveTab('inventory')}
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
                backgroundColor: activeTab === 'inventory' ? '#e0f2fe' : 'transparent',
                color: activeTab === 'inventory' ? '#0369a1' : '#475569',
              }}
            >
              <Package size={18} />
              <span>Inventario & Stock ({products.length})</span>
            </button>

            {/* GESTIÓN DE BANNERS SEGÚN PLAN */}
            <button
              onClick={() => setActiveTab('banners')}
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
                backgroundColor: activeTab === 'banners' ? '#e0f2fe' : 'transparent',
                color: activeTab === 'banners' ? '#0369a1' : '#475569',
              }}
            >
              <ImageIcon size={18} />
              <span>Banners de Tienda ({banners.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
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
                backgroundColor: activeTab === 'orders' ? '#e0f2fe' : 'transparent',
                color: activeTab === 'orders' ? '#0369a1' : '#475569',
              }}
            >
              <ShoppingBag size={18} />
              <span>Pedidos WhatsApp ({orders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('magazine')}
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
                backgroundColor: activeTab === 'magazine' ? '#e0f2fe' : 'transparent',
                color: activeTab === 'magazine' ? '#0369a1' : '#475569',
              }}
            >
              <BookOpen size={18} />
              <span>Revista Digital PDF</span>
            </button>

            <button
              onClick={() => setActiveTab('branding')}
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
                backgroundColor: activeTab === 'branding' ? '#e0f2fe' : 'transparent',
                color: activeTab === 'branding' ? '#0369a1' : '#475569',
              }}
            >
              <QrCode size={18} />
              <span>Marca & Código QR</span>
            </button>

            <button
              onClick={() => setActiveTab('plan')}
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
                backgroundColor: activeTab === 'plan' ? '#e0f2fe' : 'transparent',
                color: activeTab === 'plan' ? '#0369a1' : '#475569',
              }}
            >
              <ShieldCheck size={18} />
              <span>Mi Plan ({planInfo.name})</span>
            </button>
          </nav>
        </div>

        {/* PIE DE PÁGINA DEL SIDEBAR: BRANDING DISCRETO ZEPLY */}
        <div style={{ padding: '16px 18px', borderTop: '1px solid #f1f5f9', backgroundColor: '#fcfdfe' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <div style={{ width: '22px', height: '22px', borderRadius: '6px', backgroundColor: '#0284c7', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.75rem' }}>
              ⚡
            </div>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f172a' }}>
              Zeply Platform
            </span>
          </div>
          <p style={{ fontSize: '0.68rem', color: '#64748b', margin: 0, lineHeight: 1.3 }}>
            Impulsado por Zeply • SaaS E-commerce
          </p>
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
              style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#0f172a' }}
            >
              <Menu size={22} />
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
                    color: '#0284c7',
                    backgroundColor: '#e0f2fe',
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
            {/* BOTÓN: VER TIENDA PÚBLICA (LLEVA A LA TIENDA ONLINE REAL CON CARRITO LATERAL Y BANNERS) */}
            <Link
              to={`/tienda/${store?.slug}`}
              target="_blank"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '9px 16px',
                borderRadius: '999px',
                backgroundColor: '#0284c7',
                color: '#ffffff',
                fontSize: '0.84rem',
                fontWeight: 800,
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(2, 132, 199, 0.25)',
              }}
            >
              <Store size={16} />
              <span>Ver Tienda Pública</span>
              <ExternalLink size={14} />
            </Link>

            {/* BOTÓN: VER REVISTA FLIPBOOK */}
            <Link
              to={`/revista/${store?.slug}`}
              target="_blank"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '9px 14px',
                borderRadius: '999px',
                backgroundColor: '#f1f5f9',
                color: '#475569',
                fontSize: '0.82rem',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <BookOpen size={15} />
              <span className="hidden sm:inline">Revista Flipbook</span>
            </Link>

            {/* Código QR Rápido */}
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
              <QrCode size={16} />
              <span className="hidden lg:inline">Código QR</span>
            </button>
          </div>
        </header>

        {/* CONTENEDOR PRINCIPAL FULL-WIDTH (SIN MAX-WIDTH NI CENTRADO ANGOSTO) */}
        <main style={{ flex: 1, padding: '28px 32px', width: '100%', boxSizing: 'border-box' }}>
          {/* ============================================================== */}
          {/* MÓDULO 1: RESUMEN GENERAL (DASHBOARD ANALÍTICO FULL-WIDTH)     */}
          {/* ============================================================== */}
          {activeTab === 'overview' && (
            <div style={{ width: '100%' }}>
              {/* BARRA SUPERIOR DE FILTROS: MES Y PERÍODO */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '18px',
                  padding: '16px 22px',
                  border: '1px solid #e2e8f0',
                  marginBottom: '24px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                }}
              >
                <div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Panel de Rendimiento Comercial
                  </h2>
                  <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '3px 0 0' }}>
                    Métricas de facturación, ganancias netas y actividad en vivo
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                  {/* Selector de Mes */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#f8fafc', padding: '6px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                    <Calendar size={16} color="#0284c7" />
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569' }}>Mes:</span>
                    <select
                      value={dashboardMonth}
                      onChange={(e) => setDashboardMonth(e.target.value)}
                      style={{ border: 'none', backgroundColor: 'transparent', fontSize: '0.84rem', fontWeight: 800, color: '#0b1528', outline: 'none', cursor: 'pointer' }}
                    >
                      {MONTH_NAMES.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>

                  {/* Filtro de Pedidos y Tiempos */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '10px' }}>
                    {[
                      { key: 'ALL', label: 'Todo' },
                      { key: 'TODAY', label: 'Hoy' },
                      { key: 'YESTERDAY', label: 'Ayer' },
                      { key: '7DAYS', label: '7 Días' },
                      { key: 'MONTH', label: 'Mes' },
                    ].map((f) => (
                      <button
                        key={f.key}
                        onClick={() => setDashboardOrderTimeFilter(f.key)}
                        style={{
                          padding: '5px 11px',
                          borderRadius: '8px',
                          border: 'none',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          backgroundColor: dashboardOrderTimeFilter === f.key ? '#ffffff' : 'transparent',
                          color: dashboardOrderTimeFilter === f.key ? '#0284c7' : '#64748b',
                          boxShadow: dashboardOrderTimeFilter === f.key ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                        }}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 5 TARJETAS DE KPIS PRINCIPALES */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: '18px',
                  marginBottom: '26px',
                }}
              >
                {/* 1. Ventas del Mes */}
                <div style={{ backgroundColor: '#ffffff', padding: '22px', borderRadius: '18px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#64748b' }}>Ventas del Período</span>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <DollarSign size={20} />
                    </div>
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)', margin: '10px 0 4px' }}>
                    ${analyticsData.totalRevenue.toLocaleString('es-CO')}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>↑ +18.4% vs mes anterior</span>
                  </div>
                </div>

                {/* 2. Ganancia Neta (Ventas - Costos de Proveedor) */}
                <div style={{ backgroundColor: '#ffffff', padding: '22px', borderRadius: '18px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)', background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#166534' }}>Ganancia Neta Real</span>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Percent size={20} />
                    </div>
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#15803d', fontFamily: 'var(--font-display)', margin: '10px 0 4px' }}>
                    ${analyticsData.netProfit.toLocaleString('es-CO')}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#15803d', fontWeight: 700 }}>
                    {analyticsData.profitMarginPct}% margen comercial libre
                  </div>
                </div>

                {/* 3. Pedidos por WhatsApp */}
                <div style={{ backgroundColor: '#ffffff', padding: '22px', borderRadius: '18px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#64748b' }}>Pedidos WhatsApp</span>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MessageCircle size={20} />
                    </div>
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)', margin: '10px 0 4px' }}>
                    {analyticsData.orderCount} órdenes
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#0284c7', fontWeight: 700 }}>
                    Sin intermediarios ni comisión (0%)
                  </div>
                </div>

                {/* 4. Productos en Catálogo */}
                <div style={{ backgroundColor: '#ffffff', padding: '22px', borderRadius: '18px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#64748b' }}>Catálogo Activo</span>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Package size={20} />
                    </div>
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)', margin: '10px 0 4px' }}>
                    {products.length} / {planInfo.maxProducts}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
                    {planInfo.name} ({Math.round((products.length / planInfo.maxProducts) * 100)}% usado)
                  </div>
                </div>

                {/* 5. Visitas en Vivo */}
                <div style={{ backgroundColor: '#ffffff', padding: '22px', borderRadius: '18px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#64748b' }}>Visitas en Vivo</span>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#ede9fe', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Eye size={20} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0 4px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981', boxShadow: '0 0 10px #10b981' }} />
                    <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)' }}>
                      {analyticsData.liveVisitors}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 700 }}>activos</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#7c3aed', fontWeight: 700 }}>
                    {analyticsData.monthVisits.toLocaleString('es-CO')} este mes
                  </div>
                </div>
              </div>

              {/* GRÁFICAS VISUALES: TENDENCIA DE VENTAS Y DISTRIBUCIÓN */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                  gap: '20px',
                  marginBottom: '26px',
                }}
              >
                {/* Gráfica de Tendencia de Ventas (Curva SVG Ascendente con Gradiente) */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    padding: '24px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                        Evolución y Curva de Ingresos
                      </h3>
                      <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '2px 0 0' }}>
                        Comportamiento de ventas en {dashboardMonth}
                      </p>
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0284c7', backgroundColor: '#e0f2fe', padding: '4px 10px', borderRadius: '999px' }}>
                      +28% Crecimiento
                    </span>
                  </div>

                  {/* SVG Line Chart Responsivo */}
                  <div style={{ width: '100%', height: '180px', position: 'relative' }}>
                    <svg viewBox="0 0 500 180" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                      <defs>
                        <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0284c7" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      {/* Grid lines */}
                      <line x1="0" y1="40" x2="500" y2="40" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="0" y1="90" x2="500" y2="90" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="0" y1="140" x2="500" y2="140" stroke="#f1f5f9" strokeWidth="1" />

                      {/* Area Fill */}
                      <path
                        d="M 10,140 Q 90,120 160,85 T 320,50 T 490,20 L 490,160 L 10,160 Z"
                        fill="url(#salesGrad)"
                      />
                      {/* Line Stroke */}
                      <path
                        d="M 10,140 Q 90,120 160,85 T 320,50 T 490,20"
                        fill="none"
                        stroke="#0284c7"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      {/* Interactive Circles */}
                      <circle cx="10" cy="140" r="4" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
                      <circle cx="160" cy="85" r="4" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
                      <circle cx="320" cy="50" r="4" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
                      <circle cx="490" cy="20" r="6" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
                    </svg>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#94a3b8', marginTop: '10px' }}>
                    <span>Semana 1</span>
                    <span>Semana 2</span>
                    <span>Semana 3</span>
                    <span>Semana 4 (Actual)</span>
                  </div>
                </div>

                {/* Donut Chart: Distribución por Categorías */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    padding: '24px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                  }}
                >
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
                    Ventas por Categoría de Producto
                  </h3>
                  <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0 0 16px' }}>
                    Distribución de rotación en tu tienda
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: '20px' }}>
                    {/* SVG Donut */}
                    <div style={{ width: '130px', height: '130px', position: 'relative', flexShrink: 0 }}>
                      <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" strokeWidth="4.5" />
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#0284c7" strokeWidth="4.5" strokeDasharray="45, 100" />
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10b981" strokeWidth="4.5" strokeDasharray="30, 100" strokeDashoffset="-45" />
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="25, 100" strokeDashoffset="-75" />
                      </svg>
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528' }}>100%</span>
                        <span style={{ fontSize: '0.62rem', color: '#64748b' }}>Inventario</span>
                      </div>
                    </div>

                    {/* Leyenda */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#334155', fontWeight: 600 }}>
                          <span style={{ width: '10px', height: '10px', borderRadius: '3px', backgroundColor: '#0284c7' }} />
                          {customCategories[0] || 'Moda & Abrigos'}
                        </span>
                        <strong style={{ color: '#0284c7' }}>45%</strong>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#334155', fontWeight: 600 }}>
                          <span style={{ width: '10px', height: '10px', borderRadius: '3px', backgroundColor: '#10b981' }} />
                          {customCategories[1] || 'Vestidos & Faldas'}
                        </span>
                        <strong style={{ color: '#10b981' }}>30%</strong>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#334155', fontWeight: 600 }}>
                          <span style={{ width: '10px', height: '10px', borderRadius: '3px', backgroundColor: '#f59e0b' }} />
                          Otras Categorías
                        </span>
                        <strong style={{ color: '#f59e0b' }}>25%</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECCIÓN: PRODUCTOS MÁS VENDIDOS Y TOP RENTABLES */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                  gap: '20px',
                  marginBottom: '26px',
                }}
              >
                {/* Tabla de Productos Más Vendidos */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    padding: '24px',
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                      🔥 Productos Más Vendidos
                    </h3>
                    <button
                      onClick={() => setActiveTab('inventory')}
                      style={{ border: 'none', background: 'none', color: '#0284c7', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer' }}
                    >
                      Ver inventario completo →
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {analyticsData.sortedBestSellers.map((item, index) => {
                      const cost = item.cost_price || item.price * 0.5;
                      const unitProfit = item.price - cost;
                      return (
                        <div
                          key={item.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '10px',
                            borderRadius: '12px',
                            border: '1px solid #f1f5f9',
                            backgroundColor: '#f8fafc',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontSize: '0.85rem', fontWeight: 900, color: '#94a3b8', width: '20px' }}>
                              #{index + 1}
                            </span>
                            <img
                              src={item.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'}
                              alt={item.name}
                              style={{ width: '44px', height: '44px', borderRadius: '8px', objectFit: 'cover' }}
                            />
                            <div>
                              <h4 style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0b1528', margin: '0 0 2px' }}>
                                {item.name}
                              </h4>
                              <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
                                {item.category} • Ref: {item.sku}
                              </span>
                            </div>
                          </div>

                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.88rem', fontWeight: 900, color: '#0b1528' }}>
                              ${item.price.toLocaleString('es-CO')}
                            </div>
                            <span style={{ fontSize: '0.7rem', color: '#16a34a', fontWeight: 800 }}>
                              +${unitProfit.toLocaleString('es-CO')} margen
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Top Productos con Mayor Margen de Ganancia */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    padding: '24px',
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
                    💰 Mayor Margen de Ganancia Neta
                  </h3>
                  <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0 0 16px' }}>
                    Referencias que te dejan mayor beneficio neto por cada venta
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {analyticsData.sortedByMargin.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          padding: '14px',
                          borderRadius: '14px',
                          border: '1px solid #bbf7d0',
                          backgroundColor: '#f0fdf4',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div>
                          <h4 style={{ fontSize: '0.88rem', fontWeight: 800, color: '#14532d', margin: '0 0 3px' }}>
                            {item.name}
                          </h4>
                          <div style={{ fontSize: '0.72rem', color: '#166534' }}>
                            Venta: ${item.price.toLocaleString('es-CO')} | Costo: ${Math.round(item.cost_price || item.price * 0.5).toLocaleString('es-CO')}
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <span style={{ fontSize: '1.05rem', fontWeight: 900, color: '#15803d', fontFamily: 'var(--font-display)' }}>
                            +${item.unitMargin.toLocaleString('es-CO')}
                          </span>
                          <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#16a34a' }}>
                            {item.marginPct}% de margen neto
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* LISTA DE PEDIDOS RECIENTES DE WHATSAPP */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  padding: '24px',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Pedidos Recientes de WhatsApp
                  </h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    style={{ border: 'none', background: 'none', color: '#0284c7', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer' }}
                  >
                    Ver todos los pedidos ({orders.length}) →
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {orders.slice(0, 3).map((o) => (
                    <div
                      key={o.id}
                      style={{
                        padding: '14px',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0b1528' }}>
                          {o.order_number} • {o.customer_name}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                          {o.items?.[0]?.product_name} • Total: ${o.total.toLocaleString('es-CO')}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            padding: '3px 8px',
                            borderRadius: '999px',
                            backgroundColor: o.status === 'CONFIRMED' ? '#dcfce7' : '#e0f2fe',
                            color: o.status === 'CONFIRMED' ? '#16a34a' : '#0284c7',
                          }}
                        >
                          {o.status}
                        </span>
                        <button
                          onClick={() => openWhatsAppWithOrder(o)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '8px',
                            backgroundColor: '#10b981',
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: '0.75rem',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <MessageCircle size={14} />
                          <span>WhatsApp</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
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
                <span
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    color: '#0284c7',
                    backgroundColor: '#e0f2fe',
                    padding: '8px 16px',
                    borderRadius: '999px',
                  }}
                >
                  Uso: {products.length} de {planInfo.maxProducts} productos
                </span>
              </div>

              <form onSubmit={handleCreateProduct}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '24px' }}>
                  {/* COLUMNA IZQUIERDA: DATOS, PRECIOS, COSTOS, TALLAS Y COLORES */}
                  <div
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '20px',
                      padding: '28px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '20px',
                    }}
                  >
                    {/* Nombre del Producto */}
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

                    {/* Descripción */}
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

                    {/* CATEGORÍA CON OPCIÓN DE CREACIÓN MANUAL */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b' }}>
                          Categoría del Producto *
                        </label>
                        <button
                          type="button"
                          onClick={() => setIsAddingCategory(!isAddingCategory)}
                          style={{
                            border: 'none',
                            background: 'none',
                            color: '#0284c7',
                            fontSize: '0.78rem',
                            fontWeight: 800,
                            cursor: 'pointer',
                          }}
                        >
                          {isAddingCategory ? '← Cancelar' : '+ Crear Nueva Categoría'}
                        </button>
                      </div>

                      {isAddingCategory ? (
                        <div style={{ display: 'flex', gap: '8px', padding: '10px', backgroundColor: '#f0fdfa', borderRadius: '10px', border: '1px solid #99f6e4' }}>
                          <input
                            type="text"
                            placeholder="Escribe el nombre de la nueva categoría..."
                            value={newCatInput}
                            onChange={(e) => setNewCatInput(e.target.value)}
                            style={{ flex: 1, padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                          />
                          <button
                            type="button"
                            onClick={handleAddNewCategory}
                            style={{ padding: '8px 14px', borderRadius: '8px', backgroundColor: '#0d9488', color: '#ffffff', fontWeight: 800, fontSize: '0.82rem', border: 'none', cursor: 'pointer' }}
                          >
                            Guardar
                          </button>
                        </div>
                      ) : (
                        <select
                          value={productForm.category}
                          onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                          style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', backgroundColor: '#ffffff' }}
                        >
                          {customCategories.map((c, i) => (
                            <option key={i} value={c}>{c}</option>
                          ))}
                        </select>
                      )}
                    </div>

                    {/* SKU / Referencia */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', marginBottom: '6px' }}>
                        Código SKU / Referencia de Inventario
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: ART-2026, BOM-01"
                        value={productForm.sku}
                        onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })}
                        style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      />
                    </div>

                    {/* BLOQUE DE PRECIOS Y COSTO DE PROVEEDOR */}
                    <div style={{ backgroundColor: '#f8fafc', padding: '18px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#0b1528', display: 'block', marginBottom: '12px' }}>
                        Estructura de Precios & Rentabilidad ($ COP)
                      </span>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '14px' }}>
                        {/* Precio de Venta */}
                        <div>
                          <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#0284c7', marginBottom: '4px' }}>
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

                        {/* Precio Anterior / Tachado */}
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

                        {/* Costo de Proveedor */}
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

                      {/* Tarjeta de Cálculo de Margen en Tiempo Real */}
                      {currentSellingPrice > 0 && (
                        <div
                          style={{
                            padding: '12px 14px',
                            borderRadius: '10px',
                            backgroundColor: '#ffffff',
                            border: '1px solid #bbf7d0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Percent size={16} color="#16a34a" />
                            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#166534' }}>
                              Margen de Ganancia Neta Estimado:
                            </span>
                          </div>
                          <span style={{ fontSize: '0.95rem', fontWeight: 900, color: '#15803d' }}>
                            +${currentUnitProfit.toLocaleString('es-CO')} COP ({currentMarginPct}%)
                          </span>
                        </div>
                      )}
                    </div>

                    {/* TALLAS DISPONIBLES */}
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
                                border: isSelected ? '2px solid #0284c7' : '1px solid #cbd5e1',
                                backgroundColor: isSelected ? '#e0f2fe' : '#ffffff',
                                color: isSelected ? '#0369a1' : '#475569',
                                cursor: 'pointer',
                              }}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* COLORES CON OPCIÓN DE COLOR PERSONALIZADO */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b' }}>
                          Colores Disponibles:
                        </label>
                        <button
                          type="button"
                          onClick={() => setIsAddingColor(!isAddingColor)}
                          style={{ border: 'none', background: 'none', color: '#0284c7', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer' }}
                        >
                          {isAddingColor ? '← Cancelar' : '+ Agregar Color Personalizado'}
                        </button>
                      </div>

                      {/* Modal/Input para nuevo color */}
                      {isAddingColor && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', backgroundColor: '#f0fdfa', borderRadius: '10px', marginBottom: '10px', border: '1px solid #99f6e4' }}>
                          <input
                            type="text"
                            placeholder="Nombre del color (ej. Verde Esmeralda, Terracota...)"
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
                            style={{ padding: '7px 12px', borderRadius: '6px', backgroundColor: '#0284c7', color: '#ffffff', fontWeight: 800, fontSize: '0.8rem', border: 'none', cursor: 'pointer' }}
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
                                border: isSelected ? '2px solid #0284c7' : '1px solid #cbd5e1',
                                backgroundColor: isSelected ? '#e0f2fe' : '#ffffff',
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

                    {/* Stock inicial */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', marginBottom: '6px' }}>
                        Stock Inicial Disponible:
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={productForm.stock}
                        onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                        style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.95rem', fontWeight: 700 }}
                      />
                    </div>
                  </div>

                  {/* COLUMNA DERECHA: SUBIDA DE FOTOS DESDE MÓVIL/PC (NO URLs) CON CONVERSIÓN WEBP 500x500 */}
                  <div
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '20px',
                      padding: '28px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div style={{ marginBottom: '16px' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
                          Fotos del Producto (Desde tu Dispositivo o Móvil)
                        </h4>
                        <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                          📐 <strong>Medida obligatoria recomendada:</strong> 500 x 500 píxeles (cuadrado 1:1). El sistema la optimiza y la convierte a WebP ultraliviano automáticamente.
                        </p>
                      </div>

                      {/* Preview Principal Cuadrado 500x500 */}
                      <div
                        style={{
                          width: '100%',
                          paddingTop: '80%',
                          position: 'relative',
                          borderRadius: '16px',
                          overflow: 'hidden',
                          backgroundColor: '#f1f5f9',
                          marginBottom: '16px',
                          border: '2px dashed #cbd5e1',
                        }}
                      >
                        {productForm.images[0] ? (
                          <>
                            <img
                              src={productForm.images[0]}
                              alt="Preview Principal"
                              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            <span
                              style={{
                                position: 'absolute',
                                bottom: '10px',
                                right: '10px',
                                backgroundColor: 'rgba(15, 23, 42, 0.8)',
                                backdropFilter: 'blur(4px)',
                                color: '#ffffff',
                                fontSize: '0.72rem',
                                fontWeight: 800,
                                padding: '4px 8px',
                                borderRadius: '6px',
                              }}
                            >
                              ✓ WebP 500x500 px
                            </span>
                          </>
                        ) : (
                          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                            <Upload size={36} />
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, marginTop: '8px' }}>
                              Selecciona una foto desde tu galería o cámara
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Botones de Subida Nativa de Archivos */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                        {/* Selector Foto Principal */}
                        <div>
                          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', marginBottom: '6px' }}>
                            1. Foto Principal (Portada Cuadrada) *
                          </label>
                          <label
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '8px',
                              padding: '12px',
                              borderRadius: '10px',
                              border: '1px solid #0284c7',
                              backgroundColor: '#e0f2fe',
                              color: '#0369a1',
                              fontSize: '0.85rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                            }}
                          >
                            <Upload size={16} />
                            <span>{isConvertingImage ? 'Convirtiendo a WebP...' : '📱 Elegir Foto desde el Móvil / Computador'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleImageUpload(e, 0)}
                              style={{ display: 'none' }}
                            />
                          </label>
                        </div>

                        {/* Selector Foto Secundaria / Ángulo 2 */}
                        <div>
                          <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', marginBottom: '6px' }}>
                            2. Foto Secundaria / Ángulo 2 (Opcional)
                          </label>
                          <label
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '8px',
                              padding: '12px',
                              borderRadius: '10px',
                              border: '1px solid #cbd5e1',
                              backgroundColor: '#ffffff',
                              color: '#475569',
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            <Upload size={16} />
                            <span>{productForm.images[1] ? '✓ Foto Secundaria Lista' : 'Subir Segunda Foto (500x500)'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleImageUpload(e, 1)}
                              style={{ display: 'none' }}
                            />
                          </label>
                        </div>
                      </div>

                      {/* Visibilidad en Tienda */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '14px',
                          backgroundColor: '#f0fdfa',
                          borderRadius: '12px',
                          border: '1px solid #ccfbf1',
                        }}
                      >
                        <div>
                          <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f766e', display: 'block' }}>
                            Publicar Inmediatamente
                          </span>
                          <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
                            Visible al instante en tu tienda web, carrito y revista
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          checked={productForm.is_active}
                          onChange={(e) => setProductForm({ ...productForm, is_active: e.target.checked })}
                          style={{ width: '18px', height: '18px', accentColor: '#0d9488', cursor: 'pointer' }}
                        />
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
                        backgroundColor: '#0284c7',
                        color: '#ffffff',
                        border: 'none',
                        fontWeight: 900,
                        fontSize: '1rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 6px 18px rgba(2, 132, 199, 0.35)',
                      }}
                    >
                      <Sparkles size={18} />
                      <span>Guardar y Publicar Producto en Tienda</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 3: GESTIÓN DE BANNERS DE TIENDA SEGÚN PLAN              */}
          {/* ============================================================== */}
          {activeTab === 'banners' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Banners Promocionales de Tienda
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                    Configura el carrusel de bienvenida de tu tienda pública. <strong>Medidas recomendadas:</strong> 1200x400 px (Escritorio) / 800x450 px (Móvil).
                  </p>
                </div>
                <span
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    color: '#0284c7',
                    backgroundColor: '#e0f2fe',
                    padding: '8px 16px',
                    borderRadius: '999px',
                  }}
                >
                  Banners usados: {banners.length} de {planInfo.maxBanners} permitidos
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '24px' }}>
                {/* Formulario de Creación de Banner */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    padding: '24px',
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', marginBottom: '16px' }}>
                    + Añadir Nuevo Banner
                  </h3>

                  <form onSubmit={handleCreateBanner} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                        Título Principal del Banner *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Gran Liquidación de Verano - 40% OFF"
                        value={bannerForm.title}
                        onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                        Subtítulo o Promoción
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Envíos gratis a todo el país en compras superiores a $150.000"
                        value={bannerForm.subtitle}
                        onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                          Texto del Botón
                        </label>
                        <input
                          type="text"
                          placeholder="Ver Colección"
                          value={bannerForm.buttonText}
                          onChange={(e) => setBannerForm({ ...bannerForm, buttonText: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                          Categoría a Enlazar
                        </label>
                        <select
                          value={bannerForm.linkCategory}
                          onChange={(e) => setBannerForm({ ...bannerForm, linkCategory: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', backgroundColor: '#ffffff' }}
                        >
                          <option value="">Todas las categorías</option>
                          {customCategories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Subida de Imagen de Banner */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                        Foto de Fondo (1200x400 px WebP) *
                      </label>
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          padding: '12px',
                          borderRadius: '10px',
                          border: '1px dashed #0284c7',
                          backgroundColor: '#f0f9ff',
                          color: '#0284c7',
                          fontWeight: 800,
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                        }}
                      >
                        <Upload size={16} />
                        <span>{isConvertingBanner ? 'Procesando a WebP...' : '📱 Subir Imagen de Banner desde Móvil/PC'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleBannerImageUpload}
                          style={{ display: 'none' }}
                        />
                      </label>
                    </div>

                    {/* Preview del Banner */}
                    {bannerForm.image && (
                      <div style={{ height: '120px', borderRadius: '10px', overflow: 'hidden', border: '1px solid #cbd5e1', position: 'relative' }}>
                        <img src={bannerForm.image} alt="Banner Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <span style={{ position: 'absolute', bottom: '6px', right: '6px', backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff', fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px' }}>
                          ✓ WebP 1200x400
                        </span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isConvertingBanner || banners.length >= planInfo.maxBanners}
                      style={{
                        marginTop: '8px',
                        padding: '12px',
                        borderRadius: '10px',
                        backgroundColor: '#0284c7',
                        color: '#ffffff',
                        border: 'none',
                        fontWeight: 900,
                        fontSize: '0.92rem',
                        cursor: 'pointer',
                      }}
                    >
                      {banners.length >= planInfo.maxBanners ? 'Límite de Banners Alcanzado' : 'Guardar y Activar Banner'}
                    </button>
                  </form>
                </div>

                {/* Lista de Banners Activos */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Banners en Tu Tienda ({banners.length})
                  </h3>

                  {banners.map((b) => (
                    <div
                      key={b.id}
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '16px',
                        border: '1px solid #e2e8f0',
                        overflow: 'hidden',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                      }}
                    >
                      <div style={{ height: '140px', position: 'relative' }}>
                        <img src={b.image} alt={b.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', padding: '16px', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                          <h4 style={{ margin: '0 0 2px', fontSize: '1rem', fontWeight: 900 }}>{b.title}</h4>
                          <p style={{ margin: 0, fontSize: '0.75rem', color: '#f1f5f9' }}>{b.subtitle}</p>
                        </div>
                      </div>

                      <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fcfdfe' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <input
                            type="checkbox"
                            checked={b.active}
                            onChange={() => handleToggleBanner(b.id)}
                            style={{ width: '16px', height: '16px', accentColor: '#0284c7', cursor: 'pointer' }}
                          />
                          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: b.active ? '#16a34a' : '#64748b' }}>
                            {b.active ? 'Activo en Tienda' : 'Pausado'}
                          </span>
                        </div>

                        <button
                          onClick={() => handleDeleteBanner(b.id)}
                          style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', fontWeight: 700 }}
                        >
                          <Trash2 size={15} />
                          <span>Eliminar</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 4: INVENTARIO & STOCK EN ANCHO COMPLETO                 */}
          {/* ============================================================== */}
          {activeTab === 'inventory' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '14px' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Control de Inventario & Stock
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '3px 0 0' }}>
                    Ajusta unidades en tiempo real, monitorea precios de costo y márgenes por producto
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('createProduct')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    borderRadius: '999px',
                    backgroundColor: '#0284c7',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <Plus size={16} />
                  <span>Crear Nuevo Producto</span>
                </button>
              </div>

              {/* Barra de Filtros */}
              <div style={{ backgroundColor: '#ffffff', padding: '14px 18px', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '18px', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: '240px' }}>
                  <Search size={18} color="#94a3b8" />
                  <input
                    type="text"
                    placeholder="Buscar por nombre, SKU o categoría..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.88rem' }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Filter size={16} color="#64748b" />
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', backgroundColor: '#ffffff' }}
                  >
                    <option value="ALL">Todas las Categorías</option>
                    {customCategories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Tabla de Productos en Ancho Completo */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.78rem', textTransform: 'uppercase' }}>
                        <th style={{ padding: '14px 18px' }}>Producto</th>
                        <th style={{ padding: '14px 18px' }}>Categoría & SKU</th>
                        <th style={{ padding: '14px 18px' }}>Precio Venta</th>
                        <th style={{ padding: '14px 18px' }}>Costo / Margen</th>
                        <th style={{ padding: '14px 18px' }}>Stock Actual</th>
                        <th style={{ padding: '14px 18px' }}>Estado</th>
                        <th style={{ padding: '14px 18px', textAlign: 'right' }}>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products
                        .filter((p) => {
                          const matchesCat = filterCategory === 'ALL' || p.category === filterCategory;
                          const matchesSearch = !searchTerm || p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku?.toLowerCase().includes(searchTerm.toLowerCase());
                          return matchesCat && matchesSearch;
                        })
                        .map((prod) => {
                          const cost = prod.cost_price || prod.price * 0.5;
                          const profit = prod.price - cost;
                          const marginPct = prod.price > 0 ? Math.round((profit / prod.price) * 100) : 50;
                          return (
                            <tr key={prod.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                              <td style={{ padding: '14px 18px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                  <img
                                    src={prod.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'}
                                    alt={prod.name}
                                    style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover' }}
                                  />
                                  <div>
                                    <div style={{ fontWeight: 800, color: '#0b1528' }}>{prod.name}</div>
                                    <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
                                      {prod.variations?.sizes?.join(', ')}
                                    </span>
                                  </div>
                                </div>
                              </td>

                              <td style={{ padding: '14px 18px' }}>
                                <div style={{ fontWeight: 600, color: '#334155' }}>{prod.category}</div>
                                <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Ref: {prod.sku}</span>
                              </td>

                              <td style={{ padding: '14px 18px' }}>
                                <span style={{ fontWeight: 900, color: '#0b1528' }}>
                                  ${prod.price.toLocaleString('es-CO')}
                                </span>
                              </td>

                              <td style={{ padding: '14px 18px' }}>
                                <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                                  Costo: ${Math.round(cost).toLocaleString('es-CO')}
                                </div>
                                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#16a34a' }}>
                                  +${Math.round(profit).toLocaleString('es-CO')} ({marginPct}%)
                                </span>
                              </td>

                              {/* Ajustador de Stock Rápido */}
                              <td style={{ padding: '14px 18px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <button
                                    onClick={() => handleStockAdjust(prod.id, -1)}
                                    style={{ width: '26px', height: '26px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', cursor: 'pointer', fontWeight: 900 }}
                                  >
                                    -
                                  </button>
                                  <span style={{ fontWeight: 800, minWidth: '24px', textAlign: 'center', color: prod.stock <= 3 ? '#ef4444' : '#0b1528' }}>
                                    {prod.stock}
                                  </span>
                                  <button
                                    onClick={() => handleStockAdjust(prod.id, 1)}
                                    style={{ width: '26px', height: '26px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', cursor: 'pointer', fontWeight: 900 }}
                                  >
                                    +
                                  </button>
                                </div>
                              </td>

                              <td style={{ padding: '14px 18px' }}>
                                <button
                                  onClick={() => handleToggleActive(prod.id)}
                                  style={{
                                    border: 'none',
                                    borderRadius: '999px',
                                    padding: '4px 10px',
                                    fontSize: '0.72rem',
                                    fontWeight: 800,
                                    cursor: 'pointer',
                                    backgroundColor: prod.is_active ? '#dcfce7' : '#f1f5f9',
                                    color: prod.is_active ? '#16a34a' : '#64748b',
                                  }}
                                >
                                  {prod.is_active ? 'Visible en Tienda' : 'Pausado'}
                                </button>
                              </td>

                              <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                                <button
                                  onClick={() => handleDeleteProduct(prod.id)}
                                  style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer', padding: '6px' }}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 5: PEDIDOS WHATSAPP CRM (ANCHO COMPLETO)                */}
          {/* ============================================================== */}
          {activeTab === 'orders' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  Pedidos & Órdenes de WhatsApp
                </h2>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                  Gestiona las órdenes recibidas desde tu carrito de compras y responde con 1 clic
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {orders.map((o) => (
                  <div
                    key={o.id}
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
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                        <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528' }}>
                          {o.order_number}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                          {new Date(o.created_at).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>
                        👤 {o.customer_name} • 📱 +{o.customer_phone}
                      </div>

                      <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                        {o.items?.map((it, idx) => (
                          <span key={idx}>
                            {it.quantity}x {it.product_name} ({it.size || 'Estándar'} / {it.color || 'Color'})
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528' }}>
                          ${o.total.toLocaleString('es-CO')}
                        </div>
                        <span style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 700 }}>
                          Sin comisiones (0%)
                        </span>
                      </div>

                      {/* Selector de Estado */}
                      <select
                        value={o.status}
                        onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                        style={{
                          padding: '8px 12px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          backgroundColor: o.status === 'CONFIRMED' ? '#dcfce7' : o.status === 'SHIPPED' ? '#e0f2fe' : '#fef3c7',
                          color: o.status === 'CONFIRMED' ? '#166534' : o.status === 'SHIPPED' ? '#0369a1' : '#92400e',
                        }}
                      >
                        <option value="CONFIRMED">Confirmado</option>
                        <option value="SHIPPED">En Camino / Despachado</option>
                        <option value="DELIVERED">Entregado</option>
                        <option value="CANCELLED">Cancelado</option>
                      </select>

                      <button
                        onClick={() => openWhatsAppWithOrder(o)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '10px 16px',
                          borderRadius: '10px',
                          backgroundColor: '#10b981',
                          color: '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.85rem',
                          border: 'none',
                          cursor: 'pointer',
                        }}
                      >
                        <MessageCircle size={16} />
                        <span>Abrir Chat WhatsApp</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 6: REVISTA DIGITAL PDF & FLIPBOOK (ANCHO COMPLETO)      */}
          {/* ============================================================== */}
          {activeTab === 'magazine' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Catálogo Revista Digital 3D & PDF
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                    Visualizador estilo Ésika / Avon de 2 páginas con hojas que se pasan interactivamente
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <Link
                    to={`/revista/${store?.slug}`}
                    target="_blank"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      borderRadius: '999px',
                      backgroundColor: '#0284c7',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      textDecoration: 'none',
                    }}
                  >
                    <BookOpen size={16} />
                    <span>Abrir Revista 3D en Vivo</span>
                    <ExternalLink size={14} />
                  </Link>

                  <button
                    onClick={() => {
                      showToast('Generando archivo PDF para impresión...');
                      downloadStorePdfCatalog(store, products);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      borderRadius: '999px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #cbd5e1',
                      color: '#0b1528',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                    }}
                  >
                    <Download size={16} />
                    <span>Descargar PDF</span>
                  </button>
                </div>
              </div>

              {/* Vista Previa de la Revista */}
              <div
                style={{
                  backgroundColor: '#0f172a',
                  borderRadius: '24px',
                  padding: '40px 20px',
                  textAlign: 'center',
                  color: '#ffffff',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
                }}
              >
                <BookOpen size={48} color="#38bdf8" style={{ margin: '0 auto 16px' }} />
                <h3 style={{ fontSize: '1.4rem', fontWeight: 900, margin: '0 0 8px' }}>
                  Revista Interactiva de 2 Hojas Lista para Compartir
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto 24px', lineHeight: 1.5 }}>
                  Tus clientes pueden hojear tus {products.length} productos con efecto realista de papel y pedir por WhatsApp directamente desde cada página.
                </p>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '12px' }}>
                  <span style={{ fontSize: '0.85rem', color: '#e2e8f0' }}>Enlace público de tu revista:</span>
                  <strong style={{ color: '#38bdf8' }}>tienda-zeply.vercel.app/revista/{store?.slug}</strong>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 7: MARCA & CÓDIGO QR PARA EMPAQUES (ANCHO COMPLETO)     */}
          {/* ============================================================== */}
          {activeTab === 'branding' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  Marca & Código QR para Packaging
                </h2>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                  Genera códigos QR de alta resolución listos para imprimir en bolsas, cajas, tarjetas y etiquetas
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
                {/* Visualizador QR */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '32px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                  <div
                    style={{
                      width: '200px',
                      height: '200px',
                      margin: '0 auto 20px',
                      padding: '16px',
                      borderRadius: '16px',
                      backgroundColor: '#ffffff',
                      border: '2px solid #0b1528',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://tienda-zeply.vercel.app/tienda/${store?.slug}`}
                      alt="Código QR de Tienda"
                      style={{ width: '100%', height: '100%' }}
                    />
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
                    {store?.name}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 18px' }}>
                    Escanea para ver la Tienda Online y Catálogo
                  </p>

                  <a
                    href={`https://api.qrserver.com/v1/create-qr-code/?size=1000x1000&data=https://tienda-zeply.vercel.app/tienda/${store?.slug}`}
                    download="codigo-qr-tienda.png"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '11px 20px',
                      borderRadius: '999px',
                      backgroundColor: '#0284c7',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.88rem',
                      textDecoration: 'none',
                    }}
                  >
                    <Download size={16} />
                    <span>Descargar QR en Alta Definición (PNG)</span>
                  </a>
                </div>

                {/* Consejos para empaques */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '32px', border: '1px solid #e2e8f0' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', marginBottom: '14px' }}>
                    💡 Cómo usar tu Código QR:
                  </h3>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.88rem', color: '#475569', lineHeight: 1.8 }}>
                    <li><strong>Pegatinas y stickers:</strong> colócalos en el cierre de tus bolsas o cajas de envío.</li>
                    <li><strong>Tarjetas de agradecimiento:</strong> invita a tus clientes a ver nuevos lanzamientos escaneando el QR.</li>
                    <li><strong>Stands y ferias:</strong> tus clientes pueden ver tu catálogo completo aunque no tengas todas las referencias en exhibición física.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 8: MI PLAN & BENEFICIOS ACUMULATIVOS                    */}
          {/* ============================================================== */}
          {activeTab === 'plan' && (
            <div style={{ width: '100%' }}>
              <div style={{ marginBottom: '22px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  Mi Suscripción & Límites de Plan
                </h2>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                  Planes diseñados para comerciantes y marcas colombianas con 7 días de prueba gratis
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {Object.entries(PLAN_LIMITS).map(([key, p]) => {
                  const isCurrent = store?.plan === key;
                  return (
                    <div
                      key={key}
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '20px',
                        padding: '28px',
                        border: isCurrent ? '2px solid #0284c7' : '1px solid #e2e8f0',
                        position: 'relative',
                        boxShadow: isCurrent ? '0 8px 24px rgba(2, 132, 199, 0.15)' : 'none',
                      }}
                    >
                      {isCurrent && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '-12px',
                            right: '24px',
                            backgroundColor: '#0284c7',
                            color: '#ffffff',
                            fontSize: '0.72rem',
                            fontWeight: 900,
                            padding: '4px 12px',
                            borderRadius: '999px',
                            textTransform: 'uppercase',
                          }}
                        >
                          Tu Plan Actual
                        </span>
                      )}

                      <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
                        {p.name}
                      </h3>
                      <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0284c7', fontFamily: 'var(--font-display)', margin: '10px 0 16px' }}>
                        ${p.priceCOP.toLocaleString('es-CO')} <span style={{ fontSize: '0.85rem', color: '#64748b' }}>/ mes</span>
                      </div>

                      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem', color: '#475569' }}>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Check size={16} color="#16a34a" />
                          <span>Hasta <strong>{p.maxProducts === 9999 ? 'Ilimitados' : p.maxProducts} productos</strong> en catálogo</span>
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Check size={16} color="#16a34a" />
                          <span>Hasta <strong>{p.maxBanners} banners</strong> promocionales</span>
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Check size={16} color="#16a34a" />
                          <span>Tienda online con carrito deslizante</span>
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Check size={16} color="#16a34a" />
                          <span>Pedidos ilimitados a WhatsApp (0% comisión)</span>
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Check size={16} color="#16a34a" />
                          <span>Generador de Código QR para empaques</span>
                        </li>
                        {key !== 'BASIC' && (
                          <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Check size={16} color="#16a34a" />
                            <span>Revista Digital interactiva Flipbook 3D</span>
                          </li>
                        )}
                        {key === 'PRO' && (
                          <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Check size={16} color="#16a34a" />
                            <span>Pasarela de pagos en línea (Wompi, PSE, Tarjetas)</span>
                          </li>
                        )}
                      </ul>

                      <button
                        onClick={() => {
                          if (isCurrent) return;
                          setStore({ ...store, plan: key });
                          localStorage.setItem('zeply_client_session', JSON.stringify({ ...store, plan: key }));
                          showToast(`Plan actualizado a ${p.name}`);
                        }}
                        style={{
                          width: '100%',
                          padding: '12px',
                          borderRadius: '10px',
                          border: isCurrent ? '1px solid #cbd5e1' : 'none',
                          backgroundColor: isCurrent ? '#f8fafc' : '#0284c7',
                          color: isCurrent ? '#64748b' : '#ffffff',
                          fontWeight: 800,
                          fontSize: '0.88rem',
                          cursor: isCurrent ? 'default' : 'pointer',
                        }}
                      >
                        {isCurrent ? 'Plan Activo' : `Cambiar a ${p.name}`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
