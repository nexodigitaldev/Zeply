import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { C, FONT_DISPLAY, Reveal, wrap } from './theme';

export default function CtaSection() {
  return (
    <section style={{ backgroundColor: C.tinta, padding: '64px 0' }}>
      <div style={{ ...wrap, textAlign: 'center', maxWidth: 760 }}>
        <Reveal>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.02em', color: C.blanco, margin: '0 0 14px', lineHeight: 1.15 }}>
            Tu tienda puede estar vendiendo hoy
          </h2>
          <p style={{ fontSize: '1.02rem', lineHeight: 1.65, color: '#C7D2E3', margin: '0 0 26px' }}>
            Crea tu tienda, sube tus productos y vende por WhatsApp o en automático,
            según tu plan.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/registro" style={{ backgroundColor: C.azul, color: C.blanco, textDecoration: 'none', fontFamily: FONT_DISPLAY, fontWeight: 700, padding: '14px 24px', borderRadius: 8 }}>
              Crear mi tienda gratis
            </Link>
            <Link to="/portal/login" style={{ backgroundColor: 'transparent', color: C.blanco, border: '1px solid #2A3A52', textDecoration: 'none', fontFamily: FONT_DISPLAY, fontWeight: 700, padding: '14px 24px', borderRadius: 8 }}>
              Ya tengo tienda
            </Link>
          </div>
          <div style={{ display: 'flex', gap: 18, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24, fontSize: '0.9rem', color: '#C7D2E3', fontWeight: 600 }}>
            {['7 días de prueba completa', 'Sin tarjeta de crédito', '0% comisión por venta'].map((t) => (
              <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Check size={16} color={C.menta} strokeWidth={3} /> {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
