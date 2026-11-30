import React from 'react';
import { ArrowRight } from 'lucide-react';
import { defaultFragrancePromoBanners } from './defaultFragranceData';

export default function FragrancePromoBanners({
  banners = defaultFragrancePromoBanners,
  onOpenPromoCampaign
}) {
  const { bannerLeft, bannerRight } = banners;

  return (
    <section 
      style={{
        backgroundColor: '#FFFFFF',
        padding: '20px 16px 54px',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}
      >
        {/* BANNER 1 (IZQUIERDA): HASTA 50% OFF (FONDO OSCURO CÁLIDO & ORO) */}
        <div 
          onClick={() => onOpenPromoCampaign && onOpenPromoCampaign('ofertas-50')}
          style={{
            background: 'linear-gradient(135deg, #1C1510 0%, #2A1F18 50%, #150F0B 100%)',
            borderRadius: '18px',
            padding: '40px 32px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: '230px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
            cursor: 'pointer',
            transition: 'transform 0.25s, box-shadow 0.25s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.16)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.1)';
          }}
        >
          {/* Textos del Banner 1 */}
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '280px' }}>
            <span 
              style={{
                fontFamily: 'serif',
                fontStyle: 'italic',
                fontSize: '1.25rem',
                color: '#D1B072',
                display: 'block',
                lineHeight: 1
              }}
            >
              {bannerLeft.badge}
            </span>

            <h3 
              style={{
                fontFamily: 'serif',
                fontSize: '2.8rem',
                fontWeight: 900,
                color: '#FFFFFF',
                margin: '2px 0 6px',
                letterSpacing: '-0.02em',
                lineHeight: 1
              }}
            >
              {bannerLeft.discount}
            </h3>

            <p style={{ color: '#D1D5DB', fontSize: '0.86rem', margin: '0 0 20px', lineHeight: 1.4 }}>
              {bannerLeft.subtitle}
            </p>

            <button
              type="button"
              style={{
                background: 'transparent',
                border: '1.5px solid rgba(255, 255, 255, 0.45)',
                color: '#FFFFFF',
                borderRadius: '999px',
                padding: '9px 20px',
                fontSize: '0.78rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <span>{bannerLeft.buttonText}</span>
            </button>
          </div>

          {/* Frasco YSL / Oro a la Derecha */}
          <div 
            style={{
              position: 'relative',
              width: '180px',
              height: '190px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1
            }}
          >
            <img 
              src={bannerLeft.image} 
              alt="Fragancias en Oferta" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.4))'
              }}
            />
          </div>
        </div>

        {/* BANNER 2 (DERECHA): PERFUMES DE LUJO (FONDO CHAMPÁN SEDA & ORO) */}
        <div 
          onClick={() => onOpenPromoCampaign && onOpenPromoCampaign('lujo')}
          style={{
            background: 'linear-gradient(135deg, #FBF6EE 0%, #F5EAE0 50%, #EFE1D2 100%)',
            borderRadius: '18px',
            padding: '40px 32px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: '230px',
            boxShadow: '0 8px 24px rgba(184, 134, 11, 0.08)',
            border: '1px solid rgba(212, 175, 55, 0.2)',
            cursor: 'pointer',
            transition: 'transform 0.25s, box-shadow 0.25s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(184, 134, 11, 0.14)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(184, 134, 11, 0.08)';
          }}
        >
          {/* Textos del Banner 2 */}
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '280px' }}>
            <h3 
              style={{
                fontFamily: 'serif',
                fontSize: '2.1rem',
                fontWeight: 800,
                color: '#121417',
                margin: '0 0 6px',
                letterSpacing: '-0.01em',
                lineHeight: 1.15
              }}
            >
              {bannerRight.title}
            </h3>

            <p style={{ color: '#4B5563', fontSize: '0.88rem', margin: '0 0 20px', lineHeight: 1.4 }}>
              {bannerRight.subtitle}
            </p>

            <button
              type="button"
              style={{
                backgroundColor: '#121417',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '999px',
                padding: '11px 22px',
                fontSize: '0.78rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#C69238'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#121417'}
            >
              <span>{bannerRight.buttonText}</span>
            </button>
          </div>

          {/* Frasco Versace / Oro a la Derecha */}
          <div 
            style={{
              position: 'relative',
              width: '180px',
              height: '190px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1
            }}
          >
            <img 
              src={bannerRight.image} 
              alt="Perfumes de Lujo" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 12px 24px rgba(184, 134, 11, 0.2))'
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
