import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Store, Globe, Shield, Heart, X, CheckCircle2, FileText, Lock } from 'lucide-react';

const InstagramSvg = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const FacebookSvg = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const WhatsAppSvg = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

export default function Footer() {
  const [activeLegalModal, setActiveLegalModal] = useState(null); // 'terms' | 'privacy' | null

  return (
    <footer
      style={{
        backgroundColor: '#0b1528',
        color: '#94a3b8',
        padding: '80px 24px 35px',
        borderTop: '1px solid #1e293b',
        position: 'relative',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px',
          marginBottom: '50px',
        }}
      >
        {/* Columna de Marca */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                background: 'linear-gradient(135deg, #0ea5e9 0%, #14b8a6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                boxShadow: '0 4px 12px rgba(14, 165, 233, 0.3)',
              }}
            >
              <Store size={22} />
            </div>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.45rem',
                color: '#ffffff',
                letterSpacing: '-0.02em',
              }}
            >
              Zeply
            </span>
          </div>

          <p style={{ fontSize: '0.88rem', lineHeight: 1.65, color: '#94a3b8', marginBottom: '22px' }}>
            El ecosistema de comercio electrónico y catálogos inteligentes para vender más por WhatsApp en Colombia y Latinoamérica.
          </p>

          {/* Redes Sociales con Logos Oficiales */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Síguenos en Instagram"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#16243f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#e2e8f0',
                transition: 'all 0.2s ease',
              }}
              className="social-footer-btn"
            >
              <InstagramSvg size={19} />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Síguenos en Facebook"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#16243f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#e2e8f0',
                transition: 'all 0.2s ease',
              }}
              className="social-footer-btn"
            >
              <FacebookSvg size={19} />
            </a>

            <a
              href="https://wa.me/573000000000?text=Hola,%20quiero%20información%20de%20Zeply"
              target="_blank"
              rel="noopener noreferrer"
              title="Atención oficial en WhatsApp"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#16243f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#25D366',
                transition: 'all 0.2s ease',
              }}
              className="social-footer-btn"
            >
              <WhatsAppSvg size={19} color="#25D366" />
            </a>
          </div>
        </div>

        {/* Columna: Navegación & Producto */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '0.96rem', fontWeight: 700, marginBottom: '18px' }}>
            Soluciones
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '11px', fontSize: '0.86rem' }}>
            <li><a href="#solucion" style={{ color: '#94a3b8', textDecoration: 'none' }}>Tiendas Online WhatsApp</a></li>
            <li><a href="#revista-digital" style={{ color: '#94a3b8', textDecoration: 'none' }}>Revista Digital Interactiva PDF</a></li>
            <li><a href="#comparativa" style={{ color: '#94a3b8', textDecoration: 'none' }}>Por Qué Elegir Zeply</a></li>
            <li><a href="#calculadora" style={{ color: '#94a3b8', textDecoration: 'none' }}>Simulador de Ventas & ROI</a></li>
            <li><a href="#precios" style={{ color: '#94a3b8', textDecoration: 'none' }}>Planes & Tarifas en COP</a></li>
          </ul>
        </div>

        {/* Columna: Nichos Populares */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '0.96rem', fontWeight: 700, marginBottom: '18px' }}>
            Nichos de Negocio
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '11px', fontSize: '0.86rem' }}>
            <li><a href="#tiendas" style={{ color: '#94a3b8', textDecoration: 'none' }}>Ropa & Moda Streetwear</a></li>
            <li><a href="#tiendas" style={{ color: '#94a3b8', textDecoration: 'none' }}>Calzado & Sneakers</a></li>
            <li><a href="#tiendas" style={{ color: '#94a3b8', textDecoration: 'none' }}>Joyería & Relojería</a></li>
            <li><a href="#tiendas" style={{ color: '#94a3b8', textDecoration: 'none' }}>Belleza & Cosmética</a></li>
            <li><a href="#tiendas" style={{ color: '#94a3b8', textDecoration: 'none' }}>Tecnología & Celulares</a></li>
          </ul>
        </div>

        {/* Columna: Accesos Rápidos */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '0.96rem', fontWeight: 700, marginBottom: '18px' }}>
            Clientes & Cuenta
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '11px', fontSize: '0.86rem' }}>
            <li><Link to="/portal/login" style={{ color: '#38bdf8', fontWeight: 700, textDecoration: 'none' }}>→ Acceso a mi Tienda (Portal)</Link></li>
            <li><Link to="/registro" style={{ color: '#2dd4bf', fontWeight: 700, textDecoration: 'none' }}>→ Crear Tienda Gratis (7 Días)</Link></li>
            <li><Link to="/rey-admin" style={{ color: '#94a3b8', textDecoration: 'none' }}>Panel Maestro de Administración</Link></li>
            <li><a href="#faq" style={{ color: '#94a3b8', textDecoration: 'none' }}>Centro de Preguntas Frecuentes</a></li>
          </ul>
        </div>
      </div>

      {/* Barra Inferior de Copyright y Enlaces Legales */}
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          paddingTop: '26px',
          borderTop: '1px solid #1e293b',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          fontSize: '0.82rem',
        }}
      >
        <div>
          © {new Date().getFullYear()} Zeply Technologies Inc. • Hecho para el comercio electrónico en Colombia.
        </div>

        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <button
            onClick={() => setActiveLegalModal('terms')}
            style={{
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              fontSize: '0.82rem',
              textDecoration: 'underline',
              padding: 0,
            }}
          >
            Términos del Servicio
          </button>

          <button
            onClick={() => setActiveLegalModal('privacy')}
            style={{
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              fontSize: '0.82rem',
              textDecoration: 'underline',
              padding: 0,
            }}
          >
            Política de Privacidad
          </button>
        </div>
      </div>

      {/* Modal Legal Interactivo */}
      {activeLegalModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(11, 21, 40, 0.75)',
            backdropFilter: 'blur(6px)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setActiveLegalModal(null)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              padding: '36px',
              color: '#1e293b',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.3)',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón Cerrar */}
            <button
              onClick={() => setActiveLegalModal(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: '#f1f5f9',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#64748b',
              }}
            >
              <X size={18} />
            </button>

            {activeLegalModal === 'terms' ? (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      backgroundColor: '#e0f2fe',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#0284c7',
                    }}
                  >
                    <FileText size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>
                      Términos y Condiciones del Servicio
                    </h3>
                    <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                      Marco Legal: Ley 527 de 1999 de Comercio Electrónico en Colombia
                    </span>
                  </div>
                </div>

                <div style={{ fontSize: '0.88rem', lineHeight: 1.65, color: '#475569', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <p>
                    <strong>1. Objeto del Servicio:</strong> Zeply proporciona una plataforma tecnológica en la nube (SaaS) que permite a comerciantes y marcas crear tiendas virtuales, catálogos en línea y revistas digitales interactivas para coordinar pedidos directamente a través de WhatsApp.
                  </p>
                  <p>
                    <strong>2. Cero Comisiones por Venta:</strong> Zeply no cobra porcentajes ni comisiones sobre el valor de los productos vendidos por los usuarios. Las transacciones comerciales son acordadas directamente entre el comerciante y el comprador final.
                  </p>
                  <p>
                    <strong>3. Responsabilidad sobre Productos y Envíos:</strong> Cada comercio es legalmente responsable de la calidad, autenticidad, garantía y despacho de los productos ofrecidos en su tienda, de conformidad con la Ley 1480 de 2011 (Estatuto del Consumidor en Colombia).
                  </p>
                  <p>
                    <strong>4. Disponibilidad y Seguridad:</strong> Zeply garantiza una disponibilidad operativa del 99.8% y copias de seguridad continuas para el resguardo de inventarios y datos de catálogo.
                  </p>
                  <p>
                    <strong>5. Periodo de Prueba y Cancelación:</strong> La prueba gratuita de 7 días permite el acceso completo a la plataforma sin costo. Los usuarios pueden cancelar o modificar su suscripción en cualquier momento desde su panel.
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      backgroundColor: '#f0fdfa',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#0d9488',
                    }}
                  >
                    <Lock size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>
                      Política de Privacidad & Habeas Data
                    </h3>
                    <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                      Ley Estatutaria 1581 de 2012 y Decreto 1377 de 2013 de Colombia
                    </span>
                  </div>
                </div>

                <div style={{ fontSize: '0.88rem', lineHeight: 1.65, color: '#475569', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <p>
                    <strong>1. Responsable del Tratamiento:</strong> Zeply Technologies trata los datos personales de sus usuarios con los más estrictos estándares de seguridad y confidencialidad en estricto apego al marco constitucional de Habeas Data colombiano.
                  </p>
                  <p>
                    <strong>2. Finalidad de los Datos Recolectados:</strong> Los datos suministrados (nombre de tienda, número de WhatsApp, correo electrónico y catálogo) son utilizados exclusivamente para la activación técnica de la tienda y la coordinación de pedidos.
                  </p>
                  <p>
                    <strong>3. No Comercialización de Información:</strong> Zeply no vende, alquila ni comparte bases de datos con terceros para fines publicitarios ajenos a la operación del servicio.
                  </p>
                  <p>
                    <strong>4. Derechos del Titular (ARCO):</strong> El usuario puede en cualquier momento conocer, actualizar, rectificar o solicitar la supresión de sus datos personales enviando una solicitud a soporte@zeply.co o a través de nuestra línea de atención en WhatsApp.
                  </p>
                </div>
              </div>
            )}

            <div style={{ marginTop: '26px', textAlign: 'right' }}>
              <button
                onClick={() => setActiveLegalModal(null)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '12px',
                  backgroundColor: '#0b1528',
                  color: '#ffffff',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Entendido y de acuerdo
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
