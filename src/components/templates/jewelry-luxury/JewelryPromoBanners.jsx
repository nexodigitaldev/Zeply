import React from 'react';

export default function JewelryPromoBanners({ onOpenPromoCampaign }) {
  const promos = [
    {
      id: "rings",
      badge: "2x1",
      title: "Anillos y\nSolitarios",
      category: "compromiso",
      imgLeft: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=300&q=80",
      imgRight: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "watches",
      badge: "-40%",
      title: "Liquidación\nRelojería",
      category: "relojes",
      imgLeft: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=300&q=80",
      imgRight: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "chains",
      badge: "Combos",
      title: "Dúo Cadena\n+ Pulsera",
      category: "oro18k",
      imgLeft: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80",
      imgRight: "https://images.unsplash.com/photo-1611591475879-da60a37392c0?auto=format&fit=crop&w=300&q=80"
    }
  ];

  return (
    <section 
      style={{
        backgroundColor: '#05070c',
        padding: '28px 16px 36px'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '20px'
        }}
      >
        {promos.map((promo) => (
          <div
            key={promo.id}
            onClick={() => onOpenPromoCampaign(promo.category)}
            style={{
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              borderRadius: '12px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              minHeight: '120px',
              cursor: 'pointer',
              overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
              transition: 'border-color 0.2s, transform 0.2s'
            }}
          >
            {/* Imagen Izquierda */}
            <div 
              style={{ 
                width: '68px', 
                height: '68px', 
                borderRadius: '8px', 
                overflow: 'hidden',
                flexShrink: 0,
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              <img 
                src={promo.imgLeft} 
                alt="" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>

            {/* Texto Central */}
            <div style={{ textAlign: 'center', padding: '0 12px' }}>
              <span 
                style={{ 
                  display: 'block',
                  color: '#d4af37', 
                  fontSize: '1.25rem', 
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  lineHeight: 1.1
                }}
              >
                {promo.badge}
              </span>
              <h3 
                style={{ 
                  fontFamily: 'serif',
                  color: '#ffffff', 
                  fontSize: '0.96rem', 
                  fontWeight: 700,
                  lineHeight: 1.25,
                  margin: '4px 0 0',
                  whiteSpace: 'pre-line'
                }}
              >
                {promo.title}
              </h3>
            </div>

            {/* Imagen Derecha */}
            <div 
              style={{ 
                width: '68px', 
                height: '68px', 
                borderRadius: '8px', 
                overflow: 'hidden',
                flexShrink: 0,
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              <img 
                src={promo.imgRight} 
                alt="" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
