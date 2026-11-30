import React, { useState } from 'react';
import { ArrowLeft, ShoppingBag, Star, ShieldCheck, Truck, RotateCcw, Heart, Flame } from 'lucide-react';
import { formatCurrency } from './defaultFragranceData';

export default function FragrancePDP({
  product,
  allProducts = [],
  currency = 'COP',
  onBack,
  onAddToCart,
  onBuyNow,
  onOpenProductDetail
}) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes?.[1] || product.sizes?.[0] || '100ml');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  // Imágenes de la galería
  const galleryImages = [
    product.image,
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=600&auto=format&fit=crop&q=80'
  ];

  const suggested = allProducts.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div style={{ backgroundColor: '#FAF8F5', minHeight: '100vh', padding: '24px 16px 80px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        {/* Botón Volver & Breadcrumbs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
          <button
            type="button"
            onClick={onBack}
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(0, 0, 0, 0.1)',
              borderRadius: '999px',
              padding: '8px 16px',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: '#121417',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)'
            }}
          >
            <ArrowLeft size={16} />
            <span>Volver al Catálogo</span>
          </button>

          <span style={{ fontSize: '0.78rem', color: '#6B7280' }}>
            Inicio / Perfumes / <strong style={{ color: '#121417' }}>{product.title}</strong>
          </span>
        </div>

        {/* Grilla Principal de PDP: Izquierda Fija + Derecha Detalle */}
        <div 
          className="fragrance-pdp-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.05fr 1fr',
            gap: '48px',
            alignItems: 'start',
            marginBottom: '64px'
          }}
        >
          <style>{`
            @media (max-width: 860px) {
              .fragrance-pdp-grid {
                grid-template-columns: 1fr !important;
                gap: 28px !important;
              }
            }
          `}</style>

          {/* COLUMNA IZQUIERDA: GALERÍA CON PEDESTAL */}
          <div style={{ position: 'sticky', top: '90px' }}>
            <div 
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid rgba(212, 175, 55, 0.25)',
                padding: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '460px',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.04)',
                position: 'relative'
              }}
            >
              <img 
                src={galleryImages[selectedImage] || product.image} 
                alt={product.title} 
                style={{
                  maxHeight: '380px',
                  maxWidth: '100%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 16px 28px rgba(184, 134, 11, 0.22))'
                }}
              />

              {/* Botón Favorito Flotante */}
              <button
                type="button"
                onClick={() => setIsLiked(!isLiked)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(0, 0, 0, 0.1)',
                  borderRadius: '50%',
                  width: '38px',
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: isLiked ? '#EF4444' : '#6B7280',
                  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.06)'
                }}
              >
                <Heart size={18} fill={isLiked ? '#EF4444' : 'none'} />
              </button>
            </div>

            {/* Miniaturas de Galería */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '14px' }}>
              {galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  style={{
                    width: '76px',
                    height: '76px',
                    borderRadius: '10px',
                    backgroundColor: '#FFFFFF',
                    border: selectedImage === idx ? '2px solid #C69238' : '1px solid #E5E7EB',
                    padding: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: selectedImage === idx ? '0 4px 12px rgba(198, 146, 56, 0.2)' : 'none',
                    transition: 'border 0.2s'
                  }}
                >
                  <img src={img} alt="Miniatura" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
              ))}
            </div>
          </div>

          {/* COLUMNA DERECHA: INFORMACIÓN & COMPRA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            
            {/* Badge de Marca & Concentración */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span 
                style={{
                  backgroundColor: '#FAF5EE',
                  border: '1px solid #D9C3A3',
                  color: '#9E7430',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  textTransform: 'uppercase'
                }}
              >
                {product.brand} • {product.concentration || 'EAU DE PARFUM'}
              </span>
            </div>

            {/* Título Principal */}
            <h1 
              style={{
                fontFamily: 'serif',
                fontSize: '2.5rem',
                fontWeight: 800,
                color: '#121417',
                margin: 0,
                lineHeight: 1.15
              }}
            >
              {product.title}
            </h1>

            {/* Rating con Estrellas */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#121417' }}>{product.rating || 4.8}</span>
              <span style={{ fontSize: '0.8rem', color: '#6B7280' }}>({product.reviewsCount || '1.8k'} calificaciones verificadas)</span>
            </div>

            {/* Precios */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px' }}>
              <span style={{ fontSize: '2.1rem', fontWeight: 900, color: '#121417' }}>
                {formatCurrency(product.price, currency)}
              </span>
              {product.comparePrice && (
                <>
                  <span style={{ fontSize: '1.15rem', color: '#9CA3AF', textDecoration: 'line-through' }}>
                    {formatCurrency(product.comparePrice, currency)}
                  </span>
                  <span style={{ backgroundColor: '#FEF2F2', color: '#EF4444', border: '1px solid #FECACA', padding: '3px 8px', borderRadius: '6px', fontSize: '0.74rem', fontWeight: 800 }}>
                    Ahorras {formatCurrency(product.comparePrice - product.price, currency)}
                  </span>
                </>
              )}
            </div>

            {/* Alerta de Escasez */}
            <div 
              style={{
                backgroundColor: '#FFFBEB',
                border: '1px solid #FDE68A',
                borderRadius: '8px',
                padding: '8px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.8rem',
                color: '#B45309',
                fontWeight: 700
              }}
            >
              <Flame size={16} color="#D97706" />
              <span>Solo quedan 3 unidades forjadas con batch code verificado. Alta demanda hoy.</span>
            </div>

            {/* Selector de Tamaño */}
            <div>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#121417', display: 'block', marginBottom: '8px' }}>
                TAMAÑO / PRESENTACIÓN:
              </span>
              <div style={{ display: 'flex', gap: '10px' }}>
                {(product.sizes || ['50ml', '100ml', '150ml']).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    style={{
                      padding: '9px 18px',
                      borderRadius: '8px',
                      border: selectedSize === sz ? '2px solid #C69238' : '1px solid #D1D5DB',
                      backgroundColor: selectedSize === sz ? '#FAF5EE' : '#FFFFFF',
                      color: selectedSize === sz ? '#C69238' : '#374151',
                      fontWeight: selectedSize === sz ? 800 : 600,
                      fontSize: '0.85rem',
                      cursor: 'pointer'
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Pirámide Olfativa */}
            {product.notes && (
              <div 
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  borderRadius: '12px',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                }}
              >
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#121417', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Pirámide Olfativa & Fijación 12h:
                </span>
                <div style={{ fontSize: '0.8rem', color: '#4B5563', lineHeight: 1.5 }}>
                  <div><strong>• Salida:</strong> {product.notes.top}</div>
                  <div><strong>• Corazón:</strong> {product.notes.heart}</div>
                  <div><strong>• Fondo:</strong> {product.notes.base}</div>
                </div>
              </div>
            )}

            {/* Cantidad y Botones de Compra */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                {/* Stepper Cantidad */}
                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid #D1D5DB',
                    borderRadius: '8px',
                    backgroundColor: '#FFFFFF',
                    padding: '4px 10px'
                  }}
                >
                  <button 
                    type="button" 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', fontWeight: 800 }}
                  >
                    -
                  </button>
                  <span style={{ padding: '0 10px', fontWeight: 800, fontSize: '0.9rem' }}>{quantity}</span>
                  <button 
                    type="button" 
                    onClick={() => setQuantity(quantity + 1)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', fontWeight: 800 }}
                  >
                    +
                  </button>
                </div>

                {/* Botón Añadir a la Bolsa */}
                <button
                  type="button"
                  onClick={() => onAddToCart && onAddToCart(product, selectedSize, quantity)}
                  style={{
                    flex: 1,
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #121417',
                    borderRadius: '8px',
                    color: '#121417',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    padding: '12px'
                  }}
                >
                  <ShoppingBag size={18} />
                  <span>Añadir a la Bolsa</span>
                </button>
              </div>

              {/* Botón Dorado Compra 1-Clic */}
              <button
                type="button"
                onClick={() => onBuyNow && onBuyNow(product, selectedSize, quantity)}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #DDA853 0%, #C69238 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#FFFFFF',
                  fontWeight: 900,
                  fontSize: '0.96rem',
                  letterSpacing: '0.04em',
                  padding: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 8px 24px rgba(198, 146, 56, 0.35)',
                  transition: 'transform 0.2s'
                }}
              >
                ⚡ COMPRAR AHORA (ENVÍO ASEGURADO 1-CLIC)
              </button>
            </div>

            {/* Garantías y Métodos de Pago */}
            <div 
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '10px',
                padding: '14px 18px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                marginTop: '10px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.76rem', color: '#4B5563', fontWeight: 700 }}>
                <ShieldCheck size={16} color="#C69238" />
                <span>Batch Code 100% Verificado</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900, fontSize: '0.78rem', color: '#1A1F71' }}>
                <span>VISA</span>
                <span style={{ color: '#EB001B' }}>Mastercard</span>
                <span style={{ color: '#006FCF' }}>AMEX</span>
                <span style={{ color: '#0F2C59' }}>PSE</span>
              </div>
            </div>

          </div>
        </div>

        {/* CARRUSEL DE FRAGANCIAS SUGERIDAS */}
        {suggested.length > 0 && (
          <div style={{ marginTop: '54px' }}>
            <h3 style={{ fontFamily: 'serif', fontSize: '1.8rem', fontWeight: 800, color: '#121417', textAlign: 'center', marginBottom: '28px' }}>
              También te podría encantar
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '20px' }}>
              {suggested.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onOpenProductDetail && onOpenProductDetail(item)}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '12px',
                    border: '1px solid rgba(0, 0, 0, 0.06)',
                    padding: '16px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.03)',
                    textAlign: 'center'
                  }}
                >
                  <img src={item.image} alt={item.title} style={{ height: '140px', objectFit: 'contain', margin: '0 auto 10px' }} />
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#121417' }}>{item.title}</div>
                  <div style={{ fontSize: '1rem', fontWeight: 900, color: '#C69238', marginTop: '4px' }}>{formatCurrency(item.price, currency)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
