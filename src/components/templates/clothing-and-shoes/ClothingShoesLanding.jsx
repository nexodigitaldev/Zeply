import React, { useState, useEffect, useMemo } from 'react';
import ClothingShoesHeader from './ClothingShoesHeader';
import ClothingShoesHero from './ClothingShoesHero';
import ClothingShoesPromoBanners from './ClothingShoesPromoBanners';
import ClothingShoesCategories from './ClothingShoesCategories';
import ClothingShoesCatalog from './ClothingShoesCatalog';
import ClothingShoesPDP from './ClothingShoesPDP';
import ClothingShoesCartDrawer from './ClothingShoesCartDrawer';
import ClothingShoesSizeGuideModal from './ClothingShoesSizeGuideModal';
import { defaultClothingShoesConfig, defaultClothingShoesProducts } from './defaultClothingShoesData';
import { Sliders, Sparkles, X, Check, Eye } from 'lucide-react';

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
      announcementText: defaultClothingShoesConfig.announcementText,
      banners: store?.promotional_banners || defaultClothingShoesConfig.banners,
      shopifyDomain: store?.shopify_domain || defaultClothingShoesConfig.shopifyDomain
    };
  });

  // Lista de productos combinada (si el cliente tiene productos en la DB se usan, si no, se usan los de alta calidad del nicho)
  const catalogProducts = useMemo(() => {
    if (products && products.length > 0) {
      return products.map((p, idx) => ({
        id: p.id || `prod-${idx}`,
        title: p.name || p.title || 'Producto Moda & Calzado',
        category: p.category?.toLowerCase() || (idx % 2 === 0 ? 'calzado' : 'ropa'),
        subCategory: p.sub_category?.toLowerCase() || (idx % 2 === 0 ? 'sneakers' : 'chaquetas'),
        price: Number(p.price) || 59.99,
        comparePrice: p.compare_price ? Number(p.compare_price) : Number(p.price) * 1.35,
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

  // Estados de navegación y vistas
  const [currentTab, setCurrentTab] = useState('home'); // 'home' | 'catalog' | 'product'
  const [activeCampaign, setActiveCampaign] = useState(null); // '2x1' | '40off' | 'envio-gratis' | null
  const [selectedProduct, setSelectedProduct] = useState(catalogProducts[0]);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Carrito de compras en memoria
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

  // Modal simulador del panel administrativo de Zeply
  const [isAdminDrawerOpen, setIsAdminDrawerOpen] = useState(false);

  // Inyección de variables CSS dinámicas en :root para respetar la paleta elegida por el comerciante
  useEffect(() => {
    document.documentElement.style.setProperty('--store-primary', storeConfig.primaryColor);
    document.documentElement.style.setProperty('--store-accent', storeConfig.accentColor);
    document.documentElement.style.setProperty('--store-promo', storeConfig.promoColor);
  }, [storeConfig.primaryColor, storeConfig.accentColor, storeConfig.promoColor]);

  // Manejador de cambio de pestañas y campañas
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

  // Acciones de Carrito
  const handleAddToCart = (prod, size, color, qty = 1) => {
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
    setIsCartOpen(true);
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

  // Compra Rápida en 1-Clic con Shopify
  const handleShopifyCheckout = (itemsToBuy) => {
    if (onShopifyCheckout) {
      onShopifyCheckout(itemsToBuy);
      return;
    }
    // Comportamiento Headless estándar: Redirección al checkout seguro de Shopify
    const total = itemsToBuy.reduce((acc, it) => acc + it.price * it.quantity, 0);
    const summary = itemsToBuy.map((it) => `${it.quantity}x ${it.title} (Talla: ${it.selectedSize})`).join(', ');
    
    // Si la tienda tiene Shopify Domain configurado:
    if (storeConfig.shopifyDomain) {
      window.open(`https://${storeConfig.shopifyDomain}/cart`, '_blank');
      return;
    }

    alert(
      `⚡ Conexión con Shopify Checkout:\n\n` +
      `Se ha generado la sesión de compra cifrada en Shopify para:\n` +
      `• Productos: ${summary}\n` +
      `• Total: $${total.toFixed(2)} USD\n\n` +
      `En producción, esto redirige inmediatamente al dominio de Shopify de la tienda.`
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-slate-950 selection:text-white">
      
      {/* Barra de Simulación del Panel Administrativo de Zeply */}
      <div className="bg-indigo-950 text-white text-xs py-2 px-4 border-b border-indigo-800 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-indigo-200">Plantilla Activa:</span>
            <span className="text-slate-200 font-medium">Nicho Ropa & Zapatos (React + Tailwind)</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Selector rápido de paleta de colores */}
            <div className="flex items-center gap-1.5">
              <span className="text-indigo-200 font-semibold hidden sm:inline text-[11px]">Color de Marca:</span>
              <button
                type="button"
                onClick={() => setStoreConfig((c) => ({ ...c, primaryColor: '#0f172a', accentColor: '#10b981' }))}
                className="w-5 h-5 rounded-full bg-slate-900 border-2 border-white hover:scale-110 transition cursor-pointer"
                title="Negro Elegante"
              />
              <button
                type="button"
                onClick={() => setStoreConfig((c) => ({ ...c, primaryColor: '#065f46', accentColor: '#f59e0b' }))}
                className="w-5 h-5 rounded-full bg-emerald-800 border-2 border-white hover:scale-110 transition cursor-pointer"
                title="Verde Esmeralda"
              />
              <button
                type="button"
                onClick={() => setStoreConfig((c) => ({ ...c, primaryColor: '#1e3a8a', accentColor: '#06b6d4' }))}
                className="w-5 h-5 rounded-full bg-blue-800 border-2 border-white hover:scale-110 transition cursor-pointer"
                title="Azul Royal"
              />
              <button
                type="button"
                onClick={() => setStoreConfig((c) => ({ ...c, primaryColor: '#9f1239', accentColor: '#10b981' }))}
                className="w-5 h-5 rounded-full bg-rose-800 border-2 border-white hover:scale-110 transition cursor-pointer"
                title="Rojo Pasión"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsAdminDrawerOpen(true)}
              className="px-3 py-1 rounded-lg bg-indigo-800 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <Sliders size={13} />
              <span>Personalizar Marca & Banners</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cabecera Principal con Logo y Navegación Dinámica */}
      <ClothingShoesHeader
        storeConfig={storeConfig}
        currentTab={currentTab}
        onSwitchTab={handleSwitchTab}
        onOpenCart={() => setIsCartOpen(true)}
        cartItemsCount={cartItems.reduce((acc, it) => acc + it.quantity, 0)}
      />

      {/* RENDERIZADO CONDICIONAL DE VISTAS */}
      {currentTab === 'home' && (
        <main className="space-y-8 animate-fadeIn">
          {/* Hero Section */}
          <ClothingShoesHero
            onExploreCatalog={() => handleSwitchTab('catalog')}
            onOpenPromoCampaign={handleSelectCampaign}
            onOpenProductDetail={handleOpenProductDetail}
            featuredProduct={catalogProducts[0]}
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

          {/* Tendencias de la Semana (Home Grid de 4 productos) */}
          <section className="bg-slate-100 py-16 border-y border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs uppercase font-extrabold tracking-wider text-rose-600">
                    Tendencias
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Los Más Pedidos de la Semana
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => handleSwitchTab('catalog')}
                  className="px-4 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 hover:bg-slate-50 shadow-xs cursor-pointer"
                >
                  Ver Todo el Catálogo
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {catalogProducts.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <div
                      className="relative aspect-4/5 bg-slate-100 overflow-hidden cursor-pointer"
                      onClick={() => handleOpenProductDetail(p)}
                    >
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                        <span className="bg-black/85 backdrop-blur-md text-white text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-xs">
                          {p.badge}
                        </span>
                        {p.discount && (
                          <span className="bg-rose-600 text-white text-[10px] font-black uppercase px-1.5 py-0.5 rounded shadow-xs">
                            {p.discount}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <h4
                          onClick={() => handleOpenProductDetail(p)}
                          className="font-extrabold text-sm text-slate-900 line-clamp-1 cursor-pointer hover:underline"
                        >
                          {p.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Tallas: {p.sizes.slice(0, 4).join(', ')}...
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between">
                        <div>
                          <span className="text-base font-black text-slate-950">
                            ${p.price.toFixed(2)}
                          </span>
                          {p.comparePrice && (
                            <span className="text-xs text-slate-400 line-through ml-1.5 font-medium">
                              ${p.comparePrice.toFixed(2)}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(p, p.sizes[0], p.colors?.[0]?.name, 1)}
                          className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition cursor-pointer"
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
          onQuickAddToCart={(prod) => handleAddToCart(prod, prod.sizes[0], prod.colors?.[0]?.name, 1)}
        />
      )}

      {currentTab === 'product' && (
        <ClothingShoesPDP
          product={selectedProduct}
          onBackToCatalog={() => setCurrentTab('catalog')}
          onAddToCart={handleAddToCart}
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
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckoutShopify={handleShopifyCheckout}
      />

      {/* Modal / Drawer de Configuración del Comerciante (Zeply Multi-Tenant Settings) */}
      {isAdminDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <span className="text-[11px] uppercase font-extrabold tracking-widest text-indigo-600">
                  Panel de Control Zeply
                </span>
                <h3 className="font-black text-xl text-slate-900">
                  Personalizar Tienda de Ropa y Zapatos
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAdminDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Identidad de Marca */}
            <div className="space-y-3">
              <h4 className="font-black text-xs uppercase tracking-wider text-slate-900">
                1. Identidad de Marca (Logo y Nombre del Cliente)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nombre Comercial:</label>
                  <input
                    type="text"
                    value={storeConfig.storeName}
                    onChange={(e) => setStoreConfig((c) => ({ ...c, storeName: e.target.value }))}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Letra Inicial del Logo:</label>
                  <input
                    type="text"
                    maxLength={2}
                    value={storeConfig.logoInitial}
                    onChange={(e) => setStoreConfig((c) => ({ ...c, logoInitial: e.target.value.toUpperCase() }))}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 font-bold text-slate-900 text-center"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1 text-xs">Slogan Oficial:</label>
                <input
                  type="text"
                  value={storeConfig.tagline}
                  onChange={(e) => setStoreConfig((c) => ({ ...c, tagline: e.target.value }))}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900"
                />
              </div>
            </div>

            {/* Colores */}
            <div className="space-y-3 pt-4 border-t border-slate-200 text-xs">
              <h4 className="font-black text-xs uppercase tracking-wider text-slate-900">
                2. Paleta de Colores Dinámica
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Color Primario (Header & Botones):</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={storeConfig.primaryColor}
                      onChange={(e) => setStoreConfig((c) => ({ ...c, primaryColor: e.target.value }))}
                      className="w-10 h-10 rounded-xl border border-slate-300 cursor-pointer p-0.5"
                    />
                    <span className="font-mono font-bold text-slate-700">{storeConfig.primaryColor}</span>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Color de Acento (Checkout):</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={storeConfig.accentColor}
                      onChange={(e) => setStoreConfig((c) => ({ ...c, accentColor: e.target.value }))}
                      className="w-10 h-10 rounded-xl border border-slate-300 cursor-pointer p-0.5"
                    />
                    <span className="font-mono font-bold text-slate-700">{storeConfig.accentColor}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Shopify Config */}
            <div className="space-y-3 pt-4 border-t border-slate-200 text-xs">
              <h4 className="font-black text-xs uppercase tracking-wider text-slate-900">
                3. Conexión de Tienda Shopify
              </h4>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Dominio Shopify (ej. tu-tienda.myshopify.com):</label>
                <input
                  type="text"
                  placeholder="tienda-calzado.myshopify.com"
                  value={storeConfig.shopifyDomain}
                  onChange={(e) => setStoreConfig((c) => ({ ...c, shopifyDomain: e.target.value }))}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono text-slate-900"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsAdminDrawerOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-950 text-white font-black text-xs hover:bg-slate-800 transition cursor-pointer shadow-md"
              >
                Aplicar Cambios en Vivo
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
