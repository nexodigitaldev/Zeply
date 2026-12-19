import React from 'react';
import { C, FONT_DISPLAY, Reveal, SectionHead, wrap } from './theme';

// Cómo funciona (4 pasos) + Tiendas por nicho, textos exactos del mockup.
const STEPS = [
  { n: '01', title: 'Crea tu cuenta', tag: '7 días gratis', text: 'Regístrate y prueba Zeply 7 días gratis, sin tarjeta. Tu tienda queda lista desde el primer día.' },
  { n: '02', title: 'Sube tus productos', text: 'Foto, nombre, precio y variantes de talla, color o stock según tu plan. Así de simple.' },
  { n: '03', title: 'Comparte tu enlace', text: 'Publica tu tienda en Instagram, TikTok, estados de WhatsApp o con tu código QR.' },
  { n: '04', title: 'Recibe pedidos', tag: '0% comisión', text: 'Por WhatsApp en todos los planes, y con pago en línea automático según el plan que elijas.' },
];

const STORES = [
  { name: 'Tempo Relojes', niche: 'Relojes', img: '/landing/reloj.svg', alt: 'Reloj de acero en foto de producto',
    desc: 'Relojes con foto grande, precio claro y pedido directo a tu WhatsApp.', product: 'Reloj de acero Tempo', price: '$249.000' },
  { name: 'Aura Joyas', niche: 'Joyería', img: '/landing/joyeria.svg', alt: 'Collar de perlas en foto de producto',
    desc: 'Joyería y bisutería con una vitrina elegante que genera confianza.', product: 'Collar de perlas Aura', price: '$129.000' },
  { name: 'Esencia Pura', niche: 'Perfumes', img: '/assets/fragrance-noir/hero-bleu.jpg', alt: 'Perfume en foto de producto',
    desc: 'Perfumes con variantes y envío a todo Colombia desde tu enlace.', product: 'Perfume ámbar Esencia', price: '$159.000' },
  { name: 'Óptica Prisma', niche: 'Gafas', img: '/landing/gafas.svg', alt: 'Gafas de sol en foto de producto',
    desc: 'Gafas con catálogo visual y pedidos sin que te escriban uno por uno.', product: 'Gafas de sol Prisma', price: '$119.000' },
  { name: 'Casa Cuero', niche: 'Bolsos', img: '/landing/bolso.svg', alt: 'Bolso de cuero en foto de producto',
    desc: 'Bolsos y marroquinería con tu marca al frente y dominio propio.', product: 'Bolso de cuero Casa', price: '$289.000' },
  { name: 'Vida Natural', niche: 'Belleza', img: '/landing/belleza.svg', alt: 'Producto de belleza en foto',
    desc: 'Belleza, productos naturales y suplementos con venta automática.', product: 'Set natural Vida', price: '$89.000' },
];

export default function StoreShowcase() {
  return (
    <>
      <section id="como-funciona" style={{ backgroundColor: C.fondo, padding: '92px 0' }} className="zeply-section">
        <div style={wrap}>
          <SectionHead
            eyebrow="Cómo funciona"
            title="De cero a vendiendo, en cuatro pasos"
            sub="Sin programar y sin depender de que te respondan un mensaje para montar tu tienda. Tú subes tus productos y Zeply se encarga de la vitrina."
          />
          <div className="zeply-steps-grid">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.07} style={{ height: '100%' }}>
                <div style={{ backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 20, padding: 24, height: '100%', boxSizing: 'border-box' }}>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: '2.4rem', fontWeight: 800, color: '#D7E4F8', lineHeight: 1, marginBottom: 16 }}>{s.n}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: '1.05rem', color: C.tinta }}>{s.title}</span>
                    {s.tag && (
                      <span style={{ backgroundColor: '#EAF7F2', color: '#0B7A5C', fontSize: '0.72rem', fontWeight: 800, padding: '3px 9px', borderRadius: 999 }}>{s.tag}</span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.92rem', lineHeight: 1.6, color: C.textoSuave }}>{s.text}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="nichos" style={{ backgroundColor: C.blanco, padding: '92px 0', borderTop: `1px solid ${C.borde}`, borderBottom: `1px solid ${C.borde}` }} className="zeply-section">
        <div style={wrap}>
          <SectionHead
            eyebrow="Tiendas por nicho"
            title="Así se vería tu tienda, vendas lo que vendas"
            sub="Ejemplos de vitrina por categoría. Tu marca, tus fotos y tus precios, con una tienda que se ve profesional en el celular de tus clientes."
          />
          <div className="zeply-stores-grid">
            {STORES.map((s, i) => (
              <Reveal key={s.name} delay={(i % 3) * 0.07} style={{ height: '100%' }}>
                <article className="zeply-store-card" style={{
                  backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 22,
                  overflow: 'hidden', height: '100%', boxSizing: 'border-box',
                  display: 'flex', flexDirection: 'column',
                }}>
                  <div style={{ aspectRatio: '16 / 10', backgroundColor: '#EEF2F7', overflow: 'hidden' }}>
                    <img src={s.img} alt={s.alt} loading="lazy" className="zeply-store-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <div style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: '1.05rem', color: C.tinta }}>{s.name}</span>
                      <span style={{ backgroundColor: '#EEF4FF', color: C.azul, fontSize: '0.74rem', fontWeight: 800, padding: '4px 10px', borderRadius: 999, whiteSpace: 'nowrap' }}>{s.niche}</span>
                    </div>
                    <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: C.textoSuave, margin: '10px 0 16px', flex: 1 }}>{s.desc}</p>
                    <div style={{ borderTop: `1px solid ${C.borde}`, paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                      <span style={{ fontSize: '0.88rem', color: C.textoTenue }}>{s.product}</span>
                      <strong style={{ fontFamily: FONT_DISPLAY, color: C.tinta, whiteSpace: 'nowrap' }}>{s.price}</strong>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .zeply-steps-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
        .zeply-stores-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        .zeply-store-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .zeply-store-card:hover { transform: translateY(-5px); box-shadow: 0 18px 40px rgba(7,17,31,0.12); }
        .zeply-store-img { transition: transform 0.45s ease; }
        .zeply-store-card:hover .zeply-store-img { transform: scale(1.05); }
        @media (max-width: 1020px) {
          .zeply-steps-grid { grid-template-columns: repeat(2, 1fr); }
          .zeply-stores-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 620px) {
          .zeply-steps-grid, .zeply-stores-grid { grid-template-columns: 1fr; }
          .zeply-section { padding: 66px 0 !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .zeply-store-card, .zeply-store-img { transition: none; }
          .zeply-store-card:hover { transform: none; }
          .zeply-store-card:hover .zeply-store-img { transform: none; }
        }
      `}</style>
    </>
  );
}
