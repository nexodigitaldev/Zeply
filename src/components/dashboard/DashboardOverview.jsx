import React from 'react';
import {
  ShoppingCart,
  ShieldCheck,
  MessageCircle,
  ShoppingBag,
  Users,
  TrendingUp,
  TrendingDown,
  Store,
  Heart,
  DollarSign,
  Calendar,
  ArrowRight,
  BarChart3,
  Clock,
} from 'lucide-react';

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
  const totalSales = analyticsData?.totalRevenue || 0;
  const totalOrders = analyticsData?.orderCount || orders?.length || 0;
  const whatsappOrders = Math.max(1, Math.round(totalOrders * 0.43));
  const avgTicket = totalOrders > 0 ? Math.round(totalSales / totalOrders) : 43500;

  // Datos para el gráfico combinado Barras (Ventas) + Línea (Pedidos)
  const dailyBars = [
    { day: '1 Jul', sales: 6.4, orders: 145 },
    { day: '', sales: 7.8, orders: 168 },
    { day: '', sales: 9.1, orders: 192 },
    { day: '', sales: 7.1, orders: 175 },
    { day: '7 Jul', sales: 6.5, orders: 162 },
    { day: '', sales: 9.8, orders: 204 },
    { day: '', sales: 7.4, orders: 215 },
    { day: '', sales: 10.2, orders: 224 },
    { day: '14 Jul', sales: 11.4, orders: 242 },
    { day: '', sales: 8.6, orders: 218 },
    { day: '', sales: 9.2, orders: 220 },
    { day: '', sales: 10.6, orders: 235 },
    { day: '21 Jul', sales: 11.5, orders: 252 },
    { day: '', sales: 12.1, orders: 268 },
    { day: '', sales: 11.0, orders: 256 },
    { day: '', sales: 10.4, orders: 262 },
    { day: '28 Jul', sales: 11.8, orders: 278 },
    { day: '', sales: 12.5, orders: 287 },
  ];

  const topProducts = [...(products || [])]
    .sort((a, b) => (b.sales_count || 0) - (a.sales_count || 0))
    .slice(0, 5);

  const maxSalesCount = Math.max(...topProducts.map((p) => p.sales_count || 12), 20);

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* HEADER DE DASHBOARD + BANNER PROMOCIONAL DERECHO */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '18px',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0b1528', margin: 0, letterSpacing: '-0.02em' }}>
              Dashboard
            </h2>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#ffffff', padding: '5px 12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <Calendar size={14} color="#0050f0" />
              <select
                value={dashboardMonth}
                onChange={(e) => {
                  setDashboardMonth(e.target.value);
                  showToast(`Mostrando métricas de ${e.target.value}`);
                }}
                style={{ border: 'none', background: 'none', fontSize: '0.8rem', fontWeight: 700, color: '#0b1528', outline: 'none', cursor: 'pointer' }}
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

        {/* Banner Azul Zeply "Tu tienda, en las mejores manos" */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0050f0 0%, #008be5 100%)',
            borderRadius: '18px',
            padding: '16px 22px',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            boxShadow: '0 10px 25px rgba(0, 80, 240, 0.22)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Store size={26} color="#ffffff" />
            </div>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, lineHeight: 1.25 }}>
                Tu tienda, en las mejores manos
              </div>
              <div style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.85)', marginTop: '2px' }}>
                0% comisiones por venta • Sincronizado con WhatsApp
              </div>
            </div>
          </div>
          <Heart size={20} color="rgba(255,255,255,0.85)" style={{ flexShrink: 0 }} />
        </div>
      </div>

      {/* FILA 1: 4 TARJETAS KPI CON SPARKLINE SVG */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        {/* KPI 1: Ventas Totales */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 20px', border: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden', boxShadow: '0 2px 10px rgba(15,23,42,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#eff6ff', color: '#0050f0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <ShoppingCart size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>Ventas Totales</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528', lineHeight: 1.15 }}>
                ${totalSales.toLocaleString('es-CO')}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: '6px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#16a34a', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
              ↑ {analyticsData?.growth || '+18.5%'}
            </span>
            <svg width="110" height="32" viewBox="0 0 110 32">
              <defs>
                <linearGradient id="spark1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0050f0" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0050f0" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M2,28 Q22,22 38,24 T70,12 T108,4 L108,32 L2,32 Z" fill="url(#spark1)" />
              <path d="M2,28 Q22,22 38,24 T70,12 T108,4" fill="none" stroke="#0050f0" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* KPI 2: Pedidos Realizados */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 20px', border: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden', boxShadow: '0 2px 10px rgba(15,23,42,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#ecfdf5', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>Pedidos Realizados</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528', lineHeight: 1.15 }}>
                {totalOrders}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: '6px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#16a34a' }}>↑ +12.3%</span>
            <svg width="110" height="32" viewBox="0 0 110 32">
              <defs>
                <linearGradient id="spark2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M2,27 Q25,25 45,18 T78,14 T108,5 L108,32 L2,32 Z" fill="url(#spark2)" />
              <path d="M2,27 Q25,25 45,18 T78,14 T108,5" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* KPI 3: Pedidos por WhatsApp */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 20px', border: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden', boxShadow: '0 2px 10px rgba(15,23,42,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <MessageCircle size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>Pedidos por WhatsApp</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528', lineHeight: 1.15 }}>
                {whatsappOrders}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: '6px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#16a34a' }}>↑ +20.1%</span>
            <svg width="110" height="32" viewBox="0 0 110 32">
              <defs>
                <linearGradient id="spark3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16a34a" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#16a34a" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M2,29 Q28,20 50,22 T82,10 T108,3 L108,32 L2,32 Z" fill="url(#spark3)" />
              <path d="M2,29 Q28,20 50,22 T82,10 T108,3" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* KPI 4: Ticket Promedio */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px 20px', border: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden', boxShadow: '0 2px 10px rgba(15,23,42,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <ShoppingBag size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>Ticket Promedio</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528', lineHeight: 1.15 }}>
                ${avgTicket.toLocaleString('es-CO')}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: '6px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#16a34a' }}>↑ +6.7%</span>
            <svg width="110" height="32" viewBox="0 0 110 32">
              <defs>
                <linearGradient id="spark4" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M2,25 Q25,27 48,19 T80,12 T108,6 L108,32 L2,32 Z" fill="url(#spark4)" />
              <path d="M2,25 Q25,27 48,19 T80,12 T108,6" fill="none" stroke="#0ea5e9" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* FILA 2: GRÁFICO COMBINADO VENTAS VS PEDIDOS + DONUT CANALES + PEDIDOS RECIENTES */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
        {/* Ventas vs Pedidos (Barras + Línea) */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChart3 size={18} color="#0050f0" />
              <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Ventas vs Pedidos</h3>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '0.76rem', fontWeight: 700, color: '#475569' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#0050f0' }} /> Ventas
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#0ea5e9' }} /> Pedidos
              </span>
            </div>
          </div>

          <div style={{ position: 'relative', height: '190px', display: 'flex', alignItems: 'flex-end', gap: '6px', paddingTop: '20px', borderBottom: '1px solid #f1f5f9' }}>
            {dailyBars.map((b, i) => {
              const barH = Math.round((b.sales / 13) * 100);
              return (
                <div key={i} style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center' }}>
                  <div
                    title={`${b.orders} pedidos`}
                    style={{
                      width: '100%',
                      maxWidth: '14px',
                      height: `${barH}%`,
                      borderRadius: '5px 5px 0 0',
                      background: i >= dailyBars.length - 3 ? 'linear-gradient(180deg, #0050f0 0%, #3b82f6 100%)' : 'linear-gradient(180deg, #60a5fa 0%, #93c5fd 100%)',
                    }}
                  />
                </div>
              );
            })}
            {/* Línea superpuesta de tendencia */}
            <svg viewBox="0 0 360 150" preserveAspectRatio="none" style={{ position: 'absolute', inset: '10px 0 0 0', width: '100%', height: '165px', pointerEvents: 'none' }}>
              <polyline
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={dailyBars.map((b, i) => `${(i / (dailyBars.length - 1)) * 350 + 5},${145 - (b.orders / 300) * 130}`).join(' ')}
              />
            </svg>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px', fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>
            <span>1 {dashboardMonth.slice(0, 3)}</span>
            <span>7 {dashboardMonth.slice(0, 3)}</span>
            <span>14 {dashboardMonth.slice(0, 3)}</span>
            <span>21 {dashboardMonth.slice(0, 3)}</span>
            <span>28 {dashboardMonth.slice(0, 3)}</span>
          </div>
        </div>

        {/* Ventas por Canal (Donut Chart) */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Clock size={18} color="#0050f0" />
            <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Ventas por Canal</h3>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '10px 0' }}>
            <div style={{ width: '150px', height: '150px', position: 'relative' }}>
              <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" strokeWidth="4.2" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#0050f0" strokeWidth="4.2" strokeDasharray="64.7, 100" strokeLinecap="round" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10b981" strokeWidth="4.2" strokeDasharray="35.3, 100" strokeDashoffset="-64.7" strokeLinecap="round" />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528' }}>
                  ${(totalSales / 1000000).toFixed(2)}M
                </span>
                <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700 }}>Total</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#334155' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#0050f0' }} /> Tienda Online
              </span>
              <strong style={{ color: '#0b1528' }}>64.7%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#334155' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#10b981' }} /> WhatsApp Directo
              </span>
              <strong style={{ color: '#0b1528' }}>35.3%</strong>
            </div>
          </div>
        </div>

        {/* Pedidos Recientes */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Pedidos Recientes</h3>
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              style={{ border: 'none', background: 'none', color: '#0050f0', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <span>Ver todos</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {(orders && orders.length > 0 ? orders.slice(0, 5) : [
              { id: '10287', order_number: '#10287', total: 89900, channel: 'Online' },
              { id: '10286', order_number: '#10286', total: 49900, channel: 'WhatsApp' },
              { id: '10285', order_number: '#10285', total: 79900, channel: 'Online' },
              { id: '10284', order_number: '#10284', total: 59900, channel: 'WhatsApp' },
              { id: '10283', order_number: '#10283', total: 129900, channel: 'Online' },
            ]).map((ord, idx) => {
              const isWA = ord.channel === 'WhatsApp' || idx % 2 === 1;
              return (
                <div
                  key={ord.id || idx}
                  onClick={() => setActiveTab('orders')}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', borderRadius: '10px', backgroundColor: '#f8fafc', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '9px', backgroundColor: isWA ? '#dcfce7' : '#eff6ff', color: isWA ? '#16a34a' : '#0050f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {isWA ? <MessageCircle size={15} /> : <ShoppingCart size={15} />}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0b1528' }}>
                        {ord.order_number || `#ORD-${ord.id}`}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                        {ord.customer_name || (isWA ? 'Pedido WhatsApp' : 'Tienda Online')}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.68rem', fontWeight: 800, padding: '2px 8px', borderRadius: '6px', backgroundColor: isWA ? '#dcfce7' : '#e0f2fe', color: isWA ? '#15803d' : '#0369a1' }}>
                      {isWA ? 'WhatsApp' : 'Online'}
                    </span>
                    <strong style={{ fontSize: '0.84rem', color: '#0b1528' }}>
                      ${Number(ord.total || 0).toLocaleString('es-CO')}
                    </strong>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* FILA 3: PRODUCTOS MÁS VENDIDOS + CONVERSIÓN Y RENDIMIENTO + RESUMEN FINANCIERO */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
        {/* Productos Más Vendidos */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Productos Más Vendidos</h3>
            <button
              type="button"
              onClick={() => setActiveTab('inventory')}
              style={{ border: 'none', background: 'none', color: '#0050f0', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <span>Ver todos</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {topProducts.map((p, idx) => {
              const count = p.sales_count || Math.max(8, 36 - idx * 6);
              const pct = Math.min(100, Math.round((count / maxSalesCount) * 100));
              return (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#94a3b8', width: '14px' }}>{idx + 1}</span>
                  <img
                    src={p.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100'}
                    alt={p.name}
                    style={{ width: '34px', height: '34px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #e2e8f0', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, color: '#0b1528', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {p.name}
                      </span>
                      <span style={{ fontSize: '0.74rem', color: '#64748b', flexShrink: 0, marginLeft: '6px' }}>{count} ventas</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', backgroundColor: '#f1f5f9', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #0050f0 0%, #0ea5e9 100%)', borderRadius: '999px' }} />
                    </div>
                  </div>
                  <strong style={{ fontSize: '0.78rem', color: '#0b1528', width: '36px', textAlign: 'right' }}>{pct}%</strong>
                </div>
              );
            })}
          </div>
        </div>

        {/* Conversión y Rendimiento (2x2 Mini KPIs) */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <TrendingUp size={18} color="#0050f0" />
            <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Conversión y Rendimiento</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div style={{ backgroundColor: '#f8fafc', borderRadius: '14px', padding: '14px', border: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, marginBottom: '4px' }}>Tasa Conversión</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528' }}>4.8%</div>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#16a34a', marginTop: '4px' }}>↑ +0.6%</div>
            </div>

            <div style={{ backgroundColor: '#f8fafc', borderRadius: '14px', padding: '14px', border: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, marginBottom: '4px' }}>Visitantes</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528' }}>{(analyticsData?.monthVisits || 5980).toLocaleString('es-CO')}</div>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#16a34a', marginTop: '4px' }}>↑ +14.2%</div>
            </div>

            <div style={{ backgroundColor: '#f8fafc', borderRadius: '14px', padding: '14px', border: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, marginBottom: '4px' }}>Carrito Abandonado</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528' }}>18.7%</div>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#dc2626', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '3px' }}>
                <TrendingDown size={12} /> -1.2%
              </div>
            </div>

            <div style={{ backgroundColor: '#f8fafc', borderRadius: '14px', padding: '14px', border: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, marginBottom: '4px' }}>Retorno Clientes</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528' }}>32.5%</div>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#16a34a', marginTop: '4px' }}>↑ +3.1%</div>
            </div>
          </div>
        </div>

        {/* Resumen Financiero */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '8px', backgroundColor: '#eff6ff', color: '#0050f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <DollarSign size={16} />
                </div>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Resumen Financiero</h3>
              </div>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '3px 8px', borderRadius: '999px' }}>
                ↑ {analyticsData?.growth || '+18.5%'}
              </span>
            </div>

            <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0b1528', lineHeight: 1.15 }}>
              ${totalSales.toLocaleString('es-CO')}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
              en ventas este mes • Ganancia neta est.: <strong style={{ color: '#16a34a' }}>${(analyticsData?.netProfit || 0).toLocaleString('es-CO')}</strong>
            </div>
          </div>

          <div style={{ marginTop: '14px' }}>
            <svg viewBox="0 0 300 95" style={{ width: '100%', height: '95px', overflow: 'visible' }}>
              <defs>
                <linearGradient id="finGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0050f0" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0050f0" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M5,82 Q45,75 85,55 T175,45 T245,25 T295,12 L295,90 L5,90 Z" fill="url(#finGrad)" />
              <path d="M5,82 Q45,75 85,55 T175,45 T245,25 T295,12" fill="none" stroke="#0050f0" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="85" cy="55" r="3.5" fill="#ffffff" stroke="#0050f0" strokeWidth="2" />
              <circle cx="175" cy="45" r="3.5" fill="#ffffff" stroke="#0050f0" strokeWidth="2" />
              <circle cx="245" cy="25" r="3.5" fill="#ffffff" stroke="#0050f0" strokeWidth="2" />
              <circle cx="295" cy="12" r="4.5" fill="#0050f0" stroke="#ffffff" strokeWidth="2" />
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', marginTop: '4px' }}>
              <span>1 {dashboardMonth.slice(0, 3)}</span>
              <span>7 {dashboardMonth.slice(0, 3)}</span>
              <span>14 {dashboardMonth.slice(0, 3)}</span>
              <span>21 {dashboardMonth.slice(0, 3)}</span>
              <span>28 {dashboardMonth.slice(0, 3)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
