import React from 'react';
import { ShieldCheck, Ban, Database, Lock, MessageCircle, Rocket, LogOut } from 'lucide-react';

export function MasterSidebarContent({
  navItems,
  activeTab,
  setActiveTab,
  setMobileMenuOpen,
  handleLogout,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', backgroundColor: '#ffffff' }}>
      <div>
        <div style={{ padding: '22px 20px 16px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <img src="/zeply-logo.png" alt="Zeply" style={{ height: '38px', width: 'auto' }} />
        </div>
        <div style={{ padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '10px 13px',
                  borderRadius: '12px',
                  border: 'none',
                  background: isActive ? 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)' : 'transparent',
                  color: isActive ? '#ffffff' : '#475569',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 600,
                  cursor: 'pointer',
                  textAlign: 'left',
                  boxShadow: isActive ? '0 4px 14px rgba(0, 80, 240, 0.28)' : 'none',
                  transition: 'all 0.15s ease',
                  fontFamily: 'inherit',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
                  <Icon size={18} strokeWidth={isActive ? 2.2 : 1.9} />
                  <span>{item.label}</span>
                </div>
                {typeof item.badge === 'number' && (
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '2px 7px', borderRadius: '999px', backgroundColor: isActive ? 'rgba(255,255,255,0.22)' : '#f1f5f9', color: isActive ? '#ffffff' : '#64748b' }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ padding: '14px', borderTop: '1px solid #f1f5f9', backgroundColor: '#fcfdfe', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', borderRadius: '16px', padding: '14px 12px', textAlign: 'center', border: '1px solid #bfdbfe' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px', boxShadow: '0 4px 10px rgba(0, 80, 240, 0.12)' }}>
            <Rocket size={18} color="#0050f0" />
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0b1528', marginBottom: '8px' }}>
            Haz crecer tu plataforma
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveTab('plans');
              setMobileMenuOpen(false);
            }}
            style={{ width: '100%', padding: '7px 10px', borderRadius: '9px', border: 'none', background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', fontWeight: 800, fontSize: '0.76rem', cursor: 'pointer' }}
          >
            Ver planes →
          </button>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', padding: '9px 12px', borderRadius: '10px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
        >
          <LogOut size={15} />
          <span>Cerrar Sesión</span>
        </button>
        <div style={{ textAlign: 'center', fontSize: '0.7rem', color: '#94a3b8' }}>v2.7.0</div>
      </div>
    </div>
  );
}

export function MasterUsersTab({ tenants }) {
  return (
    <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0' }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>
        Usuarios & Propietarios ({tenants.length})
      </h2>
      <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 18px' }}>
        Cuentas registradas en la plataforma con acceso al panel de comercio.
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.74rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '10px' }}>Tienda / Titular</th>
              <th style={{ padding: '10px' }}>WhatsApp</th>
              <th style={{ padding: '10px' }}>Correo</th>
              <th style={{ padding: '10px' }}>Plan</th>
              <th style={{ padding: '10px' }}>Registro</th>
              <th style={{ padding: '10px' }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map((t) => (
              <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '12px 10px' }}>
                  <div style={{ fontWeight: 800, color: '#0b1528' }}>{t.name}</div>
                  {t.owner_name && <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{t.owner_name}</div>}
                </td>
                <td style={{ padding: '12px 10px', color: '#16a34a', fontWeight: 700 }}>+{t.whatsapp}</td>
                <td style={{ padding: '12px 10px', color: '#475569' }}>{t.owner_email || '—'}</td>
                <td style={{ padding: '12px 10px' }}>{t.plan}</td>
                <td style={{ padding: '12px 10px', color: '#64748b' }}>
                  {t.created_at ? new Date(t.created_at).toLocaleDateString('es-CO') : 'Reciente'}
                </td>
                <td style={{ padding: '12px 10px' }}>{t.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function MasterAuditTab({ auditLogs, auditFilter, setAuditFilter }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
        {[
          { title: 'Rate Limit Activo', sub: 'Máx. 3 intentos / 30 min', icon: Lock, bg: '#dcfce7', color: '#16a34a' },
          { title: 'Sanitización SQLi & XSS', sub: 'Entradas filtradas y validadas', icon: ShieldCheck, bg: '#eff6ff', color: '#0050f0' },
          { title: 'Rutas Blindadas', sub: '/admin y /dashboard bloqueadas', icon: Ban, bg: '#e0f2fe', color: '#0284c7' },
          { title: 'Cabeceras HTTP', sub: 'CSP, HSTS & X-Frame DENY', icon: Database, bg: '#ecfdf5', color: '#10b981' },
        ].map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.title} style={{ backgroundColor: '#ffffff', borderRadius: '14px', padding: '18px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: c.bg, color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0b1528' }}>{c.title}</div>
                <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{c.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Registro de Auditoría en Tiempo Real</h3>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['ALL', 'SUCCESS', 'WARNING', 'BLOCKED'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setAuditFilter(st)}
                style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer', backgroundColor: auditFilter === st ? '#0050f0' : '#ffffff', color: auditFilter === st ? '#ffffff' : '#475569' }}
              >
                {st === 'ALL' ? 'Todos' : st}
              </button>
            ))}
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.72rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '10px' }}>Fecha</th>
                <th style={{ padding: '10px' }}>Actor</th>
                <th style={{ padding: '10px' }}>Acción</th>
                <th style={{ padding: '10px' }}>Estado</th>
                <th style={{ padding: '10px' }}>Detalle</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs
                .filter((l) => auditFilter === 'ALL' || l.status === auditFilter)
                .map((log) => (
                  <tr key={log.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '11px 10px', color: '#64748b', whiteSpace: 'nowrap' }}>{new Date(log.timestamp).toLocaleString('es-CO')}</td>
                    <td style={{ padding: '11px 10px', fontWeight: 700, color: '#0b1528' }}>{log.actor}</td>
                    <td style={{ padding: '11px 10px', fontWeight: 700, color: '#0050f0' }}>{log.action}</td>
                    <td style={{ padding: '11px 10px' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '3px 8px', borderRadius: '6px', backgroundColor: log.status === 'BLOCKED' ? '#fef2f2' : log.status === 'WARNING' ? '#fffbeb' : '#dcfce7', color: log.status === 'BLOCKED' ? '#dc2626' : log.status === 'WARNING' ? '#d97706' : '#15803d' }}>
                        {log.status}
                      </span>
                    </td>
                    <td style={{ padding: '11px 10px', color: '#475569' }}>{log.details}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function MasterSettingsTab({
  isMobile,
  systemSettings,
  setSystemSettings,
  handleSaveSettings,
  isSupabaseLive,
  supabaseError,
}) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.4fr 1fr', gap: '20px', alignItems: 'start' }}>
      <form onSubmit={handleSaveSettings} style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Parámetros Globales de Zeply</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '5px' }}>Nombre del Software</label>
            <input type="text" value={systemSettings.platformName} onChange={(e) => setSystemSettings({ ...systemSettings, platformName: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '5px' }}>WhatsApp Soporte Central</label>
            <input type="text" value={systemSettings.supportWhatsapp} onChange={(e) => setSystemSettings({ ...systemSettings, supportWhatsapp: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '5px' }}>Días de Prueba Gratis</label>
            <input type="number" value={systemSettings.trialDays} onChange={(e) => setSystemSettings({ ...systemSettings, trialDays: Number(e.target.value) })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }} />
          </div>
        </div>
        <button type="submit" style={{ alignSelf: 'flex-start', padding: '11px 22px', borderRadius: '10px', background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', border: 'none', fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer' }}>
          Guardar Configuración Global
        </button>
      </form>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0', fontSize: '0.84rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Infraestructura & Base de Datos</h3>
        <div>Estado Supabase: <strong style={{ color: isSupabaseLive ? '#16a34a' : '#dc2626' }}>{isSupabaseLive ? '● Conectado' : '● Desconectado'}</strong></div>
        {supabaseError && <div style={{ color: '#dc2626', fontSize: '0.76rem' }}>Error: {supabaseError}</div>}
        <div>Aislamiento Multi-Tenant: <strong>RLS Activo</strong></div>
        <div>Ruta Protegida: <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>/zeply-core-v9x</code></div>
      </div>
    </div>
  );
}

export function MasterSupportTab({ supportWhatsapp }) {
  return (
    <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '28px', border: '1px solid #e2e8f0', maxWidth: '640px' }}>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528', margin: '0 0 8px' }}>Centro de Soporte Zeply</h2>
      <p style={{ fontSize: '0.86rem', color: '#64748b', margin: '0 0 20px' }}>
        Canal directo para atención de comercios y asistencia técnica prioritaria.
      </p>
      <a
        href={`https://wa.me/57${(supportWhatsapp || '3184804720').replace(/\D/g, '')}`}
        target="_blank"
        rel="noreferrer"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 20px', borderRadius: '12px', backgroundColor: '#16a34a', color: '#ffffff', fontWeight: 800, fontSize: '0.9rem', textDecoration: 'none' }}
      >
        <MessageCircle size={18} />
        <span>Abrir WhatsApp de Soporte (+57 {supportWhatsapp})</span>
      </a>
    </div>
  );
}
