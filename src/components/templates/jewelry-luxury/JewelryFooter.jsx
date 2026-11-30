import React from 'react';
import { ShieldCheck, Award, Gift } from 'lucide-react';

const PaymentBadge = ({ src, alt, maxWidth = '65px', imgHeight = '22px' }) => (
  <div
    style={{
      height: '34px',
      padding: '4px 10px',
      backgroundColor: '#ffffff',
      borderRadius: '6px',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxSizing: 'border-box'
    }}
    title={alt}
  >
    <img
      src={src}
      alt={alt}
      style={{
        height: imgHeight,
        width: 'auto',
        maxWidth: maxWidth,
        objectFit: 'contain',
        display: 'block'
      }}
    />
  </div>
);

export default function JewelryFooter({ onSwitchTab }) {
  return (
    <footer 
      style={{
        backgroundColor: '#05070c',
        color: '#94a3b8',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        position: 'relative',
        zIndex: 10
      }}
    >
      {/* 1. Franja de Confianza del Mockup */}
      <div 
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '18px 16px'
        }}
      >
        <div 
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '36px',
            fontSize: '0.82rem',
            color: '#cbd5e1'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={18} color="#D4AF37" />
            <span>Garantía de Kilataje de Por Vida</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={18} color="#D4AF37" />
            <span>Certificado de Autenticidad Físico</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Gift size={18} color="#D4AF37" />
            <span>Empaque de Terciopelo</span>
          </div>
        </div>
      </div>

      {/* 2. Cuerpo del Footer en 3 Columnas */}
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '36px 20px 48px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '32px',
          alignItems: 'start'
        }}
      >
        {/* Columna 1 */}
        <div>
          <h4 style={{ fontFamily: 'serif', fontSize: '1.05rem', color: '#ffffff', margin: '0 0 10px', fontWeight: 700 }}>
            Tienda Oficial - Colombia
          </h4>
          <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.6, margin: 0, maxWidth: '300px' }}>
            Joyería fina en oro laminado 18K certificado y relojería exclusiva en toda Colombia.
          </p>
        </div>

        {/* Columna 2 */}
        <div>
          <h4 style={{ fontFamily: 'serif', fontSize: '1.05rem', color: '#ffffff', margin: '0 0 10px', fontWeight: 700 }}>
            Enlaces Rápidos
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem' }}>
            <button
              type="button"
              onClick={() => onSwitchTab('catalog', 'all')}
              style={{ background: 'none', border: 'none', padding: 0, color: '#94a3b8', textAlign: 'left', cursor: 'pointer' }}
            >
              Colecciones
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab('catalog', 'cadenas')}
              style={{ background: 'none', border: 'none', padding: 0, color: '#94a3b8', textAlign: 'left', cursor: 'pointer' }}
            >
              Oro 18K
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab('catalog', 'relojes')}
              style={{ background: 'none', border: 'none', padding: 0, color: '#94a3b8', textAlign: 'left', cursor: 'pointer' }}
            >
              Relojería
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab('catalog', 'anillos')}
              style={{ background: 'none', border: 'none', padding: 0, color: '#94a3b8', textAlign: 'left', cursor: 'pointer' }}
            >
              Compromiso
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab('catalog', 'all')}
              style={{ background: 'none', border: 'none', padding: 0, color: '#94a3b8', textAlign: 'left', cursor: 'pointer' }}
            >
              Garantía
            </button>
          </div>
        </div>

        {/* Columna 3 */}
        <div>
          <h4 style={{ fontFamily: 'serif', fontSize: '1.05rem', color: '#ffffff', margin: '0 0 12px', fontWeight: 700 }}>
            Métodos de Pago
          </h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <PaymentBadge src="/assets/payments/nequi.png" alt="Nequi" maxWidth="60px" imgHeight="20px" />
            <PaymentBadge src="/assets/payments/bre-b.png" alt="Bre-B" maxWidth="60px" imgHeight="20px" />
            <PaymentBadge src="/assets/payments/mastercard.png" alt="Mastercard" maxWidth="55px" imgHeight="18px" />
            <PaymentBadge src="/assets/payments/visa.png" alt="Visa" maxWidth="55px" imgHeight="16px" />
          </div>
        </div>
      </div>
    </footer>
  );
}
