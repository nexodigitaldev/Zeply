import React from 'react';
import { Truck, RefreshCw, ShieldCheck, MessageCircle, ArrowRight } from 'lucide-react';

// Logos oficiales de métodos de pago con dimensiones uniformes
const PaymentBadge = ({ src, alt, maxWidth = '65px' }) => (
  <div
    style={{
      height: '32px',
      padding: '4px 10px',
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
      boxSizing: 'border-box'
    }}
    title={alt}
  >
    <img
      src={src}
      alt={alt}
      style={{
        height: '18px',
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
      height: '32px',
      display: 'inline-flex',
      alignItems: 'center',
      padding: '0 12px',
      borderRadius: '8px',
      backgroundColor: '#1e293b',
      border: '1.5px solid rgba(255, 255, 255, 0.35)',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.35)',
      boxSizing: 'border-box'
    }}
    title="Pago Contra Entrega en Efectivo al Recibir"
  >
    <span
      style={{
        fontWeight: 900,
        fontSize: '0.78rem',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        color: '#ffffff',
        whiteSpace: 'nowrap'
      }}
    >
      Pago Contra Entrega
    </span>
  </div>
);

export default function ClothingShoesFooter({
  storeConfig,
  onSwitchTab,
  onOpenSizeGuide
}) {
  const storeName = storeConfig?.storeName || 'Urban Kicks & Wear';
  const logoInitial = storeConfig?.logoInitial || storeName.charAt(0).toUpperCase();
  const tagline = storeConfig?.tagline || 'Tienda Oficial de Calzado y Streetwear';
  const logoUrl = storeConfig?.logoUrl;
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      style={{
        backgroundColor: '#090d16',
        color: '#94a3b8',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        marginTop: '60px',
        position: 'relative',
        zIndex: 10
      }}
    >
      {/* 1. Franja de Confianza Sencilla y Minimalista */}
      <div 
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          padding: '20px',
          backgroundColor: 'rgba(255, 255, 255, 0.015)'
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
            <span>Envíos a Toda Colombia 24/48h</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <RefreshCw size={17} color="#f43f5e" />
            <span>Garantía de Calce y Talla</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={17} color="#3b82f6" />
            <span>Compra 100% Cifrada y Segura</span>
          </div>
        </div>
      </div>

      {/* 2. Cuerpo Simplificado y Elegante */}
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
        {/* Columna 1: Logo y Contacto Directo */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={storeName}
                style={{ height: '38px', width: 'auto', maxWidth: '140px', objectFit: 'contain', borderRadius: '8px' }}
              />
            ) : (
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  backgroundColor: '#ffffff',
                  color: '#090d16',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.15rem'
                }}
              >
                {logoInitial}
              </div>
            )}
            <div>
              <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#ffffff', display: 'block', lineHeight: 1.1 }}>
                {storeName}
              </span>
              <span style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', display: 'block', marginTop: '2px' }}>
                {tagline}
              </span>
            </div>
          </div>

          <a
            href="https://wa.me/573000000000"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: '10px',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              fontSize: '0.8rem',
              fontWeight: 800,
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(22, 163, 74, 0.25)'
            }}
          >
            <MessageCircle size={15} />
            <span>Atención WhatsApp</span>
          </a>
        </div>

        {/* Columna 2: Enlaces Rápidos sin rodeos */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '0.84rem' }}>
          <button
            type="button"
            onClick={() => onSwitchTab('catalog')}
            style={{ background: 'none', border: 'none', padding: 0, color: '#cbd5e1', cursor: 'pointer', fontWeight: 600 }}
          >
            Catálogo
          </button>
          <span style={{ color: '#475569' }}>•</span>
          <button
            type="button"
            onClick={() => onSwitchTab('catalog', '2x1')}
            style={{ background: 'none', border: 'none', padding: 0, color: '#f43f5e', cursor: 'pointer', fontWeight: 800 }}
          >
            Colección 2x1
          </button>
          <span style={{ color: '#475569' }}>•</span>
          <button
            type="button"
            onClick={() => onSwitchTab('catalog', '40off')}
            style={{ background: 'none', border: 'none', padding: 0, color: '#fbbf24', cursor: 'pointer', fontWeight: 800 }}
          >
            Liquidación -40%
          </button>
          <span style={{ color: '#475569' }}>•</span>
          {onOpenSizeGuide && (
            <button
              type="button"
              onClick={onOpenSizeGuide}
              style={{ background: 'none', border: 'none', padding: 0, color: '#94a3b8', cursor: 'pointer' }}
            >
              Guía de Tallas
            </button>
          )}
        </div>

        {/* Columna 3: Medios de Pago con Logos Originales */}
        <div>
          <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8', display: 'block', marginBottom: '8px' }}>
            Medios de Pago Seguros:
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            <PaymentBadge src="/assets/payments/nequi.png" alt="Nequi" maxWidth="60px" />
            <PaymentBadge src="/assets/payments/bre-b.png" alt="Bre-B" maxWidth="60px" />
            <PaymentBadge src="/assets/payments/mastercard.png" alt="Mastercard" maxWidth="52px" />
            <PaymentBadge src="/assets/payments/visa.png" alt="Visa" maxWidth="52px" />
            <ContraEntregaFooterBadge />
          </div>
        </div>
      </div>

      {/* 3. Barra de Derechos de Autor */}
      <div 
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          padding: '16px 20px',
          fontSize: '0.75rem',
          color: '#64748b'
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
          <span>© {currentYear} {storeName}. Todos los derechos reservados.</span>
          <span>Tecnología e-commerce impulsada por <strong>Zeply</strong></span>
        </div>
      </div>
    </footer>
  );
}
