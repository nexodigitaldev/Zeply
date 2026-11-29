import React from 'react';
import { useInView, useAnimatedCounter } from '../../hooks/useMotion';
import { 
  Store, 
  TrendingUp, 
  DollarSign, 
  Percent, 
  HeartHandshake, 
  MessageCircle, 
  Sparkles,
  ShoppingBag,
  Award,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function StatsTicker() {
  const [containerRef, inView] = useInView({ threshold: 0.15 });

  const salesCount = useAnimatedCounter(4.8, 2200, inView, 1);
  const storesCount = useAnimatedCounter(1850, 2000, inView, 0);
  const ordersCount = useAnimatedCounter(280, 2000, inView, 0);
  const satisfactionCount = useAnimatedCounter(99.4, 2000, inView, 1);
  const conversionGrowth = useAnimatedCounter(380, 2200, inView, 0);

  return (
    <section
      ref={containerRef}
      style={{
        padding: '90px 24px',
        backgroundColor: '#ffffff',
        position: 'relative',
        borderTop: '1px solid #f1f5f9',
        borderBottom: '1px solid #f1f5f9',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
        }}
      >
        {/* Cabecera de Sección Estilo Tiendanube */}
        <div
          style={{
            textAlign: 'center',
            maxWidth: '780px',
            margin: '0 auto 50px',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 16px',
              borderRadius: '9999px',
              backgroundColor: '#f0fdfa',
              border: '1px solid #ccfbf1',
              color: '#0d9488',
              fontSize: '0.82rem',
              fontWeight: 800,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}
          >
            <Sparkles size={14} />
            <span>Métricas Reales Comprobadas en Colombia</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 3.8vw, 2.7rem)',
              fontWeight: 800,
              color: '#0b1528',
              letterSpacing: '-0.02em',
              lineHeight: 1.15,
              marginBottom: '14px',
            }}
          >
            Conoce el Impacto de Zeply a Través de sus Números
          </h2>

          <p
            style={{
              fontSize: '1.05rem',
              color: '#64748b',
              lineHeight: 1.6,
            }}
          >
            Cientos de marcas de ropa, calzado, joyería, tecnología y cosmética automatizan sus ventas por WhatsApp y multiplican sus ingresos diarios sin pagar comisiones por venta.
          </p>
        </div>

        {/* Bento Grid Principal */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '24px',
          }}
        >
          {/* Card 1: Gran Bloque Azul Oscuro - Ventas Procesadas (7 cols) */}
          <div
            style={{
              gridColumn: 'span 7',
              backgroundColor: '#0b1528',
              color: '#ffffff',
              borderRadius: '28px',
              padding: '38px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(11, 21, 40, 0.12)',
              minHeight: '260px',
            }}
            className="bento-card-large"
          >
            {/* Glow decorativo de fondo */}
            <div
              style={{
                position: 'absolute',
                top: '-40px',
                right: '-40px',
                width: '220px',
                height: '220px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(14, 165, 233, 0.35) 0%, rgba(14, 165, 233, 0) 70%)',
                filter: 'blur(30px)',
                pointerEvents: 'none',
              }}
            />

            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 12px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  color: '#38bdf8',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  marginBottom: '18px',
                }}
              >
                <TrendingUp size={15} />
                <span>Volumen Transaccional</span>
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                  fontWeight: 800,
                  color: '#ffffff',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  marginBottom: '10px',
                }}
              >
                +${salesCount.toFixed(1)} <span style={{ color: '#38bdf8' }}>Mil Millones</span>
              </div>
              <div
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: '#cbd5e1',
                  marginBottom: '6px',
                }}
              >
                En ventas procesadas en pesos colombianos (COP)
              </div>
            </div>

            <div
              style={{
                fontSize: '0.88rem',
                color: '#94a3b8',
                lineHeight: 1.5,
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                paddingTop: '16px',
                marginTop: '16px',
              }}
            >
              Dinero depositado de forma directa e inmediata a las cuentas de los emprendedores vía Nequi, Bancolombia y contraentrega.
            </div>
          </div>

          {/* Card 2: Foto de Emprendedora Real en Tienda / Boutique (5 cols) */}
          <div
            style={{
              gridColumn: 'span 5',
              borderRadius: '28px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.08)',
              minHeight: '260px',
            }}
            className="bento-photo-card"
          >
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80"
              alt="Emprendedora colombiana exitosa"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(11,21,40,0.88) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '24px',
                color: '#ffffff',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#10b981',
                  color: '#ffffff',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  width: 'fit-content',
                  marginBottom: '8px',
                }}
              >
                <CheckCircle2 size={13} />
                <span>CASO DE ÉXITO EN COLOMBIA</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', lineHeight: 1.3 }}>
                "Pasamos de enviar fotos sueltas por chat a despachar 35 pedidos diarios con Zeply."
              </div>
              <div style={{ fontSize: '0.8rem', color: '#cbd5e1', marginTop: '4px' }}>
                Mariana C. • Fundadora de boutique de moda en Medellín
              </div>
            </div>
          </div>

          {/* Card 3: Marcas Activas (4 cols) */}
          <div
            style={{
              gridColumn: 'span 4',
              backgroundColor: '#f8fafc',
              borderRadius: '28px',
              padding: '32px 28px',
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.04)',
              transition: 'transform 0.25s ease',
            }}
            className="bento-card-small"
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                backgroundColor: '#e0f2fe',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0284c7',
                marginBottom: '16px',
              }}
            >
              <Store size={26} />
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.8rem',
                  fontWeight: 800,
                  color: '#0b1528',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}
              >
                +{storesCount.toLocaleString()}
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>
                Marcas Activas
              </div>
              <p style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                Comercios vendiendo en Bogotá, Medellín, Cali, Barranquilla, Bucaramanga y todo el país.
              </p>
            </div>
          </div>

          {/* Card 4: Pedidos por WhatsApp (4 cols) */}
          <div
            style={{
              gridColumn: 'span 4',
              backgroundColor: '#f0fdfa',
              borderRadius: '28px',
              padding: '32px 28px',
              border: '1px solid #99f6e4',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 8px 24px rgba(20, 184, 166, 0.06)',
            }}
            className="bento-card-small"
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                backgroundColor: '#ccfbf1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0d9488',
                marginBottom: '16px',
              }}
            >
              <MessageCircle size={26} />
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.8rem',
                  fontWeight: 800,
                  color: '#0f766e',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}
              >
                +{ordersCount} mil
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#134e4a', marginBottom: '4px' }}>
                Pedidos Coordinados
              </div>
              <p style={{ fontSize: '0.82rem', color: '#047857', lineHeight: 1.5, margin: 0 }}>
                Órdenes enviadas directamente al chat del vendedor con dirección, barrio y tallas listas.
              </p>
            </div>
          </div>

          {/* Card 5: Cero Comisiones (4 cols) */}
          <div
            style={{
              gridColumn: 'span 4',
              background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
              color: '#ffffff',
              borderRadius: '28px',
              padding: '32px 28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 12px 30px rgba(14, 165, 233, 0.22)',
            }}
            className="bento-card-small"
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                marginBottom: '16px',
              }}
            >
              <Percent size={26} />
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.8rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}
              >
                0%
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff', marginBottom: '4px' }}>
                Comisión por Venta
              </div>
              <p style={{ fontSize: '0.82rem', color: '#e0f2fe', lineHeight: 1.5, margin: 0 }}>
                A diferencia de otras plataformas que te cobran del 2% al 5%, en Zeply el 100% es para tu negocio.
              </p>
            </div>
          </div>

          {/* Card 6: Foto Emprendedor Despachando (4 cols) */}
          <div
            style={{
              gridColumn: 'span 4',
              borderRadius: '28px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.08)',
              minHeight: '230px',
            }}
            className="bento-photo-card"
          >
            <img
              src="https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&auto=format&fit=crop&q=80"
              alt="Despachos y empaque de pedidos"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(15,23,42,0.85) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '22px',
                color: '#ffffff',
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '0.98rem', lineHeight: 1.3 }}>
                Integrado con Transportadoras
              </div>
              <div style={{ fontSize: '0.78rem', color: '#cbd5e1', marginTop: '3px' }}>
                Envíos a todo el país con Envía, Coordinadora e Inter Rapidísimo.
              </div>
            </div>
          </div>

          {/* Card 7: Aumento en Conversión (4 cols) */}
          <div
            style={{
              gridColumn: 'span 4',
              backgroundColor: '#ffffff',
              borderRadius: '28px',
              padding: '32px 28px',
              border: '2px solid #5eead4',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 12px 28px rgba(20, 184, 166, 0.1)',
            }}
            className="bento-card-small"
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                backgroundColor: '#f0fdfa',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0d9488',
                marginBottom: '16px',
              }}
            >
              <TrendingUp size={26} />
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.8rem',
                  fontWeight: 800,
                  color: '#0f766e',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}
              >
                +{conversionGrowth}%
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#134e4a', marginBottom: '4px' }}>
                Aumento en Conversión
              </div>
              <p style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                Los clientes compran mucho más rápido cuando ven fotos en HD, tallas y botón de pedido directo.
              </p>
            </div>
          </div>

          {/* Card 8: Satisfacción Garantizada (4 cols) */}
          <div
            style={{
              gridColumn: 'span 4',
              backgroundColor: '#f8fafc',
              borderRadius: '28px',
              padding: '32px 28px',
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.04)',
            }}
            className="bento-card-small"
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                backgroundColor: '#fef3c7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#d97706',
                marginBottom: '16px',
              }}
            >
              <HeartHandshake size={26} />
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.8rem',
                  fontWeight: 800,
                  color: '#0b1528',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}
              >
                {satisfactionCount.toFixed(1)}%
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>
                Satisfacción de Clientes
              </div>
              <p style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                Acompañamiento en WhatsApp 7 días a la semana y soporte humano sin robots que confundan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
