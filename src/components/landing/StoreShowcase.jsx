import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  MessageCircle, 
  BookOpen, 
  ExternalLink, 
  Check, 
  ShoppingBag, 
  Tag, 
  Zap, 
  ArrowRight,
  Eye,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Monitor
} from 'lucide-react';

const TEMPLATES = [
  {
    id: 'moda',
    name: 'Aura Urban Moda',
    niche: 'Ropa & Streetwear',
    deviceType: 'mobile',
    frameColor: '#f97316',
    bgColor: '#fff7ed',
    banner: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
    title: 'Drop Streetwear 2026',
    price: '$189.000 COP',
    productName: 'Chaqueta Bomber Aviator Cuero',
    tag: 'NUEVA COLECCIÓN',
  },
  {
    id: 'calzado',
    name: 'Sneaker Palace CO',
    niche: 'Calzado & Sneakers',
    deviceType: 'mobile',
    frameColor: '#059669',
    bgColor: '#ecfdf5',
    banner: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80',
    title: 'Retro High OG Sneaker',
    price: '$349.000 COP',
    productName: 'Sneakers Urbanos Edición Limitada',
    tag: 'MÁS VENDIDO',
  },
  {
    id: 'hogar',
    name: 'Casa Cali Botánica',
    niche: 'Plantas & Decoración',
    deviceType: 'desktop',
    frameColor: '#1e3a2b',
    bgColor: '#14281d',
    banner: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&auto=format&fit=crop&q=80',
    title: 'Plantas de Interior & Macetas',
    price: '$95.000 COP',
    productName: 'Monstera Deliciosa + Maceta Cerámica',
    tag: 'TENDENCIA HOGAR',
  },
  {
    id: 'joyeria',
    name: 'Kronos Joyería Fina',
    niche: 'Joyería & Relojes',
    deviceType: 'desktop',
    frameColor: '#1e293b',
    bgColor: '#0f172a',
    banner: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80',
    title: 'Relojes & Oro 18 Kilates',
    price: '$420.000 COP',
    productName: 'Reloj Cronógrafo Signature Black',
    tag: 'EDICIÓN EXCLUSIVA',
  },
  {
    id: 'belleza',
    name: 'Glow Skincare Lab',
    niche: 'Belleza & Cosmética',
    deviceType: 'mobile',
    frameColor: '#ec4899',
    bgColor: '#fdf2f8',
    banner: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&auto=format&fit=crop&q=80',
    title: 'Rutina Facial Coreana',
    price: '$129.000 COP',
    productName: 'Serum Niacinamida + Ácido Hialurónico',
    tag: 'TOP DERMATOLÓGICO',
  },
];

