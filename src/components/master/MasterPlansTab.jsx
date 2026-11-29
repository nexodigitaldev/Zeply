import React, { useState } from 'react';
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
  Trash2,
  X,
} from 'lucide-react';

const INITIAL_PLANS = [
  {
    id: 'BASIC',
    name: 'Plan Básico',
    subtitle: 'Ideal para nuevos negocios',
    priceCOP: 29900,
    icon: Rocket,
    color: '#10b981',
    bg: '#dcfce7',
    popular: false,
    features: [
      'Hasta 30 productos en inventario',
      'Tienda online oficial con subdominio',
      'Ventas y pedidos directos por WhatsApp',
      'Código QR para compartir tienda con clientes',
      'Gestión de stock e inventario en tiempo real',
    ],
  },
  {
    id: 'STARTER',
    name: 'Plan Starter',
    subtitle: 'Para marcas en crecimiento',
    priceCOP: 49900,
    icon: Briefcase,
    color: '#0050f0',
    bg: '#eff6ff',
    popular: true,
    features: [
      'Hasta 100 productos en catálogo',
      'Todo lo del Plan Básico incluido',
      'Creador de Landings & Embudos de Venta IA',
      'Variaciones completas (tallas, colores, stock)',
      'Métricas de pedidos y clientes en tiempo real',
    ],
  },
  {
    id: 'PRO',
    name: 'Plan Pro VIP',
    subtitle: 'Máximo rendimiento & escala',
    priceCOP: 89900,
    icon: Crown,
    color: '#0284c7',
    bg: '#e0f2fe',
    popular: false,
    features: [
      'Más de 200 productos en catálogo',
      'Todo lo del Plan Starter incluido',
      'Checkout en línea y pasarelas (Wompi, PSE, Nequi)',
      'Conexión de Dominio Propio (.com / .co)',
      'Soporte prioritario 7 días + Asesor VIP 24/7',
    ],
  },
];

