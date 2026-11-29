import React, { useState, useEffect } from 'react';
import { ArrowRight, Flame, ShieldCheck, Truck, RefreshCw, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatCurrency } from './defaultClothingShoesData';

export default function ClothingShoesHero({
  onExploreCatalog,
  onOpenPromoCampaign,
  onOpenProductDetail,
  featuredProduct,
  currency = 'COP',
  title = "Calzado Ergonómico y Moda Urbana Sin Límites.",
  subtitle = "Descubre sneakers de alto rendimiento y prendas streetwear fabricadas con tejidos pesados de máxima durabilidad. Tallas exactas, entrega rápida y pago 100% seguro.",
  ctaExplore = "Explorar Todo el Catálogo",
  ctaPromo = "Aprovechar 2x1 en Calzado",
  customImages = null
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const displayProduct = featuredProduct || {
    id: "runner-pro-street",
    title: "Runner Pro Street V2 (Sneakers)",
    price: 249000,
    comparePrice: 350000,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80"
    ]
  };

  const heroImages = (customImages && customImages.length > 0)
    ? customImages
    : (displayProduct.images && displayProduct.images.length > 0
        ? displayProduct.images
        : [
            displayProduct.image,
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80"
          ]);

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const interval = setInterval(() => {
      setActiveImageIdx((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section 
      style={{
        position: 'relative',
        background: 'linear-gradient(135deg, #090d16 0%, #111827 50%, #030712 100%)',
        color: '#ffffff',
        overflow: 'hidden',
        padding: '56px 20px 60px'
      }}
    >
      {/* Luces sutiles de fondo */}
      <div 
        style={{
          position: 'absolute',
          top: '-100px',
          right: '-100px',
          width: '380px',
          height: '380px',
          borderRadius: '50%',
          backgroundColor: 'rgba(245, 158, 11, 0.08)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }} 
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '-100px',
          left: '-100px',
          width: '380px',
          height: '380px',
          borderRadius: '50%',
          backgroundColor: 'rgba(225, 29, 72, 0.08)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }} 
      />

      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '48px',
          alignItems: 'center'
        }}
      >
        
        {/* Columna Izquierda: Textos y Acciones */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '999px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              color: '#fde047',
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              width: 'fit-content'
            }}
          >
            <Flame size={14} className="text-amber-400" />
            <span>Colección Oficial 2025/2026</span>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.4)' }} />
            <span>Edición Limitada</span>
          </div>

          <h1 
            style={{
              fontSize: isMobile ? '1.75rem' : 'clamp(2.4rem, 5vw, 3.6rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              color: '#ffffff',
              margin: 0
            }}
          >
            {title}
          </h1>

          <p 
            style={{
              fontSize: isMobile ? '0.88rem' : '1.05rem',
              color: '#cbd5e1',
              lineHeight: 1.5,
              maxWidth: '560px',
              margin: 0,
              fontWeight: 400,
              display: isMobile ? '-webkit-box' : 'block',
              WebkitLineClamp: isMobile ? 3 : 'none',
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {subtitle}
          </p>

          <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'stretch', gap: '12px', paddingTop: '4px' }}>
            <button
              type="button"
              onClick={onExploreCatalog}
              style={{
                padding: isMobile ? '14px 20px' : '16px 30px',
                backgroundColor: '#ffffff',
                color: '#090d16',
                borderRadius: '14px',
                fontWeight: 900,
                fontSize: '0.92rem',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 10px 25px rgba(255, 255, 255, 0.18)',
                transition: 'transform 0.2s, background-color 0.2s'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <span>{ctaExplore}</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => onOpenPromoCampaign('2x1')}
              style={{
                padding: isMobile ? '14px 20px' : '16px 26px',
                backgroundColor: '#e11d48',
                color: '#ffffff',
                borderRadius: '14px',
                fontWeight: 800,
                fontSize: '0.92rem',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 10px 25px rgba(225, 29, 72, 0.35)',
                transition: 'transform 0.2s, background-color 0.2s'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#be123c'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#e11d48'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <Flame size={18} className="fill-white" />
              <span>{ctaPromo}</span>
              <span style={{ fontSize: '0.62rem', backgroundColor: '#881337', padding: '2px 6px', borderRadius: '4px', fontWeight: 900 }}>
                HOT
              </span>
            </button>
          </div>

          {/* Badges de Garantía */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              paddingTop: '24px',
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              maxWidth: '520px'
            }}
          >
            <div>
              <p style={{ fontWeight: 800, fontSize: '0.92rem', color: '#ffffff', margin: 0 }}>48 Horas</p>
              <p style={{ fontSize: '0.76rem', color: '#94a3b8', margin: '2px 0 0' }}>Envíos asegurados</p>
            </div>
            <div>
              <p style={{ fontWeight: 800, fontSize: '0.92rem', color: '#ffffff', margin: 0 }}>Cambio Gratis</p>
              <p style={{ fontSize: '0.76rem', color: '#94a3b8', margin: '2px 0 0' }}>Garantía de calce</p>
            </div>
            <div>
              <p style={{ fontWeight: 800, fontSize: '0.92rem', color: '#ffffff', margin: 0 }}>Pago Seguro</p>
              <p style={{ fontSize: '0.76rem', color: '#94a3b8', margin: '2px 0 0' }}>Contra Entrega / Online</p>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Tarjeta Visual de Producto Estrella con Carrusel de Imágenes */}
        <div style={{ position: 'relative' }}>
          <div 
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: '28px',
              padding: '14px',
              boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
              backdropFilter: 'blur(20px)'
            }}
          >
            <div 
              style={{
                height: '380px',
                borderRadius: '20px',
                overflow: 'hidden',
                position: 'relative',
                backgroundColor: '#18181b'
              }}
            >
              {/* Imagen del Carrusel con Transición Suave */}
              <img
                key={heroImages[activeImageIdx]}
                src={heroImages[activeImageIdx]}
                alt={displayProduct.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  display: 'block',
                  transition: 'opacity 0.4s ease-in-out'
                }}
              />
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)'
                }} 
              />
              
              {/* Badge sutil de descuento */}
              <div 
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  backgroundColor: '#e11d48',
                  color: '#ffffff',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  padding: '5px 10px',
                  borderRadius: '6px',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                }}
              >
                -35% OFERTA FLASH
              </div>

              {/* Controles del Carrusel (Flechas y Puntos) */}
              {heroImages.length > 1 && (
                <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', alignItems: 'center', gap: '6px', zIndex: 10 }}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIdx((prev) => (prev - 1 + heroImages.length) % heroImages.length);
                    }}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(0,0,0,0.5)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIdx((prev) => (prev + 1) % heroImages.length);
                    }}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(0,0,0,0.5)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}

              {/* Barra inferior del Producto Estrella */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px',
                  right: '16px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  color: '#ffffff',
                  zIndex: 10
                }}
              >
                <div>
                  <span style={{ fontSize: '0.72rem', color: '#fde047', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Más Vendido
                  </span>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 900, margin: '2px 0 0' }}>
                    {displayProduct.title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '4px' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>
                      {formatCurrency(displayProduct.price, currency)}
                    </span>
                    {displayProduct.comparePrice && (
                      <span style={{ fontSize: '0.8rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                        {formatCurrency(displayProduct.comparePrice, currency)}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProductDetail(displayProduct)}
                  style={{
                    padding: '10px 18px',
                    backgroundColor: '#ffffff',
                    color: '#0f172a',
                    fontSize: '0.82rem',
                    fontWeight: 900,
                    borderRadius: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
                >
                  Ver Modelo
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
