import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Zap, 
  ShoppingBag,
  Eye,
  Truck,
  Check
} from 'lucide-react';

const WhatsAppIcon = ({ size = 18, color = '#ffffff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

const NICHES = [
  { text: 'Ropa & Moda', color: '#0ea5e9' },
  { text: 'Calzado & Sneakers', color: '#10b981' },
  { text: 'Joyería & Relojes', color: '#f59e0b' },
  { text: 'Belleza & Skincare', color: '#ec4899' },
  { text: 'Perfumería de Lujo', color: '#8b5cf6' },
  { text: 'Tecnología & Celulares', color: '#06b6d4' },
];

export default function HeroSection() {
  const [nicheIdx, setNicheIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Efecto máquina de escribir (Typewriter)
  useEffect(() => {
    const fullText = NICHES[nicheIdx].text;
    let timer;

    if (!isDeleting) {
      if (displayedText.length < fullText.length) {
        timer = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length + 1));
        }, 90);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length - 1));
        }, 45);
      } else {
        setIsDeleting(false);
        setNicheIdx((prev) => (prev + 1) % NICHES.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, nicheIdx]);

  const activeColor = NICHES[nicheIdx].color;

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '94vh',
        paddingTop: '120px',
        paddingBottom: '70px',
        background: 'radial-gradient(ellipse 90% 60% at 50% -15%, rgba(45, 212, 191, 0.22) 0%, rgba(14, 165, 233, 0.12) 40%, rgba(250, 252, 253, 0) 80%), #fafcfd',
        overflow: 'hidden',
      }}
    >
      {/* Glows de fondo */}
      <div
        style={{
          position: 'absolute',
          top: '60px',
          left: '8%',
          width: '360px',
          height: '360px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(94, 234, 212, 0.25) 0%, rgba(255, 255, 255, 0) 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '180px',
          right: '8%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(255, 255, 255, 0) 70%)',
          filter: 'blur(55px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '50px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Columna Izquierda: Copy persuasivo con estilo máquina de escribir */}
        <div>
          {/* Badge Oficial */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, rgba(240, 253, 250, 0.95) 0%, rgba(224, 242, 254, 0.95) 100%)',
              border: '1px solid rgba(45, 212, 191, 0.45)',
              boxShadow: '0 2px 10px rgba(20, 184, 166, 0.12)',
              marginBottom: '20px',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: '#10b981',
                color: '#ffffff',
              }}
            >
              <Zap size={11} strokeWidth={3} />
            </span>
            <span
              style={{
                fontSize: '0.82rem',
                fontWeight: 800,
                color: '#0d9488',
                letterSpacing: '0.01em',
              }}
            >
              Plataforma E-commerce para Vender por WhatsApp en Colombia
            </span>
          </div>

          {/* H1 Principal con Efecto Escritura */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              color: '#0b1528',
              marginBottom: '22px',
            }}
          >
            Crea tu Tienda Online para{' '}
            <span
              style={{
                color: activeColor,
                borderBottom: `3px solid ${activeColor}`,
                paddingBottom: '2px',
                display: 'inline-block',
                minWidth: '220px',
              }}
            >
              {displayedText}
              <span style={{ animation: 'blink 1s step-end infinite', color: activeColor }}>|</span>
            </span>
            <span
              style={{
                display: 'block',
                fontSize: 'clamp(1.9rem, 4vw, 2.8rem)',
                color: '#0284c7',
                marginTop: '8px',
                fontWeight: 900,
              }}
            >
              Vende Más por WhatsApp
            </span>
          </h1>

          {/* Párrafo descriptivo con SEO y propuesta de valor */}
          <p
            style={{
              fontSize: '1.1rem',
              lineHeight: 1.65,
              color: '#475569',
              marginBottom: '32px',
              maxWidth: '560px',
            }}
          >
            <strong>Deja de perder ventas en chats desordenados.</strong> Zeply te da una tienda web moderna, 
            un catálogo con fotos por color, inventario por tallas y un carrito inteligente que envía el pedido 
            listo con dirección y total directamente al WhatsApp de tu negocio.
          </p>

          {/* Grupo de Botones CTA */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              alignItems: 'center',
              marginBottom: '36px',
            }}
          >
            <Link
              to="/registro"
              className="shimmer-button"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '1.05rem',
                fontWeight: 900,
                color: '#ffffff',
                padding: '16px 32px',
                borderRadius: '9999px',
                textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(14, 165, 233, 0.35)',
              }}
            >
              <Sparkles size={18} />
              <span>Crear mi Tienda Gratis (7 Días)</span>
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/tienda/aura-moda"
              target="_blank"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.95rem',
                fontWeight: 800,
                color: '#0f172a',
                padding: '15px 24px',
                borderRadius: '9999px',
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
                transition: 'all 0.2s ease',
              }}
            >
              <Eye size={17} color="#0284c7" />
              <span>Ver Tienda Pública Demo</span>
            </Link>
          </div>

          {/* Sellos de Confianza */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px',
              alignItems: 'center',
              fontSize: '0.85rem',
              color: '#64748b',
              fontWeight: 700,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} color="#10b981" />
              <span>Sin tarjeta de crédito</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} color="#10b981" />
              <span>0% comisiones por venta</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} color="#10b981" />
              <span>Lista en 5 minutos</span>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Mockup Estable, Grande y de Alta Conversión */}
        <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
          {/* Tarjeta Dispositivo Tienda Online */}
          <div
            style={{
              width: '100%',
              maxWidth: '430px',
              backgroundColor: '#ffffff',
              borderRadius: '32px',
              overflow: 'hidden',
              boxShadow: '0 25px 60px -12px rgba(11, 21, 40, 0.25), 0 0 0 1px rgba(226, 232, 240, 0.9)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Barra Superior de la Tienda */}
            <div
              style={{
                backgroundColor: '#0284c7',
                padding: '10px 16px',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
                fontWeight: 800,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: '#ffffff', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>
                  A
                </div>
                <div>
                  <div style={{ lineHeight: 1.1 }}>Aura Moda & Joyería</div>
                  <span style={{ fontSize: '0.65rem', color: '#bbf7d0', fontWeight: 700 }}>● Tienda Oficial Verificada</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '999px', fontSize: '0.72rem' }}>
                <ShoppingBag size={13} />
                <span>Carrito (2)</span>
              </div>
            </div>

            {/* Banner Dinámico de la Tienda */}
            <div
              style={{
                padding: '7px 14px',
                backgroundColor: '#0369a1',
                color: '#ffffff',
                fontSize: '0.72rem',
                fontWeight: 700,
                textAlign: 'center',
              }}
            >
              🚚 Envíos seguros a toda Colombia • Pago Contraentrega
            </div>

            {/* Hero Banner de Colección */}
            <div style={{ position: 'relative', height: '140px', backgroundColor: '#0f172a' }}>
              <img
                src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80"
                alt="Banner Colección"
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
              />
              <div style={{ position: 'absolute', inset: 0, padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', color: '#ffffff' }}>
                <span style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#38bdf8' }}>Colección 2026</span>
                <div style={{ fontSize: '1.05rem', fontWeight: 900, lineHeight: 1.2 }}>Tendencias Exclusivas en Streetwear</div>
              </div>
            </div>

            {/* Ficha de Producto Destacado */}
            <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px', backgroundColor: '#ffffff' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                <img
                  src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&auto=format&fit=crop&q=80"
                  alt="Chaqueta Bomber"
                  style={{ width: '84px', height: '84px', borderRadius: '14px', objectFit: 'cover', border: '1px solid #e2e8f0' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.65rem', fontWeight: 800, backgroundColor: '#fef3c7', color: '#b45309', padding: '2px 6px', borderRadius: '4px' }}>
                      🔥 MÁS VENDIDO
                    </span>
                    <span style={{ fontSize: '0.65rem', fontWeight: 800, backgroundColor: '#dcfce7', color: '#166534', padding: '2px 6px', borderRadius: '4px' }}>
                      EN STOCK
                    </span>
                  </div>
                  <h4 style={{ fontSize: '0.92rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
                    Chaqueta Bomber Aviator Cuero
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                    <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528' }}>
                      $295.000 COP
                    </span>
                    <span style={{ fontSize: '0.78rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                      $380.000
                    </span>
                  </div>
                </div>
              </div>

              {/* Tallas y Colores */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc', padding: '8px 12px', borderRadius: '10px', fontSize: '0.75rem' }}>
                <div>
                  <span style={{ color: '#64748b', fontWeight: 700 }}>Talla: </span>
                  <strong style={{ color: '#0b1528' }}>M (Disponible)</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b', fontWeight: 700 }}>Color: </span>
                  <strong style={{ color: '#0b1528' }}>Negro Mate</strong>
                </div>
              </div>

              {/* Botón Principal: Pedir por WhatsApp */}
              <a
                href="https://wa.me/573124567890?text=Hola,%20deseo%20confirmar%20mi%20orden%20de%20la%20Chaqueta%20Bomber%20por%20$295.000%20COP"
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: '13px',
                  borderRadius: '12px',
                  backgroundColor: '#25D366',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.92rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  textDecoration: 'none',
                  boxShadow: '0 6px 18px rgba(37, 211, 102, 0.4)',
                }}
              >
                <WhatsAppIcon size={20} color="#ffffff" />
                <span>Pedir por WhatsApp (Orden Lista)</span>
              </a>

              {/* Garantía */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.72rem', color: '#64748b', paddingTop: '6px', borderTop: '1px solid #f1f5f9' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Truck size={13} color="#0284c7" /> Despacho en 24h
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldCheck size={13} color="#16a34a" /> Garantía de cambio
                </span>
                <span>0% Comisiones</span>
              </div>
            </div>

            {/* Toast Flotante con Datos Reales */}
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '12px',
                right: '12px',
                backgroundColor: 'rgba(11, 21, 40, 0.94)',
                backdropFilter: 'blur(8px)',
                color: '#ffffff',
                padding: '9px 12px',
                borderRadius: '12px',
                fontSize: '0.74rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
              }}
            >
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22c55e', flexShrink: 0 }} />
              <span style={{ flex: 1 }}>
                <strong>Pedido #1043 recibido:</strong> $344.500 COP • Despacho programado
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
