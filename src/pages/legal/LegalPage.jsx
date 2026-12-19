import React, { useEffect, useState } from 'react';
import ZeplyLogo from '../../components/ZeplyLogo';
import { LEGAL, PAGINAS_LEGALES } from '../../lib/legalConfig';

// Identidad Zeply (aprobada 2026-12-19): solo estos 4 colores, diseño plano
// sin degradados, Plus Jakarta Sans en títulos + Inter en textos.
const C = {
  fondo: '#F7F9FC',
  tinta: '#07111F',
  azul: '#0647E8',
  menta: '#16C79A',
  blanco: '#FFFFFF',
  borde: '#DCE5F2',
  texto: '#22314A',
  textoSuave: '#5A6B84',
  azulSuave: '#EEF4FF',
  mentaSuave: '#EAF7F2',
};

const FONT_DISPLAY = "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif";
const FONT_TEXT = "'Inter', system-ui, -apple-system, sans-serif";

// Correo legal listo para mostrar. Si Otto aún no completó el TODO en
// legalConfig.js, muestra un texto genérico: nunca un correo inventado.
export function CorreoLegal() {
  if (LEGAL.correoLegal) {
    return (
      <a href={`mailto:${LEGAL.correoLegal}`} style={{ color: C.azul, fontWeight: 600 }}>
        {LEGAL.correoLegal}
      </a>
    );
  }
  return <strong>el canal de contacto publicado en la plataforma</strong>;
}

// Caja de aviso plana (sin degradados) para resaltar lo importante.
export function Aviso({ tono = 'azul', children }) {
  const esMenta = tono === 'menta';
  return (
    <div
      style={{
        background: esMenta ? C.mentaSuave : C.azulSuave,
        border: `1px solid ${C.borde}`,
        borderLeft: `4px solid ${esMenta ? C.menta : C.azul}`,
        borderRadius: 12,
        padding: '16px 20px',
        margin: '20px 0',
        fontSize: '0.98rem',
        lineHeight: 1.7,
        color: C.texto,
      }}
    >
      {children}
    </div>
  );
}

