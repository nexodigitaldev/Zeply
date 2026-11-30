import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import { defaultFragranceCategories } from './defaultFragranceData';

export default function FragranceCategoryCarousel({
  categories = defaultFragranceCategories,
  onSelectCategory
}) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section 
      style={{
        backgroundColor: '#FFFFFF',
        padding: '54px 16px 48px',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        {/* Cabecera con Eyebrow y Título */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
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
            <span>NUESTRAS CATEGORÍAS</span>
            <span style={{ height: '1px', width: '24px', backgroundColor: '#C69238', display: 'inline-block' }} />
          </div>

          <h2 
            style={{
              fontFamily: 'serif',
              fontSize: '2.1rem',
              fontWeight: 800,
              color: '#121417',
              margin: 0,
              letterSpacing: '-0.01em'
            }}
          >
            Encuentra tu aroma ideal
          </h2>
        </div>

        {/* Contenedor del Carrusel con Flechas Laterales */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          
          {/* Flecha Izquierda */}
          <button
            type="button"
            onClick={() => scroll('left')}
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
              transition: 'background 0.2s, transform 0.2s'
            }}
            aria-label="Anterior categoría"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Carrusel Deslizable de Círculos */}
          <div
            ref={scrollRef}
            style={{
              display: 'flex',
              gap: '24px',
              overflowX: 'auto',
              scrollBehavior: 'smooth',
              scrollbarWidth: 'none',
              padding: '12px 8px',
              width: '100%',
              boxSizing: 'border-box'
            }}
          >
            {categories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onSelectCategory && onSelectCategory(cat.id)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  cursor: 'pointer',
                  flex: '0 0 auto',
                  width: '160px',
                  userSelect: 'none',
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {/* Círculo de la Categoría con Fotografía */}
                <div
                  style={{
                    width: '135px',
                    height: '135px',
                    borderRadius: '50%',
                    backgroundColor: cat.color || '#F7EFE3',
                    padding: '8px',
                    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.06)',
                    border: '1.5px solid rgba(212, 175, 55, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    marginBottom: '14px',
                    position: 'relative'
                  }}
                >
                  {cat.isSpecial ? (
                    // Tarjeta Especial de Ofertas (%)
                    <div 
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <div 
                        style={{
                          width: '54px',
                          height: '68px',
                          backgroundColor: '#121417',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FFFFFF',
                          fontWeight: 900,
                          fontSize: '1.6rem',
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                        }}
                      >
                        %
                      </div>
                      <span style={{ fontSize: '0.62rem', fontWeight: 800, color: '#C69238', marginTop: '4px' }}>
                        HASTA -50%
                      </span>
                    </div>
                  ) : (
                    <img
                      src={cat.image}
                      alt={cat.label}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '50%',
                        transition: 'transform 0.3s'
                      }}
                    />
                  )}
                </div>

                {/* Nombre de la Categoría */}
                <span
                  style={{
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: '#121417',
                    textAlign: 'center',
                    lineHeight: 1.25,
                    maxWidth: '130px'
                  }}
                >
                  {cat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Flecha Derecha */}
          <button
            type="button"
            onClick={() => scroll('right')}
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
              transition: 'background 0.2s, transform 0.2s'
            }}
            aria-label="Siguiente categoría"
          >
            <ChevronRight size={20} />
          </button>

        </div>
      </div>
    </section>
  );
}
