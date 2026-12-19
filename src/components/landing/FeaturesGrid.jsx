import React from 'react';
import { BookOpen, LayoutDashboard, MessageCircle, Palette, QrCode, BadgePercent, Globe, Truck } from 'lucide-react';
import { C, FONT_DISPLAY, Reveal, SectionHead, wrap } from './theme';

// Beneficios reales del sistema actual, indicando el plan cuando aplica.
const FEATURES = [
  { icon: MessageCircle, title: 'Pedidos a tu WhatsApp', text: 'El pedido llega estructurado con productos, variantes, datos de envío y total, listo para despachar.' },
  { icon: BadgePercent, title: '0% comisión por venta', text: 'No te quitamos porcentaje de tus ventas. Solo pagas la mensualidad de tu plan en COP.' },
  { icon: BookOpen, title: 'Revista Flipbook 3D', text: 'Tu catálogo como revista digital interactiva para compartir. Incluida desde el plan Starter.' },
  { icon: LayoutDashboard, title: 'Panel de tu tienda', text: 'Gestiona productos, fotos, precios, stock y estados de pedido desde el celular o el computador.' },
  { icon: Palette, title: 'Tu marca y tus colores', text: 'Logo, colores y banners de tu tienda según tu plan: 2, 3 o 6 banners promocionales.' },
  { icon: Globe, title: 'Dominio propio', text: 'Conecta tu dominio .com o .co desde el plan Starter. En Básico, subdominio Zeply.' },
  { icon: QrCode, title: 'Código QR de tu tienda', text: 'Compártelo en redes, bolsas, cajas y tarjetas para que te compren de nuevo fácil.' },
  { icon: Truck, title: 'Tarifas de envío a tu medida', text: 'Define tarifas personalizadas por barrio o ciudad desde el plan Starter.' },
];

export default function FeaturesGrid() {
  return (
    <section id="beneficios" style={{ backgroundColor: C.fondo, padding: '64px 0' }}>
      <div style={wrap}>
        <SectionHead
          eyebrow="Beneficios"
          title="Todo lo que tu tienda necesita para vender"
          sub="Funciones reales de Zeply hoy, con el plan en el que están incluidas."
        />
        <div className="zeply-features-grid">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.06}>
              <div style={{ backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 14, padding: 20, height: '100%' }}>
                <f.icon size={24} color={C.azul} />
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.tinta, margin: '12px 0 6px' }}>{f.title}</div>
                <div style={{ fontSize: '0.9rem', lineHeight: 1.6, color: C.textoSuave }}>{f.text}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .zeply-features-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
        @media (max-width: 980px) { .zeply-features-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 540px) { .zeply-features-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
