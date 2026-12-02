import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Check, ShoppingBag, X } from 'lucide-react';
import FragranceNoirTopBar from './FragranceNoirTopBar';
import FragranceNoirHeader from './FragranceNoirHeader';
import FragranceNoirHero from './FragranceNoirHero';
import FragranceNoirCategories from './FragranceNoirCategories';
import FragranceNoirBestSellers from './FragranceNoirBestSellers';
import FragranceNoirPromoBanners from './FragranceNoirPromoBanners';
import FragranceNoirBrandCarousel from './FragranceNoirBrandCarousel';
import FragranceNoirTrustBar from './FragranceNoirTrustBar';
import FragranceNoirFooter from './FragranceNoirFooter';
import FragranceNoirPDP from './FragranceNoirPDP';
import FragranceNoirCartDrawer from './FragranceNoirCartDrawer';
import FragranceNoirOrderRedirectModal from './FragranceNoirOrderRedirectModal';
import FragranceNoirCategoryView from './FragranceNoirCategoryView';
import FragranceNoirInfoPage from './FragranceNoirInfoPage';
import FragranceNoirCustomerModal from './FragranceNoirCustomerModal';
import { BrandWhatsAppLogo } from './FragranceNoirSocialIcons';
import {
  loadNoirConfig,
  buildMergedCatalog,
  getStoreCustomerSession,
  recordStoreOrder
} from './noirConfigStore';

