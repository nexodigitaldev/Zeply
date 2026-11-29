import React, { useState, useEffect } from 'react';
import { 
  Star, 
  ShoppingBag, 
  Zap, 
  Clock, 
  Ruler, 
  ChevronDown, 
  Check, 
  Flame,
  ArrowLeft
} from 'lucide-react';
import { formatCurrency } from './defaultClothingShoesData';

export default function ClothingShoesPDP({
  product,
  currency = 'COP',
  onBackToCatalog,
  onAddToCart,
  onBuyNowShopify,
  onOpenSizeGuide
}) {
  const images = product?.images && product.images.length > 0 
    ? product.images 
    : [product?.image];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product?.colors && product.colors.length > 0 ? product.colors[0] : { name: "Negro Carbón", hex: "#18181b" }
  );
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes && product.sizes.length > 0 ? product.sizes[0] : "41"
  );
  const [quantity, setQuantity] = useState(1);

  // Temporizador regresivo
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 42, seconds: 19 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTwoDigits = (num) => String(num).padStart(2, '0');
  const isShoe = product?.category === 'calzado';

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '36px 20px 80px' }}>
      
      {/* Botón Volver y Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <button
          type="button"
          onClick={onBackToCatalog}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '0.82rem',
            fontWeight: 800,
            color: '#475569',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer'
          }}
        >
          <ArrowLeft size={16} />
          <span>Volver al Catálogo</span>
        </button>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
          <span style={{ cursor: 'pointer' }} onClick={onBackToCatalog}>Catálogo</span>
          <span>/</span>
          <span style={{ color: '#0f172a', fontWeight: 800 }}>{product?.title}</span>
        </nav>
      </div>

      {/* Tarjeta Principal de la Ficha de Producto */}
      <div 
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '28px',
          padding: '36px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '48px',
          alignItems: 'start'
        }}
      >
        
        {/* COLUMNA IZQUIERDA: GALERÍA MULTI-ÁNGULO + ACORDEONES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Imagen Principal Grande con Zoom y Badges */}
          <div 
            style={{
              height: '420px',
              borderRadius: '22px',
              backgroundColor: '#f1f5f9',
              overflow: 'hidden',
              position: 'relative',
              border: '1px solid #e2e8f0'
            }}
          >
            <img
              src={images[activeImageIndex] || product?.image}
              alt={product?.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                display: 'block'
              }}
            />

            {/* Badge de Oferta */}
            {product?.discount && (
              <div 
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  backgroundColor: '#e11d48',
                  color: '#ffffff',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  padding: '5px 12px',
                  borderRadius: '6px',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Flame size={13} className="fill-white" />
                <span>{product.discount} OFERTA FLASH</span>
              </div>
            )}

            {/* Sincronización Shopify SKU */}
            <div 
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(8px)',
                padding: '6px 14px',
                borderRadius: '10px',
                fontSize: '0.74rem',
                fontWeight: 800,
                color: '#334155',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              <span>Shopify Sync: <strong style={{ fontFamily: 'monospace', color: '#0f172a' }}>{product?.sku || 'SKU-001'}</strong></span>
            </div>
          </div>

          {/* Miniaturas de Ángulos */}
          {images.length > 1 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  style={{
                    height: '84px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: activeImageIndex === idx ? '2px solid #0f172a' : '1px solid #cbd5e1',
                    padding: 0,
                    backgroundColor: '#f8fafc',
                    cursor: 'pointer',
                    opacity: activeImageIndex === idx ? 1 : 0.65,
                    transition: 'all 0.2s'
                  }}
                >
                  <img
                    src={imgUrl}
                    alt={`Ángulo ${idx + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Acordeones Informativos */}
          <div style={{ paddingTop: '16px', borderTop: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <details style={{ backgroundColor: '#f8fafc', borderRadius: '16px', padding: '16px', border: '1px solid #e2e8f0', cursor: 'pointer' }} open>
              <summary style={{ fontWeight: 900, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0b1528', display: 'flex', justifyContent: 'space-between', alignItems: 'center', listStyle: 'none' }}>
                <span>Materiales y Composición</span>
                <ChevronDown size={16} color="#64748b" />
              </summary>
              <div style={{ paddingTop: '12px', fontSize: '0.78rem', color: '#475569', lineHeight: 1.6 }}>
                {product?.materials ? (
                  product.materials.map((m, i) => <p key={i} style={{ margin: '3px 0' }}>• {m}</p>)
                ) : (
                  <>
                    <p style={{ margin: '3px 0' }}>• Malla transpirable 'AirFlow' combinada con refuerzos anatómicos.</p>
                    <p style={{ margin: '3px 0' }}>• Suela amortiguada de alto impacto con tracción antideslizante.</p>
                  </>
                )}
              </div>
            </details>

            <details style={{ backgroundColor: '#f8fafc', borderRadius: '16px', padding: '16px', border: '1px solid #e2e8f0', cursor: 'pointer' }}>
              <summary style={{ fontWeight: 900, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0b1528', display: 'flex', justifyContent: 'space-between', alignItems: 'center', listStyle: 'none' }}>
                <span>Envíos, Cambios y Garantía de Calce</span>
                <ChevronDown size={16} color="#64748b" />
              </summary>
              <div style={{ paddingTop: '12px', fontSize: '0.78rem', color: '#475569', lineHeight: 1.6 }}>
                <p style={{ margin: '3px 0' }}>• <strong>Despacho rápido:</strong> Envíos a nivel nacional en menos de 24 a 48 horas hábiles.</p>
                <p style={{ margin: '3px 0' }}>• <strong>Cambio de talla gratis:</strong> Si no te queda la talla al probártela en casa, gestionamos el cambio sin costo extra.</p>
              </div>
            </details>
          </div>
        </div>

        {/* COLUMNA DERECHA: CONFIGURADOR DE COMPRA */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <div style={{ display: 'flex', color: '#f59e0b' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#0f172a' }}>{product?.rating || 4.9}</span>
              <span style={{ fontSize: '0.76rem', color: '#94a3b8', fontWeight: 600 }}>({product?.reviewsCount || 120} reseñas verificadas)</span>
            </div>

            <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#0b1528', letterSpacing: '-0.02em', margin: '0 0 6px', lineHeight: 1.2 }}>
              {product?.title}
            </h1>

            <p style={{ fontSize: '0.76rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.06em', margin: 0 }}>
              Categoría: {isShoe ? 'Calzado Deportivo & Urbano' : 'Ropa Streetwear'} • Oficial
            </p>
          </div>

          {/* Tarjeta de Precios con Contador Regresivo */}
          <div 
            style={{
              padding: '18px 22px',
              borderRadius: '20px',
              backgroundColor: '#fff1f2',
              border: '1px solid #fecdd3',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <span style={{ fontSize: '2.2rem', fontWeight: 900, color: '#e11d48' }}>
                {formatCurrency(product?.price, currency)}
              </span>
              {product?.comparePrice && (
                <>
                  <span style={{ fontSize: '1.05rem', color: '#94a3b8', textDecoration: 'line-through', fontWeight: 600 }}>
                    {formatCurrency(product.comparePrice, currency)}
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#ffffff', backgroundColor: '#e11d48', padding: '3px 8px', borderRadius: '6px' }}>
                    Ahorras {formatCurrency(product.comparePrice - product.price, currency)}
                  </span>
                </>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', fontWeight: 800, color: '#9f1239', paddingTop: '6px', borderTop: '1px solid rgba(225, 29, 72, 0.15)' }}>
              <Clock size={15} color="#e11d48" />
              <span>
                ¡La oferta finaliza en{' '}
                <strong style={{ fontFamily: 'monospace', fontWeight: 900, color: '#881337' }}>
                  {formatTwoDigits(timeLeft.hours)}h {formatTwoDigits(timeLeft.minutes)}m {formatTwoDigits(timeLeft.seconds)}s
                </strong>!
              </span>
            </div>
          </div>

          {/* Selector de Colores */}
          {product?.colors && product.colors.length > 0 && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#334155' }}>
                  Color: <strong style={{ color: '#0f172a' }}>{selectedColor.name}</strong>
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: c.hex,
                      border: '1px solid #cbd5e1',
                      outline: selectedColor.name === c.name ? '3px solid #0f172a' : 'none',
                      outlineOffset: '2px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 0
                    }}
                    title={c.name}
                  >
                    {selectedColor.name === c.name && (
                      <Check size={14} color={c.hex === '#f4f4f5' || c.hex === '#f8fafc' ? '#000000' : '#ffffff'} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selector Dinámico de Talla con Enlace a Guía de Tallas */}
          {product?.sizes && product.sizes.length > 0 && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#334155' }}>
                  Talla: <strong style={{ color: '#0f172a' }}>{selectedSize} {isShoe ? 'EUR' : ''}</strong>
                </span>

                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    textDecoration: 'underline',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer'
                  }}
                >
                  <Ruler size={14} />
                  <span>Guía de Tallas (cm)</span>
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(50px, 1fr))', gap: '8px' }}>
                {product.sizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      style={{
                        padding: '10px 0',
                        fontSize: '0.85rem',
                        fontWeight: 900,
                        borderRadius: '12px',
                        border: isSelected ? '2px solid #0f172a' : '1px solid #cbd5e1',
                        backgroundColor: isSelected ? '#0f172a' : '#ffffff',
                        color: isSelected ? '#ffffff' : '#0f172a',
                        cursor: 'pointer',
                        transition: 'all 0.15s'
                      }}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              {/* Alerta de Escasez */}
              <div 
                style={{
                  marginTop: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: '#b45309',
                  backgroundColor: '#fffbeb',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  border: '1px solid #fde68a'
                }}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                <span>¡Quedan solo 3 unidades en talla {selectedSize}! Alta demanda en las últimas 2 horas.</span>
              </div>
            </div>
          )}

          {/* Cantidad + Acciones de Compra */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {/* Ajustador de Cantidad */}
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid #cbd5e1',
                  borderRadius: '12px',
                  backgroundColor: '#f8fafc',
                  padding: '4px'
                }}
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    fontWeight: 900,
                    fontSize: '1rem',
                    cursor: 'pointer'
                  }}
                >
                  -
                </button>
                <span style={{ width: '44px', textAlign: 'center', fontWeight: 900, fontSize: '0.92rem', color: '#0f172a' }}>
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    fontWeight: 900,
                    fontSize: '1rem',
                    cursor: 'pointer'
                  }}
                >
                  +
                </button>
              </div>

              {/* Botón Añadir a la Bolsa */}
              <button
                type="button"
                onClick={() => onAddToCart(product, selectedSize, selectedColor?.name, quantity)}
                style={{
                  flex: 1,
                  height: '48px',
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  borderRadius: '14px',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(15, 23, 42, 0.25)'
                }}
              >
                <ShoppingBag size={18} />
                <span>Añadir a la Bolsa</span>
              </button>
            </div>

            {/* Botón Principal: Compra Rápida en 1 Clic con Shopify Checkout */}
            <button
              type="button"
              onClick={() => onBuyNowShopify(product, selectedSize, selectedColor?.name, quantity)}
              style={{
                width: '100%',
                height: '54px',
                backgroundColor: '#059669',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.92rem',
                borderRadius: '14px',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: '0 10px 25px rgba(5, 150, 105, 0.35)',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#047857'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#059669'}
            >
              <Zap size={20} className="fill-white" />
              <span>COMPRAR AHORA (Shopify 1-Click Checkout)</span>
            </button>
          </div>

          {/* Garantías de Pago Encriptado */}
          <div style={{ paddingTop: '16px', borderTop: '1px solid #e2e8f0', textAlign: 'center' }}>
            <p style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800, color: '#94a3b8', margin: '0 0 8px' }}>
              Pago 100% Protegido con Encriptación SSL
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '8px', fontSize: '0.74rem', fontWeight: 800, color: '#475569' }}>
              <span style={{ padding: '4px 10px', backgroundColor: '#f1f5f9', borderRadius: '8px', border: '1px solid #e2e8f0' }}>Shop Pay</span>
              <span style={{ padding: '4px 10px', backgroundColor: '#f1f5f9', borderRadius: '8px', border: '1px solid #e2e8f0' }}>Visa / Mastercard</span>
              <span style={{ padding: '4px 10px', backgroundColor: '#f1f5f9', borderRadius: '8px', border: '1px solid #e2e8f0' }}>Apple Pay</span>
              <span style={{ padding: '4px 10px', backgroundColor: '#f1f5f9', borderRadius: '8px', border: '1px solid #e2e8f0' }}>Contra Entrega</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
