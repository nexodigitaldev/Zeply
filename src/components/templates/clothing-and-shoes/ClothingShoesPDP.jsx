import React, { useState, useEffect, useMemo } from 'react';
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
  primaryColor = '#0f172a',
  allProducts = [],
  promoTimerHours = 4,
  onBackToCatalog,
  onAddToCart,
  onBuyNowShopify,
  onOpenSizeGuide,
  onSelectProduct
}) {
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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

  // Temporizador regresivo administrable
  const targetHours = Number(product?.offerHours || promoTimerHours || 4);
  const [timeLeft, setTimeLeft] = useState({ hours: Math.max(0, targetHours - 1), minutes: 58, seconds: 45 });
  const [isOfferExpired, setIsOfferExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        setIsOfferExpired(true);
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const isOfferActive = !isOfferExpired && (timeLeft.hours > 0 || timeLeft.minutes > 0 || timeLeft.seconds > 0);
  const effectivePrice = isOfferActive ? product?.price : (product?.comparePrice || product?.price);

  // Productos sugeridos aleatorios únicos (sin repetir el producto actual)
  const suggestedProducts = useMemo(() => {
    if (!allProducts || allProducts.length === 0) return [];
    const others = allProducts.filter((p) => String(p.id) !== String(product?.id));
    return [...others].sort(() => 0.5 - Math.random()).slice(0, 4);
  }, [product?.id, allProducts]);

  const formatTwoDigits = (num) => String(num).padStart(2, '0');
  const isShoe = product?.category === 'calzado' || 
                 product?.subCategory === 'sneakers' || 
                 (product?.sizes && product.sizes.some(s => !isNaN(Number(s)) && Number(s) >= 30));

  return (
    <div 
      style={{ 
        maxWidth: '1280px', 
        margin: '0 auto', 
        padding: isMobile ? '16px 14px 64px' : '36px 20px 80px',
        width: '100%',
        boxSizing: 'border-box',
        overflowX: 'hidden'
      }}
    >
      
      {/* Botón Volver y Breadcrumb */}
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          marginBottom: isMobile ? '16px' : '24px',
          gap: '8px',
          flexWrap: 'wrap',
          width: '100%'
        }}
      >
        <button
          type="button"
          onClick={onBackToCatalog}
          style={{
            background: 'none',
            border: 'none',
            fontSize: isMobile ? '0.78rem' : '0.82rem',
            fontWeight: 800,
            color: '#475569',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            padding: 0
          }}
        >
          <ArrowLeft size={16} />
          <span>Volver al Catálogo</span>
        </button>

        {!isMobile && (
          <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
            <span style={{ cursor: 'pointer' }} onClick={onBackToCatalog}>Catálogo</span>
            <span>/</span>
            <span style={{ color: '#0f172a', fontWeight: 800 }}>{product?.title}</span>
          </nav>
        )}
      </div>

      {/* Tarjeta Principal de la Ficha de Producto */}
      <div 
        style={{
          backgroundColor: '#ffffff',
          borderRadius: isMobile ? '20px' : '28px',
          padding: isMobile ? '16px 14px' : '36px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: isMobile ? '24px' : '48px',
          alignItems: 'start',
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box',
          overflowX: 'hidden'
        }}
      >
        
        {/* COLUMNA IZQUIERDA: GALERÍA MULTI-ÁNGULO + ACORDEONES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '14px' : '20px', width: '100%' }}>
          
          {/* Imagen Principal con Zoom y Badges (Más compacta en móvil para no generar scroll) */}
          <div 
            style={{
              height: isMobile ? '270px' : '420px',
              maxHeight: isMobile ? '270px' : '420px',
              borderRadius: isMobile ? '16px' : '22px',
              backgroundColor: '#f1f5f9',
              overflow: 'hidden',
              position: 'relative',
              border: '1px solid #e2e8f0',
              width: '100%',
              boxSizing: 'border-box'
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
                  top: '12px',
                  left: '12px',
                  backgroundColor: '#e11d48',
                  color: '#ffffff',
                  fontSize: isMobile ? '0.66rem' : '0.72rem',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  padding: isMobile ? '4px 9px' : '5px 12px',
                  borderRadius: '6px',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Flame size={12} className="fill-white" />
                <span>{product.discount} OFERTA FLASH</span>
              </div>
            )}

            {/* Referencia SKU */}
            <div 
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(8px)',
                padding: isMobile ? '4px 10px' : '6px 14px',
                borderRadius: '8px',
                fontSize: isMobile ? '0.68rem' : '0.74rem',
                fontWeight: 800,
                color: '#334155',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
              }}
            >
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              <span>SKU: <strong style={{ fontFamily: 'monospace', color: '#0f172a' }}>{product?.sku || 'SKU-001'}</strong></span>
            </div>
          </div>

          {/* Miniaturas de Ángulos */}
          {images.length > 1 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: isMobile ? '8px' : '12px', width: '100%' }}>
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  style={{
                    height: isMobile ? '58px' : '84px',
                    borderRadius: isMobile ? '10px' : '12px',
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
          <div style={{ paddingTop: '12px', borderTop: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
            <details style={{ backgroundColor: '#f8fafc', borderRadius: isMobile ? '12px' : '16px', padding: isMobile ? '12px 14px' : '16px', border: '1px solid #e2e8f0', cursor: 'pointer' }} open>
              <summary style={{ fontWeight: 900, fontSize: isMobile ? '0.74rem' : '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0b1528', display: 'flex', justifyContent: 'space-between', alignItems: 'center', listStyle: 'none' }}>
                <span>Materiales y Composición</span>
                <ChevronDown size={15} color="#64748b" />
              </summary>
              <div style={{ paddingTop: '10px', fontSize: isMobile ? '0.74rem' : '0.78rem', color: '#475569', lineHeight: 1.5 }}>
                {product?.materials ? (
                  product.materials.map((m, i) => <p key={i} style={{ margin: '3px 0' }}>• {m}</p>)
                ) : (
                  <>
                    <p style={{ margin: '3px 0' }}>• Tejido transpirable de alta densidad con refuerzos anatómicos.</p>
                    <p style={{ margin: '3px 0' }}>• Máxima durabilidad en costuras y terminados de alta gama.</p>
                  </>
                )}
              </div>
            </details>

            <details style={{ backgroundColor: '#f8fafc', borderRadius: isMobile ? '12px' : '16px', padding: isMobile ? '12px 14px' : '16px', border: '1px solid #e2e8f0', cursor: 'pointer' }}>
              <summary style={{ fontWeight: 900, fontSize: isMobile ? '0.74rem' : '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0b1528', display: 'flex', justifyContent: 'space-between', alignItems: 'center', listStyle: 'none' }}>
                <span>Envíos, Cambios y Garantía</span>
                <ChevronDown size={15} color="#64748b" />
              </summary>
              <div style={{ paddingTop: '10px', fontSize: isMobile ? '0.74rem' : '0.78rem', color: '#475569', lineHeight: 1.5 }}>
                <p style={{ margin: '3px 0' }}>• <strong>Despacho rápido:</strong> Envíos a nivel nacional en 24 a 48 horas hábiles.</p>
                <p style={{ margin: '3px 0' }}>• <strong>Cambio sin costo:</strong> Si necesitas cambio de talla al recibirlo, te lo gestionamos de inmediato.</p>
              </div>
            </details>
          </div>
        </div>

        {/* COLUMNA DERECHA: CONFIGURADOR DE COMPRA */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '16px' : '22px', width: '100%' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', color: '#f59e0b' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span style={{ fontSize: isMobile ? '0.76rem' : '0.82rem', fontWeight: 900, color: '#0f172a' }}>{product?.rating || 4.9}</span>
              <span style={{ fontSize: isMobile ? '0.7rem' : '0.76rem', color: '#94a3b8', fontWeight: 600 }}>({product?.reviewsCount || 120} reseñas)</span>
            </div>

            <h1 style={{ fontSize: isMobile ? '1.35rem' : '2rem', fontWeight: 900, color: '#0b1528', letterSpacing: '-0.02em', margin: '0 0 4px', lineHeight: 1.25 }}>
              {product?.title}
            </h1>

            <p style={{ fontSize: isMobile ? '0.7rem' : '0.76rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.06em', margin: 0 }}>
              Categoría: {isShoe ? 'Calzado Deportivo & Urbano' : 'Ropa Streetwear'} • Oficial
            </p>
          </div>

          {/* Tarjeta de Precios con Contador Regresivo Administrable (Compacta en Móvil) */}
          <div 
            style={{
              padding: isMobile ? '12px 14px' : '18px 22px',
              borderRadius: isMobile ? '16px' : '20px',
              backgroundColor: '#fff1f2',
              border: '1px solid #fecdd3',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              width: '100%',
              boxSizing: 'border-box'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '14px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: isMobile ? '1.55rem' : '2.2rem', fontWeight: 900, color: '#e11d48', lineHeight: 1 }}>
                {formatCurrency(effectivePrice, currency)}
              </span>
              {product?.comparePrice && isOfferActive && (
                <span style={{ fontSize: isMobile ? '0.92rem' : '1.15rem', color: '#94a3b8', textDecoration: 'line-through', fontWeight: 700, lineHeight: 1 }}>
                  {formatCurrency(product.comparePrice, currency)}
                </span>
              )}
              {product?.comparePrice && isOfferActive && (
                <span 
                  style={{ 
                    marginLeft: 'auto', 
                    fontSize: isMobile ? '0.66rem' : '0.78rem', 
                    fontWeight: 900, 
                    color: '#ffffff', 
                    backgroundColor: '#e11d48', 
                    padding: isMobile ? '3px 8px' : '5px 12px', 
                    borderRadius: '8px', 
                    letterSpacing: '0.02em', 
                    boxShadow: '0 2px 8px rgba(225, 29, 72, 0.25)' 
                  }}
                >
                  Ahorras {formatCurrency(product.comparePrice - product.price, currency)}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: isMobile ? '0.72rem' : '0.78rem', fontWeight: 800, color: isOfferActive ? '#9f1239' : '#475569', paddingTop: '4px', borderTop: '1px solid rgba(225, 29, 72, 0.15)' }}>
              <Clock size={14} color={isOfferActive ? '#e11d48' : '#64748b'} />
              <span>
                {isOfferActive ? (
                  <>
                    ¡Oferta finaliza en{' '}
                    <strong style={{ fontFamily: 'monospace', fontWeight: 900, color: '#881337' }}>
                      {formatTwoDigits(timeLeft.hours)}h {formatTwoDigits(timeLeft.minutes)}m {formatTwoDigits(timeLeft.seconds)}s
                    </strong>!
                  </>
                ) : (
                  <span>Oferta finalizada • Precio regular</span>
                )}
              </span>
            </div>
          </div>

          {/* Selector de Colores */}
          {product?.colors && product.colors.length > 0 && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: isMobile ? '0.74rem' : '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#334155' }}>
                  Color: <strong style={{ color: '#0f172a' }}>{selectedColor.name}</strong>
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    style={{
                      width: isMobile ? '32px' : '38px',
                      height: isMobile ? '32px' : '38px',
                      borderRadius: '50%',
                      backgroundColor: c.hex,
                      border: '1px solid #cbd5e1',
                      outline: selectedColor.name === c.name ? '2.5px solid #0f172a' : 'none',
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
                      <Check size={13} color={c.hex === '#f4f4f5' || c.hex === '#f8fafc' ? '#000000' : '#ffffff'} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selector Dinámico de Talla con Enlace a Guía de Tallas */}
          {product?.sizes && product.sizes.length > 0 && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
                <span style={{ fontSize: isMobile ? '0.74rem' : '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#334155' }}>
                  Talla: <strong style={{ color: '#0f172a' }}>{selectedSize} {isShoe ? 'EUR' : ''}</strong>
                </span>

                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: isMobile ? '0.74rem' : '0.78rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    textDecoration: 'underline',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer',
                    padding: 0,
                    whiteSpace: 'nowrap'
                  }}
                >
                  <Ruler size={13} />
                  <span>Guía de Tallas</span>
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${isMobile ? '44px' : '50px'}, 1fr))`, gap: isMobile ? '6px' : '8px' }}>
                {product.sizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      style={{
                        padding: isMobile ? '8px 0' : '10px 0',
                        fontSize: isMobile ? '0.8rem' : '0.85rem',
                        fontWeight: 900,
                        borderRadius: isMobile ? '10px' : '12px',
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
                  marginTop: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: isMobile ? '0.7rem' : '0.75rem',
                  fontWeight: 800,
                  color: '#b45309',
                  backgroundColor: '#fffbeb',
                  padding: isMobile ? '6px 10px' : '8px 12px',
                  borderRadius: '10px',
                  border: '1px solid #fde68a'
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#f59e0b', flexShrink: 0 }} />
                <span>¡Quedan solo 3 unidades en talla {selectedSize}! Alta demanda en las últimas horas.</span>
              </div>
            </div>
          )}

          {/* Cantidad + Acciones de Compra */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '4px', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '12px', width: '100%' }}>
              {/* Ajustador de Cantidad */}
              <div 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid #cbd5e1',
                  borderRadius: '12px',
                  backgroundColor: '#f8fafc',
                  padding: '3px'
                }}
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{
                    width: isMobile ? '34px' : '38px',
                    height: isMobile ? '34px' : '38px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    fontWeight: 900,
                    fontSize: '0.95rem',
                    cursor: 'pointer'
                  }}
                >
                  -
                </button>
                <span style={{ width: isMobile ? '36px' : '44px', textAlign: 'center', fontWeight: 900, fontSize: isMobile ? '0.85rem' : '0.92rem', color: '#0f172a' }}>
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  style={{
                    width: isMobile ? '34px' : '38px',
                    height: isMobile ? '34px' : '38px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    fontWeight: 900,
                    fontSize: '0.95rem',
                    cursor: 'pointer'
                  }}
                >
                  +
                </button>
              </div>

              {/* Botón Añadir a la Bolsa (Blanco con Borde Oscuro Alto Contraste) */}
              <button
                type="button"
                onClick={(e) => onAddToCart(product, selectedSize, selectedColor?.name, quantity, e)}
                style={{
                  flex: 1,
                  height: isMobile ? '44px' : '48px',
                  backgroundColor: '#ffffff',
                  color: '#0f172a',
                  fontWeight: 900,
                  fontSize: isMobile ? '0.82rem' : '0.88rem',
                  borderRadius: isMobile ? '12px' : '14px',
                  border: '2px solid #0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.2s',
                  boxSizing: 'border-box'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f1f5f9';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#ffffff';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <ShoppingBag size={17} />
                <span>Añadir a la Bolsa</span>
              </button>
            </div>

            {/* Botón Principal: Compra Rápida en 1 Clic (Color de Marca Destacado) */}
            <button
              type="button"
              onClick={() => onBuyNowShopify(product, selectedSize, selectedColor?.name, quantity)}
              style={{
                width: '100%',
                height: isMobile ? '48px' : '54px',
                backgroundColor: primaryColor || '#e11d48',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: isMobile ? '0.86rem' : '0.94rem',
                borderRadius: isMobile ? '12px' : '14px',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: `0 8px 24px ${(primaryColor || '#e11d48')}50`,
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxSizing: 'border-box'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Zap size={18} className="fill-white" />
              <span>COMPRAR AHORA (Pago Seguro 1-Clic)</span>
            </button>
          </div>

          {/* Garantías de Pago Seguro y Logos Oficiales */}
          <div style={{ paddingTop: '16px', borderTop: '1px solid #e2e8f0', textAlign: 'center', width: '100%' }}>
            <p style={{ fontSize: isMobile ? '0.72rem' : '0.76rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 900, color: '#64748b', margin: '0 0 10px' }}>
              Pago 100% Protegido
            </p>
            
            {/* Fila 1: Logos de Pago Centrados y Más Grandes */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: isMobile ? '16px' : '22px', marginBottom: '12px', flexWrap: 'wrap' }}>
              <img src="/assets/payments/nequi.png" alt="Nequi" style={{ height: isMobile ? '32px' : '38px', width: 'auto', maxWidth: isMobile ? '90px' : '110px', objectFit: 'contain' }} />
              <img src="/assets/payments/bre-b.png" alt="Bre-B" style={{ height: isMobile ? '32px' : '38px', width: 'auto', maxWidth: isMobile ? '90px' : '110px', objectFit: 'contain' }} />
              <img src="/assets/payments/mastercard.png" alt="Mastercard" style={{ height: isMobile ? '32px' : '38px', width: 'auto', maxWidth: isMobile ? '75px' : '90px', objectFit: 'contain' }} />
              <img src="/assets/payments/visa.png" alt="Visa" style={{ height: isMobile ? '30px' : '36px', width: 'auto', maxWidth: isMobile ? '75px' : '90px', objectFit: 'contain' }} />
            </div>

            {/* Fila 2: Palabra Contra Entrega Debajo de los Logos */}
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <div 
                style={{ 
                  height: isMobile ? '32px' : '36px', 
                  padding: isMobile ? '0 18px' : '0 24px', 
                  backgroundColor: '#059669', 
                  color: '#ffffff', 
                  borderRadius: '8px', 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontWeight: 900, 
                  fontSize: isMobile ? '0.78rem' : '0.85rem', 
                  letterSpacing: '0.06em', 
                  textTransform: 'uppercase', 
                  boxShadow: '0 3px 10px rgba(5, 150, 105, 0.28)' 
                }}
              >
                CONTRA ENTREGA
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* SECCIÓN DE PRODUCTOS SUGERIDOS ALEATORIOS (2 Columnas en móvil) */}
      {suggestedProducts.length > 0 && (
        <section style={{ marginTop: isMobile ? '40px' : '72px', paddingTop: isMobile ? '32px' : '48px', borderTop: '1px solid #e2e8f0', width: '100%', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: isMobile ? '18px' : '28px', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <span style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#e11d48', display: 'block', marginBottom: '2px' }}>
                Recomendados Para Ti
              </span>
              <h3 style={{ fontSize: isMobile ? '1.25rem' : '1.6rem', fontWeight: 900, color: '#0b1528', margin: 0, letterSpacing: '-0.02em' }}>
                Completa tu Outfit & Calzado
              </h3>
            </div>
            <button
              type="button"
              onClick={onBackToCatalog}
              style={{
                background: 'none',
                border: 'none',
                color: '#0f172a',
                fontWeight: 800,
                fontSize: isMobile ? '0.78rem' : '0.84rem',
                cursor: 'pointer',
                textDecoration: 'underline',
                padding: 0
              }}
            >
              Ver catálogo →
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fill, minmax(250px, 1fr))', gap: isMobile ? '10px' : '20px', width: '100%', boxSizing: 'border-box' }}>
            {suggestedProducts.map((sp) => (
              <div
                key={sp.id}
                onClick={() => onSelectProduct ? onSelectProduct(sp) : null}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: isMobile ? '14px' : '18px',
                  border: '1px solid #e2e8f0',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.03)';
                }}
              >
                <div style={{ height: isMobile ? '140px' : '220px', backgroundColor: '#f1f5f9', position: 'relative', overflow: 'hidden' }}>
                  <img src={sp.image} alt={sp.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {sp.discount && (
                    <span style={{ position: 'absolute', top: '8px', left: '8px', backgroundColor: '#e11d48', color: '#ffffff', fontSize: isMobile ? '0.6rem' : '0.65rem', fontWeight: 900, padding: '2px 6px', borderRadius: '4px' }}>
                      {sp.discount} OFF
                    </span>
                  )}
                </div>
                <div style={{ padding: isMobile ? '10px' : '14px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: isMobile ? '0.62rem' : '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8' }}>
                    {sp.category === 'calzado' ? '👟 Calzado' : '👕 Ropa'}
                  </span>
                  <h4 style={{ margin: 0, fontSize: isMobile ? '0.8rem' : '0.92rem', fontWeight: 800, color: '#0b1528', lineHeight: 1.25, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {sp.title}
                  </h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                    <span style={{ fontWeight: 900, fontSize: isMobile ? '0.85rem' : '1rem', color: '#0f172a' }}>
                      {formatCurrency(sp.price, currency)}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(sp, sp.sizes?.[0] || 'M', sp.colors?.[0]?.name || 'Negro', 1, e);
                      }}
                      style={{
                        padding: isMobile ? '4px 8px' : '6px 12px',
                        borderRadius: '8px',
                        backgroundColor: '#0f172a',
                        color: '#ffffff',
                        fontSize: isMobile ? '0.7rem' : '0.78rem',
                        fontWeight: 800,
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Añadir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}