import React from 'react';
import { formatCurrency } from './defaultJewelryData';

export default function JewelryCatalog({
  products = [],
  currency = 'COP',
  onOpenProductDetail,
  onAddToCart
}) {
  const defaultDisplay = [
    {
      id: "anillo-solitario-real",
      title: "Anillo Solitario Real",
      price: 189000,
      purity: "Oro 18K",
      image: "/assets/jewelry/product-ring1.jpg",
      sizes: ["5", "6", "7", "8", "9", "10"],
      materials: ["Oro Amarillo 18K", "Oro Blanco 18K", "Oro Rosado 18K"]
    },
    {
      id: "anillo-halo-diamante",
      title: "Anillo Halo Diamante",
      price: 249000,
      purity: "Oro 18K",
      image: "/assets/jewelry/product-ring2.jpg",
      sizes: ["5", "6", "7", "8", "9", "10"],
      materials: ["Oro Amarillo 18K", "Oro Blanco 18K", "Oro Rosado 18K"]
    },
    {
      id: "anillo-esmeralda",
      title: "Anillo Esmeralda",
      price: 319000,
      purity: "Oro 18K",
      image: "/assets/jewelry/product-ring3.jpg",
      sizes: ["6", "7", "8", "9"],
      materials: ["Oro Amarillo 18K", "Oro Blanco 18K"]
    },
    {
      id: "anillo-pave-doble",
      title: "Anillo Pavé Doble",
      price: 279000,
      purity: "Oro 18K",
      image: "/assets/jewelry/product-ring4.jpg",
      sizes: ["5", "6", "7", "8", "9", "10"],
      materials: ["Oro Amarillo 18K", "Oro Blanco 18K", "Oro Rosado 18K"]
    }
  ];

  const items = (products && products.length >= 4) ? products.slice(0, 4) : defaultDisplay;

  return (
    <section 
      style={{
        backgroundColor: '#05070c',
        padding: '24px 16px 54px'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Título de la Sección */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 
            style={{
              fontFamily: 'serif',
              fontSize: '1.75rem',
              fontWeight: 900,
              color: '#ffffff',
              margin: 0,
              letterSpacing: '0.06em'
            }}
          >
            LOS MÁS VENDIDOS
          </h2>
        </div>

        {/* Cuadrícula de 4 Productos Exacta del Mockup */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '18px'
          }}
        >
          {items.map((prod) => (
            <div
              key={prod.id}
              style={{
                backgroundColor: '#070a10',
                border: '1px solid rgba(212, 175, 55, 0.45)',
                borderRadius: '8px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              {/* Badge Superior */}
              <div style={{ marginBottom: '8px' }}>
                <span 
                  style={{
                    backgroundColor: '#D4AF37',
                    color: '#090d16',
                    fontSize: '0.62rem',
                    fontWeight: 900,
                    padding: '2px 8px',
                    borderRadius: '4px',
                    display: 'inline-block'
                  }}
                >
                  {prod.purity || 'Oro 18K'}
                </span>
              </div>

              {/* Imagen del Producto en Fondo Negro */}
              <div 
                onClick={() => onOpenProductDetail && onOpenProductDetail(prod)}
                style={{
                  width: '100%',
                  height: '140px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  overflow: 'hidden'
                }}
              >
                <img 
                  src={prod.image} 
                  alt={prod.title}
                  style={{ width: '90%', height: '90%', objectFit: 'contain' }}
                />
              </div>

              {/* Título y Precio */}
              <div style={{ textAlign: 'center', marginTop: '12px', marginBottom: '14px' }}>
                <h3 
                  onClick={() => onOpenProductDetail && onOpenProductDetail(prod)}
                  style={{
                    fontFamily: 'serif',
                    fontSize: '0.98rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    margin: '0 0 6px',
                    cursor: 'pointer'
                  }}
                >
                  {prod.title}
                </h3>
                <span style={{ fontSize: '1.05rem', fontWeight: 900, color: '#f3e5ab' }}>
                  {formatCurrency(prod.price, currency)}
                </span>
              </div>

              {/* Botón Añadir al Joyero */}
              <button
                type="button"
                onClick={() => onAddToCart && onAddToCart(prod, prod.sizes?.[0] || '7', prod.materials?.[0] || 'Oro Amarillo 18K')}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  backgroundColor: '#D4AF37',
                  color: '#090d16',
                  borderRadius: '4px',
                  border: 'none',
                  fontWeight: 900,
                  fontSize: '0.8rem',
                  letterSpacing: '0.04em',
                  cursor: 'pointer'
                }}
              >
                Añadir al Joyero
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
