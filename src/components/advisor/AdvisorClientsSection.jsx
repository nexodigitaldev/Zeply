import React, { useState, useMemo } from 'react';
import { Search, MessageCircle, Mail, ExternalLink, ArrowUpRight } from 'lucide-react';
import { formatCOP } from '../../lib/plansCatalog';

const PLAN_LABELS = {
  FREE_TRIAL: 'Prueba Gratis (7d)',
  BASIC: 'Plan Básico',
  STARTER: 'Plan Starter',
  PRO: 'Plan Pro VIP',
};

export default function AdvisorClientsSection({ myTenants = [], myCommissions = [] }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const commissionStatsByTenant = useMemo(() => {
    const map = {};
    myCommissions.forEach((c) => {
      if (!map[c.tenant_id]) {
        map[c.tenant_id] = { totalCOP: 0, count: 0, lastUpgrade: null };
      }
      map[c.tenant_id].totalCOP += Number(c.commission_amount_cop || 0);
      map[c.tenant_id].count += 1;
      if ((c.event_type === 'UPGRADE' || c.event_type === 'DOWNGRADE') && !map[c.tenant_id].lastUpgrade) {
        map[c.tenant_id].lastUpgrade = `${PLAN_LABELS[c.previous_plan] || c.previous_plan} → ${PLAN_LABELS[c.plan_id] || c.plan_id}`;
      }
    });
    return map;
  }, [myCommissions]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return myTenants.filter((t) => {
      const isTrial = t.status === 'TRIAL' || t.plan === 'FREE_TRIAL';
      if (statusFilter === 'ACTIVE' && (t.status !== 'ACTIVE' || isTrial)) return false;
      if (statusFilter === 'TRIAL' && !isTrial) return false;
      if (statusFilter === 'SUSPENDED' && t.status !== 'SUSPENDED') return false;
      if (!q) return true;
      return (
        String(t.name || '').toLowerCase().includes(q) ||
        String(t.owner_name || '').toLowerCase().includes(q) ||
        String(t.owner_email || '').toLowerCase().includes(q) ||
        String(t.whatsapp || '').toLowerCase().includes(q)
      );
    });
  }, [myTenants, search, statusFilter]);

  return (
    <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
            Mis Clientes & Seguimiento ({filtered.length})
          </h2>
          <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '3px 0 0' }}>
            Datos completos para seguimiento, tiendas en prueba y cambios de plan en tiempo real
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text"
              placeholder="Buscar tienda, nombre o correo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: '8px 12px 8px 30px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem', width: '220px' }}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: '8px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem', fontWeight: 700, backgroundColor: '#ffffff' }}
          >
            <option value="ALL">Todos ({myTenants.length})</option>
            <option value="ACTIVE">Planes Activos</option>
            <option value="TRIAL">En Prueba Gratis (7 días)</option>
            <option value="SUSPENDED">Suspendidos</option>
          </select>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.83rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.73rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '10px' }}>Tienda</th>
              <th style={{ padding: '10px' }}>Cliente / Titular</th>
              <th style={{ padding: '10px' }}>WhatsApp & Correo</th>
              <th style={{ padding: '10px' }}>Plan & Cambios</th>
              <th style={{ padding: '10px' }}>Estado</th>
              <th style={{ padding: '10px', textAlign: 'right' }}>Comisión Generada</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ padding: '28px', textAlign: 'center', color: '#64748b' }}>
                  No hay clientes vinculados con ese criterio.
                </td>
              </tr>
            ) : (
              filtered.map((t) => {
                const isTrial = t.status === 'TRIAL' || t.plan === 'FREE_TRIAL';
                const stats = commissionStatsByTenant[t.id] || { totalCOP: 0, count: 0, lastUpgrade: null };
                const cleanWa = String(t.whatsapp || '').replace(/\D/g, '');
                const waUrl = `https://wa.me/${cleanWa.startsWith('57') ? cleanWa : `57${cleanWa}`}?text=${encodeURIComponent(
                  `Hola ${t.owner_name || ''}, te escribe tu asesora de Zeply para apoyarte con tu tienda ${t.name}.`
                )}`;

                return (
                  <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '12px 10px' }}>
                      <div style={{ fontWeight: 800, color: '#0b1528' }}>{t.name}</div>
                      <a href={`/tienda/${t.slug}`} target="_blank" rel="noreferrer" style={{ fontSize: '0.73rem', color: '#0050f0', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        /tienda/{t.slug} <ExternalLink size={11} />
                      </a>
                    </td>
                    <td style={{ padding: '12px 10px', fontWeight: 700, color: '#1e293b' }}>
                      {t.owner_name || 'Titular registrado'}
                    </td>
                    <td style={{ padding: '12px 10px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <a href={waUrl} target="_blank" rel="noreferrer" style={{ color: '#16a34a', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <MessageCircle size={13} /> +{t.whatsapp}
                        </a>
                        {t.owner_email && (
                          <a href={`mailto:${t.owner_email}`} style={{ color: '#475569', fontSize: '0.76rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            <Mail size={12} /> {t.owner_email}
                          </a>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '12px 10px' }}>
                      <div style={{ fontWeight: 800, color: '#0b1528' }}>{PLAN_LABELS[t.plan] || t.plan}</div>
                      {stats.lastUpgrade && (
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7c3aed', display: 'inline-flex', alignItems: 'center', gap: '2px', marginTop: '2px' }}>
                          <ArrowUpRight size={12} /> Cambió: {stats.lastUpgrade}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '12px 10px' }}>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          padding: '3px 9px',
                          borderRadius: '999px',
                          backgroundColor: isTrial ? '#fef3c7' : t.status === 'ACTIVE' ? '#dcfce7' : '#fef2f2',
                          color: isTrial ? '#b45309' : t.status === 'ACTIVE' ? '#15803d' : '#dc2626',
                        }}
                      >
                        {isTrial ? 'Prueba 7d' : t.status === 'ACTIVE' ? 'Activo' : 'Suspendido'}
                      </span>
                    </td>
                    <td style={{ padding: '12px 10px', textAlign: 'right' }}>
                      <div style={{ fontWeight: 900, color: stats.totalCOP > 0 ? '#16a34a' : '#94a3b8' }}>
                        {formatCOP(stats.totalCOP)}
                      </div>
                      <div style={{ fontSize: '0.71rem', color: '#64748b' }}>{stats.count} pago(s)</div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
