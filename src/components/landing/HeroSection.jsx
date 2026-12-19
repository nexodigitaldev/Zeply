import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Check, CreditCard, ShoppingBag } from 'lucide-react';
import { C, FONT_DISPLAY, WhatsAppIcon, wrap } from './theme';

// Hero del mockup aprobado: tienda de ejemplo Aura Joyas (collar de perlas),
// flotantes «Pago en línea» y «Pedido confirmado», sin selector de nichos.
export default function HeroSection() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 160, damping: 20 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 160, damping: 20 });
  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <section style={{
      backgroundColor: C.fondo,
      backgroundImage: 'radial-gradient(rgba(6,71,232,0.10) 1.2px, transparent 1.2px)',
      backgroundSize: '26px 26px',
    }}>
      <div style={{ ...wrap, paddingTop: 72, paddingBottom: 112 }} className="zeply-hero-grid">
        <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, backgroundColor: C.blanco,
            border: `1px solid ${C.borde}`, color: C.tinta, fontWeight: 700, fontSize: '0.85rem',
            padding: '7px 14px', borderRadius: 999,
          }}>
            <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: C.menta }} />
            Prueba 7 días gratis · Sin tarjeta
          </span>
          <h1 style={{
            fontFamily: FONT_DISPLAY, fontSize: 'clamp(2.4rem, 5.2vw, 3.9rem)', lineHeight: 1.05,
            letterSpacing: '-0.025em', color: C.tinta, margin: '22px 0 20px', fontWeight: 800,
          }}>
            Tu tienda online, vendiendo por{' '}
            <span style={{ color: C.azul }}>WhatsApp</span> y en{' '}
            <span style={{ position: 'relative', whiteSpace: 'nowrap' }}>
              automático
              <svg aria-hidden="true" viewBox="0 0 220 12" preserveAspectRatio="none"
                style={{ position: 'absolute', left: 0, right: 0, bottom: -6, width: '100%', height: 10 }}>
                <path d="M3 9 C 60 3, 160 3, 217 7" fill="none" stroke={C.menta} strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p style={{ fontSize: '1.08rem', lineHeight: 1.65, color: C.textoSuave, margin: '0 0 30px', maxWidth: 560 }}>
            Crea tu catálogo en minutos, comparte tu enlace y recibe pedidos por WhatsApp
            o pagos en línea según tu plan. Sin programar, sin comisiones escondidas y con
            precios claros en pesos colombianos.
          </p>
          <div className="zeply-hero-ctas">
            <Link to="/registro" style={{
              backgroundColor: C.azul, color: C.blanco, textDecoration: 'none', fontFamily: FONT_DISPLAY,
              fontWeight: 800, padding: '16px 26px', borderRadius: 999,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              Crear mi tienda gratis <ArrowRight size={17} strokeWidth={2.6} />
            </Link>
            <a href="#como-funciona" style={{
              backgroundColor: C.blanco, color: C.tinta, border: '1px solid #C9D6EA', textDecoration: 'none',
              fontFamily: FONT_DISPLAY, fontWeight: 800, padding: '16px 26px', borderRadius: 999,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              Ver cómo funciona
            </a>
          </div>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginTop: 26, fontSize: '0.92rem', color: '#33465E', fontWeight: 600 }}>
            {['7 días gratis, sin tarjeta', '0% de comisión', 'Precios en COP'].map((t) => (
              <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Check size={16} color="#0B7A5C" strokeWidth={3} /> {t}
              </span>
            ))}
          </div>
          <p style={{ fontSize: '0.9rem', color: C.textoTenue, margin: '20px 0 0' }}>
            Para relojes, joyería, perfumes, gafas, bolsos, belleza, suplementos, ropa y más.
          </p>
        </motion.div>

        <div className="zeply-hero-store" style={{ position: 'relative', perspective: 900, marginBottom: 44 }}
          onPointerMove={onMove} onPointerLeave={onLeave}>
          <motion.div style={{
            rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: 'preserve-3d',
            backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 26,
            boxShadow: '0 28px 60px rgba(7,17,31,0.16)', overflow: 'hidden',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span aria-hidden="true" style={{
                  width: 42, height: 42, borderRadius: 12, backgroundColor: C.tinta, color: C.blanco,
                  fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: '1.1rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>A</span>
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.tinta }}>Aura Joyas</div>
                  <div style={{ fontSize: '0.8rem', color: C.textoTenue }}>Joyería y bisutería</div>
                </div>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, backgroundColor: '#F1F5FA', borderRadius: 999, padding: '6px 11px', fontSize: '0.8rem', fontWeight: 700, color: C.tinta }}>
                <ShoppingBag size={14} /> Carrito · 1
              </span>
            </div>
            <div style={{ aspectRatio: '16 / 10', backgroundColor: '#EEF2F7', overflow: 'hidden' }}>
              <img src="/landing/joyeria.svg" alt="Collar de perlas Aura en foto de producto" loading="eager"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <div style={{ padding: 18 }}>
              <div style={{ fontWeight: 700, color: C.tinta }}>Collar de perlas Aura</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: '1.6rem', fontWeight: 800, color: C.tinta, margin: '6px 0 2px' }}>$129.000 COP</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0B7A5C' }}>Envío a todo Colombia</div>
              <div className="zeply-store-ctas">
                <Link to="/registro" style={{
                  backgroundColor: C.azul, color: C.blanco, textDecoration: 'none', textAlign: 'center',
                  fontFamily: FONT_DISPLAY, fontWeight: 800, padding: '13px 8px', borderRadius: 12, fontSize: '0.95rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>Comprar ahora</Link>
                <Link to="/registro" style={{
                  backgroundColor: C.whatsapp, color: '#06351B', textDecoration: 'none', textAlign: 'center',
                  fontFamily: FONT_DISPLAY, fontWeight: 800, padding: '13px 8px', borderRadius: 12, fontSize: '0.95rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                }}><WhatsAppIcon size={18} /> Pedir por WhatsApp</Link>
              </div>
            </div>
          </motion.div>

          <motion.div animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', right: -10, top: '38%', backgroundColor: C.blanco,
              border: `1px solid ${C.borde}`, borderRadius: 14, padding: '10px 14px',
              boxShadow: '0 14px 32px rgba(7,17,31,0.16)', display: 'flex', gap: 10, alignItems: 'center',
            }}>
            <span style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: '#EEF4FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CreditCard size={18} color={C.azul} />
            </span>
            <span>
              <strong style={{ display: 'block', fontSize: '0.86rem', color: C.tinta }}>Pago en línea</strong>
              <span style={{ fontSize: '0.78rem', color: C.textoTenue }}>Según tu plan</span>
            </span>
          </motion.div>

          <motion.div animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            style={{
              position: 'absolute', left: -12, bottom: -34, backgroundColor: C.blanco,
              border: `1px solid ${C.borde}`, borderRadius: 14, padding: '10px 14px',
              boxShadow: '0 14px 32px rgba(7,17,31,0.16)', display: 'flex', gap: 10, alignItems: 'center',
            }}>
            <span style={{ width: 34, height: 34, borderRadius: 999, backgroundColor: '#EAF7F2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={18} color="#0B7A5C" strokeWidth={3} />
            </span>
            <span>
              <strong style={{ display: 'block', fontSize: '0.86rem', color: C.tinta }}>Pedido confirmado</strong>
              <span style={{ fontSize: '0.78rem', color: C.textoTenue }}>Pedido por WhatsApp confirmado</span>
            </span>
          </motion.div>
        </div>
      </div>
      <style>{`
        .zeply-hero-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 56px; align-items: center; padding-top: 96px; padding-bottom: 112px; }
        .zeply-hero-ctas { display: flex; gap: 12px; flex-wrap: wrap; }
        .zeply-store-ctas { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 16px; }
        @media (max-width: 1020px) {
          .zeply-hero-grid { grid-template-columns: 1fr; gap: 44px; padding-top: 40px !important; padding-bottom: 84px !important; }
          .zeply-hero-store { max-width: 560px; width: 100%; margin-left: auto; margin-right: auto; }
        }
        @media (max-width: 620px) {
          .zeply-hero-grid { padding-top: 32px !important; padding-bottom: 72px !important; }
          .zeply-hero-ctas { flex-direction: column; }
          .zeply-hero-ctas a { width: 100%; box-sizing: border-box; }
          .zeply-store-ctas { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
