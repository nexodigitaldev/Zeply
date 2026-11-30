import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  ShoppingBag, 
  Zap, 
  Shield, 
  Gift, 
  Truck, 
  ChevronDown, 
  ChevronUp, 
  Ruler, 
  Sparkles,
  Flame,
  Check
} from 'lucide-react';
import { formatCurrency } from './defaultJewelryData';
import JewelrySuggestedProducts from './JewelrySuggestedProducts';

export default function JewelryPDP({
  product,
  allProducts = [],
  currency = 'COP',
  storeMaterials = [],
  onBack,
  onOpenProductDetail,
  onAddToCart,
  onBuyNow,
  onOpenSizeGuide
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Acordeones informativos del lado izquierdo
  const [accordionMaterials, setAccordionMaterials] = useState(true);
  const [accordionShipping, setAccordionShipping] = useState(false);

  // Contador de urgencia (Flash)
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 42, seconds: 15 });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 850);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (product) {
      const mats = product.materials || storeMaterials || ['Oro Amarillo 18K'];
      setSelectedMaterial(mats[0] || 'Oro Amarillo 18K');
      const szs = product.sizes || ['7'];
      setSelectedSize(szs[0] || '7');
      setSelectedImageIdx(0);
      setQuantity(1);
    }
  }, [product, storeMaterials]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 3, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!product) return null;

  const images = product.images && product.images.length > 0
    ? product.images
    : [product.image];

  const materials = product.materials || storeMaterials || ['Oro Amarillo 18K', 'Oro Blanco 18K', 'Oro Rosado 18K'];
  const sizes = product.sizes || ['6', '7', '8', '9'];
  const savings = product.comparePrice ? (product.comparePrice - product.price) : 0;
  const isRing = product.category === 'compromiso' || product.title?.toLowerCase().includes('anillo');

  return (
    <div 
      style={{
        backgroundColor: '#05070c',
        color: '#f8fafc',
        minHeight: '100vh',
        padding: isMobile ? '20px 16px 80px' : '36px 24px 90px'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        {/* Breadcrumb / Botón Volver */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'none',
              border: 'none',
              color: '#d4af37',
              fontSize: '0.84rem',
              fontWeight: 800,
              cursor: 'pointer',
              padding: 0
            }}
          >
            <ArrowLeft size={16} />
            <span>Volver al Catálogo</span>
          </button>

          <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
            Catálogo / <span style={{ color: '#cbd5e1' }}>{product.title}</span>
          </span>
        </div>

        {/* Estructura Principal en 2 Columnas (Izquierda Fija / Sticky) */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1.1fr 1fr',
            gap: isMobile ? '32px' : '48px',
            alignItems: 'start'
          }}
        >
          {/* ========================================================= */}
          {/* COLUMNA IZQUIERDA: IMAGEN STICKY + ACORDEONES            */}
          {/* ========================================================= */}
          <div 
            style={{
              position: isMobile ? 'static' : 'sticky',
              top: '90px',
              alignSelf: 'start'
            }}
          >
            {/* Contenedor Principal de la Foto */}
            <div 
              style={{
                width: '100%',
                height: isMobile ? '340px' : '480px',
                borderRadius: '16px',
                overflow: 'hidden',
                backgroundColor: '#070a10',
                border: '1px solid rgba(212, 175, 55, 0.45)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.7)',
                marginBottom: '16px',
                position: 'relative'
              }}
            >
              <img 
                src={images[selectedImageIdx] || product.image} 
                alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />

              {/* Badges Superiores */}
              {savings > 0 && (
                <div 
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    backgroundColor: '#dc2626',
                    color: '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    padding: '6px 12px',
                    borderRadius: '6px',
                    letterSpacing: '0.04em'
                  }}
                >
                  OFERTA FLASH
                </div>
              )}

              <div 
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px',
                  backgroundColor: 'rgba(7, 10, 16, 0.85)',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  color: '#f3e5ab',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  padding: '4px 10px',
                  borderRadius: '6px'
                }}
              >
                SKU: LUXE-{product.id?.slice(0, 6)?.toUpperCase() || '7789'}
              </div>
            </div>

            {/* Miniaturas de la Galería */}
            {images.length > 1 && (
              <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '16px' }}>
                {images.map((img, idx) => {
                  const isSelected = selectedImageIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      style={{
                        width: '74px',
                        height: '74px',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        border: isSelected ? '2px solid #d4af37' : '1px solid rgba(255, 255, 255, 0.1)',
                        padding: 0,
                        backgroundColor: '#0a0e17',
                        cursor: 'pointer',
                        flexShrink: 0,
                        boxShadow: isSelected ? '0 0 12px rgba(212, 175, 55, 0.4)' : 'none'
                      }}
                    >
                      <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Acordeón: Materiales y Composición */}
            <div 
              style={{
                backgroundColor: '#070a10',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '10px',
                marginBottom: '12px',
                overflow: 'hidden'
              }}
            >
              <button
                type="button"
                onClick={() => setAccordionMaterials(!accordionMaterials)}
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'none',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase'
                }}
              >
                <span>Materiales y Composición</span>
                {accordionMaterials ? <ChevronUp size={16} color="#d4af37" /> : <ChevronDown size={16} color="#d4af37" />}
              </button>
              {accordionMaterials && (
                <div style={{ padding: '0 18px 16px', fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.6, borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px' }}>
                  <p style={{ margin: '0 0 8px' }}>
                    • <strong>Pureza de Forja:</strong> Oro laminado 18K con triple recubrimiento electroquímico inalterable.
                  </p>
                  <p style={{ margin: '0 0 8px' }}>
                    • <strong>Gemas & Circonias:</strong> Grado suizo 5A de alta refracción lumínica talladas a mano.
                  </p>
                  <p style={{ margin: 0 }}>
                    • <strong>Hipoalergénico:</strong> 100% libre de níquel y plomo. No mancha la piel ni pierde su tonalidad.
                  </p>
                </div>
              )}
            </div>

            {/* Acordeón: Envíos, Cambios y Garantía */}
            <div 
              style={{
                backgroundColor: '#070a10',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '10px',
                overflow: 'hidden'
              }}
            >
              <button
                type="button"
                onClick={() => setAccordionShipping(!accordionShipping)}
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'none',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase'
                }}
              >
                <span>Envíos, Cambios y Garantía</span>
                {accordionShipping ? <ChevronUp size={16} color="#d4af37" /> : <ChevronDown size={16} color="#d4af37" />}
              </button>
              {accordionShipping && (
                <div style={{ padding: '0 18px 16px', fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.6, borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px' }}>
                  <p style={{ margin: '0 0 8px' }}>
                    • <strong>Envío Nacional Asegurado:</strong> Despachos por Servientrega / Coordinadora asegurados al 100%.
                  </p>
                  <p style={{ margin: '0 0 8px' }}>
                    • <strong>Garantía de Kilataje:</strong> Respaldada por certificado físico incluido en el estuche.
                  </p>
                  <p style={{ margin: 0 }}>
                    • <strong>Cambios Fáciles:</strong> 15 días continuos para ajuste de talla o cambio de pieza.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ========================================================= */}
          {/* COLUMNA DERECHA: DETALLES, COMPRA Y MÉTODOS DE PAGO      */}
          {/* ========================================================= */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            
            {/* Tag de Pureza & Edición */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span 
                style={{
                  backgroundColor: 'rgba(212, 175, 55, 0.15)',
                  border: '1px solid rgba(212, 175, 55, 0.45)',
                  color: '#f3e5ab',
                  padding: '4px 12px',
                  borderRadius: '6px',
                  fontSize: '0.74rem',
                  fontWeight: 900,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                {product.purity || 'Oro 18K Certificado'}
              </span>
              <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>• Edición Oficial AURA LUXE</span>
            </div>

            {/* Título de la Joya */}
            <h1 
              style={{
                fontFamily: 'serif',
                fontSize: isMobile ? '1.85rem' : '2.5rem',
                fontWeight: 900,
                color: '#ffffff',
                margin: 0,
                lineHeight: 1.2
              }}
            >
              {product.title}
            </h1>

            {/* Caja de Precios y Temporizador */}
            <div 
              style={{
                backgroundColor: '#070a10',
                border: '1px solid rgba(212, 175, 55, 0.35)',
                borderRadius: '14px',
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: isMobile ? '1.9rem' : '2.3rem', fontWeight: 900, color: '#f3e5ab' }}>
                    {formatCurrency(product.price, currency)}
                  </span>
                  {product.comparePrice && (
                    <span style={{ fontSize: '1.05rem', color: '#64748b', textDecoration: 'line-through' }}>
                      {formatCurrency(product.comparePrice, currency)}
                    </span>
                  )}
                </div>

                {savings > 0 && (
                  <div 
                    style={{
                      backgroundColor: 'rgba(212, 175, 55, 0.2)',
                      border: '1px solid #d4af37',
                      color: '#f3e5ab',
                      padding: '5px 12px',
                      borderRadius: '6px',
                      fontSize: '0.76rem',
                      fontWeight: 900
                    }}
                  >
                    Ahorras {formatCurrency(savings, currency)}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: '#f87171', fontWeight: 700 }}>
                <Flame size={14} />
                <span>Oferta exclusiva: finaliza en {String(timeLeft.hours).padStart(2, '0')}h {String(timeLeft.minutes).padStart(2, '0')}m {String(timeLeft.seconds).padStart(2, '0')}s!</span>
              </div>
            </div>

            {/* Selector de Material / Acabado */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>
                Material / Acabado: <span style={{ color: '#f3e5ab' }}>{selectedMaterial}</span>
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {materials.map((mat) => {
                  const isSelected = selectedMaterial === mat;
                  return (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => setSelectedMaterial(mat)}
                      style={{
                        padding: '9px 14px',
                        borderRadius: '8px',
                        border: isSelected ? '1.5px solid #d4af37' : '1px solid rgba(255, 255, 255, 0.1)',
                        backgroundColor: isSelected ? 'rgba(212, 175, 55, 0.18)' : '#070a10',
                        color: isSelected ? '#f3e5ab' : '#cbd5e1',
                        fontSize: '0.8rem',
                        fontWeight: isSelected ? 800 : 500,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      {isSelected && <Check size={14} color="#d4af37" />}
                      <span>{mat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selector de Talla / Medida con Guía de Tallas */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Talla / Medida: <span style={{ color: '#f3e5ab' }}>{selectedSize}</span>
                </label>
                {isRing && (
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#d4af37',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Ruler size={13} />
                    <span>Guía de Tallas (mm)</span>
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {sizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      style={{
                        minWidth: '44px',
                        padding: '9px 14px',
                        borderRadius: '8px',
                        border: isSelected ? '2px solid #d4af37' : '1px solid rgba(255, 255, 255, 0.12)',
                        backgroundColor: isSelected ? '#d4af37' : '#070a10',
                        color: isSelected ? '#090d16' : '#ffffff',
                        fontSize: '0.85rem',
                        fontWeight: 900,
                        cursor: 'pointer'
                      }}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Urgencia de Inventario */}
            <div 
              style={{
                backgroundColor: 'rgba(212, 175, 55, 0.08)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '8px',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.78rem',
                color: '#f3e5ab'
              }}
            >
              <Sparkles size={15} color="#d4af37" />
              <span>
                • ¡Quedan solo {product.stockLeft || 2} unidades forjadas en esta talla! Alta demanda en las últimas horas.
              </span>
            </div>

            {/* Cantidad + Botón Añadir al Joyero */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#070a10',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: '10px',
                  padding: '0 6px'
                }}
              >
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ background: 'none', border: 'none', color: '#ffffff', fontSize: '1.2rem', padding: '8px 12px', cursor: 'pointer' }}
                >
                  -
                </button>
                <span style={{ fontSize: '0.95rem', fontWeight: 900, minWidth: '24px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ background: 'none', border: 'none', color: '#ffffff', fontSize: '1.2rem', padding: '8px 12px', cursor: 'pointer' }}
                >
                  +
                </button>
              </div>

              {/* Botón Añadir al Joyero */}
              <button
                type="button"
                onClick={() => onAddToCart(product, selectedSize, selectedMaterial, quantity)}
                style={{
                  flex: 1,
                  padding: '14px 20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1.5px solid #d4af37',
                  borderRadius: '10px',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <ShoppingBag size={17} color="#d4af37" />
                <span>Añadir al Joyero</span>
              </button>
            </div>

            {/* Botón Comprar Ahora Principal (En una sola línea) */}
            <button
              type="button"
              onClick={() => onBuyNow(product, selectedSize, selectedMaterial, quantity)}
              style={{
                width: '100%',
                padding: isMobile ? '12px 10px' : '15px 20px',
                background: 'linear-gradient(135deg, #d4af37 0%, #f3e5ab 50%, #aa7c11 100%)',
                color: '#090d16',
                borderRadius: '10px',
                border: 'none',
                fontWeight: 900,
                fontSize: isMobile ? '0.78rem' : '0.86rem',
                letterSpacing: '0.03em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 6px 20px rgba(212, 175, 55, 0.4)'
              }}
            >
              <Zap size={16} />
              <span>COMPRAR AHORA (PAGO SEGURO 1-CLIC)</span>
            </button>

            {/* Franja de Medios de Pago Nítida (Con fondo blanco para resaltar logos como en el footer) */}
            <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', textAlign: 'center', width: '100%' }}>
              <p style={{ fontSize: isMobile ? '0.72rem' : '0.76rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 900, color: '#94a3b8', margin: '0 0 14px' }}>
                Pago 100% Protegido
              </p>
              
              <div 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  gap: isMobile ? '12px' : '18px', 
                  backgroundColor: '#ffffff', 
                  padding: isMobile ? '8px 16px' : '10px 22px', 
                  borderRadius: '10px',
                  boxShadow: '0 4px 18px rgba(0, 0, 0, 0.5)',
                  flexWrap: 'wrap'
                }}
              >
                <img src="/assets/payments/nequi.png" alt="Nequi" style={{ height: isMobile ? '18px' : '21px', width: 'auto', maxWidth: isMobile ? '75px' : '90px', objectFit: 'contain', display: 'block' }} />
                <img src="/assets/payments/bre-b.png" alt="Bre-B" style={{ height: isMobile ? '18px' : '21px', width: 'auto', maxWidth: isMobile ? '75px' : '90px', objectFit: 'contain', display: 'block' }} />
                <img src="/assets/payments/mastercard.png" alt="Mastercard" style={{ height: isMobile ? '19px' : '22px', width: 'auto', maxWidth: isMobile ? '80px' : '95px', objectFit: 'contain', display: 'block' }} />
                <img src="/assets/payments/visa.png" alt="Visa" style={{ height: isMobile ? '16px' : '18px', width: 'auto', maxWidth: isMobile ? '65px' : '75px', objectFit: 'contain', display: 'block' }} />
              </div>
            </div>

            {/* Bloque de Beneficios de Lujo */}
            <div 
              style={{
                backgroundColor: '#070a10',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '16px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                fontSize: '0.82rem',
                color: '#cbd5e1'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Shield size={16} color="#d4af37" />
                <span>Certificado Físico de Autenticidad y Kilataje Garantizado.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Gift size={16} color="#d4af37" />
                <span>Estuche de terciopelo de regalo y paño de limpieza profesional.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Truck size={16} color="#10b981" />
                <span>Envío asegurado nacional con entrega en 24/48h.</span>
              </div>
            </div>

          </div>
        </div>

        {/* Carrusel de Productos Sugeridos & Recomendados (4 en PC, 2 en Móvil) */}
        <JewelrySuggestedProducts 
          products={allProducts}
          currentProductId={product.id}
          currency={currency}
          onOpenProductDetail={onOpenProductDetail}
          onAddToCart={onAddToCart}
        />

      </div>
    </div>
  );
}
