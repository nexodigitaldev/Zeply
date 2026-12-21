import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle, Check, Copy, ExternalLink, PauseCircle, PlayCircle,
  RefreshCw, Search, Store, Link2, Clock, Wallet,
} from 'lucide-react';
import {
  WAVA_PARTNER_SQL, SUPABASE_SQL_EDITOR_URL,
  fetchWavaConfigStatus, fetchWavaStores, setWavaStoreStatus,
} from '../../lib/wavaPartner';

const STATUS_META = {
  CONNECTED: { label: 'Conectada', color: '#15803d', bg: '#dcfce7' },
  PENDING: { label: 'Pendiente', color: '#b45309', bg: '#fef3c7' },
  PAUSED: { label: 'Pausada', color: '#475569', bg: '#f1f5f9' },
  DISCONNECTED: { label: 'Desconectada', color: '#b91c1c', bg: '#fee2e2' },
  NONE: { label: 'Sin conectar', color: '#64748b', bg: '#f1f5f9' },
};

const card = {
  backgroundColor: '#ffffff', border: '1px solid #e2e8f0',
  borderRadius: '16px', padding: '18px',
};

export default function MasterWavaTab({ tenants = [], showToast }) {
  const [config, setConfig] = useState(null);
  const [wavaStores, setWavaStores] = useState([]);
  const [missingSchema, setMissingSchema] = useState(false);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const load = async () => {
    setLoading(true);
    fetchWavaConfigStatus().then(setConfig);
    const timeout = new Promise((resolve) =>
      setTimeout(() => resolve({ stores: [], missingSchema: false }), 8000));
    const res = await Promise.race([fetchWavaStores(), timeout]);
    setWavaStores(res.stores);
    setMissingSchema(res.missingSchema);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  // Solo tiendas activas en Wava: conectadas, pausadas o pendientes.
  const rows = useMemo(() => {
    const byTenant = new Map(wavaStores.map((s) => [s.tenant_id, s]));
    return tenants
      .map((t) => ({ tenant: t, wava: byTenant.get(t.id) || null }))
      .filter(({ wava }) => wava && ['CONNECTED', 'PAUSED', 'PENDING'].includes(wava.status));
  }, [tenants, wavaStores]);

  const counts = useMemo(() => ({
    registered: rows.length,
    connected: wavaStores.filter((s) => s.status === 'CONNECTED').length,
    pending: wavaStores.filter((s) => s.status === 'PENDING').length,
    paused: wavaStores.filter((s) => s.status === 'PAUSED').length,
  }), [rows, wavaStores]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(({ tenant }) =>
      (tenant.name || '').toLowerCase().includes(q) ||
      (tenant.slug || '').toLowerCase().includes(q));
  }, [rows, query]);

  const copySql = () => {
    navigator.clipboard?.writeText(WAVA_PARTNER_SQL);
    setCopied(true);
    showToast?.('SQL copiado. Pégalo en Supabase SQL Editor y presiona Run.');
    setTimeout(() => setCopied(false), 2500);
  };

  const togglePause = async (wava) => {
    const next = wava.status === 'PAUSED' ? 'CONNECTED' : 'PAUSED';
    const res = await setWavaStoreStatus(wava.id, next);
    if (res.ok) {
      showToast?.(next === 'PAUSED' ? 'Tienda pausada en Wava.' : 'Tienda reactivada en Wava.');
      load();
    } else {
      showToast?.(`No se pudo actualizar: ${res.error}`);
    }
  };

  const statCards = [
    { label: 'Tiendas activas en Wava', value: counts.registered, icon: Store, color: '#0050f0', bg: '#eff6ff' },
    { label: 'Conectadas a Wava', value: counts.connected, icon: Link2, color: '#15803d', bg: '#dcfce7' },
    { label: 'Pendientes', value: counts.pending, icon: Clock, color: '#b45309', bg: '#fef3c7' },
    { label: 'Pausadas', value: counts.paused, icon: PauseCircle, color: '#475569', bg: '#f1f5f9' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px', marginBottom: '6px' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Wava Partner</h1>
        <img src="/pagos/wava.svg" alt="Wava" style={{ height: '26px' }} />
        <img src="/pagos/nequi.svg" alt="Nequi" style={{ height: '22px' }} />
        <img src="/pagos/bre-b.svg" alt="Bre-B" style={{ height: '22px' }} />
      </div>
      <p style={{ color: '#64748b', fontSize: '0.9rem', margin: '0 0 20px' }}>
        Control de las tiendas de Zeply conectadas a Wava para cobrar por Nequi y Bre-B directo a su cuenta.
      </p>

      {config && !config.configured && (
        <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '16px', padding: '16px 18px', marginBottom: '18px', display: 'flex', gap: '10px', color: '#92400e', fontSize: '0.86rem' }}>
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Configuración partner pendiente:</strong> Wava aún no ha creado la cuenta partner de Zeply.
            Cuando la entregue, se cargan en Vercel (solo nombres, nunca se muestran valores):{' '}
            <strong>{(config.missing || []).join(', ')}</strong>. Mientras tanto, las tiendas ven el mensaje
            de conexión pendiente y ninguna tienda puede conectarse todavía.
          </div>
        </div>
      )}

      {missingSchema && (
        <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '16px', padding: '16px 18px', marginBottom: '18px', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between', color: '#92400e', fontSize: '0.86rem' }}>
          <div style={{ display: 'flex', gap: '10px', maxWidth: '640px' }}>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Falta activar las tablas de Wava Partner en tu base de datos Supabase:</strong>{' '}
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '18px' }}>
        {statCards.map(({ label, value, icon: Icon, color, bg }) => (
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
            <Wallet size={18} color="#0050f0" /> Tiendas y su conexión Wava
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text" placeholder="Buscar tienda..." value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ padding: '9px 14px 9px 34px', borderRadius: '999px', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '0.84rem', outline: 'none' }}
              />
            </div>
            <button type="button" onClick={load} title="Actualizar" style={{ border: '1px solid #e2e8f0', backgroundColor: '#fff', borderRadius: '9px', padding: '8px', cursor: 'pointer', display: 'flex', color: '#475569' }}>
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        {loading ? (
          <p style={{ color: '#64748b', fontSize: '0.88rem' }}>Cargando tiendas...</p>
        ) : filtered.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.88rem', margin: 0 }}>
            {rows.length === 0
              ? 'Todavía ninguna tienda ha conectado Wava. Cuando una tienda la conecte desde su panel, aparecerá aquí.'
              : 'Ninguna tienda coincide con la búsqueda.'}
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', minWidth: '640px' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: '#64748b', fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ padding: '8px' }}>Tienda</th>
                  <th style={{ padding: '8px' }}>Plan</th>
                  <th style={{ padding: '8px' }}>Estado Wava</th>
                  <th style={{ padding: '8px' }}>Conectada desde</th>
                  <th style={{ padding: '8px', textAlign: 'right' }}>Acción</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(({ tenant, wava }) => {
                  const meta = STATUS_META[wava?.status || 'NONE'];
                  return (
                    <tr key={tenant.id} style={{ borderTop: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '10px 8px' }}>
                        <div style={{ fontWeight: 800, color: '#0b1528' }}>{tenant.name}</div>
                        <div style={{ color: '#94a3b8', fontSize: '0.76rem' }}>{tenant.slug}</div>
                      </td>
                      <td style={{ padding: '10px 8px', color: '#475569', fontWeight: 700 }}>{tenant.plan}</td>
                      <td style={{ padding: '10px 8px' }}>
                        <span style={{ backgroundColor: meta.bg, color: meta.color, fontWeight: 800, fontSize: '0.74rem', padding: '4px 10px', borderRadius: '999px' }}>
                          {meta.label}
                        </span>
                      </td>
                      <td style={{ padding: '10px 8px', color: '#475569' }}>
                        {wava?.connected_at ? new Date(wava.connected_at).toLocaleDateString('es-CO') : '—'}
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'right' }}>
                        {wava && (wava.status === 'CONNECTED' || wava.status === 'PAUSED') ? (
                          <button type="button" onClick={() => togglePause(wava)}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#0b1528', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}>
                            {wava.status === 'PAUSED' ? <PlayCircle size={14} /> : <PauseCircle size={14} />}
                            {wava.status === 'PAUSED' ? 'Reactivar' : 'Pausar'}
                          </button>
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
