import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

// Paleta corta Zeply (aprobada 2026-12-19): solo 4 colores + neutros derivados.
export const C = {
  fondo: '#F7F9FC',
  tinta: '#07111F',
  azul: '#0647E8',
  menta: '#16C79A',
  blanco: '#FFFFFF',
  borde: '#E3EAF3',
  textoSuave: '#4A5A70',
  textoTenue: '#71829A',
  whatsapp: '#25D366', // solo botones de WhatsApp
};

export const FONT_DISPLAY = "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif";
export const FONT_TEXT = "'Inter', system-ui, sans-serif";

export const wrap = { maxWidth: '1180px', margin: '0 auto', padding: '0 22px' };

export function Reveal({ children, delay = 0, style, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, sub, dark = false, center = false }) {
  return (
    <Reveal>
      <div style={{ textAlign: center ? 'center' : 'left', maxWidth: center ? '760px' : '720px', margin: center ? '0 auto 44px' : '0 0 44px' }}>
        {eyebrow && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: center ? 'center' : 'flex-start', fontFamily: FONT_DISPLAY, fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.azul, marginBottom: '12px' }}>
            <span aria-hidden="true" style={{ width: 26, height: 3, borderRadius: 999, backgroundColor: C.menta, display: 'inline-block' }} />
            {eyebrow}
          </div>
        )}
        <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 'clamp(1.9rem, 3.8vw, 2.7rem)', fontWeight: 800, letterSpacing: '-0.02em', color: dark ? C.blanco : C.tinta, margin: '0 0 14px', lineHeight: 1.12 }}>
          {title}
        </h2>
        {sub && <p style={{ fontSize: '1.02rem', lineHeight: 1.65, color: dark ? '#C7D2E3' : C.textoSuave, margin: 0 }}>{sub}</p>}
      </div>
    </Reveal>
  );
}

// Glifo oficial de WhatsApp (logo original, no ícono genérico de chat).
export function WhatsAppIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
