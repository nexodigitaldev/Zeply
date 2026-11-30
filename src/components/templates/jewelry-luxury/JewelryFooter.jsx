import React from 'react';
import { Truck, ShieldCheck, Sparkles, Award } from 'lucide-react';

const PaymentBadge = ({ src, alt, maxWidth = '85px', imgHeight = '28px' }) => (
  <div
    style={{
      height: '44px',
      padding: '4px 14px',
      backgroundColor: '#ffffff',
      borderRadius: '10px',
      border: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 3px 8px rgba(0, 0, 0, 0.35)',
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

const ContraEntregaFooterBadge = () => (
  <div
    style={{
      height: '44px',
      display: 'inline-flex',
      alignItems: 'center',
      padding: '0 18px',
      borderRadius: '10px',
      backgroundColor: '#059669',
      border: 'none',
      boxShadow: '0 3px 10px rgba(5, 150, 105, 0.35)',
      boxSizing: 'border-box'
    }}
    title="Pago Contra Entrega en Efectivo al Recibir"
  >
    <span
      style={{
        fontWeight: 900,
        fontSize: '0.85rem',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        color: '#ffffff',
        whiteSpace: 'nowrap'
      }}
    >
      Pago Contra Entrega
    </span>
  </div>
);

export default function JewelryFooter({
  storeConfig,
  onSwitchTab,
  onOpenSizeGuide
}) {
  const storeName = storeConfig?.storeName || 'Aura Luxe Joyas';
  const logoInitial = storeConfig?.logoInitial || storeName.charAt(0).toUpperCase();
  const tagline = storeConfig?.tagline || 'Alta Joyería en Oro 18K & Relojería Exclusiva';
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      style={{
        backgroundColor: '#05080e',
        color: '#94a3b8',
        borderTop: '1px solid rgba(212, 175, 55, 0.25)',
        marginTop: '60px',
        position: 'relative',
        zIndex: 10
      }}
    >
      {/* 1. Franja de Garantías y Confianza */}
      <div 
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          padding: '20px 16px',
          backgroundColor: 'rgba(212, 175, 55, 0.03)'
        }}
      >
        <div 
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '0.84rem',
            color: '#cbd5e1'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Truck size={17} color="#10b981" />
            <span>Envíos Asegurados a Toda Colombia</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={17} color="#d4af37" />
            <span>Garantía de Kilataje 18K de Por Vida</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={17} color="#3b82f6" />
            <span>Certificado Físico de Autenticidad</span>
          </div>
        </div>
      </div>

      {/* 2. Cuerpo del Footer */}
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '40px 20px 32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '32px',
          alignItems: 'center'
        }}
      >
        {/* Columna 1: Marca */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)',
                color: '#090d16',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '1.25rem',
                fontFamily: 'serif'
              }}
            >
              {logoInitial}
            </div>
            <div>
              <span style={{ fontFamily: 'serif', fontSize: '1.2rem', fontWeight: 900, color: '#ffffff', display: 'block', lineHeight: 1.1 }}>
                {storeName}
              </span>
              <span style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#d4af37', display: 'block', marginTop: '2px' }}>
                {tagline}
              </span>
            </div>
          </div>
        </div>

        {/* Columna 2: Enlaces Rápidos */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '0.84rem' }}>
          <button
            type="button"
            onClick={() => onSwitchTab('catalog')}
            style={{ background: 'none', border: 'none', padding: 0, color: '#cbd5e1', cursor: 'pointer', fontWeight: 700 }}
          >
            Catálogo
          </button>
          <span style={{ color: '#475569' }}>•</span>
          <button
            type="button"
            onClick={() => onSwitchTab('catalog', '2x1')}
            style={{ background: 'none', border: 'none', padding: 0, color: '#f59e0b', cursor: 'pointer', fontWeight: 800 }}
          >
            Colección 2x1 Oro
          </button>
          <span style={{ color: '#475569' }}>•</span>
          <button
            type="button"
            onClick={() => onSwitchTab('catalog', '40off')}
            style={{ background: 'none', border: 'none', padding: 0, color: '#ef4444', cursor: 'pointer', fontWeight: 800 }}
          >
            Liquidación -40%
          </button>
          <span style={{ color: '#475569' }}>•</span>
          <button
            type="button"
            onClick={onOpenSizeGuide}
            style={{ background: 'none', border: 'none', padding: 0, color: '#d4af37', cursor: 'pointer', fontWeight: 800, textDecoration: 'underline' }}
          >
            Guía de Tallas (mm)
          </button>
        </div>

        {/* Columna 3: Medios de Pago Nítidos */}
        <div>
          <span style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#cbd5e1', display: 'block', marginBottom: '10px' }}>
            Medios de Pago Seguros:
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
            <PaymentBadge src="/assets/payments/nequi.png" alt="Nequi" maxWidth="85px" imgHeight="28px" />
            <PaymentBadge src="/assets/payments/bre-b.png" alt="Bre-B" maxWidth="85px" imgHeight="28px" />
            <PaymentBadge src="/assets/payments/mastercard.png" alt="Mastercard" maxWidth="80px" imgHeight="26px" />
            <PaymentBadge src="/assets/payments/visa.png" alt="Visa" maxWidth="75px" imgHeight="24px" />
            <ContraEntregaFooterBadge />
          </div>
        </div>
      </div>

      {/* 3. Derechos de Autor */}
      <div 
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          padding: '16px 20px',
          fontSize: '0.75rem',
          color: '#64748b',
          textAlign: 'center'
        }}
      >
        <span>© {currentYear} {storeName}. Todos los derechos reservados. Joyería fina forjada a mano.</span>
      </div>
    </footer>
  );
}
