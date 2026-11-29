import React, { useState, useEffect, useMemo } from 'react';
import ClothingShoesHeader from './ClothingShoesHeader';
import ClothingShoesHero from './ClothingShoesHero';
import ClothingShoesPromoBanners from './ClothingShoesPromoBanners';
import ClothingShoesCategories from './ClothingShoesCategories';
import ClothingShoesVerticalShowcase from './ClothingShoesVerticalShowcase';
import ClothingShoesCatalog from './ClothingShoesCatalog';
import ClothingShoesPDP from './ClothingShoesPDP';
import ClothingShoesCartDrawer from './ClothingShoesCartDrawer';
import ClothingShoesSizeGuideModal from './ClothingShoesSizeGuideModal';
import ClothingShoesFooter from './ClothingShoesFooter';
import { defaultClothingShoesConfig, defaultClothingShoesProducts, formatCurrency } from './defaultClothingShoesData';
import { Star } from 'lucide-react';

export default function ClothingShoesLanding({
  store = null,
  products = null,
  onShopifyCheckout = null
}) {
  // Configuración del comerciante combinada con defaults
  const [storeConfig, setStoreConfig] = useState(() => {
    return {
      storeName: store?.name || defaultClothingShoesConfig.storeName,
      logoInitial: store?.name ? store.name.charAt(0).toUpperCase() : defaultClothingShoesConfig.logoInitial,
      tagline: store?.description || defaultClothingShoesConfig.tagline,
      logoUrl: store?.logo_url || null,
      primaryColor: store?.primary_color || defaultClothingShoesConfig.primaryColor,
      accentColor: store?.accent_color || defaultClothingShoesConfig.accentColor,
      promoColor: defaultClothingShoesConfig.promoColor,
      announcementText: store?.announcement_text || defaultClothingShoesConfig.announcementText,
      currency: store?.currency || defaultClothingShoesConfig.currency || 'COP',
      freeShippingThreshold: store?.free_shipping_threshold || defaultClothingShoesConfig.freeShippingThreshold || 150000,
      promoTimerHours: store?.promo_timer_hours || 4,
      banners: store?.promotional_banners || defaultClothingShoesConfig.banners,
      shopifyDomain: store?.shopify_domain || defaultClothingShoesConfig.shopifyDomain
    };
  });

  // Sincronizar si cambian las props de store
  useEffect(() => {
    if (store) {
      setStoreConfig((prev) => ({
        ...prev,
        storeName: store.name || prev.storeName,
        logoInitial: store.name ? store.name.charAt(0).toUpperCase() : prev.logoInitial,
        tagline: store.description || prev.tagline,
        logoUrl: store.logo_url !== undefined ? store.logo_url : prev.logoUrl,
        primaryColor: store.primary_color || prev.primaryColor,
        announcementText: store.announcement_text || prev.announcementText,
        currency: store.currency || prev.currency || 'COP',
        freeShippingThreshold: store.free_shipping_threshold || prev.freeShippingThreshold,
        banners: store.promotional_banners || prev.banners,
        shopifyDomain: store.shopify_domain || prev.shopifyDomain
      }));
    }
  }, [store]);

  // Lista de productos del nicho
  const catalogProducts = useMemo(() => {
    if (products && products.length > 0) {
      return products.map((p, idx) => ({
        id: p.id || `prod-${idx}`,
        title: p.name || p.title || 'Producto Moda & Calzado',
        category: p.category?.toLowerCase() || (idx % 2 === 0 ? 'calzado' : 'ropa'),
        subCategory: p.sub_category?.toLowerCase() || (idx % 2 === 0 ? 'sneakers' : 'chaquetas'),
        price: Number(p.price) || 249000,
        comparePrice: p.compare_price ? Number(p.compare_price) : (Number(p.price) || 249000) * 1.35,
        discount: p.discount || '-30%',
        campaign: idx % 3 === 0 ? '2x1' : idx % 3 === 1 ? '40off' : 'envio-gratis',
        image: p.image_url || p.image || defaultClothingShoesProducts[idx % defaultClothingShoesProducts.length].image,
        images: p.images || [p.image_url || p.image || defaultClothingShoesProducts[idx % defaultClothingShoesProducts.length].image],
        sizes: p.sizes || (idx % 2 === 0 ? ["38", "39", "40", "41", "42", "43", "44"] : ["S", "M", "L", "XL"]),
        colors: p.colors || [
          { name: "Negro", hex: "#18181b" },
          { name: "Blanco", hex: "#f4f4f5" },
          { name: "Azul Marino", hex: "#0c4a6e" }
        ],
        isFeatured: p.is_featured ?? true,
        badge: p.badge || (idx % 3 === 0 ? '🔥 Más Vendido' : idx % 3 === 1 ? '✨ Nuevo' : '👟 Calidad Pro'),
        rating: p.rating || 4.9,
        reviewsCount: p.reviews_count || 120,
        sku: p.sku || `ZEP-${idx + 100}`,
        description: p.description || 'Diseño de alta calidad con materiales confortables para uso diario.',
        materials: p.materials || ['100% materiales certificados', 'Costuras reforzadas', 'Suela ergonómica']
      }));
    }
    return defaultClothingShoesProducts;
  }, [products]);

  // Estados de navegación
  const [currentTab, setCurrentTab] = useState('home'); // 'home' | 'catalog' | 'product'
  const [activeCampaign, setActiveCampaign] = useState(null); // '2x1' | '40off' | 'envio-gratis' | null
  const [selectedProduct, setSelectedProduct] = useState(catalogProducts[0]);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastNotification, setToastNotification] = useState(null);

  // Animación de lanzar canasta al carrito
  const [flyingItem, setFlyingItem] = useState(null);
  const [flyingItemActive, setFlyingItemActive] = useState(false);
  const [cartBadgeBounce, setCartBadgeBounce] = useState(false);

  const triggerFlyToCartAnimation = (event) => {
    const startX = event?.clientX || (typeof window !== 'undefined' ? window.innerWidth / 2 : 200);
    const startY = event?.clientY || (typeof window !== 'undefined' ? window.innerHeight / 2 : 300);
    const targetX = typeof window !== 'undefined' ? window.innerWidth - 60 : 300;
    const targetY = 34;

    setFlyingItem({ startX, startY, targetX, targetY });
    setFlyingItemActive(false);

    setTimeout(() => {
      setFlyingItemActive(true);
    }, 20);

    setTimeout(() => {
      setCartBadgeBounce(true);
      setTimeout(() => setCartBadgeBounce(false), 450);
      setFlyingItem(null);
      setFlyingItemActive(false);
    }, 620);
  };

  // Carrito de compras
  const [cartItems, setCartItems] = useState([
    {
      id: catalogProducts[0].id,
      title: catalogProducts[0].title,
      price: catalogProducts[0].price,
      image: catalogProducts[0].image,
      selectedSize: catalogProducts[0].sizes[0] || '41',
      selectedColor: catalogProducts[0].colors?.[0]?.name || 'Negro',
      quantity: 1
    }
  ]);

  const handleSwitchTab = (tab, campaign = null) => {
    setCurrentTab(tab);
    if (campaign) {
      setActiveCampaign(campaign);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCampaign = (campaign) => {
    setActiveCampaign(campaign);
    setCurrentTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProductDetail = (prod) => {
    setSelectedProduct(prod);
    setCurrentTab('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Carrito con soporte de animación de canasta y confirmación Toast (sin abrir el drawer)
  const handleAddToCart = (prod, size, color, qty = 1, event = null) => {
    if (event) {
      triggerFlyToCartAnimation(event);
    }
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (it) => it.id === prod.id && it.selectedSize === size && it.selectedColor === color
      );
      if (existingIndex >= 0) {
        const copy = [...prev];
        copy[existingIndex].quantity += qty;
        return copy;
      }
      return [
        ...prev,
        {
          id: prod.id,
          title: prod.title,
          price: prod.price,
          image: prod.image,
          selectedSize: size,
          selectedColor: color,
          quantity: qty
        }
      ];
    });

    // Mensaje toast de confirmación sin abrir el carrito
    setToastNotification({
      title: '¡Añadido a tu bolsa!',
      product: prod.title,
      image: prod.image,
      size,
      color,
      quantity: qty
    });
    setTimeout(() => {
      setToastNotification(null);
    }, 3200);
  };

  const handleUpdateCartQty = (item, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(item);
      return;
    }
    setCartItems((prev) =>
      prev.map((it) =>
        it.id === item.id && it.selectedSize === item.selectedSize && it.selectedColor === item.selectedColor
          ? { ...it, quantity: newQty }
          : it
      )
    );
  };

  const handleRemoveCartItem = (item) => {
    setCartItems((prev) =>
      prev.filter(
        (it) => !(it.id === item.id && it.selectedSize === item.selectedSize && it.selectedColor === item.selectedColor)
      )
    );
  };

  // Checkout con Shopify
  const handleShopifyCheckout = (itemsToBuy) => {
    if (onShopifyCheckout) {
      onShopifyCheckout(itemsToBuy);
      return;
    }
    const total = itemsToBuy.reduce((acc, it) => acc + it.price * it.quantity, 0);
    const summary = itemsToBuy.map((it) => `${it.quantity}x ${it.title} (Talla: ${it.selectedSize})`).join(', ');
    
    if (storeConfig.shopifyDomain) {
      window.open(`https://${storeConfig.shopifyDomain}/cart`, '_blank');
      return;
    }

    alert(
      `⚡ Sesión de Compra Protegida:\n\n` +
      `Se ha generado la orden de compra segura para:\n` +
      `• Productos: ${summary}\n` +
      `• Total: ${formatCurrency(total, storeConfig.currency || 'COP')}\n\n` +
      `En producción, esto procesa el pago seguro mediante Nequi, Bre-B, Tarjetas o Pago Contra Entrega.`
    );
  };

  return (
    <div 
      style={{
        minHeight: '100vh',
        backgroundColor: '#fafcfd',
        color: '#0f172a',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        WebkitFontSmoothing: 'antialiased'
      }}
    >
      {/* Cabecera Principal con Logo y Navegación Dinámica */}
      <ClothingShoesHeader
        storeConfig={storeConfig}
        currentTab={currentTab}
        onSwitchTab={handleSwitchTab}
        onOpenCart={() => setIsCartOpen(true)}
        cartItemsCount={cartItems.reduce((acc, it) => acc + it.quantity, 0)}
        cartBadgeBounce={cartBadgeBounce}
      />

      {/* RENDERIZADO CONDICIONAL DE VISTAS */}
      {currentTab === 'home' && (
        <main>
          {/* Hero Section */}
          <ClothingShoesHero
            onExploreCatalog={() => handleSwitchTab('catalog')}
            onOpenPromoCampaign={handleSelectCampaign}
            onOpenProductDetail={handleOpenProductDetail}
            featuredProduct={catalogProducts[0]}
            currency={storeConfig.currency || 'COP'}
          />

          {/* Banners de Ofertas Clave (2x1, -40%, Envío gratis) */}
          <ClothingShoesPromoBanners
            banners={storeConfig.banners}
            onSelectCampaign={handleSelectCampaign}
          />

          {/* Categorías Rápidas */}
          <ClothingShoesCategories
            onFilterCategory={(cat) => {
              setActiveCampaign(null);
              handleSwitchTab('catalog');
            }}
            onExploreAll={() => handleSwitchTab('catalog')}
          />

          {/* Banners Verticales Editoriales y Carrusel de Outfits */}
          <ClothingShoesVerticalShowcase
            onExploreCatalog={() => handleSwitchTab('catalog')}
            onOpenProductDetail={handleOpenProductDetail}
            products={catalogProducts}
            currency={storeConfig.currency || 'COP'}
          />

          {/* Tendencias de la Semana (Home Grid de 4 productos) */}
          <section style={{ backgroundColor: '#f1f5f9', padding: '64px 20px', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#e11d48', display: 'block', marginBottom: '4px' }}>
                    Tendencias
                  </span>
                  <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0b1528', letterSpacing: '-0.02em', margin: 0 }}>
                    Los Más Pedidos de la Semana
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => handleSwitchTab('catalog')}
                  style={{
                    padding: '10px 18px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '12px',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.03)'
                  }}
                >
                  Ver Todo el Catálogo
                </button>
              </div>

              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '24px'
                }}
              >
                {catalogProducts.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '20px',
                      border: '1px solid #e2e8f0',
                      overflow: 'hidden',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'transform 0.2s, box-shadow 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 14px 30px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.03)';
                    }}
                  >
                    <div
                      style={{
                        height: '270px',
                        backgroundColor: '#f1f5f9',
                        position: 'relative',
                        overflow: 'hidden',
                        cursor: 'pointer'
                      }}
                      onClick={() => handleOpenProductDetail(p)}
                    >
                      <img
                        src={p.image}
                        alt={p.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block'
                        }}
                      />
                      {/* Badge compacto individual para no tapar la prenda */}
                      <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 5 }}>
                        {p.discount ? (
                          <span 
                            style={{
                              backgroundColor: '#e11d48',
                              color: '#ffffff',
                              fontSize: '0.65rem',
                              fontWeight: 900,
                              textTransform: 'uppercase',
                              padding: '3px 8px',
                              borderRadius: '6px',
                              boxShadow: '0 2px 6px rgba(225, 29, 72, 0.4)'
                            }}
                          >
                            {p.discount} OFF
                          </span>
                        ) : p.badge ? (
                          <span 
                            style={{
                              backgroundColor: 'rgba(15, 23, 42, 0.85)',
                              color: '#ffffff',
                              fontSize: '0.65rem',
                              fontWeight: 900,
                              textTransform: 'uppercase',
                              padding: '3px 8px',
                              borderRadius: '6px'
                            }}
                          >
                            {p.badge}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <span style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8' }}>
                            {p.category === 'calzado' ? '👟 Calzado' : '👕 Ropa'}
                          </span>
                        </div>

                        <h4
                          onClick={() => handleOpenProductDetail(p)}
                          style={{
                            fontSize: '0.96rem',
                            fontWeight: 800,
                            color: '#0b1528',
                            margin: '0 0 4px',
                            lineHeight: 1.3,
                            cursor: 'pointer'
                          }}
                        >
                          {p.title}
                        </h4>
                        <p style={{ fontSize: '0.74rem', color: '#64748b', margin: 0 }}>
                          Tallas: {p.sizes.slice(0, 4).join(', ')}...
                        </p>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9' }}>
                        <div>
                          <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528' }}>
                            {formatCurrency(p.price, storeConfig.currency || 'COP')}
                          </span>
                          {p.comparePrice && (
                            <span style={{ fontSize: '0.78rem', color: '#94a3b8', textDecoration: 'line-through', marginLeft: '6px' }}>
                              {formatCurrency(p.comparePrice, storeConfig.currency || 'COP')}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => handleAddToCart(p, p.sizes[0], p.colors?.[0]?.name, 1, e)}
                          style={{
                            padding: '8px 16px',
                            backgroundColor: '#0f172a',
                            color: '#ffffff',
                            fontWeight: 800,
                            fontSize: '0.78rem',
                            borderRadius: '10px',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s, transform 0.15s'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1e293b'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0f172a'}
                        >
                          Añadir
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {currentTab === 'catalog' && (
        <ClothingShoesCatalog
          products={catalogProducts}
          activeCampaign={activeCampaign}
          onResetCampaign={() => setActiveCampaign(null)}
          onOpenProductDetail={handleOpenProductDetail}
          onQuickAddToCart={(prod, e) => handleAddToCart(prod, prod.sizes[0], prod.colors?.[0]?.name, 1, e)}
          currency={storeConfig.currency || 'COP'}
        />
      )}

      {currentTab === 'product' && (
        <ClothingShoesPDP
          product={selectedProduct}
          currency={storeConfig.currency || 'COP'}
          primaryColor={storeConfig.primaryColor}
          allProducts={catalogProducts}
          promoTimerHours={storeConfig.promoTimerHours || 4}
          onBackToCatalog={() => setCurrentTab('catalog')}
          onAddToCart={(prod, sz, clr, qty, e) => handleAddToCart(prod, sz, clr, qty, e)}
          onSelectProduct={handleOpenProductDetail}
          onBuyNowShopify={(prod, size, color, qty) => {
            handleAddToCart(prod, size, color, qty);
            handleShopifyCheckout([
              {
                id: prod.id,
                title: prod.title,
                price: prod.price,
                selectedSize: size,
                selectedColor: color,
                quantity: qty
              }
            ]);
          }}
          onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        />
      )}

      {/* Footer Completo e Interactivo */}
      <ClothingShoesFooter
        storeConfig={storeConfig}
        onSwitchTab={handleSwitchTab}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* Modal Guía de Tallas */}
      <ClothingShoesSizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      {/* Drawer Carrito de Compras */}
      <ClothingShoesCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        currency={storeConfig.currency || 'COP'}
        primaryColor={storeConfig.primaryColor || '#0f172a'}
        customFreeShippingThreshold={storeConfig.freeShippingThreshold}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckoutShopify={handleShopifyCheckout}
      />

      {/* Animación: Ítem volando hacia el Carrito */}
      {flyingItem && (
        <div
          style={{
            position: 'fixed',
            left: `${flyingItem.startX}px`,
            top: `${flyingItem.startY}px`,
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: storeConfig.primaryColor || '#0f172a',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 99999,
            pointerEvents: 'none',
            boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
            transform: flyingItemActive
              ? `translate(${flyingItem.targetX - flyingItem.startX}px, ${flyingItem.targetY - flyingItem.startY}px) scale(0.25)`
              : 'translate(-50%, -50%) scale(1)',
            opacity: flyingItemActive ? 0.1 : 1,
            transition: 'transform 0.58s cubic-bezier(0.2, 0.8, 0.25, 1), opacity 0.58s ease-in'
          }}
        >
          <span style={{ fontSize: '18px' }}>🛍️</span>
        </div>
      )}

      {/* Notificación Toast: Añadido al Carrito (Sin abrir el drawer) */}
      {toastNotification && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 99998,
            backgroundColor: '#090d16',
            color: '#ffffff',
            padding: '12px 18px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            animation: 'fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {toastNotification.image && (
            <img
              src={toastNotification.image}
              alt=""
              style={{ width: '42px', height: '42px', objectFit: 'cover', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.2)' }}
            />
          )}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#4ade80', fontSize: '0.82rem', fontWeight: 900 }}>✓ {toastNotification.title}</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600, maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {toastNotification.product}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              backgroundColor: storeConfig.primaryColor || '#e11d48',
              color: '#ffffff',
              border: 'none',
              fontWeight: 800,
              fontSize: '0.74rem',
              cursor: 'pointer',
              marginLeft: '6px',
              whiteSpace: 'nowrap'
            }}
          >
            Ver Bolsa
          </button>
        </div>
      )}

    </div>
  );
}
