import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle, Check, Clock, Copy, ExternalLink, Link2, PauseCircle,
  PlayCircle, RefreshCw, Search, Store, Wallet,
} from 'lucide-react';
import MasterWavaTab from './MasterWavaTab';
import {
  GATEWAY_PROVIDERS, GATEWAYS_SQL, PLATFORM_GATEWAYS_SQL, SUPABASE_SQL_EDITOR_URL,
  DEFAULT_PLATFORM_GATEWAYS, fetchAllGateways, fetchPlatformGateways,
  setGatewayStatus, setPlatformGatewayEnabled,
} from '../../lib/gateways';
import { fetchWavaStores } from '../../lib/wavaPartner';

const STATUS_META = {
  CONNECTED: { label: 'Conectada', color: '#15803d', bg: '#dcfce7' },
  PENDING: { label: 'Pendiente', color: '#b45309', bg: '#fef3c7' },
  PAUSED: { label: 'Pausada', color: '#475569', bg: '#f1f5f9' },
  DISCONNECTED: { label: 'Desconectada', color: '#b91c1c', bg: '#fee2e2' },
  NONE: { label: 'Sin conectar', color: '#64748b', bg: '#f1f5f9' },
};

const ENV_LABEL = { sandbox: 'Pruebas', production: 'Producción' };

const card = {
  backgroundColor: '#ffffff', border: '1px solid #e2e8f0',
  borderRadius: '16px', padding: '18px',
};


