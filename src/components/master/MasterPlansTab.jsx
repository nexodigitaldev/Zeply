import React, { useState, useEffect } from 'react';
import {
  Store,
  DollarSign,
  Calendar,
  Star,
  Plus,
  Rocket,
  Briefcase,
  Crown,
  CheckCircle2,
  Pencil,
  Percent,
  Flame,
  X,
} from 'lucide-react';
import {
  DEFAULT_PLATFORM_PLANS,
  calculatePlanPricing,
  fetchPlatformPlans,
  savePlatformPlan,
  formatCOP,
} from '../../lib/plansCatalog';

const ICON_BY_PLAN = {
  BASIC: Rocket,
  STARTER: Briefcase,
  PRO: Crown,
};

export default function MasterPlansTab({ tenants, metrics, formatMoney, showToast }) {
  const [plans, setPlans] = useState(DEFAULT_PLATFORM_PLANS);
  const [editingPlan, setEditingPlan] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dbWarning, setDbWarning] = useState('');

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    const { plans: livePlans, fromDb } = await fetchPlatformPlans();
    setPlans(livePlans);
    setDbWarning(
      fromDb
        ? ''
        : 'Ejecuta la migración SQL de Asesoras & Planes en Supabase para persistir ediciones en base de datos.'
    );
  };

  const handleSavePlan = async (e) => {
    e.preventDefault();
    if (!editingPlan?.name) return;
    setSaving(true);

    const target = isCreating
      ? {
          ...editingPlan,
          id:
            editingPlan.name
              .toUpperCase()
              .replace(/[^A-Z0-9]/g, '_')
              .slice(0, 18) +
            '_' +
            Date.now().toString().slice(-3),
          sortOrder: plans.length + 1,
        }
      : editingPlan;

    const { plan: savedPlan, error } = await savePlatformPlan(target);
    setSaving(false);

    if (error) {
      showToast(`Error guardando en Supabase: ${error.message}`);
      return;
    }

    if (isCreating) {
      setPlans((prev) => [...prev, savedPlan]);
      showToast(`Plan "${savedPlan.name}" guardado en base de datos.`);
    } else {
      setPlans((prev) => prev.map((p) => (p.id === savedPlan.id ? savedPlan : p)));
      showToast(`Plan "${savedPlan.name}" y comisiones actualizadas en BD.`);
    }

    setEditingPlan(null);
    setIsCreating(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0b1528', margin: 0, letterSpacing: '-0.02em' }}>
            Planes, Ofertas & Comisiones
          </h2>
          <p style={{ fontSize: '0.86rem', color: '#64748b', margin: '3px 0 0' }}>
            Configura precios, descuentos por pago anticipado y % de comisión para tus asesoras
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsCreating(true);
            setEditingPlan({
              name: '',
              subtitle: 'Nuevo nivel personalizado',
              priceCOP: 69900,
              bimonthlyDiscountPct: 10,
              annualDiscountPct: 15,
              annualFixedSavingsCOP: 0,
              commissionPct: 25,
              maxProducts: 150,
              maxBanners: 4,
              popular: false,
              features: ['Catálogo optimizado', 'Pedidos por WhatsApp', 'Soporte prioritario'],
            });
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '10px 18px',
            borderRadius: '11px',
            border: 'none',
            background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '0.84rem',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(0, 80, 240, 0.28)',
          }}
        >
          <Plus size={16} />
          <span>Crear Plan</span>
        </button>
      </div>

      {dbWarning && (
        <div style={{ padding: '10px 14px', borderRadius: '12px', backgroundColor: '#fffbeb', border: '1px solid #fde68a', color: '#92400e', fontSize: '0.8rem', fontWeight: 700 }}>
          {dbWarning}
        </div>
      )}

      {/* 4 KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#eff6ff', color: '#0050f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Store size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>Planes Pagos Activos</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528' }}>{metrics.paid}</div>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DollarSign size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>Facturación Mensual (MRR)</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528' }}>{formatMoney(metrics.mrr)}</div>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calendar size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>Tiendas en Prueba (7d)</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528' }}>{metrics.trials}</div>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#f3e8ff', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Percent size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>Comisión Promedio</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528' }}>
                {Math.round(plans.reduce((s, p) => s + Number(p.commissionPct || 0), 0) / Math.max(1, plans.length))}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Plan Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px', alignItems: 'stretch', paddingTop: '8px' }}>
        {plans.map((plan) => {
          const Icon = ICON_BY_PLAN[plan.id] || Crown;
          const activeSubs = tenants.filter((t) => t.plan === plan.id && t.status === 'ACTIVE').length;
          const bimonthly = calculatePlanPricing(plan, 'BIMONTHLY');
          const annual = calculatePlanPricing(plan, 'ANNUAL');
          const commMonthly = Math.round((plan.priceCOP * (plan.commissionPct || 0)) / 100);

          return (
            <div
              key={plan.id}
              style={{
                position: 'relative',
                backgroundColor: '#ffffff',
                borderRadius: '22px',
                padding: '24px',
                border: plan.popular ? '2px solid #0050f0' : '1px solid #e2e8f0',
                boxShadow: plan.popular ? '0 14px 30px rgba(0, 80, 240, 0.14)' : '0 4px 12px rgba(15, 23, 42, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {plan.popular && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-13px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)',
                    color: '#ffffff',
                    padding: '4px 14px',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Star size={12} fill="#ffffff" /> Más Popular
                </div>
              )}

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '46px', height: '46px', borderRadius: '14px', backgroundColor: plan.bg || '#eff6ff', color: plan.color || '#0050f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.18rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>{plan.name}</h3>
                      <span style={{ fontSize: '0.76rem', color: '#64748b' }}>{plan.subtitle}</span>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', backgroundColor: '#f1f5f9', padding: '3px 8px', borderRadius: '8px' }}>
                    {activeSubs} tiendas
                  </span>
                </div>

                <div style={{ margin: '8px 0 14px' }}>
                  <span style={{ fontSize: '1.9rem', fontWeight: 900, color: '#0b1528' }}>{formatMoney(plan.priceCOP)}</span>
                  <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}> / mes</span>
                </div>

                {/* Bloque de Ofertas & Comisión Asesora */}
                <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '12px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.78rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#475569', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Flame size={13} color="#059669" /> 2 Meses ({plan.bimonthlyDiscountPct}% OFF):
                    </span>
                    <strong style={{ color: '#0b1528' }}>{formatCOP(bimonthly.totalCOP)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#475569', fontWeight: 700 }}>Anual ({annual.badgeText}):</span>
                    <strong style={{ color: '#0b1528' }}>{formatCOP(annual.totalCOP)}</strong>
                  </div>
                  <div style={{ borderTop: '1px dashed #cbd5e1', paddingTop: '7px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#0050f0', fontWeight: 800 }}>Comisión Asesora ({plan.commissionPct}%):</span>
                    <strong style={{ color: '#16a34a' }}>{formatCOP(commMonthly)} / mes</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                  {(plan.features || []).slice(0, 5).map((feat, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.81rem', color: '#334155', fontWeight: 600 }}>
                      <CheckCircle2 size={15} color={plan.color || '#0050f0'} style={{ flexShrink: 0 }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsCreating(false);
                  setEditingPlan({ ...plan });
                }}
                style={{
                  width: '100%',
                  padding: '11px',
                  borderRadius: '12px',
                  border: plan.popular ? 'none' : '1.5px solid #cbd5e1',
                  background: plan.popular ? 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)' : '#ffffff',
                  color: plan.popular ? '#ffffff' : '#0b1528',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                }}
              >
                <Pencil size={15} />
                <span>Editar Precio, Oferta & Comisión</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Modal Editar / Crear Plan */}
      {editingPlan && (
        <div
          onClick={() => setEditingPlan(null)}
          style={{ position: 'fixed', inset: 0, zIndex: 130, backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '500px', backgroundColor: '#ffffff', borderRadius: '20px', padding: '26px', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                {isCreating ? 'Crear Nuevo Plan' : `Editar ${editingPlan.name}`}
              </h3>
              <button onClick={() => setEditingPlan(null)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSavePlan} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Nombre del Plan</label>
                  <input type="text" required value={editingPlan.name} onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
                </div>
                <div>
                  <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Precio Mensual (COP)</label>
                  <input type="number" min="0" required value={editingPlan.priceCOP} onChange={(e) => setEditingPlan({ ...editingPlan, priceCOP: Number(e.target.value) })} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Subtítulo</label>
                <input type="text" value={editingPlan.subtitle} onChange={(e) => setEditingPlan({ ...editingPlan, subtitle: e.target.value })} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Desc. 2 Meses (%)</label>
                  <input type="number" min="0" max="80" value={editingPlan.bimonthlyDiscountPct} onChange={(e) => setEditingPlan({ ...editingPlan, bimonthlyDiscountPct: Number(e.target.value) })} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
                </div>
                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Desc. Anual (%)</label>
                  <input type="number" min="0" max="80" value={editingPlan.annualDiscountPct} onChange={(e) => setEditingPlan({ ...editingPlan, annualDiscountPct: Number(e.target.value) })} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
                </div>
                <div>
                  <label style={{ fontSize: '0.74rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Ahorro Anual Fijo ($)</label>
                  <input type="number" min="0" value={editingPlan.annualFixedSavingsCOP} onChange={(e) => setEditingPlan({ ...editingPlan, annualFixedSavingsCOP: Number(e.target.value) })} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
                </div>
              </div>

              <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '12px', padding: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e40af' }}>Comisión Asesora (%)</label>
                  <strong style={{ fontSize: '0.82rem', color: '#16a34a' }}>
                    Gana {formatCOP((Number(editingPlan.priceCOP || 0) * Number(editingPlan.commissionPct || 0)) / 100)} por licencia mensual
                  </strong>
                </div>
                <input
                  type="number"
                  min="0"
                  max="80"
                  step="0.5"
                  value={editingPlan.commissionPct}
                  onChange={(e) => setEditingPlan({ ...editingPlan, commissionPct: Number(e.target.value) })}
                  style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #93c5fd', fontSize: '0.9rem', fontWeight: 800, boxSizing: 'border-box' }}
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                style={{ marginTop: '6px', padding: '12px', borderRadius: '10px', border: 'none', background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer' }}
              >
                {saving ? 'Guardando en Supabase...' : 'Guardar Cambios en Base de Datos'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
