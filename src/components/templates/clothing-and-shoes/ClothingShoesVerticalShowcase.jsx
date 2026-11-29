import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Flame, Check } from 'lucide-react';

export default function ClothingShoesVerticalShowcase({
  onExploreCatalog,
  onOpenProductDetail,
  products = [],
  currency = 'COP',
  vertical1 = null,
  vertical2 = null,
  customLookbook = null
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const v1 = {
    title: vertical1?.title || "Sneakers High-Top & Siluetas Urbanas",
    tag: vertical1?.tag || "🔥 Drop Exclusivo",
    desc: vertical1?.desc || "Ediciones limitadas diseñadas para resistir el asfalto. Amortiguación reactiva y estilo contemporáneo.",
    image: vertical1?.image || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    cta: vertical1?.cta || "Explorar Calzado"
  };

  const v2 = {
    title: vertical2?.title || "Chaquetas & Capuchas 100% Algodón",
    tag: vertical2?.tag || "⚡ Streetwear Heavyweight",
    desc: vertical2?.desc || "Prendas confeccionadas con gramaje pesado para máxima estructura, caída impecable y calidez.",
    image: vertical2?.image || "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    cta: vertical2?.cta || "Ver Colección Ropa"
  };

  // Carrusel Lookbook Interactivo
  const lookbookSlides = customLookbook && customLookbook.length > 0 ? customLookbook : [
    {
      id: 1,
      title: "Outfit Urbano All-Black",
      tag: "LOOK COMPLETO #01",
      subtitle: "Hoodie Oversize Pesado 320g + Jogger Cargo Táctico + Sneakers High Pro",
      price: 369000,
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
      badge: "Tendencia #1"
    },
    {
      id: 2,
      title: "Drop Retro Vintage Street",
      tag: "EDICIÓN LIMITADA #02",
      subtitle: "Chaqueta Cuero Aviator + Camiseta Boxy Fit + Retro Leather Oxford",
      price: 420000,
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
      badge: "Exclusivo"
    },
    {
      id: 3,
      title: "Calzado Tech Performance",
      tag: "SNEAKERS DROP #03",
      subtitle: "Runner Pro Street V2 con amortiguación anatómica + Medias Streetwear",
      price: 249000,
      image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=80",
      badge: "Más Pedido"
    }
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % lookbookSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [lookbookSlides.length]);

  const currentLook = lookbookSlides[activeSlide] || lookbookSlides[0];

  return (
    <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '16px 20px 64px' }}>
      
      {/* 1. BANNERS VERTICALES EDITORIALES (2 Columnas de Alto Impacto) */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          marginBottom: '54px'
        }}
      >
        {/* Banner Vertical 1: Sneakers High-Top */}
        <div
          onClick={onExploreCatalog}
          style={{
            height: isMobile ? '380px' : '480px',
            borderRadius: '28px',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
            backgroundColor: '#090d16',
            boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
            transition: 'transform 0.3s, box-shadow 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 20px 45px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.12)';
          }}
        >
          <img
            src={v1.image}
            alt={v1.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div 
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(9, 13, 22, 0.95) 0%, rgba(9, 13, 22, 0.4) 50%, rgba(9, 13, 22, 0.1) 100%)'
            }}
          />

          <div 
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: isMobile ? '24px 20px' : '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            <span 
              style={{
                alignSelf: 'flex-start',
                backgroundColor: '#e11d48',
                color: '#ffffff',
                fontSize: '0.7rem',
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                padding: '4px 10px',
                borderRadius: '8px'
              }}
            >
              {v1.tag}
            </span>
            <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.8rem', fontWeight: 900, color: '#ffffff', margin: 0, lineHeight: 1.15 }}>
              {v1.title}
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#cbd5e1', margin: 0, lineHeight: 1.5, display: isMobile ? '-webkit-box' : 'block', WebkitLineClamp: isMobile ? 2 : 'none', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {v1.desc}
            </p>
            <div style={{ paddingTop: '8px' }}>
              <span 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#ffffff',
                  color: '#090d16',
                  fontWeight: 900,
                  fontSize: '0.82rem',
                  padding: '10px 20px',
                  borderRadius: '12px',
                  boxShadow: '0 4px 14px rgba(255,255,255,0.2)'
                }}
              >
                <span>{v1.cta}</span>
                <ArrowRight size={15} />
              </span>
            </div>
          </div>
        </div>

        {/* Banner Vertical 2: Streetwear Jackets & Hoodies */}
        <div
          onClick={onExploreCatalog}
          style={{
            height: isMobile ? '380px' : '480px',
            borderRadius: '28px',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
            backgroundColor: '#090d16',
            boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
            transition: 'transform 0.3s, box-shadow 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 20px 45px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.12)';
          }}
        >
          <img
            src={v2.image}
            alt={v2.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div 
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(9, 13, 22, 0.95) 0%, rgba(9, 13, 22, 0.4) 50%, rgba(9, 13, 22, 0.1) 100%)'
            }}
          />

          <div 
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: isMobile ? '24px 20px' : '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            <span 
              style={{
                alignSelf: 'flex-start',
                backgroundColor: '#3b82f6',
                color: '#ffffff',
                fontSize: '0.7rem',
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                padding: '4px 10px',
                borderRadius: '8px'
              }}
            >
              {v2.tag}
            </span>
            <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.8rem', fontWeight: 900, color: '#ffffff', margin: 0, lineHeight: 1.15 }}>
              {v2.title}
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#cbd5e1', margin: 0, lineHeight: 1.5, display: isMobile ? '-webkit-box' : 'block', WebkitLineClamp: isMobile ? 2 : 'none', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {v2.desc}
            </p>
            <div style={{ paddingTop: '8px' }}>
              <span 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#ffffff',
                  color: '#090d16',
                  fontWeight: 900,
                  fontSize: '0.82rem',
                  padding: '10px 20px',
                  borderRadius: '12px',
                  boxShadow: '0 4px 14px rgba(255,255,255,0.2)'
                }}
              >
                <span>{v2.cta}</span>
                <ArrowRight size={15} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. CARRUSEL LOOKBOOK INTERACTIVO ("Lookbook & Tendencias de Temporada") */}
      <div 
        style={{
          borderRadius: '32px',
          backgroundColor: '#0b1329',
          color: '#ffffff',
          overflow: 'hidden',
          position: 'relative',
          boxShadow: '0 20px 50px rgba(11, 19, 41, 0.25)',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            alignItems: 'center'
          }}
        >
          {/* Lado Izquierdo: Textos y Promoción */}
          <div style={{ padding: '48px 36px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span 
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  color: '#38bdf8',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase'
                }}
              >
                {currentLook.tag}
              </span>
              <span 
                style={{
                  backgroundColor: '#e11d48',
                  color: '#ffffff',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  fontSize: '0.7rem',
                  fontWeight: 900
                }}
              >
                {currentLook.badge}
              </span>
            </div>

            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#ffffff', margin: 0, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              {currentLook.title}
            </h2>

            <p style={{ fontSize: '0.9rem', color: '#94a3b8', margin: 0, lineHeight: 1.6 }}>
              {currentLook.subtitle}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingTop: '8px' }}>
              <div>
                <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: '#64748b', display: 'block', fontWeight: 800 }}>
                  Precio Sugerido Combo:
                </span>
                <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#38bdf8' }}>
                  ${currentLook.price.toLocaleString('es-CO')} COP
                </span>
              </div>

              <button
                type="button"
                onClick={onExploreCatalog}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#ffffff',
                  color: '#090d16',
                  borderRadius: '14px',
                  border: 'none',
                  fontWeight: 900,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 15px rgba(255,255,255,0.25)',
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <span>Armar Mi Look</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Controles del Carrusel */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '16px' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                {lookbookSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    style={{
                      width: activeSlide === idx ? '26px' : '8px',
                      height: '8px',
                      borderRadius: '999px',
                      backgroundColor: activeSlide === idx ? '#38bdf8' : 'rgba(255, 255, 255, 0.25)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}
                    title={`Slide ${idx + 1}`}
                  />
                ))}
              </div>

              <div style={{ display: 'flex', gap: '6px', marginLeft: 'auto' }}>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev - 1 + lookbookSlides.length) % lookbookSlides.length)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: '#ffffff',
                    border: 'none',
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
                  onClick={() => setActiveSlide((prev) => (prev + 1) % lookbookSlides.length)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: '#ffffff',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Lado Derecho: Imagen del Lookbook */}
          <div style={{ height: '420px', position: 'relative', overflow: 'hidden' }}>
            <img
              src={currentLook.image}
              alt={currentLook.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'opacity 0.4s ease-in-out'
              }}
            />
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, rgba(11, 19, 41, 0.8) 0%, transparent 60%)'
              }}
            />
          </div>
        </div>
      </div>

    </section>
  );
}
