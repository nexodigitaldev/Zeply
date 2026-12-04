import React from 'react';
import {
  XCircle,
  CheckCircle2,
  AlertTriangle,
  Zap,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProblemVsSolution() {
  const comparisonData = [
    {
      feature: 'Experiencia de compra del cliente',
      manual: 'Recibe 15 fotos sueltas y debe esperar horas a que respondan el precio.',
      traditional: 'Debe crear cuenta con contraseña y llenar formularios de 5 pasos.',
      zeply: 'Navega un catálogo visual en 1 segundo, elige tallas y pide directo.',
    },
    {
      feature: 'Forma en que recibes el pedido',
      manual: 'Mensajes desordenados, audios largos y datos anotados en un cuaderno.',
      traditional: 'Notificación por correo que tienes que revisar en un panel complejo.',
      zeply: 'Mensaje estructurado en tu WhatsApp con nombre, dirección, barrio y total.',
    },
    {
      feature: 'Comisión por cada venta realizada',
      manual: '0%, pero pierdes hasta el 65% de clientes por lentitud en el chat.',
      traditional: 'Te cobran del 2% al 5% por transacción + mensualidad en dólares (USD).',
      zeply: '0% de comisión por venta. El 100% de tu dinero es totalmente tuyo.',
    },
    {
      feature: 'Disponibilidad y ventas 24/7',
      manual: 'Si estás dormido o almorzando, el cliente se va a tu competencia.',
      traditional: 'Funciona 24/7 pero con alta tasa de abandono de carrito (80%).',
      zeply: 'Tu tienda y embudos de venta venden 24/7 y te dejan los pedidos listos.',
    },
    {
      feature: 'Cobros y dinero de las ventas',
      manual: 'Transferencias manuales que debes verificar una por una.',
      traditional: 'Pasarelas que congelan tu dinero de 7 a 15 días hábiles.',
      zeply: 'Pago directo e inmediato a tu Nequi, Bancolombia o contraentrega.',
    },
    {
      feature: 'Despacho con transportadoras',
      manual: 'Hacer filas en sucursales y llenar guías a mano.',
      traditional: 'Requiere plugins costosos en dólares no adaptados a Colombia.',
      zeply: 'Alianza estratégica con Envía, Coordinadora e Inter Rapidísimo.',
    },
  ];

  return (
    <section
      id="comparativa"
      className="comparison-section-wrapper"
      style={{
        padding: '90px 24px',
        background: 'linear-gradient(180deg, #fafcfd 0%, #f0fdfa 40%, #fafcfd 100%)',
        position: 'relative',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
        }}
      >
        {/* Cabecera Centrada y Equilibrada */}
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 52px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '9999px',
              backgroundColor: '#e0f2fe',
              border: '1px solid #bae6fd',
              color: '#0284c7',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
              marginBottom: '14px',
              maxWidth: '100%',
            }}
          >
            <Zap size={14} style={{ flexShrink: 0 }} />
            <span>¿Por Qué Elegir Zeply Frente a Otras Opciones?</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 3.8vw, 2.9rem)',
              fontWeight: 800,
              color: '#0b1528',
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
              marginBottom: '14px',
            }}
          >
            Vender Solo por Chats Sueltos te Hace Perder hasta el 65% de tus Ventas
          </h2>

          <p
            style={{
              fontSize: 'clamp(0.96rem, 1.4vw, 1.08rem)',
              color: '#64748b',
              lineHeight: 1.6,
              margin: '0 auto',
              maxWidth: '720px',
            }}
          >
            Compara las 3 alternativas reales para vender por internet en Colombia. Descubre cómo Zeply elimina el caos de WhatsApp y las altas comisiones de plataformas tradicionales.
          </p>
        </div>

        {/* 3 Columnas de Embudo Comparativo */}
        <div className="landing-comparison-grid" style={{ marginBottom: '52px' }}>
          {/* Columna 1: Venta Manual por WhatsApp */}
          <div
            className="comparison-card"
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '28px 24px',
              border: '1px solid #fee2e2',
              boxShadow: '0 10px 30px rgba(239, 68, 68, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minWidth: 0,
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '18px',
                  paddingBottom: '14px',
                  borderBottom: '1px solid #fee2e2',
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    backgroundColor: '#fef2f2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ef4444',
                    flexShrink: 0,
                  }}
                >
                  <XCircle size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#991b1b', margin: 0 }}>
                    1. Chat Manual
                  </h3>
                  <span style={{ fontSize: '0.78rem', color: '#b91c1c', fontWeight: 600 }}>
                    Fotos sueltas sin catálogo
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.88rem' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <XCircle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#475569' }}>
                    <strong>Responder "¿precio?" todo el día:</strong> Desgaste respondiendo chats repetitivos.
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <XCircle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#475569' }}>
                    <strong>Galería colapsada:</strong> Enviar 20 fotos satura la memoria del celular del cliente.
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <XCircle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#475569' }}>
                    <strong>Fuga de ventas nocturnas:</strong> Si tardas más de 10 min en responder, compran a otro.
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <XCircle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#475569' }}>
                    <strong>Desorden en despachos:</strong> Datos de entrega incompletos sin barrio especificado.
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: '24px',
                padding: '14px',
                backgroundColor: '#fff1f2',
                borderRadius: '14px',
                border: '1px dashed #fca5a5',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#991b1b', textTransform: 'uppercase' }}>
                Conversión promedio
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#b91c1c' }}>
                1.5% - 2.0%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#7f1d1d' }}>
                Pierdes 8 de cada 10 clientes
              </div>
            </div>
          </div>

          {/* Columna 2: Tiendas Lentas Tradicionales */}
          <div
            className="comparison-card"
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '28px 24px',
              border: '1px solid #fed7aa',
              boxShadow: '0 10px 30px rgba(245, 158, 11, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minWidth: 0,
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '18px',
                  paddingBottom: '14px',
                  borderBottom: '1px solid #ffedd5',
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    backgroundColor: '#fffbeb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#d97706',
                    flexShrink: 0,
                  }}
                >
                  <AlertTriangle size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#92400e', margin: 0 }}>
                    2. Tienda Tradicional
                  </h3>
                  <span style={{ fontSize: '0.78rem', color: '#b45309', fontWeight: 600 }}>
                    Shopify / WooCommerce
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.88rem' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <AlertTriangle size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#475569' }}>
                    <strong>Cobro en dólares (USD):</strong> Planes costosos que suben de precio con el dólar.
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <AlertTriangle size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#475569' }}>
                    <strong>Comisiones abusivas:</strong> Te quitan entre el 2% y 5% de cada venta que logras.
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <AlertTriangle size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#475569' }}>
                    <strong>Checkout complicado:</strong> Piden crear usuario y contraseñas que el colombiano odia.
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <AlertTriangle size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#475569' }}>
                    <strong>Retención de fondos:</strong> Pasarelas tardan hasta 15 días en transferirte tu dinero.
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: '24px',
                padding: '14px',
                backgroundColor: '#fffbeb',
                borderRadius: '14px',
                border: '1px dashed #fcd34d',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#92400e', textTransform: 'uppercase' }}>
                Abandono de carrito
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#b45309' }}>
                Hasta 80%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#78350f' }}>
                Comisiones + retenciones bancarias
              </div>
            </div>
          </div>

          {/* Columna 3: Ecosistema Zeply (Ganador Destacado) */}
          <div
            className="comparison-card"
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '28px 24px',
              border: '2px solid #14b8a6',
              boxShadow: '0 20px 45px rgba(20, 184, 166, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              minWidth: 0,
            }}
          >
            {/* Badge superior */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                background: 'linear-gradient(135deg, #0284c7 0%, #14b8a6 100%)',
                color: '#ffffff',
                padding: '6px 16px',
                borderRadius: '0 0 0 16px',
                fontSize: '0.7rem',
                fontWeight: 800,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Ecosistema Ganador
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '18px',
                  paddingBottom: '14px',
                  borderBottom: '1px solid #ccfbf1',
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    backgroundColor: '#f0fdfa',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#0d9488',
                    flexShrink: 0,
                  }}
                >
                  <CheckCircle2 size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f766e', margin: 0 }}>
                    3. Con Zeply
                  </h3>
                  <span style={{ fontSize: '0.78rem', color: '#0d9488', fontWeight: 700 }}>
                    Tienda + WhatsApp + Embudos IA
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.88rem' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <CheckCircle2 size={18} color="#0d9488" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#1e293b' }}>
                    <strong>Catálogo 24/7 en alta velocidad:</strong> El cliente ve fotos en HD, tallas y stock en segundos.
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <CheckCircle2 size={18} color="#0d9488" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#1e293b' }}>
                    <strong>Orden lista para despachar:</strong> Te llega al WhatsApp con nombre, dirección, barrio y total.
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <CheckCircle2 size={18} color="#0d9488" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#1e293b' }}>
                    <strong>0% comisión por venta:</strong> Todo el dinero va directo a tu cuenta sin descuentos.
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <CheckCircle2 size={18} color="#0d9488" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#1e293b' }}>
                    <strong>Alianza logística nacional:</strong> Tarifas y tiempos con Envía y transportadoras aliadas.
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: '24px',
                padding: '14px',
                backgroundColor: '#f0fdfa',
                borderRadius: '14px',
                border: '1px solid #99f6e4',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#0f766e', textTransform: 'uppercase' }}>
                Tasa de Conversión Real
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0d9488' }}>
                +380% Crecimiento
              </div>
              <div style={{ fontSize: '0.72rem', color: '#134e4a', fontWeight: 600 }}>
                El cliente arma el pedido y compra feliz
              </div>
            </div>
          </div>
        </div>

        {/* Tabla Detallada Resumida (Desktop) + Tarjetas Limpias (Móvil) */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            border: '1px solid #e2e8f0',
            overflow: 'hidden',
            boxShadow: '0 8px 25px rgba(15, 23, 42, 0.04)',
          }}
        >
          <div
            style={{
              padding: '18px 20px',
              backgroundColor: '#f8fafc',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '6px 16px',
            }}
          >
            <span style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0b1528' }}>
              Comparativa Funcional Rápida
            </span>
            <span style={{ fontSize: '0.78rem', color: '#0d9488', fontWeight: 700 }}>
              Optimizado 100% para el mercado colombiano
            </span>
          </div>

          {/* Vista Desktop: Tabla */}
          <div className="comparison-table-desktop" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: '#f1f5f9' }}>
                  <th style={{ padding: '16px 20px', color: '#475569', fontWeight: 700 }}>Funcionalidad</th>
                  <th style={{ padding: '16px 20px', color: '#991b1b', fontWeight: 700 }}>Venta Manual WhatsApp</th>
                  <th style={{ padding: '16px 20px', color: '#b45309', fontWeight: 700 }}>Shopify / Tradicional</th>
                  <th style={{ padding: '16px 20px', color: '#0d9488', fontWeight: 800, backgroundColor: '#f0fdfa' }}>
                    Con Zeply
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, idx) => (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: '1px solid #f1f5f9',
                      backgroundColor: idx % 2 === 0 ? '#ffffff' : '#fafcfd',
                    }}
                  >
                    <td style={{ padding: '14px 20px', fontWeight: 700, color: '#1e293b' }}>
                      {row.feature}
                    </td>
                    <td style={{ padding: '14px 20px', color: '#64748b' }}>
                      {row.manual}
                    </td>
                    <td style={{ padding: '14px 20px', color: '#64748b' }}>
                      {row.traditional}
                    </td>
                    <td
                      style={{
                        padding: '14px 20px',
                        fontWeight: 700,
                        color: '#0f766e',
                        backgroundColor: '#f0fdfa',
                      }}
                    >
                      ✓ {row.zeply}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Vista Móvil: Tarjetas Apiladas Legibles sin Scroll Horizontal */}
          <div className="comparison-cards-mobile" style={{ padding: '14px' }}>
            {comparisonData.map((row, idx) => (
              <div
                key={idx}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  backgroundColor: '#ffffff',
                }}
              >
                <div
                  style={{
                    padding: '12px 14px',
                    backgroundColor: '#f8fafc',
                    borderBottom: '1px solid #e2e8f0',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    color: '#0b1528',
                  }}
                >
                  {row.feature}
                </div>

                {/* Con Zeply primero y destacado */}
                <div
                  style={{
                    padding: '12px 14px',
                    backgroundColor: '#f0fdfa',
                    borderBottom: '1px solid #ccfbf1',
                  }}
                >
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#0d9488', textTransform: 'uppercase', marginBottom: '3px' }}>
                    ✓ Con Zeply
                  </div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0f766e', lineHeight: 1.45 }}>
                    {row.zeply}
                  </div>
                </div>

                {/* Alternativas */}
                <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#b91c1c', textTransform: 'uppercase', marginBottom: '2px' }}>
                      ✕ Chat Manual WhatsApp
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.4 }}>
                      {row.manual}
                    </div>
                  </div>
                  <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '8px' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#b45309', textTransform: 'uppercase', marginBottom: '2px' }}>
                      ! Shopify / Tradicional
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.4 }}>
                      {row.traditional}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Botón CTA debajo de la comparativa */}
        <div style={{ textAlign: 'center', marginTop: '36px' }}>
          <Link
            to="/registro"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '16px 32px',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, #0284c7 0%, #14b8a6 100%)',
              color: '#ffffff',
              fontSize: '0.98rem',
              fontWeight: 800,
              textDecoration: 'none',
              boxShadow: '0 10px 25px rgba(20, 184, 166, 0.3)',
              maxWidth: '100%',
            }}
            className="btn-hover-scale"
          >
            <span>Crear mi Tienda Gratis Ahora (7 Días)</span>
            <ArrowRight size={18} style={{ flexShrink: 0 }} />
          </Link>
          <div style={{ marginTop: '10px', fontSize: '0.8rem', color: '#64748b' }}>
            Sin tarjeta de crédito • Activación en menos de 5 minutos • 0% comisiones
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .comparison-section-wrapper {
            padding: 60px 16px !important;
          }
          .comparison-card {
            padding: 22px 18px !important;
          }
        }
      `}</style>
    </section>
  );
}
