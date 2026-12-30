import React from 'react';
import {
  ShoppingCart,
  ShieldCheck,
  MessageCircle,
  ShoppingBag,
  Store,
  Calendar,
  ArrowRight,
  BarChart3,
  DollarSign,
  Users,
} from 'lucide-react';

// Dashboard con datos reales únicamente: si la tienda no ha vendido, todo es 0.
export default function DashboardOverview({
  store,
  analyticsData,
  products,
  orders,
  dashboardMonth,
  setDashboardMonth,
  MONTH_NAMES,
  setActiveTab,
  showToast,
}) {
  const allOrders = (orders || []).filter(
    (o) => String(o?.status || '').toUpperCase() !== 'CANCELLED'
  );
  const totalSales = analyticsData?.totalRevenue || 0;
  const totalOrders = analyticsData?.orderCount ?? allOrders.length;
  const whatsappOrders = analyticsData?.whatsappOrders || 0;
  const avgTicket = totalOrders > 0 ? Math.round(totalSales / totalOrders) : 0;
  const hasOrders = allOrders.length > 0;

  const orderItems = (o) => {
    if (Array.isArray(o?.items)) return o.items;
    if (typeof o?.items === 'string') {
      try {
        const parsed = JSON.parse(o.items);
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }
    return [];
  };

  // Barras por día desde pedidos reales (últimos 14 días o el mes elegido).
  const monthIndex = MONTH_NAMES.indexOf(dashboardMonth) - 1;
  const now = new Date();
  const days = [];
  if (monthIndex >= 0) {
    const totalDays = new Date(now.getFullYear(), monthIndex + 1, 0).getDate();
    for (let d = 1; d <= totalDays; d += 1) {
      days.push(new Date(now.getFullYear(), monthIndex, d));
    }
  } else {
    for (let i = 13; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      days.push(d);
    }
  }
  const dailyBars = days.map((day) => {
    const dayOrders = allOrders.filter((o) => {
      const d = o?.created_at ? new Date(o.created_at) : null;
      return d && !isNaN(d.getTime())
        && d.getFullYear() === day.getFullYear()
        && d.getMonth() === day.getMonth()
        && d.getDate() === day.getDate();
    });
    return {
      label: `${day.getDate()}`,
      sales: dayOrders.reduce((sum, o) => sum + Number(o?.total || 0), 0),
      orders: dayOrders.length,
    };
  });
  const maxDailySales = Math.max(...dailyBars.map((b) => b.sales), 0);

  // Canales reales según el campo channel/source de cada pedido.
  const isWhatsApp = (o) => String(o?.channel || o?.source || '').toLowerCase().includes('whatsapp');
  const channelTotal = allOrders.length;
  const waCount = allOrders.filter(isWhatsApp).length;
  const onlineCount = channelTotal - waCount;
  const waPct = channelTotal > 0 ? Math.round((waCount / channelTotal) * 1000) / 10 : 0;
  const onlinePct = channelTotal > 0 ? Math.round((onlineCount / channelTotal) * 1000) / 10 : 0;

  // Productos más vendidos desde artículos de pedidos reales.
  const soldByProduct = {};
  allOrders.forEach((o) => {
    orderItems(o).forEach((it) => {
      const name = it?.product_name || it?.name;
      if (!name) return;
      if (!soldByProduct[name]) soldByProduct[name] = { name, count: 0 };
      soldByProduct[name].count += Number(it?.quantity || 1);
    });
  });
  const topProducts = Object.values(soldByProduct)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  const maxSold = Math.max(...topProducts.map((p) => p.count), 1);
  const productImage = (name) =>
    (products || []).find((p) => p?.name === name)?.images?.[0] || null;

  const recentOrders = [...allOrders]
    .sort((a, b) => new Date(b?.created_at || 0) - new Date(a?.created_at || 0))
    .slice(0, 5);

  const card = {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '20px',
    border: '1px solid #e2e8f0',
  };
  const title = { fontSize: '1rem', fontWeight: 800, color: '#07111F', margin: 0 };
  const emptyText = { fontSize: '0.85rem', color: '#94a3b8', margin: 0, lineHeight: 1.55 };

  const kpis = [
    {
      label: 'Ventas totales',
      value: `$${totalSales.toLocaleString('es-CO')}`,
      hint: hasOrders ? 'Suma de pedidos reales' : 'Sin ventas aún',
      icon: <ShoppingCart size={20} />,
      bg: '#eff6ff',
      color: '#0647E8',
    },
    {
      label: 'Pedidos realizados',
      value: String(totalOrders),
      hint: hasOrders ? 'Pedidos registrados' : 'Aún no tienes pedidos',
      icon: <ShieldCheck size={20} />,
      bg: '#ecfdf5',
      color: '#16C79A',
    },
    {
      label: 'Pedidos por WhatsApp',
      value: String(whatsappOrders),
      hint: hasOrders ? 'Canal WhatsApp registrado' : 'Sin pedidos aún',
      icon: <MessageCircle size={20} />,
      bg: '#dcfce7',
      color: '#15803d',
    },
    {
      label: 'Ticket promedio',
      value: `$${avgTicket.toLocaleString('es-CO')}`,
      hint: totalOrders > 0 ? 'Ventas ÷ pedidos' : 'Sin ventas aún',
      icon: <ShoppingBag size={20} />,
      bg: '#e0f2fe',
      color: '#0369a1',
    },
  ];

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '16px', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <h2 style={{ fontSize: '1.7rem', fontWeight: 900, color: '#07111F', margin: 0, letterSpacing: '-0.02em' }}>
              Dashboard
            </h2>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#ffffff', padding: '5px 12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <Calendar size={14} color="#0647E8" />
              <select
                value={dashboardMonth}
                onChange={(e) => {
                  setDashboardMonth(e.target.value);
                  showToast(`Mostrando métricas de ${e.target.value}`);
                }}
                style={{ border: 'none', background: 'none', fontSize: '0.8rem', fontWeight: 700, color: '#07111F', outline: 'none', cursor: 'pointer' }}
              >
                {MONTH_NAMES.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>
          <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '4px 0 0' }}>
            Resumen general de tu tienda online • <strong>{store?.name || 'Mi Tienda'}</strong>
          </p>
        </div>

        <div style={{ backgroundColor: '#0647E8', borderRadius: '16px', padding: '16px 20px', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '46px', height: '46px', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Store size={24} color="#ffffff" />
          </div>
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 800, lineHeight: 1.3 }}>
              Tu tienda, en las mejores manos
            </div>
            <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.88)', marginTop: '2px' }}>
              0% comisiones por venta • Pedidos por WhatsApp
            </div>
          </div>
        </div>
      </div>

      {!hasOrders && (
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '16px 20px', fontSize: '0.88rem', color: '#475569', lineHeight: 1.55 }}>
          Tu tienda empieza en cero: estos números son reales y crecerán con tus primeros pedidos.
          Comparte tu tienda para recibir la primera venta.
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
        {kpis.map((kpi) => (
          <div key={kpi.label} style={card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: kpi.bg, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {kpi.icon}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>{kpi.label}</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#07111F', lineHeight: 1.15 }}>{kpi.value}</div>
                <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>{kpi.hint}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <BarChart3 size={18} color="#0647E8" />
            <h3 style={title}>Ventas por día</h3>
          </div>
          {maxDailySales > 0 ? (
            <>
              <div style={{ height: '170px', display: 'flex', alignItems: 'flex-end', gap: '5px', borderBottom: '1px solid #e2e8f0' }}>
                {dailyBars.map((b, i) => (
                  <div key={i} style={{ flex: 1, height: '100%', display: 'flex', alignItems: 'flex-end' }}>
                    <div
                      title={`Día ${b.label}: $${b.sales.toLocaleString('es-CO')} • ${b.orders} pedidos`}
                      style={{
                        width: '100%',
                        maxWidth: '16px',
                        margin: '0 auto',
                        height: `${Math.max(2, Math.round((b.sales / maxDailySales) * 100))}%`,
                        borderRadius: '5px 5px 0 0',
                        backgroundColor: b.sales > 0 ? '#0647E8' : '#e2e8f0',
                      }}
                    />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px', fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>
                <span>{dailyBars[0]?.label}</span>
                <span>{dailyBars[Math.floor(dailyBars.length / 2)]?.label}</span>
                <span>{dailyBars[dailyBars.length - 1]?.label}</span>
              </div>
            </>
          ) : (
            <div style={{ height: '170px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', borderBottom: '1px solid #e2e8f0', textAlign: 'center', padding: '0 16px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#cbd5e1' }}>$0</div>
              <p style={emptyText}>Sin ventas en este período. Tu gráfica aparecerá con tu primer pedido.</p>
            </div>
          )}
        </div>

        <div style={{ ...card, display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ ...title, marginBottom: '12px' }}>Ventas por canal</h3>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0 14px' }}>
            <div style={{ width: '140px', height: '140px', position: 'relative' }}>
              <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e2e8f0" strokeWidth="4.2" />
                {channelTotal > 0 && (
                  <>
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#0647E8" strokeWidth="4.2" strokeDasharray={`${onlinePct}, 100`} strokeLinecap="round" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#16C79A" strokeWidth="4.2" strokeDasharray={`${waPct}, 100`} strokeDashoffset={`-${onlinePct}`} strokeLinecap="round" />
                  </>
                )}
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 900, color: '#07111F' }}>{channelTotal}</span>
                <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700 }}>pedidos</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#334155' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#0647E8' }} /> Tienda online
              </span>
              <strong style={{ color: '#07111F' }}>{onlinePct}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#334155' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#16C79A' }} /> WhatsApp
              </span>
              <strong style={{ color: '#07111F' }}>{waPct}%</strong>
            </div>
          </div>
        </div>

        <div style={card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={title}>Pedidos recientes</h3>
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              style={{ border: 'none', background: 'none', color: '#0647E8', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <span>Ver todos</span>
              <ArrowRight size={14} />
            </button>
          </div>
          {recentOrders.length === 0 ? (
            <p style={emptyText}>Aún no tienes pedidos. Cuando llegue el primero, lo verás aquí.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {recentOrders.map((ord) => {
                const wa = isWhatsApp(ord);
                return (
                  <div
                    key={ord.id || ord.order_number}
                    onClick={() => setActiveTab('orders')}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 10px', borderRadius: '10px', backgroundColor: '#F7F9FC', cursor: 'pointer' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '9px', backgroundColor: wa ? '#dcfce7' : '#eff6ff', color: wa ? '#15803d' : '#0647E8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {wa ? <MessageCircle size={15} /> : <ShoppingCart size={15} />}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#07111F' }}>
                          {ord.order_number || `#${ord.id || ''}`}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {ord.customer_name || 'Cliente'}
                        </div>
                      </div>
                    </div>
                    <strong style={{ fontSize: '0.84rem', color: '#07111F', flexShrink: 0 }}>
                      ${Number(ord.total || 0).toLocaleString('es-CO')}
                    </strong>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
        <div style={card}>
          <h3 style={{ ...title, marginBottom: '14px' }}>Productos más vendidos</h3>
          {topProducts.length === 0 ? (
            <p style={emptyText}>Sin ventas todavía. Aquí verás tus productos más vendidos reales.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {topProducts.map((p, idx) => {
                const pct = Math.round((p.count / maxSold) * 100);
                const img = productImage(p.name);
                return (
                  <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#94a3b8', width: '14px' }}>{idx + 1}</span>
                    {img ? (
                      <img src={img} alt={p.name} style={{ width: '34px', height: '34px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #e2e8f0', flexShrink: 0 }} />
                    ) : (
                      <span style={{ width: '34px', height: '34px', borderRadius: '8px', backgroundColor: '#F7F9FC', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', flexShrink: 0 }}>
                        <ShoppingBag size={15} />
                      </span>
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                        <span style={{ fontWeight: 700, color: '#07111F', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</span>
                        <span style={{ fontSize: '0.74rem', color: '#64748b', flexShrink: 0, marginLeft: '6px' }}>{p.count} ventas</span>
                      </div>
                      <div style={{ width: '100%', height: '6px', backgroundColor: '#f1f5f9', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', backgroundColor: '#0647E8', borderRadius: '999px' }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <Users size={18} color="#0647E8" />
            <h3 style={title}>Visitas y conversión</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
            <div style={{ backgroundColor: '#F7F9FC', borderRadius: '12px', padding: '14px', border: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, marginBottom: '4px' }}>Visitantes</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#07111F' }}>0</div>
            </div>
            <div style={{ backgroundColor: '#F7F9FC', borderRadius: '12px', padding: '14px', border: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, marginBottom: '4px' }}>Conversión</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#07111F' }}>0%</div>
            </div>
          </div>
          <p style={{ ...emptyText, marginBottom: '12px' }}>
            Sin Google Analytics conectado no hay datos de visitas. Conéctalo gratis y mide tu tráfico real.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab('analytics')}
            style={{ padding: '9px 16px', borderRadius: '10px', backgroundColor: '#0647E8', color: '#ffffff', fontWeight: 800, fontSize: '0.82rem', border: 'none', cursor: 'pointer' }}
          >
            Conectar Google Analytics
          </button>
        </div>

        <div style={card}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span style={{ width: '30px', height: '30px', borderRadius: '8px', backgroundColor: '#eff6ff', color: '#0647E8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DollarSign size={16} />
            </span>
            <h3 style={title}>Resumen financiero</h3>
          </div>
          <div style={{ fontSize: '1.7rem', fontWeight: 900, color: '#07111F', lineHeight: 1.15 }}>
            ${totalSales.toLocaleString('es-CO')}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>
            en ventas del período seleccionado
          </div>
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.84rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Pedidos</span>
              <strong style={{ color: '#07111F' }}>{totalOrders}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Costos registrados</span>
              <strong style={{ color: '#07111F' }}>
                {analyticsData?.hasCostData ? `$${Number(analyticsData.totalCost || 0).toLocaleString('es-CO')}` : 'Sin registrar'}
              </strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Ganancia estimada</span>
              <strong style={{ color: analyticsData?.hasCostData ? '#16C79A' : '#07111F' }}>
                {analyticsData?.hasCostData ? `$${Number(analyticsData.netProfit || 0).toLocaleString('es-CO')}` : '$0'}
              </strong>
            </div>
          </div>
          {!analyticsData?.hasCostData && (
            <p style={{ ...emptyText, marginTop: '12px' }}>
              Registra el costo de tus productos para ver tu ganancia real.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
