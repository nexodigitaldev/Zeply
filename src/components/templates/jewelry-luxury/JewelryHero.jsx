import React, { useState, useEffect } from 'react';

export default function JewelryHero({
  title = "Piezas Eternas en Oro\n18K & Relojería Exclusiva",
  subtitle = "Oro laminado 18K certificado con envío asegurado a todo el país.",
  ctaExplore = "EXPLORAR COLECCIÓN",
  ctaWatch = "VER RELOJERÍA",
  customHeroImage = null,
  onExploreCatalog,
  onOpenWatches
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [activeDot, setActiveDot] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const heroImg = customHeroImage || "/assets/jewelry/hero-macro-jewelry.jpg";

  return (
    <section 
      style={{
        backgroundColor: '#05070c',
        padding: isMobile ? '32px 16px 40px' : '54px 24px 60px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.15fr 1fr',
          gap: isMobile ? '28px' : '48px',
          alignItems: 'center'
        }}
      >
        {/* Columna Izquierda: Textos y Botones como en el Mockup */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <h1 
            style={{
              fontFamily: 'serif',
              fontSize: isMobile ? '2.1rem' : '3.2rem',
              fontWeight: 900,
              lineHeight: 1.15,
              color: '#ffffff',
              margin: 0,
              whiteSpace: 'pre-line'
            }}
          >
            {title}
          </h1>

          <p 
            style={{
              fontSize: isMobile ? '0.92rem' : '1.02rem',
              color: '#94a3b8',
              lineHeight: 1.5,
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
              paddingTop: '6px',
              flexWrap: 'wrap'
            }}
          >
            <button
              type="button"
              onClick={onExploreCatalog}
              style={{
                padding: '14px 28px',
                backgroundColor: '#D4AF37',
                color: '#090d16',
                borderRadius: '6px',
                fontWeight: 900,
                fontSize: '0.84rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(212, 175, 55, 0.35)'
              }}
            >
              {ctaExplore}
            </button>

            <button
              type="button"
              onClick={onOpenWatches}
              style={{
                padding: '14px 28px',
                backgroundColor: 'transparent',
                border: '1.5px solid rgba(212, 175, 55, 0.55)',
                color: '#ffffff',
                borderRadius: '6px',
                fontWeight: 800,
                fontSize: '0.84rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer'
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
                onClick={() => setActiveDot(idx)}
                style={{
                  width: idx === activeDot ? '18px' : '6px',
                  height: '6px',
                  borderRadius: '999px',
                  backgroundColor: idx === activeDot ? '#D4AF37' : 'rgba(255, 255, 255, 0.25)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>
        </div>

        {/* Columna Derecha: Imagen Macro Exacta del Mockup */}
        <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
          <div 
            style={{
              width: '100%',
              maxWidth: '520px',
              height: isMobile ? '280px' : '380px',
              borderRadius: '16px',
              overflow: 'hidden',
              backgroundColor: '#000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img 
              src={heroImg} 
              alt="Joyas y Relojes en Oro 18K"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
