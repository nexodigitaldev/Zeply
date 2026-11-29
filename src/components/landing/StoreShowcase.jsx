import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  MessageCircle, 
  ArrowRight,
  CheckCircle2,
  Package,
  Palette,
  CreditCard,
  TrendingUp,
  Smartphone,
  Monitor
} from 'lucide-react';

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
    desc: 'Personaliza tu logotipo, colores de marca, banners deslizantes y activa tu revista digital interactiva con un solo clic.',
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
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&auto=format&fit=crop&q=80',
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
      style={{
        padding: '90px 0 110px',
        backgroundColor: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* SECCIÓN 1: "Tener tu tienda online es más simple de lo que imaginas" (Captura 13 Tiendanube) */}
      <div
        style={{
          maxWidth: '1180px',
          margin: '0 auto 100px',
          padding: '0 24px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '55px' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 3.8vw, 3rem)',
              fontWeight: 900,
              color: '#0b1528',
              letterSpacing: '-0.025em',
              marginBottom: '10px',
            }}
          >
            Tener tu tienda online es más simple de lo que imaginas
          </h2>
          <p style={{ fontSize: '1.15rem', color: '#64748b' }}>
            Vende las 24 horas, los 365 días del año sin fricciones ni procesos complejos
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '50px',
            alignItems: 'center',
          }}
        >
          {/* Lado Izquierdo: Pasos 01, 02, 03, 04 con Selector Interactivo */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {STEPS.map((s, idx) => {
              const isSelected = activeStep === idx;
              return (
                <div
                  key={s.num}
                  onClick={() => setActiveStep(idx)}
                  style={{
                    padding: '22px 24px',
                    borderRadius: '18px',
                    borderLeft: isSelected ? '4px solid #0050f0' : '4px solid transparent',
                    backgroundColor: isSelected ? '#f8fafc' : 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                    <span
                      style={{
                        fontSize: '1rem',
                        fontWeight: 900,
                        color: isSelected ? '#0050f0' : '#94a3b8',
                      }}
                    >
                      {s.num}.
                    </span>
                    <h3
                      style={{
                        fontSize: '1.2rem',
                        fontWeight: 800,
                        color: isSelected ? '#0050f0' : '#1e293b',
                        margin: 0,
                      }}
                    >
                      {s.title}
                    </h3>
                  </div>

                  {isSelected && (
                    <p style={{ fontSize: '0.94rem', color: '#475569', margin: '6px 0 0', lineHeight: 1.6, paddingLeft: '28px' }}>
                      {s.desc}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Lado Derecho: Celular con vista interactiva del paso activo */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                width: '320px',
                borderRadius: '38px',
                border: '9px solid #84cc16',
                backgroundColor: '#ffffff',
                boxShadow: '0 25px 60px -10px rgba(132, 204, 22, 0.25), 0 10px 30px rgba(0,0,0,0.06)',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Header de Tienda Móvil */}
              <div style={{ padding: '14px 16px', backgroundColor: '#ffffff', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 900, fontSize: '1rem', color: '#166534' }}>
                  AURA MODA
                </span>
                <div style={{ fontSize: '0.74rem', backgroundColor: '#ecfdf5', color: '#047857', fontWeight: 800, padding: '3px 8px', borderRadius: '6px' }}>
                  {step.badge}
                </div>
              </div>

              {/* Imagen del Paso */}
              <div style={{ position: 'relative', height: '240px', backgroundColor: '#f8fafc' }}>
                <img
                  src={step.previewImg}
                  alt={step.previewTitle}
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'; }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Info y Acción */}
              <div style={{ padding: '18px', backgroundColor: '#ffffff' }}>
                <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0b1528', marginBottom: '2px' }}>
                  {step.previewTitle}
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0050f0', marginBottom: '14px' }}>
                  {step.previewPrice}
                </div>

                <div
                  style={{
                    backgroundColor: '#84cc16',
                    color: '#0f172a',
                    borderRadius: '10px',
                    padding: '11px',
                    textAlign: 'center',
                    fontSize: '0.82rem',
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

      {/* SECCIÓN 2: "Diseña la tienda online de tus sueños" (Captura 14 Tiendanube) */}
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 40px', padding: '0 24px' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 3.8vw, 3rem)',
            fontWeight: 900,
            color: '#0b1528',
            letterSpacing: '-0.025em',
            marginBottom: '10px',
          }}
        >
          Diseña la tienda online de tus sueños
        </h2>
        <p style={{ fontSize: '1.15rem', color: '#64748b', marginBottom: '24px' }}>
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
          padding: '20px 0 30px',
          position: 'relative',
        }}
      >
        <div className="animate-marquee" style={{ display: 'flex', gap: '24px', width: 'max-content' }}>
          {/* Primera tanda de plantillas */}
          {TEMPLATES_MARQUEE.concat(TEMPLATES_MARQUEE).map((tmpl, idx) => {
            const isPhone = tmpl.type === 'phone';
            return (
              <div
                key={`${tmpl.id}-${idx}`}
                style={{
                  width: isPhone ? '270px' : '460px',
                  borderRadius: isPhone ? '36px' : '22px',
                  border: `8px solid ${tmpl.frameColor}`,
                  backgroundColor: '#ffffff',
                  boxShadow: '0 15px 35px rgba(0, 0, 0, 0.08)',
                  overflow: 'hidden',
                  flexShrink: 0,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Header interno */}
                <div style={{ padding: '10px 14px', backgroundColor: '#ffffff', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 900, fontSize: '0.85rem', color: '#0b1528' }}>
                    {tmpl.name}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>
                    {tmpl.niche}
                  </span>
                </div>

                {/* Banner / Foto */}
                <div style={{ height: isPhone ? '200px' : '240px', position: 'relative' }}>
                  <img
                    src={tmpl.image}
                    alt={tmpl.productName}
                    onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'; }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                {/* Info inferior */}
                <div style={{ padding: '14px', backgroundColor: '#ffffff' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0b1528', marginBottom: '2px' }}>
                    {tmpl.productName}
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0050f0', marginBottom: '8px' }}>
                    {tmpl.price}
                  </div>
                  <div style={{ backgroundColor: '#0050f0', color: '#ffffff', borderRadius: '8px', padding: '8px', textAlign: 'center', fontSize: '0.78rem', fontWeight: 800 }}>
                    COMPRAR
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
