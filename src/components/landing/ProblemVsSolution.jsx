import React from 'react';
import { 
  XCircle, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  MessageCircle, 
  Clock, 
  Zap,
  ArrowRight,
  ShieldCheck,
  Percent,
  Truck,
  Smartphone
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
      style={{
        padding: '100px 24px',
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
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 60px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 16px',
              borderRadius: '9999px',
              backgroundColor: '#e0f2fe',
              border: '1px solid #bae6fd',
              color: '#0284c7',
              fontSize: '0.82rem',
              fontWeight: 800,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}
          >
            <Zap size={14} />
            <span>¿Por Qué Elegir Zeply Frente a Otras Opciones?</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 3.8vw, 2.9rem)',
              fontWeight: 800,
              color: '#0b1528',
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
              marginBottom: '16px',
            }}
          >
            Vender Solo por Chats Sueltos te Hace Perder hasta el 65% de tus Ventas
          </h2>

          <p
            style={{
              fontSize: '1.08rem',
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
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            marginBottom: '60px',
          }}
        >
          {/* Columna 1: Venta Manual por WhatsApp */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '26px',
              padding: '34px 28px',
              border: '1px solid #fee2e2',
              boxShadow: '0 10px 30px rgba(239, 68, 68, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '20px',
                  paddingBottom: '16px',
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
                  }}
                >
                  <XCircle size={24} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#991b1b', margin: 0 }}>
                    1. Chat Manual
                  </h3>
                  <span style={{ fontSize: '0.78rem', color: '#b91c1c', fontWeight: 600 }}>
                    Fotos sueltas sin catálogo
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.88rem' }}>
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
                marginTop: '28px',
                padding: '14px',
                backgroundColor: '#fff1f2',
                borderRadius: '14px',
                border: '1px dashed #fca5a5',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#991b1b', textTransform: 'uppercase' }}>
                Conversión promedio
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#b91c1c' }}>
                1.5% - 2.0%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#7f1d1d' }}>
                Pierdes 8 de cada 10 clientes
              </div>
            </div>
          </div>

          {/* Columna 2: Tiendas Lentas Tradicionales */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '26px',
              padding: '34px 28px',
              border: '1px solid #fed7aa',
              boxShadow: '0 10px 30px rgba(245, 158, 11, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '20px',
                  paddingBottom: '16px',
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
                  }}
                >
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#92400e', margin: 0 }}>
                    2. Tienda Tradicional
                  </h3>
                  <span style={{ fontSize: '0.78rem', color: '#b45309', fontWeight: 600 }}>
                    Shopify / WooCommerce
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.88rem' }}>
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
                marginTop: '28px',
                padding: '14px',
                backgroundColor: '#fffbeb',
                borderRadius: '14px',
                border: '1px dashed #fcd34d',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#92400e', textTransform: 'uppercase' }}>
                Abandono de carrito
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#b45309' }}>
                Hasta 80%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#78350f' }}>
                Comisiones + retenciones bancarias
              </div>
            </div>
          </div>

          {/* Columna 3: Ecosistema Zeply (Ganador Destacado) */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '26px',
              padding: '34px 28px',
              border: '2px solid #14b8a6',
              boxShadow: '0 20px 45px rgba(20, 184, 166, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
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
                padding: '6px 18px',
                borderRadius: '0 0 0 16px',
                fontSize: '0.74rem',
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
                  marginBottom: '20px',
                  paddingBottom: '16px',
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
                  }}
                >
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f766e', margin: 0 }}>
                    3. Con Zeply
                  </h3>
                  <span style={{ fontSize: '0.78rem', color: '#0d9488', fontWeight: 700 }}>
                    Tienda + WhatsApp + Embudos IA
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.88rem' }}>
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
                marginTop: '28px',
                padding: '14px',
                backgroundColor: '#f0fdfa',
                borderRadius: '14px',
                border: '1px solid #99f6e4',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f766e', textTransform: 'uppercase' }}>
                Tasa de Conversión Real
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0d9488' }}>
                +380% Crecimiento
              </div>
              <div style={{ fontSize: '0.72rem', color: '#134e4a', fontWeight: 600 }}>
                El cliente arma el pedido y compra feliz
              </div>
            </div>
          </div>
        </div>

        {/* Tabla Detallada Resumida */}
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
              padding: '20px 24px',
              backgroundColor: '#f8fafc',
              borderBottom: '1px solid #e2e8f0',
              fontWeight: 800,
              fontSize: '1.05rem',
              color: '#0b1528',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>Comparativa Funcional Rápida</span>
            <span style={{ fontSize: '0.78rem', color: '#0d9488', fontWeight: 700 }}>
              Optimizado 100% para el mercado colombiano
            </span>
          </div>

          <div style={{ overflowX: 'auto' }}>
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
        </div>

        {/* Botón CTA debajo de la comparativa */}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link
            to="/registro"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '16px 36px',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, #0284c7 0%, #14b8a6 100%)',
              color: '#ffffff',
              fontSize: '1.02rem',
              fontWeight: 800,
              textDecoration: 'none',
              boxShadow: '0 10px 25px rgba(20, 184, 166, 0.3)',
              transition: 'all 0.25s ease',
            }}
            className="btn-hover-scale"
          >
            <span>Crear mi Tienda Gratis Ahora (7 Días)</span>
            <ArrowRight size={18} />
          </Link>
          <div style={{ marginTop: '10px', fontSize: '0.8rem', color: '#64748b' }}>
            Sin tarjeta de crédito • Activación en menos de 5 minutos • 0% comisiones
          </div>
        </div>
      </div>
    </section>
  );
}
