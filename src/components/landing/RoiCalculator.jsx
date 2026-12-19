import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { C, FONT_DISPLAY, Reveal, SectionHead, wrap } from './theme';

const fmt = (v) => `$${Math.round(v).toLocaleString('es-CO')} COP`;

// Simulador honesto: el usuario pone sus números y su meta de cierre.
// No promete conversiones: muestra el escenario que él mismo elige.
export default function RoiCalculator() {
  const [chats, setChats] = useState(30);
  const [ticket, setTicket] = useState(120000);
  const [cierreHoy, setCierreHoy] = useState(10);
  const [cierreMeta, setCierreMeta] = useState(20);

  const r = useMemo(() => {
    const pedidosHoy = chats * 30 * (cierreHoy / 100);
    const pedidosMeta = chats * 30 * (cierreMeta / 100);
    return {
      pedidosHoy, pedidosMeta,
      ventasHoy: pedidosHoy * ticket,
      ventasMeta: pedidosMeta * ticket,
    };
  }, [chats, ticket, cierreHoy, cierreMeta]);

  const slider = (label, value, set, min, max, step, display) => (
    <label style={{ display: 'block', marginBottom: 20 }}>
      <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', fontWeight: 600, color: C.tinta, marginBottom: 8 }}>
        {label} <strong style={{ fontFamily: FONT_DISPLAY }}>{display}</strong>
      </span>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => set(Number(e.target.value))}
        style={{ width: '100%', accentColor: C.azul }} />
    </label>
  );

  return (
    <section id="calculadora" style={{ backgroundColor: C.blanco, padding: '64px 0', borderTop: `1px solid ${C.borde}` }}>
      <div style={wrap}>
        <SectionHead
          eyebrow="Simulador"
          title="Calcula tu escenario de ventas"
          sub="Pon tus números reales y la meta de cierre que quieres lograr con tu tienda ordenada. Es tu escenario, no una promesa."
        />
        <Reveal>
          <div className="zeply-roi-grid">
            <div style={{ backgroundColor: C.fondo, border: `1px solid ${C.borde}`, borderRadius: 16, padding: 24 }}>
              {slider('Chats o consultas al día', chats, setChats, 5, 200, 1, `${chats} chats/día`)}
              {slider('Precio promedio por venta', ticket, setTicket, 30000, 600000, 5000, fmt(ticket))}
              {slider('Tu cierre actual de chats', cierreHoy, setCierreHoy, 1, 60, 1, `${cierreHoy}%`)}
              {slider('Meta de cierre con tu tienda', cierreMeta, setCierreMeta, 1, 80, 1, `${cierreMeta}%`)}
            </div>
            <div style={{ backgroundColor: C.tinta, borderRadius: 16, padding: 24, color: C.blanco, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontSize: '0.88rem', color: '#C7D2E3' }}>Hoy, con tu cierre actual</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: '1.5rem', fontWeight: 800, margin: '4px 0 18px' }}>
                {Math.round(r.pedidosHoy)} pedidos/mes · {fmt(r.ventasHoy)}
              </div>
              <div style={{ fontSize: '0.88rem', color: '#C7D2E3' }}>En tu escenario meta con Zeply</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: '1.5rem', fontWeight: 800, margin: '4px 0 18px', color: C.menta }}>
                {Math.round(r.pedidosMeta)} pedidos/mes · {fmt(r.ventasMeta)}
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.6, color: '#C7D2E3', margin: '0 0 20px' }}>
                Con 0% de comisión por venta: lo que cobras es tuyo, solo pagas tu plan.
              </p>
              <Link to="/registro" style={{ alignSelf: 'flex-start', backgroundColor: C.azul, color: C.blanco, textDecoration: 'none', fontFamily: FONT_DISPLAY, fontWeight: 700, padding: '13px 20px', borderRadius: 8 }}>
                Empezar gratis 7 días
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`
        .zeply-roi-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @media (max-width: 820px) { .zeply-roi-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