export default function StoreShowcase() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const active = TEMPLATES[selectedIdx];

  return (
    <section
      id="tiendas"
      style={{
        padding: '100px 24px',
        backgroundColor: '#fafcfd',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
        }}
      >
        {/* Cabecera Estilo Tiendanube Screenshot 10 */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 40px' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: 800,
              color: '#0b1528',
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              marginBottom: '14px',
            }}
          >
            Diseña la tienda online de tus sueños
          </h2>

          <p
            style={{
              fontSize: '1.15rem',
              color: '#475569',
              fontWeight: 500,
              marginBottom: '26px',
            }}
          >
            +50 plantillas y estilos personalizables, adaptados al nicho de tu negocio sin necesidad de un desarrollador.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link
              to="/registro"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 32px',
                borderRadius: '9999px',
                backgroundColor: '#0284c7',
                color: '#ffffff',
                fontSize: '0.96rem',
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 6px 20px rgba(2, 132, 199, 0.3)',
                transition: 'all 0.2s ease',
              }}
              className="btn-hover-scale"
            >
              <span>Ver plantillas</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Selector de Nichos / Plantillas */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '40px',
          }}
        >
          {TEMPLATES.map((tmpl, idx) => {
            const isSelected = selectedIdx === idx;
            return (
              <button
                key={tmpl.id}
                onClick={() => setSelectedIdx(idx)}
                style={{
                  padding: '9px 18px',
                  borderRadius: '9999px',
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  backgroundColor: isSelected ? '#0b1528' : '#ffffff',
                  color: isSelected ? '#ffffff' : '#475569',
                  border: isSelected ? '1px solid #0b1528' : '1px solid #e2e8f0',
                  boxShadow: isSelected ? '0 4px 14px rgba(11, 21, 40, 0.2)' : '0 1px 3px rgba(0,0,0,0.03)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                {tmpl.deviceType === 'mobile' ? <Smartphone size={14} /> : <Monitor size={14} />}
                <span>{tmpl.niche}</span>
              </button>
            );
          })}
        </div>

        {/* Carrusel Horizontal de Dispositivos (Screenshot 10 Inspiration) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            overflowX: 'auto',
            paddingBottom: '30px',
            paddingTop: '10px',
            scrollbarWidth: 'thin',
          }}
          className="store-templates-scroll"
        >
          {TEMPLATES.map((tmpl, idx) => {
            const isSelected = selectedIdx === idx;
            const isMobile = tmpl.deviceType === 'mobile';

            return (
              <div
                key={tmpl.id}
                onClick={() => setSelectedIdx(idx)}
                style={{
                  flexShrink: 0,
                  width: isMobile ? '280px' : '480px',
                  borderRadius: isMobile ? '38px' : '24px',
                  border: `10px solid ${tmpl.frameColor}`,
                  backgroundColor: '#ffffff',
                  boxShadow: isSelected
                    ? `0 25px 50px -12px ${tmpl.frameColor}55, 0 0 0 3px #0284c7`
                    : '0 15px 35px rgba(0, 0, 0, 0.08)',
                  transform: isSelected ? 'scale(1.02)' : 'scale(0.97)',
                  transition: 'all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                {/* Header interno simulado */}
                <div
                  style={{
                    padding: '12px 16px',
                    backgroundColor: isMobile ? '#ffffff' : tmpl.bgColor,
                    color: isMobile ? '#0b1528' : '#ffffff',
                    borderBottom: '1px solid #f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: '#10b981',
                      }}
                    />
                    <span style={{ fontWeight: 800, fontSize: '0.85rem' }}>
                      {tmpl.name}
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      backgroundColor: 'rgba(0,0,0,0.06)',
                      padding: '3px 8px',
                      borderRadius: '6px',
                    }}
                  >
                    {tmpl.niche}
                  </span>
                </div>

                {/* Banner / Foto Principal */}
                <div style={{ position: 'relative', height: isMobile ? '190px' : '230px' }}>
                  <img
                    src={tmpl.banner}
                    alt={tmpl.title}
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
                      top: '10px',
                      left: '10px',
                      backgroundColor: 'rgba(15, 23, 42, 0.85)',
                      color: '#ffffff',
                      fontSize: '0.66rem',
                      fontWeight: 800,
                      padding: '4px 8px',
                      borderRadius: '6px',
                    }}
                  >
                    {tmpl.tag}
                  </div>
                </div>

                {/* Info de Producto & Botón WhatsApp */}
                <div style={{ padding: '16px' }}>
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                    {tmpl.productName}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '14px' }}>
                    <span style={{ fontSize: '1.18rem', fontWeight: 800, color: '#0b1528' }}>
                      {tmpl.price}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: '#10b981', fontWeight: 700 }}>
                      ✓ Envío Nacional
                    </span>
                  </div>

                  {/* Botón WhatsApp */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      backgroundColor: '#25D366',
                      color: '#ffffff',
                      padding: '10px',
                      borderRadius: '10px',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      boxShadow: '0 4px 12px rgba(37, 211, 102, 0.25)',
                    }}
                  >
                    <MessageCircle size={15} />
                    <span>Pedir por WhatsApp</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Highlights debajo de la vitrina */}
        <div
          style={{
            marginTop: '40px',
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            border: '1px solid #e2e8f0',
            padding: '28px 36px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
            boxShadow: '0 8px 25px rgba(15, 23, 42, 0.04)',
          }}
        >
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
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
                flexShrink: 0,
              }}
            >
              <CheckCircle2 size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0b1528', marginBottom: '2px' }}>
                Colores & Logotipo Propios
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                Personaliza la barra superior, botones de carrito, descuentos y banners con la identidad de tu marca.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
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
                flexShrink: 0,
              }}
            >
              <BookOpen size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0b1528', marginBottom: '2px' }}>
                Revista Digital PDF Incluida
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                Genera con un clic un catálogo interactivo con hojas hojeables que tus clientes leen y compran desde el móvil.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                backgroundColor: '#fef3c7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#d97706',
                flexShrink: 0,
              }}
            >
              <Zap size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0b1528', marginBottom: '2px' }}>
                Carga en Menos de 1 Segundo
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                Optimizado para redes móviles 4G/5G en Colombia para que ningún comprador abandone por lentitud.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
