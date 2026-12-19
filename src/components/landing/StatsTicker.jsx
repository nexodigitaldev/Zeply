import React from 'react';
import { BadgePercent, CalendarCheck, MessageCircle, Wallet } from 'lucide-react';
import { C, FONT_DISPLAY, Reveal, wrap } from './theme';

// Franja de confianza con beneficios reales y verificables (sin cifras de marketing).
const ITEMS = [
  { icon: CalendarCheck, title: '7 días gratis', text: 'Prueba completa sin tarjeta de crédito.' },
  { icon: BadgePercent, title: '0% comisión por venta', text: 'Solo pagas tu plan mensual en COP.' },
  { icon: MessageCircle, title: 'WhatsApp + automático', text: 'Pedidos por chat o pago en línea, según tu plan.' },
  { icon: Wallet, title: 'Precios en pesos', text: 'Planes desde $21.900 COP al mes.' },
];

export default function StatsTicker() {
  return (
    <section style={{ backgroundColor: C.fondo, padding: '36px 0' }}>
      <div style={wrap} className="zeply-trust-grid">
        {ITEMS.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.07}>
            <div style={{ backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 14, padding: 18, height: '100%' }}>
              <it.icon size={22} color={C.azul} />
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.tinta, margin: '10px 0 4px' }}>{it.title}</div>
              <div style={{ fontSize: '0.88rem', lineHeight: 1.55, color: C.textoSuave }}>{it.text}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <style>{`
        .zeply-trust-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
        @media (max-width: 860px) { .zeply-trust-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 480px) { .zeply-trust-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
