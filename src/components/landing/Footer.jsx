import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import ZeplyLogo from '../ZeplyLogo';
import { C, FONT_DISPLAY, wrap } from './theme';

const LEGAL = {
  terms: {
    title: 'Términos del servicio',
    body: 'Zeply es una plataforma para crear tiendas online y recibir pedidos por WhatsApp o vender en automático en línea según el plan contratado. Cada tienda es responsable de sus productos, precios, envíos y atención a sus clientes. La prueba gratuita es de 7 días sin tarjeta de crédito; al terminar, eliges el plan que quieras para seguir vendiendo.',
  },
  privacy: {
    title: 'Política de privacidad',
    body: 'Usamos los datos de tu cuenta solo para operar tu tienda: acceso, catálogo, pedidos y soporte. No vendemos tus datos. Los datos de tus compradores pertenecen a tu tienda y se usan para gestionar tus pedidos.',
  },
};

export default function Footer() {
  const [legal, setLegal] = useState(null);
  const colTitle = { fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.blanco, fontSize: '0.92rem', marginBottom: 14 };
  const link = { color: '#C7D2E3', textDecoration: 'none', fontSize: '0.9rem', lineHeight: 1.5 };

  return (
    <footer style={{ backgroundColor: C.tinta, borderTop: '1px solid #1C2A42', padding: '48px 0 28px' }}>
      <div style={wrap}>
        <div className="zeply-footer-grid">
          <div>
            <ZeplyLogo height={30} light />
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
            <button type="button" onClick={() => setLegal('terms')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#C7D2E3', fontSize: '0.85rem', padding: 0 }}>Términos</button>
            <button type="button" onClick={() => setLegal('privacy')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#C7D2E3', fontSize: '0.85rem', padding: 0 }}>Privacidad</button>
          </div>
        </div>
      </div>

      {legal && (
        <div role="dialog" aria-modal="true" aria-label={LEGAL[legal].title} onClick={() => setLegal(null)}
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(7,17,31,0.62)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, zIndex: 80 }}>
          <div onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: C.blanco, borderRadius: 16, padding: 26, maxWidth: 520, width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, color: C.tinta, margin: 0 }}>{LEGAL[legal].title}</h3>
              <button type="button" aria-label="Cerrar" onClick={() => setLegal(null)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: C.textoSuave, padding: 4 }}>
                <X size={20} />
              </button>
            </div>
            <p style={{ margin: 0, fontSize: '0.94rem', lineHeight: 1.7, color: C.textoSuave }}>{LEGAL[legal].body}</p>
          </div>
        </div>
      )}

      <style>{`
        .zeply-footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 32px; }
        @media (max-width: 820px) { .zeply-footer-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 480px) { .zeply-footer-grid { grid-template-columns: 1fr; } }
      `}</style>
    </footer>
  );
}
