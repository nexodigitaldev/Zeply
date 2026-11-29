import React from 'react';
import { Truck, RefreshCw, ShieldCheck, MessageCircle, ArrowRight } from 'lucide-react';

// Logos oficiales en SVG
const NequiLogo = () => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      backgroundColor: '#20002c',
      padding: '6px 12px',
      borderRadius: '8px',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
    }}
    title="Nequi Colombia"
  >
    <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="8" fill="#20002c" />
      <path d="M7 8h5.5l7 10.5V8H24v16h-5.5l-7-10.5V24H7V8z" fill="#ff007a" />
      <circle cx="24" cy="9" r="2.5" fill="#00d2c6" />
    </svg>
    <span style={{ color: '#ffffff', fontWeight: 900, fontSize: '0.82rem', letterSpacing: '-0.02em' }}>
      nequi
    </span>
  </div>
);

const BreBLogo = () => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      backgroundColor: '#0a0f1d',
      padding: '6px 12px',
      borderRadius: '8px',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
    }}
    title="Bre-B Sistema de Pagos Inmediatos Colombia"
  >
    <svg width="20" height="18" viewBox="0 0 36 24" fill="none">
      <path d="M4 12C4 7.58 7.58 4 12 4h6a8 8 0 0 1 8 8 8 8 0 0 1-8 8h-6c-4.42 0-8-3.58-8-8z" stroke="#00e5ff" strokeWidth="3" />
      <path d="M14 8h4a4 4 0 0 1 4 4 4 4 0 0 1-4 4h-4V8z" fill="#ff0055" />
      <circle cx="28" cy="12" r="2.5" fill="#facc15" />
    </svg>
    <span style={{ color: '#ffffff', fontWeight: 900, fontSize: '0.82rem', letterSpacing: '0.02em' }}>
      Bre<span style={{ color: '#00e5ff' }}>-B</span>
    </span>
  </div>
);

const MastercardLogo = () => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      backgroundColor: '#ffffff',
      padding: '6px 10px',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
    }}
    title="Mastercard"
  >
    <svg width="28" height="18" viewBox="0 0 36 22" fill="none">
      <circle cx="12" cy="11" r="10" fill="#EB001B" />
      <circle cx="24" cy="11" r="10" fill="#F79E1B" />
      <path d="M18 4.2a9.96 9.96 0 0 1 3.8 6.8c0 2.6-1.5 4.9-3.8 6.8a9.96 9.96 0 0 1-3.8-6.8c0-2.6 1.5-4.9 3.8-6.8z" fill="#FF5F00" />
    </svg>
  </div>
);

const VisaLogo = () => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      backgroundColor: '#ffffff',
      padding: '6px 12px',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
    }}
    title="Visa"
  >
    <svg width="34" height="16" viewBox="0 0 50 18" fill="none">
      <path d="M19.5 2.5l-4.7 13h-3.1l2.8-13h5zm15.7 8.5c0-3.3-4.6-3.5-4.6-5 0-.5.5-1 1.6-1.1 1.2 0 3.3.4 4.4 1l.8-3.7c-1.1-.4-2.8-.8-4.8-.8-4.7 0-7.7 2.4-7.7 5.7 0 2.6 2.3 4 4.1 4.9 1.8.9 2.5 1.5 2.4 2.3 0 1.2-1.5 1.7-2.9 1.7-2.4 0-4.1-.5-5.2-1l-.8 3.8c1.3.6 3.4 1 5.7 1 5.2 0 8.2-2.5 8.2-5.8zm11.3 4.5l3.2-13h-3.2l-2 9.8-1.3-9.8h-4.8l-4.7 13h3.3l.7-2.1h4.1l.4 2.1h4.3zm-3.6-4.6h-2.5l1.6-7.3.9 7.3zM9.4 2.5L5.7 11.5 5.3 9.4C4.6 7 2.8 4.7.7 3.5l2.8 12h3.4l5.1-13H9.4z" fill="#1A1F71" />
    </svg>
  </div>
);

const ContraEntregaLogo = () => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      backgroundColor: '#052e16',
      color: '#4ade80',
      padding: '6px 12px',
      borderRadius: '8px',
      border: '1px solid rgba(74, 222, 128, 0.3)',
      boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
    }}
    title="Pago Contra Entrega en Efectivo al Recibir"
  >
    <span style={{ fontSize: '0.95rem' }}>💵</span>
    <span style={{ fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.01em', color: '#ffffff' }}>
      Contra Entrega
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
            <NequiLogo />
            <BreBLogo />
            <MastercardLogo />
            <VisaLogo />
            <ContraEntregaLogo />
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
