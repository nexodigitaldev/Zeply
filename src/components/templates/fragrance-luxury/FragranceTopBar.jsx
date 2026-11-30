import React from 'react';
import { Truck, ShieldCheck, Lock, Flame } from 'lucide-react';

export default function FragranceTopBar({ onOfferClick }) {
  return (
    <div 
      style={{
        backgroundColor: '#F8F5F0',
        borderBottom: '1px solid rgba(212, 175, 55, 0.15)',
        padding: '6px 16px',
        fontSize: '0.74rem',
        color: '#4A3E2D',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px'
        }}
      >
        {/* Lado Izquierdo: Garantías con divisores */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Truck size={13} color="#C69238" />
            <span style={{ fontWeight: 600 }}>Envíos a todo el país</span>
          </div>

          <span style={{ opacity: 0.35 }}>|</span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <ShieldCheck size={13} color="#C69238" />
            <span style={{ fontWeight: 600 }}>Compra segura</span>
          </div>

          <span style={{ opacity: 0.35, display: 'inline-block' }}>|</span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Lock size={12} color="#C69238" />
            <span style={{ fontWeight: 600 }}>Pagos 100% protegidos</span>
          </div>
        </div>

        {/* Lado Derecho: Píldora Negra con Fuego */}
        <div 
          onClick={onOfferClick}
          style={{
            backgroundColor: '#0E0F11',
            color: '#F8D448',
            padding: '4px 14px',
            borderRadius: '999px',
            fontSize: '0.72rem',
            fontWeight: 800,
            letterSpacing: '0.02em',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.12)',
            transition: 'transform 0.2s, background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <span>¡Ofertas exclusivas por tiempo limitado!</span>
          <span style={{ fontSize: '0.82rem' }}>🔥</span>
        </div>
      </div>
    </div>
  );
}
