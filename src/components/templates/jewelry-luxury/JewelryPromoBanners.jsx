import React from 'react';
import { Sparkles, ArrowRight, Gem } from 'lucide-react';
import { defaultJewelryBanners } from './defaultJewelryData';

export default function JewelryPromoBanners({
  customBanners = null,
  onOpenPromoCampaign
}) {
  const banners = customBanners && customBanners.length === 3 
    ? customBanners 
    : defaultJewelryBanners;

  return (
    <section 
      style={{
        backgroundColor: '#090d16',
        padding: '36px 16px 24px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px'
        }}
      >
        {banners.map((item, idx) => (
          <div
            key={item.id || idx}
            onClick={() => onOpenPromoCampaign(item.tag || 'promo')}
            style={{
              position: 'relative',
              borderRadius: '20px',
              padding: '28px 24px',
              background: item.bgGradient || 'linear-gradient(135deg, #131b2e 0%, #1e293b 100%)',
              border: `1.5px solid ${item.borderColor || '#d4af37'}`,
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '190px',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
          >
            <div>
              {/* Badge */}
              <div 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(0, 0, 0, 0.4)',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                  color: item.borderColor || '#d4af37',
                  marginBottom: '12px'
                }}
              >
                <Sparkles size={12} />
                <span>{item.badge}</span>
              </div>

              {/* Título */}
              <h3 
                style={{
                  fontFamily: 'serif',
                  fontSize: '1.35rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  margin: '0 0 8px',
                  lineHeight: 1.2
                }}
              >
                {item.title}
              </h3>

              {/* Descripción */}
              <p 
                style={{
                  fontSize: '0.84rem',
                  color: '#cbd5e1',
                  margin: 0,
                  lineHeight: 1.5
                }}
              >
                {item.desc}
              </p>
            </div>

            {/* Botón CTA */}
            <div style={{ paddingTop: '16px' }}>
              <div 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#ffffff',
                  color: '#090d16',
                  padding: '10px 18px',
                  borderRadius: '10px',
                  fontSize: '0.8rem',
                  fontWeight: 900,
                  letterSpacing: '0.02em',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
                }}
              >
                <span>{item.cta || 'Explorar Oferta ➔'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
