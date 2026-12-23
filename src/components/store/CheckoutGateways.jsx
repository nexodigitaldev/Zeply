import React, { useEffect, useState } from 'react';
import { fetchAvailableGateways, GATEWAY_PROVIDERS } from '../../lib/gateways';

// Botones de pago en línea del checkout de la tienda.
// Solo aparecen las pasarelas conectadas y activas de esa tienda;
// las de pruebas van rotuladas y no son ventas reales.
export default function CheckoutGateways({ store, cart, customerInfo, shippingCop, discountCop, primaryColor }) {
  const [available, setAvailable] = useState([]);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (store?.slug) fetchAvailableGateways(store.slug).then(setAvailable);
  }, [store?.slug]);

  if (!available.length) return null;

  const pay = async (providerId) => {
    if (!customerInfo?.name || !customerInfo?.phone) {
      setError('Completa tu nombre y WhatsApp para pagar en línea.');
      return;
    }
    setBusy(providerId);
    setError('');
    try {
      const res = await fetch('/api/gateways/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: store.slug,
          provider: providerId,
          items: cart.map((i) => ({ name: i.product?.name, quantity: i.quantity, unitPrice: i.unitPrice })),
          customer: customerInfo,
          shippingCop,
          discountCop,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.message || 'No se pudo iniciar el pago. Pide por WhatsApp.');
        setBusy('');
        return;
      }
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
        return;
      }
      if (data.bold) {
        // Botón de pagos Bold: script oficial con firma de integridad del servidor.
        const script = document.createElement('script');
        script.src = 'https://checkout.bold.co/library/boldPaymentButton.js';
        script.setAttribute('data-bold-button', '');
        script.setAttribute('data-api-key', data.bold.apiKey);
        script.setAttribute('data-amount', String(data.bold.amount));
        script.setAttribute('data-currency', data.bold.currency);
        script.setAttribute('data-order-id', data.bold.orderId);
        script.setAttribute('data-integrity-signature', data.bold.integritySignature);
        script.setAttribute('data-redirection-url', data.bold.redirectionUrl);
        script.setAttribute('data-description', data.bold.description);
        script.setAttribute('data-render-mode', 'embedded');
        const holder = document.getElementById('zeply-bold-button');
        if (holder) {
          holder.innerHTML = '';
          holder.appendChild(script);
          setBusy('');
          return;
        }
      }
      setError('No se pudo abrir la pasarela. Pide por WhatsApp.');
      setBusy('');
    } catch {
      setError('No se pudo iniciar el pago. Revisa tu conexión o pide por WhatsApp.');
      setBusy('');
    }
  };

  return (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#334155', marginBottom: '8px', textAlign: 'center' }}>
        Pagar en línea ahora
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {available.map(({ provider: providerId, environment }) => {
          const provider = GATEWAY_PROVIDERS.find((p) => p.id === providerId);
          if (!provider) return null;
          return (
            <button
              key={providerId}
              type="button"
              disabled={Boolean(busy)}
              onClick={() => pay(providerId)}
              style={{
                width: '100%', padding: '11px 14px', borderRadius: '12px',
                border: `1.5px solid ${primaryColor}`, backgroundColor: '#ffffff',
                color: '#0b1528', fontWeight: 900, fontSize: '0.9rem',
                cursor: busy ? 'wait' : 'pointer', opacity: busy && busy !== providerId ? 0.6 : 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
              }}
            >
              <img src={provider.logo} alt={provider.name} style={{ height: `${Math.round(20 * (provider.logoHeight || 24) / 24)}px`, maxWidth: '115px', objectFit: 'contain' }} />
              <span>{busy === providerId ? 'Abriendo pasarela...' : `Pagar con ${provider.name}`}</span>
              {environment === 'sandbox' && (
                <span style={{ backgroundColor: '#fef3c7', color: '#b45309', fontSize: '0.68rem', fontWeight: 900, padding: '2px 8px', borderRadius: '999px' }}>
                  PRUEBA
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div id="zeply-bold-button" style={{ marginTop: '8px', display: 'flex', justifyContent: 'center' }} />
      {available.some((g) => g.environment === 'sandbox') && (
        <p style={{ fontSize: '0.74rem', color: '#b45309', textAlign: 'center', margin: '8px 0 0', lineHeight: 1.45 }}>
          Las pasarelas marcadas PRUEBA son simuladas: no se cobra dinero real.
        </p>
      )}
      {error && (
        <p style={{ fontSize: '0.8rem', color: '#b91c1c', textAlign: 'center', margin: '8px 0 0', lineHeight: 1.45 }}>
          {error}
        </p>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '14px 0 2px', color: '#94a3b8', fontSize: '0.74rem', fontWeight: 800 }}>
        <span style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }} />
        o pide por WhatsApp
        <span style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }} />
      </div>
    </div>
  );
}
