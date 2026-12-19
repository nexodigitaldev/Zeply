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

export const wrap = { maxWidth: '1120px', margin: '0 auto', padding: '0 20px' };

export function Reveal({ children, delay = 0, style }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, sub, dark = false }) {
  return (
    <Reveal>
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 36px' }}>
        {eyebrow && (
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.azul, marginBottom: '10px' }}>
            {eyebrow}
          </div>
        )}
        <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 'clamp(1.7rem, 3.6vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.02em', color: dark ? C.blanco : C.tinta, margin: '0 0 12px', lineHeight: 1.15 }}>
          {title}
        </h2>
        {sub && <p style={{ fontSize: '1rem', lineHeight: 1.6, color: dark ? '#C7D2E3' : C.textoSuave, margin: 0 }}>{sub}</p>}
      </div>
    </Reveal>
  );
}
