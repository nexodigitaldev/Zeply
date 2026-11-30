import React from 'react';

export default function FragranceFooter() {
  return (
    <footer 
      style={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid rgba(0, 0, 0, 0.08)',
        padding: '54px 16px 28px',
        color: '#4B5563',
        fontSize: '0.82rem',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        {/* Fila Principal de Columnas */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '36px',
            paddingBottom: '42px',
            borderBottom: '1px solid rgba(0, 0, 0, 0.06)'
          }}
        >
          {/* Columna 1: Logo & Slogan */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="22" height="30" viewBox="0 0 28 36" fill="none" stroke="#121417" strokeWidth="1.8">
                <rect x="9" y="2" width="10" height="6" rx="1.5" />
                <path d="M11 8V12H17V8" />
                <path d="M5 14H23C24.1 14 25 14.9 25 16V30C25 32.2 23.2 34 21 34H7C4.8 34 3 32.2 3 30V16C3 14.9 3.9 14 5 14Z" />
              </svg>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: 'serif', fontSize: '1.25rem', fontWeight: 800, color: '#121417', lineHeight: 1 }}>
                  Fragrance
                </span>
                <span style={{ fontFamily: 'serif', fontSize: '1rem', fontWeight: 600, color: '#121417', lineHeight: 0.9 }}>
                  Lux
                </span>
              </div>
            </div>

            <p style={{ color: '#6B7280', fontSize: '0.78rem', margin: '8px 0 0', lineHeight: 1.5 }}>
              Más que un perfume, una actitud.
            </p>
          </div>

          {/* Columna 2: Enlaces */}
          <div>
            <h4 style={{ fontSize: '0.84rem', fontWeight: 800, color: '#121417', margin: '0 0 14px' }}>
              Enlaces
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><a href="#inicio" style={{ color: '#6B7280', textDecoration: 'none' }}>Inicio</a></li>
              <li><a href="#perfumes" style={{ color: '#6B7280', textDecoration: 'none' }}>Perfumes</a></li>
              <li><a href="#ofertas" style={{ color: '#6B7280', textDecoration: 'none' }}>Ofertas</a></li>
              <li><a href="#contacto" style={{ color: '#6B7280', textDecoration: 'none' }}>Contacto</a></li>
            </ul>
          </div>

          {/* Columna 3: Ayuda */}
          <div>
            <h4 style={{ fontSize: '0.84rem', fontWeight: 800, color: '#121417', margin: '0 0 14px' }}>
              Ayuda
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><a href="#faq" style={{ color: '#6B7280', textDecoration: 'none' }}>Preguntas Frecuentes</a></li>
              <li><a href="#envios" style={{ color: '#6B7280', textDecoration: 'none' }}>Envíos y Devoluciones</a></li>
              <li><a href="#pagos" style={{ color: '#6B7280', textDecoration: 'none' }}>Formas de Pago</a></li>
              <li><a href="#terminos" style={{ color: '#6B7280', textDecoration: 'none' }}>Términos y Condiciones</a></li>
            </ul>
          </div>

          {/* Columna 4: Síguenos & Métodos de Pago */}
          <div>
            <h4 style={{ fontSize: '0.84rem', fontWeight: 800, color: '#121417', margin: '0 0 14px' }}>
              Síguenos
            </h4>
            
            {/* Redes Sociales */}
            <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '20px' }}>
              <a href="#instagram" style={{ color: '#121417', display: 'flex' }} aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#facebook" style={{ color: '#121417', display: 'flex' }} aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              {/* TikTok Icono SVG */}
              <a href="#tiktok" style={{ color: '#121417', display: 'flex' }} aria-label="TikTok">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.63c.34 0 .66.06.96.17V9.45a6.33 6.33 0 0 0-.96-.07A6.35 6.35 0 0 0 3.09 15.72a6.34 6.34 0 0 0 6.34 6.35 6.34 6.34 0 0 0 6.35-6.35V8.41a8.21 8.21 0 0 0 3.81 1.49V6.69z" />
                </svg>
              </a>
              <a href="#youtube" style={{ color: '#121417', display: 'flex' }} aria-label="YouTube">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#FFFFFF"></polygon>
                </svg>
              </a>
            </div>

            {/* Métodos de Pago Oficiales en Píldora Limpia */}
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap'
              }}
            >
              {/* VISA */}
              <span style={{ fontWeight: 900, color: '#1A1F71', fontSize: '1rem', letterSpacing: '0.04em' }}>
                VISA
              </span>

              {/* Mastercard */}
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: '#EB001B' }} />
                <div style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: '#F79E1B', marginLeft: '-6px' }} />
              </div>

              {/* American Express */}
              <span style={{ fontWeight: 800, color: '#006FCF', fontSize: '0.74rem' }}>
                AMEX
              </span>

              {/* PSE */}
              <div 
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: '#0F2C59',
                  color: '#FFFFFF',
                  fontWeight: 900,
                  fontSize: '0.52rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                pse
              </div>
            </div>

          </div>
        </div>

        {/* Fila Inferior de Copyright */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            paddingTop: '20px',
            fontSize: '0.76rem',
            color: '#9CA3AF'
          }}
        >
          <span>© 2026 Fragrance Lux. Todos los derechos reservados.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Diseñado con <span style={{ color: '#EF4444' }}>❤️</span> para ti
          </span>
        </div>

      </div>
    </footer>
  );
}
