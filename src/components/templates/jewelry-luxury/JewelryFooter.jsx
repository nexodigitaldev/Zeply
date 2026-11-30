import React from 'react';
import { ShieldCheck, Award, Gift } from 'lucide-react';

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
          padding: '20px 16px',
          backgroundColor: '#070a10'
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
            fontSize: '0.84rem',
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
          padding: '38px 20px 54px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '36px',
          alignItems: 'start'
        }}
      >
        {/* Columna 1 */}
        <div>
          <h4 style={{ fontFamily: 'serif', fontSize: '1.1rem', color: '#ffffff', margin: '0 0 12px', fontWeight: 700 }}>
            Tienda Oficial - Colombia
          </h4>
          <p style={{ fontSize: '0.84rem', color: '#94a3b8', lineHeight: 1.6, margin: 0, maxWidth: '320px' }}>
            Joyería fina en oro laminado 18K certificado y relojería exclusiva en toda Colombia.
          </p>
        </div>

        {/* Columna 2 */}
        <div>
          <h4 style={{ fontFamily: 'serif', fontSize: '1.1rem', color: '#ffffff', margin: '0 0 12px', fontWeight: 700 }}>
            Enlaces Rápidos
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.84rem' }}>
            <button
              type="button"
              onClick={() => onSwitchTab('catalog', 'all')}
              style={{ background: 'none', border: 'none', padding: 0, color: '#94a3b8', textAlign: 'left', cursor: 'pointer' }}
            >
              Colecciones
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab('catalog', 'oro18k')}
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
              onClick={() => onSwitchTab('catalog', 'compromiso')}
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
          <h4 style={{ fontFamily: 'serif', fontSize: '1.1rem', color: '#ffffff', margin: '0 0 14px', fontWeight: 700 }}>
            Métodos de Pago
          </h4>
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '10px', 
              backgroundColor: '#ffffff', 
              padding: '8px 14px', 
              borderRadius: '8px'
            }}
          >
            <img src="/assets/payments/nequi.png" alt="Nequi" style={{ height: '18px', width: 'auto' }} />
            <img src="/assets/payments/bre-b.png" alt="Bre-B" style={{ height: '18px', width: 'auto' }} />
            <img src="/assets/payments/mastercard.png" alt="Mastercard" style={{ height: '18px', width: 'auto' }} />
            <img src="/assets/payments/visa.png" alt="Visa" style={{ height: '16px', width: 'auto' }} />
          </div>
        </div>
      </div>
    </footer>
  );
}
