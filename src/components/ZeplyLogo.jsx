import React from 'react';

// Logo Zeply opción C (aprobada 2026-12-19): wordmark «zeply» en minúsculas,
// z cortada en diagonal con segmento menta. Blanco sobre tinta (light)
// o tinta sobre fondo claro.
export default function ZeplyLogo({ height = 28, className = '', style = {}, iconOnly = false, light = true }) {
  const color = light ? '#FFFFFF' : '#07111F';
  const menta = '#16C79A';
  const fontSize = typeof height === 'number' ? height : 28;

  if (iconOnly) {
    return (
      <span role="img" aria-label="Zeply" className={className} style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: fontSize, height: fontSize, borderRadius: Math.max(6, fontSize * 0.28),
        backgroundColor: '#07111F', color: '#FFFFFF',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        fontWeight: 800, fontSize: fontSize * 0.72, lineHeight: 1,
        position: 'relative', overflow: 'hidden', verticalAlign: 'middle', ...style,
      }}>
        z
        <span aria-hidden="true" style={{
          position: 'absolute', left: '18%', right: '18%', top: '52%',
          height: Math.max(2, fontSize * 0.09), backgroundColor: menta,
          transform: 'rotate(-24deg)', borderRadius: 999,
        }} />
      </span>
    );
  }

  return (
    <span role="img" aria-label="Zeply" className={className} style={{
      display: 'inline-flex', alignItems: 'baseline',
      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      fontWeight: 800, fontSize, letterSpacing: '-0.06em', lineHeight: 1,
      color, verticalAlign: 'middle', ...style,
    }}>
      <span style={{ position: 'relative', display: 'inline-block' }}>
        z
        <span aria-hidden="true" style={{
          position: 'absolute', left: '-4%', right: '-4%', top: '54%',
          height: Math.max(2, fontSize * 0.1), backgroundColor: menta,
          transform: 'rotate(-24deg)', borderRadius: 999,
        }} />
      </span>
      <span>eply</span>
    </span>
  );
}
