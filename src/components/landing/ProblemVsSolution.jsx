import React from 'react';
import { Check, X } from 'lucide-react';
import { C, FONT_DISPLAY, Reveal, SectionHead, wrap } from './theme';

const COLS = [
  {
    title: 'Solo chats sueltos', hot: false,
    points: [
      'Fotos sueltas sin catálogo ni precios claros',
      'Responder «¿precio?» todo el día',
      'Pedidos desordenados en el chat',
      'Si no respondes, el cliente se va',
    ],
  },
  {
    title: 'Tienda tradicional', hot: false,
    points: [
      'Planes en dólares que suben con el cambio',
      'Comisiones por cada venta',
      'Checkout largo con registro obligatorio',
      'Panel complejo para empezar',
    ],
  },
  {
    title: 'Con Zeply', hot: true,
    points: [
      'Catálogo en un enlace, con tu marca',
      'Pedido estructurado a tu WhatsApp',
      'Venta automática en línea según tu plan',
      '0% de comisión por venta, precios en COP',
    ],
  },
];

export default function ProblemVsSolution() {
  return (
    <section id="comparativa" style={{ backgroundColor: C.blanco, padding: '64px 0', borderTop: `1px solid ${C.borde}` }}>
      <div style={wrap}>
        <SectionHead
          eyebrow="Por qué Zeply"
          title="Vender con orden, sin complicarte"
          sub="Compara las formas de vender en línea en Colombia y elige la que te deja el dinero y el control a ti."
        />
        <div className="zeply-compare-grid">
          {COLS.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.08}>
              <div style={{
                height: '100%', borderRadius: 16, padding: 22,
                backgroundColor: col.hot ? C.tinta : C.fondo,
                border: `1px solid ${col.hot ? C.tinta : C.borde}`,
                color: col.hot ? C.blanco : C.tinta,
              }}>
                <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: '1.1rem', fontWeight: 800, margin: '0 0 16px' }}>{col.title}</h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {col.points.map((p) => (
                    <li key={p} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: '0.92rem', lineHeight: 1.5, color: col.hot ? '#E6EDF7' : C.textoSuave }}>
                      {col.hot
                        ? <Check size={17} color={C.menta} strokeWidth={3} style={{ flexShrink: 0, marginTop: 2 }} />
                        : <X size={17} color={C.textoTenue} style={{ flexShrink: 0, marginTop: 2 }} />}
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .zeply-compare-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        @media (max-width: 860px) { .zeply-compare-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
