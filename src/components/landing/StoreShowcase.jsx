import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const STEPS = [
  {
    num: '01',
    title: 'Arma tu catálogo de productos',
    desc: 'Sube fotos en alta resolución, define tallas, colores y existencias. ¡Sin límite de productos ni visitas a tu tienda!',
    previewImg: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&auto=format&fit=crop&q=80',
    previewTitle: 'Chaqueta Bomber Aviator Cuero',
    previewPrice: '$295.000 COP',
    badge: 'Paso 1: Catálogo',
  },
  {
    num: '02',
    title: 'Diseña tu tienda a tu estilo',
    desc: 'Personaliza tu logotipo, colores de marca, banners deslizantes y elige tu plantilla profesional con un solo clic.',
    previewImg: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&auto=format&fit=crop&q=80',
    previewTitle: 'Banners & Identidad de Marca',
    previewPrice: 'Colores & Tipografías Propias',
    badge: 'Paso 2: Personalización',
  },
  {
    num: '03',
    title: 'Elige pago y envío con transportadoras',
    desc: 'Activa transferencias bancarias, Nequi, pago contraentrega y conecta las tarifas preferenciales con Envía y Coordinadora.',
    previewImg: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=700&auto=format&fit=crop&q=80',
    previewTitle: 'Guías de Envío & Contraentrega',
    previewPrice: 'Alianza con Envía & Coordinadora',
    badge: 'Paso 3: Logística',
  },
  {
    num: '04',
    title: 'Promociona y empieza a vender por WhatsApp',
    desc: 'Comparte el enlace oficial de tu tienda en Instagram, TikTok o campañas de Meta. Recibe los pedidos listos en tu chat.',
    previewImg: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700&auto=format&fit=crop&q=80',
    previewTitle: '¡Nuevo Pedido en WhatsApp!',
    previewPrice: 'Orden #1042 Lista para Despacho',
    badge: 'Paso 4: ¡A Vender!',
  },
];

const TEMPLATES_MARQUEE = [
  {
    id: 'kio-bag',
    name: 'KIO Store',
    niche: 'Bolsos & Calzado',
    type: 'phone',
    frameColor: '#f97316',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80',
    productName: 'Bolso Green Cuero Pima',
    price: '$189.000 COP',
  },
  {
    id: 'lima',
    name: 'Lima Boutique',
    niche: 'Mascotas & Accesorios',
    type: 'phone',
    frameColor: '#eab308',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&auto=format&fit=crop&q=80',
    productName: 'Correa & Arnés Ergonómico',
    price: '$65.000 COP',
  },
  {
    id: 'casa-cali',
    name: 'CASA - CALI',
    niche: 'Plantas de Interior',
    type: 'desktop',
    frameColor: '#1b4332',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&auto=format&fit=crop&q=80',
    productName: 'Monstera Deliciosa + Maceta',
    price: '$95.000 COP',
  },
  {
    id: 'idea-furniture',
    name: 'idea* Design',
    niche: 'Muebles & Sillas',
    type: 'desktop',
    frameColor: '#334155',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&auto=format&fit=crop&q=80',
    productName: 'Silla Eames Signature Black',
    price: '$380.000 COP',
  },
  {
    id: 'nexo-street',
    name: 'Nexo Streetwear',
    niche: 'Moda Urbana',
    type: 'phone',
    frameColor: '#0050f0',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
    productName: 'Chaqueta Bomber Aviator',
    price: '$295.000 COP',
  },
  {
    id: 'glow-skin',
    name: 'Glow Skincare',
    niche: 'Cosmética & Belleza',
    type: 'phone',
    frameColor: '#ec4899',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&auto=format&fit=crop&q=80',
    productName: 'Serum Facial Hidratante',
    price: '$129.000 COP',
  },
];

