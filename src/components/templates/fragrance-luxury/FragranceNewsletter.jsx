import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export default function FragranceNewsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 4000);
    }
  };

  return (
    <section 
      style={{
        maxWidth: '1280px',
        margin: '0 auto 60px',
        padding: '0 16px',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div 
        style={{
          background: 'radial-gradient(ellipse at 85% 50%, #2A2117 0%, #0F0E0D 60%, #080808 100%)',
          borderRadius: '16px',
          padding: '36px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '24px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.25)',
          border: '1px solid rgba(198, 146, 56, 0.3)'
        }}
      >
        {/* Destello Dorado en el Fondo */}
        <div 
          style={{
            position: 'absolute',
            right: '-40px',
            top: '-40px',
            width: '260px',
            height: '260px',
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.25) 0%, transparent 70%)',
            pointerEvents: 'none'
          }}
        />

        {/* Lado Izquierdo: Icono Dorado + Textos */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', zIndex: 2 }}>
          <div 
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '12px',
              border: '1.5px solid rgba(212, 175, 55, 0.45)',
              backgroundColor: 'rgba(212, 175, 55, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Mail size={26} color="#C69238" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 
              style={{
                fontFamily: 'serif',
                fontSize: '1.45rem',
                fontWeight: 700,
                color: '#FFFFFF',
                margin: '0 0 4px',
                letterSpacing: '0.01em'
              }}
            >
              Suscríbete y recibe ofertas exclusivas
            </h3>
            <p style={{ color: '#9CA3AF', fontSize: '0.84rem', margin: 0 }}>
              Sé el primero en conocer nuestras promociones y lanzamientos exclusivos.
            </p>
          </div>
        </div>

        {/* Lado Derecho: Input con Píldora Dorada */}
        <form 
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: '999px',
            padding: '4px 4px 4px 18px',
            width: '100%',
            maxWidth: '430px',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
            zIndex: 2,
            boxSizing: 'border-box'
          }}
        >
          {submitted ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10B981', fontWeight: 700, fontSize: '0.86rem', padding: '10px 12px' }}>
              <CheckCircle2 size={18} />
              <span>¡Te has suscrito con éxito! Disfruta 10% OFF.</span>
            </div>
          ) : (
            <>
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu correo electrónico"
                style={{
                  border: 'none',
                  outline: 'none',
                  fontSize: '0.84rem',
                  color: '#121417',
                  width: '100%',
                  background: 'transparent'
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: '#DDA853',
                  color: '#121417',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '10px 22px',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  letterSpacing: '0.02em',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#C69238'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#DDA853'}
              >
                Suscribirme
              </button>
            </>
          )}
        </form>

      </div>
    </section>
  );
}
