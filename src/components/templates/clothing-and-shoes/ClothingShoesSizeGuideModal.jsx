import React, { useState } from 'react';
import { X, Ruler } from 'lucide-react';

export default function ClothingShoesSizeGuideModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('shoes');

  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
    >
      <div 
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          maxWidth: '520px',
          width: '100%',
          padding: '28px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
          border: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        
        {/* Cabecera del Modal */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '14px', borderBottom: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a' }}>
              <Ruler size={18} />
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
              Guía Oficial de Tallas y Medidas
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: '#f1f5f9',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#64748b',
              cursor: 'pointer'
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Selector de Pestaña: Calzado vs Ropa */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', backgroundColor: '#f1f5f9', padding: '4px', borderRadius: '12px' }}>
          <button
            type="button"
            onClick={() => setActiveTab('shoes')}
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: activeTab === 'shoes' ? 800 : 600,
              backgroundColor: activeTab === 'shoes' ? '#ffffff' : 'transparent',
              color: activeTab === 'shoes' ? '#0b1528' : '#64748b',
              boxShadow: activeTab === 'shoes' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            👟 Calzado (Sneakers)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('clothes')}
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: activeTab === 'clothes' ? 800 : 600,
              backgroundColor: activeTab === 'clothes' ? '#ffffff' : 'transparent',
              color: activeTab === 'clothes' ? '#0b1528' : '#64748b',
              boxShadow: activeTab === 'clothes' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            👕 Ropa (Streetwear)
          </button>
        </div>

        {/* Tabla según pestaña */}
        {activeTab === 'shoes' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.8rem' }}>
            <p style={{ color: '#64748b', lineHeight: 1.5, margin: 0 }}>
              <strong>Cómo medir tu pie:</strong> Apoya el talón contra una pared y mide con una regla hasta la punta del dedo más largo.
            </p>

            <div style={{ border: '1px solid #e2e8f0', borderRadius: '14px', overflow: 'hidden' }}>
              <table style={{ width: '100%', textAlign: 'center', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                <thead style={{ backgroundColor: '#f8fafc', fontWeight: 900, color: '#0f172a' }}>
                  <tr>
                    <th style={{ padding: '10px 8px', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0' }}>EUR</th>
                    <th style={{ padding: '10px 8px', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0' }}>US Hombre</th>
                    <th style={{ padding: '10px 8px', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0' }}>US Mujer</th>
                    <th style={{ padding: '10px 8px', borderBottom: '1px solid #e2e8f0' }}>Largo (cm)</th>
                  </tr>
                </thead>
                <tbody style={{ color: '#334155' }}>
                  <tr><td style={{ padding: '8px', fontWeight: 800, borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>38</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>6.0</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>7.5</td><td style={{ borderBottom: '1px solid #f1f5f9' }}>24.0 cm</td></tr>
                  <tr><td style={{ padding: '8px', fontWeight: 800, borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>39</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>6.5</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>8.0</td><td style={{ borderBottom: '1px solid #f1f5f9' }}>24.5 cm</td></tr>
                  <tr><td style={{ padding: '8px', fontWeight: 800, borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>40</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>7.5</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>9.0</td><td style={{ borderBottom: '1px solid #f1f5f9' }}>25.5 cm</td></tr>
                  <tr style={{ backgroundColor: '#fffbeb', fontWeight: 800 }}><td style={{ padding: '8px', color: '#0f172a', borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>41</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>8.5</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>10.0</td><td style={{ color: '#b45309', borderBottom: '1px solid #f1f5f9' }}>26.5 cm</td></tr>
                  <tr><td style={{ padding: '8px', fontWeight: 800, borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>42</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>9.0</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>10.5</td><td style={{ borderBottom: '1px solid #f1f5f9' }}>27.0 cm</td></tr>
                  <tr><td style={{ padding: '8px', fontWeight: 800, borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>43</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>10.0</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>11.5</td><td style={{ borderBottom: '1px solid #f1f5f9' }}>28.0 cm</td></tr>
                  <tr><td style={{ padding: '8px', fontWeight: 800, borderRight: '1px solid #e2e8f0' }}>44</td><td style={{ borderRight: '1px solid #e2e8f0' }}>11.0</td><td style={{ borderRight: '1px solid #e2e8f0' }}>12.5</td><td>29.0 cm</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.8rem' }}>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '14px', overflow: 'hidden' }}>
              <table style={{ width: '100%', textAlign: 'center', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                <thead style={{ backgroundColor: '#f8fafc', fontWeight: 900, color: '#0f172a' }}>
                  <tr>
                    <th style={{ padding: '10px 8px', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0' }}>Talla</th>
                    <th style={{ padding: '10px 8px', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0' }}>Pecho (cm)</th>
                    <th style={{ padding: '10px 8px', borderBottom: '1px solid #e2e8f0', borderRight: '1px solid #e2e8f0' }}>Largo (cm)</th>
                    <th style={{ padding: '10px 8px', borderBottom: '1px solid #e2e8f0' }}>Hombro (cm)</th>
                  </tr>
                </thead>
                <tbody style={{ color: '#334155' }}>
                  <tr><td style={{ padding: '8px', fontWeight: 800, borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>S</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>96 - 102</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>70</td><td style={{ borderBottom: '1px solid #f1f5f9' }}>48</td></tr>
                  <tr style={{ backgroundColor: '#fffbeb', fontWeight: 800 }}><td style={{ padding: '8px', color: '#0f172a', borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>M</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>102 - 108</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>73</td><td style={{ color: '#b45309', borderBottom: '1px solid #f1f5f9' }}>51</td></tr>
                  <tr><td style={{ padding: '8px', fontWeight: 800, borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>L</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>108 - 116</td><td style={{ borderRight: '1px solid #e2e8f0', borderBottom: '1px solid #f1f5f9' }}>76</td><td style={{ borderBottom: '1px solid #f1f5f9' }}>54</td></tr>
                  <tr><td style={{ padding: '8px', fontWeight: 800, borderRight: '1px solid #e2e8f0' }}>XL</td><td style={{ borderRight: '1px solid #e2e8f0' }}>116 - 124</td><td style={{ borderRight: '1px solid #e2e8f0' }}>79</td><td>57</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '0.85rem',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(15, 23, 42, 0.2)'
          }}
        >
          Cerrar Guía
        </button>

      </div>
    </div>
  );
}
