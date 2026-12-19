import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import ZeplyLogo from '../ZeplyLogo';
import { C, FONT_DISPLAY } from './theme';

const LINKS = [
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Nichos', href: '#nichos' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Pagos', href: '#pagos' },
  { label: 'Planes', href: '#precios' },
  { label: 'Preguntas', href: '#faq' },
];
const MOBILE_LINKS = [
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Nichos', href: '#nichos' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Métodos de pago', href: '#pagos' },
  { label: 'Planes', href: '#precios' },
  { label: 'Preguntas frecuentes', href: '#faq' },
];

// Menú cápsula flotante (rediseño 2026-12-19, pedido de Otto): arriba es
// una cápsula esbelta con aire; al hacer scroll (scrollY > 24) se estira a
// todo el ancho y se pega al borde superior sin espacio, con transición
// suave. Al volver arriba recupera la cápsula flotante.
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

  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

  return (
    <>
    <header
      className="zeply-nav-header"
      style={{
        // Fijo (no sticky): el overflow-x global de html/body rompe sticky
        // en Chrome y el menú se escondía al hacer scroll (reporte Otto).
        position: 'fixed',
        left: 0, right: 0,
        top: scrolled ? 0 : 14,
        zIndex: 60,
        padding: scrolled ? '0' : '0 14px',
        pointerEvents: 'none',
        transition: `top 0.45s ${ease}, padding 0.45s ${ease}`,
      }}
    >
      <motion.div
        className="zeply-nav-bar"
        initial={reduce ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          pointerEvents: 'auto',
          maxWidth: scrolled ? '100%' : 1080,
          margin: '0 auto',
          backgroundColor: 'rgba(7,17,31,0.94)',
          backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(255,255,255,0.10)',
          borderColor: scrolled ? 'transparent' : 'rgba(255,255,255,0.10)',
          borderBottomColor: 'rgba(255,255,255,0.10)',
          borderRadius: scrolled ? 0 : 999,
          boxShadow: scrolled ? '0 14px 34px rgba(7,17,31,0.26)' : '0 10px 28px rgba(7,17,31,0.18)',
          padding: scrolled ? '8px clamp(16px, 4vw, 40px)' : '8px 8px 8px 22px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
          transition: `max-width 0.45s ${ease}, border-radius 0.45s ${ease}, padding 0.45s ${ease}, border-color 0.45s ${ease}, box-shadow 0.35s ease`,
        }}
      >
        <Link to="/" aria-label="Zeply, inicio" style={{ textDecoration: 'none', display: 'inline-flex', flexShrink: 0 }}>
          <ZeplyLogo height={30} light />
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
            Iniciar sesión
          </Link>
          <Link
            to="/registro" className="zeply-nav-cta"
            style={{
              backgroundColor: C.menta, color: C.tinta, textDecoration: 'none',
              fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: '0.88rem',
              padding: '10px 16px', borderRadius: 999, whiteSpace: 'nowrap',
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}
          >
            Crear mi tienda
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
            className="zeply-nav-panel"
            initial={reduce ? false : { opacity: 0, y: -8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{
              pointerEvents: 'auto',
              // Expandida (con scroll): panel pegado a la barra, todo el
              // ancho y sin redondeo. Arriba: tarjeta flotante con aire.
              maxWidth: scrolled ? '100%' : 1080,
              margin: scrolled ? '0 auto' : '8px auto 0',
              backgroundColor: 'rgba(7,17,31,0.97)',
              backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
              border: '1px solid rgba(255,255,255,0.10)',
              borderColor: scrolled ? 'transparent' : 'rgba(255,255,255,0.10)',
              borderBottomColor: 'rgba(255,255,255,0.10)',
              borderRadius: scrolled ? 0 : 22,
              boxShadow: '0 18px 40px rgba(7,17,31,0.28)',
              padding: scrolled ? '10px clamp(16px, 4vw, 40px) 16px' : '10px 12px 14px',
              display: 'flex', flexDirection: 'column',
              transition: `max-width 0.45s ${ease}, margin 0.45s ${ease}, border-radius 0.45s ${ease}, padding 0.45s ${ease}, border-color 0.45s ${ease}`,
            }}
          >
            {MOBILE_LINKS.map((l, i) => (
              <a
                key={l.href} href={l.href} onClick={() => setOpen(false)}
                style={{
                  color: C.blanco, textDecoration: 'none', fontWeight: 600, fontSize: '0.98rem',
                  padding: '12px 10px', display: 'flex', alignItems: 'center', gap: 12,
                  borderBottom: '1px solid rgba(255,255,255,0.07)',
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
              style={{ color: C.blanco, textDecoration: 'none', fontWeight: 600, fontSize: '0.98rem', padding: '12px 10px', display: 'flex', alignItems: 'center', gap: 12 }}
            >
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: '0.72rem', fontWeight: 800, color: C.menta, letterSpacing: '0.08em' }}>07</span>
              Iniciar sesión
            </Link>
            <Link
              to="/registro" onClick={() => setOpen(false)}
              style={{ backgroundColor: C.menta, color: C.tinta, textDecoration: 'none', fontFamily: FONT_DISPLAY, fontWeight: 800, textAlign: 'center', padding: '14px 16px', borderRadius: 999, marginTop: 10 }}
            >
              Crear mi tienda gratis
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>

      <style>{`
        html { scroll-behavior: smooth; }
        section[id], div[id] { scroll-margin-top: 96px; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .zeply-nav-header, .zeply-nav-bar, .zeply-nav-panel { transition: none !important; }
        }
        @media (max-width: 1020px) {
          .zeply-nav-links, .zeply-nav-login, .zeply-nav-cta { display: none !important; }
          .zeply-nav-burger { display: inline-flex !important; }
        }
      `}</style>
    </header>
    {/* Espaciador: reserva el alto del menú fijo para que el hero no quede cortado */}
    <div aria-hidden="true" style={{ height: 70 }} />
    </>
  );
}
