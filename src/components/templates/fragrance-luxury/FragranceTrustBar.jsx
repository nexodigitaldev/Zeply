import React from 'react';
import { Truck, ShieldCheck, Headphones, RotateCcw } from 'lucide-react';
import { defaultFragranceTrustItems } from './defaultFragranceData';

export default function FragranceTrustBar({ items = defaultFragranceTrustItems }) {
  const renderIcon = (type) => {
    switch (type) {
      case 'truck': return <Truck size={24} color="#121417" strokeWidth={1.8} />;
      case 'shield': return <ShieldCheck size={24} color="#121417" strokeWidth={1.8} />;
      case 'headset': return <Headphones size={24} color="#121417" strokeWidth={1.8} />;
      case 'refresh': return <RotateCcw size={24} color="#121417" strokeWidth={1.8} />;
      default: return <ShieldCheck size={24} color="#121417" strokeWidth={1.8} />;
    }
  };

  return (
    <div 
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
        padding: '24px 16px',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px',
          alignItems: 'center'
        }}
      >
        {items.map((item, idx) => (
          <div 
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '6px 12px',
              borderRight: idx < items.length - 1 ? '1px solid rgba(0, 0, 0, 0.08)' : 'none',
              boxSizing: 'border-box'
            }}
          >
            <div 
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: '#FAF7F2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              {renderIcon(item.icon)}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#121417', lineHeight: 1.2 }}>
                {item.title}
              </span>
              <span style={{ fontSize: '0.76rem', color: '#6B7280', marginTop: '2px' }}>
                {item.subtitle}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
