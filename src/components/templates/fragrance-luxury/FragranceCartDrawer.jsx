import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatCurrency } from './defaultFragranceData';

export default function FragranceCartDrawer({
  isOpen,
  onClose,
  items = [],
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  currency = 'COP',
  freeShippingThreshold = 99000
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const diffToFree = freeShippingThreshold - subtotal;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(18, 20, 23, 0.45)',
        backdropFilter: 'blur(3px)',
        zIndex: 200,
        display: 'flex',
        justifyContent: 'flex-end',
        animation: 'fadeIn 0.2s ease'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          width: '440px',
          maxWidth: '92vw',
          height: '100%',
          backgroundColor: '#FFFFFF',
          boxShadow: '-8px 0 32px rgba(0, 0, 0, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`
          @keyframes slideInRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}</style>

        {/* Encabezado del Drawer */}
        <div 
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid #F3EDE3',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} color="#121417" />
            <h3 style={{ fontFamily: 'serif', fontSize: '1.35rem', fontWeight: 800, color: '#121417', margin: 0 }}>
              Tu Bolsa de Fragancias ({items.reduce((acc, i) => acc + (i.quantity || 1), 0)})
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#6B7280',
              padding: '4px',
              display: 'flex',
              alignItems: 'center'
            }}
            aria-label="Cerrar bolsa"
          >
            <X size={22} />
          </button>
        </div>

        {/* Barra de Envío Gratis */}
        <div 
          style={{
            backgroundColor: '#FAF7F2',
            padding: '14px 24px',
            borderBottom: '1px solid #F3EDE3'
          }}
        >
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: progressPercent >= 100 ? '#10B981' : '#4B5563', marginBottom: '6px' }}>
            {progressPercent >= 100 ? (
              <span>🎉 ¡Felicidades! Tienes <strong>Envío Gratis</strong> en tu pedido.</span>
            ) : (
              <span>Te faltan <strong>{formatCurrency(diffToFree, currency)}</strong> para tener <strong>Envío Gratis</strong>.</span>
            )}
          </div>

          <div style={{ width: '100%', height: '6px', backgroundColor: '#E5E7EB', borderRadius: '999px', overflow: 'hidden' }}>
            <div 
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                backgroundColor: progressPercent >= 100 ? '#10B981' : '#C69238',
                borderRadius: '999px',
                transition: 'width 0.3s ease'
              }}
            />
          </div>
        </div>

        {/* Lista de Fragancias en el Carrito */}
        <div 
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto 0', color: '#9CA3AF' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🧴</div>
              <p style={{ fontSize: '0.94rem', fontWeight: 700, color: '#374151', margin: '0 0 6px' }}>
                Tu bolsa está vacía
              </p>
              <p style={{ fontSize: '0.82rem', margin: 0 }}>
                Explora nuestras fragancias que inspiran y enamoran.
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div 
                key={`${item.id}-${idx}`}
                style={{
                  display: 'flex',
                  gap: '14px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid #F3F4F6'
                }}
              >
                {/* Imagen del Frasco */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '8px',
                    objectFit: 'contain',
                    backgroundColor: '#FAF7F2',
                    padding: '4px'
                  }}
                />

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h4 style={{ fontSize: '0.88rem', fontWeight: 800, color: '#121417', margin: 0 }}>
                        {item.title}
                      </h4>
                      <span style={{ fontSize: '0.74rem', color: '#6B7280' }}>
                        {item.selectedSize || '100ml'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem && onRemoveItem(item)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#9CA3AF',
                        cursor: 'pointer',
                        padding: '2px'
                      }}
                      title="Eliminar"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    {/* Stepper (- 1 +) */}
                    <div 
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '1px solid #E5E7EB',
                        borderRadius: '6px',
                        overflow: 'hidden'
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity && onUpdateQuantity(item, Math.max(1, (item.quantity || 1) - 1))}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: '4px 8px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, padding: '0 6px' }}>
                        {item.quantity || 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity && onUpdateQuantity(item, (item.quantity || 1) + 1)}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: '4px 8px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <span style={{ fontSize: '0.94rem', fontWeight: 900, color: '#121417' }}>
                      {formatCurrency(item.price * (item.quantity || 1), currency)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer del Carrito con Subtotal y Botón Checkout */}
        {items.length > 0 && (
          <div 
            style={{
              padding: '20px 24px',
              borderTop: '1px solid #F3EDE3',
              backgroundColor: '#FAF7F2'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span style={{ fontSize: '0.94rem', color: '#4B5563', fontWeight: 600 }}>Subtotal:</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#121417' }}>
                {formatCurrency(subtotal, currency)}
              </span>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              style={{
                width: '100%',
                backgroundColor: '#121417',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '999px',
                padding: '14px',
                fontSize: '0.92rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.18)',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#C69238'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#121417'}
            >
              <span>Finalizar Pedido Seguro</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
