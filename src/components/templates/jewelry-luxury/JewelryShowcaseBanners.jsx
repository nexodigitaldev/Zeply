import React from 'react';

export default function JewelryShowcaseBanners({ onSelectCategory }) {
  return (
    <section 
      style={{
        backgroundColor: '#05070c',
        padding: '10px 16px 40px'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px'
        }}
      >
        {/* Bloque 1: Relojería de Precisión Suiza */}
        <div
          onClick={() => onSelectCategory('relojes')}
          style={{
            backgroundColor: '#070a10',
            border: '1px solid rgba(212, 175, 55, 0.45)',
            borderRadius: '10px',
            overflow: 'hidden',
            cursor: 'pointer',
            height: '340px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img 
            src="/assets/jewelry/showcase-watch.jpg" 
            alt="Relojería de Precisión Suiza"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Bloque 2: Oro Laminado Italiano 18K */}
        <div
          onClick={() => onSelectCategory('cadenas')}
          style={{
            backgroundColor: '#070a10',
            border: '1px solid rgba(212, 175, 55, 0.45)',
            borderRadius: '10px',
            overflow: 'hidden',
            cursor: 'pointer',
            height: '340px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img 
            src="/assets/jewelry/showcase-chain.jpg" 
            alt="Oro Laminado Italiano 18K"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Bloque 3 y 4: Dos Banners Horizontales Apilados */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '340px' }}>
          <div
            onClick={() => onSelectCategory('cadenas')}
            style={{
              flex: 1,
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              borderRadius: '10px',
              overflow: 'hidden',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img 
              src="/assets/jewelry/showcase-chains-horizontal.jpg" 
              alt="Colección Compromiso & Nupcial - Cadenas"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>

          <div
            onClick={() => onSelectCategory('anillos')}
            style={{
              flex: 1,
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              borderRadius: '10px',
              overflow: 'hidden',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img 
              src="/assets/jewelry/showcase-rings-horizontal.jpg" 
              alt="Colección Compromiso & Nupcial - Anillos"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
