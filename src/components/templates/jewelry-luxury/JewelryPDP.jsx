import React, { useState, useEffect } from 'react';
import { Sparkles, Shield, Gift, Truck, Clock, ArrowLeft, Ruler, ShoppingBag, Zap, Check } from 'lucide-react';
import { formatCurrency } from './defaultJewelryData';

export default function JewelryPDP({
  product,
  currency = 'COP',
  storeMaterials = null,
  onBack,
  onAddToCart,
  onBuyNow,
  onOpenSizeGuide
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  // Materiales configurables
  const availableMaterials = (product?.materials && product.materials.length > 0)
    ? product.materials
    : (storeMaterials && storeMaterials.length > 0 ? storeMaterials : ['Oro Amarillo 18K', 'Oro Blanco 18K', 'Oro Rosado 18K']);

  const [selectedMaterial, setSelectedMaterial] = useState(availableMaterials[0]);

  // Tallas disponibles
  const availableSizes = product?.sizes && product.sizes.length > 0
    ? product.sizes
    : ['6', '7', '8', '9'];

  const [selectedSize, setSelectedSize] = useState(availableSizes[0]);
  const [quantity, setQuantity] = useState(1);

  // Temporizador de oferta regresiva
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 42, seconds: 18 });

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 4, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!product) return null;

  const images = (product.images && product.images.length > 0)
    ? product.images
    : [product.image];

  const savings = product.comparePrice && product.comparePrice > product.price 
    ? product.comparePrice - product.price 
    : 0;

  return (
    <div 
      style={{
        backgroundColor: '#090d16',
        color: '#ffffff',
        minHeight: '85vh',
        padding: isMobile ? '20px 16px 60px' : '36px 24px 80px',
        overflowX: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Botón Volver */}
        <button
          type="button"
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#131b2e',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            borderRadius: '10px',
            color: '#d4af37',
            padding: '8px 16px',
            fontSize: '0.82rem',
            fontWeight: 800,
            cursor: 'pointer',
            marginBottom: '24px'
          }}
        >
          <ArrowLeft size={16} />
          <span>Volver al Catálogo</span>
        </button>

        {/* Estructura Principal en 2 Columnas */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1.1fr 1fr',
            gap: isMobile ? '28px' : '48px',
            alignItems: 'start'
          }}
        >
          {/* Columna Izquierda: Galería Macro */}
          <div>
            <div 
              style={{
                width: '100%',
                height: isMobile ? '340px' : '480px',
                borderRadius: '20px',
                overflow: 'hidden',
                backgroundColor: '#131b2e',
                border: '1.5px solid rgba(212, 175, 55, 0.3)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)',
                marginBottom: '16px',
                position: 'relative'
              }}
            >
              <img 
                src={images[selectedImageIdx] || product.image} 
                alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />

              {savings > 0 && (
                <div 
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    backgroundColor: '#ef4444',
                    color: '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    padding: '6px 12px',
                    borderRadius: '8px'
                  }}
                >
                  OFERTA FLASH
                </div>
              )}
            </div>

            {/* Miniaturas de la Galería */}
            {images.length > 1 && (
              <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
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
                        borderRadius: '12px',
                        overflow: 'hidden',
                        border: isSelected ? '2px solid #d4af37' : '1px solid rgba(255, 255, 255, 0.1)',
                        padding: 0,
                        backgroundColor: '#131b2e',
                        cursor: 'pointer',
                        flexShrink: 0,
                        boxShadow: isSelected ? '0 0 10px rgba(212, 175, 55, 0.5)' : 'none'
                      }}
                    >
                      <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Columna Derecha: Detalles del Producto & Compra */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Tag de Pureza */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span 
                style={{
                  backgroundColor: 'rgba(212, 175, 55, 0.15)',
                  border: '1px solid rgba(212, 175, 55, 0.4)',
                  color: '#d4af37',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                {product.purity || 'Oro 18K Certificado'}
              </span>
              <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>• Edición Oficial</span>
            </div>

            {/* Título de la Joya */}
            <h1 
              style={{
                fontFamily: 'serif',
                fontSize: isMobile ? '1.75rem' : '2.4rem',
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
                backgroundColor: '#0d131f',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '16px',
                padding: '16px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: isMobile ? '1.8rem' : '2.2rem', fontWeight: 900, color: '#f3e5ab' }}>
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
                      padding: '4px 10px',
                      borderRadius: '8px',
                      fontSize: '0.75rem',
                      fontWeight: 900
                    }}
                  >
                    Ahorras {formatCurrency(savings, currency)}
                  </div>
                )}
              </div>

              {/* Contador */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#ef4444', fontWeight: 800 }}>
                <Clock size={14} />
                <span>Oferta exclusiva: finaliza en {String(timeLeft.hours).padStart(2, '0')}h {String(timeLeft.minutes).padStart(2, '0')}m {String(timeLeft.seconds).padStart(2, '0')}s</span>
              </div>
            </div>

            {/* Selector de Material Configurable */}
            <div>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#cbd5e1', display: 'block', marginBottom: '8px' }}>
                Material / Acabado: <strong style={{ color: '#d4af37' }}>{selectedMaterial}</strong>
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {availableMaterials.map((mat) => {
                  const isSelected = selectedMaterial === mat;
                  return (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => setSelectedMaterial(mat)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '10px',
                        fontSize: '0.8rem',
                        fontWeight: isSelected ? 900 : 700,
                        backgroundColor: isSelected ? '#131b2e' : 'rgba(255, 255, 255, 0.04)',
                        border: isSelected ? '1.5px solid #d4af37' : '1px solid rgba(255, 255, 255, 0.1)',
                        color: isSelected ? '#f3e5ab' : '#94a3b8',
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

            {/* Selector de Tallas con Guía de Tallas */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#cbd5e1' }}>
                  Talla / Medida: <strong style={{ color: '#d4af37' }}>{selectedSize}</strong>
                </span>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#d4af37',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: 0
                  }}
                >
                  <Ruler size={13} />
                  <span>Guía de Tallas (mm)</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {availableSizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '10px',
                        fontSize: '0.88rem',
                        fontWeight: isSelected ? 900 : 700,
                        backgroundColor: isSelected ? '#d4af37' : '#131b2e',
                        color: isSelected ? '#090d16' : '#ffffff',
                        border: isSelected ? '1px solid #d4af37' : '1px solid rgba(212, 175, 55, 0.25)',
                        cursor: 'pointer'
                      }}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Notificación de Escasez */}
            <div 
              style={{
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: '10px',
                padding: '10px 14px',
                fontSize: '0.78rem',
                color: '#fde68a',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Sparkles size={15} color="#f59e0b" />
              <span>⚡ Solo quedan 2 piezas forjadas en esta talla. Alta demanda en las últimas horas.</span>
            </div>

            {/* Botones de Acción */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                {/* Selector de Cantidad */}
                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#131b2e',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    borderRadius: '12px',
                    padding: '0 8px'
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
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <ShoppingBag size={18} color="#d4af37" />
                  <span>Añadir al Joyero</span>
                </button>
              </div>

              {/* Botón Comprar Ahora Principal */}
              <button
                type="button"
                onClick={() => onBuyNow(product, selectedSize, selectedMaterial, quantity)}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: 'linear-gradient(135deg, #d4af37 0%, #f3e5ab 50%, #aa7c11 100%)',
                  color: '#090d16',
                  borderRadius: '12px',
                  border: 'none',
                  fontWeight: 900,
                  fontSize: '0.95rem',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 6px 20px rgba(212, 175, 55, 0.4)'
                }}
              >
                <Zap size={18} />
                <span>COMPRAR AHORA (Envío Asegurado 1-Clic)</span>
              </button>
            </div>

            {/* Bloque de Beneficios de Lujo */}
            <div 
              style={{
                backgroundColor: '#0d131f',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                fontSize: '0.84rem',
                color: '#cbd5e1'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Shield size={18} color="#d4af37" />
                <span>Certificado Físico de Autenticidad y Kilataje Garantizado.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Gift size={18} color="#d4af37" />
                <span>Estuche de terciopelo de regalo y paño de limpieza profesional.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Truck size={18} color="#10b981" />
                <span>Envío asegurado nacional con guía de rastreo y entrega en 24/48h.</span>
              </div>
            </div>

            {/* Franja de Medios de Pago Nítida (Sin botón verde de contra entrega) */}
            <div style={{ paddingTop: '18px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', textAlign: 'center', width: '100%' }}>
              <p style={{ fontSize: isMobile ? '0.72rem' : '0.76rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 900, color: '#94a3b8', margin: '0 0 16px' }}>
                Pago 100% Protegido
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: isMobile ? '14px' : '20px', flexWrap: 'wrap' }}>
                <img src="/assets/payments/nequi.png" alt="Nequi" style={{ height: isMobile ? '22px' : '26px', width: 'auto', maxWidth: isMobile ? '90px' : '110px', objectFit: 'contain' }} />
                <img src="/assets/payments/bre-b.png" alt="Bre-B" style={{ height: isMobile ? '19px' : '22px', width: 'auto', maxWidth: isMobile ? '70px' : '85px', objectFit: 'contain' }} />
                <img src="/assets/payments/mastercard.png" alt="Mastercard" style={{ height: isMobile ? '23px' : '27px', width: 'auto', maxWidth: isMobile ? '105px' : '125px', objectFit: 'contain' }} />
                <img src="/assets/payments/visa.png" alt="Visa" style={{ height: isMobile ? '18px' : '21px', width: 'auto', maxWidth: isMobile ? '65px' : '80px', objectFit: 'contain' }} />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
