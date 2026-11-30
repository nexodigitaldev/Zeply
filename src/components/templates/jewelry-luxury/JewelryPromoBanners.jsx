import React from 'react';

export default function JewelryPromoBanners({ onOpenPromoCampaign }) {
  return (
    <section 
      style={{
        backgroundColor: '#05070c',
        padding: '24px 16px 36px'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '18px'
        }}
      >
        {/* Banner 1: 2x1 Anillos y Solitarios */}
        <div
          onClick={() => onOpenPromoCampaign('2x1')}
          style={{
            backgroundColor: '#070a10',
            border: '1px solid rgba(212, 175, 55, 0.45)',
            borderRadius: '10px',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '120px',
            cursor: 'pointer',
            overflow: 'hidden'
          }}
        >
          <img 
            src="/assets/jewelry/promo-rings.jpg" 
            alt="2x1 Anillos y Solitarios"
            style={{ width: '100%', maxHeight: '110px', objectFit: 'contain', display: 'block' }}
          />
        </div>

        {/* Banner 2: -40% Liquidación Relojería */}
        <div
          onClick={() => onOpenPromoCampaign('relojes')}
          style={{
            backgroundColor: '#070a10',
            border: '1px solid rgba(212, 175, 55, 0.45)',
            borderRadius: '10px',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '120px',
            cursor: 'pointer',
            overflow: 'hidden'
          }}
        >
          <img 
            src="/assets/jewelry/promo-watches.jpg" 
            alt="-40% Liquidación Relojería"
            style={{ width: '100%', maxHeight: '110px', objectFit: 'contain', display: 'block' }}
          />
        </div>

        {/* Banner 3: Combos Dúo Cadena + Pulsera */}
        <div
          onClick={() => onOpenPromoCampaign('combos')}
          style={{
            backgroundColor: '#070a10',
            border: '1px solid rgba(212, 175, 55, 0.45)',
            borderRadius: '10px',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '120px',
            cursor: 'pointer',
            overflow: 'hidden'
          }}
        >
          <img 
            src="/assets/jewelry/promo-chains.jpg" 
            alt="Combos Dúo Cadena + Pulsera"
            style={{ width: '100%', maxHeight: '110px', objectFit: 'contain', display: 'block' }}
          />
        </div>
      </div>
    </section>
  );
}
