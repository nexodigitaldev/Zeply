import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';

export default function JewelryFlashOffers({
  onOpenProductDetail,
  promoTimerHours = 4
}) {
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

  const items = [
    { id: 'flash-1', discount: '-30%', img: '/assets/jewelry/product-ring1.jpg', title: 'Anillo Solitario Real' },
    { id: 'flash-2', discount: '-20%', img: '/assets/jewelry/product-ring2.jpg', title: 'Anillo Halo Diamante' },
    { id: 'flash-3', discount: '-40%', img: '/assets/jewelry/product-ring4.jpg', title: 'Anillo Doble Pavé' },
    { id: 'flash-4', discount: '-35%', img: '/assets/jewelry/showcase-watch.jpg', title: 'Reloj Esmeralda' },
    { id: 'flash-5', discount: '-35%', img: '/assets/jewelry/product-ring3.jpg', title: 'Anillo Esmeralda' },
    { id: 'flash-6', discount: '-40%', img: '/assets/jewelry/showcase-chain.jpg', title: 'Cadena Oro 18K' }
  ];

  return (
    <section 
      style={{
        backgroundColor: '#05070c',
        padding: '24px 16px 40px'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Cabecera con Título y Badge de Cuenta Regresiva */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            marginBottom: '24px',
            flexWrap: 'wrap'
          }}
        >
          <h2 
            style={{
              fontFamily: 'serif',
              fontSize: '1.65rem',
              fontWeight: 900,
              color: '#ffffff',
              margin: 0,
              letterSpacing: '0.04em'
            }}
          >
            OFERTAS FLASH
          </h2>

          <div 
            style={{
              backgroundColor: '#D4AF37',
              color: '#090d16',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.74rem',
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Clock size={13} color="#090d16" />
            <span>Oferta Flash: Termina en {String(timeLeft.hours).padStart(2, '0')}h {String(timeLeft.minutes).padStart(2, '0')}m</span>
          </div>
        </div>

        {/* Carrusel Horizontal de 6 Tarjetas con Flechas */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              color: '#d4af37',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0
            }}
          >
            <ChevronLeft size={18} />
          </button>

          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: '12px',
              flex: 1,
              overflowX: 'auto'
            }}
          >
            {items.map((it) => (
              <div
                key={it.id}
                onClick={() => onOpenProductDetail && onOpenProductDetail({ id: it.id, title: it.title, price: 189000, image: it.img })}
                style={{
                  backgroundColor: '#070a10',
                  border: '1px solid rgba(212, 175, 55, 0.35)',
                  borderRadius: '8px',
                  padding: '8px',
                  position: 'relative',
                  height: '110px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  overflow: 'hidden'
                }}
              >
                <span 
                  style={{
                    position: 'absolute',
                    top: '6px',
                    right: '6px',
                    backgroundColor: '#D4AF37',
                    color: '#090d16',
                    fontSize: '0.62rem',
                    fontWeight: 900,
                    padding: '2px 5px',
                    borderRadius: '4px'
                  }}
                >
                  {it.discount}
                </span>

                <img 
                  src={it.img} 
                  alt={it.title}
                  style={{ width: '85%', height: '85%', objectFit: 'contain' }}
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              color: '#d4af37',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
