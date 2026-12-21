import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import EmyLandingFunnel from '../components/EmyLandingFunnel';
import ClothingShoesLanding from '../components/templates/clothing-and-shoes/ClothingShoesLanding';
import JewelryLanding from '../components/templates/jewelry-luxury/JewelryLanding';
import FragranceLanding from '../components/templates/fragrance-luxury/FragranceLanding';
import FragranceNoirLanding from '../components/templates/fragrance-noir/FragranceNoirLanding';
import {
  ShoppingBag,
  Search,
  MessageCircle,
  X,
  Plus,
  Minus,
  Trash2,
  Check,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Phone,
  MapPin,
  Clock,
  CreditCard,
  QrCode,
  Filter,
  Sliders,
  Menu,
  Eye,
  Star,
  Share2
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import CheckoutGateways from '../components/store/CheckoutGateways';
import confetti from 'canvas-confetti';

// Iconos oficiales de Redes Sociales en SVG de alta resolución
const InstagramLogo = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#ig-grad-store)" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    <defs>
      <linearGradient id="ig-grad-store" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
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

const WhatsAppOfficialLogo = ({ size = 20, color = "#25D366" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.04 3.67C16.59 3.67 20.28 7.37 20.28 11.92C20.28 16.47 16.59 20.17 12.04 20.17C10.61 20.17 9.22 19.8 8.01 19.08L7.72 18.91L4.6 19.73L5.43 16.69L5.24 16.39C4.46 15.15 4.05 13.72 4.05 11.91C4.05 7.37 7.48 3.67 12.04 3.67ZM16.57 14.53C16.32 14.41 15.1 13.81 14.87 13.73C14.65 13.65 14.48 13.61 14.32 13.85C14.15 14.1 13.68 14.65 13.54 14.82C13.39 14.98 13.25 15 13 14.88C12.75 14.75 11.95 14.49 11 13.64C10.26 12.98 9.76 12.16 9.61 11.91C9.47 11.66 9.6 11.53 9.72 11.41C9.83 11.3 9.97 11.12 10.09 10.98C10.22 10.83 10.26 10.73 10.34 10.56C10.43 10.4 10.38 10.25 10.32 10.13C10.26 10.01 9.76 8.79 9.56 8.28C9.36 7.79 9.15 7.85 9 7.85C8.85 7.84 8.68 7.84 8.52 7.84C8.35 7.84 8.08 7.9 7.85 8.15C7.62 8.4 6.98 9 6.98 10.22C6.98 11.44 7.87 12.61 8 12.78C8.12 12.94 9.75 15.45 12.24 16.53C12.83 16.79 13.29 16.94 13.65 17.06C14.25 17.25 14.79 17.22 15.22 17.16C15.7 17.09 16.7 16.56 16.91 15.97C17.11 15.39 17.11 14.89 17.05 14.79C16.99 14.69 16.82 14.65 16.57 14.53Z"/>
  </svg>
);


export default function StoreFront() {
  const { slug, productId } = useParams();
  const [searchParams] = useSearchParams();

  // Estados de Tienda y Configuración
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);

  // Modo de Vista: 'home' (Destacados + Novedades), 'catalog' (Catálogo completo con sidebar de filtros), 'product' (Detalle individual)
  const [viewMode, setViewMode] = useState('home');
  const [selectedProductDetail, setSelectedProductDetail] = useState(null);
  const [detailSelectedImage, setDetailSelectedImage] = useState(0);

  // Menú Hamburguesa Móvil
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Dropdown de Categorías en Header
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);

  // Carrusel Infinito de 4 Cards en Productos Más Destacados
  const [featuredSlideIndex, setFeaturedSlideIndex] = useState(0);
  const [isFeaturedPaused, setIsFeaturedPaused] = useState(false);
  // Carrusel de 4 Cards en Productos Sugeridos (Vista Producto Individual)
  const [suggestedSlideIndex, setSuggestedSlideIndex] = useState(0);
  // Tema Seleccionado (Toluca, Baires, Élixir, Atlántico, Ipanema, Recife)
  const [activeThemeId, setActiveThemeId] = useState(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search);
      const urlTheme = p.get('theme');
      if (urlTheme) return urlTheme;
    }
    return 'toluca-electronics';
  });
  const categoriesMenuTimeoutRef = useRef(null);
  const [isMobileScreen, setIsMobileScreen] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const [isWhatsAppTooltipHovered, setIsWhatsAppTooltipHovered] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobileScreen(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Animación de Bolsito Volador al Carrito
  const [flyingBag, setFlyingBag] = useState(null);
  const [cartBadgeBouncing, setCartBadgeBouncing] = useState(false);
  const [addedToCartToast, setAddedToCartToast] = useState('');

  // Cupones de descuento en carrito (Estilo Tiendanube)
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // Filtros de Catálogo Completo y Paginación
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [filterBrand, setFilterBrand] = useState('ALL');
  const [filterSize, setFilterSize] = useState('ALL');
  const [filterColor, setFilterColor] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-asc', 'price-desc', 'name'
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;

  // Configuración de Envíos
  const [shippingRates, setShippingRates] = useState([
    { city: 'Bogotá D.C. (Local)', price: 9500, time: '1 a 2 días hábiles' },
    { city: 'Medellín & Valle de Aburrá', price: 12000, time: '1 a 2 días hábiles' },
    { city: 'Cali & Valle del Cauca', price: 13000, time: '2 a 3 días hábiles' },
    { city: 'Barranquilla & Costa Atlántica', price: 14500, time: '2 a 3 días hábiles' },
    { city: 'Bucaramanga & Santanderes', price: 13500, time: '2 días hábiles' },
    { city: 'Eje Cafetero (Pereira, Manizales, Armenia)', price: 12500, time: '2 días hábiles' },
    { city: 'Resto del País / Destinos Especiales', price: 18000, time: '3 a 5 días hábiles' },
  ]);
  const [activeCarriers, setActiveCarriers] = useState([
    'Inter Rapidísimo',
    'Coordinadora',
    'Servientrega',
  ]);

  // Carrito de Compras (Drawer lateral)
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart', 'checkout', 'success'
  
  // Formulario Inteligente de Checkout
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    department: 'Cundinamarca',
    city: 'Bogotá D.C. (Local)',
    barrio: '',
    address: '',
    deliveryMethod: 'delivery', // 'delivery', 'pickup'
    carrier: 'Inter Rapidísimo',
    notes: '',
  });

  // Selección de variantes de productos en la grid
  const [selectedVariants, setSelectedVariants] = useState({});
  // Modal de Pedido Directo por WhatsApp (1-Producto)
  const [isDirectWhatsAppOpen, setIsDirectWhatsAppOpen] = useState(false);
  const [directProduct, setDirectProduct] = useState(null);
  const [directQuantity, setDirectQuantity] = useState(1);
  const [directCustomerInfo, setDirectCustomerInfo] = useState({
    name: '',
    phone: '',
    city: 'Bogotá D.C. (Local)',
    barrio: '',
    address: '',
    notes: '',
  });

  // Modales de Políticas Legales en el Footer
  const [policyModalType, setPolicyModalType] = useState(null); // 'terms', 'shipping', 'returns', null


  useEffect(() => {
    loadStoreData();
  }, [slug]);

  // Rotación automática de banners
  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setActiveBannerIndex((prev) => (prev + 1) % banners.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [banners.length]);

  // Deslizamiento automático pausado del carrusel de destacados (4 cards en pantalla)
  useEffect(() => {
    if (products.length <= 4 || isFeaturedPaused) return;
    const timer = setInterval(() => {
      setFeaturedSlideIndex((prev) => (prev + 1) % Math.max(1, products.slice(0, 12).length - 3));
    }, 4500);
    return () => clearInterval(timer);
  }, [products.length, isFeaturedPaused]);

  const loadStoreData = async () => {
    setLoading(true);
    const targetSlug = slug || 'aura-moda';

    // 1. Cargar desde sesión o Supabase
    const localSession = localStorage.getItem('zeply_client_session');
    let foundStore = null;

    if (localSession) {
      try {
        const parsed = JSON.parse(localSession);
        if (parsed.slug === targetSlug || !slug) {
          foundStore = parsed;
        }
      } catch (e) {
        console.warn(e);
      }
    }

    if (!foundStore) {
      try {
        const { data: dbStore } = await supabase
          .from('tenants')
          .select('*')
          .eq('slug', targetSlug)
          .single();
        if (dbStore) foundStore = dbStore;
      } catch (err) {
        console.warn('Fallback tienda:', err);
      }
    }

    if (!foundStore) {
      foundStore = {
        id: 'tenant-demo',
        name: 'Aura Moda & Joyería',
        slug: targetSlug,
        whatsapp: '573124567890',
        niche: 'ropa',
        primary_color: '#0284c7',
        currency: 'COP',
        currency_symbol: '$',
        plan: 'STARTER',
      };
    }

    // Cargar redes sociales guardadas en perfil
    const storedSocial = localStorage.getItem(`zeply_store_social_${foundStore.slug}`);
    if (storedSocial) {
      try {
        foundStore.social = JSON.parse(storedSocial);
      } catch (e) {
        console.warn(e);
      }
    } else if (foundStore.instagram || foundStore.tiktok || foundStore.facebook) {
      foundStore.social = {
        instagram: foundStore.instagram,
        tiktok: foundStore.tiktok,
        facebook: foundStore.facebook,
        whatsapp: foundStore.whatsapp,
      };
    } else {
      foundStore.social = {
        instagram: 'auramodacol',
        tiktok: 'auramodaofficial',
        facebook: 'auramodajoyeria',
        whatsapp: foundStore.whatsapp || '573124567890',
      };
    }

    // Cargar colores personalizados si existen
    const storedColors = localStorage.getItem(`zeply_store_colors_${foundStore.slug}`);
    if (storedColors) {
      try {
        foundStore.colors = JSON.parse(storedColors);
      } catch (e) {
        console.warn(e);
      }
    }



    setStore(foundStore);

    // Cargar Tema Seleccionado (Prioridad: ?theme= de la URL para modo demo)
    const urlTheme = searchParams.get('theme');
    const storedTheme = urlTheme || localStorage.getItem(`zeply_theme_${foundStore.slug}`);
    if (storedTheme) {
      setActiveThemeId(storedTheme);
    }
    const storedShipping = localStorage.getItem(`zeply_store_shipping_${foundStore.slug}`);
    if (storedShipping) {
      try {
        const parsedShip = JSON.parse(storedShipping);
        if (parsedShip.rates) setShippingRates(parsedShip.rates);
        if (parsedShip.carriers) {
          setActiveCarriers(parsedShip.carriers.filter((c) => c.active).map((c) => c.name));
        }
      } catch (e) {
        console.warn(e);
      }
    }

    // 2. Cargar Productos
    const localProds = localStorage.getItem(`zeply_store_products_${foundStore.slug}`);
    let loadedProds = [];

    if (localProds) {
      try {
        loadedProds = JSON.parse(localProds);
      } catch (e) {
        console.warn(e);
      }
    }

    if (!loadedProds || loadedProds.length === 0) {
      loadedProds = [
        {
          id: 'prod-1',
          name: 'Chaqueta Bomber Aviator Cuero Genuino',
          description: 'Cuero premium con forro térmico satinado y cremalleras metálicas reforzadas.',
          price: 295000,
          compare_at_price: 390000,
          category: 'Chaquetas & Abrigos',
          brand: 'Aura Collection',
          stock: 18,
          sku: 'BOM-01',
          images: [
            'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&auto=format&fit=crop&q=80',
          ],
          colorImages: {
            'Negro': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
            'Beige': 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&auto=format&fit=crop&q=80',
          },
          variations: { sizes: ['S', 'M', 'L', 'XL'], colors: ['Negro', 'Beige'] },
          is_active: true,
        },
        {
          id: 'prod-2',
          name: 'Vestido Midi Silk Floral Garden',
          description: 'Confección en seda estampada con caída fluida y lazo en cintura.',
          price: 189000,
          compare_at_price: 250000,
          category: 'Vestidos',
          brand: 'Aura Elegance',
          stock: 12,
          sku: 'VES-02',
          images: [
            'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&auto=format&fit=crop&q=80',
          ],
          colorImages: {
            'Rosa Pastel': 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80',
            'Blanco': 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&auto=format&fit=crop&q=80',
          },
          variations: { sizes: ['XS', 'S', 'M'], colors: ['Rosa Pastel', 'Blanco'] },
          is_active: true,
        },
        {
          id: 'prod-3',
          name: 'Camisa Oversize Algodón Pima Blanco',
          description: 'Básico esencial de alta densidad 240g con cuello reforzado.',
          price: 119000,
          compare_at_price: 150000,
          category: 'Básicos',
          brand: 'Aura Essentials',
          stock: 20,
          sku: 'CAM-03',
          images: [
            'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop&q=80',
          ],
          variations: { sizes: ['S', 'M', 'L'], colors: ['Blanco', 'Negro'] },
          is_active: true,
        },
        {
          id: 'prod-4',
          name: 'Reloj Cronógrafo Signature Black Edition',
          description: 'Maquinaria de cuarzo japonesa, cristal de zafiro antirreflejo y correa de cuero genuino.',
          price: 420000,
          compare_at_price: 490000,
          category: 'Relojes & Accesorios',
          stock: 8,
          sku: 'REL-03',
          images: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
          ],
          variations: { sizes: ['Única'], colors: ['Negro Mate', 'Plata'] },
          is_active: true,
        },
        {
          id: 'prod-5',
          name: 'Anillo Solitario Oro 18K & Circonia Suiza',
          description: 'Engaste clásico de 6 uñas con gema central de 2 quilates certificada.',
          price: 289000,
          compare_at_price: 350000,
          category: 'Joyería Fina',
          stock: 14,
          sku: 'ANI-04',
          images: [
            'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
          ],
          variations: { sizes: ['Talla 6', 'Talla 7', 'Talla 8'], colors: ['Oro Amarillo', 'Oro Blanco'] },
          is_active: true,
        },
        {
          id: 'prod-6',
          name: 'Pantalón Cargo Wide-Leg Oversize Drill',
          description: 'Algodón drill de alto gramaje con bolsillos funcionales y ajuste tobillero.',
          price: 165000,
          compare_at_price: 210000,
          category: 'Pantalones & Jeans',
          stock: 22,
          sku: 'CAR-05',
          images: [
            'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80',
          ],
          variations: { sizes: ['S', 'M', 'L'], colors: ['Verde Militar', 'Negro'] },
          is_active: true,
        },
        {
          id: 'prod-7',
          name: 'Blazer Entallado Crepe Elegance',
          description: 'Sastrería contemporánea con solapas italianas y botones dorados de colección.',
          price: 245000,
          compare_at_price: 320000,
          category: 'Chaquetas & Abrigos',
          stock: 9,
          sku: 'BLZ-06',
          images: [
            'https://images.unsplash.com/photo-1544441893-675973e31985?w=600&auto=format&fit=crop&q=80',
          ],
          variations: { sizes: ['XS', 'S', 'M', 'L'], colors: ['Blanco', 'Negro'] },
          is_active: true,
        },
        {
          id: 'prod-8',
          name: 'Cadena Eslabón Cubano Plata Ley 925',
          description: 'Eslabones macizos diamantados de 55cm con broche de seguridad reforzado.',
          price: 185000,
          compare_at_price: 220000,
          category: 'Joyería Fina',
          stock: 15,
          sku: 'CAD-08',
          images: [
            'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
          ],
          variations: { sizes: ['50 cm', '55 cm', '60 cm'], colors: ['Plata Brillante'] },
          is_active: true,
        },
      ];
    }

    // Asegurar que siempre contenga al menos 8 productos para carrusel fluido
    if (loadedProds && loadedProds.length < 8) {
      const existingIds = new Set(loadedProds.map((p) => String(p.id)));
      const extraItems = [
        {
          id: 'prod-4',
          name: 'Reloj Cronógrafo Signature Black Edition',
          description: 'Maquinaria de cuarzo japonesa, cristal de zafiro antirreflejo y correa de cuero.',
          price: 420000,
          compare_at_price: 490000,
          category: 'Relojes & Accesorios',
          stock: 8,
          sku: 'REL-03',
          images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'],
          variations: { sizes: ['Única'], colors: ['Negro Mate', 'Plata'] },
          is_active: true,
        },
        {
          id: 'prod-5',
          name: 'Anillo Solitario Oro 18K & Circonia Suiza',
          description: 'Engaste clásico de 6 uñas con gema central de 2 quilates certificada.',
          price: 289000,
          compare_at_price: 350000,
          category: 'Joyería Fina',
          stock: 14,
          sku: 'ANI-04',
          images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80'],
          variations: { sizes: ['Talla 6', 'Talla 7', 'Talla 8'], colors: ['Oro Amarillo', 'Oro Blanco'] },
          is_active: true,
        },
        {
          id: 'prod-6',
          name: 'Pantalón Cargo Wide-Leg Oversize Drill',
          description: 'Algodón drill de alto gramaje con bolsillos funcionales.',
          price: 165000,
          compare_at_price: 210000,
          category: 'Pantalones & Jeans',
          stock: 22,
          sku: 'CAR-05',
          images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80'],
          variations: { sizes: ['S', 'M', 'L'], colors: ['Verde Militar', 'Negro'] },
          is_active: true,
        },
        {
          id: 'prod-7',
          name: 'Blazer Entallado Crepe Elegance',
          description: 'Sastrería contemporánea con solapas italianas y botones dorados.',
          price: 245000,
          compare_at_price: 320000,
          category: 'Chaquetas & Abrigos',
          stock: 9,
          sku: 'BLZ-06',
          images: ['https://images.unsplash.com/photo-1544441893-675973e31985?w=600&auto=format&fit=crop&q=80'],
          variations: { sizes: ['XS', 'S', 'M', 'L'], colors: ['Blanco', 'Negro'] },
          is_active: true,
        },
        {
          id: 'prod-8',
          name: 'Cadena Eslabón Cubano Plata Ley 925',
          description: 'Eslabones macizos diamantados de 55cm con broche de seguridad reforzado.',
          price: 185000,
          compare_at_price: 220000,
          category: 'Joyería Fina',
          stock: 15,
          sku: 'CAD-08',
          images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80'],
          variations: { sizes: ['50 cm', '55 cm', '60 cm'], colors: ['Plata Brillante'] },
          is_active: true,
        },
      ];
      const missing = extraItems.filter((it) => !existingIds.has(it.id));
      loadedProds = [...loadedProds, ...missing];
      try {
        localStorage.setItem(`zeply_store_products_${foundStore.slug}`, JSON.stringify(loadedProds));
      } catch (e) {}
    }

    setProducts(loadedProds);
    const cats = Array.from(new Set(loadedProds.map((p) => p.category).filter(Boolean)));
    setCategories(cats);
    const brs = Array.from(new Set(loadedProds.map((p) => p.brand).filter(Boolean)));
    setBrands(brs);

    // 3. Cargar Banners
    const localBanners = localStorage.getItem(`zeply_store_banners_${foundStore.slug}`);
    let loadedBanners = [];
    if (localBanners) {
      try {
        loadedBanners = JSON.parse(localBanners);
      } catch (e) {
        console.warn(e);
      }
    }

    if (!loadedBanners || loadedBanners.length === 0) {
      loadedBanners = [
        {
          id: 'banner-1',
          title: 'Nueva Colección Exclusiva 2026',
          subtitle: 'Envíos a todo el país • Compra fácil y directa a WhatsApp',
          buttonText: 'Explorar Catálogo',
          image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=80',
          active: true,
        },
        {
          id: 'banner-2',
          title: 'Hasta 30% OFF en Referencias Seleccionadas',
          subtitle: 'Precios especiales por tiempo limitado con garantía directa',
          buttonText: 'Ver Descuentos',
          image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&auto=format&fit=crop&q=80',
          active: true,
        },
      ];
    }

    setBanners(loadedBanners.filter((b) => b.active));
    setLoading(false);
  };

  const handleVariantSelect = (productId, key, value) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: {
        ...(prev[productId] || {}),
        [key]: value,
      },
    }));
  };

  // Agregar al Carrito
  const addToCart = (product) => {
    const productVariants = selectedVariants[product.id] || {};
    const defaultSize = product.variations?.sizes?.[0] || 'Única';
    const defaultColor = product.variations?.colors?.[0] || 'Estándar';

    const chosenSize = productVariants.size || defaultSize;
    const chosenColor = productVariants.color || defaultColor;

    const cartItemId = `${product.id}-${chosenSize}-${chosenColor}`;

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prevCart.map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prevCart,
        {
          cartItemId,
          product,
          size: chosenSize,
          color: chosenColor,
          quantity: 1,
          unitPrice: product.price,
        },
      ];
    });

    // Animación de bolsito volador y rebote en carrito (NO abre el cajón automáticamente)
    setCartBadgeBouncing(true);
    setTimeout(() => setCartBadgeBouncing(false), 600);
    setAddedToCartToast(`✓ ¡Agregado a tu bolsa! "${product.name}" listo.`);
    setTimeout(() => setAddedToCartToast(''), 3500);
  };

  const updateCartQuantity = (cartItemId, delta) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartItemId !== cartItemId));
  };

  const cartSubtotal = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Descuento por cupón aplicado (Estilo Tiendanube)
  const couponDiscountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.type === 'percentage') {
      return Math.round((cartSubtotal * appliedCoupon.value) / 100);
    }
    if (appliedCoupon.type === 'fixed') {
      return Math.min(cartSubtotal, appliedCoupon.value);
    }
    return 0; // free_shipping se refleja en costo de envío
  }, [appliedCoupon, cartSubtotal]);

  // Calcular costo de envío según ciudad y umbral de envío gratis
  const selectedShippingRate = useMemo(() => {
    if (customerInfo.deliveryMethod === 'pickup') return { price: 0, text: 'Gratis (Retiro en Local)' };
    if (appliedCoupon?.type === 'free_shipping') return { price: 0, text: '¡Envío Gratis con Cupón!' };
    if (cartSubtotal >= 150000) return { price: 0, text: '¡Envío Gratis Aplicado!' };
    const matched = shippingRates.find((r) => r.city === customerInfo.city) || shippingRates[0];
    return { price: matched?.price || 12000, text: `$${(matched?.price || 12000).toLocaleString('es-CO')} COP` };
  }, [customerInfo.city, customerInfo.deliveryMethod, cartSubtotal, shippingRates, appliedCoupon]);

  const cartGrandTotal = Math.max(0, cartSubtotal - couponDiscountAmount + selectedShippingRate.price);

  const handleApplyCoupon = (e) => {
    if (e) e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    let storeCoupons = [];
    try {
      const stored = localStorage.getItem(`zeply_coupons_${slug}`);
      if (stored) storeCoupons = JSON.parse(stored);
    } catch (err) {}

    if (!storeCoupons || storeCoupons.length === 0) {
      storeCoupons = [
        { code: 'PROMO10', type: 'percentage', value: 10, minPurchase: 0, active: true },
        { code: 'ENVIOGRATIS', type: 'free_shipping', value: 0, minPurchase: 0, active: true },
        { code: 'VIP20K', type: 'fixed', value: 20000, minPurchase: 0, active: true },
      ];
    }

    const matched = storeCoupons.find((c) => c.code.toUpperCase() === code && c.active);
    if (!matched) {
      setCouponError('Cupón inválido o expirado.');
      return;
    }

    if (matched.minPurchase && cartSubtotal < matched.minPurchase) {
      setCouponError(`Este cupón requiere una compra mínima de $${Number(matched.minPurchase).toLocaleString('es-CO')} COP.`);
      return;
    }

    setAppliedCoupon(matched);
    setCouponError('');
  };

  // Enviar Pedido a WhatsApp
  const handleSendWhatsAppOrder = async (e) => {
    if (e) e.preventDefault();

    if (!customerInfo.name || !customerInfo.phone) {
      alert('Por favor ingresa tu nombre y número de WhatsApp.');
      return;
    }

    const orderNumber = Math.floor(1000 + Math.random() * 9000);

    let orderText = `🛍️ *¡NUEVO PEDIDO DESDE TIENDA ONLINE!*\n`;
    orderText += `*Tienda:* ${store.name}\n`;
    orderText += `*Orden #:* #${orderNumber}\n\n`;
    orderText += `👤 *Cliente:* ${customerInfo.name}\n`;
    orderText += `📱 *WhatsApp:* ${customerInfo.phone}\n`;
    orderText += `🏙️ *Ciudad / Dpto:* ${customerInfo.city} (${customerInfo.department})\n`;
    orderText += `🏘️ *Barrio / Sector:* ${customerInfo.barrio || 'Centro'}\n`;
    orderText += `📍 *Dirección:* ${customerInfo.address || 'Acordar por chat'}\n`;
    orderText += `🚚 *Método:* ${customerInfo.deliveryMethod === 'delivery' ? 'Envío a Domicilio' : 'Retiro en Tienda'}\n`;
    if (customerInfo.deliveryMethod === 'delivery') {
      orderText += `📦 *Transportadora:* ${customerInfo.carrier}\n`;
      orderText += `💵 *Costo Envío:* ${selectedShippingRate.text}\n`;
    }
    if (customerInfo.notes) {
      orderText += `📝 *Notas:* ${customerInfo.notes}\n`;
    }
    orderText += `\n📦 *DETALLE DE PRODUCTOS:*\n`;

    cart.forEach((item, index) => {
      orderText += `${index + 1}. *${item.product.name}*\n`;
      orderText += `   • Talla: ${item.size} | Color: ${item.color}\n`;
      orderText += `   • Cantidad: ${item.quantity} x $${item.unitPrice.toLocaleString('es-CO')} COP\n`;
      orderText += `   • Subtotal: $${(item.unitPrice * item.quantity).toLocaleString('es-CO')} COP\n`;
    });

    if (appliedCoupon) {
      orderText += `\n🎟️ *Cupón Aplicado:* ${appliedCoupon.code} (-$${couponDiscountAmount.toLocaleString('es-CO')} COP)`;
    }

    orderText += `\n💰 *TOTAL A PAGAR: $${cartGrandTotal.toLocaleString('es-CO')} COP*\n\n`;
    orderText += `Hola, deseo confirmar este pedido para coordinar el pago y la entrega. ¡Muchas gracias!`;

    // Guardar orden en el dashboard de la tienda
    const newOrderObj = {
      id: `ord-${Date.now()}`,
      order_number: `#${orderNumber}`,
      customer_name: `${customerInfo.name} (${customerInfo.city})`,
      customer_phone: customerInfo.phone,
      city: customerInfo.city,
      barrio: customerInfo.barrio || '',
      address: customerInfo.address,
      notes: customerInfo.notes || '',
      items: cart.map((i) => ({
        product_name: i.product.name,
        quantity: i.quantity,
        size: i.size,
        color: i.color,
        price: i.unitPrice,
      })),
      total: cartGrandTotal,
      status: 'CONFIRMED',
      created_at: new Date().toISOString(),
    };

    const existingOrders = JSON.parse(localStorage.getItem(`zeply_store_orders_${store.slug}`) || '[]');
    localStorage.setItem(`zeply_store_orders_${store.slug}`, JSON.stringify([newOrderObj, ...existingOrders]));

    confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    setCheckoutStep('success');

    const cleanPhone = (store.whatsapp || '573124567890').replace(/\D/g, '');
    const encodedMsg = encodeURIComponent(orderText);
    const waUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodedMsg}`;

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 400);
  };

  // Abrir Modal de Pedido Directo por WhatsApp
  const handleOpenDirectWhatsAppModal = (prod) => {
    setDirectProduct(prod);
    setDirectQuantity(1);
    setDirectCustomerInfo((prev) => ({
      ...prev,
      name: customerInfo.name || '',
      phone: customerInfo.phone || '',
      city: customerInfo.city || 'Bogotá D.C. (Local)',
      barrio: customerInfo.barrio || '',
      address: customerInfo.address || '',
    }));
    setIsDirectWhatsAppOpen(true);
  };

  // Enviar Pedido Directo por WhatsApp (1 Producto)
  const handleSendDirectWhatsAppOrder = (e) => {
    e.preventDefault();
    if (!directProduct) return;
    const variant = selectedVariants[directProduct.id] || {};
    const chosenSize = variant.size || directProduct.variations?.sizes?.[0] || 'Estándar';
    const chosenColor = variant.color || directProduct.variations?.colors?.[0] || 'Original';

    const matchedRate = shippingRates.find((r) => r.city === directCustomerInfo.city) || shippingRates[0] || { price: 10000 };
    const unitPrice = directProduct.price;
    const subtotal = unitPrice * directQuantity;
    const shippingPrice = subtotal >= 150000 ? 0 : matchedRate.price;
    const grandTotal = subtotal + shippingPrice;
    const orderNumber = Math.floor(1000 + Math.random() * 9000);

    let text = `🛍️ *¡PEDIDO DIRECTO A WHATSAPP!*\n`;
    text += `*Tienda:* ${store.name}\n`;
    text += `*Orden #:* #${orderNumber}\n\n`;
    text += `👤 *Cliente:* ${directCustomerInfo.name}\n`;
    text += `📱 *WhatsApp:* ${directCustomerInfo.phone}\n`;
    text += `🏙️ *Ciudad:* ${directCustomerInfo.city}\n`;
    text += `🏘️ *Barrio / Sector:* ${directCustomerInfo.barrio || 'Centro'}\n`;
    text += `📍 *Dirección:* ${directCustomerInfo.address}\n`;
    if (directCustomerInfo.notes) text += `📝 *Notas:* ${directCustomerInfo.notes}\n`;
    text += `\n📦 *PRODUCTO SELECCIONADO:*\n`;
    text += `• *${directProduct.name}*\n`;
    text += `  Talla: ${chosenSize} | Color: ${chosenColor}\n`;
    text += `  Cantidad: ${directQuantity} x $${unitPrice.toLocaleString('es-CO')} COP\n`;
    text += `  Subtotal: $${subtotal.toLocaleString('es-CO')} COP\n`;
    text += `🚚 *Envío:* ${shippingPrice === 0 ? '¡Envío Gratis Aplicado!' : `$${shippingPrice.toLocaleString('es-CO')} COP`}\n`;
    text += `\n💰 *TOTAL A PAGAR: $${grandTotal.toLocaleString('es-CO')} COP*\n\n`;
    text += `Hola, deseo confirmar mi pedido directo para coordinar el despacho. ¡Muchas gracias!`;

    const newOrderObj = {
      id: `ord-${Date.now()}`,
      order_number: `#${orderNumber}`,
      customer_name: `${directCustomerInfo.name} (${directCustomerInfo.city})`,
      customer_phone: directCustomerInfo.phone,
      city: directCustomerInfo.city,
      barrio: directCustomerInfo.barrio || '',
      address: directCustomerInfo.address,
      notes: directCustomerInfo.notes,
      items: [{
        product_name: directProduct.name,
        quantity: directQuantity,
        size: chosenSize,
        color: chosenColor,
        price: unitPrice,
      }],
      total: grandTotal,
      status: 'CONFIRMED',
      created_at: new Date().toISOString(),
    };

    const existingOrders = JSON.parse(localStorage.getItem(`zeply_store_orders_${store.slug}`) || '[]');
    localStorage.setItem(`zeply_store_orders_${store.slug}`, JSON.stringify([newOrderObj, ...existingOrders]));

    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    setIsDirectWhatsAppOpen(false);

    const cleanPhone = (store.whatsapp || '573124567890').replace(/\D/g, '');
    const waUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(text)}`;
    setTimeout(() => window.open(waUrl, '_blank'), 300);
  };


  // Filtrado de productos para el Catálogo Completo (con aislamiento estricto de categoría y marca)
  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      if (!p.is_active) return false;
      const matchesCat = filterCategory === 'ALL' || (p.category && p.category.trim().toLowerCase() === filterCategory.trim().toLowerCase());
      const matchesBrand = filterBrand === 'ALL' || (p.brand && p.brand.trim().toLowerCase() === filterBrand.trim().toLowerCase());
      const matchesSize = filterSize === 'ALL' || p.variations?.sizes?.includes(filterSize);
      const matchesColor = filterColor === 'ALL' || p.variations?.colors?.includes(filterColor);
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesBrand && matchesSize && matchesColor && matchesSearch;
    });

    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [products, filterCategory, filterBrand, filterSize, filterColor, searchQuery, sortBy]);

  // Reset de página al cambiar cualquier filtro
  useEffect(() => {
    setCurrentPage(1);
  }, [filterCategory, filterBrand, filterSize, filterColor, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  // División para el Home: 8 destacados y 5 novedades
  const featuredProducts = products.slice(0, 8);
  const newArrivalProducts = products.slice(8, 13).length > 0 ? products.slice(8, 13) : products.slice(2, 7);

  if (loading || !store) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '3px solid #e0f2fe', borderTopColor: '#0284c7', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
          <p style={{ fontWeight: 700, color: '#0284c7', fontSize: '0.9rem' }}>Cargando tienda online...</p>
        </div>
      </div>
    );
  }

  const primaryColor = store.colors?.primary || store.primary_color || '#0284c7';
  const cartButtonColor = store.colors?.cartButton || primaryColor;
  const addToCartColor = store.colors?.addToCart || primaryColor;
  const discountBadgeColor = store.colors?.discountBadge || '#ef4444';
  const titlesColor = store.colors?.titles || '#0b1528';

  // Componente de Tarjeta de Producto Reutilizable con Badge Cuadrado Rojo y Categoría abajo
  const ProductCard = ({ p }) => {
    const currentVariant = selectedVariants[p.id] || {};
    const activeSize = currentVariant.size || p.variations?.sizes?.[0];
    const activeColor = currentVariant.color || p.variations?.colors?.[0];

    const discount =
      p.compare_at_price && p.compare_at_price > p.price
        ? Math.round(((p.compare_at_price - p.price) / p.compare_at_price) * 100)
        : 0;

    return (
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          border: '1px solid #e2e8f0',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
          transition: 'transform 0.2s, box-shadow 0.2s',
          cursor: 'pointer',
        }}
        className="product-card"
        onClick={() => {
          setSelectedProductDetail(p);
          setDetailSelectedImage(0);
          setViewMode('product');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        {/* Foto Cuadrada 500x500 WebP */}
        <div style={{ position: 'relative', width: '100%', paddingTop: '100%', backgroundColor: '#f1f5f9' }}>
          <img
            src={p.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'}
            alt={p.name}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80';
            }}
          />

          {/* BADGE CUADRADO ROJO COMPACTO (SOLO SI TIENE DESCUENTO) */}
          {discount > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                backgroundColor: discountBadgeColor,
                color: '#ffffff',
                fontSize: '0.78rem',
                fontWeight: 900,
                padding: '4px 8px',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(239, 68, 68, 0.4)',
                zIndex: 2,
              }}
            >
              -{discount}%
            </div>
          )}

          {/* BADGE ENVÍO GRATIS */}
          {p.free_shipping && (
            <div
              style={{
                position: 'absolute',
                top: discount > 0 ? '42px' : '10px',
                left: '10px',
                backgroundColor: '#10b981',
                color: '#ffffff',
                fontSize: '0.7rem',
                fontWeight: 900,
                padding: '3px 8px',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(16, 185, 129, 0.35)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                zIndex: 2,
              }}
            >
              <span>🚚 Envío Gratis</span>
            </div>
          )}
        </div>

        {/* Detalles del Producto con la Categoría debajo */}
        <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
          <div>
            {/* CATEGORÍA Y STOCK */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  color: primaryColor,
                  backgroundColor: `${primaryColor}15`,
                  padding: '2px 7px',
                  borderRadius: '6px',
                  maxWidth: '110px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {p.category}
              </span>
              <span style={{ fontSize: '0.68rem', color: '#16a34a', fontWeight: 800 }}>
                ● {p.stock || 12} en stock
              </span>
            </div>

            <h3 style={{ fontSize: '0.94rem', fontWeight: 800, color: titlesColor, margin: '0 0 4px', lineHeight: 1.3, height: '2.6rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
              {p.name}
            </h3>

            {/* Selector de Tallas con Altura Uniforme */}
            <div style={{ minHeight: '26px', margin: '4px 0 6px' }} onClick={(e) => e.stopPropagation()}>
              {p.variations?.sizes && p.variations.sizes.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {p.variations.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleVariantSelect(p.id, 'size', s)}
                      style={{
                        padding: '2px 6px',
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        borderRadius: '5px',
                        border: activeSize === s ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                        backgroundColor: activeSize === s ? `${primaryColor}15` : '#ffffff',
                        color: activeSize === s ? primaryColor : '#475569',
                        cursor: 'pointer',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            {/* Precios con Altura Uniforme y Compare Price debajo */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', margin: '6px 0 10px', minHeight: '34px' }}>
              <span style={{ fontSize: isMobileScreen ? '1.05rem' : '1.18rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)', lineHeight: 1.15 }}>
                ${p.price?.toLocaleString('es-CO')}
              </span>
              {p.compare_at_price && p.compare_at_price > p.price ? (
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                  ${p.compare_at_price.toLocaleString('es-CO')}
                </span>
              ) : (
                <div style={{ height: '14px' }} />
              )}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(p);
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '9px',
                borderRadius: '10px',
                backgroundColor: addToCartColor,
                color: '#ffffff',
                border: 'none',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer',
                boxShadow: `0 4px 12px ${addToCartColor}30`,
              }}
            >
              <ShoppingBag size={15} />
              <span>Agregar</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Si se solicita vista de Landing Funnel de Producto EmyCommerce (?landing=p-xxx o /landing/:slug o /landing/:slug/:productId)
  const isLandingRoute = typeof window !== 'undefined' && window.location.pathname.startsWith('/landing');
  const landingParam = searchParams.get('landing') || searchParams.get('embudo') || productId || (isLandingRoute ? 'first' : null);
  if (landingParam && products.length > 0) {
    const targetProduct = landingParam === 'first'
      ? products[0]
      : (products.find((p) => String(p.id) === String(landingParam)) || products[0]);
    return (
      <EmyLandingFunnel
        product={targetProduct}
        store={store}
        isModal={false}
      />
    );
  }

  // Plantilla independiente de alto rendimiento para el nicho de Ropa y Calzado (React + Tailwind)
  const explicitThemeParam = searchParams.get('theme');
  const isClothingAndShoesTheme = explicitThemeParam
    ? (explicitThemeParam === 'clothing-and-shoes' || explicitThemeParam === 'urbano')
    : (
        activeThemeId === 'clothing-and-shoes' ||
        store?.selected_theme === 'clothing-and-shoes' ||
        searchParams.get('plantilla') === 'ropa-calzado' ||
        (typeof window !== 'undefined' && (
          window.location.pathname.includes('ropa-calzado') ||
          window.location.pathname.includes('clothing-and-shoes')
        ))
      );

  if (isClothingAndShoesTheme) {
    let customBanners = store?.promotional_banners;
    let customCurrency = store?.currency || 'COP';
    let announcementText = null;
    let freeShippingThreshold = null;
    let promoTimerHours = null;
    let clothingSections = null;

    if (store?.slug && typeof window !== 'undefined') {
      try {
        const storedBanners = localStorage.getItem(`zeply_clothing_banners_${store.slug}`);
        if (storedBanners) customBanners = JSON.parse(storedBanners);
        const storedConfig = localStorage.getItem(`zeply_clothing_config_${store.slug}`);
        if (storedConfig) {
          const parsed = JSON.parse(storedConfig);
          if (parsed.currency) customCurrency = parsed.currency;
          if (parsed.announcementText) announcementText = parsed.announcementText;
          if (parsed.freeShippingThreshold) freeShippingThreshold = parsed.freeShippingThreshold;
          if (parsed.promoTimerHours) promoTimerHours = parsed.promoTimerHours;
          clothingSections = parsed;
        }
      } catch (e) {}
    }

    const mergedStore = {
      ...store,
      promotional_banners: customBanners,
      currency: customCurrency,
      announcement_text: announcementText || store?.announcement_text,
      free_shipping_threshold: freeShippingThreshold || store?.free_shipping_threshold,
      promo_timer_hours: promoTimerHours || store?.promo_timer_hours || 4,
      clothing_sections: clothingSections || store?.clothing_sections || null
    };

    return (
      <ClothingShoesLanding
        store={mergedStore}
        products={products}
      />
    );
  }

  // Plantilla especializada independiente para Joyería Fina & Relojería (Aura Luxe)
  const isJewelryTheme = explicitThemeParam
    ? (explicitThemeParam === 'jewelry-luxury' || explicitThemeParam === 'joyeria' || explicitThemeParam === 'baires-jewelry')
    : (
        activeThemeId === 'jewelry-luxury' ||
        activeThemeId === 'baires-jewelry' ||
        store?.selected_theme === 'jewelry-luxury' ||
        store?.selected_theme === 'baires-jewelry' ||
        searchParams.get('plantilla') === 'joyeria' ||
        (typeof window !== 'undefined' && (
          window.location.pathname.includes('joyeria') ||
          window.location.pathname.includes('jewelry-luxury')
        ))
      );

  if (isJewelryTheme) {
    let customCurrency = store?.currency || 'COP';
    let jewelryConfig = null;

    if (store?.slug && typeof window !== 'undefined') {
      try {
        const storedConfig = localStorage.getItem(`zeply_jewelry_config_${store.slug}`);
        if (storedConfig) {
          jewelryConfig = JSON.parse(storedConfig);
          if (jewelryConfig.currency) customCurrency = jewelryConfig.currency;
        }
      } catch (e) {}
    }

    const mergedStore = {
      ...store,
      currency: customCurrency,
      jewelry_config: jewelryConfig || store?.jewelry_config || null
    };

    return (
      <JewelryLanding
        store={mergedStore}
        products={products}
      />
    );
  }

  // Plantilla especializada independiente para Alta Perfumería Cinematográfica (Fragrance Lux Noir)
  const isFragranceNoirTheme = explicitThemeParam
    ? (explicitThemeParam === 'fragrance-noir' || explicitThemeParam === 'perfumes-noir' || explicitThemeParam === 'perfumes-dark')
    : (
        activeThemeId === 'fragrance-noir' ||
        activeThemeId === 'perfumes-noir' ||
        store?.selected_theme === 'fragrance-noir' ||
        store?.selected_theme === 'perfumes-noir' ||
        searchParams.get('plantilla') === 'perfumes-noir' ||
        searchParams.get('theme') === 'fragrance-noir' ||
        (typeof window !== 'undefined' && (
          window.location.pathname.includes('perfumes-noir') ||
          window.location.pathname.includes('fragrance-noir')
        ))
      );

  if (isFragranceNoirTheme) {
    return (
      <FragranceNoirLanding
        store={store}
        storeProducts={products}
      />
    );
  }

  // Plantilla especializada independiente para Alta Perfumería (Fragrance Lux)
  const isFragranceTheme = explicitThemeParam
    ? (explicitThemeParam === 'fragrance-luxury' || explicitThemeParam === 'perfumes' || explicitThemeParam === 'perfumeria')
    : (
        activeThemeId === 'fragrance-luxury' ||
        activeThemeId === 'perfumes' ||
        store?.selected_theme === 'fragrance-luxury' ||
        store?.selected_theme === 'perfumes' ||
        store?.niche === 'perfumes' ||
        searchParams.get('plantilla') === 'perfumes' ||
        searchParams.get('theme') === 'fragrance-luxury' ||
        (typeof window !== 'undefined' && (
          window.location.pathname.includes('perfumes') ||
          window.location.pathname.includes('fragrance-luxury')
        ))
      );

  if (isFragranceTheme) {
    return (
      <FragranceLanding
        store={store}
      />
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', color: '#0f172a', fontFamily: 'var(--font-sans, system-ui)' }}>
      {/* ============================================================== */}
      {/* 1. BARRA SUPERIOR / MENÚ DE LA TIENDA                           */}
      {/* ============================================================== */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
        }}
      >
        {/* Banner Superior con Marquee Dinámico Infinito */}
        <div
          style={{
            backgroundColor: primaryColor,
            color: '#ffffff',
            padding: '7px 0',
            fontSize: '0.78rem',
            fontWeight: 800,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          <div className="animate-marquee">
            <span style={{ margin: '0 24px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={14} /> ¡Bienvenidos a {store.name}!
            </span>
            <span style={{ margin: '0 24px' }}>🚚 Envíos rápidos a toda Colombia directo a WhatsApp</span>
            <span style={{ margin: '0 24px' }}>💳 Pago Contraentrega en Ciudades Principales</span>
            <span style={{ margin: '0 24px' }}>⚡ Despachos diarios con Coordinadora, Envía e Inter Rapidísimo</span>
            <span style={{ margin: '0 24px' }}>🛡️ Garantía de Compra 100% Asegurada</span>
            {/* Duplicado para loop infinito suave */}
            <span style={{ margin: '0 24px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={14} /> ¡Bienvenidos a {store.name}!
            </span>
            <span style={{ margin: '0 24px' }}>🚚 Envíos rápidos a toda Colombia directo a WhatsApp</span>
            <span style={{ margin: '0 24px' }}>💳 Pago Contraentrega en Ciudades Principales</span>
            <span style={{ margin: '0 24px' }}>⚡ Despachos diarios con Coordinadora, Envía e Inter Rapidísimo</span>
            <span style={{ margin: '0 24px' }}>🛡️ Garantía de Compra 100% Asegurada</span>
          </div>
        </div>

        {/* Barra de Navegación */}
        <div
          style={{
            maxWidth: '1360px',
            margin: '0 auto',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          {/* Logo y Botón Hamburguesa Móvil */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden"
              style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#0b1528', padding: '4px' }}
            >
              <Menu size={24} />
            </button>

            <div
              onClick={() => { setViewMode('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  backgroundColor: primaryColor,
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.25rem',
                  fontFamily: 'var(--font-display)',
                  boxShadow: `0 4px 12px ${primaryColor}40`,
                }}
              >
                {store.name?.charAt(0) || 'Z'}
              </div>
              <div>
                <h1 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', margin: 0, lineHeight: 1.1 }}>
                  {store.name}
                </h1>
                <span style={{ fontSize: '0.7rem', color: '#16a34a', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#16a34a' }} />
                  Tienda Verificada
                </span>
              </div>
            </div>
          </div>

          {/* Enlaces de Navegación Desktop */}
          <div style={{ display: 'none', gap: '32px', alignItems: 'center' }} className="nav-desktop">
            <button
              onClick={() => { setViewMode('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{
                border: 'none',
                background: 'none',
                fontSize: '0.94rem',
                fontWeight: viewMode === 'home' ? 900 : 700,
                color: viewMode === 'home' ? primaryColor : '#334155',
                cursor: 'pointer',
                padding: '8px 12px',
                borderRadius: '8px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = primaryColor; }}
              onMouseLeave={(e) => { if (viewMode !== 'home') e.currentTarget.style.color = '#334155'; }}
            >
              Inicio
            </button>

            {/* Menú Desplegable de Categorías con Debounce Hover */}
            <div
              style={{ position: 'relative' }}
              onMouseEnter={() => {
                if (categoriesMenuTimeoutRef.current) clearTimeout(categoriesMenuTimeoutRef.current);
                setIsCategoriesDropdownOpen(true);
              }}
              onMouseLeave={() => {
                categoriesMenuTimeoutRef.current = setTimeout(() => {
                  setIsCategoriesDropdownOpen(false);
                }, 220);
              }}
            >
              <button
                onClick={() => setIsCategoriesDropdownOpen(!isCategoriesDropdownOpen)}
                style={{
                  border: `1.5px solid ${isCategoriesDropdownOpen ? primaryColor : '#e2e8f0'}`,
                  backgroundColor: isCategoriesDropdownOpen ? `${primaryColor}10` : '#ffffff',
                  fontSize: '0.94rem',
                  fontWeight: 800,
                  color: isCategoriesDropdownOpen ? primaryColor : '#1e293b',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 18px',
                  borderRadius: '10px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = primaryColor;
                  e.currentTarget.style.color = primaryColor;
                }}
                onMouseLeave={(e) => {
                  if (!isCategoriesDropdownOpen) {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.color = '#1e293b';
                  }
                }}
              >
                <span>Categorías</span>
                <ChevronDown size={15} color={primaryColor} />
              </button>

              {isCategoriesDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    paddingTop: '8px',
                    zIndex: 60,
                  }}
                  onMouseEnter={() => {
                    if (categoriesMenuTimeoutRef.current) clearTimeout(categoriesMenuTimeoutRef.current);
                  }}
                  onMouseLeave={() => {
                    categoriesMenuTimeoutRef.current = setTimeout(() => {
                      setIsCategoriesDropdownOpen(false);
                    }, 220);
                  }}
                >
                  <div
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '20px',
                      padding: '24px',
                      boxShadow: '0 25px 50px -12px rgba(0,0,0,0.22)',
                      border: '1px solid #e2e8f0',
                      minWidth: '720px',
                      maxWidth: '850px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 900, color: '#0b1528', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          Departamentos & Categorías ({categories.length})
                        </span>
                        <span style={{ fontSize: '0.72rem', backgroundColor: `${primaryColor}15`, color: primaryColor, padding: '3px 10px', borderRadius: '999px', fontWeight: 800 }}>
                          Catálogo Completo
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setFilterCategory('ALL');
                          setViewMode('catalog');
                          setIsCategoriesDropdownOpen(false);
                        }}
                        style={{ border: 'none', background: 'none', color: primaryColor, fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer' }}
                      >
                        Ver todos los productos →
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                      {categories.map((c) => (
                        <button
                          key={c}
                          onClick={() => {
                            setFilterCategory(c);
                            setViewMode('catalog');
                            setIsCategoriesDropdownOpen(false);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          style={{
                            textAlign: 'left',
                            padding: '12px 14px',
                            borderRadius: '12px',
                            border: '1px solid',
                            borderColor: filterCategory === c ? primaryColor : '#f1f5f9',
                            backgroundColor: filterCategory === c ? `${primaryColor}15` : '#f8fafc',
                            color: filterCategory === c ? primaryColor : '#1e293b',
                            fontWeight: filterCategory === c ? 800 : 700,
                            fontSize: '0.86rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            transition: 'all 0.15s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = `${primaryColor}15`;
                            e.currentTarget.style.borderColor = primaryColor;
                            e.currentTarget.style.color = primaryColor;
                          }}
                          onMouseLeave={(e) => {
                            if (filterCategory !== c) {
                              e.currentTarget.style.backgroundColor = '#f8fafc';
                              e.currentTarget.style.borderColor = '#f1f5f9';
                              e.currentTarget.style.color = '#1e293b';
                            }
                          }}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'normal', wordBreak: 'break-word', lineHeight: 1.25 }}>
                            <span style={{ color: primaryColor, fontSize: '1.2rem', lineHeight: 1 }}>•</span>
                            <span style={{ fontWeight: 800 }}>{c}</span>
                          </span>
                          <span style={{ fontSize: '0.72rem', color: '#64748b', backgroundColor: '#ffffff', padding: '2px 8px', borderRadius: '6px', border: '1px solid #e2e8f0', fontWeight: 800, flexShrink: 0 }}>
                            {products.filter((p) => p.category === c).length}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                setFilterCategory('ALL');
                setViewMode('catalog');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                border: 'none',
                background: 'none',
                fontSize: '0.94rem',
                fontWeight: 700,
                color: '#334155',
                cursor: 'pointer',
                padding: '8px 12px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = primaryColor; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#334155'; }}
            >
              <span>🔥 Ofertas & Descuentos</span>
            </button>

            <button
              onClick={() => {
                setPolicyModalType('shipping');
              }}
              style={{
                border: 'none',
                background: 'none',
                fontSize: '0.94rem',
                fontWeight: 700,
                color: '#334155',
                cursor: 'pointer',
                padding: '8px 12px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = primaryColor; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#334155'; }}
            >
              <Truck size={16} color={primaryColor} />
              <span>Envíos Nacionales</span>
            </button>
          </div>

          {/* Buscador & Carrito */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ position: 'relative', display: 'none' }} className="search-desktop">
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Buscar prendas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '220px', padding: '8px 12px 8px 36px', borderRadius: '999px', border: '1px solid #cbd5e1', fontSize: '0.82rem', backgroundColor: '#f8fafc' }}
              />
            </div>

            {/* BOTÓN DEL CARRITO */}
            <button
              onClick={() => setIsCartOpen(true)}
              className={cartBadgeBouncing ? 'cart-bounce-effect' : ''}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: isMobileScreen ? '0px' : '8px',
                padding: isMobileScreen ? '9px 12px' : '8px 16px',
                borderRadius: '999px',
                backgroundColor: cartButtonColor,
                color: '#ffffff',
                border: 'none',
                fontWeight: 800,
                fontSize: '0.88rem',
                cursor: 'pointer',
                boxShadow: `0 4px 14px ${cartButtonColor}40`,
                position: 'relative',
              }}
              title="Carrito de compras"
            >
              <ShoppingBag size={isMobileScreen ? 20 : 18} />
              {!isMobileScreen && <span>Carrito</span>}
              {cartTotalItems > 0 && (
                <span
                  style={{
                    backgroundColor: '#ffffff',
                    color: primaryColor,
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    minWidth: '20px',
                    height: '20px',
                    padding: '0 5px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginLeft: isMobileScreen ? '4px' : '0',
                  }}
                >
                  {cartTotalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Menú Hamburguesa Drawer para Celulares */}
        {isMobileMenuOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 50,
              backgroundColor: 'rgba(15, 23, 42, 0.6)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
            }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div
              style={{
                width: '290px',
                backgroundColor: '#ffffff',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '24px 20px',
                boxShadow: '4px 0 25px rgba(0,0,0,0.15)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: primaryColor, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>
                      {store.name?.charAt(0)}
                    </div>
                    <strong style={{ fontSize: '1rem', color: '#0b1528' }}>{store.name}</strong>
                  </div>
                  <button onClick={() => setIsMobileMenuOpen(false)} style={{ border: 'none', background: 'none', color: '#64748b' }}>
                    <X size={20} />
                  </button>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <input
                    type="text"
                    placeholder="Buscar producto..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <button
                    onClick={() => { setViewMode('home'); setIsMobileMenuOpen(false); }}
                    style={{ textAlign: 'left', border: 'none', background: 'none', fontSize: '0.95rem', fontWeight: 800, color: '#0b1528' }}
                  >
                    🏠 Inicio
                  </button>
                  <button
                    onClick={() => { setViewMode('catalog'); setIsMobileMenuOpen(false); }}
                    style={{ textAlign: 'left', border: 'none', background: 'none', fontSize: '0.95rem', fontWeight: 800, color: primaryColor }}
                  >
                    🛍️ Ver Catálogo Completo ({products.length})
                  </button>

                  <div style={{ height: '1px', backgroundColor: '#e2e8f0', margin: '8px 0' }} />
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Categorías</span>

                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => { setFilterCategory(c); setViewMode('catalog'); setIsMobileMenuOpen(false); }}
                      style={{ textAlign: 'left', border: 'none', background: 'none', fontSize: '0.88rem', color: '#475569', fontWeight: 600 }}
                    >
                      • {c}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
                <a
                  href={`https://api.whatsapp.com/send?phone=${(store.whatsapp || '573124567890').replace(/\D/g, '')}&text=${encodeURIComponent(`Hola ${store.name}, tengo una consulta.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderRadius: '10px', backgroundColor: '#10b981', color: '#fff', fontWeight: 800, textDecoration: 'none', fontSize: '0.85rem' }}
                >
                  <MessageCircle size={18} />
                  <span>Hablar por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ============================================================== */}
      {/* 2. BANNERS PROMOCIONALES                                        */}
      {/* ============================================================== */}
      {banners.length > 0 && viewMode !== 'product' && (
        <section style={{ maxWidth: '1360px', margin: '20px auto 0', padding: '0 20px' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              minHeight: '260px',
              maxHeight: '400px',
              boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
            }}
          >
            {banners.map((b, i) => (
              <div
                key={b.id || i}
                style={{
                  position: i === activeBannerIndex ? 'relative' : 'absolute',
                  inset: 0,
                  opacity: i === activeBannerIndex ? 1 : 0,
                  transition: 'opacity 0.6s ease-in-out',
                  display: i === activeBannerIndex ? 'block' : 'none',
                }}
              >
                <img
                  src={b.image}
                  alt={b.title || 'Banner de tienda'}
                  style={{
                    width: '100%',
                    height: '360px',
                    objectFit: 'cover',
                    filter: b.textMode === 'image_only' ? 'none' : 'brightness(0.68)',
                    cursor: 'pointer',
                  }}
                  onClick={() => { setViewMode('catalog'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                />
                {b.textMode !== 'image_only' && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      padding: '30px 40px',
                      color: '#ffffff',
                      maxWidth: '680px',
                    }}
                  >
                    <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: '10px', fontFamily: 'var(--font-display)' }}>
                      {b.title}
                    </h2>
                    <p style={{ fontSize: '1rem', color: '#f1f5f9', marginBottom: '18px', lineHeight: 1.4 }}>
                      {b.subtitle}
                    </p>
                    <button
                      onClick={() => { setViewMode('catalog'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 24px',
                        borderRadius: '999px',
                        backgroundColor: '#ffffff',
                        color: '#0b1528',
                        fontWeight: 800,
                        fontSize: '0.9rem',
                        border: 'none',
                        cursor: 'pointer',
                        width: 'fit-content',
                      }}
                    >
                      <span>{b.buttonText || 'Ver Colección'}</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 3. VISTA HOME: 8 PRODUCTOS DESTACADOS + 5 NOVEDADES            */}
      {/* ============================================================== */}
      {viewMode === 'home' && (
        <main style={{ maxWidth: '1360px', margin: '40px auto', padding: '0 20px' }}>
          {/* SECCIÓN 1: 8 PRODUCTOS DESTACADOS */}
          <div style={{ marginBottom: '48px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: isMobileScreen ? '1.2rem' : '1.6rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  ✨ Productos Más Destacados
                </h2>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                  Las referencias más cotizadas con disponibilidad inmediata
                </p>
              </div>

              <button
                onClick={() => { setViewMode('catalog'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: primaryColor,
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                }}
              >
                <span>Ver Catálogo Completo</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* CARRUSEL DE 4 CARDS EXACTAS SIN CORTES NI MOCHOS */}
            <div
              style={{ position: 'relative', overflow: 'hidden', padding: '6px 0', width: '100%' }}
              onMouseEnter={() => setIsFeaturedPaused(true)}
              onMouseLeave={() => setIsFeaturedPaused(false)}
            >
              <div
                style={{
                  display: 'flex',
                  gap: isMobileScreen ? '12px' : '20px',
                  transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: isMobileScreen
                    ? `translateX(calc(-${featuredSlideIndex} * (50% + 6px)))`
                    : `translateX(calc(-${featuredSlideIndex} * (25% + 5px)))`,
                }}
              >
                {(products.slice(0, 12).length > 0 ? products.slice(0, 12) : featuredProducts).map((p) => (
                  <div
                    key={p.id}
                    style={{
                      flex: isMobileScreen ? '0 0 calc(50% - 6px)' : '0 0 calc(25% - 15px)',
                      minWidth: isMobileScreen ? '140px' : '220px',
                      boxSizing: 'border-box',
                    }}
                  >
                    <ProductCard p={p} />
                  </div>
                ))}
              </div>

              {/* Botones de Navegación del Carrusel */}
              <button
                type="button"
                onClick={() => setFeaturedSlideIndex((prev) => Math.max(0, prev - 1))}
                style={{
                  position: 'absolute',
                  left: '6px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 20,
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                  border: '1px solid #cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0b1528',
                  cursor: 'pointer',
                  opacity: featuredSlideIndex === 0 ? 0.35 : 0.95,
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() => setFeaturedSlideIndex((prev) => (prev + 1) % Math.max(1, (products.slice(0, 12).length || 8) - (isMobileScreen ? 1 : 3)))}
                style={{
                  position: 'absolute',
                  right: '6px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 20,
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                  border: '1px solid #cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0b1528',
                  cursor: 'pointer',
                  opacity: 0.95,
                }}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* BANNER EDITORIAL INTERMEDIO DEL TEMA ADAPTADO (TIENDANUBE STYLE) */}
          {(() => {
            const themeBanners = {
              'toluca-electronics': {
                tag: 'EDICIÓN TECNOLÓGICA & GADGETS',
                title: 'Potencia tu Espacio de Trabajo con Audio & Accesorios Pro',
                subtitle: 'Disfruta de sonido envolvente, conectividad rápida y garantía directa de 12 meses.',
                btnText: 'Explorar Tecnología →',
                category: 'Relojes & Accesorios',
                bg: 'linear-gradient(135deg, #0b1528 0%, #1e3a8a 100%)',
                img: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&auto=format&fit=crop&q=80',
              },
              'baires-jewelry': {
                tag: 'ALTA JOYERÍA & RELOJERÍA SUIZA',
                title: 'Piezas Exclusivas en Oro 18K y Circonias Seleccionadas',
                subtitle: 'Cada joya incluye estuche de lujo de cortesía y certificado de autenticidad.',
                btnText: 'Ver Joyería Fina →',
                category: 'Joyería Fina',
                bg: 'linear-gradient(135deg, #18181b 0%, #78350f 100%)',
                img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80',
              },
              'elixir-perfume': {
                tag: 'ALTA PERFUMERÍA & ESENCIAS DE NICHO',
                title: 'Fragancias Inolvidables con Fijación Prolongada de +14 Horas',
                subtitle: 'Notas olfativas francesas e italianas que dejan huella donde quiera que vayas.',
                btnText: 'Descubrir Fragancias →',
                category: 'Perfumería',
                bg: 'linear-gradient(135deg, #3b0764 0%, #831843 100%)',
                img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80',
              },
              'atlantico-moda': {
                tag: 'COLECCIÓN BOUTIQUE EXCLUSIVA',
                title: 'Sastrería & Streetwear Elegante con Confección Nacional',
                subtitle: 'Prendas con caída impecable diseñadas para destacar tu estilo en toda ocasión.',
                btnText: 'Ver Ropa & Moda →',
                category: 'Chaquetas & Abrigos',
                bg: 'linear-gradient(135deg, #0f172a 0%, #831843 100%)',
                img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80',
              },
              'ipanema-sports': {
                tag: 'ALTO RENDIMIENTO & FITNESS',
                title: 'Sneakers & Ropa Deportiva para Romper tus Límites',
                subtitle: 'Amortiguación reactiva, materiales transpirables y máxima durabilidad.',
                btnText: 'Ver Línea Deportiva →',
                category: 'Pantalones & Jeans',
                bg: 'linear-gradient(135deg, #064e3b 0%, #065f46 100%)',
                img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
              },
              'recife-deco': {
                tag: 'DISEÑO DE INTERIORES & HOGAR',
                title: 'Ambientes Cálidos con Muebles & Decoración Natural',
                subtitle: 'Maderas seleccionadas y estilo escandinavo para transformar tu hogar.',
                btnText: 'Ver Hogar & Deco →',
                category: 'Muebles & Sillas',
                bg: 'linear-gradient(135deg, #14532d 0%, #1c1917 100%)',
                img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=80',
              },
            };
            const currentThemeBanner = store.interstitial_banner || themeBanners[activeThemeId] || themeBanners['toluca-electronics'];
            return (
              <div
                style={{
                  background: currentThemeBanner.bg,
                  borderRadius: '24px',
                  padding: '36px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '24px',
                  alignItems: 'center',
                  marginBottom: '48px',
                  color: '#ffffff',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.18)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.74rem', fontWeight: 900, letterSpacing: '1px', textTransform: 'uppercase', color: '#facc15', backgroundColor: 'rgba(250, 204, 21, 0.15)', padding: '4px 12px', borderRadius: '999px', display: 'inline-block', marginBottom: '12px' }}>
                    {currentThemeBanner.tag}
                  </span>
                  <h3 style={{ fontSize: '1.65rem', fontWeight: 900, margin: '0 0 8px', lineHeight: 1.25, color: '#ffffff' }}>
                    {currentThemeBanner.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#e2e8f0', margin: '0 0 20px', lineHeight: 1.5, maxWidth: '480px' }}>
                    {currentThemeBanner.subtitle}
                  </p>
                  <button
                    onClick={() => {
                      setFilterCategory(currentThemeBanner.category);
                      setViewMode('catalog');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{
                      padding: '11px 24px',
                      borderRadius: '999px',
                      backgroundColor: '#ffffff',
                      color: '#0b1528',
                      fontWeight: 900,
                      fontSize: '0.86rem',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                    }}
                  >
                    {currentThemeBanner.btnText}
                  </button>
                </div>
                <div style={{ height: '220px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.15)' }}>
                  <img src={currentThemeBanner.img} alt="Theme Banner" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            );
          })()}

          {/* BANNER INTERMEDIO DE VALOR AGREGADO */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              padding: '28px',
              border: '1px solid #e2e8f0',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px',
              marginBottom: '48px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: `${primaryColor}15`, color: primaryColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Truck size={22} />
              </div>
              <div>
                <strong style={{ fontSize: '0.92rem', color: '#0b1528' }}>Envíos a Nivel Nacional</strong>
                <p style={{ margin: 0, fontSize: '0.78rem', color: '#64748b' }}>Inter Rapidísimo, Coordinadora y Servientrega</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <WhatsAppOfficialLogo size={22} color="#16a34a" />
              </div>
              <div>
                <strong style={{ fontSize: '0.92rem', color: '#0b1528' }}>Pedidos Directos a WhatsApp</strong>
                <p style={{ margin: 0, fontSize: '0.78rem', color: '#64748b' }}>Atención personalizada y confirmación en minutos</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldCheck size={22} />
              </div>
              <div>
                <strong style={{ fontSize: '0.92rem', color: '#0b1528' }}>Garantía 100% Asegurada</strong>
                <p style={{ margin: 0, fontSize: '0.78rem', color: '#64748b' }}>Cambio fácil de talla o devolución garantizada</p>
              </div>
            </div>
          </div>

          {/* SECCIÓN 2: 5 NOVEDADES DE TEMPORADA */}
          <div>
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: isMobileScreen ? '1.2rem' : '1.6rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                🔥 Novedades & Tendencias de Temporada
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                Recién ingresados al catálogo de {store.name}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: isMobileScreen ? 'repeat(2, 1fr)' : 'repeat(auto-fill, minmax(280px, 1fr))', gap: isMobileScreen ? '10px' : '24px', marginBottom: '32px' }}>
              {newArrivalProducts.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>

            {/* BOTÓN GRANDE PARA IR AL CATÁLOGO COMPLETO */}
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <button
                onClick={() => { setViewMode('catalog'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                style={{
                  padding: '14px 32px',
                  borderRadius: '999px',
                  backgroundColor: primaryColor,
                  color: '#ffffff',
                  fontSize: '1rem',
                  fontWeight: 900,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: `0 6px 20px ${primaryColor}40`,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span>Explorar Catálogo Completo con Filtros ({products.length} Productos)</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ============================================================== */}
      {/* 4. VISTA DE CATÁLOGO COMPLETO CON SIDEBAR DE FILTROS A LA IZQ Y GRID DE 4 COLUMNAS */}
      {viewMode === 'catalog' && (
        <main style={{ maxWidth: '1360px', margin: '30px auto', padding: '0 20px' }}>
          <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => { setViewMode('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{ border: 'none', background: 'none', color: primaryColor, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <ChevronLeft size={16} />
              <span>Volver a Inicio</span>
            </button>
            <span style={{ color: '#cbd5e1' }}>/</span>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Catálogo Completo</span>
          </div>

          <div style={{ display: 'flex', flexDirection: isMobileScreen ? 'column' : 'row', gap: isMobileScreen ? '16px' : '32px', alignItems: 'flex-start' }}>
            {/* SIDEBAR DE FILTROS A LA IZQUIERDA (O ARRIBA EN MÓVIL) */}
            <aside style={{ width: isMobileScreen ? '100%' : '270px', flexShrink: 0 }}>
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  padding: isMobileScreen ? '16px' : '24px',
                  border: '1px solid #e2e8f0',
                  position: isMobileScreen ? 'static' : 'sticky',
                  top: '100px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: isMobileScreen ? '14px' : '20px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sliders size={18} color={primaryColor} />
                    <span>Filtros</span>
                  </h3>
                  {(filterCategory !== 'ALL' || filterBrand !== 'ALL' || filterSize !== 'ALL' || filterColor !== 'ALL') && (
                    <button
                      onClick={() => { setFilterCategory('ALL'); setFilterBrand('ALL'); setFilterSize('ALL'); setFilterColor('ALL'); }}
                      style={{ border: 'none', background: 'none', color: '#ef4444', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer' }}
                    >
                      Limpiar
                    </button>
                  )}
                </div>

                {/* Filtro por Categorías (Horizontal scroll en móvil) */}
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
                    Categorías:
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: isMobileScreen ? 'row' : 'column',
                      overflowX: isMobileScreen ? 'auto' : 'visible',
                      gap: isMobileScreen ? '8px' : '5px',
                      paddingBottom: isMobileScreen ? '6px' : 0,
                      whiteSpace: isMobileScreen ? 'nowrap' : 'normal',
                    }}
                  >
                    <button
                      onClick={() => setFilterCategory('ALL')}
                      style={{
                        textAlign: 'left',
                        padding: isMobileScreen ? '7px 14px' : '6px 10px',
                        borderRadius: isMobileScreen ? '999px' : '8px',
                        border: isMobileScreen ? (filterCategory === 'ALL' ? `1.5px solid ${primaryColor}` : '1px solid #cbd5e1') : 'none',
                        backgroundColor: filterCategory === 'ALL' ? `${primaryColor}15` : (isMobileScreen ? '#ffffff' : 'transparent'),
                        color: filterCategory === 'ALL' ? primaryColor : '#475569',
                        fontWeight: filterCategory === 'ALL' ? 800 : 500,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        flexShrink: 0,
                      }}
                    >
                      <span>Todas</span>
                      <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>({products.length})</span>
                    </button>
                    {categories.map((c) => {
                      const count = products.filter((p) => p.category && p.category.trim().toLowerCase() === c.trim().toLowerCase()).length;
                      const isSelected = filterCategory.toLowerCase() === c.toLowerCase();
                      return (
                        <button
                          key={c}
                          onClick={() => setFilterCategory(c)}
                          style={{
                            textAlign: 'left',
                            padding: isMobileScreen ? '7px 14px' : '6px 10px',
                            borderRadius: isMobileScreen ? '999px' : '8px',
                            border: isMobileScreen ? (isSelected ? `1.5px solid ${primaryColor}` : '1px solid #cbd5e1') : 'none',
                            backgroundColor: isSelected ? `${primaryColor}15` : (isMobileScreen ? '#ffffff' : 'transparent'),
                            color: isSelected ? primaryColor : '#475569',
                            fontWeight: isSelected ? 800 : 500,
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            flexShrink: 0,
                          }}
                        >
                          <span>{c}</span>
                          <span style={{ fontSize: '0.72rem', color: isSelected ? primaryColor : '#94a3b8' }}>({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Filtro por Marca */}
                {brands && brands.length > 0 && (
                  <div>
                    <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
                      Marca:
                    </label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <button
                        onClick={() => setFilterBrand('ALL')}
                        style={{
                          textAlign: 'left',
                          padding: '5px 8px',
                          borderRadius: '6px',
                          border: 'none',
                          backgroundColor: filterBrand === 'ALL' ? `${primaryColor}15` : 'transparent',
                          color: filterBrand === 'ALL' ? primaryColor : '#475569',
                          fontWeight: filterBrand === 'ALL' ? 800 : 500,
                          fontSize: '0.78rem',
                          cursor: 'pointer',
                        }}
                      >
                        Todas las marcas
                      </button>
                      {brands.map((b) => {
                        const isBSelected = filterBrand.toLowerCase() === b.toLowerCase();
                        return (
                          <button
                            key={b}
                            onClick={() => setFilterBrand(b)}
                            style={{
                              textAlign: 'left',
                              padding: '5px 8px',
                              borderRadius: '6px',
                              border: 'none',
                              backgroundColor: isBSelected ? `${primaryColor}15` : 'transparent',
                              color: isBSelected ? primaryColor : '#475569',
                              fontWeight: isBSelected ? 800 : 500,
                              fontSize: '0.78rem',
                              cursor: 'pointer',
                            }}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Filtro por Talla */}
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
                    Filtrar por Talla:
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {['ALL', 'XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                      <button
                        key={s}
                        onClick={() => setFilterSize(s)}
                        style={{
                          padding: '4px 8px',
                          borderRadius: '6px',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          border: filterSize === s ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                          backgroundColor: filterSize === s ? `${primaryColor}15` : '#ffffff',
                          color: filterSize === s ? primaryColor : '#475569',
                          cursor: 'pointer',
                        }}
                      >
                        {s === 'ALL' ? 'Todas' : s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ordenar Por */}
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '6px' }}>
                    Ordenar Por:
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', backgroundColor: '#ffffff', cursor: 'pointer' }}
                  >
                    <option value="featured">Destacados</option>
                    <option value="price-asc">Menor Precio</option>
                    <option value="price-desc">Mayor Precio</option>
                    <option value="name">Alfabético A-Z</option>
                  </select>
                </div>
              </div>
            </aside>

            {/* PRODUCTOS: GRID EN 4 COLUMNAS EN DESKTOP */}
            <div style={{ flex: 1, minWidth: 0, width: '100%' }}>
              <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '0.9rem', color: '#64748b' }}>
                  Mostrando <strong>{filteredProducts.length}</strong> productos {totalPages > 1 ? `(Pág. ${currentPage} de ${totalPages})` : ''}
                </span>
                {filterCategory !== 'ALL' && (
                  <span style={{ fontSize: '0.82rem', fontWeight: 800, color: primaryColor, backgroundColor: `${primaryColor}15`, padding: '4px 10px', borderRadius: '6px' }}>
                    Filtro activo: {filterCategory}
                  </span>
                )}
              </div>

              {filteredProducts.length === 0 ? (
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '60px 20px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                  <ShoppingBag size={48} style={{ color: '#cbd5e1', margin: '0 auto 12px' }} />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1e293b' }}>No hay productos con estos filtros</h4>
                  <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '6px 0 16px' }}>Intenta cambiando la categoría o talla seleccionada.</p>
                  <button
                    onClick={() => { setFilterCategory('ALL'); setFilterBrand('ALL'); setFilterSize('ALL'); setSearchQuery(''); }}
                    style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: primaryColor, color: '#ffffff', border: 'none', fontWeight: 800, cursor: 'pointer' }}
                  >
                    Restablecer Filtros
                  </button>
                </div>
              ) : (
                <>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: isMobileScreen ? 'repeat(2, 1fr)' : 'repeat(auto-fill, minmax(220px, 1fr))',
                      gap: isMobileScreen ? '10px' : '20px',
                    }}
                  >
                    {paginatedProducts.map((p) => (
                      <ProductCard key={p.id} p={p} />
                    ))}
                  </div>

                  {/* PAGINACIÓN DE 12 PRODUCTOS POR PÁGINA */}
                  {totalPages > 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '40px' }}>
                      <button
                        disabled={currentPage === 1}
                        onClick={() => {
                          setCurrentPage((prev) => Math.max(1, prev - 1));
                          window.scrollTo({ top: 300, behavior: 'smooth' });
                        }}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          color: currentPage === 1 ? '#cbd5e1' : '#0b1528',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                        }}
                      >
                        Anterior
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                        <button
                          key={pg}
                          onClick={() => {
                            setCurrentPage(pg);
                            window.scrollTo({ top: 300, behavior: 'smooth' });
                          }}
                          style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '8px',
                            border: currentPage === pg ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                            backgroundColor: currentPage === pg ? primaryColor : '#ffffff',
                            color: currentPage === pg ? '#ffffff' : '#0b1528',
                            fontWeight: 800,
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                          }}
                        >
                          {pg}
                        </button>
                      ))}

                      <button
                        disabled={currentPage === totalPages}
                        onClick={() => {
                          setCurrentPage((prev) => Math.min(totalPages, prev + 1));
                          window.scrollTo({ top: 300, behavior: 'smooth' });
                        }}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '8px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          color: currentPage === totalPages ? '#cbd5e1' : '#0b1528',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                        }}
                      >
                        Siguiente
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </main>
      )}

      {/* 5. VISTA INDIVIDUAL DE PRODUCTO CON DETALLES & ENVÍO           */}
      {/* ============================================================== */}
      {viewMode === 'product' && selectedProductDetail && (
        <main style={{ maxWidth: '1200px', margin: isMobileScreen ? '16px auto' : '30px auto', padding: isMobileScreen ? '0 12px' : '0 20px' }}>
          <button
            onClick={() => setViewMode('home')}
            style={{ border: 'none', background: 'none', color: primaryColor, fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '18px' }}
          >
            <ChevronLeft size={18} />
            <span>Volver al Catálogo</span>
          </button>

          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: isMobileScreen ? '16px' : '24px',
              border: '1px solid #e2e8f0',
              padding: isMobileScreen ? '16px' : '32px',
              display: 'grid',
              gridTemplateColumns: isMobileScreen ? '1fr' : 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: isMobileScreen ? '20px' : '36px',
              alignItems: 'start',
            }}
          >
            {/* Galería de Fotos del Producto y Variaciones Inteligentes (Sticky en Desktop) */}
            <div style={{ position: isMobileScreen ? 'static' : 'sticky', top: '90px' }}>
              <div style={{ width: '100%', paddingTop: '100%', position: 'relative', borderRadius: '20px', overflow: 'hidden', backgroundColor: '#f1f5f9', marginBottom: '14px', border: '1px solid #e2e8f0' }}>
                <img
                  src={selectedProductDetail.images?.[detailSelectedImage] || selectedProductDetail.images?.[0]}
                  alt={selectedProductDetail.name}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.3s ease' }}
                />
              </div>

              {/* Variaciones de fotos debajo de la imagen principal */}
              {selectedProductDetail.images && selectedProductDetail.images.length > 1 && (
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', display: 'block', marginBottom: '8px' }}>
                    Variaciones & Ángulos ({selectedProductDetail.images.length}):
                  </span>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {selectedProductDetail.images.map((img, idx) => {
                      const associatedColor = selectedProductDetail.colorImages 
                        ? Object.keys(selectedProductDetail.colorImages).find((k) => selectedProductDetail.colorImages[k] === img)
                        : selectedProductDetail.variations?.colors?.[idx];
                      return (
                        <div
                          key={idx}
                          onClick={() => {
                            setDetailSelectedImage(idx);
                            if (associatedColor) {
                              handleVariantSelect(selectedProductDetail.id, 'color', associatedColor);
                            }
                          }}
                          style={{
                            width: '72px',
                            borderRadius: '10px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            border: detailSelectedImage === idx ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                            boxShadow: detailSelectedImage === idx ? `0 2px 8px ${primaryColor}40` : 'none',
                            backgroundColor: '#ffffff',
                          }}
                        >
                          <img src={img} alt="Thumb" style={{ width: '100%', height: '62px', objectFit: 'cover' }} />
                          {associatedColor && (
                            <div style={{ fontSize: '0.62rem', fontWeight: 800, textAlign: 'center', padding: '2px 0', backgroundColor: '#f8fafc', color: '#1e293b', borderTop: '1px solid #f1f5f9' }}>
                              {associatedColor}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Información, Variantes y Botones de Compra */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: primaryColor, backgroundColor: `${primaryColor}15`, padding: '3px 10px', borderRadius: '6px' }}>
                    {selectedProductDetail.category}
                  </span>
                  {selectedProductDetail.free_shipping && (
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#15803d', backgroundColor: '#dcfce7', padding: '3px 10px', borderRadius: '6px' }}>
                      🚚 Envío Gratis
                    </span>
                  )}
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Ref: {selectedProductDetail.sku}</span>
                </div>

                <h1 style={{ fontSize: isMobileScreen ? '1.35rem' : '1.8rem', fontWeight: 900, color: '#0b1528', margin: '0 0 12px' }}>
                  {selectedProductDetail.name}
                </h1>

                {/* Precios */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '18px' }}>
                  <span style={{ fontSize: isMobileScreen ? '1.35rem' : '1.8rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)' }}>
                    ${selectedProductDetail.price.toLocaleString('es-CO')} COP
                  </span>
                  {selectedProductDetail.compare_at_price && (
                    <span style={{ fontSize: '1rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                      ${selectedProductDetail.compare_at_price.toLocaleString('es-CO')}
                    </span>
                  )}
                </div>

                <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, marginBottom: '24px' }}>
                  {selectedProductDetail.description}
                </p>

                {/* Tallas */}
                {selectedProductDetail.variations?.sizes && (
                  <div style={{ marginBottom: '18px' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '6px' }}>
                      Selecciona tu Talla:
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {selectedProductDetail.variations.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => handleVariantSelect(selectedProductDetail.id, 'size', s)}
                          style={{
                            padding: '6px 14px',
                            borderRadius: '8px',
                            fontWeight: 800,
                            fontSize: '0.82rem',
                            border: (selectedVariants[selectedProductDetail.id]?.size || selectedProductDetail.variations.sizes[0]) === s ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                            backgroundColor: (selectedVariants[selectedProductDetail.id]?.size || selectedProductDetail.variations.sizes[0]) === s ? `${primaryColor}15` : '#ffffff',
                            color: (selectedVariants[selectedProductDetail.id]?.size || selectedProductDetail.variations.sizes[0]) === s ? primaryColor : '#475569',
                            cursor: 'pointer',
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Colores con Cambio Inteligente de Foto */}
                {selectedProductDetail.variations?.colors && (
                  <div style={{ marginBottom: '24px' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '6px' }}>
                      Color:
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {selectedProductDetail.variations.colors.map((c) => {
                        const isColorActive = (selectedVariants[selectedProductDetail.id]?.color || selectedProductDetail.variations.colors[0]) === c;
                        return (
                          <button
                            key={c}
                            onClick={() => {
                              handleVariantSelect(selectedProductDetail.id, 'color', c);
                              // Cambiar foto principal según el color
                              if (selectedProductDetail.colorImages && selectedProductDetail.colorImages[c]) {
                                const targetImg = selectedProductDetail.colorImages[c];
                                const foundIdx = selectedProductDetail.images?.indexOf(targetImg);
                                if (foundIdx !== -1 && foundIdx !== undefined) setDetailSelectedImage(foundIdx);
                              } else {
                                const cIdx = selectedProductDetail.variations.colors.indexOf(c);
                                if (cIdx !== -1 && selectedProductDetail.images?.[cIdx]) {
                                  setDetailSelectedImage(cIdx);
                                }
                              }
                            }}
                            style={{
                              padding: '6px 14px',
                              borderRadius: '999px',
                              fontWeight: 800,
                              fontSize: '0.78rem',
                              border: isColorActive ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                              backgroundColor: isColorActive ? `${primaryColor}15` : '#ffffff',
                              color: isColorActive ? primaryColor : '#475569',
                              cursor: 'pointer',
                            }}
                          >
                            {c}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Botones de Compra & WhatsApp */}
              <div>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                  <button
                    onClick={() => addToCart(selectedProductDetail)}
                    style={{
                      flex: 1,
                      padding: '14px',
                      borderRadius: '12px',
                      backgroundColor: primaryColor,
                      color: '#ffffff',
                      border: 'none',
                      fontWeight: 900,
                      fontSize: '0.95rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: `0 4px 14px ${primaryColor}40`,
                    }}
                  >
                    <ShoppingBag size={18} />
                    <span>Agregar al Carrito</span>
                  </button>

                  <button
                    onClick={() => handleOpenDirectWhatsAppModal(selectedProductDetail)}
                    style={{
                      padding: '14px 20px',
                      borderRadius: '12px',
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      border: 'none',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      cursor: 'pointer',
                      boxShadow: '0 4px 14px rgba(22, 163, 74, 0.35)',
                    }}
                  >
                    <WhatsAppOfficialLogo size={18} color="#ffffff" />
                    <span style={{ color: '#ffffff' }}>Pedir por WhatsApp</span>
                  </button>
                </div>

                {/* Cobertura de Envíos Exacta Solicitada */}
                <div style={{ backgroundColor: '#f8fafc', padding: '14px 16px', borderRadius: '14px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '3px', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', fontWeight: 800, color: '#0b1528' }}>
                    <Truck size={16} color={primaryColor} />
                    <span>Envío rápido a todo el país</span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    De 2 a 5 días hábiles
                  </span>
                </div>

                {/* Medios de Pago Centrados y Proporcionados */}
                <div style={{ paddingTop: '18px', borderTop: '1px solid #e2e8f0', textAlign: 'center', width: '100%' }}>
                  <p style={{ fontSize: isMobileScreen ? '0.72rem' : '0.76rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 900, color: '#64748b', margin: '0 0 18px' }}>
                    Pago 100% Protegido
                  </p>
                  
                  {/* Logos de Pago Centrados y Proporcionados */}
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: isMobileScreen ? '14px' : '20px', flexWrap: 'wrap' }}>
                    <img src="/assets/payments/nequi.png" alt="Nequi" style={{ height: isMobileScreen ? '22px' : '26px', width: 'auto', maxWidth: isMobileScreen ? '90px' : '110px', objectFit: 'contain' }} />
                    <img src="/assets/payments/bre-b.png" alt="Bre-B" style={{ height: isMobileScreen ? '19px' : '22px', width: 'auto', maxWidth: isMobileScreen ? '70px' : '85px', objectFit: 'contain' }} />
                    <img src="/assets/payments/mastercard.png" alt="Mastercard" style={{ height: isMobileScreen ? '23px' : '27px', width: 'auto', maxWidth: isMobileScreen ? '105px' : '125px', objectFit: 'contain' }} />
                    <img src="/assets/payments/visa.png" alt="Visa" style={{ height: isMobileScreen ? '18px' : '21px', width: 'auto', maxWidth: isMobileScreen ? '65px' : '80px', objectFit: 'contain' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECCIÓN DE PRODUCTOS SUGERIDOS / RECOMENDADOS (CARRUSEL DE 12 ITEMS Y 4 CARDS VISIBLES) */}
          <div style={{ marginTop: '48px', backgroundColor: '#ffffff', borderRadius: '24px', padding: '32px 24px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  ✨ Productos Sugeridos & Recomendados
                </h3>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                  Referencias similares en tendencia listas para despachar hoy
                </p>
              </div>

              <button
                onClick={() => { setViewMode('catalog'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: primaryColor,
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                }}
              >
                <span>Ver Catálogo Completo</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* CARRUSEL DE 4 CARDS DE PRODUCTOS SUGERIDOS */}
            <div style={{ position: 'relative', overflow: 'hidden', padding: '6px 0', width: '100%' }}>
              <div
                style={{
                  display: 'flex',
                  gap: isMobileScreen ? '12px' : '20px',
                  transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: isMobileScreen
                    ? `translateX(calc(-${suggestedSlideIndex} * (50% + 6px)))`
                    : `translateX(calc(-${suggestedSlideIndex} * (25% + 5px)))`,
                }}
              >
                {products
                  .filter((p) => String(p.id) !== String(selectedProductDetail.id))
                  .slice(0, 12)
                  .map((p) => (
                    <div
                      key={p.id}
                      style={{
                        flex: isMobileScreen ? '0 0 calc(50% - 6px)' : '0 0 calc(25% - 15px)',
                        minWidth: isMobileScreen ? '140px' : '220px',
                        boxSizing: 'border-box',
                      }}
                    >
                      <ProductCard p={p} />
                    </div>
                  ))}
              </div>

              {/* Botones de Navegación del Carrusel Sugeridos */}
              <button
                type="button"
                onClick={() => setSuggestedSlideIndex((prev) => Math.max(0, prev - 1))}
                style={{
                  position: 'absolute',
                  left: '6px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 20,
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                  border: '1px solid #cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0b1528',
                  cursor: 'pointer',
                  opacity: suggestedSlideIndex === 0 ? 0.35 : 0.95,
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() => {
                  const maxSlides = Math.max(1, products.filter((p) => String(p.id) !== String(selectedProductDetail.id)).slice(0, 12).length - (isMobileScreen ? 1 : 3));
                  setSuggestedSlideIndex((prev) => (prev + 1) % maxSlides);
                }}
                style={{
                  position: 'absolute',
                  right: '6px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 20,
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                  border: '1px solid #cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0b1528',
                  cursor: 'pointer',
                  opacity: 0.95,
                }}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ============================================================== */}
      {/* 6. CARRITO INTELIGENTE LATERAL SIN SCROLL EXCESIVO             */}
      {/* ============================================================== */}
      {isCartOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            display: 'flex',
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(4px)',
          }}
          onClick={() => setIsCartOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '430px',
              height: '100%',
              backgroundColor: '#ffffff',
              boxShadow: '-4px 0 25px rgba(0,0,0,0.15)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div style={{ padding: '18px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingBag size={20} color={primaryColor} />
                <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  Tu Carrito ({cartTotalItems})
                </h3>
              </div>
              <button onClick={() => setIsCartOpen(false)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            {/* VISTA 1: LISTA DE PRODUCTOS */}
            {checkoutStep === 'cart' && (
              <>
                <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
                  {cart.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '60px 10px' }}>
                      <ShoppingBag size={48} style={{ color: '#cbd5e1', margin: '0 auto 12px' }} />
                      <h4 style={{ fontWeight: 800, margin: '0 0 6px' }}>Tu carrito está vacío</h4>
                      <p style={{ fontSize: '0.82rem', color: '#64748b' }}>Agrega prendas o artículos para armar tu orden.</p>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {cart.map((item) => (
                        <div key={item.cartItemId} style={{ display: 'flex', gap: '12px', padding: '10px', borderRadius: '12px', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
                          <img src={item.product.images?.[0]} alt="Item" style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                          <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, margin: '0 0 2px' }}>{item.product.name}</h4>
                            <div style={{ fontSize: '0.72rem', color: '#64748b', marginBottom: '6px' }}>
                              Talla: {item.size} • Color: {item.color}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <span style={{ fontWeight: 900, fontSize: '0.9rem' }}>${(item.unitPrice * item.quantity).toLocaleString('es-CO')}</span>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '2px 6px' }}>
                                <button onClick={() => updateCartQuantity(item.cartItemId, -1)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><Minus size={12} /></button>
                                <span style={{ fontSize: '0.78rem', fontWeight: 800 }}>{item.quantity}</span>
                                <button onClick={() => updateCartQuantity(item.cartItemId, 1)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><Plus size={12} /></button>
                              </div>
                              <button onClick={() => removeFromCart(item.cartItemId)} style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {cart.length > 0 && (
                  <div style={{ padding: '16px 20px', borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff' }}>
                    {/* Caja de Cupón de Descuento */}
                    <div style={{ marginBottom: '12px', backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <input
                          type="text"
                          placeholder="Cupón (ej. PROMO10)"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                          style={{ flex: 1, padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700 }}
                        />
                        <button
                          type="button"
                          onClick={handleApplyCoupon}
                          style={{ padding: '7px 12px', borderRadius: '8px', backgroundColor: primaryColor, color: '#ffffff', border: 'none', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}
                        >
                          Aplicar
                        </button>
                      </div>
                      {couponError && (
                        <div style={{ fontSize: '0.72rem', color: '#dc2626', marginTop: '5px', fontWeight: 600 }}>{couponError}</div>
                      )}
                      {appliedCoupon && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', fontSize: '0.75rem', color: '#16a34a', fontWeight: 800 }}>
                          <span>✓ Cupón {appliedCoupon.code} aplicado</span>
                          <button
                            type="button"
                            onClick={() => { setAppliedCoupon(null); setCouponCode(''); }}
                            style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.7rem', textDecoration: 'underline' }}
                          >
                            Quitar
                          </button>
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.88rem' }}>
                      <span style={{ color: '#64748b' }}>Subtotal Productos:</span>
                      <strong>${cartSubtotal.toLocaleString('es-CO')} COP</strong>
                    </div>

                    {appliedCoupon && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.84rem', color: '#16a34a', fontWeight: 800 }}>
                        <span>Descuento Cupón ({appliedCoupon.code}):</span>
                        <span>-{appliedCoupon.type === 'free_shipping' ? 'Envío Gratis' : `$${couponDiscountAmount.toLocaleString('es-CO')} COP`}</span>
                      </div>
                    )}
                    <button
                      onClick={() => setCheckoutStep('checkout')}
                      style={{
                        width: '100%',
                        padding: '13px',
                        borderRadius: '12px',
                        backgroundColor: primaryColor,
                        color: '#ffffff',
                        border: 'none',
                        fontWeight: 900,
                        fontSize: '0.95rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                      }}
                    >
                      <span>Ingresar Datos de Entrega</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </>
            )}

            {/* VISTA 2: FORMULARIO INTELIGENTE SIN SCROLL EXCESIVO */}
            {checkoutStep === 'checkout' && (
              <form onSubmit={handleSendWhatsAppOrder} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ padding: '16px 20px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    style={{ border: 'none', background: 'none', color: primaryColor, fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', padding: 0, marginBottom: '6px' }}
                  >
                    <ChevronLeft size={14} />
                    <span>Revisar artículos</span>
                  </button>

                  <h4 style={{ fontSize: '1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Datos del Cliente & Despacho
                  </h4>

                  {/* Nombre y WhatsApp */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Carolina Restrepo"
                        value={customerInfo.name}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                        WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="312 456 7890"
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
                      />
                    </div>
                  </div>

                  {/* Ciudad y Barrio */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                        Ciudad de Destino *
                      </label>
                      <select
                        value={customerInfo.city}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', backgroundColor: '#fff' }}
                      >
                        {shippingRates.map((r) => (
                          <option key={r.city} value={r.city}>
                            {r.city} (${r.price.toLocaleString('es-CO')})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                        Barrio / Sector *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: El Poblado, Chapinero..."
                        value={customerInfo.barrio || ''}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, barrio: e.target.value })}
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
                      />
                    </div>
                  </div>

                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                        Método de Entrega
                      </label>
                      <select
                        value={customerInfo.deliveryMethod}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, deliveryMethod: e.target.value })}
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', backgroundColor: '#fff' }}
                      >
                        <option value="delivery">Envío a Domicilio</option>
                        <option value="pickup">Retiro en Local (Gratis)</option>
                      </select>
                    </div>

                  {/* Dirección */}
                  <div>
                    <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                      Dirección y Barrio de Entrega
                    </label>
                    <input
                      type="text"
                      placeholder="Calle 127 # 15-45 Apto 302"
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
                    />
                  </div>

                  {/* Transportadora */}
                  {customerInfo.deliveryMethod === 'delivery' && activeCarriers.length > 0 && (
                    <div>
                      <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569', display: 'block', marginBottom: '3px' }}>
                        Transportadora Aliada
                      </label>
                      <select
                        value={customerInfo.carrier}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, carrier: e.target.value })}
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', backgroundColor: '#fff' }}
                      >
                        {activeCarriers.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Resumen Compacto */}
                  <div style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '10px', border: '1px solid #bbf7d0', marginTop: '4px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#166534', marginBottom: '3px' }}>
                      <span>Subtotal:</span>
                      <strong>${cartSubtotal.toLocaleString('es-CO')} COP</strong>
                    </div>
                    {appliedCoupon && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#15803d', fontWeight: 800, marginBottom: '3px' }}>
                        <span>Cupón ({appliedCoupon.code}):</span>
                        <span>-{appliedCoupon.type === 'free_shipping' ? 'Envío Gratis' : `$${couponDiscountAmount.toLocaleString('es-CO')} COP`}</span>
                      </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#166534', marginBottom: '6px' }}>
                      <span>Costo de Envío:</span>
                      <strong>{selectedShippingRate.text}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', fontWeight: 900, color: '#14532d', borderTop: '1px dashed #86efac', paddingTop: '6px' }}>
                      <span>Total Final:</span>
                      <span>${cartGrandTotal.toLocaleString('es-CO')} COP</span>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '14px 20px', borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff' }}>
                  <CheckoutGateways
                    store={store}
                    cart={cart}
                    customerInfo={customerInfo}
                    shippingCop={selectedShippingRate.price}
                    discountCop={couponDiscountAmount}
                    primaryColor={primaryColor}
                  />
                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      padding: '13px',
                      borderRadius: '12px',
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      border: 'none',
                      fontWeight: 900,
                      fontSize: '0.95rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 14px rgba(22, 163, 74, 0.4)',
                    }}
                  >
                    <MessageCircle size={18} />
                    <span>Confirmar Pedido en WhatsApp</span>
                  </button>
                </div>
              </form>
            )}

            {/* VISTA 3: ÉXITO */}
            {checkoutStep === 'success' && (
              <div style={{ flex: 1, padding: '30px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                  <Check size={32} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', marginBottom: '6px' }}>¡Pedido Enviado a WhatsApp!</h3>
                <p style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.4, marginBottom: '20px' }}>
                  El chat de WhatsApp se ha abierto con los detalles y dirección de entrega. El equipo de <strong>{store.name}</strong> te responderá al instante.
                </p>
                <button
                  onClick={() => { setCart([]); setCheckoutStep('cart'); setIsCartOpen(false); }}
                  style={{ padding: '10px 20px', borderRadius: '10px', backgroundColor: primaryColor, color: '#ffffff', border: 'none', fontWeight: 800, cursor: 'pointer' }}
                >
                  Seguir Comprando
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer Profesional 3 Columnas en Desktop y Centrado en Móvil */}
      <footer style={{ borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff', padding: isMobileScreen ? '32px 16px' : '48px 32px', marginTop: '60px' }}>
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: isMobileScreen ? 'flex' : 'grid',
            flexDirection: 'column',
            gridTemplateColumns: '1.2fr 1fr 1fr',
            gap: isMobileScreen ? '24px' : '36px',
            alignItems: isMobileScreen ? 'center' : 'start',
            textAlign: isMobileScreen ? 'center' : 'left',
          }}
        >
          {/* Columna 1: Información de la Tienda */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: isMobileScreen ? 'center' : 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '34px', height: '34px', borderRadius: '10px', backgroundColor: primaryColor, color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.95rem', boxShadow: `0 3px 8px ${primaryColor}30` }}>
                {store.name?.charAt(0)}
              </div>
              <span style={{ fontWeight: 900, fontSize: '1.15rem', color: '#0b1528' }}>{store.name}</span>
            </div>
            <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0, lineHeight: 1.5, maxWidth: '340px' }}>
              Tienda Oficial Online con despachos directos y garantía en toda Colombia. Compra segura con atención por WhatsApp.
            </p>
          </div>

          {/* Columna 2: Políticas y Garantías */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: isMobileScreen ? 'center' : 'flex-start' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Políticas & Términos
            </span>
            <div style={{ display: 'flex', flexDirection: isMobileScreen ? 'row' : 'column', gap: isMobileScreen ? '12px' : '8px', flexWrap: 'wrap', justifyContent: isMobileScreen ? 'center' : 'flex-start' }}>
              <button
                onClick={() => setPolicyModalType('shipping')}
                style={{ border: 'none', background: 'none', padding: 0, color: '#475569', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left', transition: 'color 0.15s' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = primaryColor; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#475569'; }}
              >
                🚚 Políticas de Envío y Tiempos
              </button>
              <button
                onClick={() => setPolicyModalType('returns')}
                style={{ border: 'none', background: 'none', padding: 0, color: '#475569', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left', transition: 'color 0.15s' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = primaryColor; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#475569'; }}
              >
                🔄 Cambios, Tallas y Devoluciones
              </button>
              <button
                onClick={() => setPolicyModalType('terms')}
                style={{ border: 'none', background: 'none', padding: 0, color: '#475569', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left', transition: 'color 0.15s' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = primaryColor; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#475569'; }}
              >
                ⚖️ Términos del Servicio & Privacidad
              </button>
            </div>
          </div>

          {/* Columna 3: Canales Oficiales & Impulsado por Zeply */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: isMobileScreen ? 'center' : 'flex-end', textAlign: isMobileScreen ? 'center' : 'right' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Atención & Redes
            </span>
            {store.social && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                {store.social.whatsapp && (
                  <a
                    href={`https://api.whatsapp.com/send?phone=${store.social.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    title="WhatsApp Oficial"
                    style={{ display: 'flex', alignItems: 'center', padding: '6px', borderRadius: '8px', backgroundColor: '#f1f5f9', color: '#16a34a' }}
                  >
                    <WhatsAppOfficialLogo size={20} color="#16a34a" />
                  </a>
                )}
                {store.social.instagram && (
                  <a
                    href={store.social.instagram.startsWith('http') ? store.social.instagram : `https://instagram.com/${store.social.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noreferrer"
                    title="Instagram"
                    style={{ display: 'flex', alignItems: 'center', padding: '6px', borderRadius: '8px', backgroundColor: '#f1f5f9' }}
                  >
                    <InstagramLogo size={20} />
                  </a>
                )}
                {store.social.tiktok && (
                  <a
                    href={store.social.tiktok.startsWith('http') ? store.social.tiktok : `https://tiktok.com/@${store.social.tiktok.replace('@', '')}`}
                    target="_blank"
                    rel="noreferrer"
                    title="TikTok"
                    style={{ display: 'flex', alignItems: 'center', padding: '6px', borderRadius: '8px', backgroundColor: '#f1f5f9' }}
                  >
                    <TikTokLogo size={20} />
                  </a>
                )}
                {store.social.facebook && (
                  <a
                    href={store.social.facebook.startsWith('http') ? store.social.facebook : `https://facebook.com/${store.social.facebook}`}
                    target="_blank"
                    rel="noreferrer"
                    title="Facebook"
                    style={{ display: 'flex', alignItems: 'center', padding: '6px', borderRadius: '8px', backgroundColor: '#f1f5f9' }}
                  >
                    <FacebookLogo size={20} />
                  </a>
                )}
              </div>
            )}

            <a
              href="https://tienda-zeply.vercel.app/"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.78rem',
                color: '#64748b',
                textDecoration: 'none',
                marginTop: '4px',
                padding: '6px 12px',
                borderRadius: '8px',
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
              }}
            >
              <span>⚡ Impulsado por</span>
              <img src="/zeply-logo.png" alt="Zeply" style={{ height: '20px', width: 'auto', verticalAlign: 'middle' }} />
            </a>
          </div>
        </div>
      </footer>

      {/* ============================================================== */}
      {/* 7. MODAL DE PEDIDO DIRECTO POR WHATSAPP (1 PRODUCTO RÁPIDO)     */}
      {/* ============================================================== */}
      {isDirectWhatsAppOpen && directProduct && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(4px)',
            padding: '20px',
          }}
          onClick={() => setIsDirectWhatsAppOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '480px',
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '24px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <WhatsAppOfficialLogo size={22} />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                  Pedir por WhatsApp
                </h3>
              </div>
              <button onClick={() => setIsDirectWhatsAppOpen(false)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            {/* Resumen del producto seleccionado */}
            <div style={{ display: 'flex', gap: '14px', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '14px', border: '1px solid #e2e8f0', marginBottom: '18px' }}>
              <img
                src={directProduct.images?.[0]}
                alt={directProduct.name}
                style={{ width: '68px', height: '68px', borderRadius: '10px', objectFit: 'cover' }}
              />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 900, color: '#0b1528', margin: '0 0 2px' }}>{directProduct.name}</h4>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '6px' }}>
                  Talla: <strong>{selectedVariants[directProduct.id]?.size || directProduct.variations?.sizes?.[0] || 'Estándar'}</strong> • Color: <strong>{selectedVariants[directProduct.id]?.color || directProduct.variations?.colors?.[0] || 'Original'}</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '1rem', fontWeight: 900, color: '#0b1528' }}>
                    ${(directProduct.price * directQuantity).toLocaleString('es-CO')} COP
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '2px 8px' }}>
                    <button type="button" onClick={() => setDirectQuantity(Math.max(1, directQuantity - 1))} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 900 }}>-</button>
                    <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>{directQuantity}</span>
                    <button type="button" onClick={() => setDirectQuantity(directQuantity + 1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 900 }}>+</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulario de envío directo */}
            <form onSubmit={handleSendDirectWhatsAppOrder} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                  Nombre y Apellidos *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Tu nombre completo..."
                  value={directCustomerInfo.name}
                  onChange={(e) => setDirectCustomerInfo({ ...directCustomerInfo, name: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                  Número de WhatsApp para coordinar entrega *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Ej: 312 456 7890"
                  value={directCustomerInfo.phone}
                  onChange={(e) => setDirectCustomerInfo({ ...directCustomerInfo, phone: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                    Ciudad de Destino *
                  </label>
                  <select
                    value={directCustomerInfo.city}
                    onChange={(e) => setDirectCustomerInfo({ ...directCustomerInfo, city: e.target.value })}
                    style={{ width: '100%', padding: '9px 10px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.82rem', backgroundColor: '#fff' }}
                  >
                    {shippingRates.map((r) => (
                      <option key={r.city} value={r.city}>{r.city} (${r.price.toLocaleString('es-CO')})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                    Barrio / Sector *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: El Poblado, Chapinero..."
                    value={directCustomerInfo.barrio}
                    onChange={(e) => setDirectCustomerInfo({ ...directCustomerInfo, barrio: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                  Dirección Completa de Entrega *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Calle / Carrera / Apto o Casa..."
                  value={directCustomerInfo.address}
                  onChange={(e) => setDirectCustomerInfo({ ...directCustomerInfo, address: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                  Notas u Observaciones (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Punto de referencia, horario preferido..."
                  value={directCustomerInfo.notes}
                  onChange={(e) => setDirectCustomerInfo({ ...directCustomerInfo, notes: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                />
              </div>

              {/* Total Final */}
              <div style={{ backgroundColor: '#f0fdf4', padding: '12px 14px', borderRadius: '12px', border: '1px solid #bbf7d0', marginTop: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#166534', marginBottom: '4px' }}>
                  <span>Subtotal ({directQuantity} und):</span>
                  <strong>${(directProduct.price * directQuantity).toLocaleString('es-CO')} COP</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#166534', marginBottom: '6px' }}>
                  <span>Envío a {directCustomerInfo.city}:</span>
                  <strong>{directProduct.price * directQuantity >= 150000 ? '¡Gratis!' : `$${((shippingRates.find(r => r.city === directCustomerInfo.city)?.price) || 12000).toLocaleString('es-CO')} COP`}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.05rem', fontWeight: 900, color: '#14532d', borderTop: '1px dashed #86efac', paddingTop: '6px' }}>
                  <span>Total a Pagar:</span>
                  <span>${((directProduct.price * directQuantity) + (directProduct.price * directQuantity >= 150000 ? 0 : ((shippingRates.find(r => r.city === directCustomerInfo.city)?.price) || 12000))).toLocaleString('es-CO')} COP</span>
                </div>
              </div>

              <button
                type="submit"
                style={{
                  marginTop: '8px',
                  width: '100%',
                  padding: '14px',
                  borderRadius: '12px',
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  border: 'none',
                  fontWeight: 900,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 14px rgba(22, 163, 74, 0.4)',
                }}
              >
                <WhatsAppOfficialLogo size={20} />
                <span>Confirmar y Enviar Pedido a WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 8. MODAL DE POLÍTICAS DE LA TIENDA                              */}
      {/* ============================================================== */}
      {policyModalType && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(4px)',
            padding: '20px',
          }}
          onClick={() => setPolicyModalType(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '520px',
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '28px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
              maxHeight: '80vh',
              overflowY: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                {policyModalType === 'shipping' && '🚚 Políticas de Envío y Tiempos de Entrega'}
                {policyModalType === 'returns' && '🔄 Políticas de Cambio & Garantías'}
                {policyModalType === 'terms' && '📜 Términos del Servicio & Privacidad'}
              </h3>
              <button onClick={() => setPolicyModalType(null)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.6 }}>
              {policyModalType === 'shipping' && (
                store.shipping_policy ? (
                  <div style={{ whiteSpace: 'pre-wrap' }}>{store.shipping_policy}</div>
                ) : (
                  <div>
                    <p>En <strong>{store.name}</strong> realizamos despachos a nivel nacional a través de transportadoras aliadas certificadas (Coordinadora, Inter Rapidísimo, Servientrega y Envía).</p>
                    <p><strong>Tiempos de entrega habituales:</strong><br/>
                    • Bogotá y Medellín: 1 a 2 días hábiles.<br/>
                    • Cali, Barranquilla, Bucaramanga y Eje Cafetero: 2 a 3 días hábiles.<br/>
                    • Resto de Colombia y destinos especiales: 3 a 5 días hábiles.</p>
                    <p>Una vez despachado el paquete, te notificamos por WhatsApp el número de guía para que puedas rastrearlo en tiempo real.</p>
                  </div>
                )
              )}

              {policyModalType === 'returns' && (
                store.returns_policy ? (
                  <div style={{ whiteSpace: 'pre-wrap' }}>{store.returns_policy}</div>
                ) : (
                  <div>
                    <p>Tu satisfacción es nuestra prioridad en <strong>{store.name}</strong>.</p>
                    <p><strong>Condiciones para cambios de talla o referencia:</strong><br/>
                    • Cuentas con un plazo de hasta 30 días calendario tras recibir tu pedido.<br/>
                    • La prenda o artículo debe estar en su estado original, sin señales de uso, con etiquetas y empaque original intacto.<br/>
                    • Para iniciar una solicitud de cambio, comunícate directamente con nuestra línea de WhatsApp oficial.</p>
                  </div>
                )
              )}

              {policyModalType === 'terms' && (
                store.terms_policy ? (
                  <div style={{ whiteSpace: 'pre-wrap' }}>{store.terms_policy}</div>
                ) : (
                  <div>
                    <p>Al realizar una compra en <strong>{store.name}</strong> a través de nuestra plataforma Zeply, aceptas que los pedidos son coordinados directamente con la tienda por medio de WhatsApp.</p>
                    <p><strong>Protección de datos personales:</strong><br/>
                    Tus datos de contacto, dirección y teléfono se emplean exclusivamente para la gestión de la compra, facturación y despacho de tu orden, garantizando la total privacidad y confidencialidad.</p>
                  </div>
                )
              )}
            </div>

            <button
              onClick={() => setPolicyModalType(null)}
              style={{
                marginTop: '20px',
                width: '100%',
                padding: '11px',
                borderRadius: '10px',
                backgroundColor: primaryColor,
                color: '#ffffff',
                border: 'none',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      {/* TOAST FLOTANTE AL AGREGAR AL CARRITO */}
      {addedToCartToast && (
        <div
          style={{
            position: 'fixed',
            top: '80px',
            right: '20px',
            zIndex: 100,
            backgroundColor: '#0b1528',
            color: '#ffffff',
            padding: '12px 18px',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
            fontSize: '0.85rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Sparkles size={16} color="#38bdf8" />
          <span>{addedToCartToast}</span>
        </div>
      )}

      {/* ============================================================== */}
      {/* 9. BOTÓN FLOTANTE OFICIAL DE WHATSAPP CON CHATBOT TOOLTIP     */}
      {/* ============================================================== */}
      {store.floating_whatsapp !== false && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 50,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '8px',
          }}
        >
          {/* Chatbot Bubble Tooltip (Solo en hover desktop) */}
          {!isMobileScreen && isWhatsAppTooltipHovered && (
            <div
              style={{
                backgroundColor: '#ffffff',
                padding: '10px 14px',
                borderRadius: '16px 16px 4px 16px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.14)',
                border: '1px solid #e2e8f0',
                maxWidth: '220px',
                fontSize: '0.78rem',
                color: '#0b1528',
                lineHeight: 1.35,
              }}
            >
              <span style={{ fontWeight: 800, color: '#16a34a', display: 'block', marginBottom: '2px' }}>
                👋 ¡Hola! ¿Tienes dudas?
              </span>
              Escríbenos directamente a WhatsApp y te asesoramos al instante.
            </div>
          )}

          <a
            href={`https://api.whatsapp.com/send?phone=${(store.whatsapp || '573124567890').replace(/\D/g, '')}&text=${encodeURIComponent(`Hola ${store.name}, tengo una consulta sobre sus productos.`)}`}
            target="_blank"
            rel="noreferrer"
            title="Chatea con nosotros por WhatsApp"
            onMouseEnter={() => setIsWhatsAppTooltipHovered(true)}
            onMouseLeave={() => setIsWhatsAppTooltipHovered(false)}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: '#25D366',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 22px rgba(37, 211, 102, 0.45)',
              cursor: 'pointer',
              transition: 'transform 0.2s',
            }}
          >
            <WhatsAppOfficialLogo size={32} color="#ffffff" />
          </a>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (min-width: 768px) {
          .nav-desktop { display: flex !important; }
          .search-desktop { display: block !important; }
        }
        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.06) !important;
        }
      `}</style>
    </div>
  );
}
