import React, { useState, useEffect } from 'react';
import FragranceTopBar from './FragranceTopBar';
import FragranceHeader from './FragranceHeader';
import FragranceHero from './FragranceHero';
import FragranceTrustBar from './FragranceTrustBar';
import FragranceCategoryCarousel from './FragranceCategoryCarousel';
import FragranceBestSellers from './FragranceBestSellers';
import FragrancePromoBanners from './FragrancePromoBanners';
import FragranceTestimonials from './FragranceTestimonials';
import FragranceNewsletter from './FragranceNewsletter';
import FragranceFooter from './FragranceFooter';
import FragranceCartDrawer from './FragranceCartDrawer';
import FragrancePDP from './FragrancePDP';
import ClothingShoesCheckoutModal from '../clothing-and-shoes/ClothingShoesCheckoutModal';
import {
  defaultFragranceHeroSlides,
  defaultFragranceCategories,
  defaultFragranceBestSellers,
  defaultFragrancePromoBanners,
  defaultFragranceTestimonials,
  defaultFragranceTrustItems
} from './defaultFragranceData';

export default function FragranceLanding({ store = null }) {
  const [activeView, setActiveView] = useState('home'); // 'home' | 'product'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [addedToast, setAddedToast] = useState(null);

  const currency = store?.currency || 'COP';
  const whatsappNumber = (store?.social?.whatsapp || '573000000000').replace(/\D/g, '');

  const handleOpenProduct = (prod) => {
    setSelectedProduct(prod);
    setActiveView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product, size = '100ml', qty = 1) => {
    setCartItems(prev => {
      const idx = prev.findIndex(item => item.id === product.id && item.selectedSize === size);
      if (idx > -1) {
        const next = [...prev];
        next[idx].quantity = (next[idx].quantity || 1) + qty;
        return next;
      }
      return [...prev, { ...product, selectedSize: size, quantity: qty }];
    });

    setAddedToast(`¡"${product.title}" añadido a tu bolsa!`);
    setTimeout(() => setAddedToast(null), 3000);
  };

  const handleBuyNow = (product, size = '100ml', qty = 1) => {
    handleAddToCart(product, size, qty);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (item, newQty) => {
    setCartItems(prev => prev.map(i => {
      if (i.id === item.id && i.selectedSize === item.selectedSize) {
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const handleRemoveItem = (item) => {
    setCartItems(prev => prev.filter(i => !(i.id === item.id && i.selectedSize === item.selectedSize)));
  };

  return (
    <div 
      style={{
        backgroundColor: '#FFFFFF',
        color: '#121417',
        minHeight: '100vh',
        width: '100%',
        maxWidth: '100%',
        overflowX: 'hidden',
        boxSizing: 'border-box',
        position: 'relative'
      }}
    >
      {/* 1. Barra Superior con Garantías y Píldora de Ofertas */}
      <FragranceTopBar 
        onOfferClick={() => {
          const el = document.getElementById('ofertas-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 2. Header Oficial con Logo Fragrance Lux y Navegación */}
      <FragranceHeader 
        storeName={store?.name || 'Fragrance Lux'}
        cartItemCount={cartItems.reduce((acc, i) => acc + (i.quantity || 1), 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={(catId) => {
          const el = document.getElementById('bestsellers-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenSearch={() => {
          const el = document.getElementById('bestsellers-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Toast Notificación */}
      {addedToast && (
        <div 
          style={{
            position: 'fixed',
            top: '80px',
            right: '20px',
            zIndex: 150,
            backgroundColor: '#121417',
            color: '#FFFFFF',
            padding: '12px 20px',
            borderRadius: '999px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
            fontSize: '0.86rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            border: '1px solid #C69238',
            animation: 'fadeIn 0.3s ease'
          }}
        >
          <span>✨</span>
          <span>{addedToast}</span>
        </div>
      )}

      {/* 3. Vista Principal o Ficha Individual */}
      {activeView === 'home' ? (
        <main>
          {/* Hero Slider "Perfumes que inspiran" */}
          <FragranceHero 
            slides={defaultFragranceHeroSlides}
            onExploreClick={() => {
              const el = document.getElementById('bestsellers-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onOpenProductDetail={handleOpenProduct}
          />

          {/* Barra de Propuestas de Valor (Envío Gratis, Compra Segura, Atención 24/7, Devoluciones) */}
          <FragranceTrustBar items={defaultFragranceTrustItems} />

          {/* Nuestras Categorías (Carrusel Circular con Fotos y Ofertas %) */}
          <FragranceCategoryCarousel 
            categories={defaultFragranceCategories}
            onSelectCategory={() => {
              const el = document.getElementById('bestsellers-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          {/* Los Más Vendidos (Fragancias que enamoran - 4 productos) */}
          <div id="bestsellers-section">
            <FragranceBestSellers 
              products={defaultFragranceBestSellers}
              currency={currency}
              onAddToCart={handleAddToCart}
              onOpenProductDetail={handleOpenProduct}
            />
          </div>

          {/* Dúo de Banners Promocionales (Hasta 50% OFF y Perfumes de Lujo) */}
          <div id="ofertas-section">
            <FragrancePromoBanners 
              banners={defaultFragrancePromoBanners}
              onOpenPromoCampaign={() => {
                const el = document.getElementById('bestsellers-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </div>

          {/* Lo Que Dicen Nuestros Clientes (Experiencias que inspiran) */}
          <FragranceTestimonials items={defaultFragranceTestimonials} />

          {/* Suscríbete y recibe ofertas exclusivas */}
          <FragranceNewsletter />
        </main>
      ) : (
        <main>
          {/* Ficha de Producto Individual (PDP) */}
          <FragrancePDP 
            product={selectedProduct}
            allProducts={defaultFragranceBestSellers}
            currency={currency}
            onBack={handleBackToHome}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onOpenProductDetail={handleOpenProduct}
          />
        </main>
      )}

      {/* 4. Footer Oficial Limpio */}
      <FragranceFooter />

      {/* 5. Bolsa de Compras Lateral Deslizable */}
      <FragranceCartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        currency={currency}
      />

      {/* 6. Modal de Checkout Seguro en 2 Pasos */}
      <ClothingShoesCheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        currency={currency}
        primaryColor="#121417"
        store={store}
        freeShippingThreshold={99000}
        onOrderSuccess={() => setCartItems([])}
      />

      {/* 7. Botón Flotante Oficial de WhatsApp */}
      <a
        href={`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent('Hola, me gustaría recibir asesoría sobre las fragancias originales de Fragrance Lux.')}`}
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
          boxShadow: '0 8px 24px rgba(37, 211, 102, 0.45)',
          transition: 'transform 0.2s ease',
          textDecoration: 'none'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <path fillRule="evenodd" clipRule="evenodd" d="M16 3C8.82 3 3 8.82 3 16c0 2.4.65 4.65 1.78 6.58L3 29l6.63-1.74A12.93 12.93 0 0016 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm6.54 18.35c-.27.76-1.56 1.4-2.16 1.49-.57.08-1.3.12-2.1-.14-.5-.16-1.15-.38-1.98-.75-3.5-1.52-5.78-5.06-5.96-5.3-.17-.23-1.43-1.9-1.43-3.63 0-1.72.9-2.57 1.22-2.92.32-.35.7-.44.93-.44.24 0 .47 0 .68.01.22.01.52-.08.81.62.3.72 1.02 2.5 1.11 2.68.09.18.15.4.03.63-.12.24-.18.38-.36.6-.18.21-.38.47-.54.63-.18.18-.37.38-.16.74.21.36.94 1.55 2.01 2.51 1.39 1.23 2.56 1.62 2.92 1.8.36.18.57.15.78-.09.21-.24.9-1.05 1.14-1.41.24-.36.48-.3.81-.18.33.12 2.1 1 2.46 1.17.36.18.6.27.69.42.09.15.09.87-.18 1.63z" fill="#ffffff" />
        </svg>
      </a>

    </div>
  );
}
