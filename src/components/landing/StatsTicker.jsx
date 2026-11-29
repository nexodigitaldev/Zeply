import React from 'react';
import { useInView, useAnimatedCounter } from '../../hooks/useMotion';
import { 
  Rocket,
  Users,
  Store,
  Star,
  Percent,
  TrendingUp,
  HeartHandshake,
  CheckCircle2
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
        {/* Cabecera Estilo Tiendanube Captura 12 */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '45px',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 3.5vw, 2.7rem)',
              fontWeight: 800,
              color: '#0b1528',
              letterSpacing: '-0.025em',
            }}
          >
            Conoce más de Zeply a través de nuestros números
          </h2>
        </div>

        {/* Bento Grid Idéntico a Captura 12 Tiendanube */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '18px',
          }}
        >
          {/* Fila 1 */}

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

          {/* 2. Tarjeta Azul Real Tiendanube: +$4.8 Mil Millones (4 cols) */}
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
              }}
            >
              <Rocket size={18} />
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 3.2vw, 2.6rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}
              >
                +${salesCount.toFixed(1)} Mil M
              </div>
              <div style={{ fontSize: '0.85rem', color: '#bfdbfe', fontWeight: 600 }}>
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
              }}
            >
              <Users size={18} />
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 3.2vw, 2.6rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '6px',
                  color: '#1e3a8a',
                }}
              >
                +{ordersCount} mil
              </div>
              <div style={{ fontSize: '0.85rem', color: '#3b82f6', fontWeight: 700 }}>
                pedidos coordinados por chat
              </div>
            </div>
          </div>

          {/* Fila 2 */}

          {/* 5. Tarjeta Blanca / Gris: +1.800 marcas (3 cols) */}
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
              }}
            >
              <Store size={18} />
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 3.2vw, 2.6rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}
              >
                +{storesCount.toLocaleString()}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>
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
              }}
            >
              <Star size={18} fill="#f59e0b" />
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 3.2vw, 2.6rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}
              >
                {satisfactionCount.toFixed(1)}%
              </div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 600 }}>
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
              }}
            >
              <Percent size={18} />
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 3.2vw, 2.6rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}
              >
                0%
              </div>
              <div style={{ fontSize: '0.85rem', color: '#bfdbfe', fontWeight: 600 }}>
                comisión por venta para tu negocio
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
