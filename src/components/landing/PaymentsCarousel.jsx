import React from 'react';
import { C, Reveal, SectionHead, wrap } from './theme';

// Carrusel de métodos de pago con logos ORIGINALES de cada marca
// (pedido de Otto 2026-12-19). Fuentes:
// Nequi y Bre-B: assets de wava.co (partner oficial); Bancolombia: SVG de
// bancolombia.com; Wompi: public-assets.wompi.com; Mercado Pago: kit
// oficial de mercadopago.cl; Wava: logo de wava.co; Visa, Mastercard y
// American Express: artwork original de marca (Wikimedia Commons, marcas
// de sus respectivos dueños; centros de marca oficiales bloquean descarga
// directa sin registro).
const METHODS = [
  { name: 'Nequi', src: '/pagos/nequi.svg', h: 38 },
  { name: 'Bancolombia', src: '/pagos/bancolombia.svg', h: 44 },
  { name: 'Bre-B', src: '/pagos/bre-b.svg', h: 50 },
  { name: 'Wompi', src: '/pagos/wompi.svg', h: 38 },
  { name: 'Mercado Pago', src: '/pagos/mercado-pago.svg', h: 54 },
  { name: 'Wava', src: '/pagos/wava.svg', h: 32 },
  { name: 'Visa', src: '/pagos/visa.svg', h: 34 },
  { name: 'Mastercard', src: '/pagos/mastercard.svg', h: 52 },
  { name: 'American Express', src: '/pagos/american-express.svg', h: 58 },
];

function Row({ ariaHidden = false }) {
  return (
    <div aria-hidden={ariaHidden || undefined} style={{ display: 'flex', gap: 16, paddingRight: 16, flexShrink: 0 }}>
      {METHODS.map((m) => (
        <div
          key={m.name}
          style={{
            backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 16,
            width: 196, height: 92, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '14px 22px',
          }}
        >
          <img
            src={m.src} alt={ariaHidden ? '' : `Logo ${m.name}`} loading="lazy"
            style={{ height: m.h, maxWidth: '100%', objectFit: 'contain', display: 'block' }}
          />
        </div>
      ))}
    </div>
  );
}

export default function PaymentsCarousel() {
  return (
    <section
      aria-label="Métodos de pago que puedes conectar"
      style={{ backgroundColor: C.fondo, padding: '64px 0', borderTop: `1px solid ${C.borde}` }}
    >
      <div style={wrap}>
        <SectionHead
          eyebrow="Pagos"
          title="Cobra con los métodos que tus clientes ya usan"
          sub="Conecta en tu tienda los métodos de pago disponibles según tu plan —incluidas tarjetas Visa, Mastercard y American Express vía pasarela— y vende por WhatsApp o en automático en línea. El plan Pro VIP incluye checkout con Wompi, PSE y Nequi."
        />
      </div>
      <Reveal>
        <div
          className="zeply-pay-ticker"
          style={{
            overflow: 'hidden',
            maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          }}
        >
          {/* Loop infinito sin huecos: 4 copias de la fila (9 métodos x
              212px = 1908px por copia). La animación mueve -50% (2 copias),
              así en pantallas anchas (1440+) siempre hay tarjetas cubriendo
              todo el ancho y ningún logo se ve dos veces a la vez. */}
          <div className="zeply-pay-track" style={{ display: 'flex', width: 'max-content' }}>
            <Row />
            <Row ariaHidden />
            <Row ariaHidden />
            <Row ariaHidden />
          </div>
        </div>
      </Reveal>
      <style>{`
        @keyframes zeply-pay-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .zeply-pay-track { animation: zeply-pay-scroll 64s linear infinite; will-change: transform; }
        .zeply-pay-ticker:hover .zeply-pay-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .zeply-pay-track { animation: none; }
        }
      `}</style>
    </section>
  );
}