// Tabla plana y responsive para planes, cookies, encargados, etc.
export function TablaLegal({ encabezados, filas }) {
  return (
    <div style={{ overflowX: 'auto', margin: '20px 0', border: `1px solid ${C.borde}`, borderRadius: 12 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem', minWidth: 520 }}>
        <thead>
          <tr>
            {encabezados.map((h) => (
              <th
                key={h}
                scope="col"
                style={{
                  textAlign: 'left',
                  background: C.tinta,
                  color: C.blanco,
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 700,
                  padding: '12px 16px',
                  whiteSpace: 'nowrap',
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((fila, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? C.blanco : C.fondo }}>
              {fila.map((celda, j) => (
                <td
                  key={j}
                  style={{
                    padding: '12px 16px',
                    borderTop: `1px solid ${C.borde}`,
                    color: C.texto,
                    lineHeight: 1.6,
                    verticalAlign: 'top',
                    fontWeight: j === 0 ? 600 : 400,
                  }}
                >
                  {celda}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ESTILOS = `
  .legal-layout { display: grid; grid-template-columns: 280px minmax(0, 1fr); gap: 40px; align-items: start; }
  .legal-indice { position: sticky; top: 24px; }
  .legal-indice a { display: block; padding: 8px 12px; border-radius: 8px; color: ${C.textoSuave};
    text-decoration: none; font-size: 0.92rem; line-height: 1.45; border-left: 3px solid transparent; }
  .legal-indice a:hover { background: ${C.azulSuave}; color: ${C.tinta}; }
  .legal-indice a.activo { background: ${C.azulSuave}; color: ${C.azul}; font-weight: 700; border-left-color: ${C.menta}; }
  .legal-contenido p { margin: 0 0 16px; }
  .legal-contenido ul, .legal-contenido ol { margin: 0 0 16px; padding-left: 24px; }
  .legal-contenido li { margin-bottom: 8px; }
  .legal-contenido a { color: ${C.azul}; }
  .legal-contenido section { scroll-margin-top: 24px; }
  .legal-nav-paginas a:focus-visible, .legal-indice a:focus-visible, .legal-contenido a:focus-visible {
    outline: 3px solid ${C.menta}; outline-offset: 2px; }
  @media (max-width: 900px) {
    .legal-layout { grid-template-columns: minmax(0, 1fr); gap: 24px; }
    .legal-indice { position: static; }
    .legal-indice-lista { display: flex; flex-wrap: wrap; gap: 6px; }
    .legal-indice a { border: 1px solid ${C.borde}; background: ${C.blanco}; }
    .legal-indice a.activo { border-color: ${C.azul}; }
  }
`;

// Layout compartido de las páginas legales.
// Props:
//  - pagina: 'terminos' | 'privacidad' | 'cookies' (para marcar el enlace activo)
//  - titulo, resumen: encabezado de la página
//  - secciones: [{ id, titulo, contenido }] — contenido es JSX
export default function LegalPage({ pagina, titulo, resumen, secciones }) {
  const [activa, setActiva] = useState(secciones[0]?.id);

  useEffect(() => {
    document.title = `${titulo} | Zeply`;
    window.scrollTo(0, 0);
  }, [titulo]);

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setActiva(e.target.id);
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    secciones.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observador.observe(el);
    });
    return () => observador.disconnect();
  }, [secciones]);

  return (
    <div style={{ background: C.fondo, minHeight: '100vh', fontFamily: FONT_TEXT, color: C.texto }}>
      <style>{ESTILOS}</style>

      {/* Barra superior tinta con logo grande */}
      <header style={{ background: C.tinta }}>
        <div
          style={{
            maxWidth: 1180,
            margin: '0 auto',
            padding: '22px 24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <a href="/" aria-label="Zeply — volver al inicio" style={{ textDecoration: 'none', lineHeight: 1 }}>
            <ZeplyLogo height={42} light />
          </a>
          <nav className="legal-nav-paginas" aria-label="Páginas legales" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {PAGINAS_LEGALES.map((p) => {
              const esActiva = p.clave === pagina;
              return (
                <a
                  key={p.clave}
                  href={p.ruta}
                  aria-current={esActiva ? 'page' : undefined}
                  style={{
                    color: esActiva ? C.tinta : C.blanco,
                    background: esActiva ? C.menta : 'transparent',
                    border: `1px solid ${esActiva ? C.menta : '#33455F'}`,
                    borderRadius: 999,
                    padding: '8px 16px',
                    fontSize: '0.9rem',
                    fontWeight: esActiva ? 700 : 500,
                    textDecoration: 'none',
                  }}
                >
                  {p.etiqueta}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Encabezado de la página */}
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '48px 24px 8px' }}>
        <p
          style={{
            margin: '0 0 10px',
            fontFamily: FONT_DISPLAY,
            fontWeight: 700,
            fontSize: '0.82rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: C.azul,
          }}
        >
          Legal · Zeply
        </p>
        <h1
          style={{
            margin: '0 0 14px',
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: 'clamp(2rem, 5vw, 2.9rem)',
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            color: C.tinta,
          }}
        >
          {titulo}
        </h1>
        <p style={{ margin: '0 0 12px', fontSize: '1.08rem', lineHeight: 1.7, color: C.textoSuave, maxWidth: 760 }}>
          {resumen}
        </p>
        <p style={{ margin: 0, fontSize: '0.92rem', color: C.textoSuave }}>
          Última actualización: <strong style={{ color: C.tinta }}>{LEGAL.fechaActualizacion}</strong>
        </p>
      </div>

      {/* Índice + contenido */}
      <main style={{ maxWidth: 1180, margin: '0 auto', padding: '32px 24px 64px' }}>
        <div className="legal-layout">
          <aside className="legal-indice" aria-label="Índice de esta página">
            <div
              style={{
                background: C.blanco,
                border: `1px solid ${C.borde}`,
                borderRadius: 16,
                padding: '18px 14px',
              }}
            >
              <p
                style={{
                  margin: '0 0 12px 12px',
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: C.textoSuave,
                }}
              >
                En esta página
              </p>
              <nav className="legal-indice-lista">
                {secciones.map((s, i) => (
                  <a key={s.id} href={`#${s.id}`} className={activa === s.id ? 'activo' : ''}>
                    {i + 1}. {s.titulo}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article
            className="legal-contenido"
            style={{
              background: C.blanco,
              border: `1px solid ${C.borde}`,
              borderRadius: 16,
              padding: 'clamp(24px, 4vw, 48px)',
              fontSize: '1.02rem',
              lineHeight: 1.75,
            }}
          >
            <div style={{ maxWidth: 760 }}>
              {secciones.map((s, i) => (
                <section key={s.id} id={s.id} style={{ marginBottom: i === secciones.length - 1 ? 0 : 40 }}>
                  <h2
                    style={{
                      margin: '0 0 16px',
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 800,
                      fontSize: '1.45rem',
                      lineHeight: 1.25,
                      letterSpacing: '-0.01em',
                      color: C.tinta,
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: 12,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        flexShrink: 0,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        background: C.azulSuave,
                        color: C.azul,
                        fontSize: '0.95rem',
                        transform: 'translateY(4px)',
                      }}
                    >
                      {i + 1}
                    </span>
                    {s.titulo}
                  </h2>
                  {s.contenido}
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>

      {/* Pie simple */}
      <footer style={{ background: C.tinta, color: '#C7D2E3' }}>
        <div
          style={{
            maxWidth: 1180,
            margin: '0 auto',
            padding: '36px 24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <a href="/" aria-label="Zeply — volver al inicio" style={{ textDecoration: 'none', lineHeight: 1 }}>
            <ZeplyLogo height={30} light />
          </a>
          <nav className="legal-nav-paginas" aria-label="Páginas legales" style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            {PAGINAS_LEGALES.map((p) => (
              <a
                key={p.clave}
                href={p.ruta}
                aria-current={p.clave === pagina ? 'page' : undefined}
                style={{
                  color: p.clave === pagina ? C.menta : '#C7D2E3',
                  fontSize: '0.92rem',
                  fontWeight: p.clave === pagina ? 700 : 500,
                  textDecoration: 'none',
                }}
              >
                {p.etiqueta}
              </a>
            ))}
          </nav>
          <p style={{ margin: 0, fontSize: '0.88rem', width: '100%' }}>
            © 2026 Zeply · Colombia · Última actualización: {LEGAL.fechaActualizacion}
          </p>
        </div>
      </footer>
    </div>
  );
}
