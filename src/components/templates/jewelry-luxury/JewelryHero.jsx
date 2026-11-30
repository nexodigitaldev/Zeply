import React, { useState, useEffect } from 'react';

export default function JewelryHero({
  title = "Piezas Eternas en Oro\n18K & Relojería Exclusiva",
  subtitle = "Oro laminado 18K certificado con envío asegurado a todo el país.",
  ctaExplore = "EXPLORAR COLECCIÓN",
  ctaWatch = "VER RELOJERÍA",
  onExploreCatalog,
  onOpenWatches
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 850);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const slides = [
    {
      watchImg: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=85",
      ringImg: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85",
      tag: "COLECCIÓN IMPERIAL 2026"
    },
    {
      watchImg: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=85",
      ringImg: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=85",
      tag: "EDICIÓN ESPECIAL NUPCIAL"
    }
  ];

  const current = slides[activeSlide % slides.length];

  return (
    <section 
      style={{
        backgroundColor: '#05070c',
        backgroundImage: 'radial-gradient(ellipse at 80% 40%, rgba(212, 175, 55, 0.08) 0%, transparent 60%)',
        padding: isMobile ? '36px 16px 44px' : '56px 24px 64px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.15fr 1fr',
          gap: isMobile ? '32px' : '48px',
          alignItems: 'center'
        }}
      >
        {/* Columna Izquierda: Textos y Botones */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', zIndex: 2 }}>
          <h1 
            style={{
              fontFamily: 'serif',
              fontSize: isMobile ? '2.1rem' : '3.3rem',
              fontWeight: 900,
              lineHeight: 1.15,
              color: '#ffffff',
              margin: 0,
              whiteSpace: 'pre-line',
              letterSpacing: '-0.01em'
            }}
          >
            {title}
          </h1>

          <p 
            style={{
              fontSize: isMobile ? '0.94rem' : '1.05rem',
              color: '#94a3b8',
              lineHeight: 1.55,
              margin: 0,
              maxWidth: '480px'
            }}
          >
            {subtitle}
          </p>

          {/* Botones de Acción Dobles */}
          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              paddingTop: '8px',
              flexWrap: 'wrap'
            }}
          >
            <button
              type="button"
              onClick={onExploreCatalog}
              style={{
                padding: isMobile ? '13px 24px' : '15px 30px',
                backgroundColor: '#D4AF37',
                color: '#090d16',
                borderRadius: '6px',
                fontWeight: 900,
                fontSize: '0.84rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 6px 18px rgba(212, 175, 55, 0.35)',
                transition: 'transform 0.15s ease'
              }}
            >
              {ctaExplore}
            </button>

            <button
              type="button"
              onClick={onOpenWatches}
              style={{
                padding: isMobile ? '13px 24px' : '15px 30px',
                backgroundColor: 'transparent',
                border: '1.5px solid rgba(212, 175, 55, 0.65)',
                color: '#ffffff',
                borderRadius: '6px',
                fontWeight: 800,
                fontSize: '0.84rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
            >
              {ctaWatch}
            </button>
          </div>

          {/* Indicador de 6 Puntos Centrado */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '16px' }}>
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <span
                key={idx}
                onClick={() => setActiveSlide(idx)}
                style={{
                  width: idx === activeSlide ? '22px' : '7px',
                  height: '7px',
                  borderRadius: '999px',
                  backgroundColor: idx === activeSlide ? '#D4AF37' : 'rgba(255, 255, 255, 0.2)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              />
            ))}
          </div>
        </div>

        {/* Columna Derecha: Composición de Lujo Macro Nítida */}
        <div 
          style={{ 
            position: 'relative', 
            width: '100%', 
            display: 'flex', 
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <div 
            style={{
              width: '100%',
              maxWidth: '520px',
              height: isMobile ? '280px' : '380px',
              borderRadius: '20px',
              position: 'relative',
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
              overflow: 'hidden',
              display: 'flex'
            }}
          >
            {/* Mitad izquierda: Anillos Solitarios en Macro */}
            <div 
              style={{
                flex: 1,
                position: 'relative',
                overflow: 'hidden',
                borderRight: '1px solid rgba(212, 175, 55, 0.2)'
              }}
            >
              <img 
                src={current.ringImg} 
                alt="Joyas en Oro 18K"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'contrast(1.05)'
                }}
              />
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(7, 10, 16, 0.7) 0%, transparent 60%)'
                }}
              />
              <span 
                style={{
                  position: 'absolute',
                  bottom: '14px',
                  left: '14px',
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#f3e5ab'
                }}
              >
                Oro 18K Certificado
              </span>
            </div>

            {/* Mitad derecha: Reloj Suizo en Macro */}
            <div 
              style={{
                flex: 1,
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <img 
                src={current.watchImg} 
                alt="Relojería de Alta Gama"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'contrast(1.05)'
                }}
              />
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(7, 10, 16, 0.7) 0%, transparent 60%)'
                }}
              />
              <span 
                style={{
                  position: 'absolute',
                  bottom: '14px',
                  right: '14px',
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#d4af37'
                }}
              >
                Relojería Suiza
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
