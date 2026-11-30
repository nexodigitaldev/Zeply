import React from 'react';
import { ArrowRight, Sparkles, Watch, Shield } from 'lucide-react';
import { defaultJewelryShowcase } from './defaultJewelryData';

export default function JewelryShowcaseBanners({
  vertical1 = null,
  vertical2 = null,
  horizontalLookbook = null,
  onSelectCategory
}) {
  const v1 = vertical1 || defaultJewelryShowcase.vertical1;
  const v2 = vertical2 || defaultJewelryShowcase.vertical2;
  const lookbook = horizontalLookbook || defaultJewelryShowcase.horizontalLookbook;

  return (
    <section 
      style={{
        backgroundColor: '#090d16',
        padding: '54px 16px 40px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Cabecera de Sección */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <span 
            style={{ 
              color: '#d4af37', 
              fontSize: '0.75rem', 
              fontWeight: 800, 
              letterSpacing: '0.12em', 
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '6px'
            }}
          >
            Colecciones Exclusivas de Temporada
          </span>
          <h2 
            style={{ 
              fontFamily: 'serif',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', 
              fontWeight: 900, 
              color: '#ffffff', 
              margin: 0 
            }}
          >
            Especialidades de la Casa
          </h2>
        </div>

        {/* 1. Fila de Banners Verticales */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
            marginBottom: '28px'
          }}
        >
          {/* Vertical 1: Relojería */}
          <div
            onClick={() => onSelectCategory(v1.category || 'relojes')}
            style={{
              position: 'relative',
              height: '380px',
              borderRadius: '24px',
              overflow: 'hidden',
              cursor: 'pointer',
              border: '1.5px solid rgba(212, 175, 55, 0.3)',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)'
            }}
          >
            <img 
              src={v1.image} 
              alt={v1.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(9, 13, 22, 0.95) 0%, rgba(9, 13, 22, 0.4) 60%, transparent 100%)',
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                color: '#ffffff'
              }}
            >
              <span style={{ fontSize: '0.72rem', color: '#d4af37', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {v1.tag}
              </span>
              <h3 style={{ fontFamily: 'serif', fontSize: '1.55rem', fontWeight: 900, margin: '6px 0 8px' }}>
                {v1.title}
              </h3>
              <p style={{ fontSize: '0.86rem', color: '#cbd5e1', margin: '0 0 16px', lineHeight: 1.5, maxWidth: '420px' }}>
                {v1.desc}
              </p>
              <div 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#d4af37',
                  fontWeight: 900,
                  fontSize: '0.85rem'
                }}
              >
                <span>{v1.cta}</span>
              </div>
            </div>
          </div>

          {/* Vertical 2: Oro Laminado Italiano */}
          <div
            onClick={() => onSelectCategory(v2.category || 'cadenas')}
            style={{
              position: 'relative',
              height: '380px',
              borderRadius: '24px',
              overflow: 'hidden',
              cursor: 'pointer',
              border: '1.5px solid rgba(212, 175, 55, 0.3)',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)'
            }}
          >
            <img 
              src={v2.image} 
              alt={v2.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(9, 13, 22, 0.95) 0%, rgba(9, 13, 22, 0.4) 60%, transparent 100%)',
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                color: '#ffffff'
              }}
            >
              <span style={{ fontSize: '0.72rem', color: '#d4af37', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {v2.tag}
              </span>
              <h3 style={{ fontFamily: 'serif', fontSize: '1.55rem', fontWeight: 900, margin: '6px 0 8px' }}>
                {v2.title}
              </h3>
              <p style={{ fontSize: '0.86rem', color: '#cbd5e1', margin: '0 0 16px', lineHeight: 1.5, maxWidth: '420px' }}>
                {v2.desc}
              </p>
              <div 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#d4af37',
                  fontWeight: 900,
                  fontSize: '0.85rem'
                }}
              >
                <span>{v2.cta}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Banner Horizontal Panorámico (Lookbook) */}
        <div
          onClick={() => onSelectCategory(lookbook.category || 'anillos')}
          style={{
            position: 'relative',
            borderRadius: '24px',
            overflow: 'hidden',
            cursor: 'pointer',
            border: '2px solid rgba(212, 175, 55, 0.4)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
            minHeight: '260px',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <img 
            src={lookbook.image} 
            alt={lookbook.title}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div 
            style={{
              position: 'relative',
              zIndex: 10,
              width: '100%',
              background: 'linear-gradient(90deg, rgba(9, 13, 22, 0.95) 0%, rgba(9, 13, 22, 0.8) 50%, rgba(9, 13, 22, 0.3) 100%)',
              padding: '40px 32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              color: '#ffffff'
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <span 
                style={{ 
                  backgroundColor: 'rgba(212, 175, 55, 0.2)', 
                  border: '1px solid #d4af37', 
                  color: '#f3e5ab', 
                  padding: '4px 12px', 
                  borderRadius: '6px', 
                  fontSize: '0.72rem', 
                  fontWeight: 900, 
                  letterSpacing: '0.08em', 
                  textTransform: 'uppercase',
                  display: 'inline-block',
                  marginBottom: '10px'
                }}
              >
                {lookbook.tag}
              </span>
              <h3 
                style={{ 
                  fontFamily: 'serif',
                  fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', 
                  fontWeight: 900, 
                  margin: '4px 0 10px',
                  color: '#ffffff'
                }}
              >
                {lookbook.title}
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: 1.6, margin: '0 0 20px' }}>
                {lookbook.desc}
              </p>
              <div 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  background: 'linear-gradient(135deg, #d4af37 0%, #f3e5ab 50%, #aa7c11 100%)',
                  color: '#090d16',
                  borderRadius: '10px',
                  fontWeight: 900,
                  fontSize: '0.85rem'
                }}
              >
                <span>{lookbook.cta}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