export default function MasterPlansTab({ tenants, metrics, formatMoney, showToast }) {
  const [plans, setPlans] = useState(INITIAL_PLANS);
  const [editingPlan, setEditingPlan] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  const handleSavePlan = (e) => {
    e.preventDefault();
    if (!editingPlan?.name) return;

    if (isCreating) {
      setPlans((prev) => [
        ...prev,
        {
          ...editingPlan,
          id: editingPlan.name.toUpperCase().replace(/[^A-Z0-9]/g, '_') + '_' + Date.now().toString().slice(-3),
          icon: Crown,
          color: '#0050f0',
          bg: '#eff6ff',
        },
      ]);
      showToast(`Plan "${editingPlan.name}" creado.`);
    } else {
      setPlans((prev) => prev.map((p) => (p.id === editingPlan.id ? editingPlan : p)));
      showToast(`Plan "${editingPlan.name}" actualizado.`);
    }
    setEditingPlan(null);
    setIsCreating(false);
  };

  const handleDeletePlan = (planId, planName) => {
    if (window.confirm(`¿Deseas eliminar el ${planName}?`)) {
      setPlans((prev) => prev.filter((p) => p.id !== planId));
      showToast(`${planName} eliminado.`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0b1528', margin: 0, letterSpacing: '-0.02em' }}>
            Planes
          </h2>
          <p style={{ fontSize: '0.86rem', color: '#64748b', margin: '3px 0 0' }}>
            Gestiona los planes de suscripción de Zeply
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
              popular: false,
              features: ['Tiendas ilimitadas', 'Embudos de Venta IA', 'Soporte prioritario'],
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

      {/* 4 KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#eff6ff', color: '#0050f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Store size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>Planes Vendidos</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528' }}>{metrics.paid}</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '999px' }}>↑ +18.7%</span>
            <svg width="95" height="26" viewBox="0 0 95 26">
              <path d="M2,22 Q24,18 45,14 T93,4" fill="none" stroke="#0050f0" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DollarSign size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>Facturación Total</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528' }}>{formatMoney(metrics.mrr)}</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '999px' }}>↑ +20.3%</span>
            <svg width="95" height="26" viewBox="0 0 95 26">
              <path d="M2,23 Q26,20 50,15 T93,4" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calendar size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>Suscripciones Activas</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528' }}>{metrics.active}</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '999px' }}>↑ +15.9%</span>
            <svg width="95" height="26" viewBox="0 0 95 26">
              <path d="M2,24 Q28,19 48,17 T93,5" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#eff6ff', color: '#0050f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Star size={20} fill="#0050f0" />
            </div>
            <div>
              <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>Plan Más Vendido</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528' }}>Plan Starter</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0050f0' }}>42.6%</span>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '24px' }}>
              {[35, 45, 55, 65, 78, 90, 100].map((h, i) => (
                <div key={i} style={{ width: '5px', height: `${h}%`, backgroundColor: i >= 5 ? '#0050f0' : '#93c5fd', borderRadius: '2px' }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Plan Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', alignItems: 'stretch', paddingTop: '8px' }}>
        {plans.map((plan) => {
          const Icon = plan.icon || Crown;
          const activeSubs = tenants.filter((t) => t.plan === plan.id).length;
          return (
            <div
              key={plan.id}
              style={{
                position: 'relative',
                backgroundColor: '#ffffff',
                borderRadius: '22px',
                padding: '26px 24px',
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
                    boxShadow: '0 4px 10px rgba(0, 80, 240, 0.3)',
                  }}
                >
                  <Star size={12} fill="#ffffff" /> Más Popular
                </div>
              )}

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: plan.bg, color: plan.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>{plan.name}</h3>
                      <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{plan.subtitle}</span>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', backgroundColor: '#f1f5f9', padding: '3px 8px', borderRadius: '8px' }}>
                    {activeSubs} tiendas
                  </span>
                </div>

                <div style={{ margin: '10px 0 20px' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 900, color: '#0b1528' }}>{formatMoney(plan.priceCOP)}</span>
                  <span style={{ fontSize: '0.88rem', color: '#64748b', fontWeight: 600 }}> / mes</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                  {plan.features.map((feat, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '9px', fontSize: '0.84rem', color: '#334155', fontWeight: 600 }}>
                      <CheckCircle2 size={16} color={plan.color} style={{ flexShrink: 0 }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '7px',
                    boxShadow: plan.popular ? '0 4px 14px rgba(0, 80, 240, 0.25)' : 'none',
                  }}
                >
                  <Pencil size={15} />
                  <span>Editar Plan</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDeletePlan(plan.id, plan.name)}
                  style={{
                    border: 'none',
                    background: 'none',
                    color: '#dc2626',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px',
                  }}
                >
                  <Trash2 size={14} />
                  <span>Eliminar Plan</span>
                </button>
              </div>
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
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '460px', backgroundColor: '#ffffff', borderRadius: '20px', padding: '26px', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>
                {isCreating ? 'Crear Nuevo Plan' : `Editar ${editingPlan.name}`}
              </h3>
              <button onClick={() => setEditingPlan(null)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSavePlan} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Nombre del Plan</label>
                <input
                  type="text"
                  required
                  value={editingPlan.name}
                  onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Descripción corta</label>
                <input
                  type="text"
                  value={editingPlan.subtitle}
                  onChange={(e) => setEditingPlan({ ...editingPlan, subtitle: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Precio Mensual (COP)</label>
                <input
                  type="number"
                  required
                  value={editingPlan.priceCOP}
                  onChange={(e) => setEditingPlan({ ...editingPlan, priceCOP: Number(e.target.value) })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
                />
              </div>
              <button
                type="submit"
                style={{ marginTop: '8px', padding: '11px', borderRadius: '10px', border: 'none', background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer' }}
              >
                Guardar Cambios del Plan
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
