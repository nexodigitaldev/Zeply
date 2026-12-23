import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import { C, FONT_DISPLAY, Reveal, WhatsAppIcon, wrap } from './theme';
import { DEFAULT_PLATFORM_SETTINGS, fetchPlatformSettings } from '../../lib/platformSettings';

const FAQS = [
  {
    q: '¿Necesito tarjeta para la prueba gratis?',
    a: 'No. Pruebas Zeply 7 días gratis sin registrar ninguna tarjeta de crédito. Si te gusta, eliges tu plan en pesos colombianos.',
  },
  {
    q: '¿Zeply me cobra comisión por cada venta?',
    a: 'No. Zeply cobra 0% de comisión sobre tus ventas: solo pagas tu plan fijo mensual. La pasarela de pago que conectes puede cobrar su propia tarifa según tu plan.',
  },
  {
    q: '¿Puedo vender solo por WhatsApp?',
    a: 'Sí. Desde el plan Básico recibes pedidos por WhatsApp sin límites. El plan Pro VIP suma checkout en línea con Wompi, PSE y Nequi para vender en automático.',
  },
  {
    q: '¿Mi tienda puede tener mi propio dominio?',
    a: 'Sí, desde el plan Starter tu tienda vive en tu propio dominio. En el plan Básico usas un subdominio de Zeply.',
  },
  {
    q: '¿Sirve para mi tipo de negocio?',
    a: 'Zeply sirve para relojes, joyería, perfumes, bisutería, gafas, productos naturales, suplementos, ropa, bolsos, belleza y más: cualquier catálogo que hoy vendas por chat.',
  },
  {
    q: '¿Necesito saber de tecnología?',
    a: 'No. Subes la foto, el precio y compartes tu enlace; los pedidos te llegan ordenados. Y tienes soporte según tu plan si necesitas ayuda.',
  },
];

// FAQ editorial asimétrica (mockup aprobado 2026-12-19): título grande a la
// izquierda, fijo al hacer scroll, con texto de apoyo y botón a registro;
// acordeón numerado 01–06 a la derecha, con líneas finas. Nada centrado.
export default function FaqAccordion() {
  const [open, setOpen] = useState(0);
  // WhatsApp de soporte definido por el maestro en Configuración (Supabase).
  const [supportWhatsapp, setSupportWhatsapp] = useState(DEFAULT_PLATFORM_SETTINGS.supportWhatsapp);
  useEffect(() => {
    fetchPlatformSettings().then(({ settings }) => {
      if (settings?.supportWhatsapp) setSupportWhatsapp(settings.supportWhatsapp);
    });
  }, []);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="zeply-section" style={{ backgroundColor: C.blanco, padding: '92px 0', borderTop: `1px solid ${C.borde}`, borderBottom: `1px solid ${C.borde}` }}>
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
              Lo que todos preguntan <span style={{ color: C.azul }}>antes de empezar</span>
            </h2>
            <p style={{ fontSize: '1rem', lineHeight: 1.65, color: C.textoSuave, margin: '0 0 26px', maxWidth: 380 }}>
              Las dudas de siempre, respondidas sin letra pequeña: precio, comisión, WhatsApp y dominio. Si la tuya no está aquí, pregúntanos directo.
            </p>
            <div style={{ borderTop: `1px solid ${C.borde}`, paddingTop: 24 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: '1.05rem', color: C.tinta, marginBottom: 6 }}>¿Te queda otra duda?</div>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: C.textoSuave, margin: '0 0 16px', maxWidth: 380 }}>
                Escríbenos por WhatsApp y te respondemos como personas, no con un robot.
              </p>
              <a
                href={`https://wa.me/57${supportWhatsapp}?text=Hola%2C%20tengo%20una%20duda%20sobre%20Zeply`}
                target="_blank" rel="noreferrer"
                style={{
                  backgroundColor: C.whatsapp, color: '#06351B', textDecoration: 'none',
                  fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: '0.95rem',
                  padding: '14px 20px', borderRadius: 999, width: '100%', boxSizing: 'border-box',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}
              >
                <WhatsAppIcon size={18} /> Preguntar por WhatsApp
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 16, fontSize: '0.9rem', fontWeight: 600, color: '#33465E' }}>
                <Check size={16} color="#0B7A5C" strokeWidth={3} /> Prueba 7 días gratis, sin tarjeta y con 0% de comisión.
              </div>
            </div>
          </div>

          <Reveal>
            <div>
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div
                    key={f.q}
                    style={{
                      borderTop: i === 0 ? `3px solid ${C.tinta}` : `1px solid ${C.borde}`,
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
                        letterSpacing: '0.06em', color: C.azul,
                        transition: 'color 0.25s ease',
                      }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span style={{
                        fontFamily: FONT_DISPLAY, fontWeight: 700,
                        fontSize: 'clamp(1rem, 1.8vw, 1.12rem)', lineHeight: 1.35,
                        color: C.tinta,
                      }}>
                        {f.q}
                      </span>
                      <span style={{
                        justifySelf: 'end', flexShrink: 0, width: 32, height: 32, borderRadius: 999,
                        border: `1px solid ${isOpen ? C.tinta : C.borde}`,
                        backgroundColor: isOpen ? C.tinta : C.blanco,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'background-color 0.25s ease',
                      }}>
                        <Plus
                          size={17} color={isOpen ? C.blanco : C.tinta}
                          style={{
                            transform: isOpen ? 'rotate(45deg)' : 'none',
                            transition: reduce ? 'none' : 'transform 0.25s ease',
                          }}
                        />
                      </span>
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
        @media (max-width: 1020px) {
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
