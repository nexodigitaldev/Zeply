import React from 'react';
import { C, FONT_DISPLAY } from './theme';

// Cinta editorial de categorías bajo el hero (pedido de Otto 2026-12-19).
// Nichos que se pueden vender con Zeply, no marcas de terceros.
const CATEGORIES = [
  'Relojes', 'Joyería', 'Perfumes', 'Gafas',
  'Bolsos', 'Belleza', 'Suplementos', 'Ropa', 'Bisutería', 'Productos naturales',
];

function Row({ ariaHidden = false }) {
  return (
    <div aria-hidden={ariaHidden || undefined} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
      {CATEGORIES.map((cat) => (
        <span key={cat} style={{ display: 'inline-flex', alignItems: 'center' }}>
          <span style={{
            fontFamily: FONT_DISPLAY, fontWeight: 800, letterSpacing: '0.02em',
            fontSize: '0.95rem', color: C.blanco,
            padding: '0 26px', whiteSpace: 'nowrap',
          }}>
            {cat}
          </span>
          <span aria-hidden="true" style={{ color: C.menta, fontSize: '0.8rem', flexShrink: 0 }}>✦</span>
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
        backgroundColor: C.tinta,
        padding: '18px 0', overflow: 'hidden',
      }}
    >
      <div className="zeply-cat-track" style={{ display: 'flex', width: 'max-content' }}>
        <Row />
        <Row ariaHidden />
      </div>
      <style>{`
        @keyframes zeply-cat-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .zeply-cat-track { animation: zeply-cat-scroll 26s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .zeply-cat-track { animation: none; }
        }
      `}</style>
    </section>
  );
}
