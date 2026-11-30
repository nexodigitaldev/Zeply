import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, Sparkles } from 'lucide-react';
import { formatCurrency, defaultJewelryProducts } from './defaultJewelryData';

export default function JewelrySuggestedProducts({
  products = [],
  currentProductId = null,
  currency = 'COP',
  onOpenProductDetail,
  onAddToCart
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 850);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Filtrar productos excluyendo el actual y garantizar variedad aleatoria
  const suggestedList = useMemo(() => {
    const rawList = (products && products.length > 0) ? products : defaultJewelryProducts;
    let filtered = rawList.filter(p => String(p.id) !== String(currentProductId));
    if (filtered.length < 4) {
      const fallbacks = defaultJewelryProducts.filter(p => String(p.id) !== String(currentProductId));
      filtered = [...filtered, ...fallbacks];
    }
    // Eliminar duplicados
    const unique = [];
    const seen = new Set();
    for (const p of filtered) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        unique.push(p);
      }
    }
    return unique.sort(() => 0.5 - Math.random());
  }, [products, currentProductId]);

  const cardsPerPage = isMobile ? 2 : 4;
  const totalItems = suggestedList.length;

  // Auto-rotación sutil en carrusel cada 5 segundos
  useEffect(() => {
    if (totalItems <= cardsPerPage) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + cardsPerPage >= totalItems ? 0 : prev + cardsPerPage));
    }, 5500);
    return () => clearInterval(interval);
  }, [totalItems, cardsPerPage]);

  const handlePrev = () => {
    setCurrentIndex(prev => {
      const next = prev - cardsPerPage;
      return next < 0 ? Math.max(0, totalItems - cardsPerPage) : next;
    });
  };

  const handleNext = () => {
    setCurrentIndex(prev => {
      const next = prev + cardsPerPage;
      return next >= totalItems ? 0 : next;
    });
  };

  if (totalItems === 0) return null;

  // Obtener los productos visibles en esta página del carrusel
  const visibleProducts = suggestedList.slice(currentIndex, currentIndex + cardsPerPage);
  // Si no llena la página, completar cíclicamente
  while (visibleProducts.length < cardsPerPage && visibleProducts.length < totalItems) {
    visibleProducts.push(suggestedList[visibleProducts.length % totalItems]);
  }

  return (
    <section 
      style={{
        marginTop: '60px',
        paddingTop: '40px',
        borderTop: '1px solid rgba(212, 175, 55, 0.25)',
        width: '100%'
      }}
    >
      {/* Encabezado del Carrusel de Sugeridos */}
      <div 
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '28px',
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#d4af37', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>
            <Sparkles size={14} />
            <span>Colección Seleccionada Para Ti</span>
          </div>
          <h2 
            style={{ 
              fontFamily: 'serif',
              fontSize: isMobile ? '1.5rem' : '1.95rem', 
              fontWeight: 900, 
              color: '#ffffff', 
              margin: 0,
              letterSpacing: '0.04em'
            }}
          >
            Productos Sugeridos & Recomendados
          </h2>
        </div>

        {/* Flechas de Navegación del Carrusel */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={handlePrev}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: '#070a10',
              border: '1.5px solid rgba(212, 175, 55, 0.45)',
              color: '#d4af37',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            aria-label="Anterior"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: '#070a10',
              border: '1.5px solid rgba(212, 175, 55, 0.45)',
              color: '#d4af37',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            aria-label="Siguiente"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Grid del Carrusel: 4 en PC / 2 en Móvil */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
          gap: isMobile ? '12px' : '20px'
        }}
      >
        {visibleProducts.map((prod, idx) => (
          <div
            key={`${prod.id}-${idx}`}
            style={{
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              borderRadius: '12px',
              padding: isMobile ? '12px' : '16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.65)',
              transition: 'transform 0.2s, border-color 0.2s'
            }}
          >
            {/* Badges Superiores */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span 
                style={{
                  border: '1px solid #d4af37',
                  color: '#d4af37',
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  padding: '2px 6px',
                  borderRadius: '4px'
                }}
              >
                {prod.purity ? prod.purity.slice(0, 10) : 'Oro 18K'}
              </span>

              {prod.discount && (
                <span 
                  style={{
                    backgroundColor: 'rgba(239, 68, 68, 0.2)',
                    border: '1px solid #ef4444',
                    color: '#f87171',
                    fontSize: '0.62rem',
                    fontWeight: 900,
                    padding: '2px 5px',
                    borderRadius: '4px'
                  }}
                >
                  {prod.discount}
                </span>
              )}
            </div>

            {/* Imagen Nítida del Producto */}
            <div 
              onClick={() => onOpenProductDetail && onOpenProductDetail(prod)}
              style={{
                width: '100%',
                height: isMobile ? '140px' : '180px',
                margin: '6px 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                borderRadius: '8px',
                overflow: 'hidden',
                backgroundColor: '#05070c'
              }}
            >
              <img 
                src={prod.image} 
                alt={prod.title} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover', 
                  display: 'block',
                  transition: 'transform 0.3s ease'
                }} 
              />
            </div>

            {/* Título y Precios */}
            <div style={{ textAlign: 'center', margin: '8px 0 12px' }}>
              <h3 
                onClick={() => onOpenProductDetail && onOpenProductDetail(prod)}
                style={{
                  fontSize: isMobile ? '0.84rem' : '0.94rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  margin: '0 0 4px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
                title={prod.title}
              >
                {prod.title}
              </h3>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <span style={{ fontSize: isMobile ? '1rem' : '1.12rem', fontWeight: 900, color: '#f3e5ab' }}>
                  {formatCurrency(prod.price, currency)}
                </span>
                {prod.comparePrice && !isMobile && (
                  <span style={{ fontSize: '0.78rem', color: '#64748b', textDecoration: 'line-through' }}>
                    {formatCurrency(prod.comparePrice, currency)}
                  </span>
                )}
              </div>
            </div>

            {/* Acciones */}
            <button
              type="button"
              onClick={() => onOpenProductDetail ? onOpenProductDetail(prod) : onAddToCart(prod, prod.sizes?.[0] || '7', prod.materials?.[0] || 'Oro Amarillo 18K', 1)}
              style={{
                width: '100%',
                padding: isMobile ? '9px 6px' : '11px',
                backgroundColor: '#d4af37',
                border: 'none',
                borderRadius: '6px',
                color: '#090d16',
                fontWeight: 900,
                fontSize: isMobile ? '0.74rem' : '0.82rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                boxShadow: '0 4px 12px rgba(212, 175, 55, 0.3)'
              }}
            >
              <ShoppingBag size={14} />
              <span>{isMobile ? 'Ver Pieza' : 'Añadir al Joyero'}</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
