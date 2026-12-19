import React from 'react';
import { Link } from 'react-router-dom';
import { C, FONT_DISPLAY, Reveal, SectionHead, wrap } from './theme';

const STEPS = [
  { n: '1', title: 'Crea tu tienda', text: 'Regístrate, pon tu logo, tus colores y tu enlace.' },
  { n: '2', title: 'Sube tus productos', text: 'Fotos, precios, variantes de talla y color, y stock, según tu plan.' },
  { n: '3', title: 'Elige cómo cobrar', text: 'Pedidos por WhatsApp o pago automático en línea con pasarelas, según tu plan.' },
  { n: '4', title: 'Comparte y vende', text: 'Tu enlace y tu código QR para redes, bolsas y tarjetas.' },
];

const STORES = [
  { name: 'Fragancia Noir', niche: 'Perfumes', img: '/assets/fragrance-noir/hero-bleu.jpg', alt: 'Perfume en foto de producto' },
  { name: 'Tiempo & Co', niche: 'Relojes', img: '/landing/reloj.svg', alt: 'Reloj en foto de producto' },
  { name: 'Vista Clara', niche: 'Gafas', img: '/landing/gafas.svg', alt: 'Gafas de sol en foto de producto' },
  { name: 'Aura Joyas', niche: 'Joyería', img: '/landing/joyeria.svg', alt: 'Collar de perlas en foto de producto' },
  { name: 'Cuero & Co', niche: 'Bolsos y cuero', img: '/landing/bolso.svg', alt: 'Bolso de cuero en foto de producto' },
  { name: 'Glow Skin', niche: 'Belleza', img: '/landing/belleza.svg', alt: 'Sérum facial en foto de producto' },
];

export default function StoreShowcase() {
  return (
    <section id="tiendas" style={{ backgroundColor: C.fondo, padding: '64px 0' }}>
      <div style={wrap}>
        <SectionHead
          eyebrow="Cómo funciona"
          title="Tu tienda lista en 4 pasos"
          sub="Sin programar y sin depender de nadie. El límite de productos depende de tu plan: 30, 100 o catálogo amplio en Pro VIP."
        />
        <div className="zeply-steps-grid" style={{ marginBottom: 44 }}>
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.07}>
              <div style={{ backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 14, padding: 18, height: '100%' }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', backgroundColor: '#EEF4FF', color: C.azul, fontFamily: FONT_DISPLAY, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>{s.n}</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.tinta, marginBottom: 6 }}>{s.title}</div>
                <div style={{ fontSize: '0.88rem', lineHeight: 1.55, color: C.textoSuave }}>{s.text}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <SectionHead
          eyebrow="Tiendas por nicho"
          title="Una tienda para lo que vendes"
          sub="Ejemplos de cómo se ve un catálogo Zeply según el nicho. Abre la demo real de perfumes y mírala por dentro."
        />
        <div className="zeply-stores-grid">
          {STORES.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 0.07}>
              <div style={{ backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 16, overflow: 'hidden', height: '100%' }}>
                <div style={{ height: 170, backgroundColor: '#EEF2F7' }}>
                  <img src={s.img} alt={s.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.tinta }}>{s.name}</div>
                    <div style={{ fontSize: '0.82rem', color: C.textoTenue }}>{s.niche}</div>
                  </div>
                  <Link to="/plantillas/perfumes-noir" style={{ color: C.azul, fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                    Ver demo
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .zeply-steps-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
        .zeply-stores-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        @media (max-width: 900px) {
          .zeply-steps-grid { grid-template-columns: repeat(2, 1fr); }
          .zeply-stores-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 540px) {
          .zeply-steps-grid, .zeply-stores-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
