import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { Check, ShoppingBag } from 'lucide-react';
import { C, FONT_DISPLAY, WhatsAppIcon, wrap } from './theme';

const NICHES = [
  {
    id: 'perfumes', label: 'Perfumes', store: 'Fragancia Noir', cat: 'Perfumes originales',
    product: 'Perfume Noir 100 ml', price: '$189.000 COP', order: 'Pago en línea aprobado, listo para despachar',
    img: '/assets/fragrance-noir/hero-bleu.jpg',
    alt: 'Botella de perfume en foto de producto',
  },
  {
    id: 'relojes', label: 'Relojes', store: 'Tiempo & Co', cat: 'Relojes originales',
    product: 'Reloj cronógrafo acero', price: '$349.000 COP', order: 'Pedido por WhatsApp confirmado',
    img: '/landing/reloj.svg',
    alt: 'Reloj de pulsera en foto de producto',
  },
  {
    id: 'gafas', label: 'Gafas', store: 'Vista Clara', cat: 'Gafas de sol',
    product: 'Gafas aviador clásicas', price: '$159.000 COP', order: 'Pago en línea aprobado, listo para despachar',
    img: '/landing/gafas.svg',
    alt: 'Gafas de sol en foto de producto',
  },
  {
    id: 'joyeria', label: 'Joyería', store: 'Aura Joyas', cat: 'Joyería y bisutería',
    product: 'Collar de perlas Aura', price: '$129.000 COP', order: 'Pedido por WhatsApp confirmado',
    img: '/landing/joyeria.svg',
    alt: 'Collar de perlas en foto de producto',
  },
];

export default function HeroSection() {
  const [niche, setNiche] = useState(NICHES[0]);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 160, damping: 20 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 160, damping: 20 });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <section style={{ backgroundColor: C.blanco, borderBottom: `1px solid ${C.borde}` }}>
      <div style={{ ...wrap, paddingTop: 56, paddingBottom: 56 }} className="zeply-hero-grid">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span style={{ display: 'inline-block', backgroundColor: '#EAF7F2', color: '#0B7A5C', fontWeight: 700, fontSize: '0.82rem', padding: '6px 12px', borderRadius: 999 }}>
            7 días gratis · Sin tarjeta de crédito
          </span>
          <h1 style={{ fontFamily: FONT_DISPLAY, fontSize: 'clamp(2rem, 4.6vw, 3.1rem)', lineHeight: 1.08, letterSpacing: '-0.02em', color: C.tinta, margin: '18px 0 16px', fontWeight: 800 }}>
            Tu tienda online, vendiendo por WhatsApp y en automático
          </h1>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.65, color: C.textoSuave, margin: '0 0 26px', maxWidth: 540 }}>
            Crea tu tienda en minutos, sin programar: tu catálogo en un solo enlace para
            recibir pedidos ordenados por WhatsApp o vender en línea las 24 horas con
            pago automático, según tu plan. Pruébala 7 días gratis, sin tarjeta.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/registro" style={{ backgroundColor: C.azul, color: C.blanco, textDecoration: 'none', fontFamily: FONT_DISPLAY, fontWeight: 700, padding: '14px 22px', borderRadius: 8 }}>
              Crear mi tienda gratis
            </Link>
            <Link to="/plantillas/perfumes-noir" style={{ backgroundColor: C.blanco, color: C.azul, border: `1px solid #C9D6EA`, textDecoration: 'none', fontFamily: FONT_DISPLAY, fontWeight: 700, padding: '14px 22px', borderRadius: 8 }}>
              Ver tienda demo
            </Link>
          </div>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginTop: 22, fontSize: '0.9rem', color: '#33465E', fontWeight: 600 }}>
            {['Precios en COP', '0% comisión por venta', 'Sin programar'].map((t) => (
              <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Check size={16} color="#0B7A5C" strokeWidth={3} /> {t}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 30 }} role="tablist" aria-label="Nicho de tienda">
            {NICHES.map((n) => (
              <button key={n.id} type="button" role="tab" aria-selected={niche.id === n.id} onClick={() => setNiche(n)}
                style={{
                  border: `1px solid ${niche.id === n.id ? C.tinta : '#D8E2EF'}`,
                  backgroundColor: niche.id === n.id ? C.tinta : C.blanco,
                  color: niche.id === n.id ? C.blanco : C.tinta,
                  borderRadius: 999, padding: '8px 14px', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
                }}>
                {n.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div style={{ position: 'relative', perspective: 900, marginBottom: 68 }} onPointerMove={onMove} onPointerLeave={onLeave}>
          <motion.div style={{
            rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: 'preserve-3d',
            backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 16,
            boxShadow: '0 18px 40px rgba(7,17,31,0.12)', overflow: 'hidden',
          }}>
            <AnimatePresence mode="wait">
              <motion.div key={niche.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #EEF2F7' }}>
                  <div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.tinta }}>{niche.store}</div>
                    <div style={{ fontSize: '0.8rem', color: C.textoTenue }}>{niche.cat}</div>
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, backgroundColor: '#F1F5FA', borderRadius: 999, padding: '5px 10px', fontSize: '0.8rem', fontWeight: 700, color: C.tinta }}>
                    <ShoppingBag size={14} /> Carrito · 1
                  </span>
                </div>
                <div style={{ height: 250, backgroundColor: '#EEF2F7', overflow: 'hidden' }}>
                  <img src={niche.img} alt={niche.alt} loading="eager"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div style={{ padding: 16 }}>
                  <div style={{ fontWeight: 700, color: C.tinta }}>{niche.product}</div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: '1.45rem', fontWeight: 800, color: C.tinta, margin: '6px 0 2px' }}>{niche.price}</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0B7A5C' }}>Envío a todo Colombia</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14 }}>
                    <Link to="/plantillas/perfumes-noir" style={{ backgroundColor: C.azul, color: C.blanco, textDecoration: 'none', textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, padding: '12px 8px', borderRadius: 8, fontSize: '0.92rem' }}>
                      Comprar ahora
                    </Link>
                    <Link to="/plantillas/perfumes-noir" style={{ backgroundColor: C.whatsapp, color: '#06351B', textDecoration: 'none', textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, padding: '12px 8px', borderRadius: 8, fontSize: '0.92rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                      <WhatsAppIcon size={17} /> Pedir por WhatsApp
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', left: -8, bottom: -60, backgroundColor: C.blanco,
              border: `1px solid ${C.borde}`, borderRadius: 12, padding: '10px 14px',
              boxShadow: '0 12px 28px rgba(7,17,31,0.14)', fontSize: '0.82rem', color: '#33465E', maxWidth: 260,
            }}>
            <strong style={{ color: '#0B7A5C' }}>● Pedido confirmado</strong>
            <div>{niche.order}</div>
          </motion.div>
        </div>
      </div>
      <style>{`
        .zeply-hero-grid { display: grid; grid-template-columns: 1.02fr 0.98fr; gap: 44px; align-items: center; }
        @media (max-width: 860px) {
          .zeply-hero-grid { grid-template-columns: 1fr; gap: 30px; padding-top: 36px !important; padding-bottom: 44px !important; }
        }
      `}</style>
    </section>
  );
}
