import React, { useState, useEffect } from 'react';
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
  BookOpen,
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
  QrCode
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

  // Filtros y Búsqueda
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);

  // Carrito de Compras (Drawer lateral)
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart', 'details', 'success'
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Bogotá',
    deliveryMethod: 'delivery', // 'delivery', 'pickup'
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
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const loadStoreData = async () => {
    setLoading(true);
    const targetSlug = slug || 'aura-moda';

    // 1. Intentar cargar desde localStorage de sesión de tienda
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

    // 2. Si no, consultar Supabase
    if (!foundStore) {
      try {
        const { data: dbStore } = await supabase
          .from('tenants')
          .select('*')
          .eq('slug', targetSlug)
          .single();

        if (dbStore) {
          foundStore = dbStore;
        }
      } catch (err) {
        console.warn('Fallback tienda:', err);
      }
    }

    // Tienda por defecto si no existe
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

    // 3. Cargar Productos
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
      // Mock inicial adaptado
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
          cost_price: 150000,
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
          cost_price: 90000,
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
          cost_price: 210000,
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
          cost_price: 140000,
          is_active: true,
        },
      ];
    }

    setProducts(loadedProds);

    // Extraer categorías
    const cats = Array.from(new Set(loadedProds.map((p) => p.category).filter(Boolean)));
    setCategories(cats);

    // 4. Cargar Banners configurados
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

  // Manejador de selección de variantes para un producto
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

  const cartTotal = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Enviar Pedido a WhatsApp
  const handleSendWhatsAppOrder = async (e) => {
    if (e) e.preventDefault();

    if (!customerInfo.name || !customerInfo.phone) {
      alert('Por favor ingresa tu nombre y número de teléfono.');
      return;
    }

    const orderNumber = Math.floor(1000 + Math.random() * 9000);

    // Formatear mensaje para WhatsApp
    let orderText = `🛍️ *¡NUEVO PEDIDO DESDE TIENDA ONLINE!*\n`;
    orderText += `*Tienda:* ${store.name}\n`;
    orderText += `*Orden #:* ${orderNumber}\n\n`;
    orderText += `👤 *Cliente:* ${customerInfo.name}\n`;
    orderText += `📱 *Teléfono:* ${customerInfo.phone}\n`;
    orderText += `📍 *Dirección:* ${customerInfo.address || 'A acordar por chat'}\n`;
    orderText += `🏙️ *Ciudad:* ${customerInfo.city || 'Colombia'}\n`;
    orderText += `🚚 *Método de Entrega:* ${customerInfo.deliveryMethod === 'delivery' ? 'Envío a Domicilio' : 'Retiro en Tienda'}\n`;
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

    orderText += `\n💰 *TOTAL A PAGAR: $${cartTotal.toLocaleString('es-CO')} COP*\n\n`;
    orderText += `Hola, deseo confirmar este pedido para coordinar el pago y la entrega. ¡Muchas gracias!`;

    // Guardar la orden en el localStorage de la tienda para que se refleje inmediatamente en el ClientDashboard
    const newOrderObj = {
      id: `ord-${Date.now()}`,
      order_number: `#${orderNumber}`,
      customer_name: customerInfo.name,
      customer_phone: customerInfo.phone,
      address: customerInfo.address,
      city: customerInfo.city,
      items: cart.map((i) => ({
        product_name: i.product.name,
        quantity: i.quantity,
        size: i.size,
        color: i.color,
        price: i.unitPrice,
      })),
      total: cartTotal,
      status: 'CONFIRMED',
      created_at: new Date().toISOString(),
    };

    const existingOrders = JSON.parse(localStorage.getItem(`zeply_store_orders_${store.slug}`) || '[]');
    localStorage.setItem(`zeply_store_orders_${store.slug}`, JSON.stringify([newOrderObj, ...existingOrders]));

    // Disparar confeti de celebración
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
    });

    setCheckoutStep('success');

    // Abrir WhatsApp en una nueva pestaña
    const cleanPhone = (store.whatsapp || '573124567890').replace(/\D/g, '');
    const encodedMsg = encodeURIComponent(orderText);
    const waUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodedMsg}`;

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 400);
  };

  // Filtrado de productos
  const filteredProducts = products.filter((p) => {
    if (!p.is_active) return false;
    const matchesCategory = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', color: '#0f172a', fontFamily: 'var(--font-sans, system-ui)' }}>
      {/* ============================================================== */}
      {/* 1. BARRA SUPERIOR / HEADER DE LA TIENDA                         */}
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
        {/* Banner informativo superior */}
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
          <span>¡Bienvenidos a {store.name}! Pedidos rápidos y seguros directo a WhatsApp</span>
        </div>

        {/* Navegación Principal */}
        <div
          style={{
            maxWidth: '1360px',
            margin: '0 auto',
            padding: '14px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          {/* Logo y Nombre de Tienda */}
          <Link
            to={`/tienda/${store.slug}`}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}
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
              <h1 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', margin: 0, lineHeight: 1.1 }}>
                {store.name}
              </h1>
              <span style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#16a34a' }} />
                Tienda Oficial Verificada
              </span>
            </div>
          </Link>

          {/* Barra de Búsqueda (Desktop) */}
          <div
            style={{
              flex: 1,
              maxWidth: '480px',
              position: 'relative',
              display: 'none',
            }}
            className="search-desktop"
          >
            <Search
              size={18}
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}
            />
            <input
              type="text"
              placeholder="Buscar por prenda, código SKU, material..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 16px 10px 42px',
                borderRadius: '999px',
                border: '1px solid #cbd5e1',
                fontSize: '0.88rem',
                backgroundColor: '#f1f5f9',
                outline: 'none',
              }}
            />
          </div>

          {/* Acciones Derecha: Revista Flipbook + Carrito */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Botón a la Revista Flipbook 3D */}
            <Link
              to={`/revista/${store.slug}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 14px',
                borderRadius: '10px',
                border: '1px solid #e2e8f0',
                backgroundColor: '#ffffff',
                color: '#475569',
                fontSize: '0.82rem',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <BookOpen size={16} color={primaryColor} />
              <span className="hidden sm:inline">Ver Revista Flipbook</span>
            </Link>

            {/* Botón WhatsApp Directo */}
            <a
              href={`https://api.whatsapp.com/send?phone=${(store.whatsapp || '573124567890').replace(/\D/g, '')}&text=${encodeURIComponent(`Hola ${store.name}, tengo una consulta sobre sus productos.`)}`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '10px',
                backgroundColor: '#dcfce7',
                color: '#16a34a',
                fontSize: '0.82rem',
                fontWeight: 800,
                textDecoration: 'none',
              }}
            >
              <MessageCircle size={16} />
              <span className="hidden md:inline">WhatsApp</span>
            </a>

            {/* BOTÓN DEL CARRITO CON CONTADOR */}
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
                position: 'relative',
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

        {/* Barra de Búsqueda Móvil */}
        <div style={{ padding: '0 16px 12px', display: 'block' }} className="search-mobile">
          <div style={{ position: 'relative' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}
            />
            <input
              type="text"
              placeholder="Buscar productos, tallas o categorías..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 14px 9px 38px',
                borderRadius: '999px',
                border: '1px solid #e2e8f0',
                fontSize: '0.84rem',
                backgroundColor: '#f8fafc',
                outline: 'none',
              }}
            />
          </div>
        </div>

        {/* Píldoras de Categorías */}
        {categories.length > 0 && (
          <div
            style={{
              maxWidth: '1360px',
              margin: '0 auto',
              padding: '0 20px 10px',
              display: 'flex',
              gap: '8px',
              overflowX: 'auto',
              scrollbarWidth: 'none',
            }}
          >
            <button
              onClick={() => setSelectedCategory('ALL')}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                fontSize: '0.8rem',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                backgroundColor: selectedCategory === 'ALL' ? primaryColor : '#f1f5f9',
                color: selectedCategory === 'ALL' ? '#ffffff' : '#475569',
              }}
            >
              Todos los Productos ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  backgroundColor: selectedCategory === cat ? primaryColor : '#f1f5f9',
                  color: selectedCategory === cat ? '#ffffff' : '#475569',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ============================================================== */}
      {/* 2. SLIDER / CARROUSEL DE BANNERS ADAPTABLES                     */}
      {/* ============================================================== */}
      {banners.length > 0 && (
        <section style={{ maxWidth: '1360px', margin: '20px auto 0', padding: '0 20px' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              minHeight: '260px',
              maxHeight: '420px',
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
                  style={{
                    width: '100%',
                    height: '360px',
                    objectFit: 'cover',
                    filter: 'brightness(0.68)',
                  }}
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
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(8px)',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      marginBottom: '10px',
                      width: 'fit-content',
                    }}
                  >
                    ⭐ Destacado Oficial
                  </span>
                  <h2
                    style={{
                      fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)',
                      fontWeight: 900,
                      lineHeight: 1.15,
                      marginBottom: '10px',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {b.title}
                  </h2>
                  <p style={{ fontSize: '1rem', color: '#f1f5f9', marginBottom: '18px', lineHeight: 1.4 }}>
                    {b.subtitle}
                  </p>
                  <button
                    onClick={() => {
                      const el = document.getElementById('catalogo-grid');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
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
                      boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                    }}
                  >
                    <span>{b.buttonText || 'Ver Colección'}</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}

            {/* Controles de banner */}
            {banners.length > 1 && (
              <div
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  right: '24px',
                  display: 'flex',
                  gap: '8px',
                }}
              >
                {banners.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveBannerIndex(i)}
                    style={{
                      width: i === activeBannerIndex ? '28px' : '8px',
                      height: '8px',
                      borderRadius: '999px',
                      backgroundColor: i === activeBannerIndex ? '#ffffff' : 'rgba(255,255,255,0.4)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 3. GRID DE PRODUCTOS EN ANCHO COMPLETO                         */}
      {/* ============================================================== */}
      <main
        id="catalogo-grid"
        style={{
          maxWidth: '1360px',
          margin: '36px auto',
          padding: '0 20px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
              {selectedCategory === 'ALL' ? 'Catálogo Completo' : selectedCategory}
            </h2>
            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0 0' }}>
              Mostrando {filteredProducts.length} productos disponibles con entrega inmediata
            </p>
          </div>

          <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
            Precios en <strong>{store.currency || 'COP'}</strong>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              padding: '60px 20px',
              textAlign: 'center',
              border: '1px solid #e2e8f0',
            }}
          >
            <ShoppingBag size={48} style={{ color: '#94a3b8', margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1e293b' }}>
              No se encontraron productos en esta categoría
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.88rem', margin: '6px 0 16px' }}>
              Prueba cambiando los filtros o buscando con otra palabra clave.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('ALL');
                setSearchQuery('');
              }}
              style={{
                padding: '10px 20px',
                borderRadius: '10px',
                backgroundColor: primaryColor,
                color: '#ffffff',
                border: 'none',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Ver todos los productos
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {filteredProducts.map((p) => {
              const currentVariant = selectedVariants[p.id] || {};
              const activeSize = currentVariant.size || p.variations?.sizes?.[0];
              const activeColor = currentVariant.color || p.variations?.colors?.[0];

              const discount =
                p.compare_at_price && p.compare_at_price > p.price
                  ? Math.round(((p.compare_at_price - p.price) / p.compare_at_price) * 100)
                  : 0;

              return (
                <div
                  key={p.id}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    border: '1px solid #e2e8f0',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  className="product-card"
                >
                  {/* Foto Cuadrada 500x500 WebP */}
                  <div style={{ position: 'relative', width: '100%', paddingTop: '100%', backgroundColor: '#f1f5f9' }}>
                    <img
                      src={p.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'}
                      alt={p.name}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                      loading="lazy"
                    />

                    {/* Badges superiores */}
                    <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {discount > 0 && (
                        <span
                          style={{
                            backgroundColor: '#dc2626',
                            color: '#ffffff',
                            fontSize: '0.72rem',
                            fontWeight: 900,
                            padding: '3px 8px',
                            borderRadius: '6px',
                            letterSpacing: '0.04em',
                          }}
                        >
                          -{discount}%
                        </span>
                      )}
                      <span
                        style={{
                          backgroundColor: 'rgba(15, 23, 42, 0.75)',
                          backdropFilter: 'blur(4px)',
                          color: '#ffffff',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          padding: '3px 8px',
                          borderRadius: '6px',
                        }}
                      >
                        {p.category}
                      </span>
                    </div>

                    {/* SKU */}
                    {p.sku && (
                      <span
                        style={{
                          position: 'absolute',
                          bottom: '10px',
                          right: '12px',
                          backgroundColor: 'rgba(255,255,255,0.85)',
                          backdropFilter: 'blur(4px)',
                          color: '#475569',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          padding: '2px 6px',
                          borderRadius: '4px',
                        }}
                      >
                        Ref: {p.sku}
                      </span>
                    )}
                  </div>

                  {/* Detalles del Producto */}
                  <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                    <div>
                      <h3
                        style={{
                          fontSize: '1rem',
                          fontWeight: 800,
                          color: '#0b1528',
                          margin: '0 0 6px',
                          lineHeight: 1.3,
                        }}
                      >
                        {p.name}
                      </h3>
                      <p
                        style={{
                          fontSize: '0.8rem',
                          color: '#64748b',
                          margin: '0 0 12px',
                          lineHeight: 1.4,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {p.description}
                      </p>

                      {/* Selector de Tallas */}
                      {p.variations?.sizes && p.variations.sizes.length > 0 && (
                        <div style={{ marginBottom: '10px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                            Talla: <strong>{activeSize}</strong>
                          </span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                            {p.variations.sizes.map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => handleVariantSelect(p.id, 'size', s)}
                                style={{
                                  padding: '4px 8px',
                                  fontSize: '0.72rem',
                                  fontWeight: 800,
                                  borderRadius: '6px',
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

                      {/* Selector de Colores */}
                      {p.variations?.colors && p.variations.colors.length > 0 && (
                        <div style={{ marginBottom: '14px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                            Color: <strong>{activeColor}</strong>
                          </span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                            {p.variations.colors.map((c) => (
                              <button
                                key={c}
                                type="button"
                                onClick={() => handleVariantSelect(p.id, 'color', c)}
                                style={{
                                  padding: '3px 8px',
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  borderRadius: '999px',
                                  border: activeColor === c ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
                                  backgroundColor: activeColor === c ? `${primaryColor}15` : '#ffffff',
                                  color: activeColor === c ? primaryColor : '#475569',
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

                    {/* Precios y Botón de Agregar */}
                    <div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '14px' }}>
                        <span style={{ fontSize: '1.28rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)' }}>
                          ${p.price?.toLocaleString('es-CO')}
                        </span>
                        {p.compare_at_price && p.compare_at_price > p.price && (
                          <span style={{ fontSize: '0.85rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                            ${p.compare_at_price.toLocaleString('es-CO')}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => addToCart(p)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          padding: '11px',
                          borderRadius: '12px',
                          backgroundColor: primaryColor,
                          color: '#ffffff',
                          border: 'none',
                          fontWeight: 800,
                          fontSize: '0.88rem',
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
            })}
          </div>
        )}
      </main>

      {/* ============================================================== */}
      {/* 4. CARRITO LATERAL DESLIZANTE (DRAWER EN LADO DERECHO)          */}
      {/* ============================================================== */}
      {isCartOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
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
              maxWidth: '440px',
              height: '100%',
              backgroundColor: '#ffffff',
              boxShadow: '-4px 0 25px rgba(0,0,0,0.15)',
              display: 'flex',
              flexDirection: 'column',
              animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header del Carrito */}
            <div
              style={{
                padding: '20px 24px',
                borderBottom: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    backgroundColor: `${primaryColor}15`,
                    color: primaryColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ShoppingBag size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Tu Carrito de Compras
                  </h3>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    {cartTotalItems} {cartTotalItems === 1 ? 'producto' : 'productos'} seleccionados
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                style={{
                  border: 'none',
                  backgroundColor: '#f1f5f9',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#64748b',
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Contenido según Step */}
            {checkoutStep === 'cart' && (
              <>
                {/* Lista de Items */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
                  {cart.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '60px 10px' }}>
                      <ShoppingBag size={48} style={{ color: '#cbd5e1', margin: '0 auto 12px' }} />
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1e293b' }}>
                        Tu carrito está vacío
                      </h4>
                      <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '6px 0 16px' }}>
                        Explora la tienda y agrega los productos que más te gusten.
                      </p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        style={{
                          padding: '9px 18px',
                          borderRadius: '8px',
                          backgroundColor: primaryColor,
                          color: '#ffffff',
                          border: 'none',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                        }}
                      >
                        Continuar Comprando
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      {cart.map((item) => (
                        <div
                          key={item.cartItemId}
                          style={{
                            display: 'flex',
                            gap: '12px',
                            padding: '12px',
                            borderRadius: '14px',
                            border: '1px solid #e2e8f0',
                            backgroundColor: '#f8fafc',
                          }}
                        >
                          <img
                            src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'}
                            alt={item.product.name}
                            style={{ width: '70px', height: '70px', borderRadius: '10px', objectFit: 'cover' }}
                          />
                          <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0b1528', margin: '0 0 3px' }}>
                              {item.product.name}
                            </h4>
                            <div style={{ fontSize: '0.72rem', color: '#64748b', marginBottom: '8px' }}>
                              Talla: <strong>{item.size}</strong> • Color: <strong>{item.color}</strong>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#0b1528' }}>
                                ${(item.unitPrice * item.quantity).toLocaleString('es-CO')}
                              </span>

                              {/* Controles de cantidad */}
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '8px',
                                  backgroundColor: '#ffffff',
                                  borderRadius: '8px',
                                  border: '1px solid #cbd5e1',
                                  padding: '2px 6px',
                                }}
                              >
                                <button
                                  onClick={() => updateCartQuantity(item.cartItemId, -1)}
                                  style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#475569', padding: '2px' }}
                                >
                                  <Minus size={13} />
                                </button>
                                <span style={{ fontSize: '0.82rem', fontWeight: 800, minWidth: '16px', textAlign: 'center' }}>
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateCartQuantity(item.cartItemId, 1)}
                                  style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#475569', padding: '2px' }}
                                >
                                  <Plus size={13} />
                                </button>
                              </div>

                              <button
                                onClick={() => removeFromCart(item.cartItemId)}
                                style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer del Carrito con Subtotal y Botón Siguiente */}
                {cart.length > 0 && (
                  <div style={{ padding: '20px 24px', borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem', color: '#64748b' }}>
                      <span>Subtotal</span>
                      <span style={{ fontWeight: 700, color: '#0b1528' }}>${cartTotal.toLocaleString('es-CO')} COP</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '0.85rem', color: '#64748b' }}>
                      <span>Envío estimado</span>
                      <span style={{ fontWeight: 700, color: '#16a34a' }}>Por acordar en WhatsApp</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '18px', fontSize: '1.1rem', fontWeight: 900, color: '#0b1528' }}>
                      <span>Total</span>
                      <span style={{ color: primaryColor }}>${cartTotal.toLocaleString('es-CO')} COP</span>
                    </div>

                    <button
                      onClick={() => setCheckoutStep('details')}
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
                        boxShadow: `0 4px 14px ${primaryColor}40`,
                      }}
                    >
                      <span>Continuar con Datos de Entrega</span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Step 2: Formulario de Entrega y Enviar a WhatsApp */}
            {checkoutStep === 'details' && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
                <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
                  <button
                    onClick={() => setCheckoutStep('cart')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      border: 'none',
                      background: 'none',
                      color: primaryColor,
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      marginBottom: '16px',
                      padding: 0,
                    }}
                  >
                    <ChevronLeft size={16} />
                    <span>Volver a revisar productos</span>
                  </button>

                  <h4 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', marginBottom: '14px' }}>
                    Datos para tu Pedido
                  </h4>

                  <form onSubmit={handleSendWhatsAppOrder} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Carolina Restrepo"
                        value={customerInfo.name}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
                        Número de Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Ej: 312 456 7890"
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
                          Ciudad *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Bogotá, Medellín..."
                          value={customerInfo.city}
                          onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
                          Método de Entrega
                        </label>
                        <select
                          value={customerInfo.deliveryMethod}
                          onChange={(e) => setCustomerInfo({ ...customerInfo, deliveryMethod: e.target.value })}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', backgroundColor: '#ffffff' }}
                        >
                          <option value="delivery">Envío a Domicilio</option>
                          <option value="pickup">Retiro en Local</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
                        Dirección y Barrio de Entrega
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Calle 127 # 15-45 Apto 302"
                        value={customerInfo.address}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                        style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>
                        Notas adicionales (opcional)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Ej: Timbre dañado, dejar en portería..."
                        value={customerInfo.notes}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                        style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                      />
                    </div>

                    <div style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '10px', border: '1px solid #bbf7d0', fontSize: '0.78rem', color: '#166534', lineHeight: 1.4 }}>
                      ✓ Al pulsar el botón, se generará la orden y se abrirá WhatsApp con el resumen listo para despachar.
                    </div>

                    <button
                      type="submit"
                      style={{
                        marginTop: '10px',
                        width: '100%',
                        padding: '14px',
                        borderRadius: '12px',
                        backgroundColor: '#16a34a',
                        color: '#ffffff',
                        border: 'none',
                        fontWeight: 900,
                        fontSize: '0.98rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 4px 14px rgba(22, 163, 74, 0.4)',
                      }}
                    >
                      <MessageCircle size={20} />
                      <span>Confirmar Pedido en WhatsApp</span>
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* Step 3: Éxito */}
            {checkoutStep === 'success' && (
              <div style={{ flex: 1, padding: '40px 24px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Check size={36} />
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528', marginBottom: '8px' }}>
                  ¡Pedido Enviado con Éxito!
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.5, marginBottom: '24px' }}>
                  El chat de WhatsApp se ha abierto con el detalle de tu compra. El equipo de <strong>{store.name}</strong> te responderá en breve.
                </p>
                <button
                  onClick={() => {
                    setCart([]);
                    setCheckoutStep('cart');
                    setIsCartOpen(false);
                  }}
                  style={{
                    padding: '12px 24px',
                    borderRadius: '10px',
                    backgroundColor: primaryColor,
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  Seguir Viendo la Tienda
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Pie de página de la Tienda */}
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
              Tienda Oficial Online • Envíos seguros a nivel nacional
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Link
              to={`/revista/${store.slug}`}
              style={{ fontSize: '0.82rem', fontWeight: 700, color: primaryColor, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <BookOpen size={16} />
              <span>Ver Catálogo Revista 3D</span>
            </Link>

            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>•</span>

            <a
              href="https://tienda-zeply.vercel.app/"
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: '0.78rem', color: '#64748b', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <span>⚡ Impulsado por</span>
              <strong style={{ color: '#0284c7' }}>Zeply</strong>
            </a>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @media (min-width: 768px) {
          .search-desktop { display: block !important; }
          .search-mobile { display: none !important; }
        }
        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.06) !important;
        }
      `}</style>
    </div>
  );
}
