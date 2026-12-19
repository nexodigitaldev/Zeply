import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { C, FONT_DISPLAY, Reveal, wrap } from './theme';

// CTA final del mockup: tarjeta oscura redondeada dentro del contenedor,
// círculos decorativos menta en las esquinas.
export default function CtaSection() {
  return (
    <section className="zeply-section" style={{ backgroundColor: C.fondo, padding: '92px 0' }}>
      <div style={wrap}>
        <Reveal>
          <div className="zeply-cta-card" style={{
            position: 'relative', overflow: 'hidden', backgroundColor: C.tinta,
            borderRadius: 34, padding: 'clamp(44px, 7vw, 76px) clamp(24px, 6vw, 72px)',
            textAlign: 'center',
          }}>
            <span aria-hidden="true" style={{
              position: 'absolute', width: 280, height: 280, borderRadius: 999,
              border: '2px solid rgba(22,199,154,0.35)', left: -120, top: -140,
            }} />
            <span aria-hidden="true" style={{
              position: 'absolute', width: 320, height: 320, borderRadius: 999,
              border: '2px solid rgba(22,199,154,0.30)', right: -140, bottom: -180,
            }} />
            <div style={{ position: 'relative', maxWidth: 720, margin: '0 auto' }}>
              <h2 style={{
                fontFamily: FONT_DISPLAY, fontSize: 'clamp(2rem, 4.4vw, 3rem)', fontWeight: 800,
                letterSpacing: '-0.02em', color: C.blanco, margin: '0 0 16px', lineHeight: 1.12,
              }}>
                Tu próxima venta puede llegar mientras duermes
              </h2>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.65, color: '#C7D2E3', margin: '0 0 30px' }}>
                Crea tu tienda hoy, pruébala 7 días gratis sin tarjeta y empieza a recibir
                pedidos por WhatsApp y en automático.
              </p>
              <div className="zeply-cta-btns">
                <Link to="/registro" style={{
                  backgroundColor: C.menta, color: C.tinta, textDecoration: 'none', fontFamily: FONT_DISPLAY,
                  fontWeight: 800, padding: '16px 28px', borderRadius: 999,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}>
                  Crear mi tienda gratis <ArrowRight size={17} strokeWidth={2.6} />
                </Link>
                <a href="#precios" style={{
                  backgroundColor: C.blanco, color: C.tinta, textDecoration: 'none', fontFamily: FONT_DISPLAY,
                  fontWeight: 800, padding: '16px 28px', borderRadius: 999,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  Ver planes y precios
                </a>
              </div>
              <div style={{ display: 'flex', gap: 22, justifyContent: 'center', flexWrap: 'wrap', marginTop: 28, fontSize: '0.92rem', color: '#C7D2E3', fontWeight: 600 }}>
                {['Sin tarjeta', '0% de comisión', 'Precios en COP'].map((t) => (
                  <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Check size={16} color={C.menta} strokeWidth={3} /> {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`
        .zeply-cta-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
        @media (max-width: 620px) {
          .zeply-cta-card { border-radius: 26px !important; }
          .zeply-cta-btns { flex-direction: column; }
          .zeply-cta-btns a { width: 100%; box-sizing: border-box; }
        }
      `}</style>
    </section>
  );
}
