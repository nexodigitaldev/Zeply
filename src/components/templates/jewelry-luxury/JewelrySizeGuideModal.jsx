import React from 'react';
import { X, Ruler, Sparkles } from 'lucide-react';

export default function JewelrySizeGuideModal({ isOpen, onClose, isRing = true }) {
  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          backgroundColor: '#0d131f',
          border: '1.5px solid rgba(212, 175, 55, 0.4)',
          borderRadius: '24px',
          padding: '28px 24px',
          maxWidth: '520px',
          width: '100%',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8)',
          color: '#ffffff',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del Modal */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Ruler size={20} color="#d4af37" />
            <h3 style={{ fontFamily: 'serif', fontSize: '1.35rem', fontWeight: 900, margin: 0, color: '#f3e5ab' }}>
              Guía de Tallas Milimétrica
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Tabla de Tallas para Anillos */}
        <p style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.5, margin: '0 0 16px' }}>
          Mide el diámetro interno de un anillo que uses habitualmente o rodea tu dedo con una cinta métrica.
        </p>

        <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'center' }}>
            <thead>
              <tr style={{ backgroundColor: '#131b2e', color: '#d4af37', borderBottom: '1px solid rgba(212, 175, 55, 0.3)' }}>
                <th style={{ padding: '10px 8px' }}>Talla US</th>
                <th style={{ padding: '10px 8px' }}>Circunferencia (mm)</th>
                <th style={{ padding: '10px 8px' }}>Diámetro Interior (mm)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { us: '5', circ: '49.3 mm', diam: '15.7 mm' },
                { us: '6', circ: '51.9 mm', diam: '16.5 mm' },
                { us: '7', circ: '54.4 mm', diam: '17.3 mm' },
                { us: '8', circ: '57.0 mm', diam: '18.1 mm' },
                { us: '9', circ: '59.5 mm', diam: '19.0 mm' },
                { us: '10', circ: '62.1 mm', diam: '19.8 mm' }
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)', backgroundColor: i % 2 === 0 ? 'rgba(255, 255, 255, 0.02)' : 'transparent' }}>
                  <td style={{ padding: '8px', fontWeight: 900, color: '#f3e5ab' }}>{row.us}</td>
                  <td style={{ padding: '8px', color: '#cbd5e1' }}>{row.circ}</td>
                  <td style={{ padding: '8px', color: '#cbd5e1' }}>{row.diam}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div 
          style={{
            backgroundColor: 'rgba(212, 175, 55, 0.1)',
            border: '1px solid rgba(212, 175, 55, 0.25)',
            borderRadius: '12px',
            padding: '12px 16px',
            fontSize: '0.78rem',
            color: '#cbd5e1',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <Sparkles size={16} color="#d4af37" />
          <span>Garantía de Calce: Si la talla no es la correcta, gestionamos tu cambio gratis sin costo adicional.</span>
        </div>
      </div>
    </div>
  );
}