export default function FragranceNoirLanding({ store = null, storeProducts = [] }) {
  const slug = store?.slug || 'tienda-demo';
  const [config, setConfig] = useState(() => loadNoirConfig(store));
  const [currentUser, setCurrentUser] = useState(() => getStoreCustomerSession(slug));

  useEffect(() => {
    setConfig(loadNoirConfig(store));
    setCurrentUser(getStoreCustomerSession(slug));
  }, [store, slug]);

  const allProducts = useMemo(
    () => buildMergedCatalog(slug, storeProducts),
    [slug, storeProducts]
  );

  // Estado de vista principal: 'home' | 'category' | 'info'
  const [viewMode, setViewMode] = useState('home');
  const [activeCategoryId, setActiveCategoryId] = useState('all');
  const [activeHelpPageId, setActiveHelpPageId] = useState('faq');
  const [searchTerm, setSearchTerm] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');

  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderRedirectModal, setOrderRedirectModal] = useState(null);
  const [toastData, setToastData] = useState(null);
  const toastTimerRef = useRef(null);

  // Productos para la sección Home "Fragancias que marcan la diferencia" elegidos en Admin
  const featuredProducts = useMemo(() => {
    const chosenIds = config.featuredProductIds || [];
    const chosen = chosenIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter(Boolean);
    return chosen.length > 0 ? chosen.slice(0, 8) : allProducts.slice(0, 4);
  }, [allProducts, config.featuredProductIds]);

  const showToast = (product, size) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastData({ title: product.title, size: size || '100ml' });
    toastTimerRef.current = setTimeout(() => setToastData(null), 4500);
  };

  const handleAddToCart = (product, quantity = 1, size = '100ml') => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity, selectedSize: size }];
    });
    showToast(product, size);
  };

  const handleUpdateQuantity = (id, size, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id, size);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.selectedSize === size ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveItem = (id, size) => {
    setCartItems((prev) => prev.filter((item) => !(item.id === id && item.selectedSize === size)));
  };

  const handleFastBuy = (product, quantity, size) => {
    handleAddToCart(product, quantity, size);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  // Guardar pedido en CRM de tienda + generar mensaje formal SIN EMOJIS + abrir modal de redirección (10s)
  const handleCheckout = (items, total, shipping) => {
    const createdOrder = recordStoreOrder(slug, {
      items,
      total,
      customer: currentUser,
      shipping
    });

    const storePhoneRaw = config.whatsappNumber || store?.whatsapp || store?.phone || '573000000000';
    const storePhone = String(storePhoneRaw).replace(/\D/g, '');
    const storeName = (config.storeName || store?.name || 'Fragrance Lux').toUpperCase();
    const orderId = createdOrder?.id || `ORD-${Date.now().toString().slice(-6)}`;

    const itemsLines = items
      .map(
        (i) =>
          `- *${i.title}* (${i.selectedSize || '100ml'}) | Cantidad: ${i.quantity} | Valor unitario: $${Number(
            i.price
          ).toLocaleString('es-CO')} | Subtotal: $${(Number(i.price) * Number(i.quantity)).toLocaleString('es-CO')}`
      )
      .join('\n');

    const shippingCostText = shipping?.shippingCost > 0
      ? `$${Number(shipping.shippingCost).toLocaleString('es-CO')} (${shipping.shippingReason || 'Envio nacional'})`
      : `GRATIS (${shipping?.shippingReason || 'Aplica envio gratis'})`;

    const discountLine = shipping?.discount > 0
      ? `\n*Descuento aplicado:* -$${Number(shipping.discount).toLocaleString('es-CO')}`
      : '';

    const noteLine = shipping?.notes?.trim()
      ? `\n*Nota / Referencia:* ${shipping.notes.trim()}`
      : '';

    // Mensaje formal profesional con saltos de línea y negritas (*texto*), estrictamente SIN emojis
    const plainMessage = [
      `*NUEVO PEDIDO CONFIRMADO - ${storeName}*`,
      `*Orden:* #${orderId}`,
      ``,
      `*DETALLE DE LOS ARTICULOS:*`,
      itemsLines,
      ``,
      `*Subtotal:* $${Number(shipping?.subtotal ?? total).toLocaleString('es-CO')}${discountLine}`,
      `*Costo de envio:* ${shippingCostText}`,
      `*Modalidad de pago:* ${shipping?.paymentMethod || 'Transferencia / Tarjeta'}`,
      `*TOTAL A PAGAR:* $${Number(total).toLocaleString('es-CO')}`,
      ``,
      `*DATOS DE ENVIO Y CONTACTO:*`,
      `*Nombre completo:* ${shipping?.fullName || ''}`,
      `*WhatsApp:* ${shipping?.whatsapp || ''}`,
      `*Departamento:* ${shipping?.department || ''}`,
      `*Ciudad / Municipio:* ${shipping?.city || ''}`,
      `*Barrio:* ${shipping?.neighborhood || ''}`,
      `*Direccion:* ${shipping?.address || ''}`,
      `*Correo electronico:* ${shipping?.email || ''}${noteLine}`,
      ``,
      `Quedo atento a la confirmacion de pago y guia de despacho. Muchas gracias.`
    ].join('\n');

    const whatsappUrl = `https://wa.me/${storePhone}?text=${encodeURIComponent(plainMessage)}`;

    setIsCartOpen(false);
    setCartItems([]);
    setOrderRedirectModal({ orderId, whatsappUrl });
  };

  const handleWhatsAppDirect = () => {
    const storePhone = config.whatsappNumber || store?.whatsapp || store?.phone || '573000000000';
    const msg = encodeURIComponent(config.whatsappWelcome);
    window.open(`https://wa.me/${storePhone}?text=${msg}`, '_blank');
  };

  // Navegación entre Home, Páginas de Categoría y Páginas de Ayuda
  const navigateToCategory = (catId = 'all', customSearch = '') => {
    setActiveCategoryId(catId || 'all');
    setSubmittedSearch(customSearch);
    if (!customSearch) setSearchTerm('');
    setViewMode('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setViewMode('home');
    setActiveCategoryId('all');
    setSubmittedSearch('');
    setSearchTerm('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHelpPage = (pageId) => {
    setActiveHelpPageId(pageId);
    setViewMode('info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#faf7f2] text-neutral-900 selection:bg-[#c69238] selection:text-white font-sans">

      {/* 1. BARRA SUPERIOR CON REDES HABILITADAS */}
      <FragranceNoirTopBar socialLinks={config.socialLinks} />

      {/* 2. HEADER CON BUSCADOR 100% FUNCIONAL, CATEGORÍAS Y USUARIO */}
      <FragranceNoirHeader
        storeName={config.storeName}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSearchSubmit={(query) => navigateToCategory('all', query)}
        products={allProducts}
        menuCategories={config.categories}
        currency={config.currency}
        currentUser={currentUser}
        onOpenAccount={() => setIsAccountOpen(true)}
        onGoHome={navigateToHome}
        onSelectCategory={(catId) => navigateToCategory(catId, '')}
        onGoBrands={() => {
          if (viewMode !== 'home') {
            setViewMode('home');
            setTimeout(() => document.getElementById('marcas')?.scrollIntoView({ behavior: 'smooth' }), 150);
          } else {
            document.getElementById('marcas')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        onSelectProduct={(prod) => setSelectedProduct(prod)}
      />

      {/* CONTENIDO PRINCIPAL SEGÚN VISTA */}
      {viewMode === 'home' && (
        <>
          <FragranceNoirHero
            heroConfig={config.hero}
            onExploreClick={() => {
              document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          <FragranceNoirCategories
            categories={config.categories}
            onSelectCategory={(catId) => navigateToCategory(catId, '')}
          />

          <FragranceNoirBestSellers
            products={featuredProducts}
            currency={config.currency}
            onAddToCart={(product) => handleAddToCart(product, 1, product.sizes?.[0] || '100ml')}
            onOpenQuickView={(product) => setSelectedProduct(product)}
            onViewAll={() => navigateToCategory('all', '')}
          />

          <FragranceNoirPromoBanners
            onSelectPromo={(promoType) =>
              navigateToCategory(promoType === 'oferta-50' ? 'ofertas' : 'lujo', '')
            }
          />

          <FragranceNoirBrandCarousel
            onSelectBrand={(brandName) => navigateToCategory('all', brandName)}
          />
        </>
      )}

      {viewMode === 'category' && (
        <FragranceNoirCategoryView
          products={allProducts}
          categories={config.categories}
          activeCategoryId={activeCategoryId}
          searchQuery={submittedSearch}
          currency={config.currency}
          heroConfig={config.hero}
          offerProductIds={config.offerProductIds}
          onSelectCategory={(catId) => navigateToCategory(catId, '')}
          onClearSearch={() => {
            setSubmittedSearch('');
            setSearchTerm('');
          }}
          onBackHome={navigateToHome}
          onAddToCart={handleAddToCart}
          onOpenQuickView={(product) => setSelectedProduct(product)}
          onClearAll={() => navigateToCategory('all', '')}
        />
      )}

      {viewMode === 'info' && (
        <FragranceNoirInfoPage
          pageId={activeHelpPageId}
          helpPages={config.helpPages}
          onSelectPage={(id) => navigateToHelpPage(id)}
          onBackHome={navigateToHome}
        />
      )}

      {/* BARRA DE CONFIANZA Y FOOTER */}
      <FragranceNoirTrustBar />

      <FragranceNoirFooter
        storeName={config.storeName}
        socialLinks={config.socialLinks}
        helpPages={config.helpPages}
        onGoHome={navigateToHome}
        onSelectCategory={(catId) => navigateToCategory(catId, '')}
        onSelectHelpPage={(pageId) => navigateToHelpPage(pageId)}
      />

      {/* MODAL DETALLE DE PRODUCTO (PDP) */}
      {selectedProduct && (
        <FragranceNoirPDP
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onFastBuy={handleFastBuy}
          onSelectProduct={(item) => setSelectedProduct(item)}
        />
      )}

      {/* CARRITO LATERAL CON FORMULARIO DE ENVÍO */}
      <FragranceNoirCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        currentUser={currentUser}
        storeSlug={slug}
        store={store}
        config={config}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* MODAL DE CONFIRMACIÓN & REDIRECCIÓN A WHATSAPP (10s) */}
      <FragranceNoirOrderRedirectModal
        orderModalData={orderRedirectModal}
        onClose={() => setOrderRedirectModal(null)}
      />

      {/* MODAL ÚNICO DE CUENTA DE CLIENTE (LOGIN / REGISTRO / PEDIDOS / CLAVE) */}
      <FragranceNoirCustomerModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        storeSlug={slug}
        currency={config.currency}
        currentUser={currentUser}
        onAuthChange={(user) => setCurrentUser(user)}
      />

      {/* BOTÓN FLOTANTE ORIGINAL DE WHATSAPP */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center group">
        <span className="hidden sm:inline-block mr-3 px-3.5 py-1.5 rounded-full bg-neutral-900/95 text-white text-xs font-medium border border-neutral-700 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          ¿Deseas asesoría en fragancias?
        </span>

        <button
          onClick={handleWhatsAppDirect}
          className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] shadow-2xl flex items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-95 cursor-pointer"
          aria-label="Contactar por WhatsApp"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />
          <BrandWhatsAppLogo size={31} />
        </button>
      </div>

      {/* NOTIFICACIÓN TOAST SUPERIOR DERECHA */}
      {toastData && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[9999] max-w-sm w-[calc(100vw-2rem)] sm:w-auto bg-[#0b0c10]/95 backdrop-blur-md text-white px-4 py-3.5 rounded-2xl shadow-[0_18px_45px_rgba(0,0,0,0.45)] border border-[#c69238]/60 flex items-center gap-3.5"
        >
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm font-bold text-white leading-snug">
              Ha sido añadido con éxito al carrito
            </p>
            <p className="text-[11px] text-[#e2b467] truncate mt-0.5">
              {toastData.title} • {toastData.size}
            </p>
          </div>

          <button
            onClick={() => {
              setToastData(null);
              setSelectedProduct(null);
              setIsCartOpen(true);
            }}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#c69238] hover:bg-[#d8a448] text-neutral-950 text-[11px] font-bold transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3 h-3" />
            <span>Ver</span>
          </button>

          <button
            onClick={() => setToastData(null)}
            className="text-neutral-400 hover:text-white p-1 shrink-0 cursor-pointer"
            aria-label="Cerrar notificación"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

    </div>
  );
}
