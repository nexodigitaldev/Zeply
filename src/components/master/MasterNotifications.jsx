import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const READ_KEY = 'zeply_master_notifications_read';
const DAY = 24 * 60 * 60 * 1000;

const PROVIDER_NAMES = { wompi: 'Wompi', mercadopago: 'Mercado Pago', bold: 'Bold', wava: 'Wava' };

function loadReadIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(READ_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function daysUntil(dateValue) {
  if (!dateValue) return null;
  const diff = new Date(dateValue).getTime() - Date.now();
  return Math.ceil(diff / DAY);
}

function relativeDate(dateValue) {
  if (!dateValue) return '';
  const days = Math.floor((Date.now() - new Date(dateValue).getTime()) / DAY);
  if (days <= 0) return 'Hoy';
  if (days === 1) return 'Ayer';
  if (days < 30) return `Hace ${days} días`;
  return new Date(dateValue).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Campanita del panel maestro: avisos reales derivados de Supabase
// (tenants, store_gateways y wava_partner_stores). Sin avisos inventados.
export default function MasterNotifications({ tenants = [], formatMoney, setActiveTab, isMobile }) {
  const [open, setOpen] = useState(false);
  const [gateways, setGateways] = useState([]);
  const [wavaStores, setWavaStores] = useState([]);
  const [readIds, setReadIds] = useState(loadReadIds);
  const wrapRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [gw, wv] = await Promise.all([
        supabase.from('store_gateways').select('id, tenant_id, provider, environment, status, connected_at, updated_at'),
        supabase.from('wava_partner_stores').select('id, tenant_id, status, connected_at, updated_at'),
      ]);
      if (cancelled) return;
      setGateways(gw.data || []);
      setWavaStores(wv.data || []);
    })();
    return () => { cancelled = true; };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onClick = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const notifications = useMemo(() => {
    const list = [];
    const storeName = (id) => tenants.find((t) => t.id === id)?.name || 'Una tienda';

    tenants.forEach((t) => {
      if (t.created_at && Date.now() - new Date(t.created_at).getTime() < 30 * DAY) {
        list.push({
          id: `nueva-${t.id}`,
          title: 'Tienda nueva registrada',
          detail: `${t.name} se registró en Zeply.`,
          date: t.created_at,
          tab: 'stores',
          tone: '#0050f0',
        });
      }
      const trialDays = daysUntil(t.trial_ends_at);
      if (trialDays !== null && trialDays <= 3) {
        list.push({
          id: `prueba-${t.id}-${t.trial_ends_at}`,
          title: trialDays < 0 ? 'Prueba gratis vencida' : 'Prueba gratis por vencer',
          detail: trialDays < 0
            ? `La prueba de ${t.name} ya venció.`
            : `La prueba de ${t.name} vence en ${trialDays} día${trialDays === 1 ? '' : 's'}.`,
          date: t.trial_ends_at,
          tab: 'stores',
          tone: '#d97706',
        });
      }
      const planDays = daysUntil(t.plan_expires_at);
      if (planDays !== null && planDays <= 7) {
        list.push({
          id: `plan-${t.id}-${t.plan_expires_at}`,
          title: planDays < 0 ? 'Plan vencido' : 'Plan por vencer',
          detail: planDays < 0
            ? `El plan de ${t.name} ya venció.`
            : `El plan de ${t.name} vence en ${planDays} día${planDays === 1 ? '' : 's'}.`,
          date: t.plan_expires_at,
          tab: 'billing',
          tone: '#d97706',
        });
      }
      if (t.last_payment_at && Number(t.plan_price_paid) > 0
        && Date.now() - new Date(t.last_payment_at).getTime() < 30 * DAY) {
        list.push({
          id: `pago-${t.id}-${t.last_payment_at}`,
          title: 'Pago de plan registrado',
          detail: `${t.name} pagó ${formatMoney ? formatMoney(t.plan_price_paid) : t.plan_price_paid} por su plan.`,
          date: t.last_payment_at,
          tab: 'billing',
          tone: '#16a34a',
        });
      }
    });

    gateways.forEach((g) => {
      const name = PROVIDER_NAMES[g.provider] || g.provider;
      if (g.status === 'CONNECTED') {
        list.push({
          id: `pasarela-${g.id}-conectada`,
          title: `Pasarela ${name} conectada`,
          detail: `${storeName(g.tenant_id)} conectó ${name} en ${g.environment === 'production' ? 'producción' : 'pruebas'}.`,
          date: g.connected_at || g.updated_at,
          tab: 'gateways',
          tone: '#16a34a',
        });
      } else if (g.status === 'PAUSED') {
        list.push({
          id: `pasarela-${g.id}-pausada`,
          title: `Pasarela ${name} pausada`,
          detail: `${storeName(g.tenant_id)} tiene ${name} pausada.`,
          date: g.updated_at || g.connected_at,
          tab: 'gateways',
          tone: '#d97706',
        });
      }
    });

    wavaStores.forEach((w) => {
      if (w.status === 'CONNECTED') {
        list.push({
          id: `wava-${w.id}-conectada`,
          title: 'Wava conectado',
          detail: `${storeName(w.tenant_id)} conectó Wava (Nequi y Bre-B).`,
          date: w.connected_at || w.updated_at,
          tab: 'gateways',
          tone: '#16a34a',
        });
      } else if (w.status === 'PAUSED') {
        list.push({
          id: `wava-${w.id}-pausada`,
          title: 'Wava pausado',
          detail: `${storeName(w.tenant_id)} tiene Wava pausado.`,
          date: w.updated_at || w.connected_at,
          tab: 'gateways',
          tone: '#d97706',
        });
      }
    });

    return list.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)).slice(0, 30);
  }, [tenants, gateways, wavaStores, formatMoney]);

  const unread = notifications.filter((n) => !readIds.includes(n.id));

  const persistRead = (ids) => {
    setReadIds(ids);
    try { localStorage.setItem(READ_KEY, JSON.stringify(ids.slice(-200))); } catch { /* ignore */ }
  };

  const openNotification = (n) => {
    if (!readIds.includes(n.id)) persistRead([...readIds, n.id]);
    setOpen(false);
    if (setActiveTab && n.tab) setActiveTab(n.tab);
  };

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Avisos"
        aria-expanded={open}
        style={{ position: 'relative', border: '1px solid #e2e8f0', backgroundColor: open ? '#eff6ff' : '#ffffff', borderRadius: '10px', padding: '8px', cursor: 'pointer', display: 'flex' }}
        title="Avisos"
      >
        <Bell size={17} color="#475569" />
        {unread.length > 0 && (
          <span style={{ position: 'absolute', top: '-4px', right: '-4px', backgroundColor: '#ef4444', color: '#fff', fontSize: '0.62rem', fontWeight: 900, minWidth: '16px', height: '16px', padding: '0 4px', borderRadius: '999px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>
            {unread.length > 9 ? '9+' : unread.length}
          </span>
        )}
      </button>

      {open && (
        <div
          role="menu"
          style={{
            position: 'absolute', top: 'calc(100% + 10px)', right: 0, zIndex: 60,
            width: isMobile ? 'min(320px, calc(100vw - 32px))' : '360px',
            backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px',
            boxShadow: '0 18px 44px rgba(11, 21, 40, 0.16)', overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '13px 16px', borderBottom: '1px solid #e2e8f0' }}>
            <strong style={{ fontSize: '0.9rem', color: '#0b1528' }}>Avisos</strong>
            {unread.length > 0 && (
              <button
                type="button"
                onClick={() => persistRead([...new Set([...readIds, ...notifications.map((n) => n.id)])])}
                style={{ display: 'flex', alignItems: 'center', gap: '5px', border: 'none', background: 'none', color: '#0050f0', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer', padding: 0 }}
              >
                <CheckCheck size={14} /> Marcar todos como leídos
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div style={{ padding: '26px 20px', textAlign: 'center' }}>
              <Bell size={22} color="#94a3b8" style={{ margin: '0 auto 8px' }} />
              <p style={{ margin: 0, fontSize: '0.86rem', fontWeight: 700, color: '#0b1528' }}>No tienes avisos por ahora</p>
              <p style={{ margin: '5px 0 0', fontSize: '0.79rem', color: '#64748b', lineHeight: 1.45 }}>
                Aquí verás tiendas nuevas, pruebas o planes por vencer, pagos y pasarelas conectadas.
              </p>
            </div>
          ) : (
            <div style={{ maxHeight: '380px', overflowY: 'auto' }}>
              {notifications.map((n) => {
                const isRead = readIds.includes(n.id);
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => openNotification(n)}
                    style={{
                      display: 'flex', gap: '11px', width: '100%', textAlign: 'left', cursor: 'pointer',
                      padding: '12px 16px', border: 'none', borderBottom: '1px solid #f1f5f9',
                      backgroundColor: isRead ? '#ffffff' : '#f8fbff', boxSizing: 'border-box',
                    }}
                  >
                    <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: isRead ? '#cbd5e1' : n.tone, marginTop: '5px', flexShrink: 0 }} />
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontSize: '0.84rem', fontWeight: isRead ? 600 : 800, color: '#0b1528' }}>{n.title}</span>
                      <span style={{ display: 'block', fontSize: '0.79rem', color: '#475569', lineHeight: 1.4, marginTop: '2px' }}>{n.detail}</span>
                      <span style={{ display: 'block', fontSize: '0.72rem', color: '#94a3b8', marginTop: '3px' }}>{relativeDate(n.date)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
