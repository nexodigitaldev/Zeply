import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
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
import confetti from 'canvas-confetti';

export default function StoreFront() {
  const { slug } = useParams();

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

  // Filtros de Catálogo Completo
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [filterSize, setFilterSize] = useState('ALL');
  const [filterColor, setFilterColor] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-asc', 'price-desc', 'name'
  const [categories, setCategories] = useState([]);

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
    address: '',
    deliveryMethod: 'delivery', // 'delivery', 'pickup'
    carrier: 'Inter Rapidísimo',
    notes: '',
  });

  // Selección de variantes de productos en la grid
  const [selectedVariants, setSelectedVariants] = useState({});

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

    setStore(foundStore);

    // Cargar envíos personalizados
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
          stock: 18,
          sku: 'BOM-01',
          images: [
            'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&auto=format&fit=crop&q=80',
          ],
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
          stock: 12,
          sku: 'VES-02',
          images: [
            'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80',
          ],
          variations: { sizes: ['XS', 'S', 'M'], colors: ['Rosa Pastel', 'Azul Navy'] },
          is_active: true,
        },
        {
          id: 'prod-3',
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
          id: 'prod-4',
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
          id: 'prod-5',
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
          id: 'prod-6',
          name: 'Blazer Entallado Crepe Elegance',
          description: 'Sastrería contemporánea con solapas italianas y botones dorados de colección.',
          price: 245000,
          compare_at_price: 320000,
          category: 'Chaquetas & Abrigos',
          stock: 9,
          sku: 'BLZ-06',
          images: [
            'https://images.unsplash.com/photo-1548624149-f9b1859aa9d0?w=600&auto=format&fit=crop&q=80',
          ],
          variations: { sizes: ['XS', 'S', 'M', 'L'], colors: ['Blanco', 'Negro'] },
          is_active: true,
        },
        {
          id: 'prod-7',
          name: 'Camisa Lino Italiano Relaxed Fit',
          description: 'Fibra 100% natural transpirable con cuello francés y botones de nácar.',
          price: 149000,
          compare_at_price: 190000,
          category: 'Camisas & Tops',
          stock: 25,
          sku: 'CAM-07',
          images: [
            'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80',
          ],
          variations: { sizes: ['S', 'M', 'L', 'XL'], colors: ['Beige', 'Blanco', 'Azul Navy'] },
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

    setProducts(loadedProds);
    const cats = Array.from(new Set(loadedProds.map((p) => p.category).filter(Boolean)));
    setCategories(cats);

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

    setIsCartOpen(true);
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

  // Calcular costo de envío según ciudad y umbral de envío gratis
  const selectedShippingRate = useMemo(() => {
    if (customerInfo.deliveryMethod === 'pickup') return { price: 0, text: 'Gratis (Retiro en Local)' };
    if (cartSubtotal >= 150000) return { price: 0, text: '¡Envío Gratis Aplicado!' };
    const matched = shippingRates.find((r) => r.city === customerInfo.city) || shippingRates[0];
    return { price: matched?.price || 12000, text: `$${(matched?.price || 12000).toLocaleString('es-CO')} COP` };
  }, [customerInfo.city, customerInfo.deliveryMethod, cartSubtotal, shippingRates]);

  const cartGrandTotal = cartSubtotal + selectedShippingRate.price;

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

    orderText += `\n💰 *TOTAL A PAGAR: $${cartGrandTotal.toLocaleString('es-CO')} COP*\n\n`;
    orderText += `Hola, deseo confirmar este pedido para coordinar el pago y la entrega. ¡Muchas gracias!`;

    // Guardar orden en el dashboard de la tienda
    const newOrderObj = {
      id: `ord-${Date.now()}`,
      order_number: `#${orderNumber}`,
      customer_name: `${customerInfo.name} (${customerInfo.city})`,
      customer_phone: customerInfo.phone,
      address: customerInfo.address,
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

  // Filtrado de productos para el Catálogo Completo
  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      if (!p.is_active) return false;
      const matchesCat = filterCategory === 'ALL' || p.category === filterCategory;
      const matchesSize = filterSize === 'ALL' || p.variations?.sizes?.includes(filterSize);
      const matchesColor = filterColor === 'ALL' || p.variations?.colors?.includes(filterColor);
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSize && matchesColor && matchesSearch;
    });

    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [products, filterCategory, filterSize, filterColor, searchQuery, sortBy]);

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

  const primaryColor = store.primary_color || '#0284c7';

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
          />

          {/* BADGE CUADRADO ROJO COMPACTO (SOLO SI TIENE DESCUENTO) */}
          {discount > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                backgroundColor: '#ef4444',
                color: '#ffffff',
                fontSize: '0.78rem',
                fontWeight: 900,
                padding: '4px 8px',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(239, 68, 68, 0.4)',
              }}
            >
              -{discount}%
            </div>
          )}

          {/* SKU */}
          {p.sku && (
            <span
              style={{
                position: 'absolute',
                bottom: '8px',
                right: '10px',
                backgroundColor: 'rgba(255,255,255,0.9)',
                color: '#475569',
                fontSize: '0.68rem',
                fontWeight: 800,
                padding: '2px 6px',
                borderRadius: '4px',
              }}
            >
              Ref: {p.sku}
            </span>
          )}
        </div>

        {/* Detalles del Producto con la Categoría debajo */}
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
          <div>
            {/* CATEGORÍA AL LADO DEL TÍTULO */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: primaryColor,
                  backgroundColor: `${primaryColor}15`,
                  padding: '3px 8px',
                  borderRadius: '6px',
                }}
              >
                {p.category}
              </span>
              <span style={{ fontSize: '0.7rem', color: '#16a34a', fontWeight: 700 }}>
                ● En Stock
              </span>
            </div>

            <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0b1528', margin: '0 0 4px', lineHeight: 1.3 }}>
              {p.name}
            </h3>

            {/* Selector de Tallas */}
            {p.variations?.sizes && p.variations.sizes.length > 0 && (
              <div style={{ margin: '8px 0 6px' }} onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {p.variations.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleVariantSelect(p.id, 'size', s)}
                      style={{
                        padding: '3px 7px',
                        fontSize: '0.7rem',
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
              </div>
            )}
          </div>

          <div>
            {/* Precios */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', margin: '10px 0 12px' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)' }}>
                ${p.price?.toLocaleString('es-CO')}
              </span>
              {p.compare_at_price && p.compare_at_price > p.price && (
                <span style={{ fontSize: '0.82rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                  ${p.compare_at_price.toLocaleString('es-CO')}
                </span>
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
                gap: '8px',
                padding: '10px',
                borderRadius: '10px',
                backgroundColor: primaryColor,
                color: '#ffffff',
                border: 'none',
                fontWeight: 800,
                fontSize: '0.85rem',
                cursor: 'pointer',
                boxShadow: `0 4px 12px ${primaryColor}30`,
              }}
            >
              <ShoppingBag size={16} />
              <span>Agregar al Carrito</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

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
        {/* Banner Superior Promocional */}
        <div
          style={{
            backgroundColor: primaryColor,
            color: '#ffffff',
            padding: '7px 16px',
            fontSize: '0.78rem',
            fontWeight: 700,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <Sparkles size={14} />
          <span>¡Bienvenidos a {store.name}! Envíos seguros a toda Colombia directo a WhatsApp</span>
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
          <div style={{ display: 'none', gap: '20px', alignItems: 'center' }} className="nav-desktop">
            <button
              onClick={() => { setViewMode('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{ border: 'none', background: 'none', fontSize: '0.88rem', fontWeight: viewMode === 'home' ? 900 : 600, color: viewMode === 'home' ? primaryColor : '#475569', cursor: 'pointer' }}
            >
              Inicio
            </button>
            <button
              onClick={() => { setViewMode('catalog'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{ border: 'none', background: 'none', fontSize: '0.88rem', fontWeight: viewMode === 'catalog' ? 900 : 600, color: viewMode === 'catalog' ? primaryColor : '#475569', cursor: 'pointer' }}
            >
              Catálogo Completo
            </button>
            <a
              href={`https://api.whatsapp.com/send?phone=${(store.whatsapp || '573124567890').replace(/\D/g, '')}&text=${encodeURIComponent(`Hola ${store.name}, tengo una consulta sobre sus productos.`)}`}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: '0.88rem', fontWeight: 600, color: '#475569', textDecoration: 'none' }}
            >
              Contacto WhatsApp
            </a>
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
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '999px',
                backgroundColor: primaryColor,
                color: '#ffffff',
                border: 'none',
                fontWeight: 800,
                fontSize: '0.88rem',
                cursor: 'pointer',
                boxShadow: `0 4px 14px ${primaryColor}40`,
              }}
            >
              <ShoppingBag size={18} />
              <span className="hidden sm:inline">Carrito</span>
              {cartTotalItems > 0 && (
                <span
                  style={{
                    backgroundColor: '#ffffff',
                    color: primaryColor,
                    fontSize: '0.75rem',
                    fontWeight: 900,
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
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
                  alt={b.title}
                  style={{ width: '100%', height: '360px', objectFit: 'cover', filter: 'brightness(0.68)' }}
                />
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
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {featuredProducts.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </div>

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
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MessageCircle size={22} />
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
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                🔥 Novedades & Tendencias de Temporada
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
                Recién ingresados al catálogo de {store.name}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', marginBottom: '32px' }}>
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
      {/* 4. VISTA DE CATÁLOGO COMPLETO CON SIDEBAR DE FILTROS A LA IZQ  */}
      {/* ============================================================== */}
      {viewMode === 'catalog' && (
        <main style={{ maxWidth: '1360px', margin: '30px auto', padding: '0 20px' }}>
          <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => setViewMode('home')}
              style={{ border: 'none', background: 'none', color: primaryColor, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <ChevronLeft size={16} />
              <span>Volver a Inicio</span>
            </button>
            <span style={{ color: '#cbd5e1' }}>/</span>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Catálogo Completo</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '28px' }}>
            {/* SIDEBAR DE FILTROS EN LADO IZQUIERDO */}
            <aside style={{ gridColumn: 'span 3' }} className="hidden md:block">
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  padding: '24px',
                  border: '1px solid #e2e8f0',
                  position: 'sticky',
                  top: '100px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sliders size={18} color={primaryColor} />
                    <span>Filtros</span>
                  </h3>
                  {(filterCategory !== 'ALL' || filterSize !== 'ALL' || filterColor !== 'ALL') && (
                    <button
                      onClick={() => { setFilterCategory('ALL'); setFilterSize('ALL'); setFilterColor('ALL'); }}
                      style={{ border: 'none', background: 'none', color: '#ef4444', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer' }}
                    >
                      Limpiar
                    </button>
                  )}
                </div>

                {/* Filtro por Categorías */}
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
                    Categorías:
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <button
                      onClick={() => setFilterCategory('ALL')}
                      style={{
                        textAlign: 'left',
                        padding: '6px 10px',
                        borderRadius: '8px',
                        border: 'none',
                        backgroundColor: filterCategory === 'ALL' ? `${primaryColor}15` : 'transparent',
                        color: filterCategory === 'ALL' ? primaryColor : '#475569',
                        fontWeight: filterCategory === 'ALL' ? 800 : 500,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                      }}
                    >
                      Todas ({products.length})
                    </button>
                    {categories.map((c) => {
                      const count = products.filter((p) => p.category === c).length;
                      return (
                        <button
                          key={c}
                          onClick={() => setFilterCategory(c)}
                          style={{
                            textAlign: 'left',
                            padding: '6px 10px',
                            borderRadius: '8px',
                            border: 'none',
                            backgroundColor: filterCategory === c ? `${primaryColor}15` : 'transparent',
                            color: filterCategory === c ? primaryColor : '#475569',
                            fontWeight: filterCategory === c ? 800 : 500,
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span>{c}</span>
                          <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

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
                    style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', backgroundColor: '#ffffff' }}
                  >
                    <option value="featured">Destacados</option>
                    <option value="price-asc">Menor Precio</option>
                    <option value="price-desc">Mayor Precio</option>
                    <option value="name">Alfabético A-Z</option>
                  </select>
                </div>
              </div>
            </aside>

            {/* GRID DE PRODUCTOS FILTRADOS */}
            <div style={{ gridColumn: 'span 12' }} className="md:col-span-9">
              <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', color: '#64748b' }}>
                  Mostrando <strong>{filteredProducts.length}</strong> productos
                </span>
              </div>

              {filteredProducts.length === 0 ? (
                <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '60px 20px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                  <ShoppingBag size={48} style={{ color: '#cbd5e1', margin: '0 auto 12px' }} />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1e293b' }}>No hay productos con estos filtros</h4>
                  <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '6px 0 16px' }}>Intenta cambiando la categoría o talla seleccionada.</p>
                  <button
                    onClick={() => { setFilterCategory('ALL'); setFilterSize('ALL'); setSearchQuery(''); }}
                    style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: primaryColor, color: '#ffffff', border: 'none', fontWeight: 800, cursor: 'pointer' }}
                  >
                    Restablecer Filtros
                  </button>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
                  {filteredProducts.map((p) => (
                    <ProductCard key={p.id} p={p} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      )}

      {/* ============================================================== */}
      {/* 5. VISTA INDIVIDUAL DE PRODUCTO CON DETALLES & ENVÍO           */}
      {/* ============================================================== */}
      {viewMode === 'product' && selectedProductDetail && (
        <main style={{ maxWidth: '1200px', margin: '30px auto', padding: '0 20px' }}>
          <button
            onClick={() => setViewMode('home')}
            style={{ border: 'none', background: 'none', color: primaryColor, fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '24px' }}
          >
            <ChevronLeft size={18} />
            <span>Volver al Catálogo</span>
          </button>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', border: '1px solid #e2e8f0', padding: '32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '36px' }}>
            {/* Galería de Fotos del Producto */}
            <div>
              <div style={{ width: '100%', paddingTop: '100%', position: 'relative', borderRadius: '20px', overflow: 'hidden', backgroundColor: '#f1f5f9', marginBottom: '14px' }}>
                <img
                  src={selectedProductDetail.images?.[detailSelectedImage] || selectedProductDetail.images?.[0]}
                  alt={selectedProductDetail.name}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Miniaturas */}
              {selectedProductDetail.images && selectedProductDetail.images.length > 1 && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  {selectedProductDetail.images.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setDetailSelectedImage(idx)}
                      style={{
                        width: '70px',
                        height: '70px',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        border: detailSelectedImage === idx ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                      }}
                    >
                      <img src={img} alt="Thumb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ))}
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
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Ref: {selectedProductDetail.sku}</span>
                </div>

                <h1 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b1528', margin: '0 0 12px' }}>
                  {selectedProductDetail.name}
                </h1>

                {/* Precios */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '18px' }}>
                  <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)' }}>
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

                {/* Colores */}
                {selectedProductDetail.variations?.colors && (
                  <div style={{ marginBottom: '24px' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '6px' }}>
                      Color:
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {selectedProductDetail.variations.colors.map((c) => (
                        <button
                          key={c}
                          onClick={() => handleVariantSelect(selectedProductDetail.id, 'color', c)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '999px',
                            fontWeight: 700,
                            fontSize: '0.78rem',
                            border: (selectedVariants[selectedProductDetail.id]?.color || selectedProductDetail.variations.colors[0]) === c ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                            backgroundColor: (selectedVariants[selectedProductDetail.id]?.color || selectedProductDetail.variations.colors[0]) === c ? `${primaryColor}15` : '#ffffff',
                            color: (selectedVariants[selectedProductDetail.id]?.color || selectedProductDetail.variations.colors[0]) === c ? primaryColor : '#475569',
                            cursor: 'pointer',
                          }}
                        >
                          {c}
                        </button>
                      ))}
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

                  <a
                    href={`https://api.whatsapp.com/send?phone=${(store.whatsapp || '573124567890').replace(/\D/g, '')}&text=${encodeURIComponent(`Hola ${store.name}, deseo comprar el producto: *${selectedProductDetail.name}* (Ref: ${selectedProductDetail.sku}) por $${selectedProductDetail.price.toLocaleString('es-CO')} COP.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      padding: '14px 20px',
                      borderRadius: '12px',
                      backgroundColor: '#10b981',
                      color: '#ffffff',
                      textDecoration: 'none',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <MessageCircle size={18} />
                    <span>Pedir Directo</span>
                  </a>
                </div>

                {/* Cobertura de Envíos */}
                <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '14px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', fontWeight: 800, color: '#0b1528' }}>
                    <Truck size={16} color={primaryColor} />
                    <span>Envíos rápidos a todo el país</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    Bogotá (1-2 días) • Medellín y Cali (2 días) • Costa y Santanderes (2-3 días) con {activeCarriers.join(', ')}.
                  </span>
                </div>
              </div>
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
                  <div style={{ padding: '18px 20px', borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.88rem' }}>
                      <span style={{ color: '#64748b' }}>Subtotal Productos:</span>
                      <strong>${cartSubtotal.toLocaleString('es-CO')} COP</strong>
                    </div>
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

                  {/* Ciudad y Departamento (Calcula el envío automáticamente) */}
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

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff', padding: '36px 20px', marginTop: '60px' }}>
        <div style={{ maxWidth: '1360px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '6px', backgroundColor: primaryColor, color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.75rem' }}>
                {store.name?.charAt(0)}
              </div>
              <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0b1528' }}>{store.name}</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>
              Tienda Oficial Online • Envíos a toda Colombia
            </p>
          </div>

          <a href="https://tienda-zeply.vercel.app/" target="_blank" rel="noreferrer" style={{ fontSize: '0.78rem', color: '#64748b', textDecoration: 'none' }}>
            <span>⚡ Impulsado por </span><strong style={{ color: primaryColor }}>Zeply</strong>
          </a>
        </div>
      </footer>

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
