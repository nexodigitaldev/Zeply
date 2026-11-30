import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Shield, ArrowRight } from 'lucide-react';
import { formatCurrency } from './defaultJewelryData';

export default function JewelryHero({
  title = "Piezas Eternas en Oro 18K & Relojería Exclusiva.",
  subtitle = "Descubre orfebrería de alta gama forjada a mano con oro laminado 18K de calidad inalterable y cronógrafos suizos de máxima precisión. Envío asegurado y garantía de por vida.",
  ctaExplore = "Explorar Colección",
  ctaPromo = "Aprovechar 2x1 en Anillos",
  customImages = null,
  onExploreCatalog,
  onOpenPromoCampaign,
  onOpenProductDetail,
  featuredProduct,
  currency = 'COP'
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const heroImages = (customImages && customImages.length > 0)
    ? customImages
    : [
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80"
      ];

  // Cambio automático del carrusel cada 5 segundos
  useEffect(() => {
    if (heroImages.length <= 1) return;
    const interval = setInterval(() => {
      setActiveImageIdx((prev) => (prev + 1) % heroImages.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const displayProduct = featuredProduct || {
    id: "anillo-solitario-corona-18k",
    title: "Anillo Solitario Corona Real 18K",
    price: 249000,
    comparePrice: 380000,
    purity: "Oro 18K Certificado"
  };

  return (
    <section 
      style={{
        position: 'relative',
        backgroundColor: '#090d16',
        backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(212, 175, 55, 0.08) 0%, transparent 40%)',
        overflow: 'hidden',
        padding: isMobile ? '36px 16px 48px' : '64px 24px 80px',
        borderBottom: '1px solid rgba(212, 175, 55, 0.15)'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.15fr 0.85fr',
          gap: isMobile ? '36px' : '48px',
          alignItems: 'center'
        }}
      >
        {/* Columna Izquierda: Información de Campaña y Botones */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '16px' : '22px' }}>
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '999px',
              backgroundColor: 'rgba(212, 175, 55, 0.12)',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              color: '#d4af37',
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              width: 'fit-content'
            }}
          >
            <Sparkles size={14} color="#d4af37" />
            <span>Colección Oficial 2026 • Alta Orfebrería</span>
          </div>

          <h1 
            style={{
              fontFamily: 'serif',
              fontSize: isMobile ? '2.1rem' : '3.6rem',
              fontWeight: 900,
              lineHeight: 1.12,
              color: '#ffffff',
              letterSpacing: '-0.02em',
              margin: 0
            }}
          >
            {title}
          </h1>

          <p 
            style={{
              fontSize: isMobile ? '0.92rem' : '1.08rem',
              lineHeight: 1.6,
              color: '#cbd5e1',
              margin: 0,
              maxWidth: '560px'
            }}
          >
            {subtitle}
          </p>

          {/* Botones de Acción */}
          <div 
            style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              alignItems: 'stretch',
              gap: '14px',
              paddingTop: '6px'
            }}
          >
            <button
              type="button"
              onClick={onExploreCatalog}
              style={{
                padding: isMobile ? '14px 20px' : '16px 28px',
                background: 'linear-gradient(135deg, #d4af37 0%, #f3e5ab 50%, #aa7c11 100%)',
                color: '#090d16',
                borderRadius: '12px',
                fontWeight: 900,
                fontSize: '0.92rem',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 16px rgba(212, 175, 55, 0.35)',
                transition: 'transform 0.15s ease'
              }}
            >
              <span>{ctaExplore}</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={onOpenPromoCampaign}
              style={{
                padding: isMobile ? '14px 20px' : '16px 28px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1.5px solid rgba(212, 175, 55, 0.4)',
                color: '#ffffff',
                borderRadius: '12px',
                fontWeight: 800,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Sparkles size={16} color="#d4af37" />
              <span>{ctaPromo}</span>
            </button>
          </div>

          {/* Franja de micro-beneficios */}
          <div 
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: isMobile ? '14px' : '24px',
              paddingTop: '12px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: '0.78rem',
              color: '#94a3b8'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Shield size={15} color="#d4af37" />
              <span>Oro Laminado 18K Inalterable</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={15} color="#d4af37" />
              <span>Garantía de Por Vida</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#10b981', fontWeight: 900 }}>✓</span>
              <span>Envío Asegurado Nacional</span>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Carrusel Fotográfico Macro */}
        <div style={{ position: 'relative', width: '100%' }}>
          <div 
            onClick={() => onOpenProductDetail && onOpenProductDetail(displayProduct)}
            style={{
              position: 'relative',
              width: '100%',
              height: isMobile ? '340px' : '460px',
              borderRadius: '24px',
              overflow: 'hidden',
              border: '2px solid rgba(212, 175, 55, 0.35)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
              cursor: 'pointer'
            }}
          >
            <img 
              src={heroImages[activeImageIdx]} 
              alt={displayProduct.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                display: 'block',
                transition: 'opacity 0.4s ease'
              }}
            />

            {/* Gradiente de fondo para contraste */}
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(9, 13, 22, 0.95) 0%, rgba(9, 13, 22, 0.2) 50%, transparent 100%)'
              }}
            />

            {/* Badge de Oferta Flash */}
            <div 
              style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                backgroundColor: 'rgba(239, 68, 68, 0.95)',
                color: '#ffffff',
                fontSize: '0.72rem',
                fontWeight: 900,
                letterSpacing: '0.06em',
                padding: '6px 12px',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(239, 68, 68, 0.4)'
              }}
            >
              -35% OFERTA EXCLUSIVA
            </div>

            {/* Controles del Carrusel (Flechas) */}
            {heroImages.length > 1 && (
              <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '8px', zIndex: 10 }}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIdx((prev) => (prev - 1 + heroImages.length) % heroImages.length);
                  }}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(9, 13, 22, 0.7)',
                    border: '1px solid rgba(212, 175, 55, 0.4)',
                    color: '#d4af37',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIdx((prev) => (prev + 1) % heroImages.length);
                  }}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(9, 13, 22, 0.7)',
                    border: '1px solid rgba(212, 175, 55, 0.4)',
                    color: '#d4af37',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}

            {/* Tarjeta Flotante Inferior de Producto */}
            <div 
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: isMobile ? '16px' : '22px',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                color: '#ffffff',
                zIndex: 10
              }}
            >
              <div>
                <span style={{ fontSize: '0.72rem', color: '#d4af37', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {displayProduct.purity || 'Oro 18K'}
                </span>
                <h3 style={{ fontSize: isMobile ? '1.05rem' : '1.25rem', fontWeight: 900, margin: '4px 0 6px', fontFamily: 'serif' }}>
                  {displayProduct.title}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: isMobile ? '1.15rem' : '1.35rem', fontWeight: 900, color: '#f3e5ab' }}>
                    {formatCurrency(displayProduct.price, currency)}
                  </span>
                  {displayProduct.comparePrice && (
                    <span style={{ fontSize: '0.85rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                      {formatCurrency(displayProduct.comparePrice, currency)}
                    </span>
                  )}
                </div>
              </div>

              <div 
                style={{
                  padding: '8px 16px',
                  backgroundColor: 'rgba(212, 175, 55, 0.2)',
                  border: '1px solid #d4af37',
                  borderRadius: '10px',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  whiteSpace: 'nowrap'
                }}
              >
                Ver Joya ➔
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
