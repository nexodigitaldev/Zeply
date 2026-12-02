import React, { useState } from 'react';
import {
  Plus,
  ExternalLink,
  Eye,
  X,
  Calendar,
  MessageCircle,
  RefreshCw,
  UserCheck,
} from 'lucide-react';
import { formatCOP } from '../../lib/plansCatalog';
import { assignTenantToAdvisor, processTenantSubscriptionEvent } from '../../lib/advisorService';

export default function MasterStoresTab({
  filteredTenants,
  allNiches,
  plansConfig,
  advisorsList = [],
  selectedNiche,
  setSelectedNiche,
  selectedPlanFilter,
  setSelectedPlanFilter,
  showCreateModal,
  setShowCreateModal,
  newStore,
  setNewStore,
  detailModalStore,
  setDetailModalStore,
  handleCreateTenant,
  handleToggleStoreStatus,
  onStoreMutated,
  formatMoney,
  showToast,
}) {
  const [selectedCycle, setSelectedCycle] = useState('MONTHLY');
  const [processingSub, setProcessingSub] = useState(false);

  const advisorMap = advisorsList.reduce((acc, item) => {
    const adv = item.advisor || item;
    if (adv?.id) acc[adv.id] = adv;
    return acc;
  }, {});

  const handleAssignAdvisor = async (storeObj, advisorId) => {
    const adv = advisorMap[advisorId] || null;
    const { tenant, error } = await assignTenantToAdvisor(storeObj.id, adv?.id || null, adv?.referral_code || null);
    if (error) {
      showToast(`Error vinculando asesora: ${error.message}`);
      return;
    }
    if (tenant) {
      setDetailModalStore((prev) => ({ ...prev, advisor_id: tenant.advisor_id, advisor_code: tenant.advisor_code }));
      onStoreMutated?.();
      showToast(adv ? `Tienda vinculada a ${adv.full_name}.` : 'Vínculo de asesora removido.');
    }
  };

  const handleAdminPlanAction = async (storeObj, newPlanId, isRenewal = false) => {
    setProcessingSub(true);
    const result = await processTenantSubscriptionEvent({
      tenant: storeObj,
      newPlanId,
      billingCycle: selectedCycle,
      eventTypeOverride: isRenewal ? 'RENEWAL' : null,
    });
    setProcessingSub(false);

    if (result.error) {
      showToast(`Error actualizando suscripción: ${result.error.message}`);
      return;
    }

    if (result.tenant) {
      setDetailModalStore((prev) => ({
        ...prev,
        ...result.tenant,
        monthlyFeeCOP: plansConfig[result.tenant.plan]?.priceCOP || 0,
      }));
      onStoreMutated?.();
      showToast(
        result.commission
          ? `${isRenewal ? 'Renovación' : 'Plan'} aplicado. Comisión generada: ${formatCOP(result.commission.commission_amount_cop)}.`
          : `${isRenewal ? 'Renovación' : 'Plan'} actualizado en base de datos.`
      );
    }
  };

  return (
    <>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
              Directorio de Tiendas ({filteredTenants.length})
            </h2>
            <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '3px 0 0' }}>
              Gestiona planes, renovaciones, estado y la asesora vinculada a cada comercio.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <select value={selectedNiche} onChange={(e) => setSelectedNiche(e.target.value)} style={{ padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.84rem', backgroundColor: '#ffffff' }}>
              {allNiches.map((n) => (
                <option key={n.id} value={n.id}>{n.label}</option>
              ))}
            </select>
            <select value={selectedPlanFilter} onChange={(e) => setSelectedPlanFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.84rem', backgroundColor: '#ffffff' }}>
              <option value="all">Todos los Planes</option>
              {Object.values(plansConfig).map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '9px', border: 'none', background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)', color: '#fff', fontWeight: 800, fontSize: '0.82rem', cursor: 'pointer' }}
            >
              <Plus size={15} /> Nueva Tienda
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.84rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.74rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '12px 10px' }}>Tienda & Titular</th>
                <th style={{ padding: '12px 10px' }}>Asesora</th>
                <th style={{ padding: '12px 10px' }}>WhatsApp</th>
                <th style={{ padding: '12px 10px' }}>Plan Actual</th>
                <th style={{ padding: '12px 10px' }}>Estado</th>
                <th style={{ padding: '12px 10px', textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredTenants.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ padding: '32px', textAlign: 'center', color: '#64748b' }}>
                    No se encontraron tiendas con los filtros actuales.
                  </td>
                </tr>
              ) : (
                filteredTenants.map((t) => {
                  const planInfo = plansConfig[t.plan] || plansConfig.BASIC;
                  const isActive = t.status === 'ACTIVE';
                  const isTrial = t.status === 'TRIAL' || t.plan === 'FREE_TRIAL';
                  const linkedAdv = t.advisor_id ? advisorMap[t.advisor_id] : null;
                  return (
                    <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '14px 10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ width: '34px', height: '34px', borderRadius: '9px', backgroundColor: t.primary_color || '#0050f0', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
                            {(t.name || 'T').charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div style={{ fontWeight: 800, color: '#0b1528' }}>{t.name}</div>
                            <div style={{ fontSize: '0.73rem', color: '#64748b' }}>
                              /tienda/{t.slug}{t.owner_name ? ` • ${t.owner_name}` : ''}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '14px 10px' }}>
                        {linkedAdv ? (
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0050f0', backgroundColor: '#eff6ff', padding: '4px 9px', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            <UserCheck size={13} /> {linkedAdv.full_name}
                          </span>
                        ) : (
                          <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Directa</span>
                        )}
                      </td>
                      <td style={{ padding: '14px 10px' }}>
                        <a href={`https://wa.me/57${(t.whatsapp || '').replace(/\D/g, '')}`} target="_blank" rel="noreferrer" style={{ color: '#16a34a', fontWeight: 700, textDecoration: 'none' }}>
                          +{t.whatsapp}
                        </a>
                      </td>
                      <td style={{ padding: '14px 10px' }}>
                        <span style={{ fontSize: '0.74rem', fontWeight: 800, padding: '4px 10px', borderRadius: '8px', backgroundColor: planInfo.bg, color: planInfo.color }}>
                          {planInfo.name}
                        </span>
                      </td>
                      <td style={{ padding: '14px 10px' }}>
                        <span
                          style={{
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            padding: '4px 10px',
                            borderRadius: '999px',
                            backgroundColor: isTrial ? '#fef3c7' : isActive ? '#dcfce7' : '#fef2f2',
                            color: isTrial ? '#b45309' : isActive ? '#15803d' : '#dc2626',
                          }}
                        >
                          {isTrial ? 'Prueba 7d' : isActive ? 'Operando' : 'Suspendida'}
                        </span>
                      </td>
                      <td style={{ padding: '14px 10px', textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '8px' }}>
                          <button type="button" onClick={() => setDetailModalStore(t)} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#0b1528', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                            <Eye size={14} color="#0050f0" />
                            <span>Ver Detalle</span>
                          </button>
                          <button type="button" onClick={() => window.open(`/tienda/${t.slug}`, '_blank')} style={{ display: 'inline-flex', alignItems: 'center', padding: '7px 10px', borderRadius: '8px', border: 'none', backgroundColor: '#eff6ff', color: '#0050f0', cursor: 'pointer' }}>
                            <ExternalLink size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL DETALLE DE TIENDA */}
      {detailModalStore && (
        <div onClick={() => setDetailModalStore(null)} style={{ position: 'fixed', inset: 0, zIndex: 120, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '540px', backgroundColor: '#ffffff', borderRadius: '20px', padding: '26px', boxShadow: '0 25px 50px rgba(0,0,0,0.25)', borderTop: '5px solid #0050f0', maxHeight: '92vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: detailModalStore.primary_color || '#0050f0', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>
                  {(detailModalStore.name || 'T').charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>{detailModalStore.name}</h3>
                  <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    /tienda/{detailModalStore.slug}{detailModalStore.owner_email ? ` • ${detailModalStore.owner_email}` : ''}
                  </span>
                </div>
              </div>
              <button onClick={() => setDetailModalStore(null)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '14px' }}>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>PRODUCTOS</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900 }}>{detailModalStore.productsCount || 0}</div>
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>PEDIDOS</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900 }}>{detailModalStore.ordersCount || 0}</div>
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>VENTAS</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#16a34a' }}>{formatMoney(detailModalStore.baseSalesCOP)}</div>
              </div>
            </div>

            <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '14px', border: '1px solid #e2e8f0', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#475569' }}>Asesora Vinculada:</span>
                <select
                  value={detailModalStore.advisor_id || ''}
                  onChange={(e) => handleAssignAdvisor(detailModalStore, e.target.value)}
                  style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700, backgroundColor: '#ffffff', maxWidth: '240px' }}
                >
                  <option value="">Sin asesora (Registro directo)</option>
                  {advisorsList.map((item) => {
                    const adv = item.advisor || item;
                    return (
                      <option key={adv.id} value={adv.id}>
                        {adv.full_name} ({adv.referral_code})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#475569' }}>Ciclo de Pago:</span>
                <select value={selectedCycle} onChange={(e) => setSelectedCycle(e.target.value)} style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700, backgroundColor: '#ffffff' }}>
                  <option value="MONTHLY">Mensual (1 mes)</option>
                  <option value="BIMONTHLY">2 Meses Anticipados (-10%/-15%)</option>
                  <option value="ANNUAL">Plan Anual (-$150.000 Pro VIP)</option>
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#475569' }}>Cambiar Plan (+ Comisión):</span>
                <select
                  disabled={processingSub}
                  value={detailModalStore.plan}
                  onChange={(e) => handleAdminPlanAction(detailModalStore, e.target.value, false)}
                  style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700, backgroundColor: '#ffffff' }}
                >
                  {Object.values(plansConfig).map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({formatMoney(p.priceCOP)}/mes)</option>
                  ))}
                </select>
              </div>

              {detailModalStore.plan !== 'FREE_TRIAL' && (
                <button
                  type="button"
                  disabled={processingSub}
                  onClick={() => handleAdminPlanAction(detailModalStore, detailModalStore.plan, true)}
                  style={{ padding: '9px 14px', borderRadius: '10px', border: 'none', backgroundColor: '#16a34a', color: '#ffffff', fontWeight: 800, fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <RefreshCw size={14} />
                  <span>{processingSub ? 'Procesando...' : 'Registrar Renovación de Plan (Generar Comisión)'}</span>
                </button>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Calendar size={14} /> Registro:</span>
                <strong style={{ color: '#0b1528' }}>{detailModalStore.created_at ? new Date(detailModalStore.created_at).toLocaleDateString('es-CO') : 'Reciente'}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button type="button" onClick={() => window.open(`/tienda/${detailModalStore.slug}`, '_blank')} style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', backgroundColor: '#0050f0', color: '#fff', fontWeight: 800, fontSize: '0.84rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <ExternalLink size={15} /> Ver Tienda
              </button>
              <a href={`https://wa.me/57${(detailModalStore.whatsapp || '').replace(/\D/g, '')}`} target="_blank" rel="noreferrer" style={{ flex: 1, padding: '10px', borderRadius: '10px', backgroundColor: '#16a34a', color: '#fff', fontWeight: 800, fontSize: '0.84rem', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <MessageCircle size={15} /> WhatsApp
              </a>
              <button type="button" onClick={() => handleToggleStoreStatus(detailModalStore)} style={{ padding: '10px 14px', borderRadius: '10px', border: '1px solid #e2e8f0', backgroundColor: detailModalStore.status === 'ACTIVE' ? '#fef2f2' : '#ecfdf5', color: detailModalStore.status === 'ACTIVE' ? '#dc2626' : '#16a34a', fontWeight: 800, fontSize: '0.84rem', cursor: 'pointer' }}>
                {detailModalStore.status === 'ACTIVE' ? 'Suspender' : 'Reactivar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL REGISTRO MANUAL DE TIENDA */}
      {showCreateModal && (
        <div onClick={() => setShowCreateModal(false)} style={{ position: 'fixed', inset: 0, zIndex: 120, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '470px', backgroundColor: '#ffffff', borderRadius: '20px', padding: '26px', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Registrar Tienda Manual</h3>
              <button onClick={() => setShowCreateModal(false)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
              <input type="text" required placeholder="Nombre de la Tienda *" value={newStore.name} onChange={(e) => setNewStore({ ...newStore, name: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <input type="text" placeholder="Nombre Titular" value={newStore.ownerName || ''} onChange={(e) => setNewStore({ ...newStore, ownerName: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.84rem', boxSizing: 'border-box' }} />
                <input type="email" placeholder="Correo Titular" value={newStore.ownerEmail || ''} onChange={(e) => setNewStore({ ...newStore, ownerEmail: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.84rem', boxSizing: 'border-box' }} />
              </div>
              <input type="text" required placeholder="WhatsApp (10 dígitos) *" value={newStore.whatsapp} onChange={(e) => setNewStore({ ...newStore, whatsapp: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <select value={newStore.niche} onChange={(e) => setNewStore({ ...newStore, niche: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.83rem', backgroundColor: '#ffffff' }}>
                  {allNiches.filter((n) => n.id !== 'all').map((n) => (<option key={n.id} value={n.id}>{n.label}</option>))}
                </select>
                <select value={newStore.plan} onChange={(e) => setNewStore({ ...newStore, plan: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.83rem', backgroundColor: '#ffffff' }}>
                  {Object.values(plansConfig).map((p) => (<option key={p.id} value={p.id}>{p.name}</option>))}
                </select>
              </div>
              <select value={newStore.advisorId || ''} onChange={(e) => setNewStore({ ...newStore, advisorId: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.83rem', backgroundColor: '#ffffff' }}>
                <option value="">Asesora que vendió (Opcional - Directo)</option>
                {advisorsList.map((item) => {
                  const adv = item.advisor || item;
                  return (<option key={adv.id} value={adv.id}>{adv.full_name} ({adv.referral_code})</option>);
                })}
              </select>
              <button type="submit" style={{ marginTop: '4px', padding: '11px', borderRadius: '10px', border: 'none', background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer' }}>
                Crear Tienda en Plataforma
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