export default function StoreShowcase() {
  const [activeStep, setActiveStep] = useState(0);

  const step = STEPS[activeStep];

  return (
    <section
      id="tiendas"
      className="showcase-section-wrapper"
      style={{
        padding: '90px 0 110px',
        backgroundColor: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* SECCIÓN 1: "Tener tu tienda online es más simple de lo que imaginas" */}
      <div
        className="showcase-steps-container"
        style={{
          maxWidth: '1180px',
          margin: '0 auto 90px',
          padding: '0 24px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.8rem, 3.8vw, 3rem)',
              fontWeight: 900,
              color: '#0b1528',
              letterSpacing: '-0.025em',
              lineHeight: 1.18,
              marginBottom: '10px',
            }}
          >
            Tener tu tienda online es más simple de lo que imaginas
          </h2>
          <p style={{ fontSize: 'clamp(0.96rem, 1.5vw, 1.15rem)', color: '#64748b' }}>
            Vende las 24 horas, los 365 días del año sin fricciones ni procesos complejos
          </p>
        </div>

        <div className="landing-steps-grid">
          {/* Lado Izquierdo: Pasos 01, 02, 03, 04 con Selector Interactivo */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: 0 }}>
            {STEPS.map((s, idx) => {
              const isSelected = activeStep === idx;
              return (
                <div
                  key={s.num}
                  onClick={() => setActiveStep(idx)}
                  style={{
                    padding: '18px 20px',
                    borderRadius: '18px',
                    borderLeft: isSelected ? '4px solid #0050f0' : '4px solid transparent',
                    backgroundColor: isSelected ? '#f8fafc' : 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                    <span
                      style={{
                        fontSize: '1rem',
                        fontWeight: 900,
                        color: isSelected ? '#0050f0' : '#94a3b8',
                        flexShrink: 0,
                      }}
                    >
                      {s.num}.
                    </span>
                    <h3
                      style={{
                        fontSize: 'clamp(1.02rem, 1.8vw, 1.2rem)',
                        fontWeight: 800,
                        color: isSelected ? '#0050f0' : '#1e293b',
                        margin: 0,
                        lineHeight: 1.3,
                      }}
                    >
                      {s.title}
                    </h3>
                  </div>

                  {isSelected && (
                    <p style={{ fontSize: '0.92rem', color: '#475569', margin: '6px 0 0', lineHeight: 1.6, paddingLeft: '28px' }}>
                      {s.desc}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Lado Derecho: Celular con vista interactiva del paso activo */}
          <div style={{ display: 'flex', justifyContent: 'center', minWidth: 0 }}>
            <div
              style={{
                width: '100%',
                maxWidth: '320px',
                borderRadius: '34px',
                border: '8px solid #84cc16',
                backgroundColor: '#ffffff',
                boxShadow: '0 25px 60px -10px rgba(132, 204, 22, 0.25), 0 10px 30px rgba(0,0,0,0.06)',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Header de Tienda Móvil */}
              <div style={{ padding: '14px 16px', backgroundColor: '#ffffff', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontWeight: 900, fontSize: '0.96rem', color: '#166534' }}>
                  AURA MODA
                </span>
                <div style={{ fontSize: '0.72rem', backgroundColor: '#ecfdf5', color: '#047857', fontWeight: 800, padding: '3px 8px', borderRadius: '6px', whiteSpace: 'nowrap' }}>
                  {step.badge}
                </div>
              </div>

              {/* Imagen del Paso */}
              <div style={{ position: 'relative', height: '230px', backgroundColor: '#f8fafc' }}>
                <img
                  src={step.previewImg}
                  alt={step.previewTitle}
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'; }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Info y Acción */}
              <div style={{ padding: '16px', backgroundColor: '#ffffff' }}>
                <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#0b1528', marginBottom: '2px' }}>
                  {step.previewTitle}
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0050f0', marginBottom: '12px' }}>
                  {step.previewPrice}
                </div>

                <div
                  style={{
                    backgroundColor: '#84cc16',
                    color: '#0f172a',
                    borderRadius: '10px',
                    padding: '10px',
                    textAlign: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 900,
                  }}
                >
                  ✓ {step.title}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECCIÓN 2: "Diseña la tienda online de tus sueños" */}
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 32px', padding: '0 20px' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.8rem, 3.8vw, 3rem)',
            fontWeight: 900,
            color: '#0b1528',
            letterSpacing: '-0.025em',
            lineHeight: 1.18,
            marginBottom: '10px',
          }}
        >
          Diseña la tienda online de tus sueños
        </h2>
        <p style={{ fontSize: 'clamp(0.96rem, 1.5vw, 1.15rem)', color: '#64748b', marginBottom: '22px' }}>
          +60 plantillas personalizables, sin necesidad de un desarrollador
        </p>

        <Link
          to="/registro"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '13px 32px',
            borderRadius: '9999px',
            backgroundColor: '#0050f0',
            color: '#ffffff',
            fontSize: '0.96rem',
            fontWeight: 800,
            textDecoration: 'none',
            boxShadow: '0 6px 20px rgba(0, 80, 240, 0.3)',
          }}
          className="btn-hover-scale"
        >
          <span>Ver plantillas</span>
        </Link>
      </div>

      {/* CARRUSEL INFINITO EDGE-TO-EDGE SIN CORTES (MARQUEE DINÁMICO) */}
      <div
        style={{
          width: '100%',
          overflow: 'hidden',
          padding: '16px 0 28px',
          position: 'relative',
        }}
      >
        <div className="animate-marquee" style={{ display: 'flex', gap: '20px', width: 'max-content' }}>
          {TEMPLATES_MARQUEE.concat(TEMPLATES_MARQUEE).map((tmpl, idx) => {
            const isPhone = tmpl.type === 'phone';
            return (
              <div
                key={`${tmpl.id}-${idx}`}
                className={isPhone ? 'marquee-card-phone' : 'marquee-card-desktop'}
                style={{
                  borderRadius: isPhone ? '30px' : '20px',
                  border: `7px solid ${tmpl.frameColor}`,
                  backgroundColor: '#ffffff',
                  boxShadow: '0 15px 35px rgba(0, 0, 0, 0.08)',
                  overflow: 'hidden',
                  flexShrink: 0,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Header interno */}
                <div style={{ padding: '10px 12px', backgroundColor: '#ffffff', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontWeight: 900, fontSize: '0.82rem', color: '#0b1528', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {tmpl.name}
                  </span>
                  <span style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 700, whiteSpace: 'nowrap' }}>
                    {tmpl.niche}
                  </span>
                </div>

                {/* Banner / Foto */}
                <div className={isPhone ? 'marquee-img-phone' : 'marquee-img-desktop'} style={{ position: 'relative' }}>
                  <img
                    src={tmpl.image}
                    alt={tmpl.productName}
                    onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'; }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                {/* Info inferior */}
                <div style={{ padding: '12px 14px', backgroundColor: '#ffffff' }}>
                  <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0b1528', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {tmpl.productName}
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 900, color: '#0050f0', marginBottom: '8px' }}>
                    {tmpl.price}
                  </div>
                  <div style={{ backgroundColor: '#0050f0', color: '#ffffff', borderRadius: '8px', padding: '8px', textAlign: 'center', fontSize: '0.76rem', fontWeight: 800 }}>
                    COMPRAR
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .marquee-card-phone {
          width: 265px;
        }
        .marquee-card-desktop {
          width: 440px;
        }
        .marquee-img-phone {
          height: 200px;
        }
        .marquee-img-desktop {
          height: 230px;
        }

        @media (max-width: 767px) {
          .showcase-section-wrapper {
            padding: 60px 0 70px !important;
          }
          .showcase-steps-container {
            padding: 0 16px !important;
            margin-bottom: 64px !important;
          }
          .marquee-card-phone {
            width: 225px !important;
          }
          .marquee-card-desktop {
            width: 280px !important;
          }
          .marquee-img-phone {
            height: 170px !important;
          }
          .marquee-img-desktop {
            height: 175px !important;
          }
        }
      `}</style>
    </section>
  );
}
