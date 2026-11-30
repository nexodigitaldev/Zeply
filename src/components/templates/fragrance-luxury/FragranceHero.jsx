import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { defaultFragranceHeroSlides } from './defaultFragranceData';

export default function FragranceHero({
  slides = defaultFragranceHeroSlides,
  onExploreClick,
  onOpenProductDetail
}) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 880);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const slide = slides[currentSlideIndex] || slides[0];

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Autoplay suave cada 6 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section
      ref={heroRef}
      style={{
        background: slide.bgGradient,
        position: 'relative',
        overflow: 'hidden',
        minHeight: isMobile ? '560px' : '580px',
        display: 'flex',
        alignItems: 'center',
        padding: isMobile ? '36px 16px 48px' : '48px 24px 60px',
        transition: 'background 0.6s ease'
      }}
    >
      {/* Elementos Decorativos de Fondo: Cinta Dorada y Flores */}
      <div 
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: isMobile ? '280px' : '520px',
          height: isMobile ? '280px' : '520px',
          background: 'radial-gradient(circle, rgba(234, 203, 150, 0.35) 0%, rgba(248, 239, 227, 0) 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.1fr 1fr',
          gap: isMobile ? '28px' : '48px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2
        }}
      >
        {/* COLUMNA IZQUIERDA: COPY PERSUASIVO & BOTONES */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: isMobile ? 'center' : 'flex-start', textAlign: isMobile ? 'center' : 'left' }}>
          
          {/* Eyebrow / Tagline con Guiones */}
          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.78rem',
              fontWeight: 800,
              color: '#C69238',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              marginBottom: '14px'
            }}
          >
            <span style={{ height: '1px', width: '24px', backgroundColor: '#C69238', display: 'inline-block' }} />
            <span>{slide.tagline}</span>
            <span style={{ height: '1px', width: '24px', backgroundColor: '#C69238', display: 'inline-block' }} />
          </div>

          {/* Título Principal con Énfasis Itálico */}
          <h1 
            style={{
              fontFamily: 'serif',
              fontSize: isMobile ? '2.5rem' : '4.2rem',
              fontWeight: 800,
              color: '#121417',
              lineHeight: 1.08,
              margin: '0 0 16px',
              letterSpacing: '-0.01em'
            }}
          >
            {slide.titleMain}{' '}
            <span 
              style={{
                fontStyle: 'italic',
                fontWeight: 600,
                color: '#B8860B',
                fontFamily: 'serif'
              }}
            >
              {slide.titleItalic}
            </span>
          </h1>

          {/* Subtítulo / Descripción */}
          <p 
            style={{
              fontSize: isMobile ? '0.94rem' : '1.05rem',
              color: '#4B5563',
              lineHeight: 1.6,
              maxWidth: '460px',
              margin: '0 0 28px'
            }}
          >
            {slide.description}
          </p>

          {/* Botón CTA: Cápsula Negra con Flecha */}
          <button
            type="button"
            onClick={onExploreClick}
            style={{
              backgroundColor: '#121417',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '999px',
              padding: '14px 28px',
              fontSize: '0.9rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(18, 20, 23, 0.25)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              marginBottom: '32px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 28px rgba(18, 20, 23, 0.35)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(18, 20, 23, 0.25)';
            }}
          >
            <span>{slide.ctaText}</span>
            <ArrowRight size={16} />
          </button>

          {/* Paginador Numérico y Flechas de Navegación 01 — 03 < > */}
          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              fontSize: '0.84rem',
              fontWeight: 700,
              color: '#121417'
            }}
          >
            <span style={{ fontSize: '0.92rem' }}>
              0{currentSlideIndex + 1}
            </span>
            <span style={{ height: '1.5px', width: '28px', backgroundColor: '#9CA3AF', display: 'inline-block' }} />
            <span style={{ color: '#9CA3AF', fontSize: '0.85rem' }}>
              0{slides.length}
            </span>

            <div style={{ display: 'flex', gap: '8px', marginLeft: '10px' }}>
              <button
                type="button"
                onClick={handlePrev}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: '1px solid rgba(0, 0, 0, 0.25)',
                  backgroundColor: '#FFFFFF',
                  color: '#121417',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s, background 0.2s'
                }}
                aria-label="Slide anterior"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: '1px solid rgba(0, 0, 0, 0.25)',
                  backgroundColor: '#FFFFFF',
                  color: '#121417',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s, background 0.2s'
                }}
                aria-label="Slide siguiente"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

        </div>

        {/* COLUMNA DERECHA: FRASCO CRISTALINO & CINTAS DORADAS */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}
        >
          {/* Pedestal / Halo de Luz */}
          <div 
            style={{
              position: 'relative',
              width: isMobile ? '280px' : '420px',
              height: isMobile ? '300px' : '440px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {/* Foto Nítida con Pedestal y Cintas Doradas de Alta Perfumería */}
            <img 
              src={slide.image} 
              alt={slide.perfumeName} 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 20px 35px rgba(184, 134, 11, 0.28))',
                transform: 'scale(1.02)',
                transition: 'opacity 0.4s ease, transform 0.4s ease'
              }}
            />

            {/* Badge Flotante del Perfume */}
            <div 
              style={{
                position: 'absolute',
                bottom: '10px',
                right: isMobile ? '0px' : '20px',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(212, 175, 55, 0.35)',
                padding: '8px 16px',
                borderRadius: '12px',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <span style={{ fontSize: '0.66rem', fontWeight: 800, color: '#C69238', letterSpacing: '0.08em' }}>
                {slide.perfumeBrand}
              </span>
              <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#121417' }}>
                {slide.perfumeName}
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
