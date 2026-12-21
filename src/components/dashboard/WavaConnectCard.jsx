import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Link2 } from 'lucide-react';
import { fetchWavaStoreForTenant, requestWavaConnectUrl } from '../../lib/wavaPartner';

export default function WavaConnectCard({ store, primaryColor = '#0050f0', showToast, platformEnabled = true }) {
  const [wavaStore, setWavaStore] = useState(null);
  const [pendingMessage, setPendingMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    fetchWavaStoreForTenant(store?.id).then(({ store: ws }) => {
      if (alive) setWavaStore(ws);
    });
    return () => { alive = false; };
  }, [store?.id]);

  const connected = wavaStore?.status === 'CONNECTED';
  const paused = wavaStore?.status === 'PAUSED';

  const handleConnect = async () => {
    setBusy(true);
    setPendingMessage('');
    const res = await requestWavaConnectUrl(store?.id);
    setBusy(false);
    if (res.ok) {
      window.open(res.url, '_blank', 'noopener');
      showToast?.('Completa tu registro en Wava y tu tienda quedará conectada automáticamente.');
    } else {
      setPendingMessage(res.message);
    }
  };

  return (
    <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', marginBottom: '32px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px', marginBottom: '10px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
          Pasarela de pagos
        </h3>
        <img src="/pagos/wava.svg" alt="Wava" style={{ height: '24px' }} />
        <img src="/pagos/nequi.svg" alt="Nequi" style={{ height: '20px' }} />
        <img src="/pagos/bre-b.svg" alt="Bre-B" style={{ height: '20px' }} />
        {connected && (
          <span style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '6px' }}>
            Conectada
          </span>
        )}
        {paused && (
          <span style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: '#f1f5f9', color: '#475569', padding: '3px 8px', borderRadius: '6px' }}>
            Pausada por Zeply
          </span>
        )}
      </div>

      {!platformEnabled && (
        <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '12px 14px', display: 'flex', gap: '9px', color: '#991b1b', fontSize: '0.86rem', marginBottom: '16px', maxWidth: '700px' }}>
          <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>
            <strong>Esta pasarela está deshabilitada por Zeply por ahora.</strong>{' '}
            {connected
              ? 'Tu conexión se conserva, pero tu tienda no puede cobrar con Wava hasta que Zeply la rehabilite.'
              : 'No puedes conectarla por ahora. Tu tienda sigue vendiendo por WhatsApp y con las demás pasarelas habilitadas.'}
          </span>
        </div>
      )}

      <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '0 0 18px', maxWidth: '700px', lineHeight: 1.55 }}>
        Conecta tu propia cuenta de Wava para cobrar a tus clientes por <strong>Nequi</strong> y{' '}
        <strong>Bre-B</strong> directo a tu cuenta, sin pegar credenciales: solo completas el registro
        en Wava y tu tienda queda vinculada automáticamente.
      </p>

      {!platformEnabled ? null : connected ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#15803d', fontWeight: 800, fontSize: '0.9rem' }}>
          <CheckCircle2 size={18} />
          Tu tienda ya cobra por Nequi y Bre-B con Wava
          {wavaStore.connected_at
            ? ` desde el ${new Date(wavaStore.connected_at).toLocaleDateString('es-CO')}`
            : ''}.
        </div>
      ) : (
        <button
          type="button"
          onClick={handleConnect}
          disabled={busy}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '12px 24px', borderRadius: '12px', border: 'none',
            background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)',
            color: '#ffffff', fontWeight: 800, fontSize: '0.92rem',
            cursor: busy ? 'wait' : 'pointer', opacity: busy ? 0.7 : 1,
            boxShadow: '0 4px 14px rgba(0, 80, 240, 0.28)',
          }}
        >
          <Link2 size={17} />
          {busy ? 'Verificando...' : 'Conectar con Wava'}
        </button>
      )}

      {pendingMessage && (
        <div style={{ marginTop: '16px', backgroundColor: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '12px', padding: '14px 16px', display: 'flex', gap: '10px', color: '#92400e', fontSize: '0.86rem', maxWidth: '700px' }}>
          <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>{pendingMessage}</span>
        </div>
      )}
    </div>
  );
}
