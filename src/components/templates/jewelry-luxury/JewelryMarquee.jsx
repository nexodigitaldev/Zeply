import React from 'react';
import { Truck, ShieldCheck, Gift, Award, Zap } from 'lucide-react';

export default function JewelryMarquee({ customAnnouncements = null }) {
  const baseItems = [
    { text: "ENVÍO ASEGURADO A TODA COLOMBIA", icon: "truck" },
    { text: "ORO LAMINADO 18K CERTIFICADO", icon: "award" },
    { text: "ESTUCHE DE REGALO INCLUIDO", icon: "gift" },
    { text: "GARANTÍA DE KILATAJE DE POR VIDA", icon: "shield" },
    { text: "PAGO 100% PROTEGIDO Y SEGURO", icon: "zap" },
    { text: "RELOJERÍA SUIZA DE ALTA GAMA", icon: "award" }
  ];

  const renderIcon = (type) => {
    switch (type) {
      case 'truck': return <Truck size={14} color="#090d16" />;
      case 'gift': return <Gift size={14} color="#090d16" />;
      case 'shield': return <ShieldCheck size={14} color="#090d16" />;
      case 'zap': return <Zap size={14} color="#090d16" />;
      default: return <Award size={14} color="#090d16" />;
    }
  };

  // Duplicar elementos para efecto infinito sin saltos
  const items = [...baseItems, ...baseItems, ...baseItems];

  return (
    <div 
      style={{
        backgroundColor: '#E2C785',
        color: '#090d16',
        padding: '8px 0',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        position: 'relative',
        zIndex: 50,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
        width: '100%',
        maxWidth: '100%',
        boxSizing: 'border-box'
      }}
    >
      <style>{`
        @keyframes marqueeScrollInfinite {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-33.333%, 0, 0);
          }
        }
        .jewelry-marquee-track {
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          will-change: transform;
          animation: marqueeScrollInfinite 22s linear infinite;
        }
        .jewelry-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="jewelry-marquee-track">
        {items.map((item, idx) => (
          <div 
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '0 24px',
              fontSize: '0.74rem',
              fontWeight: 900,
              letterSpacing: '0.08em',
              textTransform: 'uppercase'
            }}
          >
            {renderIcon(item.icon)}
            <span>{item.text}</span>
            <span style={{ opacity: 0.5, marginLeft: '12px' }}>•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
