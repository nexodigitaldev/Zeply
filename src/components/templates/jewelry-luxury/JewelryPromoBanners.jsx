import React, { useState, useEffect } from 'react';

export default function JewelryPromoBanners({ onOpenPromoCampaign }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 850);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const promos = [
    {
      id: "rings",
      badge: "2x1",
      title: "Anillos y\nSolitarios",
      category: "compromiso",
      imgLeft: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=400&q=85",
      imgRight: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=85"
    },
    {
      id: "watches",
      badge: "-40%",
      title: "Liquidación\nRelojería",
      category: "relojes",
      imgLeft: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=400&q=85",
      imgRight: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=85"
    },
    {
      id: "chains",
      badge: "Combos",
      title: "Dúo Cadena\n+ Pulsera",
      category: "oro18k",
      imgLeft: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=85",
      imgRight: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=400&q=85"
    }
  ];

  const imgSize = isMobile ? '76px' : '94px';

  return (
    <section 
      style={{
        backgroundColor: '#05070c',
        padding: isMobile ? '20px 14px 28px' : '28px 16px 36px'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: isMobile ? '16px' : '20px'
        }}
      >
        {promos.map((promo) => (
          <div
            key={promo.id}
            onClick={() => onOpenPromoCampaign(promo.category)}
            style={{
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.5)',
              borderRadius: '14px',
              padding: isMobile ? '14px 16px' : '18px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              minHeight: isMobile ? '110px' : '135px',
              cursor: 'pointer',
              overflow: 'hidden',
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.75)',
              transition: 'all 0.2s ease',
              position: 'relative'
            }}
          >
            {/* Imagen Izquierda (Más grande y con fondo oscuro elegante) */}
            <div 
              style={{ 
                width: imgSize, 
                height: imgSize, 
                borderRadius: '10px', 
                overflow: 'hidden',
                flexShrink: 0,
                border: '1.5px solid rgba(212, 175, 55, 0.45)',
                backgroundColor: '#0a0e17',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.6)'
              }}
            >
              <img 
                src={promo.imgLeft} 
                alt={promo.title} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover', 
                  display: 'block',
                  filter: 'contrast(1.05)'
                }} 
              />
            </div>

            {/* Texto Central */}
            <div style={{ textAlign: 'center', padding: '0 10px', flex: 1 }}>
              <span 
                style={{ 
                  display: 'block',
                  color: '#d4af37', 
                  fontSize: isMobile ? '1.25rem' : '1.45rem', 
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  lineHeight: 1.1,
                  textShadow: '0 2px 10px rgba(212, 175, 55, 0.25)'
                }}
              >
                {promo.badge}
              </span>
              <h3 
                style={{ 
                  fontFamily: 'serif',
                  color: '#ffffff', 
                  fontSize: isMobile ? '0.94rem' : '1.05rem', 
                  fontWeight: 700,
                  lineHeight: 1.25,
                  margin: '6px 0 0',
                  whiteSpace: 'pre-line'
                }}
              >
                {promo.title}
              </h3>
            </div>

            {/* Imagen Derecha (Más grande y con fondo oscuro elegante) */}
            <div 
              style={{ 
                width: imgSize, 
                height: imgSize, 
                borderRadius: '10px', 
                overflow: 'hidden',
                flexShrink: 0,
                border: '1.5px solid rgba(212, 175, 55, 0.45)',
                backgroundColor: '#0a0e17',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.6)'
              }}
            >
              <img 
                src={promo.imgRight} 
                alt={promo.title} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover', 
                  display: 'block',
                  filter: 'contrast(1.05)'
                }} 
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
