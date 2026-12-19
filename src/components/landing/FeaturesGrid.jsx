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
    text: 'El pedido llega a tu WhatsApp con productos, variantes, datos de envío y total, listo para despachar. En todos los planes, sin límites.',
  },
  {
    icon: Zap,
    title: 'Venta automática 24/7',
    text: 'Con checkout y pasarelas de pago en línea, tu tienda vende sola a cualquier hora. Incluido en el plan Pro VIP.',
  },
  {
    icon: Globe,
    title: 'Tu dominio propio',
    text: 'Conecta tu dominio .com o .co desde el plan Starter. En Básico, tu tienda usa un subdominio de Zeply.',
  },
  {
    icon: QrCode,
    title: 'Código QR para tu local',
    text: 'Imprímelo y pégalo en tu local, bolsas y tarjetas: tus clientes escanean y te compran. QR estándar desde el plan Básico.',
  },
  {
    icon: BarChart3,
    title: 'Analíticas claras',
    text: 'Mira las visitas y ventas de tu tienda para decidir con datos, no a ciegas. Incluido en el plan Pro VIP.',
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
      style={{ backgroundColor: C.fondo, padding: '64px 0', borderTop: `1px solid ${C.borde}` }}
    >
      <div style={wrap}>
        <SectionHead
          eyebrow="Beneficios"
          title="Todo lo que tu tienda necesita para vender"
          sub="Funciones reales de Zeply hoy, con el plan en el que están incluidas, y la cuenta clara de lo que pagas hoy en comisiones."
        />
        <div className="zeply-benefits-grid">
          <div className="zeply-features-grid">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 0.06} style={{ height: '100%' }}>
                <div style={{
                  backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 14,
                  padding: 20, height: '100%', boxSizing: 'border-box',
                }}>
                  <f.icon size={24} color={f.iconColor || C.azul} />
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.tinta, margin: '12px 0 6px' }}>{f.title}</div>
                  <div style={{ fontSize: '0.9rem', lineHeight: 1.6, color: C.textoSuave }}>{f.text}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} style={{ height: '100%' }}>
            <RoiCalculator />
          </Reveal>
        </div>
      </div>
      <style>{`
        .zeply-benefits-grid {
          display: grid; grid-template-columns: 1.3fr 1fr; gap: 16px; align-items: stretch;
        }
        .zeply-features-grid {
          display: grid; grid-template-columns: repeat(2, 1fr);
          grid-auto-rows: 1fr; gap: 14px; height: 100%;
        }
        @media (max-width: 1020px) {
          .zeply-benefits-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 560px) {
          .zeply-features-grid { grid-template-columns: 1fr; grid-auto-rows: auto; }
        }
      `}</style>
    </section>
  );
}
