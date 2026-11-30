import React, { useState, useEffect } from 'react';
import { Clock, Sparkles, ShoppingBag, Eye } from 'lucide-react';
import { formatCurrency } from './defaultJewelryData';

export default function JewelryFlashOffers({
  products = [],
  currency = 'COP',
  onOpenProductDetail,
  onAddToCart,
  promoTimerHours = 4
}) {
  // Temporizador en vivo
  const [timeLeft, setTimeLeft] = useState({ hours: promoTimerHours, minutes: 45, seconds: 20 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: promoTimerHours, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [promoTimerHours]);

  const flashProducts = products.filter(p => p.isFlashOffer || p.comparePrice > p.price).slice(0, 4);
  if (flashProducts.length === 0) return null;

  return (
    <section 
      style={{
        backgroundColor: '#070a11',
        padding: '50px 16px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Cabecera con Contador */}
        <div 
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '32px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', fontSize: '0.78rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
              <Sparkles size={16} />
              <span>OFERTAS RELÁMPAGO DE TEMPORADA</span>
            </div>
            <h2 style={{ fontFamily: 'serif', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 900, color: '#ffffff', margin: 0 }}>
              Joyas con Descuento Exclusivo
            </h2>
          </div>

          {/* Caja del Contador */}
          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: '#131b2e',
              border: '1.5px solid rgba(212, 175, 55, 0.4)',
              borderRadius: '14px',
              padding: '10px 18px',
              color: '#ffffff'
            }}
          >
            <Clock size={18} color="#d4af37" />
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#cbd5e1' }}>Termina en:</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'monospace', fontWeight: 900, fontSize: '1.05rem', color: '#f3e5ab' }}>
              <span>{String(timeLeft.hours).padStart(2, '0')}h</span>
              <span>:</span>
              <span>{String(timeLeft.minutes).padStart(2, '0')}m</span>
              <span>:</span>
              <span>{String(timeLeft.seconds).padStart(2, '0')}s</span>
            </div>
          </div>
        </div>

        {/* Cuadrícula de Productos en Oferta */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px'
          }}
        >
          {flashProducts.map((prod) => {
            const discountPct = prod.comparePrice 
              ? Math.round(((prod.comparePrice - prod.price) / prod.comparePrice) * 100) 
              : 35;

            return (
              <div
                key={prod.id}
                style={{
                  backgroundColor: '#0d131f',
                  borderRadius: '18px',
                  border: '1px solid rgba(212, 175, 55, 0.25)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
                  transition: 'transform 0.2s ease, border-color 0.2s ease'
                }}
              >
                {/* Imagen del Producto */}
                <div 
                  onClick={() => onOpenProductDetail(prod)}
                  style={{ position: 'relative', width: '100%', height: '220px', cursor: 'pointer', overflow: 'hidden' }}
                >
                  <img 
                    src={prod.image} 
                    alt={prod.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div 
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: '#ef4444',
                      color: '#ffffff',
                      fontSize: '0.68rem',
                      fontWeight: 900,
                      padding: '4px 8px',
                      borderRadius: '6px'
                    }}
                  >
                    -{discountPct}% FLASH
                  </div>
                  <div 
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      backgroundColor: 'rgba(9, 13, 22, 0.75)',
                      border: '1px solid rgba(212, 175, 55, 0.4)',
                      color: '#d4af37',
                      fontSize: '0.66rem',
                      fontWeight: 800,
                      padding: '4px 8px',
                      borderRadius: '6px'
                    }}
                  >
                    {prod.purity || 'Oro 18K'}
                  </div>
                </div>

                {/* Detalles y Acciones */}
                <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <h4 
                    onClick={() => onOpenProductDetail(prod)}
                    style={{
                      fontFamily: 'serif',
                      fontSize: '1.05rem',
                      fontWeight: 800,
                      color: '#ffffff',
                      margin: 0,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {prod.title}
                  </h4>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#f3e5ab' }}>
                      {formatCurrency(prod.price, currency)}
                    </span>
                    {prod.comparePrice && (
                      <span style={{ fontSize: '0.82rem', color: '#64748b', textDecoration: 'line-through' }}>
                        {formatCurrency(prod.comparePrice, currency)}
                      </span>
                    )}
                  </div>

                  {/* Botón de Añadir Directo */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                    <button
                      type="button"
                      onClick={() => onAddToCart(prod, prod.sizes?.[0] || 'Ajustable', prod.materials?.[0] || 'Oro Amarillo 18K')}
                      style={{
                        flex: 1,
                        padding: '10px 14px',
                        background: 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)',
                        color: '#090d16',
                        borderRadius: '10px',
                        border: 'none',
                        fontSize: '0.82rem',
                        fontWeight: 900,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <ShoppingBag size={15} />
                      <span>Añadir al Joyero</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenProductDetail(prod)}
                      style={{
                        padding: '10px',
                        backgroundColor: '#131b2e',
                        border: '1px solid rgba(212, 175, 55, 0.3)',
                        borderRadius: '10px',
                        color: '#d4af37',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      title="Ver Ficha Completa"
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
