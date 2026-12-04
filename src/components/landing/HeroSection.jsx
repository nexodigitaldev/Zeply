import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  Star,
} from 'lucide-react';

const WhatsAppIcon = ({ size = 18, color = '#ffffff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

const NICHES = [
  { text: 'Ropa & Moda', color: '#0050f0' },
  { text: 'Calzado & Sneakers', color: '#059669' },
  { text: 'Joyería & Relojes', color: '#d97706' },
  { text: 'Belleza & Skincare', color: '#db2777' },
  { text: 'Perfumería de Lujo', color: '#7c3aed' },
  { text: 'Tecnología & Celulares', color: '#0284c7' },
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
        }, 85);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length - 1));
        }, 40);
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
      className="hero-section-wrapper"
      style={{
        position: 'relative',
        backgroundColor: '#fafcfd',
        overflow: 'hidden',
      }}
    >
      {/* Glow suave superior */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(1000px, 140vw)',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(224, 242, 254, 0.45) 0%, rgba(240, 253, 250, 0) 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="landing-hero-grid"
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Columna Izquierda: Copy persuasivo con el nicho DEBAJO */}
        <div style={{ minWidth: 0 }}>
          {/* Badge Oficial */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '9999px',
              backgroundColor: '#eff6ff',
              border: '1px solid #bfdbfe',
              marginBottom: '18px',
              maxWidth: '100%',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#0050f0',
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: '0.8rem',
                fontWeight: 800,
                color: '#0050f0',
                letterSpacing: '0.01em',
                lineHeight: 1.3,
              }}
            >
              Plataforma E-commerce para Vender por WhatsApp en Colombia
            </span>
          </div>

          {/* H1 Principal con el nicho DEBAJO en su propia línea */}
          <h1
            style={{
              fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: 'clamp(1.95rem, 4.2vw, 3.2rem)',
              fontWeight: 800,
              lineHeight: 1.16,
              letterSpacing: '-0.03em',
              color: '#0f172a',
              marginBottom: '18px',
            }}
          >
            Crea tu Tienda Online para
            <div
              style={{
                color: activeColor,
                fontSize: 'clamp(1.65rem, 3.5vw, 2.6rem)',
                minHeight: '1.25em',
                marginTop: '4px',
                marginBottom: '4px',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                wordBreak: 'break-word',
              }}
            >
              {displayedText}
              <span style={{ animation: 'blink 1s step-end infinite', color: activeColor }}>|</span>
            </div>
            <span
              style={{
                display: 'block',
                fontSize: 'clamp(1.55rem, 3.4vw, 2.4rem)',
                color: '#0050f0',
                fontWeight: 800,
              }}
            >
              Vende Más por WhatsApp
            </span>
          </h1>

          {/* Párrafo descriptivo */}
          <p
            style={{
              fontSize: 'clamp(0.98rem, 1.5vw, 1.1rem)',
              lineHeight: 1.65,
              color: '#475569',
              marginBottom: '28px',
              maxWidth: '520px',
            }}
          >
            Deja de perder ventas en chats desordenados. Zeply te da una tienda web moderna, un catálogo con fotos por color, inventario por tallas y un carrito inteligente que envía el pedido estructurado al WhatsApp de tu negocio.
          </p>

          {/* CTAs */}
          <div
            className="hero-cta-group"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
              marginBottom: '26px',
            }}
          >
            <Link
              to="/registro"
              className="btn-hover-scale hero-cta-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                padding: '15px 30px',
                borderRadius: '9999px',
                backgroundColor: '#0050f0',
                color: '#ffffff',
                fontSize: '1rem',
                fontWeight: 800,
                textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(0, 80, 240, 0.35)',
              }}
            >
              <span>Crear mi Tienda Gratis (7 Días)</span>
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/plantillas/perfumes-noir"
              className="btn-hover-scale hero-cta-secondary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '14px 24px',
                borderRadius: '9999px',
                backgroundColor: '#ffffff',
                color: '#0b1528',
                fontSize: '0.95rem',
                fontWeight: 700,
                textDecoration: 'none',
                border: '1.5px solid #cbd5e1',
                boxShadow: '0 2px 8px rgba(15, 23, 42, 0.05)',
              }}
            >
              <Eye size={17} color="#0050f0" />
              <span>Ver Tienda Demo</span>
            </Link>
          </div>

          {/* Micro-Garantías */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px 20px',
              alignItems: 'center',
              fontSize: '0.84rem',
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

        {/* Columna Derecha: Composición Limpia Estilo Tiendanube */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', minWidth: 0 }}>
          <div
            className="hero-visual-pair"
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: '14px',
              position: 'relative',
              maxWidth: '520px',
              width: '100%',
              paddingBottom: '22px',
            }}
          >
            {/* Foto 1: Emprendedora Feliz en Boutique */}
            <div
              className="hero-photo-card"
              style={{
                width: '45%',
                height: '360px',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 45px rgba(0, 0, 0, 0.1)',
                position: 'relative',
                flexShrink: 0,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"
                alt="Emprendedora Colombiana"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(11,21,40,0.84) 100%)',
                  padding: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  color: '#ffffff',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '3px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.82rem', lineHeight: 1.2 }}>+35 pedidos diarios</div>
                <div style={{ fontSize: '0.68rem', color: '#cbd5e1' }}>Marca Destacada • Colombia</div>
              </div>
            </div>

            {/* Celular Mockup KIO Estilo Tiendanube */}
            <div
              className="hero-phone-card"
              style={{
                width: '55%',
                borderRadius: '30px',
                border: '7px solid #f97316',
                backgroundColor: '#ffffff',
                boxShadow: '0 25px 50px -12px rgba(249, 115, 22, 0.25), 0 10px 30px rgba(0,0,0,0.08)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                minWidth: 0,
              }}
            >
              {/* Header de la Tienda Móvil */}
              <div style={{ padding: '10px 12px', backgroundColor: '#ffffff', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 900, fontSize: '0.85rem', color: '#f97316', letterSpacing: '-0.3px' }}>
                  TU MARCA
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', color: '#475569', fontWeight: 700 }}>
                  <span>🛍️ (1)</span>
                </div>
              </div>

              {/* Imagen del Producto en Celular */}
              <div style={{ position: 'relative', height: '165px', backgroundColor: '#fff7ed' }}>
                <img
                  src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=80"
                  alt="Chaqueta Bomber Aviator"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span style={{ position: 'absolute', top: '8px', left: '8px', backgroundColor: '#0b1528', color: '#ffffff', fontSize: '0.6rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
                  TOP VENTAS
                </span>
              </div>

              {/* Info y Botón Comprar */}
              <div style={{ padding: '12px', backgroundColor: '#ffffff' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0b1528', marginBottom: '2px', lineHeight: 1.25 }}>
                  Chaqueta Bomber Cuero
                </div>
                <div style={{ fontSize: '0.96rem', fontWeight: 900, color: '#0050f0', marginBottom: '9px' }}>
                  $295.000 COP
                </div>

                <div
                  style={{
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                    borderRadius: '8px',
                    padding: '8px 6px',
                    textAlign: 'center',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px',
                    boxShadow: '0 3px 10px rgba(22, 163, 74, 0.25)',
                  }}
                >
                  <WhatsAppIcon size={13} color="#ffffff" />
                  <span>Pedir por WhatsApp</span>
                </div>
              </div>
            </div>

            {/* Floating Mini Bag Card */}
            <div
              className="hero-floating-card"
              style={{
                position: 'absolute',
                bottom: '0px',
                left: '6%',
                right: 'auto',
                maxWidth: 'calc(100% - 12%)',
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                padding: '9px 12px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.12)',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                zIndex: 30,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=200&auto=format&fit=crop&q=80"
                alt="Vestido Midi"
                style={{ width: '38px', height: '38px', borderRadius: '9px', objectFit: 'cover', flexShrink: 0 }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#0b1528', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Vestido Midi Silk Floral
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#16a34a' }}>
                  $189.000 COP
                </div>
              </div>
              <span style={{ fontSize: '0.65rem', backgroundColor: '#e0f2fe', color: '#0284c7', fontWeight: 800, padding: '3px 7px', borderRadius: '4px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                ✓ Comprado
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section-wrapper {
          min-height: 90vh;
          padding: 120px 24px 72px;
        }
        @media (max-width: 767px) {
          .hero-section-wrapper {
            min-height: auto;
            padding: 94px 16px 52px !important;
          }
          .hero-cta-group {
            flex-direction: column;
            align-items: stretch !important;
          }
          .hero-cta-primary,
          .hero-cta-secondary {
            width: 100%;
          }
          .hero-visual-pair {
            gap: 10px !important;
            padding-bottom: 24px !important;
          }
          .hero-photo-card {
            height: 270px !important;
            border-radius: 20px !important;
          }
          .hero-phone-card {
            border-width: 5px !important;
            border-radius: 24px !important;
          }
          .hero-floating-card {
            left: 50% !important;
            transform: translateX(-50%);
            width: max-content;
            max-width: 96% !important;
          }
        }
      `}</style>
    </section>
  );
}
