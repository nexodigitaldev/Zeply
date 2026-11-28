import React, { useState, useEffect } from 'react';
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
  X
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { downloadStorePdfCatalog } from '../lib/pdfGenerator';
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
    defaultImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
  },
  perfumeria: {
    label: 'Perfumería & Fragancias',
    sizes: ['30 ml', '50 ml', '75 ml', '100 ml', '200 ml'],
    concentrations: ['Parfum Concentré', 'Eau de Parfum (EDP)', 'Eau de Toilette (EDT)', 'Body Splash'],
    categories: ['Perfumes Masculinos', 'Fragancias Femeninas', 'Unisex Nicho', 'Decants & Sets de Regalo'],
    defaultImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format&fit=crop&q=80',
  },
  celulares: {
    label: 'Celulares & Tecnología',
    sizes: ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB'],
    conditions: ['Nuevo Sellado en Caja', 'Open Box Garantizado', 'Reacondicionado Grado A'],
    categories: ['iPhones Libres', 'Samsung Galaxy', 'AirPods & Audífonos', 'Smartwatches', 'Accesorios MagSafe'],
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

// Límites de productos según plan
const PLAN_LIMITS = {
  BASIC: { maxProducts: 30, name: 'Plan Básico' },
  STARTER: { maxProducts: 100, name: 'Plan Starter' },
  PRO: { maxProducts: 9999, name: 'Plan Pro VIP' },
};

export default function ClientDashboard() {
  const navigate = useNavigate();

  // Estados de Tienda y Navegación
  const [store, setStore] = useState(null);
  const [activeTab, setActiveTab] = useState('overview'); // overview, createProduct, inventory, orders, magazine, branding, plan
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Productos y Pedidos
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [toastMsg, setToastMsg] = useState('');
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  // Formulario Dinámico de Creación de Producto
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    compare_at_price: '',
    sku: '',
    stock: 15,
    selectedSizes: ['S', 'M', 'L'],
    selectedColors: ['Negro', 'Blanco'],
    selectedMaterial: 'Oro 18K',
    selectedConcentration: 'Eau de Parfum (EDP)',
    selectedCondition: 'Nuevo Sellado en Caja',
    images: ['', '', ''],
    is_active: true,
  });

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

    // Inicializar categoría por defecto según nicho
    const nicheConf = NICHE_OPTIONS[currentStore.niche] || NICHE_OPTIONS.default;
    setProductForm((prev) => ({
      ...prev,
      category: nicheConf.categories[0] || 'General',
      images: [nicheConf.defaultImage, '', ''],
    }));

    // 2. Cargar productos desde Supabase o localStorage
    try {
      if (currentStore.id && currentStore.id !== 'tenant-demo') {
        const { data: dbProducts } = await supabase
          .from('products')
          .select('*')
          .eq('tenant_id', currentStore.id)
          .order('created_at', { ascending: false });

        if (dbProducts && dbProducts.length > 0) {
          setProducts(dbProducts);
          return;
        }
      }
    } catch (err) {
      console.warn('Supabase fetch fallback to local:', err);
    }

    // Fallback a localStorage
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
            category: 'Chaquetas & Abrigos',
            stock: 18,
            sku: 'BOM-01',
            images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80'],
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
            images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80'],
            variations: { sizes: ['XS', 'S', 'M'], colors: ['Blanco', 'Rosa Pastel'] },
            is_active: true,
          },
          {
            id: 'prod-3',
            name: 'Camisa Oversize Algodón Pima Blanco',
            description: 'Básico esencial de alta densidad 240g con cuello reforzado.',
            price: 119000,
            compare_at_price: 150000,
            category: 'Básicos',
            stock: 25,
            sku: 'CAM-03',
            images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop&q=80'],
            variations: { sizes: ['S', 'M', 'L'], colors: ['Blanco', 'Negro'] },
            is_active: true,
          },
        ]
      : [
          {
            id: 'prod-1',
            name: 'Anillo Solitario Oro 18K & Circonia Suiza',
            description: 'Oro laminado 18K con incrustación central y grabado artesanal.',
            price: 289000,
            compare_at_price: 380000,
            category: 'Anillos Solitarios',
            stock: 14,
            sku: 'JOY-01',
            images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80'],
            variations: { sizes: ['Talla 6', 'Talla 7', 'Talla 8'], material: 'Oro 18K' },
            is_active: true,
          },
          {
            id: 'prod-2',
            name: 'Reloj Cronógrafo Cuarzo Signature Black',
            description: 'Maquinaria de cuarzo de alta precisión con correa de cuero legítimo.',
            price: 420000,
            compare_at_price: 520000,
            category: 'Relojes Cronógrafo',
            stock: 6,
            sku: 'JOY-02',
            images: ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80'],
            variations: { colors: ['Negro'], material: 'Acero Quirúrgico 316L' },
            is_active: true,
          },
        ];

    setProducts(demoItems);
    localStorage.setItem(`zeply_store_products_${curr.slug}`, JSON.stringify(demoItems));
  };

  const initDefaultOrders = (curr) => {
    const demoOrders = [
      {
        id: '1042',
        customer_name: 'Camila Restrepo',
        customer_phone: '3124567890',
        customer_city: 'Medellín',
        customer_address: 'Cra 43A # 18 Sur - 120, El Poblado',
        items: '1x Chaqueta Bomber Cuero (Talla M / Negro)',
        total: 295000,
        status: 'CONFIRMED',
        payment_method: 'Contraentrega',
        date: 'Hoy, 3:20 PM',
      },
      {
        id: '1041',
        customer_name: 'Santiago Morales',
        customer_phone: '3189901234',
        customer_city: 'Bogotá',
        customer_address: 'Calle 116 # 15-28, Usaquén',
        items: '1x Reloj Cronógrafo Signature Black',
        total: 420000,
        status: 'SHIPPED',
        payment_method: 'Transferencia Nequi',
        date: 'Ayer, 5:45 PM',
      },
      {
        id: '1040',
        customer_name: 'Valentina Ospina',
        customer_phone: '3007891234',
        customer_city: 'Cali',
        customer_address: 'Av San Joaquín # 14-05',
        items: '1x Vestido Midi Silk (Talla S)',
        total: 189000,
        status: 'DELIVERED',
        payment_method: 'Bancolombia',
        date: 'Hace 2 días',
      },
    ];
    setOrders(demoOrders);
    localStorage.setItem(`zeply_store_orders_${curr.slug}`, JSON.stringify(demoOrders));
  };

  const handleLogout = () => {
    localStorage.removeItem('zeply_client_session');
    navigate('/portal/login');
  };

  // Crear Producto Nuevo (Conectado con Supabase & localStorage)
  const handleCreateProduct = async (e) => {
    e.preventDefault();

    const planKey = store?.plan || 'STARTER';
    const limit = PLAN_LIMITS[planKey]?.maxProducts || 100;

    if (products.length >= limit) {
      alert(`Has alcanzado el límite de ${limit} productos de tu ${PLAN_LIMITS[planKey]?.name}. Sube a un plan superior para agregar más.`);
      return;
    }

    if (!productForm.name.trim() || !productForm.price) {
      alert('Por favor ingresa al menos el nombre y el precio de venta.');
      return;
    }

    const nicheConf = NICHE_OPTIONS[store?.niche] || NICHE_OPTIONS.default;
    const cleanImage = productForm.images[0] || nicheConf.defaultImage;

    const newProduct = {
      id: `prod-${Date.now()}`,
      tenant_id: store?.id || 'tenant-demo',
      name: productForm.name.trim(),
      description: productForm.description.trim(),
      slug: productForm.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      category: productForm.category || 'General',
      price: Number(productForm.price),
      compare_at_price: Number(productForm.compare_at_price) || null,
      stock: Number(productForm.stock) || 10,
      sku: productForm.sku.trim() || `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
      images: [cleanImage, ...productForm.images.slice(1).filter(Boolean)],
      variations: {
        sizes: productForm.selectedSizes,
        colors: productForm.selectedColors,
        material: productForm.selectedMaterial,
        concentration: productForm.selectedConcentration,
      },
      is_active: productForm.is_active,
      created_at: new Date().toISOString(),
    };

    // 1. Guardar en Supabase si hay ID válido
    try {
      if (store?.id && store?.id !== 'tenant-demo') {
        await supabase.from('products').insert([newProduct]);
      }
    } catch (err) {
      console.warn('Supabase product insert fallback:', err);
    }

    // 2. Guardar en estado local y localStorage
    const updated = [newProduct, ...products];
    setProducts(updated);
    if (store?.slug) {
      localStorage.setItem(`zeply_store_products_${store.slug}`, JSON.stringify(updated));
    }

    confetti({ particleCount: 70, spread: 70 });
    showToast(`¡"${newProduct.name}" publicado con éxito en tu tienda!`);

    // Resetear form y pasar a inventario
    setProductForm((prev) => ({
      ...prev,
      name: '',
      description: '',
      price: '',
      compare_at_price: '',
      sku: '',
      stock: 15,
    }));
    setActiveTab('inventory');
  };

  // Ajuste Rápido de Stock en Línea (+ / -)
  const handleQuickStockChange = async (productId, delta) => {
    const updated = products.map((p) => {
      if (p.id === productId) {
        const newStock = Math.max(0, (p.stock || 0) + delta);
        return { ...p, stock: newStock };
      }
      return p;
    });

    setProducts(updated);
    if (store?.slug) {
      localStorage.setItem(`zeply_store_products_${store.slug}`, JSON.stringify(updated));
    }

    try {
      if (store?.id && store?.id !== 'tenant-demo') {
        const current = updated.find((p) => p.id === productId);
        await supabase.from('products').update({ stock: current.stock }).eq('id', productId);
      }
    } catch (e) {
      // fallback
    }
  };

  // Toggle Activo/Oculto
  const handleToggleProductStatus = async (productId) => {
    const updated = products.map((p) => (p.id === productId ? { ...p, is_active: !p.is_active } : p));
    setProducts(updated);
    if (store?.slug) {
      localStorage.setItem(`zeply_store_products_${store.slug}`, JSON.stringify(updated));
    }
    showToast('Estado del producto actualizado.');
  };

  // Eliminar Producto
  const handleDeleteProduct = (productId) => {
    if (window.confirm('¿Seguro que deseas eliminar este producto de tu catálogo?')) {
      const updated = products.filter((p) => p.id !== productId);
      setProducts(updated);
      if (store?.slug) {
        localStorage.setItem(`zeply_store_products_${store.slug}`, JSON.stringify(updated));
      }
      showToast('Producto eliminado.');
    }
  };

  // Cambiar Estado de Pedido y Generar Mensaje de WhatsApp
  const handleOrderStatusChange = (orderId, newStatus) => {
    const updated = orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o));
    setOrders(updated);
    if (store?.slug) {
      localStorage.setItem(`zeply_store_orders_${store.slug}`, JSON.stringify(updated));
    }
    showToast(`Pedido #${orderId} actualizado a ${newStatus}.`);
  };

  const openWhatsAppWithOrder = (order) => {
    const phone = order.customer_phone.replace(/\D/g, '');
    const cleanPhone = phone.startsWith('57') ? phone : `57${phone}`;

    let messageStatus = 'está confirmado y en preparación para despacho.';
    if (order.status === 'SHIPPED') messageStatus = '¡ya fue despachado! En breve te compartiremos la guía.';
    if (order.status === 'DELIVERED') messageStatus = 'ha sido entregado con éxito. ¡Gracias por tu compra!';

    const text = encodeURIComponent(
      `¡Hola ${order.customer_name}! 👋 Te escribimos de ${store?.name} respecto a tu pedido #${order.id} (${order.items}).\n\nTe informamos que tu pedido ${messageStatus}\n\n📍 Dirección de entrega: ${order.customer_address}, ${order.customer_city}\n💰 Total a Pagar: $${order.total.toLocaleString('es-CO')} COP\n\nCualquier duda, estamos a tu orden. 🚀`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
  };

  if (!store) {
    return <div style={{ padding: '60px', textAlign: 'center' }}>Cargando panel de tu tienda...</div>;
  }

  const nicheConfig = NICHE_OPTIONS[store.niche] || NICHE_OPTIONS.default;
  const planInfo = PLAN_LIMITS[store.plan] || PLAN_LIMITS.STARTER;
  const totalRevenue = orders.reduce((acc, curr) => acc + (curr.total || 0), 0);
  const activeProductsCount = products.filter((p) => p.is_active).length;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', display: 'flex', flexDirection: 'column' }}>
      {/* Toast Alert Flotante */}
      {toastMsg && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            backgroundColor: '#0b1528',
            color: '#ffffff',
            padding: '12px 20px',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.88rem',
            fontWeight: 700,
          }}
        >
          <Sparkles size={16} color="#2dd4bf" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* CABECERA PRINCIPAL SUPERIOR (TopBar) */}
      <header
        style={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            style={{ display: 'none', background: 'none', padding: '4px', color: '#0f172a' }}
            className="mobile-sidebar-toggle"
          >
            <Menu size={22} />
          </button>

          {/* Nombre de la Tienda Cliente Arriba como Protagonista */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                backgroundColor: store.primary_color || '#0284c7',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '1.1rem',
                boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)',
              }}
            >
              {store.name ? store.name.charAt(0).toUpperCase() : 'T'}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h1 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>
                  {store.name}
                </h1>
                <span
                  style={{
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    color: '#16a34a',
                    backgroundColor: '#dcfce7',
                    padding: '2px 8px',
                    borderRadius: '999px',
                  }}
                >
                  🟢 EN LÍNEA
                </span>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                {nicheConfig.label} • WhatsApp: +{store.whatsapp}
              </div>
            </div>
          </div>
        </div>

        {/* Acciones de la Derecha */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Badge de Plan */}
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              color: '#0284c7',
              backgroundColor: '#e0f2fe',
              padding: '6px 12px',
              borderRadius: '999px',
              display: 'none',
            }}
            className="plan-badge-desktop"
          >
            {planInfo.name} • 7 Días de Prueba
          </span>

          {/* Ver Tienda Pública */}
          <Link
            to={`/revista/${store.slug}`}
            target="_blank"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '9999px',
              backgroundColor: '#0284c7',
              color: '#ffffff',
              fontSize: '0.82rem',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(2, 132, 199, 0.25)',
            }}
          >
            <Eye size={14} />
            <span>Ver Tienda Pública</span>
          </Link>

          {/* Código QR */}
          <button
            onClick={() => setIsQrModalOpen(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 12px',
              borderRadius: '9999px',
              backgroundColor: '#f1f5f9',
              color: '#334155',
              fontSize: '0.82rem',
              fontWeight: 700,
            }}
          >
            <QrCode size={14} />
            <span className="hidden-mobile-text">Código QR</span>
          </button>

          {/* Salir */}
          <button
            onClick={handleLogout}
            style={{
              padding: '8px 10px',
              borderRadius: '8px',
              backgroundColor: '#fef2f2',
              color: '#ef4444',
            }}
            title="Cerrar Sesión"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      {/* CONTENEDOR CON SIDEBAR IZQUIERDO Y ÁREA PRINCIPAL */}
      <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
        {/* BARRA LATERAL (SIDEBAR) */}
        <aside
          style={{
            width: '260px',
            backgroundColor: '#ffffff',
            borderRight: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '20px 14px',
            minHeight: 'calc(100vh - 65px)',
          }}
          className={mobileSidebarOpen ? 'sidebar-mobile-open' : 'sidebar-desktop'}
        >
          {/* Navegación Superior del Sidebar */}
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '0 12px 10px' }}>
              GESTIÓN DE TIENDA
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {[
                { id: 'overview', label: 'Resumen (Dashboard)', icon: TrendingUp },
                { id: 'createProduct', label: 'Crear Producto', icon: Plus, badge: 'NUEVO' },
                { id: 'inventory', label: `Inventario & Stock (${products.length})`, icon: Package },
                { id: 'orders', label: `Pedidos WhatsApp (${orders.length})`, icon: ShoppingBag, alert: orders.length > 0 },
                { id: 'magazine', label: 'Revista Digital PDF', icon: BookOpen },
                { id: 'branding', label: 'Marca & Código QR', icon: QrCode },
                { id: 'plan', label: 'Mi Plan (7 Días)', icon: Sparkles },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileSidebarOpen(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      backgroundColor: isActive ? '#0284c7' : 'transparent',
                      color: isActive ? '#ffffff' : '#334155',
                      fontWeight: isActive ? 800 : 600,
                      fontSize: '0.88rem',
                      textAlign: 'left',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) e.currentTarget.style.backgroundColor = '#f1f5f9';
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        style={{
                          fontSize: '0.62rem',
                          fontWeight: 900,
                          backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : '#10b981',
                          color: '#ffffff',
                          padding: '2px 6px',
                          borderRadius: '999px',
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* PIE DEL SIDEBAR: SELLO DE LA PLATAFORMA (Como solicitó el usuario) */}
          <div
            style={{
              padding: '16px',
              backgroundColor: '#f8fafc',
              borderRadius: '14px',
              border: '1px solid #e2e8f0',
              textAlign: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '4px' }}>
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  backgroundColor: '#0284c7',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Store size={11} />
              </div>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>
                Zeply Platform
              </span>
            </div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
              ⚡ Impulsado por Zeply • SaaS
            </div>
          </div>
        </aside>

        {/* ÁREA DE CONTENIDO PRINCIPAL */}
        <main style={{ flex: 1, padding: '28px 24px', maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
          {/* ============================================================== */}
          {/* MÓDULO 1: RESUMEN GENERAL (DASHBOARD)                          */}
          {/* ============================================================== */}
          {activeTab === 'overview' && (
            <div>
              {/* 4 Tarjetas de Métricas (Igual al Mockup) */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '18px',
                  marginBottom: '26px',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    padding: '20px',
                    borderRadius: '18px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#64748b' }}>Ventas del Mes</span>
                    <div style={{ width: '34px', height: '34px', borderRadius: '10px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <DollarSign size={18} />
                    </div>
                  </div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)', margin: '8px 0 2px' }}>
                    ${totalRevenue.toLocaleString('es-CO')}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 700 }}>
                    ↑ 100% de ingresos para tu cuenta
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#ffffff',
                    padding: '20px',
                    borderRadius: '18px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#64748b' }}>Pedidos WhatsApp</span>
                    <div style={{ width: '34px', height: '34px', borderRadius: '10px', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ShoppingBag size={18} />
                    </div>
                  </div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)', margin: '8px 0 2px' }}>
                    {orders.length} pedidos
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#0284c7', fontWeight: 700 }}>
                    Sin comisiones por venta (0%)
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#ffffff',
                    padding: '20px',
                    borderRadius: '18px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#64748b' }}>Productos en Catálogo</span>
                    <div style={{ width: '34px', height: '34px', borderRadius: '10px', backgroundColor: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Package size={18} />
                    </div>
                  </div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)', margin: '8px 0 2px' }}>
                    {products.length} / {planInfo.maxProducts}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
                    {planInfo.name}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#ffffff',
                    padding: '20px',
                    borderRadius: '18px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#64748b' }}>Visitas Catálogo & Web</span>
                    <div style={{ width: '34px', height: '34px', borderRadius: '10px', backgroundColor: '#ede9fe', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Eye size={18} />
                    </div>
                  </div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0b1528', fontFamily: 'var(--font-display)', margin: '8px 0 2px' }}>
                    1.150
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#7c3aed', fontWeight: 700 }}>
                    Tienda indexada en Google
                  </div>
                </div>
              </div>

              {/* Botón de Acceso Rápido a Crear Producto */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  padding: '24px 28px',
                  border: '1px solid #e2e8f0',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  marginBottom: '26px',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f0fdfa 100%)',
                }}
              >
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0d9488', fontSize: '0.78rem', fontWeight: 800, marginBottom: '4px' }}>
                    <Sparkles size={14} />
                    <span>PUBLICACIÓN EN TIENDA & REVISTA</span>
                  </div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0b1528' }}>
                    ¿Tienes nuevos productos para publicar hoy?
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                    Sube fotos, define tallas, colores y stock. Se sincronizan en vivo con tu catálogo y revista digital.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('createProduct')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 24px',
                    borderRadius: '9999px',
                    backgroundColor: '#0284c7',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
                  }}
                >
                  <Plus size={18} />
                  <span>Crear Nuevo Producto</span>
                </button>
              </div>

              {/* Pedidos Pendientes de WhatsApp */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  padding: '24px',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528' }}>
                    Pedidos Recientes de WhatsApp
                  </h3>
                  <button onClick={() => setActiveTab('orders')} style={{ background: 'none', color: '#0284c7', fontWeight: 700, fontSize: '0.82rem' }}>
                    Ver todos los pedidos →
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {orders.map((o) => (
                    <div
                      key={o.id}
                      style={{
                        padding: '14px 18px',
                        borderRadius: '12px',
                        backgroundColor: '#f8fafc',
                        border: '1px solid #f1f5f9',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '12px',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
                          #{o.id} • {o.customer_name} ({o.customer_city})
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{o.items}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#0b1528' }}>
                            ${o.total.toLocaleString('es-CO')}
                          </div>
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 800,
                              padding: '2px 8px',
                              borderRadius: '999px',
                              backgroundColor: o.status === 'CONFIRMED' ? '#dcfce7' : o.status === 'SHIPPED' ? '#e0f2fe' : '#fef3c7',
                              color: o.status === 'CONFIRMED' ? '#16a34a' : o.status === 'SHIPPED' ? '#0284c7' : '#d97706',
                            }}
                          >
                            {o.status}
                          </span>
                        </div>
                        <button
                          onClick={() => openWhatsAppWithOrder(o)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '8px 12px',
                            borderRadius: '8px',
                            backgroundColor: '#10b981',
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: '0.78rem',
                          }}
                        >
                          <MessageCircle size={15} />
                          <span>Abrir WhatsApp</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 2: CREAR PRODUCTO DINÁMICO SEGÚN NICHO (Mockup Exacto)  */}
          {/* ============================================================== */}
          {activeTab === 'createProduct' && (
            <div style={{ maxWidth: '980px', margin: '0 auto' }}>
              <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0b1528' }}>
                    Crear Nuevo Producto en Catálogo
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                    Campos adaptados automáticamente para tu tienda de <strong>{nicheConfig.label}</strong>
                  </p>
                </div>
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    color: '#0284c7',
                    backgroundColor: '#e0f2fe',
                    padding: '6px 14px',
                    borderRadius: '999px',
                  }}
                >
                  Uso: {products.length} de {planInfo.maxProducts} productos
                </span>
              </div>

              <form onSubmit={handleCreateProduct}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                  {/* Columna Izquierda: Datos, Tallas, Colores y Precios */}
                  <div
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '20px',
                      padding: '28px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '18px',
                    }}
                  >
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
                        Nombre del Producto *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Chaqueta Bomber Cuero, Anillo Oro 18K..."
                        value={productForm.name}
                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                        style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.92rem' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
                        Descripción para la Revista y WhatsApp
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Describe los detalles de calidad, materiales, ajuste..."
                        value={productForm.description}
                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
                          Categoría
                        </label>
                        <select
                          value={productForm.category}
                          onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                          style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem', backgroundColor: '#ffffff' }}
                        >
                          {nicheConfig.categories.map((c, i) => (
                            <option key={i} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
                          Código SKU / Referencia
                        </label>
                        <input
                          type="text"
                          placeholder="Ej: ART-101"
                          value={productForm.sku}
                          onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })}
                          style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                        />
                      </div>
                    </div>

                    {/* Precios Regular y Oferta */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', padding: '14px', backgroundColor: '#f8fafc', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: '#0284c7', marginBottom: '4px' }}>
                          Precio de Venta ($ COP) *
                        </label>
                        <input
                          type="number"
                          required
                          placeholder="189000"
                          value={productForm.price}
                          onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                          style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', fontWeight: 800 }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#64748b', marginBottom: '4px' }}>
                          Precio Anterior (Tachado)
                        </label>
                        <input
                          type="number"
                          placeholder="240000"
                          value={productForm.compare_at_price}
                          onChange={(e) => setProductForm({ ...productForm, compare_at_price: e.target.value })}
                          style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem' }}
                        />
                      </div>
                    </div>

                    {/* SELECTOR DINÁMICO SEGÚN NICHO: TALLAS Y COLORES */}
                    {nicheConfig.sizes && (
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', marginBottom: '8px' }}>
                          Tallas Disponibles para este Producto:
                        </label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                          {nicheConfig.sizes.map((size) => {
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
                                }}
                              >
                                {size}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Paleta de Colores si es Ropa */}
                    {nicheConfig.colors && (
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', marginBottom: '8px' }}>
                          Colores Disponibles:
                        </label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                          {nicheConfig.colors.map((color) => {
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
                                  padding: '6px 10px',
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
                    )}

                    {/* Control de Stock Total */}
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
                        Cantidad de Unidades en Stock:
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

                  {/* Columna Derecha: Fotos del Producto y Vista Previa */}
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
                      <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0b1528', marginBottom: '14px' }}>
                        Galería de Fotos del Producto
                      </h4>

                      {/* Preview Principal */}
                      <div
                        style={{
                          height: '240px',
                          borderRadius: '16px',
                          overflow: 'hidden',
                          backgroundColor: '#f1f5f9',
                          marginBottom: '16px',
                          border: '1px solid #cbd5e1',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {productForm.images[0] ? (
                          <img
                            src={productForm.images[0]}
                            alt="Preview"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Ingresa la URL de la imagen principal</span>
                        )}
                      </div>

                      {/* Inputs de URLs de Imágenes */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                            Foto Principal (URL):
                          </label>
                          <input
                            type="url"
                            placeholder="https://..."
                            value={productForm.images[0]}
                            onChange={(e) => {
                              const imgs = [...productForm.images];
                              imgs[0] = e.target.value;
                              setProductForm({ ...productForm, images: imgs });
                            }}
                            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                          />
                        </div>

                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                            Foto Secundaria / Ángulo 2 (Opcional):
                          </label>
                          <input
                            type="url"
                            placeholder="https://..."
                            value={productForm.images[1]}
                            onChange={(e) => {
                              const imgs = [...productForm.images];
                              imgs[1] = e.target.value;
                              setProductForm({ ...productForm, images: imgs });
                            }}
                            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                          />
                        </div>
                      </div>

                      {/* Switch Activo en Tienda */}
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
                          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0d9488' }}>
                            Publicar Inmediatamente
                          </div>
                          <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                            Visible al instante en tu tienda web y revista PDF
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={productForm.is_active}
                          onChange={(e) => setProductForm({ ...productForm, is_active: e.target.checked })}
                          style={{ width: '20px', height: '20px', accentColor: '#0284c7' }}
                        />
                      </div>
                    </div>

                    {/* Botón de Publicación */}
                    <button
                      type="submit"
                      style={{
                        width: '100%',
                        marginTop: '24px',
                        padding: '16px',
                        borderRadius: '12px',
                        backgroundColor: '#0284c7',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 4px 14px rgba(2, 132, 199, 0.4)',
                      }}
                    >
                      <Sparkles size={18} />
                      <span>✨ Guardar y Publicar Producto en Tienda</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 3: INVENTARIO & STOCK                                   */}
          {/* ============================================================== */}
          {activeTab === 'inventory' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '14px',
                  marginBottom: '20px',
                }}
              >
                <div>
                  <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0b1528' }}>
                    Inventario de Productos ({products.length})
                  </h2>
                  <p style={{ fontSize: '0.82rem', color: '#64748b' }}>
                    Control de stock en tiempo real y visibilidad en catálogo
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => setActiveTab('createProduct')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px 18px',
                      borderRadius: '9999px',
                      backgroundColor: '#0284c7',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.88rem',
                      boxShadow: '0 2px 8px rgba(2, 132, 199, 0.3)',
                    }}
                  >
                    <Plus size={16} />
                    <span>Nuevo Producto</span>
                  </button>
                </div>
              </div>

              {/* Buscador */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#ffffff',
                  padding: '10px 16px',
                  borderRadius: '12px',
                  border: '1px solid #cbd5e1',
                  marginBottom: '18px',
                  maxWidth: '400px',
                }}
              >
                <Search size={18} color="#94a3b8" />
                <input
                  type="text"
                  placeholder="Buscar por nombre o SKU..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.88rem' }}
                />
              </div>

              {/* Tabla de Inventario */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  border: '1px solid #e2e8f0',
                  overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                }}
              >
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                      <th style={{ padding: '14px 18px' }}>Producto</th>
                      <th style={{ padding: '14px 18px' }}>Categoría</th>
                      <th style={{ padding: '14px 18px' }}>Precio Venta</th>
                      <th style={{ padding: '14px 18px' }}>Stock Rápido</th>
                      <th style={{ padding: '14px 18px' }}>Estado</th>
                      <th style={{ padding: '14px 18px', textAlign: 'right' }}>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products
                      .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
                      .map((p) => {
                        const isLowStock = (p.stock || 0) <= 5;
                        return (
                          <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                            <td style={{ padding: '14px 18px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <img
                                  src={Array.isArray(p.images) ? p.images[0] : p.image}
                                  alt={p.name}
                                  style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover' }}
                                />
                                <div>
                                  <div style={{ fontWeight: 800, color: '#0f172a' }}>{p.name}</div>
                                  <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>SKU: {p.sku}</div>
                                </div>
                              </div>
                            </td>

                            <td style={{ padding: '14px 18px', color: '#475569', fontWeight: 600 }}>
                              {p.category}
                            </td>

                            <td style={{ padding: '14px 18px' }}>
                              <div style={{ fontWeight: 800, color: '#0284c7' }}>
                                ${Number(p.price).toLocaleString('es-CO')}
                              </div>
                              {p.compare_at_price && (
                                <div style={{ fontSize: '0.72rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                                  ${Number(p.compare_at_price).toLocaleString('es-CO')}
                                </div>
                              )}
                            </td>

                            {/* Control Rápido de Stock (+ / -) */}
                            <td style={{ padding: '14px 18px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <button
                                  onClick={() => handleQuickStockChange(p.id, -1)}
                                  style={{ width: '26px', height: '26px', borderRadius: '6px', backgroundColor: '#f1f5f9', color: '#0f172a', fontWeight: 900 }}
                                >
                                  -
                                </button>
                                <span
                                  style={{
                                    fontWeight: 800,
                                    fontSize: '0.9rem',
                                    minWidth: '28px',
                                    textAlign: 'center',
                                    color: isLowStock ? '#ef4444' : '#0f172a',
                                  }}
                                >
                                  {p.stock}
                                </span>
                                <button
                                  onClick={() => handleQuickStockChange(p.id, 1)}
                                  style={{ width: '26px', height: '26px', borderRadius: '6px', backgroundColor: '#f1f5f9', color: '#0f172a', fontWeight: 900 }}
                                >
                                  +
                                </button>
                                {isLowStock && (
                                  <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#dc2626', backgroundColor: '#fef2f2', padding: '2px 6px', borderRadius: '4px' }}>
                                    STOCK BAJO
                                  </span>
                                )}
                              </div>
                            </td>

                            {/* Switch Estado */}
                            <td style={{ padding: '14px 18px' }}>
                              <button
                                onClick={() => handleToggleProductStatus(p.id)}
                                style={{
                                  fontSize: '0.72rem',
                                  fontWeight: 800,
                                  padding: '4px 10px',
                                  borderRadius: '999px',
                                  backgroundColor: p.is_active ? '#dcfce7' : '#f1f5f9',
                                  color: p.is_active ? '#16a34a' : '#64748b',
                                }}
                              >
                                {p.is_active ? '🟢 Visible' : '⚪ Oculto'}
                              </button>
                            </td>

                            <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                              <button
                                onClick={() => handleDeleteProduct(p.id)}
                                style={{ padding: '6px', borderRadius: '8px', backgroundColor: '#fef2f2', color: '#ef4444' }}
                                title="Eliminar Producto"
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
          )}

          {/* ============================================================== */}
          {/* MÓDULO 4: PEDIDOS DE WHATSAPP (CRM)                            */}
          {/* ============================================================== */}
          {activeTab === 'orders' && (
            <div>
              <div style={{ marginBottom: '20px' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0b1528' }}>
                  Bandeja de Pedidos de WhatsApp ({orders.length})
                </h2>
                <p style={{ fontSize: '0.84rem', color: '#64748b' }}>
                  Gestiona el despacho de pedidos recibidos desde tu tienda web y revista digital
                </p>
              </div>

              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  border: '1px solid #e2e8f0',
                  overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                }}
              >
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                      <th style={{ padding: '14px 18px' }}>Orden & Cliente</th>
                      <th style={{ padding: '14px 18px' }}>Destino</th>
                      <th style={{ padding: '14px 18px' }}>Items Solicitados</th>
                      <th style={{ padding: '14px 18px' }}>Total a Cobrar</th>
                      <th style={{ padding: '14px 18px' }}>Estado</th>
                      <th style={{ padding: '14px 18px', textAlign: 'right' }}>WhatsApp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '14px 18px' }}>
                          <div style={{ fontWeight: 800, color: '#0f172a' }}>{o.customer_name}</div>
                          <div style={{ fontSize: '0.76rem', color: '#0284c7', fontWeight: 700 }}>
                            #{o.id} • {o.customer_phone}
                          </div>
                        </td>

                        <td style={{ padding: '14px 18px' }}>
                          <div style={{ fontWeight: 700, color: '#334155' }}>{o.customer_city}</div>
                          <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{o.customer_address}</div>
                        </td>

                        <td style={{ padding: '14px 18px', color: '#475569', fontSize: '0.82rem' }}>
                          {o.items}
                        </td>

                        <td style={{ padding: '14px 18px' }}>
                          <div style={{ fontWeight: 900, color: '#0b1528' }}>
                            ${o.total.toLocaleString('es-CO')}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{o.payment_method}</div>
                        </td>

                        <td style={{ padding: '14px 18px' }}>
                          <select
                            value={o.status}
                            onChange={(e) => handleOrderStatusChange(o.id, e.target.value)}
                            style={{
                              padding: '6px 10px',
                              borderRadius: '8px',
                              fontSize: '0.76rem',
                              fontWeight: 800,
                              backgroundColor:
                                o.status === 'CONFIRMED' ? '#dcfce7' : o.status === 'SHIPPED' ? '#e0f2fe' : o.status === 'DELIVERED' ? '#f3e8ff' : '#fef3c7',
                              color:
                                o.status === 'CONFIRMED' ? '#16a34a' : o.status === 'SHIPPED' ? '#0284c7' : o.status === 'DELIVERED' ? '#7c3aed' : '#d97706',
                              border: 'none',
                              outline: 'none',
                            }}
                          >
                            <option value="PENDING">Pendiente</option>
                            <option value="CONFIRMED">Confirmado</option>
                            <option value="SHIPPED">Enviado</option>
                            <option value="DELIVERED">Entregado</option>
                            <option value="CANCELLED">Cancelado</option>
                          </select>
                        </td>

                        <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                          <button
                            onClick={() => openWhatsAppWithOrder(o)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '8px 12px',
                              borderRadius: '8px',
                              backgroundColor: '#10b981',
                              color: '#ffffff',
                              fontWeight: 700,
                              fontSize: '0.8rem',
                            }}
                          >
                            <MessageCircle size={15} />
                            <span>Chat Cliente</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 5: REVISTA DIGITAL PDF                                  */}
          {/* ============================================================== */}
          {activeTab === 'magazine' && (
            <div style={{ maxWidth: '820px', margin: '0 auto' }}>
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '36px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '20px',
                    backgroundColor: '#e0f2fe',
                    color: '#0284c7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 18px',
                  }}
                >
                  <BookOpen size={32} />
                </div>

                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0b1528', marginBottom: '8px' }}>
                  Revista Digital Interactiva de {store.name}
                </h2>
                <p style={{ fontSize: '0.92rem', color: '#64748b', maxWidth: '540px', margin: '0 auto 28px' }}>
                  Tus clientes pueden hojear tu catálogo exactamente como una revista física de moda o perfumería con 2 hojas abiertas y hacer sus pedidos directos por WhatsApp.
                </p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => downloadStorePdfCatalog(store, store.currency)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '13px 24px',
                      borderRadius: '9999px',
                      backgroundColor: '#0284c7',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.92rem',
                      boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
                    }}
                  >
                    <Download size={18} />
                    <span>Descargar Catálogo PDF</span>
                  </button>

                  <Link
                    to={`/revista/${store.slug}`}
                    target="_blank"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '13px 24px',
                      borderRadius: '9999px',
                      backgroundColor: '#f1f5f9',
                      color: '#0f172a',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      textDecoration: 'none',
                    }}
                  >
                    <Eye size={18} />
                    <span>Ver Revista en Pantalla Completa</span>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 6: MARCA & CÓDIGO QR                                    */}
          {/* ============================================================== */}
          {activeTab === 'branding' && (
            <div style={{ maxWidth: '820px', margin: '0 auto' }}>
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '36px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                }}
              >
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0b1528', marginBottom: '8px' }}>
                  Configuración de Marca & Código QR
                </h2>
                <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '24px' }}>
                  Ajusta los colores de tu tienda y descarga el código QR oficial para imprimirlo en empaques o tarjetas.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>
                      Color de Marca de tu Tienda:
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                      <input
                        type="color"
                        value={store.primary_color || '#0284c7'}
                        onChange={(e) => {
                          const updated = { ...store, primary_color: e.target.value };
                          setStore(updated);
                          localStorage.setItem('zeply_client_session', JSON.stringify(updated));
                          showToast('Color de marca actualizado.');
                        }}
                        style={{ width: '44px', height: '44px', borderRadius: '10px', border: 'none', cursor: 'pointer' }}
                      />
                      <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#334155' }}>
                        {store.primary_color || '#0284c7'}
                      </span>
                    </div>

                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
                      Número Oficial de WhatsApp:
                    </label>
                    <input
                      type="text"
                      value={store.whatsapp}
                      onChange={(e) => {
                        const updated = { ...store, whatsapp: e.target.value };
                        setStore(updated);
                        localStorage.setItem('zeply_client_session', JSON.stringify(updated));
                      }}
                      style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                    />
                  </div>

                  {/* Visualizador QR Oficial */}
                  <div
                    style={{
                      backgroundColor: '#f8fafc',
                      borderRadius: '18px',
                      padding: '24px',
                      textAlign: 'center',
                      border: '1px dashed #cbd5e1',
                    }}
                  >
                    <div
                      style={{
                        width: '150px',
                        height: '150px',
                        backgroundColor: '#ffffff',
                        borderRadius: '16px',
                        padding: '10px',
                        margin: '0 auto 12px',
                        border: '1px solid #e2e8f0',
                      }}
                    >
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://tienda-zeply.vercel.app/revista/${store.slug}`}
                        alt="Código QR"
                        style={{ width: '100%', height: '100%' }}
                      />
                    </div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0b1528' }}>
                      QR Oficial de {store.name}
                    </div>
                    <p style={{ fontSize: '0.74rem', color: '#64748b', margin: '4px 0 12px' }}>
                      Disponible en todos los planes para compartir y packaging
                    </p>
                    <a
                      href={`https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=https://tienda-zeply.vercel.app/revista/${store.slug}`}
                      download="QR-Tienda.png"
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 14px',
                        borderRadius: '8px',
                        backgroundColor: '#0284c7',
                        color: '#ffffff',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                      }}
                    >
                      <Download size={14} />
                      <span>Descargar Imagen QR</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MÓDULO 7: MI PLAN (7 DÍAS)                                     */}
          {/* ============================================================== */}
          {activeTab === 'plan' && (
            <div style={{ maxWidth: '720px', margin: '0 auto' }}>
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '36px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#0284c7', backgroundColor: '#e0f2fe', padding: '4px 10px', borderRadius: '999px' }}>
                      ESTADO DE SUSCRIPCIÓN
                    </span>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0b1528', marginTop: '6px' }}>
                      {planInfo.name} (Prueba Activa)
                    </h2>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#10b981' }}>
                      7 Días
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#64748b' }}>Restantes de prueba gratuita</div>
                  </div>
                </div>

                <div style={{ backgroundColor: '#f8fafc', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px' }}>
                    <span style={{ color: '#475569' }}>Límite de productos en catálogo:</span>
                    <strong>{products.length} de {planInfo.maxProducts} productos</strong>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${Math.min((products.length / planInfo.maxProducts) * 100, 100)}%`,
                        height: '100%',
                        backgroundColor: '#0284c7',
                        borderRadius: '999px',
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '26px' }}>
                  {[
                    'Tienda online oficial con subdominio rápido',
                    'Revista Digital interactiva estilo libro de 2 hojas (Avon/Ésika)',
                    'Recepción de pedidos directos por WhatsApp',
                    'Generador de Código QR para compartir y empaques',
                    '0% comisiones por venta (100% de tus ingresos son tuyos)',
                    'Soporte prioritario 7 días a la semana',
                  ].map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                      <CheckCircle size={16} color="#10b981" />
                      <span style={{ color: '#334155' }}>{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    confetti({ particleCount: 70, spread: 70 });
                    showToast('Tu plan está activo durante tu periodo de prueba.');
                  }}
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '12px',
                    backgroundColor: '#0284c7',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  <Sparkles size={18} />
                  <span>Tu Plan está Activo • Disfruta tu Periodo de Prueba</span>
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modal QR Code */}
      {isQrModalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(11, 21, 40, 0.65)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={() => setIsQrModalOpen(false)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '32px',
              maxWidth: '380px',
              width: '100%',
              boxShadow: '0 25px 60px rgba(0,0,0,0.25)',
              textAlign: 'center',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0b1528', marginBottom: '4px' }}>
              Código QR de {store.name}
            </h3>
            <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '18px' }}>
              Tus clientes pueden escanearlo para ver tu catálogo
            </p>

            <div
              style={{
                width: '180px',
                height: '180px',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '10px',
                margin: '0 auto 18px',
              }}
            >
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=https://tienda-zeply.vercel.app/revista/${store.slug}`}
                alt="QR Code"
                style={{ width: '100%', height: '100%' }}
              />
            </div>

            <button
              onClick={() => setIsQrModalOpen(false)}
              style={{ width: '100%', padding: '12px', borderRadius: '10px', backgroundColor: '#f1f5f9', color: '#0f172a', fontWeight: 700 }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* Responsive Styles */}
      <style>{`
        @media (min-width: 900px) {
          .sidebar-desktop {
            display: flex !important;
          }
          .mobile-sidebar-toggle {
            display: none !important;
          }
          .plan-badge-desktop {
            display: inline-block !important;
          }
        }
        @media (max-width: 899px) {
          .sidebar-desktop {
            display: none !important;
          }
          .mobile-sidebar-toggle {
            display: inline-block !important;
          }
          .hidden-mobile-text {
            display: none;
          }
          .sidebar-mobile-open {
            position: fixed;
            top: 65px;
            left: 0;
            bottom: 0;
            z-index: 99;
            box-shadow: 0 10px 30px rgba(0,0,0,0.15);
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
}
