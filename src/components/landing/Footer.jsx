import React from 'react';
import { Link } from 'react-router-dom';
import ZeplyLogo from '../ZeplyLogo';
import { C, FONT_DISPLAY, wrap } from './theme';

export default function Footer() {
  const colTitle = { fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.blanco, fontSize: '0.92rem', marginBottom: 14 };
  const link = { color: '#C7D2E3', textDecoration: 'none', fontSize: '0.9rem', lineHeight: 1.5 };

  return (
    <footer style={{ backgroundColor: C.tinta, borderTop: '1px solid #1C2A42', padding: '48px 0 28px' }}>
      <div style={wrap}>
        <div className="zeply-footer-grid">
          <div>
            <ZeplyLogo height={38} light />
            <p style={{ color: '#C7D2E3', fontSize: '0.92rem', lineHeight: 1.65, margin: '16px 0 0', maxWidth: 300 }}>
              Crea tu tienda online y vende por WhatsApp o en automático, con precios en pesos y 0% de comisión por venta.
            </p>
          </div>
          <nav aria-label="Producto">
            <div style={colTitle}>Producto</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a href="#tiendas" style={link}>Tiendas por nicho</a>
              <a href="#solucion" style={link}>Cómo funciona</a>
              <a href="#beneficios" style={link}>Beneficios</a>
              <a href="#precios" style={link}>Planes en COP</a>
            </div>
          </nav>
          <nav aria-label="Nichos">
            <div style={colTitle}>Nichos</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Perfumes', 'Relojes y joyería', 'Gafas', 'Belleza y suplementos'].map((n) => (
                <a key={n} href="#tiendas" style={link}>{n}</a>
              ))}
            </div>
          </nav>
          <nav aria-label="Tu cuenta">
            <div style={colTitle}>Tu cuenta</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link to="/registro" style={{ ...link, color: C.menta, fontWeight: 700 }}>Crear tienda gratis (7 días)</Link>
              <Link to="/portal/login" style={link}>Ingresar a mi tienda</Link>
              <a href="#faq" style={link}>Preguntas frecuentes</a>
            </div>
          </nav>
        </div>

        <div style={{ borderTop: '1px solid #1C2A42', marginTop: 36, paddingTop: 20, display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ color: '#8FA3BC', fontSize: '0.85rem' }}>© {new Date().getFullYear()} Zeply · Hecho para vender en Colombia</span>
          <div style={{ display: 'flex', gap: 18 }}>
            <Link to="/terminos" style={{ color: '#C7D2E3', fontSize: '0.85rem', textDecoration: 'none' }}>Términos y condiciones</Link>
            <Link to="/privacidad" style={{ color: '#C7D2E3', fontSize: '0.85rem', textDecoration: 'none' }}>Privacidad</Link>
            <Link to="/cookies" style={{ color: '#C7D2E3', fontSize: '0.85rem', textDecoration: 'none' }}>Cookies</Link>
          </div>
        </div>
      </div>


      <style>{`
        .zeply-footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 32px; }
        @media (max-width: 820px) { .zeply-footer-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 480px) { .zeply-footer-grid { grid-template-columns: 1fr; } }
      `}</style>
    </footer>
  );
}
