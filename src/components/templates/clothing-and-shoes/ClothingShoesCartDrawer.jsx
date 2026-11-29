import React from 'react';
import { X, Trash2, Plus, Minus, Zap, Truck, ShoppingBag } from 'lucide-react';
import { formatCurrency } from './defaultClothingShoesData';

export default function ClothingShoesCartDrawer({
  isOpen,
  onClose,
  items,
  currency = 'COP',
  primaryColor = '#0f172a',
  customFreeShippingThreshold = null,
  onUpdateQty,
  onRemoveItem,
  onCheckoutShopify
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = customFreeShippingThreshold !== null && customFreeShippingThreshold > 0
    ? Number(customFreeShippingThreshold)
    : (currency === 'COP' ? 150000 : currency === 'MXN' ? 999 : 60);
  const shippingCost = currency === 'COP' ? 12000 : currency === 'MXN' ? 120 : 5;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        justifyContent: 'flex-end'
      }}
    >
      <div 
        style={{
          backgroundColor: '#ffffff',
          height: '100%',
          maxWidth: '460px',
          width: '100%',
          padding: '24px',
          boxShadow: '-8px 0 35px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden'
        }}
      >
        
        {/* Cabecera del Carrito */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a' }}>
                <ShoppingBag size={18} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                Tu Bolsa de Compra
              </h3>
              <span style={{ backgroundColor: '#0f172a', color: '#ffffff', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', borderRadius: '999px' }}>
                {items.reduce((acc, it) => acc + it.quantity, 0)}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#f1f5f9',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#64748b',
                cursor: 'pointer'
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Barra de Envío Gratis Dinámica */}
          <div 
            style={{
              marginTop: '16px',
              padding: '14px',
              borderRadius: '16px',
              backgroundColor: '#ecfdf5',
              border: '1px solid #a7f3d0',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 800, color: '#065f46' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Truck size={15} color="#059669" />
                <span>
                  {isFreeShipping 
                    ? '¡Felicidades! Tienes Envío Gratis asegurado' 
                    : `Agrega ${formatCurrency(remainingForFreeShipping, currency)} más para Envío Gratis`}
                </span>
              </div>
              <span>{Math.round(freeShippingProgress)}%</span>
            </div>

            <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(5, 150, 105, 0.2)', borderRadius: '999px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  backgroundColor: '#059669',
                  borderRadius: '999px',
                  width: `${freeShippingProgress}%`,
                  transition: 'width 0.3s'
                }}
              />
            </div>
          </div>

          {/* Lista de Productos */}
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '46vh', overflowY: 'auto', paddingRight: '4px' }}>
            {items.length > 0 ? (
              items.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center',
                    padding: '12px',
                    borderRadius: '16px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '12px', backgroundColor: '#ffffff', border: '1px solid #cbd5e1' }}
                  />

                  <div style={{ flex: 1, fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    <h5 style={{ fontWeight: 800, color: '#0b1528', margin: 0, lineHeight: 1.2 }}>
                      {item.title}
                    </h5>
                    <p style={{ color: '#64748b', fontSize: '0.74rem', margin: 0 }}>
                      Talla: <strong style={{ color: '#0f172a' }}>{item.selectedSize}</strong> | Color: <strong style={{ color: '#0f172a' }}>{item.selectedColor}</strong>
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '4px' }}>
                      <span style={{ fontWeight: 900, fontSize: '0.92rem', color: '#0f172a' }}>
                        {formatCurrency(item.price * item.quantity, currency)}
                      </span>

                      {/* Control de Cantidad */}
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff', overflow: 'hidden' }}>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item, item.quantity - 1)}
                          style={{ padding: '3px 8px', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 900 }}
                        >
                          <Minus size={11} />
                        </button>
                        <span style={{ padding: '0 6px', fontWeight: 900, fontSize: '0.8rem' }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item, item.quantity + 1)}
                          style={{ padding: '3px 8px', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 900 }}
                        >
                          <Plus size={11} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item)}
                        style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
                        title="Eliminar de la bolsa"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8', fontSize: '0.84rem' }}>
                Tu bolsa de compras está vacía.
              </div>
            )}
          </div>
        </div>

        {/* Resumen y Checkout con Shopify */}
        <div style={{ paddingTop: '16px', borderTop: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.82rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
              <span>Subtotal:</span>
              <span style={{ fontWeight: 800, color: '#0f172a' }}>{formatCurrency(subtotal, currency)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669', fontWeight: 800 }}>
              <span>Envío Nacional:</span>
              <span>{isFreeShipping ? 'GRATIS' : formatCurrency(shippingCost, currency)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 900, color: '#0f172a', paddingTop: '8px', borderTop: '1px solid #e2e8f0' }}>
              <span>Total Estimado:</span>
              <span>{formatCurrency(subtotal + (isFreeShipping ? 0 : shippingCost), currency)}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => onCheckoutShopify(items)}
            style={{
              width: '100%',
              padding: '16px',
              backgroundColor: items.length > 0 ? primaryColor : '#cbd5e1',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '0.92rem',
              borderRadius: '14px',
              border: 'none',
              cursor: items.length > 0 ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: items.length > 0 ? `0 10px 25px ${primaryColor}40` : 'none',
              transition: 'background-color 0.2s, transform 0.2s'
            }}
          >
            <Zap size={18} className="fill-white" />
            <span>Finalizar Pedido / Pagar Seguro →</span>
          </button>

          <p style={{ fontSize: '0.7rem', textAlign: 'center', color: '#94a3b8', margin: 0 }}>
            Transacción 100% segura y encriptada • Pagos directos y Contra Entrega.
          </p>
        </div>

      </div>
    </div>
  );
}
