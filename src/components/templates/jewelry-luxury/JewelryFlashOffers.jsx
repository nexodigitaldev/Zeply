import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';

export default function JewelryFlashOffers({
  products = [],
  onOpenProductDetail,
  promoTimerHours = 4
}) {
  const [timeLeft, setTimeLeft] = useState({ hours: promoTimerHours, minutes: 45, seconds: 20 });
  const [scrollIdx, setScrollIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 850);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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

  const fallbackItems = [
    {
      id: "anillo-solitario-real",
      discount: "-30%",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=400&q=80",
      title: "Anillo Solitario Real",
      purity: "Oro 18K"
    },
    {
      id: "anillo-halo-diamante",
      discount: "-20%",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80",
      title: "Anillo Halo Diamante",
      purity: "Oro 18K"
    },
    {
      id: "anillo-pave-doble",
      discount: "-40%",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80",
      title: "Anillo Pavé Doble",
      purity: "Oro 18K"
    },
    {
      id: "reloj-cronografo-imperial-esmeralda",
      discount: "-35%",
      image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=400&q=80",
      title: "Reloj Esmeralda",
      purity: "Acero & Oro"
    },
    {
      id: "anillo-esmeralda",
      discount: "-35%",
      image: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=400&q=80",
      title: "Anillo Esmeralda Muzo",
      purity: "Oro 18K"
    },
    {
      id: "cadena-cubana-diamantada-18k",
      discount: "-40%",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80",
      title: "Cadena Eslabón Cubano",
      purity: "Oro 18K"
    }
  ];

  const flashItems = (products && products.length > 0)
    ? products.filter(p => p.isFlashOffer || p.discount).concat(fallbackItems).slice(0, 6)
    : fallbackItems;

  const pageSize = isMobile ? 2 : 6;
  const total = flashItems.length;

  const handleNext = () => {
    setScrollIdx(prev => (prev + pageSize >= total ? 0 : prev + pageSize));
  };

  const handlePrev = () => {
    setScrollIdx(prev => (prev - pageSize < 0 ? Math.max(0, total - pageSize) : prev - pageSize));
  };

  // En móvil: muestra exactamente 2 de dos en dos rotando con las flechas
  const displayedItems = isMobile
    ? flashItems.slice(scrollIdx, scrollIdx + 2)
    : flashItems;

  return (
    <section 
      style={{
        backgroundColor: '#05070c',
        padding: isMobile ? '20px 12px 36px' : '28px 16px 44px',
        width: '100%',
        boxSizing: 'border-box',
        overflowX: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
        {/* Cabecera con Título y Badge de Cuenta Regresiva */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isMobile ? '10px' : '16px',
            marginBottom: isMobile ? '18px' : '26px',
            flexWrap: 'wrap'
          }}
        >
          <h2 
            style={{
              fontFamily: 'serif',
              fontSize: isMobile ? '1.45rem' : '1.75rem',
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
              padding: isMobile ? '4px 12px' : '6px 16px',
              borderRadius: '999px',
              fontSize: isMobile ? '0.7rem' : '0.76rem',
              fontWeight: 900,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 14px rgba(212, 175, 55, 0.3)'
            }}
          >
            <Clock size={13} color="#090d16" />
            <span>Oferta Flash: Termina en {String(timeLeft.hours).padStart(2, '0')}h {String(timeLeft.minutes).padStart(2, '0')}m {String(timeLeft.seconds).padStart(2, '0')}s</span>
          </div>
        </div>

        {/* Carrusel: 2 de dos en dos en móvil con flechas */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '14px', width: '100%', boxSizing: 'border-box' }}>
          <button
            type="button"
            onClick={handlePrev}
            style={{
              width: isMobile ? '32px' : '36px',
              height: isMobile ? '32px' : '36px',
              borderRadius: '50%',
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              color: '#d4af37',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
              transition: 'all 0.2s'
            }}
            aria-label="Anterior"
          >
            <ChevronLeft size={isMobile ? 18 : 20} />
          </button>

          {/* Grilla de dos en dos en móvil */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(6, 1fr)',
              gap: isMobile ? '10px' : '14px',
              width: '100%',
              boxSizing: 'border-box'
            }}
          >
            {displayedItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenProductDetail && onOpenProductDetail(item)}
                style={{
                  backgroundColor: '#070a10',
                  border: '1px solid rgba(212, 175, 55, 0.4)',
                  borderRadius: '10px',
                  padding: isMobile ? '10px 8px' : '12px 10px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  minWidth: 0,
                  width: '100%',
                  boxSizing: 'border-box',
                  boxShadow: '0 6px 18px rgba(0, 0, 0, 0.6)',
                  transition: 'border-color 0.2s, transform 0.2s'
                }}
              >
                {/* Badges Superiores */}
                <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span 
                    style={{
                      border: '1px solid #d4af37',
                      color: '#d4af37',
                      fontSize: isMobile ? '0.58rem' : '0.62rem',
                      fontWeight: 800,
                      padding: '2px 4px',
                      borderRadius: '4px'
                    }}
                  >
                    {item.purity ? item.purity.slice(0, 7) : 'Oro 18K'}
                  </span>

                  <span 
                    style={{
                      backgroundColor: 'rgba(239, 68, 68, 0.2)',
                      border: '1px solid #ef4444',
                      color: '#f87171',
                      fontSize: isMobile ? '0.58rem' : '0.62rem',
                      fontWeight: 900,
                      padding: '2px 5px',
                      borderRadius: '4px'
                    }}
                  >
                    {item.discount || '-30%'}
                  </span>
                </div>

                {/* Imagen del Producto Nítida */}
                <div style={{ width: isMobile ? '74px' : '82px', height: isMobile ? '74px' : '82px', margin: '4px 0', overflow: 'hidden', borderRadius: '6px' }}>
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>

                {/* Título pequeño */}
                <span 
                  style={{ 
                    fontSize: isMobile ? '0.7rem' : '0.74rem', 
                    color: '#cbd5e1', 
                    textAlign: 'center', 
                    fontWeight: 600,
                    marginTop: '4px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    width: '100%',
                    display: 'block'
                  }}
                  title={item.title}
                >
                  {item.title}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            style={{
              width: isMobile ? '32px' : '36px',
              height: isMobile ? '32px' : '36px',
              borderRadius: '50%',
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              color: '#d4af37',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
              transition: 'all 0.2s'
            }}
            aria-label="Siguiente"
          >
            <ChevronRight size={isMobile ? 18 : 20} />
          </button>
        </div>
      </div>
    </section>
  );
}
