import React from 'react';
import { BarChart3, Globe, Headset, QrCode, Zap } from 'lucide-react';
import { C, FONT_DISPLAY, Reveal, SectionHead, WhatsAppIcon, wrap } from './theme';
import RoiCalculator from './RoiCalculator';

// Beneficios reales del sistema actual, indicando el plan cuando aplica
// (mockup aprobado 2026-12-19). WhatsApp con su logo original.
const FEATURES = [
  {
    icon: WhatsAppIcon, iconColor: C.whatsapp,
    title: 'Pedidos por WhatsApp',
    text: 'Tu cliente elige el producto y el pedido te llega a tu WhatsApp, listo para cerrar la venta. Sin límites en el plan Básico.',
  },
  {
    icon: Zap,
    title: 'Venta automática 24/7',
    text: 'Con checkout y pasarelas en el plan Pro VIP, tu tienda cobra en línea aunque estés dormido o ocupado.',
  },
  {
    icon: Globe,
    title: 'Tu dominio propio',
    text: 'Desde el plan Starter tu tienda vive en tu propio dominio, con tu marca al frente y sin depender de nadie.',
  },
  {
    icon: QrCode,
    title: 'Código QR para tu local',
    text: 'Imprime tu QR y tus clientes abren tu catálogo desde la vitrina, el empaque o tu tarjeta.',
  },
  {
    icon: BarChart3,
    title: 'Analíticas claras',
    text: 'En el plan Pro VIP ves cómo se mueve tu tienda para decidir con datos, no a ciegas.',
  },
  {
    icon: Headset,
    title: 'Soporte que responde',
    text: 'Soporte estándar en Básico, prioritario en Starter y asesor VIP 24/7 en Pro VIP.',
  },
];

// Una sola sección: izquierda las 6 tarjetas de beneficios en 2 columnas
// con filas estiradas, derecha la calculadora; ambas columnas a la misma
// altura, sin hueco entre ellas.
export default function FeaturesGrid() {
  return (
    <section
      id="beneficios"
      className="zeply-section" style={{ backgroundColor: C.fondo, padding: '92px 0' }}
    >
      <div style={wrap}>
        <SectionHead
          eyebrow="Beneficios"
          title="Todo lo que tu negocio necesita para vender en línea"
          sub="Dos formas de vender en la misma tienda: el trato cercano de WhatsApp y la venta automática en línea, según tu plan."
        />
        <div className="zeply-benefits-grid">
          <div className="zeply-features-grid">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 0.06} style={{ height: '100%' }}>
                <div style={{
                  backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 20,
                  padding: 24, height: '100%', boxSizing: 'border-box',
                }}>
                  <span style={{
                    width: 46, height: 46, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backgroundColor: ['#EAF7F2', '#EEF4FF', '#E8EDF5'][i % 3],
                  }}>
                    <f.icon size={23} color={f.iconColor || [ '#0B7A5C', C.azul, C.tinta][i % 3]} />
                  </span>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.tinta, margin: '12px 0 6px' }}>{f.title}</div>
                  <div style={{ fontSize: '0.9rem', lineHeight: 1.6, color: C.textoSuave }}>{f.text}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} style={{ height: '100%' }} className="zeply-calc-wrap">
            <RoiCalculator />
          </Reveal>
        </div>
      </div>
      <style>{`
        .zeply-benefits-grid {
          display: grid; grid-template-columns: 1.15fr 1fr; gap: 22px; align-items: stretch;
        }
        .zeply-features-grid {
          display: grid; grid-template-columns: repeat(2, 1fr);
          grid-auto-rows: 1fr; gap: 18px; height: 100%;
        }
        @media (max-width: 1020px) {
          .zeply-benefits-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 620px) {
          .zeply-features-grid { grid-template-columns: 1fr; grid-auto-rows: auto; }
        }
      `}</style>
    </section>
  );
}
