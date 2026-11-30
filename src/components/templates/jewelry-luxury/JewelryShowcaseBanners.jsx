import React, { useState, useEffect } from 'react';

export default function JewelryShowcaseBanners({ onSelectCategory }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 850);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section 
      style={{
        backgroundColor: '#05070c',
        padding: '16px 16px 40px'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1.6fr',
          gap: '20px'
        }}
      >
        {/* Bloque 1: Relojería de Precisión Suiza (Vertical Izquierdo) */}
        <div
          onClick={() => onSelectCategory('relojes')}
          style={{
            backgroundColor: '#070a10',
            border: '1px solid rgba(212, 175, 55, 0.45)',
            borderRadius: '14px',
            height: isMobile ? '300px' : '380px',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.6)'
          }}
        >
          <img 
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=85" 
            alt="Relojería de Precisión Suiza"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div 
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(5, 7, 12, 0.95) 0%, rgba(5, 7, 12, 0.3) 50%, transparent 100%)'
            }}
          />
          <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
            <h3 
              style={{
                fontFamily: 'serif',
                fontSize: '1.25rem',
                fontWeight: 800,
                color: '#ffffff',
                margin: 0,
                lineHeight: 1.2
              }}
            >
              Relojería de<br />Precisión Suiza
            </h3>
          </div>
        </div>

        {/* Bloque 2: Oro Laminado Italiano 18K (Vertical Central) */}
        <div
          onClick={() => onSelectCategory('oro18k')}
          style={{
            backgroundColor: '#070a10',
            border: '1px solid rgba(212, 175, 55, 0.45)',
            borderRadius: '14px',
            height: isMobile ? '300px' : '380px',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.6)'
          }}
        >
          <img 
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85" 
            alt="Oro Laminado Italiano 18K"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div 
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(5, 7, 12, 0.95) 0%, rgba(5, 7, 12, 0.3) 50%, transparent 100%)'
            }}
          />
          <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
            <h3 
              style={{
                fontFamily: 'serif',
                fontSize: '1.15rem',
                fontWeight: 800,
                color: '#ffffff',
                margin: 0,
                lineHeight: 1.25
              }}
            >
              Oro<br />Laminado<br />Italiano 18K<br />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#d4af37' }}>- Calidad Inalterable</span>
            </h3>
          </div>
        </div>

        {/* Bloque 3 y 4: Horizontales Nupcial y Compromiso (Columna Derecha) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: isMobile ? 'auto' : '380px' }}>
          {/* Superior */}
          <div
            onClick={() => onSelectCategory('compromiso')}
            style={{
              flex: 1,
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              borderRadius: '14px',
              minHeight: isMobile ? '160px' : '180px',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.6)'
            }}
          >
            <img 
              src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85" 
              alt="Cadenas en Oro 18K"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(5, 7, 12, 0.95) 0%, rgba(5, 7, 12, 0.25) 60%, transparent 100%)'
              }}
            />
            <div style={{ position: 'absolute', bottom: '16px', left: '20px', right: '20px' }}>
              <h3 
                style={{
                  fontFamily: 'serif',
                  fontSize: isMobile ? '0.92rem' : '1.05rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  margin: 0,
                  lineHeight: 1.3
                }}
              >
                Colección Compromiso & Nupcial - Diamantes GIA & Esmeraldas Colombianas
              </h3>
            </div>
          </div>

          {/* Inferior */}
          <div
            onClick={() => onSelectCategory('compromiso')}
            style={{
              flex: 1,
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              borderRadius: '14px',
              minHeight: isMobile ? '160px' : '180px',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.6)'
            }}
          >
            <img 
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85" 
              alt="Colección Nupcial Esmeraldas"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(5, 7, 12, 0.95) 0%, rgba(5, 7, 12, 0.25) 60%, transparent 100%)'
              }}
            />
            <div style={{ position: 'absolute', bottom: '16px', left: '20px', right: '20px' }}>
              <h3 
                style={{
                  fontFamily: 'serif',
                  fontSize: isMobile ? '0.92rem' : '1.05rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  margin: 0,
                  lineHeight: 1.3
                }}
              >
                Colección Compromiso & Nupcial - Diamantes GIA & Esmeraldas Colombianas
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
