import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Plus } from 'lucide-react';
import { C, FONT_DISPLAY, Reveal, wrap } from './theme';

const FAQS = [
  {
    q: '¿Cómo vendo con Zeply: por WhatsApp o en automático?',
    a: 'De las dos formas, según tu plan. En todos los planes recibes pedidos estructurados en tu WhatsApp. En el plan Pro VIP además vendes en automático en línea con checkout y pasarelas de pago (Wompi, PSE, Nequi), las 24 horas.',
  },
  {
    q: '¿Zeply cobra comisiones por cada venta?',
    a: 'No. Zeply cobra 0% de comisión por venta. El dinero de tus productos es tuyo; solo pagas la mensualidad de tu plan en pesos colombianos.',
  },
  {
    q: '¿Qué es la revista digital Flipbook 3D?',
    a: 'Es tu catálogo como revista digital interactiva: tus clientes la hojean y tocan un producto para pedirlo. Está incluida desde el plan Starter.',
  },
  {
    q: '¿Cuántos productos puedo subir?',
    a: 'Depende de tu plan: hasta 30 productos en Básico, hasta 100 en Starter y más de 200 / catálogo ilimitado en Pro VIP.',
  },
  {
    q: '¿Puedo usar mi propio dominio?',
    a: 'Sí, desde el plan Starter puedes conectar tu dominio propio (.com, .co). En el plan Básico tu tienda usa un subdominio de Zeply.',
  },
  {
    q: '¿Puedo probar Zeply gratis antes de pagar?',
    a: 'Sí. Tienes 7 días de prueba gratuita sin ingresar tarjeta de crédito: crea tu tienda, sube tus productos y empieza a recibir pedidos hoy mismo.',
  },
];

// FAQ editorial asimétrica (mockup aprobado 2026-12-19): título grande a la
// izquierda, fijo al hacer scroll, con texto de apoyo y botón a registro;
// acordeón numerado 01–06 a la derecha, con líneas finas. Nada centrado.
export default function FaqAccordion() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" style={{ backgroundColor: C.fondo, padding: '72px 0' }}>
      <div style={wrap}>
        <div className="zeply-faq-grid">
          <div className="zeply-faq-side">
            <div style={{
              fontFamily: FONT_DISPLAY, fontSize: '0.78rem', fontWeight: 800,
              letterSpacing: '0.08em', textTransform: 'uppercase', color: C.azul, marginBottom: 14,
            }}>
              Preguntas frecuentes
            </div>
            <h2 style={{
              fontFamily: FONT_DISPLAY, fontSize: 'clamp(2.1rem, 4.4vw, 3.3rem)', fontWeight: 800,
              letterSpacing: '-0.025em', lineHeight: 1.08, color: C.tinta, margin: '0 0 18px',
            }}>
              Lo que necesitas saber
            </h2>
            <p style={{ fontSize: '1rem', lineHeight: 1.65, color: C.textoSuave, margin: '0 0 26px', maxWidth: 380 }}>
              Lo esencial sobre cómo vendes, comisiones, dominio y prueba gratis. La mejor forma de salir de dudas es probarla: 7 días gratis, sin tarjeta.
            </p>
            <Link
              to="/registro"
              style={{
                backgroundColor: C.azul, color: C.blanco, textDecoration: 'none',
                fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: '0.95rem',
                padding: '13px 20px', borderRadius: 999,
                display: 'inline-flex', alignItems: 'center', gap: 8,
              }}
            >
              Crear mi tienda gratis <ArrowRight size={16} strokeWidth={2.6} />
            </Link>
          </div>

          <Reveal>
            <div>
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div
                    key={f.q}
                    style={{
                      borderTop: `1px solid ${C.borde}`,
                      borderBottom: i === FAQS.length - 1 ? `1px solid ${C.borde}` : 'none',
                    }}
                  >
                    <button
                      type="button" aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      style={{
                        width: '100%', display: 'grid',
                        gridTemplateColumns: '44px 1fr 28px', alignItems: 'center', gap: 8,
                        background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
                        padding: '20px 0',
                      }}
                    >
                      <span style={{
                        fontFamily: FONT_DISPLAY, fontSize: '0.8rem', fontWeight: 800,
                        letterSpacing: '0.06em', color: isOpen ? C.menta : C.textoTenue,
                        transition: 'color 0.25s ease',
                      }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span style={{
                        fontFamily: FONT_DISPLAY, fontWeight: 700,
                        fontSize: 'clamp(1rem, 1.8vw, 1.12rem)', lineHeight: 1.35,
                        color: isOpen ? C.azul : C.tinta, transition: 'color 0.25s ease',
                      }}>
                        {f.q}
                      </span>
                      <Plus
                        size={20} color={isOpen ? C.azul : C.textoTenue}
                        style={{
                          justifySelf: 'end', flexShrink: 0,
                          transform: isOpen ? 'rotate(45deg)' : 'none',
                          transition: reduce ? 'none' : 'transform 0.25s ease',
                        }}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="answer"
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="zeply-faq-answer" style={{
                            margin: 0, padding: '0 36px 22px 52px',
                            fontSize: '0.96rem', lineHeight: 1.7, color: C.textoSuave, maxWidth: 620,
                          }}>
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`
        .zeply-faq-grid {
          display: grid; grid-template-columns: 0.85fr 1.15fr;
          gap: clamp(32px, 6vw, 72px); align-items: start;
        }
        .zeply-faq-side { position: sticky; top: 104px; }
        @media (max-width: 880px) {
          .zeply-faq-grid { grid-template-columns: 1fr; }
          .zeply-faq-side { position: static; }
        }
        @media (max-width: 560px) {
          .zeply-faq-answer { padding-left: 0 !important; padding-right: 0 !important; }
        }
      `}</style>
    </section>
  );
}
