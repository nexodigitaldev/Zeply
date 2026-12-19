import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ZeplyLogo from '../ZeplyLogo';
import { C, FONT_DISPLAY, wrap } from './theme';

const LINKS = [
  { label: 'Tiendas', href: '#tiendas' },
  { label: 'Cómo funciona', href: '#solucion' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Planes', href: '#precios' },
  { label: 'Preguntas', href: '#faq' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: C.tinta }}>
      <div style={{ ...wrap, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, height: 64 }}>
        <Link to="/" aria-label="Zeply, inicio" style={{ textDecoration: 'none', display: 'inline-flex' }}>
          <ZeplyLogo height={28} light />
        </Link>
        <nav aria-label="Principal" className="zeply-nav-links" style={{ display: 'flex', gap: 26 }}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} style={{ color: '#C7D2E3', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 600 }}>{l.label}</a>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link to="/portal/login" className="zeply-nav-login" style={{ color: C.blanco, textDecoration: 'none', fontWeight: 700, fontSize: '0.92rem', padding: '9px 12px' }}>Ingresar</Link>
          <Link to="/registro" style={{ backgroundColor: C.azul, color: C.blanco, textDecoration: 'none', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: '0.92rem', padding: '10px 16px', borderRadius: 8, whiteSpace: 'nowrap' }}>
            Crear mi tienda
          </Link>
          <button type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}
            onClick={() => setOpen(!open)} className="zeply-nav-burger"
            style={{ display: 'none', background: 'transparent', border: '1px solid #2A3A52', borderRadius: 8, color: C.blanco, padding: 8, cursor: 'pointer' }}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Menú móvil" style={{ borderTop: '1px solid #1C2A42', padding: '10px 20px 18px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ color: C.blanco, textDecoration: 'none', fontWeight: 600, padding: '10px 2px' }}>{l.label}</a>
          ))}
          <Link to="/portal/login" onClick={() => setOpen(false)} style={{ color: C.menta, textDecoration: 'none', fontWeight: 700, padding: '10px 2px' }}>Ingresar a mi tienda</Link>
        </nav>
      )}
      <style>{`
        @media (max-width: 860px) {
          .zeply-nav-links, .zeply-nav-login { display: none !important; }
          .zeply-nav-burger { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
