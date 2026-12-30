import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Copy, ExternalLink, Link2, Lock, PauseCircle, PlayCircle, Unlink } from 'lucide-react';
import WavaConnectCard from './WavaConnectCard';
import {
  GATEWAY_PROVIDERS, connectGateway, fetchPlatformGateways,
  fetchStoreGateways, webhookUrlFor,
} from '../../lib/gateways';
import { planHasGateway } from '../../lib/plansCatalog';

const STATUS_META = {
  CONNECTED: { label: 'Conectada', color: '#15803d', bg: '#dcfce7' },
  PAUSED: { label: 'Pausada', color: '#475569', bg: '#f1f5f9' },
  DISCONNECTED: { label: 'Desconectada', color: '#b91c1c', bg: '#fee2e2' },
};

function GatewayCard({ provider, store, primaryColor, showToast, gateways, onChanged, platformEnabled = true, planLocked = false, onUpgrade }) {
  const [environment, setEnvironment] = useState('sandbox');
  const [values, setValues] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const current = gateways.find((g) => g.provider === provider.id && g.environment === environment);
  const other = gateways.find((g) => g.provider === provider.id && g.environment !== environment);
  const meta = current ? STATUS_META[current.status] : null;
  const webhookUrl = webhookUrlFor(provider.id, store?.id, environment);

  const ownerEmail = store?.owner_email || store?.email || '';

  const run = async (payload, okMessage) => {
    setBusy(true);
    setError('');
    const res = await connectGateway({
      tenantId: store?.id, ownerEmail, provider: provider.id, environment, ...payload,
    });
    setBusy(false);
    if (res.ok) {
      showToast?.(okMessage);
      setValues({});
      onChanged?.();
    } else {
      setError(res.message || 'No se pudo completar la acción.');
    }
  };

  const copy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast?.(`${label} copiada.`);
    } catch {
      showToast?.('No se pudo copiar. Selecciónala y cópiala manualmente.');
    }
  };

  // Plan sin pasarela (Básico o prueba): la tarjeta se ve completa pero
  // bloqueada, con la explicación y el botón para cambiar de plan.
  if (planLocked) {
    return (
      <div style={{ backgroundColor: '#F7F9FC', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
          <img src={provider.logo} alt={provider.name} style={{ height: `${provider.logoHeight}px`, maxWidth: '140px', objectFit: 'contain', filter: 'grayscale(1)', opacity: 0.55 }} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#64748b', margin: 0, fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>{provider.name}</h3>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.72rem', fontWeight: 800, backgroundColor: '#eef4ff', color: '#0647E8', padding: '3px 9px', borderRadius: '999px' }}>
            <Lock size={12} /> Desde el Plan Starter
          </span>
        </div>
        <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '0 0 14px', lineHeight: 1.55, maxWidth: '720px' }}>
          {provider.tagline}. Conecta tu propia cuenta: el dinero llega directo a ti y Zeply no cobra comisión por venta.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button
            type="button"
            disabled
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 22px',
              borderRadius: '12px', border: 'none', backgroundColor: '#e2e8f0', color: '#64748b',
              fontWeight: 800, fontSize: '0.9rem', cursor: 'not-allowed',
            }}
          >
            <Lock size={15} /> Conectar {provider.name} (desde Starter)
          </button>
          <button
            type="button"
            onClick={onUpgrade}
            style={{
              padding: '12px 22px', borderRadius: '12px', border: 'none',
              backgroundColor: primaryColor, color: '#ffffff',
              fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer',
            }}
          >
            Cambiar de plan
          </button>
        </div>
      </div>
    );
  }

  if (!platformEnabled) {
    const connectedAny = gateways.filter((g) => g.provider === provider.id && g.status !== 'DISCONNECTED');
    return (
      <div style={{ backgroundColor: '#f8fafc', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
          <img src={provider.logo} alt={provider.name} style={{ height: `${provider.logoHeight}px`, maxWidth: '140px', objectFit: 'contain', filter: 'grayscale(1)', opacity: 0.55 }} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#64748b', margin: 0 }}>{provider.name}</h3>
          <span style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: '#fee2e2', color: '#b91c1c', padding: '3px 9px', borderRadius: '999px' }}>
            Deshabilitada por Zeply
          </span>
          {connectedAny.map((g) => (
            <span key={g.id} style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: STATUS_META[g.status]?.bg, color: STATUS_META[g.status]?.color, padding: '3px 9px', borderRadius: '999px' }}>
              {STATUS_META[g.status]?.label} en {g.environment === 'production' ? 'Producción' : 'Pruebas'}
            </span>
          ))}
        </div>
        <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '0 0 12px', lineHeight: 1.55, maxWidth: '720px' }}>
          {provider.tagline}.
        </p>
        <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '12px 14px', display: 'flex', gap: '9px', color: '#991b1b', fontSize: '0.86rem', maxWidth: '720px' }}>
          <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>
            <strong>Esta pasarela está deshabilitada por Zeply por ahora.</strong>{' '}
            {connectedAny.length
              ? 'Tu conexión y tus credenciales se conservan, pero tu tienda no puede cobrar con ella hasta que Zeply la rehabilite.'
              : 'No puedes conectarla por ahora. Tu tienda sigue vendiendo por WhatsApp y con las demás pasarelas habilitadas.'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '24px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
        <img src={provider.logo} alt={provider.name} style={{ height: `${provider.logoHeight}px`, maxWidth: '140px', objectFit: 'contain' }} />
        <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>{provider.name}</h3>
        {meta && (
          <span style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: meta.bg, color: meta.color, padding: '3px 9px', borderRadius: '999px' }}>
            {meta.label}{current.publicKeyHint ? ` · ${current.publicKeyHint}` : ''}
          </span>
        )}
        {other && other.status === 'CONNECTED' && (
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b' }}>
            También conectada en {other.environment === 'production' ? 'Producción' : 'Pruebas'}
          </span>
        )}
      </div>
      <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '0 0 14px', lineHeight: 1.55, maxWidth: '720px' }}>
        {provider.tagline}. Conecta tu propia cuenta: el dinero llega directo a ti y Zeply no cobra comisión por venta.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
        {[
          { id: 'sandbox', label: 'Pruebas (sandbox)' },
          { id: 'production', label: 'Producción (cobro real)' },
        ].map((env) => (
          <button
            key={env.id}
            type="button"
            onClick={() => { setEnvironment(env.id); setError(''); }}
            style={{
              padding: '9px 16px', borderRadius: '999px', cursor: 'pointer',
              border: environment === env.id ? `2px solid ${primaryColor}` : '1px solid #cbd5e1',
              backgroundColor: environment === env.id ? '#eff6ff' : '#ffffff',
              color: '#0b1528', fontWeight: 800, fontSize: '0.82rem',
            }}
          >
            {env.label}
          </button>
        ))}
      </div>

      {environment === 'sandbox' && (
        <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '12px', padding: '12px 14px', display: 'flex', gap: '9px', color: '#92400e', fontSize: '0.85rem', marginBottom: '16px', maxWidth: '720px' }}>
          <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span><strong>Ambiente de pruebas:</strong> los pagos son simulados, no entra dinero real y tu checkout lo mostrará como prueba. Para cobrar de verdad conecta Producción.</span>
        </div>
      )}

      <p style={{ fontSize: '0.84rem', color: '#475569', margin: '0 0 14px', lineHeight: 1.55, maxWidth: '720px' }}>
        {provider.instructions}{' '}
        <a href={provider.docsUrl} target="_blank" rel="noreferrer" style={{ color: primaryColor, fontWeight: 800 }}>
          Ver documentación oficial <ExternalLink size={12} style={{ verticalAlign: '-1px' }} />
        </a>
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', maxWidth: '820px', marginBottom: '14px' }}>
        {provider.fields.map((field) => (
          <label key={field.key} style={{ display: 'block' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '5px' }}>
              {field.label}
            </span>
            <input
              type={field.secret ? 'password' : 'text'}
              autoComplete="off"
              placeholder={current ? 'Guardada cifrada · pega una nueva para reemplazar' : field.hint}
              value={values[field.key] || ''}
              onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
              style={{ width: '100%', boxSizing: 'border-box', padding: '11px 13px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
            />
            <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{field.hint}</span>
          </label>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '14px', maxWidth: '820px' }}>
        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155' }}>URL de webhook para {provider.name}:</span>
        <code style={{ fontSize: '0.74rem', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '6px 9px', wordBreak: 'break-all', flex: '1 1 280px' }}>
          {webhookUrl}
        </code>
        <button type="button" onClick={() => copy(webhookUrl, 'URL de webhook')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer', color: '#0b1528' }}>
          <Copy size={14} /> Copiar
        </button>
      </div>

      {error && (
        <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '12px 14px', color: '#991b1b', fontSize: '0.86rem', marginBottom: '14px', maxWidth: '720px' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
        <button
          type="button"
          disabled={busy}
          onClick={() => run({ credentials: values }, `${provider.name} conectada en ${environment === 'production' ? 'Producción' : 'Pruebas'}.`)}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 22px',
            borderRadius: '12px', border: 'none', backgroundColor: primaryColor, color: '#ffffff',
            fontWeight: 800, fontSize: '0.9rem', cursor: busy ? 'wait' : 'pointer', opacity: busy ? 0.7 : 1,
          }}
        >
          <Link2 size={16} />
          {busy ? 'Guardando...' : current ? `Actualizar credenciales de ${provider.name}` : `Conectar ${provider.name}`}
        </button>
        {current && current.status === 'CONNECTED' && (
          <button type="button" disabled={busy} onClick={() => run({ action: 'pause' }, `${provider.name} pausada.`)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '12px 18px', borderRadius: '12px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontWeight: 800, fontSize: '0.86rem', cursor: 'pointer', color: '#0b1528' }}>
            <PauseCircle size={16} /> Pausar
          </button>
        )}
        {current && current.status === 'PAUSED' && (
          <button type="button" disabled={busy} onClick={() => run({ action: 'resume' }, `${provider.name} reactivada.`)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '12px 18px', borderRadius: '12px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontWeight: 800, fontSize: '0.86rem', cursor: 'pointer', color: '#0b1528' }}>
            <PlayCircle size={16} /> Reactivar
          </button>
        )}
        {current && current.status !== 'DISCONNECTED' && (
          <button type="button" disabled={busy} onClick={() => run({ action: 'disconnect' }, `${provider.name} desconectada.`)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '12px 18px', borderRadius: '12px', border: '1px solid #fecaca', backgroundColor: '#fff', fontWeight: 800, fontSize: '0.86rem', cursor: 'pointer', color: '#b91c1c' }}>
            <Unlink size={16} /> Desconectar
          </button>
        )}
      </div>

      {current && current.status === 'CONNECTED' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#15803d', fontWeight: 700, fontSize: '0.86rem', marginTop: '14px' }}>
          <CheckCircle2 size={17} />
          {environment === 'production'
            ? `Tu tienda ya puede cobrar con ${provider.name} en producción.`
            : `${provider.name} conectado en pruebas: haz un pago de prueba desde tu tienda.`}
        </div>
      )}
    </div>
  );
}

// Plan efectivo: store.plan directo, igual que el resto del panel. La
// prueba de 7 días (FREE_TRIAL) hoy equivale al Básico: vende por WhatsApp
// y las pasarelas se ven bloqueadas hasta cambiar a Starter o Pro VIP.
export default function GatewaysTab({ store, primaryColor = '#0647E8', showToast, onUpgrade }) {
  const planLocked = !planHasGateway(store?.plan);
  const [gateways, setGateways] = useState([]);
  const [missingSchema, setMissingSchema] = useState(false);
  const [platformStates, setPlatformStates] = useState({});

  const load = () => {
    fetchStoreGateways(store?.id).then((res) => {
      setGateways(res.gateways);
      setMissingSchema(res.missingSchema);
    });
    fetchPlatformGateways().then((res) => setPlatformStates(res.states));
  };
  useEffect(load, [store?.id]);

  return (
    <div data-tour="payments">
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#07111F', margin: '0 0 6px', fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>
          Pasarelas & Pagos
        </h3>
        <p style={{ fontSize: '0.9rem', color: '#64748b', margin: 0, lineHeight: 1.55, maxWidth: '760px' }}>
          {planLocked ? (
            <>
              Tu plan actual vende con <strong>pedidos por WhatsApp</strong>. Estas son las pasarelas que
              puedes conectar <strong>desde el Plan Starter</strong> para cobrar en línea con tu propia cuenta.
            </>
          ) : (
            <>
              Conecta tus propias cuentas de pago. Tus credenciales se guardan cifradas en el servidor de
              Zeply y nunca se muestran. Puedes tener Pruebas y Producción al mismo tiempo: tu tienda
              cobra real solo con Producción.
            </>
          )}
        </p>
      </div>

      {planLocked && (
        <div style={{ backgroundColor: '#F7F9FC', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '14px 16px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <Lock size={18} color="#0647E8" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '0.88rem', color: '#334155', lineHeight: 1.55, flex: '1 1 320px' }}>
            Las pasarelas de pago en línea están disponibles <strong>desde el Plan Starter</strong> ($49.900 COP/mes)
            y también en el <strong>Pro VIP</strong> ($89.900 COP/mes). Tu tienda sigue vendiendo por WhatsApp mientras tanto.
          </span>
          <button
            type="button"
            onClick={onUpgrade}
            style={{ padding: '11px 20px', borderRadius: '12px', border: 'none', backgroundColor: primaryColor, color: '#fff', fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer', flexShrink: 0 }}
          >
            Cambiar de plan
          </button>
        </div>
      )}

      {missingSchema && (
        <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '14px', padding: '14px 16px', display: 'flex', gap: '10px', color: '#92400e', fontSize: '0.87rem', marginBottom: '20px' }}>
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>Falta activar las tablas de pasarelas en Zeply. Avísanos a soporte para habilitarlas; mientras tanto tu tienda sigue vendiendo por WhatsApp.</span>
        </div>
      )}

      <WavaConnectCard store={store} primaryColor={primaryColor} showToast={showToast} platformEnabled={platformStates.wava !== false} planLocked={planLocked} onUpgrade={onUpgrade} />

      {GATEWAY_PROVIDERS.filter((p) => p.id !== 'wava').map((provider) => (
        <GatewayCard
          key={provider.id}
          provider={provider}
          store={store}
          primaryColor={primaryColor}
          showToast={showToast}
          gateways={gateways}
          onChanged={load}
          platformEnabled={platformStates[provider.id] !== false}
          planLocked={planLocked}
          onUpgrade={onUpgrade}
        />
      ))}
    </div>
  );
}
