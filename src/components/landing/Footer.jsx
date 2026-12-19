import React from 'react';
import { Link } from 'react-router-dom';
import ZeplyLogo from '../ZeplyLogo';
import { C, FONT_DISPLAY, wrap } from './theme';

// Pie del mockup: marca + Producto / Planes / Ayuda. Los enlaces legales
// (términos, privacidad, cookies) se integran en Ayuda y la base.
export default function Footer() {
  const colTitle = { fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.blanco, fontSize: '0.95rem', marginBottom: 16 };
  const link = { color: '#C7D2E3', textDecoration: 'none', fontSize: '0.92rem', lineHeight: 1.5 };
  const col = { display: 'flex', flexDirection: 'column', gap: 11 };

  return (
    <footer style={{ backgroundColor: C.tinta, padding: '64px 0 30px' }}>
      <div style={wrap}>
        <div className="zeply-footer-grid">
          <div>
            <ZeplyLogo height={38} light />
            <p style={{ color: '#C7D2E3', fontSize: '0.94rem', lineHeight: 1.65, margin: '18px 0 0', maxWidth: 320 }}>
              Tu tienda online, vendiendo por WhatsApp y en automático. Para negocios que
              quieren vender en serio, sin complicarse.
            </p>
          </div>
          <nav aria-label="Producto">
            <div style={colTitle}>Producto</div>
            <div style={col}>
              <a href="#como-funciona" style={link}>Cómo funciona</a>
              <a href="#nichos" style={link}>Tiendas por nicho</a>
              <a href="#beneficios" style={link}>Beneficios</a>
              <a href="#pagos" style={link}>Métodos de pago</a>
            </div>
          </nav>
          <nav aria-label="Planes">
            <div style={colTitle}>Planes</div>
            <div style={col}>
              <a href="#precios" style={link}>Básico · $21.900/mes</a>
              <a href="#precios" style={link}>Starter · $49.900/mes</a>
              <a href="#precios" style={link}>Pro VIP · $89.900/mes</a>
              <Link to="/registro" style={{ ...link, color: C.menta, fontWeight: 700 }}>Prueba 7 días gratis</Link>
              <Link to="/portal/login" style={link}>Iniciar sesión</Link>
            </div>
          </nav>
          <nav aria-label="Ayuda">
            <div style={colTitle}>Ayuda</div>
            <div style={col}>
              <a href="#faq" style={link}>Preguntas frecuentes</a>
              <a href="#beneficios" style={link}>Calculadora de comisiones</a>
              <a href="#top" style={link}>Volver arriba</a>
              <Link to="/terminos" style={link}>Términos y condiciones</Link>
              <Link to="/privacidad" style={link}>Política de privacidad</Link>
              <Link to="/cookies" style={link}>Política de cookies</Link>
            </div>
          </nav>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.12)', marginTop: 44, paddingTop: 22,
          display: 'flex', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', alignItems: 'center',
        }}>
          <span style={{ color: '#8FA3BC', fontSize: '0.86rem' }}>© {new Date().getFullYear()} Zeply. Todos los derechos reservados.</span>
          <span style={{ color: '#8FA3BC', fontSize: '0.86rem' }}>Precios en pesos colombianos (COP). Métodos de pago según tu plan.</span>
        </div>
      </div>

      <style>{`
        .zeply-footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 36px; }
        @media (max-width: 1020px) { .zeply-footer-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 620px) { .zeply-footer-grid { grid-template-columns: 1fr; } }
      `}</style>
    </footer>
  );
}
