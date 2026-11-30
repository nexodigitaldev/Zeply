import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import JewelryMarquee from './JewelryMarquee';
import JewelryHeader from './JewelryHeader';
import JewelryHero from './JewelryHero';
import JewelryPromoBanners from './JewelryPromoBanners';
import JewelryShowcaseBanners from './JewelryShowcaseBanners';
import JewelryFlashOffers from './JewelryFlashOffers';
import JewelryCatalog from './JewelryCatalog';
import JewelryPDP from './JewelryPDP';
import JewelrySizeGuideModal from './JewelrySizeGuideModal';
import JewelryCartDrawer from './JewelryCartDrawer';
import JewelryFooter from './JewelryFooter';
import ClothingShoesCheckoutModal from '../clothing-and-shoes/ClothingShoesCheckoutModal';
import {
  defaultJewelryConfig,
  defaultJewelryHero,
  defaultJewelryBanners,
  defaultJewelryShowcase,
  defaultJewelryProducts
} from './defaultJewelryData';

export default function JewelryLanding({
  store = null,
  initialTab = 'home',
  initialCategory = 'all'
}) {
  const [activeTab, setActiveTab] = useState(initialTab); // 'home' | 'catalog' | 'product'
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Carrito / Joyero
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Notificación tipo toast al añadir al joyero
  const [addedToast, setAddedToast] = useState(null);

  // Configuración de la tienda combinada
  const [storeConfig, setStoreConfig] = useState(() => {
    const rawName = store?.jewelry_config?.storeName || store?.name || '';
    const cleanName = (rawName && rawName !== 'Aura Moda & Joyería' && rawName !== 'tienda-demo') 
      ? rawName 
      : defaultJewelryConfig.storeName;

    const rawTag = store?.jewelry_config?.tagline || store?.tagline || '';
    const cleanTag = (rawTag && !rawTag.toLowerCase().includes('alta joyería'))
      ? rawTag
      : defaultJewelryConfig.tagline;

    return {
      storeName: cleanName,
      tagline: cleanTag,
      currency: store?.currency || defaultJewelryConfig.currency,
      freeShippingThreshold: defaultJewelryConfig.freeShippingThreshold,
      promoTimerHours: defaultJewelryConfig.promoTimerHours,
      materials: defaultJewelryConfig.materials,
      whatsapp: store?.social?.whatsapp || '573000000000'
    };
  });

  // Leer posibles configuraciones guardadas en localStorage
  useEffect(() => {
    const slug = store?.slug || 'tienda-demo';
    try {
      const stored = localStorage.getItem(`zeply_jewelry_config_${slug}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        setStoreConfig(prev => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      console.error("Error al cargar configuración de joyería:", e);
    }
  }, [store?.slug]);

  // Lista de productos
  const products = (store?.products && store.products.length > 0)
    ? store.products
    : defaultJewelryProducts;

  // Manejadores de navegación
  const handleSwitchTab = (tab, category = null) => {
    setActiveTab(tab);
    if (category) setSelectedCategory(category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (prod) => {
    setSelectedProduct(prod);
    setActiveTab('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Añadir al joyero con notificación sutil (sin abrir drawer agresivamente)
  const handleAddToCart = (product, size, material, qty = 1) => {
    setCartItems(prev => {
      const existingIdx = prev.findIndex(
        it => it.id === product.id && it.selectedSize === size && it.selectedMaterial === material
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity = (next[existingIdx].quantity || 1) + qty;
        return next;
      }
      return [...prev, {
        ...product,
        selectedSize: size,
        selectedMaterial: material,
        quantity: qty
      }];
    });

    setAddedToast(`¡"${product.title}" añadido al Joyero!`);
    setTimeout(() => setAddedToast(null), 3000);
  };

  // Compra rápida 1-clic: añade y abre checkout de inmediato
  const handleBuyNow = (product, size, material, qty = 1) => {
    handleAddToCart(product, size, material, qty);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (item, newQty) => {
    setCartItems(prev => prev.map(it => {
      if (it.id === item.id && it.selectedSize === item.selectedSize && it.selectedMaterial === item.selectedMaterial) {
        return { ...it, quantity: newQty };
      }
      return it;
    }));
  };

  const handleRemoveItem = (item) => {
    setCartItems(prev => prev.filter(
      it => !(it.id === item.id && it.selectedSize === item.selectedSize && it.selectedMaterial === item.selectedMaterial)
    ));
  };

  const whatsappPhone = (storeConfig.whatsapp || '573000000000').replace(/\D/g, '');

  return (
    <div style={{ backgroundColor: '#090d16', color: '#ffffff', minHeight: '100vh', position: 'relative', width: '100%', maxWidth: '100%', overflowX: 'hidden', boxSizing: 'border-box' }}>
      {/* 1. Cintillo Marquee Animado Superior */}
      <JewelryMarquee customAnnouncements={storeConfig.marqueeAnnouncements} />

      {/* 2. Header de Lujo */}
      <JewelryHeader 
        storeConfig={storeConfig}
        cartItemCount={cartItems.reduce((acc, i) => acc + (i.quantity || 1), 0)}
        activeTab={activeTab}
        activeCategory={selectedCategory}
        onSwitchTab={handleSwitchTab}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Toast Notificación de Joyero */}
      {addedToast && (
        <div 
          style={{
            position: 'fixed',
            top: '70px',
            right: '20px',
            zIndex: 110,
            backgroundColor: '#131b2e',
            border: '1.5px solid #d4af37',
            color: '#f3e5ab',
            padding: '12px 20px',
            borderRadius: '12px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
            fontSize: '0.85rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            animation: 'fadeIn 0.3s ease'
          }}
        >
          <span>💎 {addedToast}</span>
        </div>
      )}

      {/* 3. Vistas Condicionales */}
      {activeTab === 'home' && (
        <main>
          {/* Hero Carousel */}
          <JewelryHero 
            currency={storeConfig.currency}
            onExploreCatalog={() => handleSwitchTab('catalog', 'all')}
            onOpenPromoCampaign={(promo) => handleSwitchTab('catalog', promo)}
            onOpenProductDetail={handleOpenProduct}
            featuredProduct={products[0]}
          />

          {/* Trío de Banners de Ofertas */}
          <JewelryPromoBanners 
            onOpenPromoCampaign={(promo) => handleSwitchTab('catalog', promo)}
          />

          {/* Showcase Asimétrico Verticales + Lookbook */}
          <JewelryShowcaseBanners 
            onSelectCategory={(cat) => handleSwitchTab('catalog', cat)}
          />

          {/* Carrusel de Ofertas Flash con Contador */}
          <JewelryFlashOffers 
            products={products}
            currency={storeConfig.currency}
            onOpenProductDetail={handleOpenProduct}
            onAddToCart={handleAddToCart}
            promoTimerHours={storeConfig.promoTimerHours}
          />

          {/* Catálogo en Portada (Colección Destacada - Los Más Vendidos) */}
          <JewelryCatalog 
            products={products}
            currency={storeConfig.currency}
            initialCategory="all"
            isHomeFeatured={true}
            onOpenProductDetail={handleOpenProduct}
            onAddToCart={handleAddToCart}
            searchQuery={searchQuery}
          />
        </main>
      )}

      {activeTab === 'catalog' && (
        <main>
          <JewelryCatalog 
            products={products}
            currency={storeConfig.currency}
            initialCategory={selectedCategory}
            isHomeFeatured={false}
            onOpenProductDetail={handleOpenProduct}
            onAddToCart={handleAddToCart}
            searchQuery={searchQuery}
          />
        </main>
      )}

      {activeTab === 'product' && selectedProduct && (
        <main>
          <JewelryPDP 
            product={selectedProduct}
            allProducts={products}
            currency={storeConfig.currency}
            storeMaterials={storeConfig.materials}
            onBack={() => handleSwitchTab('catalog', 'all')}
            onOpenProductDetail={handleOpenProduct}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onOpenSizeGuide={() => setShowSizeGuide(true)}
          />
        </main>
      )}

      {/* 4. Footer */}
      <JewelryFooter 
        storeConfig={storeConfig}
        onSwitchTab={handleSwitchTab}
        onOpenSizeGuide={() => setShowSizeGuide(true)}
      />

      {/* 5. Joyero (Drawer Lateral) */}
      <JewelryCartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        currency={storeConfig.currency}
        freeShippingThreshold={storeConfig.freeShippingThreshold}
      />

      {/* 6. Modal de Guía de Tallas */}
      <JewelrySizeGuideModal 
        isOpen={showSizeGuide}
        onClose={() => setShowSizeGuide(false)}
      />

      {/* 7. Modal de Checkout Nativo de 2 Pasos */}
      <ClothingShoesCheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        currency={storeConfig.currency}
        primaryColor="#d4af37"
        store={store}
        freeShippingThreshold={storeConfig.freeShippingThreshold}
        onOrderSuccess={() => setCartItems([])}
      />

      {/* 8. Botón Flotante Oficial Original de WhatsApp */}
      <a
        href={`https://api.whatsapp.com/send?phone=${whatsappPhone}&text=${encodeURIComponent(`Hola, me gustaría recibir asesoría sobre las piezas en oro 18K de ${storeConfig.storeName}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Atención por WhatsApp"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 80,
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: '#25D366',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(37, 211, 102, 0.5)',
          transition: 'transform 0.2s ease',
          textDecoration: 'none'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path fillRule="evenodd" clipRule="evenodd" d="M16 3C8.82 3 3 8.82 3 16c0 2.4.65 4.65 1.78 6.58L3 29l6.63-1.74A12.93 12.93 0 0016 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm6.54 18.35c-.27.76-1.56 1.4-2.16 1.49-.57.08-1.3.12-2.1-.14-.5-.16-1.15-.38-1.98-.75-3.5-1.52-5.78-5.06-5.96-5.3-.17-.23-1.43-1.9-1.43-3.63 0-1.72.9-2.57 1.22-2.92.32-.35.7-.44.93-.44.24 0 .47 0 .68.01.22.01.52-.08.81.62.3.72 1.02 2.5 1.11 2.68.09.18.15.4.03.63-.12.24-.18.38-.36.6-.18.21-.38.47-.54.63-.18.18-.37.38-.16.74.21.36.94 1.55 2.01 2.51 1.39 1.23 2.56 1.62 2.92 1.8.36.18.57.15.78-.09.21-.24.9-1.05 1.14-1.41.24-.36.48-.3.81-.18.33.12 2.1 1 2.46 1.17.36.18.6.27.69.42.09.15.09.87-.18 1.63z" fill="#ffffff" />
        </svg>
      </a>
    </div>
  );
}
