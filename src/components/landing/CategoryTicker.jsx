import React from 'react';
import { C, FONT_DISPLAY } from './theme';

// Cinta editorial de categorías bajo el hero (pedido de Otto 2026-12-19).
// Nichos que se pueden vender con Zeply, no marcas de terceros.
const CATEGORIES = [
  'Relojes', 'Joyería', 'Perfumes', 'Gafas',
  'Bolsos', 'Belleza', 'Suplementos', 'Ropa',
];

function Row({ ariaHidden = false }) {
  return (
    <div aria-hidden={ariaHidden || undefined} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
      {CATEGORIES.map((cat) => (
        <span key={cat} style={{ display: 'inline-flex', alignItems: 'center' }}>
          <span style={{
            fontFamily: FONT_DISPLAY, fontWeight: 800, letterSpacing: '0.14em',
            textTransform: 'uppercase', fontSize: '0.82rem', color: '#33465E',
            padding: '0 26px', whiteSpace: 'nowrap',
          }}>
            {cat}
          </span>
          <span aria-hidden="true" style={{ width: 5, height: 5, borderRadius: 999, backgroundColor: C.menta, flexShrink: 0 }} />
        </span>
      ))}
    </div>
  );
}

export default function CategoryTicker() {
  return (
    <section
      aria-label="Categorías que puedes vender con Zeply"
      className="zeply-cat-ticker"
      style={{
        backgroundColor: C.fondo, borderBottom: `1px solid ${C.borde}`,
        padding: '16px 0', overflow: 'hidden',
        maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <div className="zeply-cat-track" style={{ display: 'flex', width: 'max-content' }}>
        <Row />
        <Row ariaHidden />
        <Row ariaHidden />
      </div>
      <style>{`
        @keyframes zeply-cat-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-33.3333%); }
        }
        .zeply-cat-track { animation: zeply-cat-scroll 30s linear infinite; }
        .zeply-cat-ticker:hover .zeply-cat-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .zeply-cat-track { animation: none; }
        }
      `}</style>
    </section>
  );
}
