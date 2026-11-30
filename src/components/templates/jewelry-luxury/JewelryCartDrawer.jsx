import React from 'react';
import { X, Trash2, ShoppingBag, ShieldCheck, Truck, ArrowRight } from 'lucide-react';
import { formatCurrency } from './defaultJewelryData';

export default function JewelryCartDrawer({
  isOpen,
  onClose,
  items = [],
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  currency = 'COP',
  freeShippingThreshold = 150000
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + (Number(item.price) * (Number(item.quantity) || 1)), 0);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        justifyContent: 'flex-end'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: '440px',
          height: '100%',
          backgroundColor: '#090d16',
          borderLeft: '1.5px solid rgba(212, 175, 55, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.8)',
          color: '#ffffff'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del Joyero */}
        <div 
          style={{
            padding: '20px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} color="#d4af37" />
            <h3 style={{ fontFamily: 'serif', fontSize: '1.25rem', fontWeight: 900, margin: 0, color: '#f3e5ab' }}>
              Tu Joyero de Compra ({items.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Barra de Progreso de Envío Gratis */}
        <div style={{ padding: '16px 20px', backgroundColor: '#0d131f', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', fontWeight: 700, marginBottom: '8px' }}>
            <Truck size={16} color={remainingForFreeShipping === 0 ? '#10b981' : '#d4af37'} />
            <span>
              {remainingForFreeShipping === 0 ? (
                <strong style={{ color: '#10b981' }}>¡Felicidades! Tienes Envío Asegurado Gratis</strong>
              ) : (
                <>Te faltan <strong style={{ color: '#f3e5ab' }}>{formatCurrency(remainingForFreeShipping, currency)}</strong> para Envío Gratis</>
              )}
            </span>
          </div>
          <div style={{ width: '100%', height: '6px', backgroundColor: '#1e293b', borderRadius: '999px', overflow: 'hidden' }}>
            <div 
              style={{
                width: `${freeShippingProgress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #d4af37, #10b981)',
                transition: 'width 0.3s ease'
              }}
            />
          </div>
        </div>

        {/* Lista de Artículos */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#64748b' }}>
              <ShoppingBag size={48} color="#d4af37" style={{ opacity: 0.4, margin: '0 auto 16px' }} />
              <p style={{ fontSize: '1.05rem', color: '#cbd5e1', margin: '0 0 8px' }}>Tu joyero está vacío</p>
              <p style={{ fontSize: '0.85rem', margin: 0 }}>Explora nuestras piezas en oro 18K y relájate comprando con garantía.</p>
            </div>
          ) : (
            items.map((it, idx) => (
              <div 
                key={`${it.id}-${it.selectedSize}-${it.selectedMaterial}-${idx}`}
                style={{
                  display: 'flex',
                  gap: '14px',
                  backgroundColor: '#0d131f',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  borderRadius: '14px',
                  padding: '12px'
                }}
              >
                <img 
                  src={it.image} 
                  alt={it.title}
                  style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '10px', backgroundColor: '#131b2e' }}
                />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ fontFamily: 'serif', fontSize: '0.92rem', fontWeight: 800, margin: '0 0 4px', color: '#ffffff' }}>
                      {it.title}
                    </h4>
                    <span style={{ fontSize: '0.74rem', color: '#94a3b8', display: 'block' }}>
                      {it.selectedSize ? `Talla: ${it.selectedSize}` : ''} {it.selectedMaterial ? `• ${it.selectedMaterial}` : ''}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
                    <span style={{ fontSize: '0.98rem', fontWeight: 900, color: '#f3e5ab' }}>
                      {formatCurrency(it.price, currency)}
                    </span>

                    {/* Controles de Cantidad */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(it, Math.max(1, (it.quantity || 1) - 1))}
                        style={{ width: '24px', height: '24px', borderRadius: '6px', border: '1px solid #334155', background: '#131b2e', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        -
                      </button>
                      <span style={{ fontSize: '0.85rem', fontWeight: 800, minWidth: '18px', textAlign: 'center' }}>
                        {it.quantity || 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(it, (it.quantity || 1) + 1)}
                        style={{ width: '24px', height: '24px', borderRadius: '6px', border: '1px solid #334155', background: '#131b2e', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(it)}
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px', marginLeft: '6px' }}
                        title="Eliminar"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Resumen y Botón de Checkout */}
        {items.length > 0 && (
          <div style={{ padding: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', backgroundColor: '#0d131f' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.88rem', color: '#cbd5e1' }}>
              <span>Subtotal:</span>
              <strong style={{ fontSize: '1.15rem', color: '#f3e5ab' }}>{formatCurrency(subtotal, currency)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '0.82rem', color: '#10b981' }}>
              <span>Envío Asegurado Nacional:</span>
              <span>{remainingForFreeShipping === 0 ? 'GRATIS' : 'Por calcular'}</span>
            </div>

            <button
              type="button"
              onClick={onCheckout}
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
                boxShadow: '0 4px 16px rgba(212, 175, 55, 0.4)'
              }}
            >
              <span>Finalizar Pedido / Pagar Seguro</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