function MasterSwitch({ provider, enabled, missingSchema, onToggle }) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);

  const apply = async (next) => {
    setBusy(true);
    await onToggle(provider, next);
    setBusy(false);
    setConfirming(false);
  };

  return (
    <div style={{
      ...card, display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center',
      justifyContent: 'space-between', marginBottom: '18px',
      borderColor: enabled ? '#bbf7d0' : '#fecaca',
      backgroundColor: enabled ? '#f0fdf4' : '#fef2f2',
    }}>
      <div style={{ maxWidth: '680px' }}>
        <div style={{ fontWeight: 900, color: '#0b1528', fontSize: '0.98rem', marginBottom: '4px' }}>
          {enabled ? `Pasarela habilitada en Zeply: ${provider.name}` : `Pasarela deshabilitada: ${provider.name}`}
        </div>
        <p style={{ color: '#475569', fontSize: '0.86rem', margin: 0, lineHeight: 1.55 }}>
          {missingSchema
            ? 'Falta activar la tabla del interruptor maestro en Supabase para poder cambiar este estado. Por ahora la pasarela sigue habilitada.'
            : enabled
              ? 'Las tiendas pueden conectar esta pasarela y cobrar con ella en su checkout. Si la deshabilitas, dejan de poder conectarla y cobrar con ella; no se borran credenciales ni conexiones.'
              : 'Las tiendas no pueden conectar esta pasarela ni cobrar con ella en el checkout. Sus credenciales y conexiones se conservan: al rehabilitarla, todo vuelve a funcionar.'}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label={`${enabled ? 'Deshabilitar' : 'Habilitar'} ${provider.name} en Zeply`}
        disabled={busy || missingSchema}
        onClick={() => (enabled ? setConfirming(true) : apply(true))}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '10px 14px',
          borderRadius: '999px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff',
          cursor: busy || missingSchema ? 'not-allowed' : 'pointer', opacity: missingSchema ? 0.6 : 1,
          fontWeight: 900, fontSize: '0.85rem', color: enabled ? '#15803d' : '#b91c1c',
        }}
      >
        <span style={{
          width: '46px', height: '26px', borderRadius: '999px', position: 'relative', flexShrink: 0,
          backgroundColor: enabled ? '#16a34a' : '#cbd5e1', transition: 'background-color 0.2s',
        }}>
          <span style={{
            position: 'absolute', top: '3px', left: enabled ? '23px' : '3px',
            width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#ffffff',
            boxShadow: '0 1px 4px rgba(0,0,0,0.25)', transition: 'left 0.2s',
          }} />
        </span>
        {busy ? 'Guardando...' : enabled ? 'Habilitada' : 'Deshabilitada'}
      </button>

      {confirming && (
        <div style={{
          position: 'fixed', inset: 0, backgroundColor: 'rgba(11,21,40,0.55)', zIndex: 80,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
        }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '26px', maxWidth: '440px', width: '100%' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: '0 0 10px' }}>
              ¿Deshabilitar {provider.name} en todo Zeply?
            </h3>
            <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 20px' }}>
              Ninguna tienda podrá conectar {provider.name} ni cobrar con ella en su checkout
              mientras esté deshabilitada. No se borran credenciales ni conexiones, y al
              rehabilitarla todo vuelve a funcionar como estaba.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'flex-end' }}>
              <button type="button" disabled={busy} onClick={() => setConfirming(false)}
                style={{ padding: '11px 18px', borderRadius: '11px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontWeight: 800, fontSize: '0.87rem', cursor: 'pointer', color: '#0b1528' }}>
                Cancelar
              </button>
              <button type="button" disabled={busy} onClick={() => apply(false)}
                style={{ padding: '11px 18px', borderRadius: '11px', border: 'none', backgroundColor: '#b91c1c', color: '#fff', fontWeight: 800, fontSize: '0.87rem', cursor: 'pointer' }}>
                {busy ? 'Deshabilitando...' : `Sí, deshabilitar ${provider.name}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProviderSubmodule({ provider, tenants, gateways, showToast, onChanged, platformEnabled, platformMissing, onTogglePlatform }) {
  const [query, setQuery] = useState('');
  const rows = useMemo(() => {
    const byTenant = new Map();
    gateways
      .filter((g) => g.provider === provider.id)
      .forEach((g) => {
        if (!byTenant.has(g.tenant_id)) byTenant.set(g.tenant_id, []);
        byTenant.get(g.tenant_id).push(g);
      });
    // Solo tiendas activas en esta pasarela: conectadas o pausadas
    // (las pausadas se quedan para poder reactivarlas desde aquí).
    return tenants
      .map((t) => ({
        tenant: t,
        connections: (byTenant.get(t.id) || []).filter(
          (g) => g.status === 'CONNECTED' || g.status === 'PAUSED'
        ),
      }))
      .filter(({ connections }) => connections.length > 0);
  }, [tenants, gateways, provider.id]);

  const counts = useMemo(() => {
    const mine = gateways.filter((g) => g.provider === provider.id);
    return {
      production: mine.filter((g) => g.status === 'CONNECTED' && g.environment === 'production').length,
      sandbox: mine.filter((g) => g.status === 'CONNECTED' && g.environment === 'sandbox').length,
      paused: mine.filter((g) => g.status === 'PAUSED').length,
    };
  }, [gateways, provider.id]);

  const filtered = rows.filter(({ tenant }) => {
    const q = query.trim().toLowerCase();
    return !q || (tenant.name || '').toLowerCase().includes(q) || (tenant.slug || '').toLowerCase().includes(q);
  });

  const toggle = async (g) => {
    const next = g.status === 'PAUSED' ? 'CONNECTED' : 'PAUSED';
    const res = await setGatewayStatus(g.id, next);
    if (res.ok) {
      showToast?.(next === 'PAUSED' ? `Tienda pausada en ${provider.name}.` : `Tienda reactivada en ${provider.name}.`);
      onChanged?.();
    } else {
      showToast?.(`No se pudo actualizar: ${res.error}`);
    }
  };

  const stats = [
    { label: 'En producción', value: counts.production, icon: Link2, color: '#15803d', bg: '#dcfce7' },
    { label: 'En pruebas', value: counts.sandbox, icon: Clock, color: '#b45309', bg: '#fef3c7' },
    { label: 'Pausadas', value: counts.paused, icon: PauseCircle, color: '#475569', bg: '#f1f5f9' },
    { label: `Tiendas activas en ${provider.name}`, value: rows.length, icon: Store, color: '#0050f0', bg: '#eff6ff' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
        <img src={provider.logo} alt={provider.name} style={{ height: `${provider.logoHeight + 4}px`, maxWidth: '150px', objectFit: 'contain' }} />
        <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>{provider.name}</h2>
        <a href={provider.docsUrl} target="_blank" rel="noreferrer"
          style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0050f0', textDecoration: 'none' }}>
          Documentación oficial <ExternalLink size={12} style={{ verticalAlign: '-1px' }} />
        </a>
      </div>
      <p style={{ color: '#64748b', fontSize: '0.9rem', margin: '0 0 18px' }}>
        {provider.tagline}. Cada tienda conecta su propia cuenta desde Starter; Zeply nunca ve sus claves.
      </p>

      <MasterSwitch
        provider={provider}
        enabled={platformEnabled}
        missingSchema={platformMissing}
        onToggle={onTogglePlatform}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '14px', marginBottom: '18px' }}>
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} style={{ ...card, display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon size={20} color={color} />
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 700 }}>{label}</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528', lineHeight: 1.1 }}>{value}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={card}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900, color: '#0b1528' }}>
            <Wallet size={18} color="#0050f0" /> Tiendas y su conexión {provider.name}
          </div>
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text" placeholder="Buscar tienda..." value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ padding: '9px 14px 9px 34px', borderRadius: '999px', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '0.84rem', outline: 'none' }}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.88rem', margin: 0 }}>
            {rows.length === 0
              ? `Todavía ninguna tienda ha conectado ${provider.name}. Cuando una tienda la conecte desde su panel, aparecerá aquí.`
              : 'Ninguna tienda coincide con la búsqueda.'}
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', minWidth: '680px' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: '#64748b', fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ padding: '8px' }}>Tienda</th>
                  <th style={{ padding: '8px' }}>Plan</th>
                  <th style={{ padding: '8px' }}>Pruebas</th>
                  <th style={{ padding: '8px' }}>Producción</th>
                  <th style={{ padding: '8px', textAlign: 'right' }}>Acción</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(({ tenant, connections }) => {
                  const cell = (env) => {
                    const g = connections.find((c) => c.environment === env);
                    const meta = STATUS_META[g?.status || 'NONE'];
                    return (
                      <span style={{ backgroundColor: meta.bg, color: meta.color, fontWeight: 800, fontSize: '0.74rem', padding: '4px 10px', borderRadius: '999px', whiteSpace: 'nowrap' }}>
                        {meta.label}{g?.public_key_hint ? ` · ${g.public_key_hint}` : ''}
                      </span>
                    );
                  };
                  const actionable = connections.filter((g) => g.status === 'CONNECTED' || g.status === 'PAUSED');
                  return (
                    <tr key={tenant.id} style={{ borderTop: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '10px 8px' }}>
                        <div style={{ fontWeight: 800, color: '#0b1528' }}>{tenant.name}</div>
                        <div style={{ color: '#94a3b8', fontSize: '0.76rem' }}>{tenant.slug}</div>
                      </td>
                      <td style={{ padding: '10px 8px', color: '#475569', fontWeight: 700 }}>{tenant.plan}</td>
                      <td style={{ padding: '10px 8px' }}>{cell('sandbox')}</td>
                      <td style={{ padding: '10px 8px' }}>{cell('production')}</td>
                      <td style={{ padding: '10px 8px', textAlign: 'right' }}>
                        {actionable.length ? (
                          <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                            {actionable.map((g) => (
                              <button key={g.id} type="button" onClick={() => toggle(g)}
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#0b1528', fontWeight: 800, fontSize: '0.76rem', cursor: 'pointer' }}>
                                {g.status === 'PAUSED' ? <PlayCircle size={14} /> : <PauseCircle size={14} />}
                                {g.status === 'PAUSED' ? 'Reactivar' : 'Pausar'} {ENV_LABEL[g.environment]}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <span style={{ color: '#94a3b8', fontSize: '0.78rem' }}>—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MasterGatewaysTab({ tenants = [], showToast, initialProvider = 'wava' }) {
  const [active, setActive] = useState(initialProvider);
  const [gateways, setGateways] = useState([]);
  const [wavaConnected, setWavaConnected] = useState(0);
  const [missingSchema, setMissingSchema] = useState(false);
  const [platformStates, setPlatformStates] = useState({ ...DEFAULT_PLATFORM_GATEWAYS });
  const [platformMissing, setPlatformMissing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const load = async () => {
    setLoading(true);
    const [res, wava, platform] = await Promise.all([
      fetchAllGateways(),
      fetchWavaStores().catch(() => ({ stores: [] })),
      fetchPlatformGateways(),
    ]);
    setGateways(res.gateways);
    setMissingSchema(res.missingSchema);
    setPlatformStates(platform.states);
    setPlatformMissing(platform.missingSchema);
    setWavaConnected((wava.stores || []).filter((s) => s.status === 'CONNECTED').length);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);
  useEffect(() => { setActive(initialProvider); }, [initialProvider]);

  const copySql = () => {
    navigator.clipboard?.writeText(GATEWAYS_SQL);
    setCopied(true);
    showToast?.('SQL copiado. Pégalo en Supabase SQL Editor y presiona Run.');
    setTimeout(() => setCopied(false), 2500);
  };

  const copyPlatformSql = () => {
    navigator.clipboard?.writeText(PLATFORM_GATEWAYS_SQL);
    showToast?.('SQL copiado. Pégalo en Supabase SQL Editor y presiona Run.');
  };

  const togglePlatform = async (provider, next) => {
    const res = await setPlatformGatewayEnabled(provider.id, next);
    if (res.ok) {
      setPlatformStates((prev) => ({ ...prev, [provider.id]: next }));
      showToast?.(next
        ? `${provider.name} quedó habilitada en Zeply. Las tiendas ya pueden conectarla y cobrar con ella.`
        : `${provider.name} quedó deshabilitada en Zeply. Las tiendas no podrán conectarla ni cobrar con ella hasta rehabilitarla.`);
    } else {
      showToast?.(res.missingSchema
        ? 'Falta activar la tabla del interruptor maestro en Supabase. Copia el SQL del aviso y córrelo en el SQL Editor.'
        : `No se pudo guardar el cambio: ${res.error}`);
      load();
    }
  };

  const connectedCount = (providerId) => (providerId === 'wava'
    ? wavaConnected
    : gateways.filter((g) => g.provider === providerId && g.status === 'CONNECTED' && g.environment === 'production').length);

  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>Pasarelas</h1>
      <p style={{ color: '#64748b', fontSize: '0.9rem', margin: '0 0 20px', maxWidth: '760px', lineHeight: 1.55 }}>
        Administración de todas las pasarelas de Zeply: Wava Partner, Wompi, Mercado Pago y Bold.
        Cada tienda conecta su propia cuenta desde el Plan Starter; aquí ves estado y ambiente por
        tienda, sin ver nunca sus claves.
      </p>

      {missingSchema && (
        <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '16px', padding: '16px 18px', marginBottom: '18px', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between', color: '#92400e', fontSize: '0.86rem' }}>
          <div style={{ display: 'flex', gap: '10px', maxWidth: '640px' }}>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Falta activar las tablas de pasarelas en tu base de datos Supabase:</strong>{' '}
              Haz clic en <strong>Copiar SQL</strong>, ábrelo en tu <strong>Supabase SQL Editor</strong>, pega y presiona{' '}
              <strong>Run</strong>. Luego pulsa <strong>Verificar Conexión</strong>.
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button type="button" onClick={copySql} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 12px', borderRadius: '9px', border: 'none', backgroundColor: '#d97706', color: '#fff', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}>
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'SQL Copiado' : '1. Copiar SQL'}
            </button>
            <a href={SUPABASE_SQL_EDITOR_URL} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 12px', borderRadius: '9px', border: '1px solid #f59e0b', backgroundColor: '#fff', color: '#92400e', fontWeight: 800, fontSize: '0.78rem', textDecoration: 'none' }}>
              2. Abrir SQL Editor <ExternalLink size={13} />
            </a>
            <button type="button" onClick={load} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#0b1528', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}>
              <RefreshCw size={13} /> 3. Verificar Conexión
            </button>
          </div>
        </div>
      )}

      {platformMissing && !missingSchema && (
        <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '16px', padding: '16px 18px', marginBottom: '18px', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between', color: '#92400e', fontSize: '0.86rem' }}>
          <div style={{ display: 'flex', gap: '10px', maxWidth: '640px' }}>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Falta activar el interruptor maestro de pasarelas en Supabase:</strong>{' '}
              mientras tanto todas las pasarelas siguen habilitadas. Haz clic en{' '}
              <strong>Copiar SQL</strong>, pégalo en tu <strong>Supabase SQL Editor</strong>, presiona{' '}
              <strong>Run</strong> y luego <strong>Verificar Conexión</strong>.
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button type="button" onClick={copyPlatformSql} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 12px', borderRadius: '9px', border: 'none', backgroundColor: '#d97706', color: '#fff', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}>
              <Copy size={14} /> 1. Copiar SQL
            </button>
            <a href={SUPABASE_SQL_EDITOR_URL} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 12px', borderRadius: '9px', border: '1px solid #f59e0b', backgroundColor: '#fff', color: '#92400e', fontWeight: 800, fontSize: '0.78rem', textDecoration: 'none' }}>
              2. Abrir SQL Editor <ExternalLink size={13} />
            </a>
            <button type="button" onClick={load} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#0b1528', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}>
              <RefreshCw size={13} /> 3. Verificar Conexión
            </button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
        {GATEWAY_PROVIDERS.map((provider) => {
          const selected = active === provider.id;
          return (
            <button
              key={provider.id}
              type="button"
              onClick={() => setActive(provider.id)}
              style={{
                display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px', padding: '12px 16px',
                flex: '1 1 240px', minWidth: '230px', minHeight: '76px', boxSizing: 'border-box',
                borderRadius: '14px', cursor: 'pointer', backgroundColor: '#ffffff', textAlign: 'left',
                border: selected ? '2px solid #0050f0' : '1px solid #e2e8f0',
                boxShadow: selected ? '0 8px 22px rgba(0,80,240,0.14)' : 'none',
              }}
            >
              <img src={provider.logo} alt={provider.name} style={{ height: `${Math.round(22 * (provider.logoHeight || 24) / 24)}px`, maxWidth: '120px', objectFit: 'contain' }} />
              <span style={{ fontWeight: 900, color: '#0b1528', fontSize: '0.88rem' }}>{provider.name}</span>
              <span style={{ backgroundColor: '#eff6ff', color: '#0050f0', fontWeight: 800, fontSize: '0.72rem', padding: '3px 8px', borderRadius: '999px' }}>
                {connectedCount(provider.id)} en producción
              </span>
              <span style={{
                backgroundColor: platformStates[provider.id] ? '#dcfce7' : '#fee2e2',
                color: platformStates[provider.id] ? '#15803d' : '#b91c1c',
                fontWeight: 800, fontSize: '0.72rem', padding: '3px 8px', borderRadius: '999px',
              }}>
                {platformStates[provider.id] ? 'Habilitada' : 'Deshabilitada'}
              </span>
            </button>
          );
        })}
        <button type="button" onClick={load} title="Actualizar"
          style={{ border: '1px solid #e2e8f0', backgroundColor: '#fff', borderRadius: '12px', padding: '0 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', flex: '0 0 48px', minHeight: '76px', boxSizing: 'border-box' }}>
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {active === 'wava' ? (
        <div>
          <MasterSwitch
            provider={GATEWAY_PROVIDERS.find((p) => p.id === 'wava')}
            enabled={platformStates.wava}
            missingSchema={platformMissing}
            onToggle={togglePlatform}
          />
          <MasterWavaTab tenants={tenants} showToast={showToast} />
        </div>
      ) : (
        <ProviderSubmodule
          provider={GATEWAY_PROVIDERS.find((p) => p.id === active)}
          tenants={tenants}
          gateways={gateways}
          showToast={showToast}
          onChanged={load}
          platformEnabled={platformStates[active]}
          platformMissing={platformMissing}
          onTogglePlatform={togglePlatform}
        />
      )}
    </div>
  );
}
