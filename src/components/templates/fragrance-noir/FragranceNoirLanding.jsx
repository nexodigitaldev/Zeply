import React, { useState, useRef } from 'react';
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
import { noirBestSellers, noirCatalogProducts } from './defaultNoirData';

// Icono oficial de WhatsApp con diseño y color auténticos
const OfficialWhatsAppIcon = () => (
  <svg className="w-8 h-8 fill-current text-white" viewBox="0 0 24 24">
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.993.585 1.767.879 2.796.879 3.182 0 5.768-2.587 5.768-5.766.001-3.181-2.585-5.766-5.768-5.766zm9.969 5.828c0 5.514-4.486 10-10 10-1.748 0-3.385-.45-4.819-1.242l-5.181 1.356 1.381-5.048c-.878-1.488-1.381-3.224-1.381-5.066 0-5.514 4.486-10 10-10s10 4.486 10 10z" />
  </svg>
);

export default function FragranceNoirLanding({ store = null }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState(null);
  const [showAllCatalog, setShowAllCatalog] = useState(false);
  const [toastData, setToastData] = useState(null);
  const toastTimerRef = useRef(null);

  // Notificación flotante en esquina superior derecha (visible dentro y fuera del producto individual)
  const showToast = (product, size) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastData({
      title: product.title,
      size: size || '100ml',
      image: product.image
    });
    toastTimerRef.current = setTimeout(() => {
      setToastData(null);
    }, 4500);
  };

  // Manejo de Carrito
  const handleAddToCart = (product, quantity = 1, size = '100ml') => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.selectedSize === size
      );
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
        item.id === id && item.selectedSize === size
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const handleRemoveItem = (id, size) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.selectedSize === size))
    );
  };

  // Compra rápida 1-clic
  const handleFastBuy = (product, quantity, size) => {
    handleAddToCart(product, quantity, size);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  // Checkout por WhatsApp / Zeply
  const handleCheckout = (items, total) => {
    const storePhone = store?.phone || '573000000000';
    const storeName = store?.name || 'Fragrance Lux';

    const itemsSummary = items
      .map(
        (i) => `• ${i.title} (${i.selectedSize || '100ml'}) x${i.quantity} = $${(i.price * i.quantity).toLocaleString('es-CO')}`
      )
      .join('\n');

    const message = encodeURIComponent(
      `¡Hola ${storeName}! ✨ Quiero confirmar mi pedido:\n\n${itemsSummary}\n\n*Total a pagar: $${total.toLocaleString('es-CO')}*\n\n¿Me indican los datos para completar el pago y coordinar el envío? Muchas gracias.`
    );

    window.open(`https://wa.me/${storePhone}?text=${message}`, '_blank');
  };

  const handleWhatsAppDirect = () => {
    const storePhone = store?.phone || '573000000000';
    const msg = encodeURIComponent(
      '¡Hola! Vengo de la tienda Fragrance Lux y deseo recibir asesoría para elegir mi perfume ideal.'
    );
    window.open(`https://wa.me/${storePhone}?text=${msg}`, '_blank');
  };

  const displayedProducts = React.useMemo(() => {
    const basePool = showAllCatalog || searchTerm || activeCategoryFilter ? noirCatalogProducts : noirBestSellers;
    return basePool.filter((item) => {
      const matchesSearch =
        !searchTerm ||
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCat =
        !activeCategoryFilter ||
        item.category === activeCategoryFilter ||
        (activeCategoryFilter === 'ofertas' && (item.badgeType === 'red' || item.comparePrice));
      return matchesSearch && matchesCat;
    });
  }, [showAllCatalog, searchTerm, activeCategoryFilter]);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#faf7f2] text-neutral-900 selection:bg-[#c69238] selection:text-white font-sans">
      
      {/* 1. BARRA SUPERIOR EDITORIAL */}
      <FragranceNoirTopBar />

      {/* 2. HEADER CON NAVEGACIÓN Y CARRITO */}
      <FragranceNoirHeader
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSelectCategory={(catId) => {
          setActiveCategoryFilter(catId);
          document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 3. HERO CINEMATOGRÁFICO CON HUMO REAL, PEDESTAL Y PARALLAX */}
      <FragranceNoirHero
        onExploreClick={() => {
          document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 4. CATEGORÍAS EN 5 TARJETAS CON EFECTO OSCURO Y HUMO */}
      <FragranceNoirCategories
        onSelectCategory={(catId) => {
          setActiveCategoryFilter(catId);
          document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 5. LOS MÁS VENDIDOS: 4 TARJETAS CON RATING, BADGES Y BOTÓN CARRITO */}
      <FragranceNoirBestSellers
        products={displayedProducts}
        isExpanded={showAllCatalog || Boolean(searchTerm || activeCategoryFilter)}
        activeFilterLabel={searchTerm || activeCategoryFilter}
        onClearFilters={() => {
          setSearchTerm('');
          setActiveCategoryFilter(null);
          setShowAllCatalog(false);
        }}
        onAddToCart={(product) => handleAddToCart(product, 1, '100ml')}
        onOpenQuickView={(product) => setSelectedProduct(product)}
        onViewAll={() => {
          setActiveCategoryFilter(null);
          setSearchTerm('');
          setShowAllCatalog((prev) => !prev);
          document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 6. BANNERS DÚO: HASTA 50% OFF & PERFUMES DE LUJO */}
      <FragranceNoirPromoBanners
        onSelectPromo={(promoType) => {
          document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 7. NUESTRAS MARCAS: CHANEL, DIOR, VERSACE, PACO RABANNE, YSL, CK, BOSS */}
      <FragranceNoirBrandCarousel
        onSelectBrand={(brandName) => {
          setSearchTerm(brandName);
          document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 8. BARRA DE CONFIANZA OSCURA: ENVÍOS RÁPIDOS, COMPRA SEGURA, 24/7, PAGOS */}
      <FragranceNoirTrustBar />

      {/* 9. FOOTER CON LOGOS DE PAGO CON FONDO BLANCO */}
      <FragranceNoirFooter />

      {/* ============================================================== */}
      {/* 10. MODAL PDP DE DETALLE INDIVIDUAL CON COMPRA 1-CLIC           */}
      {/* ============================================================== */}
      {selectedProduct && (
        <FragranceNoirPDP
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onFastBuy={handleFastBuy}
          onSelectProduct={(item) => setSelectedProduct(item)}
        />
      )}

      {/* ============================================================== */}
      {/* 11. CARRITO LATERAL DESLIZABLE (CART DRAWER)                   */}
      {/* ============================================================== */}
      <FragranceNoirCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* ============================================================== */}
      {/* 12. BOTÓN FLOTANTE ORIGINAL DE WHATSAPP CON PULSO DE ATENCIÓN  */}
      {/* ============================================================== */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center group">
        <span className="hidden sm:inline-block mr-3 px-3.5 py-1.5 rounded-full bg-neutral-900/90 text-white text-xs font-medium border border-neutral-700 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          ¿Deseas asesoría en fragancias?
        </span>

        <button
          onClick={handleWhatsAppDirect}
          className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba5a] shadow-2xl flex items-center justify-center transition-transform duration-300 transform hover:scale-110 active:scale-95 cursor-pointer"
          aria-label="Contactar por WhatsApp"
        >
          {/* Pulso verde concéntrico animado */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />
          <OfficialWhatsAppIcon />
        </button>
      </div>

      {/* ============================================================== */}
      {/* 13. NOTIFICACIÓN TOAST SUPERIOR DERECHA (VISIBLE SOBRE TODO)    */}
      {/* ============================================================== */}
      {toastData && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[9999] max-w-sm w-[calc(100vw-2rem)] sm:w-auto bg-[#0b0c10]/95 backdrop-blur-md text-white px-4 py-3.5 rounded-2xl shadow-[0_18px_45px_rgba(0,0,0,0.45)] border border-[#c69238]/60 flex items-center gap-3.5 animate-in fade-in slide-in-from-top-3 duration-200"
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
