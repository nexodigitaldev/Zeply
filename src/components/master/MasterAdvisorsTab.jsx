import React, { useState, useEffect } from 'react';
import {
  UserPlus,
  Link2,
  Copy,
  Check,
  Calendar,
  DollarSign,
  Send,
  Eye,
  Users,
  TrendingUp,
  AlertTriangle,
  Percent,
  Building2,
} from 'lucide-react';
import {
  DEFAULT_PLATFORM_PLANS,
  fetchPlatformPlans,
  formatCOP,
  savePlatformPlan,
} from '../../lib/plansCatalog';
import {
  fetchAdvisorsWithStats,
  getCurrentPeriodMonth,
  getDaysInPeriodMonth,
} from '../../lib/advisorService';
import {
  AdvisorDetailModal,
  CreateAdvisorModal,
  PayoutTransferModal,
} from './MasterAdvisorModals';

const MIGRATION_HINT_PATH = 'supabase/migrations/20261202_advisors_system.sql';

export default function MasterAdvisorsTab({ advisorsState, onReloadAdvisors, showToast }) {
  const [periodMonth, setPeriodMonth] = useState(getCurrentPeriodMonth());
  const [plans, setPlans] = useState(DEFAULT_PLATFORM_PLANS);
  const [editingCommission, setEditingCommission] = useState({});
  const [copiedKey, setCopiedKey] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [detailEntry, setDetailEntry] = useState(null);
  const [payoutEntry, setPayoutEntry] = useState(null);

  useEffect(() => {
    fetchPlatformPlans().then(({ plans: live }) => {
      setPlans(live);
      const map = {};
      live.forEach((p) => {
        map[p.id] = p.commissionPct;
      });
      setEditingCommission(map);
    });
  }, []);

  useEffect(() => {
    onReloadAdvisors?.(periodMonth);
  }, [periodMonth]);

  const originUrl = typeof window !== 'undefined' ? window.location.origin : 'https://tienda-zeply.vercel.app';
  const advisorRegisterLink = `${originUrl}/asesoras/registro`;
  const advisorLoginLink = `${originUrl}/asesoras/login`;

  const copyText = (text, key, msg) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    showToast(msg);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const handleQuickSaveCommission = async (plan) => {
    const nextPct = Number(editingCommission[plan.id] ?? plan.commissionPct);
    const { plan: updated, error } = await savePlatformPlan({ ...plan, commissionPct: nextPct });
    if (error) {
      showToast(`Error guardando comisión en BD: ${error.message}`);
      return;
    }
    setPlans((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showToast(`Comisión de ${updated.name} actualizada a ${updated.commissionPct}%.`);
  };

  const advisors = advisorsState?.advisors || [];
  const missingSchema = advisorsState?.missingSchema;

  const totalPendingCOP = advisors.reduce((s, a) => s + a.stats.availableBalanceCOP, 0);
  const totalTodayCOP = advisors.reduce((s, a) => s + a.stats.todayCommissionCOP, 0);
  const totalLinkedTenants = advisors.reduce((s, a) => s + a.stats.totalTenants, 0);
  const totalDaysInMonth = getDaysInPeriodMonth(periodMonth);
  const currentDay = Math.min(totalDaysInMonth, new Date().getDate());

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0b1528', margin: 0, letterSpacing: '-0.02em' }}>
            Equipo de Asesoras & Comisiones
          </h2>
          <p style={{ fontSize: '0.86rem', color: '#64748b', margin: '3px 0 0' }}>
            Control del día 1 al día {totalDaysInMonth}, vínculos permanentes de tiendas, cuentas bancarias y transferencias
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', backgroundColor: '#ffffff', padding: '8px 12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <Calendar size={15} color="#0050f0" />
            <input
              type="month"
              value={periodMonth}
              onChange={(e) => setPeriodMonth(e.target.value)}
              style={{ border: 'none', background: 'none', fontSize: '0.82rem', fontWeight: 700, color: '#0b1528', outline: 'none' }}
            />
          </div>

          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '10px 16px',
              borderRadius: '11px',
              border: 'none',
              background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '0.84rem',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(0, 80, 240, 0.25)',
            }}
          >
            <UserPlus size={16} />
            <span>Registrar Asesora Manual</span>
          </button>
        </div>
      </div>

      {/* Aviso si falta ejecutar SQL en Supabase */}
      {missingSchema && (
        <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '16px', padding: '16px 18px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#92400e', fontSize: '0.83rem' }}>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Falta aplicar la migración en Supabase:</strong> Ejecuta el archivo{' '}
              <code style={{ backgroundColor: '#fef3c7', padding: '2px 6px', borderRadius: '5px' }}>{MIGRATION_HINT_PATH}</code> en el SQL Editor de tu proyecto Supabase para habilitar tablas de asesoras, comisiones y comprobantes en vivo.
            </div>
          </div>
          <button type="button" onClick={() => onReloadAdvisors?.(periodMonth)} style={{ padding: '8px 14px', borderRadius: '9px', border: '1px solid #f59e0b', backgroundColor: '#ffffff', color: '#92400e', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}>
            Reintentar Conexión
          </button>
        </div>
      )}

      {/* Tarjeta Links de Invitación & Acceso */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 22px', border: '1px solid #e2e8f0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
        <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '12px 14px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#0050f0', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Link2 size={14} /> Link de Registro para Nuevas Asesoras
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ fontSize: '0.78rem', color: '#334155', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{advisorRegisterLink}</span>
            <button type="button" onClick={() => copyText(advisorRegisterLink, 'reg', 'Link de registro de asesoras copiado.')} style={{ padding: '6px 10px', borderRadius: '8px', border: 'none', backgroundColor: '#0050f0', color: '#ffffff', fontWeight: 800, fontSize: '0.74rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
              {copiedKey === 'reg' ? <Check size={13} /> : <Copy size={13} />} Copiar
            </button>
          </div>
        </div>

        <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '12px 14px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#0b1528', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Link2 size={14} /> Link Portal Privado de Asesoras
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <span style={{ fontSize: '0.78rem', color: '#334155', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{advisorLoginLink}</span>
            <button type="button" onClick={() => copyText(advisorLoginLink, 'log', 'Link del portal copiado.')} style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#0b1528', fontWeight: 800, fontSize: '0.74rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
              {copiedKey === 'log' ? <Check size={13} /> : <Copy size={13} />} Copiar
            </button>
          </div>
        </div>
      </div>

      {/* KPIs Globales */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
        {[
          { label: 'Asesoras Activas', val: advisors.length, icon: Users, bg: '#eff6ff', color: '#0050f0' },
          { label: 'Tiendas Vinculadas', val: totalLinkedTenants, icon: TrendingUp, bg: '#e0f2fe', color: '#0284c7' },
          { label: 'Acumulado Comisiones Hoy', val: formatCOP(totalTodayCOP), icon: DollarSign, bg: '#ecfdf5', color: '#16a34a' },
          { label: 'Por Transferir (Disponible)', val: formatCOP(totalPendingCOP), icon: Send, bg: '#fef3c7', color: '#d97706' },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: k.bg, color: k.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>{k.label}</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528' }}>{k.val}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ajuste Rápido de Porcentaje de Comisiones por Plan */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 22px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '12px' }}>
          <Percent size={17} color="#0050f0" />
          <h3 style={{ fontSize: '1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Configuración de Comisiones por Plan</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '12px' }}>
          {plans.map((p) => {
            const pctVal = Number(editingCommission[p.id] ?? p.commissionPct);
            const copVal = Math.round((p.priceCOP * pctVal) / 100);
            return (
              <div key={p.id} style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '12px 14px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <strong style={{ fontSize: '0.86rem', color: '#0b1528' }}>{p.name}</strong>
                  <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700 }}>{formatCOP(p.priceCOP)}/mes</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="number"
                    min="0"
                    max="80"
                    step="0.5"
                    value={pctVal}
                    onChange={(e) => setEditingCommission({ ...editingCommission, [p.id]: e.target.value })}
                    style={{ width: '74px', padding: '6px 8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontWeight: 800, fontSize: '0.84rem' }}
                  />
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#16a34a', flex: 1 }}>= {formatCOP(copVal)}/venta</span>
                  <button type="button" onClick={() => handleQuickSaveCommission(p)} style={{ padding: '6px 10px', borderRadius: '8px', border: 'none', backgroundColor: '#0050f0', color: '#ffffff', fontWeight: 800, fontSize: '0.74rem', cursor: 'pointer' }}>
                    Guardar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lista de Asesoras con Barra de Progreso Día 1 - 30 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {advisors.length === 0 ? (
          <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '36px', border: '1px solid #e2e8f0', textAlign: 'center', color: '#64748b', fontSize: '0.9rem' }}>
            Aún no hay asesoras registradas. Crea una manualmente o comparte el link de registro.
          </div>
        ) : (
          advisors.map((entry) => {
            const { advisor, stats } = entry;
            const refLink = `${originUrl}/registro?ref=${advisor.referral_code}`;
            return (
              <div key={advisor.id} style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px 22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.05rem' }}>
                      {advisor.full_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: '1.02rem', color: '#0b1528' }}>{advisor.full_name}</strong>
                        <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', borderRadius: '6px', backgroundColor: '#eff6ff', color: '#0050f0' }}>
                          {advisor.referral_code}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                        {advisor.email} • WhatsApp +{advisor.whatsapp}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    <button type="button" onClick={() => copyText(refLink, advisor.id, `Link referido de ${advisor.full_name} copiado.`)} style={{ padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#334155', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      {copiedKey === advisor.id ? <Check size={14} color="#16a34a" /> : <Copy size={14} />} Link Referido
                    </button>
                    <button type="button" onClick={() => setDetailEntry(entry)} style={{ padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#0b1528', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <Eye size={14} color="#0050f0" /> Ver Clientes
                    </button>
                    <button
                      type="button"
                      disabled={stats.availableBalanceCOP <= 0}
                      onClick={() => setPayoutEntry(entry)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '9px',
                        border: 'none',
                        backgroundColor: stats.availableBalanceCOP > 0 ? '#16a34a' : '#e2e8f0',
                        color: stats.availableBalanceCOP > 0 ? '#ffffff' : '#64748b',
                        fontWeight: 800,
                        fontSize: '0.78rem',
                        cursor: stats.availableBalanceCOP > 0 ? 'pointer' : 'not-allowed',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                    >
                      <Send size={14} /> Transferir {formatCOP(stats.availableBalanceCOP)}
                    </button>
                  </div>
                </div>

                {/* Métricas + Datos Bancarios */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '10px', fontSize: '0.8rem' }}>
                  <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '10px' }}>
                    <div style={{ color: '#64748b', fontSize: '0.72rem', fontWeight: 700 }}>Acumulado Hoy</div>
                    <strong style={{ color: '#16a34a', fontSize: '0.96rem' }}>{formatCOP(stats.todayCommissionCOP)}</strong>
                    <span style={{ color: '#64748b', fontSize: '0.72rem' }}> ({stats.todayLicenses} lic.)</span>
                  </div>
                  <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '10px' }}>
                    <div style={{ color: '#64748b', fontSize: '0.72rem', fontWeight: 700 }}>Acumulado Mes ({stats.monthLicenses} lic.)</div>
                    <strong style={{ color: '#0b1528', fontSize: '0.96rem' }}>{formatCOP(stats.monthCommissionCOP)}</strong>
                  </div>
                  <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '10px' }}>
                    <div style={{ color: '#64748b', fontSize: '0.72rem', fontWeight: 700 }}>Tiendas Vinculadas</div>
                    <strong style={{ color: '#0b1528', fontSize: '0.96rem' }}>{stats.activeTenants} activas / {stats.trialTenants} prueba</strong>
                  </div>
                  <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '10px' }}>
                    <div style={{ color: '#64748b', fontSize: '0.72rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Building2 size={12} /> Cuenta Registrada
                    </div>
                    <strong style={{ color: advisor.account_number ? '#0b1528' : '#d97706', fontSize: '0.82rem' }}>
                      {advisor.account_number ? `${advisor.bank_name} • ${advisor.account_number}` : 'Pendiente por registrar'}
                    </strong>
                  </div>
                </div>

                {/* Barra de Progreso Día 1 al Día 30 */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, color: '#475569', marginBottom: '5px' }}>
                    <span>Progreso Mensual (Día 1 al Día {totalDaysInMonth} • Hoy día {currentDay})</span>
                    <span>
                      {formatCOP(stats.monthCommissionCOP)} / {formatCOP(stats.monthlyGoalCOP)} ({stats.progressPct}%)
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '10px', backgroundColor: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${stats.progressPct}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #0050f0 0%, #10b981 100%)',
                        borderRadius: '999px',
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {showCreateModal && (
        <CreateAdvisorModal
          onClose={() => setShowCreateModal(false)}
          onCreated={() => onReloadAdvisors?.(periodMonth)}
          showToast={showToast}
        />
      )}

      {detailEntry && (
        <AdvisorDetailModal
          entry={detailEntry}
          onClose={() => setDetailEntry(null)}
          onRefresh={() => onReloadAdvisors?.(periodMonth)}
          showToast={showToast}
        />
      )}

      {payoutEntry && (
        <PayoutTransferModal
          entry={payoutEntry}
          onClose={() => setPayoutEntry(null)}
          onCompleted={() => onReloadAdvisors?.(periodMonth)}
          showToast={showToast}
        />
      )}
    </div>
  );
}
