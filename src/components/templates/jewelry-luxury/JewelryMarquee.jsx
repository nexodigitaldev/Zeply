import React from 'react';
import { Truck } from 'lucide-react';

export default function JewelryMarquee({ customAnnouncements = null }) {
  const text = (customAnnouncements && customAnnouncements[0])
    ? customAnnouncements[0]
    : "ENVÍO ASEGURADO A TODA COLOMBIA • ORO LAMINADO 18K CERTIFICADO • ESTUCHE DE REGALO INCLUIDO";

  return (
    <div 
      style={{
        backgroundColor: '#E2C785',
        color: '#090d16',
        padding: '7px 16px',
        fontSize: '0.74rem',
        fontWeight: 900,
        letterSpacing: '0.08em',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        whiteSpace: 'nowrap'
      }}
    >
      <Truck size={15} color="#090d16" />
      <span>{text}</span>
    </div>
  );
}
