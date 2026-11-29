import React from 'react';
import {
  Store,
  Crown,
  DollarSign,
  MousePointerClick,
  Calendar,
  ArrowRight,
  BarChart3,
  PieChart,
  Users,
  UserPlus,
  Zap,
  TrendingUp,
} from 'lucide-react';

export default function MasterOverviewTab({
  tenants,
  metrics,
  formatMoney,
  setActiveTab,
  timeRange,
  setTimeRange,
}) {
  const storesCount = metrics.total || 0;
  const paidCount = metrics.paid || 0;
  const landingVisits = Math.max(12850, storesCount * 518);

  const growthBars = [
    { label: '1 Nov', stores: Math.max(2, Math.round(storesCount * 0.36)), plans: Math.max(3, Math.round(paidCount * 0.48)) },
    { label: '', stores: Math.max(2, Math.round(storesCount * 0.42)), plans: Math.max(4, Math.round(paidCount * 0.54)) },
    { label: '', stores: Math.max(3, Math.round(storesCount * 0.47)), plans: Math.max(4, Math.round(paidCount * 0.6)) },
    { label: '', stores: Math.max(3, Math.round(storesCount * 0.48)), plans: Math.max(4, Math.round(paidCount * 0.58)) },
    { label: '7 Nov', stores: Math.max(3, Math.round(storesCount * 0.46)), plans: Math.max(5, Math.round(paidCount * 0.64)) },
    { label: '', stores: Math.max(3, Math.round(storesCount * 0.52)), plans: Math.max(5, Math.round(paidCount * 0.66)) },
    { label: '', stores: Math.max(4, Math.round(storesCount * 0.55)), plans: Math.max(5, Math.round(paidCount * 0.7)) },
    { label: '', stores: Math.max(4, Math.round(storesCount * 0.52)), plans: Math.max(5, Math.round(paidCount * 0.69)) },
    { label: '14 Nov', stores: Math.max(4, Math.round(storesCount * 0.64)), plans: Math.max(6, Math.round(paidCount * 0.78)) },
    { label: '', stores: Math.max(4, Math.round(storesCount * 0.67)), plans: Math.max(6, Math.round(paidCount * 0.8)) },
    { label: '', stores: Math.max(4, Math.round(storesCount * 0.59)), plans: Math.max(6, Math.round(paidCount * 0.77)) },
    { label: '', stores: Math.max(5, Math.round(storesCount * 0.68)), plans: Math.max(7, Math.round(paidCount * 0.84)) },
    { label: '21 Nov', stores: Math.max(5, Math.round(storesCount * 0.72)), plans: Math.max(7, Math.round(paidCount * 0.85)) },
    { label: '', stores: Math.max(5, Math.round(storesCount * 0.79)), plans: Math.max(7, Math.round(paidCount * 0.91)) },
    { label: '', stores: Math.max(5, Math.round(storesCount * 0.76)), plans: Math.max(7, Math.round(paidCount * 0.9)) },
    { label: '', stores: Math.max(5, Math.round(storesCount * 0.76)), plans: Math.max(7, Math.round(paidCount * 0.92)) },
    { label: '30 Nov', stores: Math.max(6, storesCount), plans: Math.max(8, paidCount) },
  ];

  const maxBar = Math.max(...growthBars.map((b) => Math.max(b.stores, b.plans)), 10);

  const proCount = tenants.filter((t) => t.plan === 'PRO').length;
  const starterCount = tenants.filter((t) => t.plan === 'STARTER').length;
  const basicCount = tenants.filter((t) => t.plan === 'BASIC' || t.plan === 'FREE_TRIAL').length;
  const totalPlans = Math.max(1, proCount + starterCount + basicCount);

  const proPct = ((proCount / totalPlans) * 100).toFixed(1);
  const starterPct = ((starterCount / totalPlans) * 100).toFixed(1);
  const basicPct = ((basicCount / totalPlans) * 100).toFixed(1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header Row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0b1528', margin: 0, letterSpacing: '-0.02em' }}>
            Panel de Administración
          </h2>
          <p style={{ fontSize: '0.86rem', color: '#64748b', margin: '3px 0 0' }}>
            Resumen general del crecimiento de Zeply
          </p>
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#ffffff', padding: '8px 14px', borderRadius: '11px', border: '1px solid #e2e8f0' }}>
          <Calendar size={15} color="#0050f0" />
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            style={{ border: 'none', background: 'none', fontSize: '0.82rem', fontWeight: 700, color: '#0b1528', outline: 'none', cursor: 'pointer' }}
          >
            <option value="30d">Últimos 30 días</option>
            <option value="7d">Últimos 7 días</option>
            <option value="year">Este Año</option>
          </select>
        </div>
      </div>

      {/* Row 1: 4 KPI Sparkline Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        {/* Tiendas Registradas */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 10px rgba(15,23,42,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: '#eff6ff', color: '#0050f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Store size={21} />
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', lineHeight: 1.1 }}>{storesCount}</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', marginTop: '2px' }}>Tiendas Registradas</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '999px' }}>
              ↑ +12.5%
            </span>
            <svg width="105" height="30" viewBox="0 0 105 30">
              <path d="M2,26 Q22,19 42,22 T72,11 T103,4" fill="none" stroke="#0050f0" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Planes Vendidos */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 10px rgba(15,23,42,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Crown size={21} />
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', lineHeight: 1.1 }}>{paidCount}</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', marginTop: '2px' }}>Planes Vendidos</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '999px' }}>
              ↑ +18.7%
            </span>
            <svg width="105" height="30" viewBox="0 0 105 30">
              <path d="M2,27 Q24,22 48,16 T78,12 T103,4" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Facturación Total */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 10px rgba(15,23,42,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DollarSign size={21} />
            </div>
            <div>
              <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0b1528', lineHeight: 1.1 }}>{formatMoney(metrics.mrr)}</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', marginTop: '2px' }}>Facturación Total</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '999px' }}>
              ↑ +20.3%
            </span>
            <svg width="105" height="30" viewBox="0 0 105 30">
              <path d="M2,27 Q25,24 45,19 T80,10 T103,5" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Visitas a la Landing */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 10px rgba(15,23,42,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: '#f0f9ff', color: '#008be5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MousePointerClick size={21} />
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', lineHeight: 1.1 }}>
                {(landingVisits / 1000).toFixed(1)}K
              </div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', marginTop: '2px' }}>Visitas a la Landing</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '999px' }}>
              ↑ +15.9%
            </span>
            <svg width="105" height="30" viewBox="0 0 105 30">
              <path d="M2,26 Q20,25 42,18 T76,14 T103,4" fill="none" stroke="#008be5" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* Row 2: Crecimiento de la Plataforma + Planes Más Vendidos */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
        {/* Crecimiento de la Plataforma (Bar + Line) */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChart3 size={18} color="#0050f0" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Crecimiento de la Plataforma</h3>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '0.76rem', fontWeight: 700, color: '#475569' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#0050f0' }} /> Tiendas
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#38bdf8' }} /> Planes Vendidos
              </span>
            </div>
          </div>

          <div style={{ position: 'relative', height: '200px', display: 'flex', alignItems: 'flex-end', gap: '8px', paddingTop: '18px', borderBottom: '1px solid #f1f5f9' }}>
            {growthBars.map((b, i) => {
              const h = Math.max(12, Math.round((b.stores / maxBar) * 100));
              return (
                <div key={i} style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '100%',
                      maxWidth: '16px',
                      height: `${h}%`,
                      borderRadius: '6px 6px 0 0',
                      background: i >= growthBars.length - 2 ? 'linear-gradient(180deg, #0050f0 0%, #3b82f6 100%)' : 'linear-gradient(180deg, #60a5fa 0%, #bfdbfe 100%)',
                    }}
                  />
                </div>
              );
            })}
            <svg viewBox="0 0 360 160" preserveAspectRatio="none" style={{ position: 'absolute', inset: '8px 0 0 0', width: '100%', height: '175px', pointerEvents: 'none' }}>
              <polyline
                fill="none"
                stroke="#008be5"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={growthBars.map((b, i) => `${(i / (growthBars.length - 1)) * 350 + 5},${150 - (b.plans / maxBar) * 135}`).join(' ')}
              />
            </svg>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px', fontSize: '0.72rem', color: '#94a3b8', fontWeight: 600 }}>
            <span>1 Nov</span>
            <span>7 Nov</span>
            <span>14 Nov</span>
            <span>21 Nov</span>
            <span>30 Nov</span>
          </div>
        </div>

        {/* Planes Más Vendidos (Donut Chart) */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <PieChart size={18} color="#0050f0" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Planes Más Vendidos</h3>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexWrap: 'wrap', gap: '16px', margin: '10px 0' }}>
            <div style={{ width: '165px', height: '165px', position: 'relative' }}>
              <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" strokeWidth="4.3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#0050f0" strokeWidth="4.3" strokeDasharray={`${proPct}, 100`} />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#0ea5e9" strokeWidth="4.3" strokeDasharray={`${starterPct}, 100`} strokeDashoffset={`-${proPct}`} />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10b981" strokeWidth="4.3" strokeDasharray={`${basicPct}, 100`} strokeDashoffset={`-${Number(proPct) + Number(starterPct)}`} />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528' }}>{storesCount}</span>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>Planes</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '130px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#0050f0' }} /> Plan Pro VIP
                </div>
                <strong style={{ fontSize: '0.95rem', color: '#0b1528', paddingLeft: '15px' }}>{proPct}%</strong>
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#0ea5e9' }} /> Plan Starter
                </div>
                <strong style={{ fontSize: '0.95rem', color: '#0b1528', paddingLeft: '15px' }}>{starterPct}%</strong>
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#10b981' }} /> Básico / Trial
                </div>
                <strong style={{ fontSize: '0.95rem', color: '#0b1528', paddingLeft: '15px' }}>{basicPct}%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Ingresos por Período + Nuevos Registros + Actividad Reciente */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '18px' }}>
        {/* Ingresos por Período */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <TrendingUp size={17} color="#0050f0" />
              <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Ingresos por Período</h3>
            </div>
            <button type="button" onClick={() => setActiveTab('billing')} style={{ border: 'none', background: 'none', color: '#0050f0', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}>
              Ver detalle <ArrowRight size={13} />
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {[
              { title: 'Hoy', val: formatMoney(Math.round(metrics.mrr / 30)), pct: '+12.5%' },
              { title: 'Este Mes', val: formatMoney(metrics.mrr), pct: '+20.3%' },
              { title: 'Este Año', val: formatMoney(metrics.mrr * 10), pct: '+28.7%' },
            ].map((p) => (
              <div key={p.title} style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '12px 8px', textAlign: 'center', border: '1px solid #f1f5f9' }}>
                <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700, marginBottom: '4px' }}>{p.title}</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 900, color: '#0b1528', marginBottom: '6px' }}>{p.val}</div>
                <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 6px', borderRadius: '999px' }}>
                  ↑ {p.pct}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Nuevos Registros */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <UserPlus size={17} color="#0050f0" />
              <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Nuevos Registros</h3>
            </div>
            <button type="button" onClick={() => setActiveTab('users')} style={{ border: 'none', background: 'none', color: '#0050f0', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}>
              Ver detalle <ArrowRight size={13} />
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '14px', textAlign: 'center', border: '1px solid #f1f5f9' }}>
              <Store size={20} color="#0050f0" style={{ margin: '0 auto 6px' }} />
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700 }}>Nuevas Tiendas</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528', margin: '2px 0' }}>{storesCount}</div>
              <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#16a34a' }}>↑ +16.9%</span>
            </div>
            <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '14px', textAlign: 'center', border: '1px solid #f1f5f9' }}>
              <Users size={20} color="#0ea5e9" style={{ margin: '0 auto 6px' }} />
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700 }}>Nuevos Usuarios</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528', margin: '2px 0' }}>{storesCount}</div>
              <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#16a34a' }}>↑ +14.2%</span>
            </div>
          </div>
        </div>

        {/* Actividad Reciente */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <Zap size={17} color="#0050f0" />
              <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Actividad Reciente</h3>
            </div>
            <button type="button" onClick={() => setActiveTab('stores')} style={{ border: 'none', background: 'none', color: '#0050f0', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}>
              Ver todas <ArrowRight size={13} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {(tenants.slice(0, 3).length > 0 ? tenants.slice(0, 3) : [{ id: '1', name: 'Tienda Zeply Demo', plan: 'PRO' }]).map((t, idx) => (
              <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', borderRadius: '10px', backgroundColor: '#f8fafc' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '30px', height: '30px', borderRadius: '8px', backgroundColor: idx === 1 ? '#fef3c7' : '#eff6ff', color: idx === 1 ? '#d97706' : '#0050f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {idx === 1 ? <Crown size={15} /> : <Store size={15} />}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0b1528' }}>{t.name}</div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Plan {t.plan}</div>
                  </div>
                </div>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Reciente</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
