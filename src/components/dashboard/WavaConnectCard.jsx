import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Link2, Lock } from 'lucide-react';
import { fetchWavaStoreForTenant, requestWavaConnectUrl } from '../../lib/wavaPartner';

// Wava partner está en espera de aprobación: se rotula "En activación" y
// nunca se anuncia cobro real por Nequi/Bre-B hasta que Wava apruebe la
// cuenta partner de Zeply y la conexión quede probada de punta a punta.
export default function WavaConnectCard({
  store,
  primaryColor = '#0647E8',
  showToast,
  platformEnabled = true,
  planLocked = false,
  onUpgrade,
}) {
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
    if (planLocked) return;
    setBusy(true);
    setPendingMessage('');
    const res = await requestWavaConnectUrl(store?.id);
    setBusy(false);
    if (res.ok) {
      window.open(res.url, '_blank', 'noopener');
      showToast?.('Completa tu registro en Wava y tu tienda quedará vinculada automáticamente.');
    } else {
      setPendingMessage(res.message);
    }
  };

  const logoFilter = planLocked ? { filter: 'grayscale(1)', opacity: 0.55 } : {};

  return (
    <div
      style={{
        backgroundColor: planLocked ? '#F7F9FC' : '#ffffff',
        borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', marginBottom: '32px',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px', marginBottom: '10px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: planLocked ? '#64748b' : '#07111F', margin: 0, fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>
          Wava · Nequi y Bre-B
        </h3>
        <img src="/pagos/wava.svg" alt="Wava" style={{ height: '24px', ...logoFilter }} />
        <img src="/pagos/nequi.svg" alt="Nequi" style={{ height: '20px', ...logoFilter }} />
        <img src="/pagos/bre-b.svg" alt="Bre-B" style={{ height: '20px', ...logoFilter }} />
        <span style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: '#fffbeb', color: '#92400e', border: '1px solid #fcd34d', padding: '3px 9px', borderRadius: '999px' }}>
          En activación · aprobación partner pendiente
        </span>
        {planLocked && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.72rem', fontWeight: 800, backgroundColor: '#eef4ff', color: '#0647E8', padding: '3px 9px', borderRadius: '999px' }}>
            <Lock size={12} /> Desde el Plan Starter
          </span>
        )}
        {!planLocked && connected && (
          <span style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: '#dcfce7', color: '#15803d', padding: '3px 8px', borderRadius: '6px' }}>
            Vinculada
          </span>
        )}
        {!planLocked && paused && (
          <span style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: '#f1f5f9', color: '#475569', padding: '3px 8px', borderRadius: '6px' }}>
            Pausada por Zeply
          </span>
        )}
      </div>

      {!platformEnabled && !planLocked && (
        <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '12px 14px', display: 'flex', gap: '9px', color: '#991b1b', fontSize: '0.86rem', marginBottom: '16px', maxWidth: '700px' }}>
          <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>
            <strong>Esta pasarela está deshabilitada por Zeply por ahora.</strong>{' '}
            {connected
              ? 'Tu vinculación se conserva, pero tu tienda no puede cobrar con Wava hasta que Zeply la rehabilite.'
              : 'No puedes conectarla por ahora. Tu tienda sigue vendiendo por WhatsApp y con las demás pasarelas habilitadas.'}
          </span>
        </div>
      )}

      <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '0 0 18px', maxWidth: '700px', lineHeight: 1.55 }}>
        {planLocked ? (
          <>
            Con Wava tus clientes podrían pagar por <strong>Nequi</strong> y <strong>Bre-B</strong> directo a tu
            cuenta, sin pegar credenciales. Las pasarelas están disponibles <strong>desde el Plan Starter</strong>;
            tu plan actual vende con pedidos por WhatsApp. Wava además está en activación: la cuenta partner de
            Zeply está en espera de aprobación, así que todavía no hay cobro real por esta vía.
          </>
        ) : (
          <>
            Conecta tu propia cuenta de Wava para cobrar a tus clientes por <strong>Nequi</strong> y{' '}
            <strong>Bre-B</strong> directo a tu cuenta, sin pegar credenciales: solo completas el registro
            en Wava y tu tienda queda vinculada automáticamente. <strong>Wava está en activación</strong>:
            la cuenta partner de Zeply está en espera de aprobación, así que el cobro real por esta vía
            se habilita cuando Wava la apruebe.
          </>
        )}
      </p>

      {planLocked ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button
            type="button"
            disabled
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '12px 24px', borderRadius: '12px', border: 'none',
              backgroundColor: '#e2e8f0', color: '#64748b',
              fontWeight: 800, fontSize: '0.92rem', cursor: 'not-allowed',
            }}
          >
            <Lock size={16} /> Conectar con Wava (desde Starter)
          </button>
          <button
            type="button"
            onClick={onUpgrade}
            style={{
              padding: '12px 24px', borderRadius: '12px', border: 'none',
              backgroundColor: primaryColor, color: '#ffffff',
              fontWeight: 800, fontSize: '0.92rem', cursor: 'pointer',
            }}
          >
            Cambiar de plan
          </button>
        </div>
      ) : !platformEnabled ? null : connected ? (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#15803d', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.55, maxWidth: '700px' }}>
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>
            Tu tienda quedó vinculada con Wava
            {wavaStore.connected_at
              ? ` desde el ${new Date(wavaStore.connected_at).toLocaleDateString('es-CO')}`
              : ''}.
            El cobro por Nequi y Bre-B se habilita cuando Wava apruebe la cuenta partner de Zeply;
            mientras tanto tu tienda sigue vendiendo por WhatsApp y con las demás pasarelas conectadas.
          </span>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleConnect}
          disabled={busy}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '12px 24px', borderRadius: '12px', border: 'none',
            backgroundColor: primaryColor,
            color: '#ffffff', fontWeight: 800, fontSize: '0.92rem',
            cursor: busy ? 'wait' : 'pointer', opacity: busy ? 0.7 : 1,
          }}
        >
          <Link2 size={17} />
          {busy ? 'Verificando...' : 'Conectar con Wava'}
        </button>
      )}

      {pendingMessage && !planLocked && (
        <div style={{ marginTop: '16px', backgroundColor: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '12px', padding: '14px 16px', display: 'flex', gap: '10px', color: '#92400e', fontSize: '0.86rem', maxWidth: '700px' }}>
          <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>{pendingMessage}</span>
        </div>
      )}
    </div>
  );
}
