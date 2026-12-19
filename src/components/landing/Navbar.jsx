import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import ZeplyLogo from '../ZeplyLogo';
import { C, FONT_DISPLAY } from './theme';

const LINKS = [
  { label: 'Tiendas', href: '#tiendas' },
  { label: 'Cómo funciona', href: '#solucion' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Planes', href: '#precios' },
  { label: 'Preguntas', href: '#faq' },
];

// Menú cápsula flotante esbelta (rediseño 2026-12-19, pedido de Otto):
// distinto al menú genérico de barra completa. Logo opción C sobre tinta,
// indicador animado que sigue el enlace activo/hover y CTA compacto.
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'sticky', top: 12, zIndex: 60,
        padding: '0 14px', pointerEvents: 'none',
      }}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          pointerEvents: 'auto',
          maxWidth: 1060, margin: '0 auto',
          backgroundColor: 'rgba(7,17,31,0.92)',
          backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: 999,
          boxShadow: scrolled ? '0 18px 40px rgba(7,17,31,0.28)' : '0 10px 28px rgba(7,17,31,0.18)',
          padding: '7px 8px 7px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <Link to="/" aria-label="Zeply, inicio" style={{ textDecoration: 'none', display: 'inline-flex', flexShrink: 0 }}>
          <ZeplyLogo height={24} light />
        </Link>

        <nav
          aria-label="Principal" className="zeply-nav-links"
          onMouseLeave={() => setHover(null)}
          style={{ display: 'flex', alignItems: 'center', gap: 2 }}
        >
          {LINKS.map((l) => (
            <a
              key={l.href} href={l.href}
              onMouseEnter={() => setHover(l.href)}
              onFocus={() => setHover(l.href)}
              style={{
                position: 'relative', color: hover === l.href ? C.blanco : '#B9C7DB',
                textDecoration: 'none', fontSize: '0.88rem', fontWeight: 600,
                padding: '8px 13px', borderRadius: 999, whiteSpace: 'nowrap',
                transition: 'color 0.2s ease',
              }}
            >
              {hover === l.href && !reduce && (
                <motion.span
                  layoutId="zeply-nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  style={{
                    position: 'absolute', inset: 0, borderRadius: 999,
                    backgroundColor: 'rgba(255,255,255,0.10)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                />
              )}
              <span style={{ position: 'relative' }}>{l.label}</span>
              {hover === l.href && (
                <span style={{
                  position: 'absolute', left: '50%', bottom: 3, width: 14, height: 2,
                  transform: 'translateX(-50%)', borderRadius: 999, backgroundColor: C.menta,
                }} />
              )}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <Link
            to="/portal/login" className="zeply-nav-login"
            style={{ color: '#D7E2F0', textDecoration: 'none', fontWeight: 700, fontSize: '0.88rem', padding: '8px 10px', whiteSpace: 'nowrap' }}
          >
            Ingresar
          </Link>
          <Link
            to="/registro" className="zeply-nav-cta"
            style={{
              backgroundColor: C.azul, color: C.blanco, textDecoration: 'none',
              fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: '0.88rem',
              padding: '10px 16px', borderRadius: 999, whiteSpace: 'nowrap',
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}
          >
            Crear mi tienda <ArrowRight size={15} strokeWidth={2.6} />
          </Link>
          <button
            type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}
            onClick={() => setOpen(!open)} className="zeply-nav-burger"
            style={{
              display: 'none', background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.14)', borderRadius: 999,
              color: C.blanco, padding: 9, cursor: 'pointer', alignItems: 'center',
            }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Menú móvil"
            initial={reduce ? false : { opacity: 0, y: -8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{
              pointerEvents: 'auto',
              maxWidth: 1060, margin: '8px auto 0',
              backgroundColor: 'rgba(7,17,31,0.97)',
              backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
              border: '1px solid rgba(255,255,255,0.10)', borderRadius: 22,
              boxShadow: '0 18px 40px rgba(7,17,31,0.28)',
              padding: '10px 12px 14px', display: 'flex', flexDirection: 'column',
            }}
          >
            {LINKS.map((l, i) => (
              <a
                key={l.href} href={l.href} onClick={() => setOpen(false)}
                style={{
                  color: C.blanco, textDecoration: 'none', fontWeight: 600, fontSize: '0.98rem',
                  padding: '12px 10px', display: 'flex', alignItems: 'center', gap: 12,
                  borderBottom: i < LINKS.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                }}
              >
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: '0.72rem', fontWeight: 800, color: C.menta, letterSpacing: '0.08em' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {l.label}
              </a>
            ))}
            <Link
              to="/portal/login" onClick={() => setOpen(false)}
              style={{ color: C.menta, textDecoration: 'none', fontWeight: 700, padding: '12px 10px 4px' }}
            >
              Ingresar a mi tienda
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>

      <style>{`
        html { scroll-behavior: smooth; }
        section[id], div[id] { scroll-margin-top: 96px; }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
        @media (max-width: 920px) {
          .zeply-nav-links, .zeply-nav-login { display: none !important; }
          .zeply-nav-burger { display: inline-flex !important; }
        }
        @media (max-width: 480px) {
          .zeply-nav-cta { padding: 9px 13px !important; font-size: 0.82rem !important; }
        }
      `}</style>
    </header>
  );
}
