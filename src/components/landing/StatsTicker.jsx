import React from 'react';
import { useInView, useAnimatedCounter } from '../../hooks/useMotion';
import {
  Rocket,
  Users,
  Store,
  Star,
  Percent,
} from 'lucide-react';

export default function StatsTicker() {
  const [containerRef, inView] = useInView({ threshold: 0.15 });

  const salesCount = useAnimatedCounter(4.8, 2200, inView, 1);
  const storesCount = useAnimatedCounter(1850, 2000, inView, 0);
  const ordersCount = useAnimatedCounter(280, 2000, inView, 0);
  const satisfactionCount = useAnimatedCounter(99.4, 2000, inView, 1);

  return (
    <section
      ref={containerRef}
      className="stats-section-wrapper"
      style={{
        padding: '70px 24px 80px',
        backgroundColor: '#ffffff',
        position: 'relative',
        borderTop: '1px solid #f1f5f9',
        borderBottom: '1px solid #f1f5f9',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
        }}
      >
        {/* Cabecera Estilo Tiendanube */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '40px',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 3.5vw, 2.7rem)',
              fontWeight: 800,
              color: '#0b1528',
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
            }}
          >
            Conoce más de Zeply a través de nuestros números
          </h2>
        </div>

        {/* Bento Grid Responsive */}
        <div className="bento-stats-grid">
          {/* 1. Foto Mujer Sonriente en Boutique (3 cols) */}
          <div
            style={{
              gridColumn: 'span 3',
              height: '210px',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 8px 25px rgba(0,0,0,0.06)',
            }}
            className="bento-photo-tienda"
          >
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80"
              alt="Emprendedora"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* 2. Tarjeta Azul Real: +$4.8 Mil M (4 cols) */}
          <div
            style={{
              gridColumn: 'span 4',
              backgroundColor: '#0050f0',
              color: '#ffffff',
              borderRadius: '24px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 12px 30px rgba(0, 80, 240, 0.25)',
              height: '210px',
            }}
            className="bento-card-tienda"
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                flexShrink: 0,
              }}
            >
              <Rocket size={18} />
            </div>

            <div>
              <div
                className="bento-stat-value"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.45rem, 3.2vw, 2.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.08,
                  marginBottom: '6px',
                }}
              >
                +${salesCount.toFixed(1)} Mil M
              </div>
              <div style={{ fontSize: '0.82rem', color: '#bfdbfe', fontWeight: 600, lineHeight: 1.35 }}>
                ventas anuales procesadas
              </div>
            </div>
          </div>

          {/* 3. Foto Emprendedora Joven (2 cols) */}
          <div
            style={{
              gridColumn: 'span 2',
              height: '210px',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 8px 25px rgba(0,0,0,0.06)',
            }}
            className="bento-photo-tienda"
          >
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=80"
              alt="Creadora de Marca"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* 4. Tarjeta Azul Cielo Suave: +280 mil pedidos (3 cols) */}
          <div
            style={{
              gridColumn: 'span 3',
              backgroundColor: '#dbeafe',
              color: '#1e3a8a',
              borderRadius: '24px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '210px',
            }}
            className="bento-card-tienda"
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0050f0',
                flexShrink: 0,
              }}
            >
              <Users size={18} />
            </div>

            <div>
              <div
                className="bento-stat-value"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.45rem, 3.2vw, 2.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.08,
                  marginBottom: '6px',
                  color: '#1e3a8a',
                }}
              >
                +{ordersCount} mil
              </div>
              <div style={{ fontSize: '0.82rem', color: '#2563eb', fontWeight: 700, lineHeight: 1.35 }}>
                pedidos coordinados por chat
              </div>
            </div>
          </div>

          {/* 5. Tarjeta Blanca / Gris: +1,850 marcas (3 cols) */}
          <div
            style={{
              gridColumn: 'span 3',
              backgroundColor: '#f8fafc',
              border: '1px solid #e2e8f0',
              color: '#0b1528',
              borderRadius: '24px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '210px',
            }}
            className="bento-card-tienda"
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#e0f2fe',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0284c7',
                flexShrink: 0,
              }}
            >
              <Store size={18} />
            </div>

            <div>
              <div
                className="bento-stat-value"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.45rem, 3.2vw, 2.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.08,
                  marginBottom: '6px',
                }}
              >
                +{storesCount.toLocaleString()}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600, lineHeight: 1.35 }}>
                marcas utilizan Zeply en Colombia
              </div>
            </div>
          </div>

          {/* 6. Foto Hombre Emprendedor mostrando tienda (2 cols) */}
          <div
            style={{
              gridColumn: 'span 2',
              height: '210px',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 8px 25px rgba(0,0,0,0.06)',
            }}
            className="bento-photo-tienda"
          >
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80"
              alt="Emprendedor de Tecnología"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* 7. Tarjeta Azul Oscuro Profundo: 99.4% satisfacción (4 cols) */}
          <div
            style={{
              gridColumn: 'span 4',
              backgroundColor: '#0b1528',
              color: '#ffffff',
              borderRadius: '24px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '210px',
              boxShadow: '0 12px 30px rgba(11, 21, 40, 0.2)',
            }}
            className="bento-card-tienda"
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#f59e0b',
                flexShrink: 0,
              }}
            >
              <Star size={18} fill="#f59e0b" />
            </div>

            <div>
              <div
                className="bento-stat-value"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.45rem, 3.2vw, 2.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.08,
                  marginBottom: '6px',
                }}
              >
                {satisfactionCount.toFixed(1)}%
              </div>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 600, lineHeight: 1.35 }}>
                de satisfacción con nuestro servicio y soporte
              </div>
            </div>
          </div>

          {/* 8. Tarjeta Azul Real: 0% comisión (3 cols) */}
          <div
            style={{
              gridColumn: 'span 3',
              backgroundColor: '#0050f0',
              color: '#ffffff',
              borderRadius: '24px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '210px',
              boxShadow: '0 12px 30px rgba(0, 80, 240, 0.25)',
            }}
            className="bento-card-tienda"
          >
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                flexShrink: 0,
              }}
            >
              <Percent size={18} />
            </div>

            <div>
              <div
                className="bento-stat-value"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.45rem, 3.2vw, 2.5rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.08,
                  marginBottom: '6px',
                }}
              >
                0%
              </div>
              <div style={{ fontSize: '0.82rem', color: '#bfdbfe', fontWeight: 600, lineHeight: 1.35 }}>
                comisión por venta para tu negocio
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .stats-section-wrapper {
            padding: 52px 16px 60px !important;
          }
        }
      `}</style>
    </section>
  );
}
