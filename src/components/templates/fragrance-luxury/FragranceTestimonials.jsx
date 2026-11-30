import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { defaultFragranceTestimonials } from './defaultFragranceData';

export default function FragranceTestimonials({
  testimonials = defaultFragranceTestimonials
}) {
  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section 
      style={{
        backgroundColor: '#FFFFFF',
        padding: '30px 16px 60px',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        {/* Cabecera con Eyebrow y Título */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontSize: '0.74rem',
              fontWeight: 800,
              color: '#C69238',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: '8px'
            }}
          >
            <span style={{ height: '1px', width: '24px', backgroundColor: '#C69238', display: 'inline-block' }} />
            <span>LO QUE DICEN NUESTROS CLIENTES</span>
            <span style={{ height: '1px', width: '24px', backgroundColor: '#C69238', display: 'inline-block' }} />
          </div>

          <h2 
            style={{
              fontFamily: 'serif',
              fontSize: '2.2rem',
              fontWeight: 800,
              color: '#121417',
              margin: 0,
              letterSpacing: '-0.01em'
            }}
          >
            Experiencias que inspiran
          </h2>
        </div>

        {/* Contenedor con Flechas Laterales */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          
          <button
            type="button"
            onClick={handlePrev}
            style={{
              position: 'absolute',
              left: '-16px',
              zIndex: 10,
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(0, 0, 0, 0.12)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#121417',
              transition: 'background 0.2s'
            }}
            aria-label="Testimonio anterior"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Grilla de 3 Testimonios */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
              width: '100%',
              boxSizing: 'border-box',
              padding: '4px'
            }}
          >
            {testimonials.map((item) => (
              <div 
                key={item.id}
                style={{
                  backgroundColor: '#FAFAF9',
                  borderRadius: '16px',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  padding: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.07)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.03)';
                }}
              >
                {/* Avatar Circular */}
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    flexShrink: 0,
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)'
                  }}
                />

                {/* Comentario, Nombre y Estrellas */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <p 
                    style={{
                      fontSize: '0.82rem',
                      color: '#4B5563',
                      lineHeight: 1.45,
                      margin: 0,
                      fontStyle: 'italic'
                    }}
                  >
                    "{item.comment}"
                  </p>

                  <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#121417', marginTop: '2px' }}>
                    {item.name}
                  </span>

                  {/* 5 Estrellas Doradas */}
                  <div style={{ display: 'flex', gap: '2px', marginTop: '2px' }}>
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            style={{
              position: 'absolute',
              right: '-16px',
              zIndex: 10,
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(0, 0, 0, 0.12)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#121417',
              transition: 'background 0.2s'
            }}
            aria-label="Siguiente testimonio"
          >
            <ChevronRight size={20} />
          </button>

        </div>

      </div>
    </section>
  );
}
