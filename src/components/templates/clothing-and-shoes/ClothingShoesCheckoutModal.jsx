import React, { useState } from 'react';
import { X, Check, Truck, MessageCircle, ChevronLeft, ArrowRight, ShieldCheck, MapPin, User, Phone, Home } from 'lucide-react';
import { formatCurrency } from './defaultClothingShoesData';

export default function ClothingShoesCheckoutModal({
  isOpen,
  onClose,
  items = [],
  currency = 'COP',
  primaryColor = '#0f172a',
  store = null,
  freeShippingThreshold = 150000,
  onOrderSuccess = null
}) {
  const [step, setStep] = useState(1); // 1: Datos de Entrega | 2: Método de Pago & Confirmación | 3: Éxito
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    city: 'Bogotá',
    barrio: '',
    address: '',
    notes: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('contra_entrega'); // 'contra_entrega' | 'anticipado_whatsapp'
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, it) => acc + it.price * it.quantity, 0);
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingCost = isFreeShipping ? 0 : 12000;
  const grandTotal = subtotal + shippingCost;

  const storePhone = store?.whatsapp || store?.phone || '573000000000';
  const cleanPhone = storePhone.replace(/\D/g, '');

  const handleNextStep = (e) => {
    e.preventDefault();
    if (!customer.name.trim() || !customer.phone.trim() || !customer.address.trim() || !customer.barrio.trim()) {
      alert('Por favor completa todos los campos requeridos (*)');
      return;
    }
    setStep(2);
  };

  const handleConfirmOrder = () => {
    setIsSubmitting(true);
    const orderNumber = `ZEP-${Math.floor(100000 + Math.random() * 900000)}`;

    const itemsSummary = items
      .map((it) => `• ${it.quantity}x ${it.title} | Talla: ${it.selectedSize || 'N/A'} | Color: ${it.selectedColor || 'N/A'} ($${(it.price * it.quantity).toLocaleString('es-CO')})`)
      .join('\n');

    const paymentText = paymentMethod === 'contra_entrega'
      ? '🚚 Pago Contra Entrega (Pagas en efectivo al recibir)'
      : '💬 Pago Anticipado (Nequi / Bre-B / Bancolombia / Tarjeta)';

    const whatsappMessage = `🛍️ *¡NUEVO PEDIDO CONFIRMADO!*
*Orden:* #${orderNumber}
*Tienda:* ${store?.name || 'Urban Kicks & Wear'}

👤 *DATOS DEL CLIENTE:*
• *Nombre:* ${customer.name}
• *WhatsApp:* ${customer.phone}

📍 *DIRECCIÓN DE ENTREGA:*
• *Ciudad:* ${customer.city}
• *Barrio:* ${customer.barrio}
• *Dirección:* ${customer.address}
${customer.notes ? `• *Notas:* ${customer.notes}\n` : ''}
📦 *RESUMEN DE PRODUCTOS:*
${itemsSummary}

💳 *MÉTODO DE PAGO SELECCIONADO:*
${paymentText}

💰 *TOTAL A PAGAR:*
• Subtotal: $${subtotal.toLocaleString('es-CO')} COP
• Envío: ${isFreeShipping ? 'GRATIS' : `$${shippingCost.toLocaleString('es-CO')} COP`}
• *TOTAL FINAL: $${grandTotal.toLocaleString('es-CO')} COP*

Quedo atento(a) para la confirmación del despacho. ¡Muchas gracias!`;

    // Guardar en el historial de pedidos de la tienda
    try {
      const storedOrders = localStorage.getItem(`zeply_orders_${store?.slug || 'demo'}`);
      const ordersList = storedOrders ? JSON.parse(storedOrders) : [];
      const newOrder = {
        id: orderNumber,
        order_number: orderNumber,
        client_name: customer.name,
        client_phone: customer.phone,
        city: customer.city,
        barrio: customer.barrio,
        address: customer.address,
        notes: customer.notes,
        items,
        subtotal,
        shipping: shippingCost,
        total: grandTotal,
        payment_method: paymentMethod,
        status: 'pending',
        created_at: new Date().toISOString()
      };
      ordersList.unshift(newOrder);
      localStorage.setItem(`zeply_orders_${store?.slug || 'demo'}`, JSON.stringify(ordersList));
    } catch (err) {
      console.warn('Error saving order locally', err);
    }

    if (onOrderSuccess) {
      onOrderSuccess({ orderNumber, grandTotal, items });
    }

    // Abrir WhatsApp con el mensaje estructurado
    const encoded = encodeURIComponent(whatsappMessage);
    const targetUrl = `https://wa.me/${cleanPhone.startsWith('57') ? cleanPhone : '57' + cleanPhone}?text=${encoded}`;
    
    setStep(3);
    setIsSubmitting(false);

    window.open(targetUrl, '_blank');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999999,
        backgroundColor: 'rgba(9, 13, 22, 0.75)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '540px',
          maxHeight: '92vh',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid #e2e8f0'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del Modal */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#f8fafc'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', color: primaryColor }}>
                Paso {step} de 2 • Finalizar Compra
              </span>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', margin: '2px 0 0' }}>
              {step === 1 && 'Datos de Entrega y Despacho'}
              {step === 2 && 'Método de Pago y Confirmación'}
              {step === 3 && '¡Pedido Generado con Éxito!'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#64748b',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: '50%',
              display: 'flex'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Contenido Dinámico según el Paso */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
          {step === 1 && (
            <form onSubmit={handleNextStep} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '6px' }}>
                  Nombre Completo *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Carolina Restrepo"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      color: '#0f172a',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '6px' }}>
                  Número de WhatsApp * (Para confirmar el envío)
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Ej: 312 456 7890"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: '#0f172a',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '6px' }}>
                    Ciudad de Destino *
                  </label>
                  <select
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: '#0f172a',
                      backgroundColor: '#ffffff',
                      boxSizing: 'border-box'
                    }}
                  >
                    <option value="Bogotá">Bogotá D.C.</option>
                    <option value="Medellín">Medellín</option>
                    <option value="Cali">Cali</option>
                    <option value="Barranquilla">Barranquilla</option>
                    <option value="Bucaramanga">Bucaramanga</option>
                    <option value="Cartagena">Cartagena</option>
                    <option value="Pereira">Pereira</option>
                    <option value="Manizales">Manizales</option>
                    <option value="Cúcuta">Cúcuta</option>
                    <option value="Santa Marta">Santa Marta</option>
                    <option value="Otra Ciudad">Otra Ciudad de Colombia</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '6px' }}>
                    Barrio / Sector *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: El Poblado / Chapinero"
                    value={customer.barrio}
                    onChange={(e) => setCustomer({ ...customer, barrio: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      border: '1.5px solid #cbd5e1',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      color: '#0f172a',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '6px' }}>
                  Dirección de Entrega Exacta *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Calle 127 # 15-45 Apto 302 / Conjunto Residencial"
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: '#0f172a',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#334155', marginBottom: '6px' }}>
                  Notas u Observaciones (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ej: Dejar en portería si no estoy / Timbre 302"
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.82rem',
                    color: '#0f172a',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  marginTop: '10px',
                  width: '100%',
                  padding: '15px',
                  borderRadius: '14px',
                  backgroundColor: primaryColor,
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.94rem',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: `0 8px 24px ${primaryColor}40`
                }}
              >
                <span>Continuar al Método de Pago</span>
                <ArrowRight size={18} />
              </button>
            </form>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <button
                type="button"
                onClick={() => setStep(1)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#64748b',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: 0
                }}
              >
                <ChevronLeft size={16} />
                <span>Volver a editar datos de entrega</span>
              </button>

              {/* Selector de Método de Pago */}
              <div>
                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a', display: 'block', marginBottom: '10px' }}>
                  Selecciona cómo deseas pagar:
                </span>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {/* Opción 1: Pago Contra Entrega */}
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      padding: '16px',
                      borderRadius: '16px',
                      border: paymentMethod === 'contra_entrega' ? '2px solid #059669' : '1.5px solid #e2e8f0',
                      backgroundColor: paymentMethod === 'contra_entrega' ? '#ecfdf5' : '#ffffff',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <input
                      type="radio"
                      name="payment_method"
                      value="contra_entrega"
                      checked={paymentMethod === 'contra_entrega'}
                      onChange={() => setPaymentMethod('contra_entrega')}
                      style={{ marginTop: '3px', accentColor: '#059669' }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontWeight: 900, fontSize: '0.92rem', color: '#065f46' }}>
                          🚚 Pago Contra Entrega
                        </span>
                        <span style={{ fontSize: '0.65rem', fontWeight: 900, backgroundColor: '#059669', color: '#ffffff', padding: '2px 6px', borderRadius: '4px' }}>
                          RECOMENDADO
                        </span>
                      </div>
                      <p style={{ margin: '3px 0 0', fontSize: '0.78rem', color: '#047857', lineHeight: 1.4 }}>
                        Pagas en efectivo directamente al mensajero cuando recibas tu pedido en tu casa o trabajo.
                      </p>
                    </div>
                  </label>

                  {/* Opción 2: Pago Anticipado por WhatsApp */}
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      padding: '16px',
                      borderRadius: '16px',
                      border: paymentMethod === 'anticipado_whatsapp' ? '2px solid #2563eb' : '1.5px solid #e2e8f0',
                      backgroundColor: paymentMethod === 'anticipado_whatsapp' ? '#eff6ff' : '#ffffff',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <input
                      type="radio"
                      name="payment_method"
                      value="anticipado_whatsapp"
                      checked={paymentMethod === 'anticipado_whatsapp'}
                      onChange={() => setPaymentMethod('anticipado_whatsapp')}
                      style={{ marginTop: '3px', accentColor: '#2563eb' }}
                    />
                    <div style={{ flex: 1 }}>
                      <span style={{ fontWeight: 900, fontSize: '0.92rem', color: '#1e40af' }}>
                        💬 Pago Anticipado (Nequi, Bre-B, Bancolombia, Tarjeta)
                      </span>
                      <p style={{ margin: '3px 0 0', fontSize: '0.78rem', color: '#1d4ed8', lineHeight: 1.4 }}>
                        Transfiere antes del despacho y envía el comprobante por WhatsApp para despacho prioritario.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Resumen Final de Compra */}
              <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 900, textTransform: 'uppercase', color: '#64748b', display: 'block', marginBottom: '8px' }}>
                  Resumen de tu Pedido:
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.82rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                    <span>Destino:</span>
                    <strong style={{ color: '#0f172a' }}>{customer.city} ({customer.barrio})</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                    <span>Subtotal ({items.length} productos):</span>
                    <strong style={{ color: '#0f172a' }}>{formatCurrency(subtotal, currency)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: isFreeShipping ? '#059669' : '#475569', fontWeight: 800 }}>
                    <span>Envío Nacional:</span>
                    <span>{isFreeShipping ? 'GRATIS' : formatCurrency(shippingCost, currency)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', paddingTop: '8px', borderTop: '1px solid #e2e8f0' }}>
                    <span>Total a Pagar:</span>
                    <span>{formatCurrency(grandTotal, currency)}</span>
                  </div>
                </div>
              </div>

              {/* Botón de Confirmación Oficial */}
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmOrder}
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '16px',
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.96rem',
                  border: 'none',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 8px 24px rgba(22, 163, 74, 0.35)',
                  transition: 'transform 0.2s'
                }}
              >
                <MessageCircle size={20} />
                <span>Confirmar Pedido y Abrir WhatsApp →</span>
              </button>
            </div>
          )}

          {step === 3 && (
            <div style={{ padding: '24px 0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Check size={36} />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                ¡Tu Pedido ha Sido Generado!
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b', maxWidth: '360px', margin: 0, lineHeight: 1.5 }}>
                Hemos abierto WhatsApp para que envíes los datos directamente a <strong>{store?.name || 'la tienda'}</strong>. En breve te confirmarán el despacho.
              </p>
              <button
                type="button"
                onClick={onClose}
                style={{
                  marginTop: '12px',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  backgroundColor: primaryColor,
                  color: '#ffffff',
                  border: 'none',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                Cerrar y Seguir Comprando
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
