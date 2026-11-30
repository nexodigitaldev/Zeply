import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { formatCurrency } from './defaultJewelryData';

export default function JewelryProductCard({
  product,
  currency = 'COP',
  isMobile = false,
  onOpenDetail,
  onAddToCart,
  buttonText = 'Añadir al Joyero',
  showQuickAdd = false
}) {
  if (!product) return null;

  return (
    <div
      style={{
        backgroundColor: '#070a10',
        border: '1px solid rgba(212, 175, 55, 0.45)',
        borderRadius: isMobile ? '8px' : '12px',
        padding: isMobile ? '10px 8px' : '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
        minWidth: 0,
        maxWidth: '100%',
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
    >
      {/* Badges superiores */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: isMobile ? '4px' : '8px' }}>
        <span 
          style={{
            border: '1px solid #d4af37',
            color: '#d4af37',
            fontSize: isMobile ? '0.56rem' : '0.64rem',
            fontWeight: 800,
            padding: isMobile ? '2px 4px' : '2px 6px',
            borderRadius: '4px'
          }}
        >
          {product.purity ? product.purity.slice(0, 10) : 'Oro 18K'}
        </span>

        {product.discount && (
          <span 
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid #ef4444',
              color: '#f87171',
              fontSize: isMobile ? '0.56rem' : '0.64rem',
              fontWeight: 900,
              padding: isMobile ? '2px 4px' : '2px 6px',
              borderRadius: '4px'
            }}
          >
            {product.discount}
          </span>
        )}
      </div>

      {/* Imagen del Producto Nítida */}
      <div 
        onClick={() => onOpenDetail && onOpenDetail(product)}
        style={{
          width: '100%',
          height: isMobile ? '135px' : '190px',
          margin: isMobile ? '4px 0' : '8px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          borderRadius: '8px',
          overflow: 'hidden',
          backgroundColor: '#05070c'
        }}
      >
        <img 
          src={product.image} 
          alt={product.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>

      {/* Título y Precio */}
      <div style={{ textAlign: 'center', marginBottom: isMobile ? '8px' : '12px', minWidth: 0 }}>
        <h3 
          onClick={() => onOpenDetail && onOpenDetail(product)}
          style={{
            fontSize: isMobile ? '0.78rem' : '0.96rem',
            fontWeight: 700,
            color: '#ffffff',
            margin: '0 0 4px',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
          title={product.title}
        >
          {product.title}
        </h3>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: isMobile ? '0.94rem' : '1.18rem', fontWeight: 900, color: '#f3e5ab' }}>
            {formatCurrency(product.price, currency)}
          </span>
          {product.comparePrice && !isMobile && (
            <span style={{ fontSize: '0.85rem', color: '#64748b', textDecoration: 'line-through' }}>
              {formatCurrency(product.comparePrice, currency)}
            </span>
          )}
        </div>
      </div>

      {/* Botones de Acción */}
      <div style={{ display: 'flex', gap: '6px' }}>
        <button
          type="button"
          onClick={() => {
            if (buttonText === 'Ver Pieza') {
              onOpenDetail && onOpenDetail(product);
            } else {
              onAddToCart && onAddToCart(product, product.sizes?.[0] || '7', product.materials?.[0] || 'Oro Amarillo 18K', 1);
            }
          }}
          style={{
            flex: 1,
            padding: isMobile ? '8px 4px' : '11px',
            backgroundColor: '#d4af37',
            border: 'none',
            borderRadius: '6px',
            color: '#090d16',
            fontWeight: 900,
            fontSize: isMobile ? '0.72rem' : '0.84rem',
            letterSpacing: '0.03em',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(212, 175, 55, 0.3)',
            whiteSpace: 'nowrap',
            boxSizing: 'border-box'
          }}
        >
          {buttonText}
        </button>

        {showQuickAdd && !isMobile && (
          <button
            type="button"
            onClick={() => onAddToCart && onAddToCart(product, product.sizes?.[0] || '7', product.materials?.[0] || 'Oro Amarillo 18K', 1)}
            style={{
              padding: '11px',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(212, 175, 55, 0.5)',
              borderRadius: '6px',
              color: '#d4af37',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title="Añadir directo al joyero"
          >
            <ShoppingBag size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
