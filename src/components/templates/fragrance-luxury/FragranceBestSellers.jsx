import React, { useState } from 'react';
import { ShoppingBag, Heart, Star } from 'lucide-react';
import { formatCurrency, defaultFragranceBestSellers } from './defaultFragranceData';

export default function FragranceBestSellers({
  products = defaultFragranceBestSellers,
  currency = 'COP',
  onAddToCart,
  onOpenProductDetail
}) {
  const [wishlist, setWishlist] = useState({});

  const toggleWishlist = (id, e) => {
    e.stopPropagation();
    setWishlist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const renderBadge = (badge, type) => {
    if (!badge) return null;
    let bg = '#C69238';
    let text = '#FFFFFF';

    if (type === 'red') {
      bg = '#EF4444';
    } else if (type === 'teal') {
      bg = '#0D9488';
    }

    return (
      <span
        style={{
          backgroundColor: bg,
          color: text,
          fontSize: '0.66rem',
          fontWeight: 800,
          padding: '3px 8px',
          borderRadius: '999px',
          textTransform: 'uppercase',
          letterSpacing: '0.04em'
        }}
      >
        {badge}
      </span>
    );
  };

  return (
    <section 
      style={{
        backgroundColor: '#FFFFFF',
        padding: '30px 16px 60px',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        {/* Cabecera de la Sección */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontSize: '0.74rem',
              fontWeight: 800,
              color: '#C69238',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: '8px'
            }}
          >
            <span style={{ height: '1px', width: '24px', backgroundColor: '#C69238', display: 'inline-block' }} />
            <span>LOS MÁS VENDIDOS</span>
            <span style={{ height: '1px', width: '24px', backgroundColor: '#C69238', display: 'inline-block' }} />
          </div>

          <h2 
            style={{
              fontFamily: 'serif',
              fontSize: '2.2rem',
              fontWeight: 800,
              color: '#121417',
              margin: 0,
              letterSpacing: '-0.01em'
            }}
          >
            Fragancias que enamoran
          </h2>
        </div>

        {/* Cuadrícula de 4 Productos (4 en PC, 2 en Móvil) */}
        <div 
          className="fragrance-bestsellers-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
            width: '100%',
            boxSizing: 'border-box'
          }}
        >
          <style>{`
            @media (max-width: 640px) {
              .fragrance-bestsellers-grid {
                grid-template-columns: repeat(2, 1fr) !important;
                gap: 12px !important;
              }
            }
          `}</style>

          {products.slice(0, 4).map((prod) => (
            <div
              key={prod.id}
              onClick={() => onOpenProductDetail && onOpenProductDetail(prod)}
              style={{
                backgroundColor: '#FAFAF9',
                borderRadius: '16px',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                minWidth: 0,
                boxSizing: 'border-box'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 0, 0, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.03)';
              }}
            >
              {/* Badges Superiores: Tipo de Oferta a la Izquierda y Corazón a la Derecha */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '10px'
                }}
              >
                <div>
                  {renderBadge(prod.badge, prod.badgeType)}
                </div>

                <button
                  type="button"
                  onClick={(e) => toggleWishlist(prod.id, e)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px',
                    color: wishlist[prod.id] ? '#EF4444' : '#9CA3AF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.15s'
                  }}
                  aria-label="Guardar en favoritos"
                >
                  <Heart size={18} fill={wishlist[prod.id] ? '#EF4444' : 'none'} />
                </button>
              </div>

              {/* Imagen del Frasco de Perfume */}
              <div 
                style={{
                  width: '100%',
                  height: '210px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '8px 0 16px',
                  overflow: 'hidden',
                  borderRadius: '10px',
                  backgroundColor: '#FFFFFF',
                  padding: '12px',
                  boxSizing: 'border-box'
                }}
              >
                <img 
                  src={prod.image} 
                  alt={prod.title} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.08))',
                    transition: 'transform 0.3s'
                  }}
                />
              </div>

              {/* Título del Perfume */}
              <div style={{ textAlign: 'center', marginBottom: '14px', minWidth: 0 }}>
                <h3 
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#121417',
                    margin: '0 0 6px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                  title={prod.title}
                >
                  {prod.title}
                </h3>

                {/* Rating con Estrella Amarilla */}
                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: '#4B5563',
                    marginBottom: '8px'
                  }}
                >
                  <Star size={13} fill="#F59E0B" color="#F59E0B" />
                  <span>{prod.rating}</span>
                  <span style={{ color: '#9CA3AF', fontWeight: 500 }}>({prod.reviewsCount})</span>
                </div>

                {/* Precios (Actual y Tachado) */}
                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#121417' }}>
                    {formatCurrency(prod.price, currency)}
                  </span>
                  {prod.comparePrice && (
                    <span style={{ fontSize: '0.85rem', color: '#9CA3AF', textDecoration: 'line-through' }}>
                      {formatCurrency(prod.comparePrice, currency)}
                    </span>
                  )}
                </div>
              </div>

              {/* Botón Negro Redondeado: Agregar al Carrito */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart && onAddToCart(prod, prod.sizes?.[0] || '100ml', 1);
                }}
                style={{
                  width: '100%',
                  backgroundColor: '#121417',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '11px 16px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#C69238'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#121417'}
              >
                <ShoppingBag size={15} />
                <span>Agregar al carrito</span>
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
