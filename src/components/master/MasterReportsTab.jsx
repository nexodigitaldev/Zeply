import React, { useMemo, useState } from 'react';
import { jsPDF } from 'jspdf';
import {
  BarChart3,
  Store,
  DollarSign,
  Users,
  Calendar,
  Download,
  TrendingUp,
  Crown,
  ArrowRight,
  LayoutGrid,
  ShoppingBag,
  Clock,
} from 'lucide-react';

const PLAN_ROWS = [
  { key: 'PRO', label: 'Pro VIP', color: '#0284c7' },
  { key: 'STARTER', label: 'Starter', color: '#0050f0' },
  { key: 'BASIC', label: 'Básico', color: '#10b981' },
  { key: 'FREE_TRIAL', label: 'Prueba gratis', color: '#94a3b8' },
];

function buildBuckets(tenants, timeRange) {
  const now = new Date();
  const buckets = [];
  if (timeRange === '7d') {
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      buckets.push({
        label: d.toLocaleDateString('es-CO', { weekday: 'short' }).replace('.', ''),
        start: d,
        end: new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1),
      });
    }
  } else if (timeRange === 'year') {
    for (let i = 11; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      buckets.push({
        label: d.toLocaleDateString('es-CO', { month: 'short' }).replace('.', ''),
        start: d,
        end: new Date(d.getFullYear(), d.getMonth() + 1, 1),
      });
    }
  } else {
    for (let i = 4; i >= 0; i -= 1) {
      const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1 - i * 7);
      const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - 7);
      buckets.push({
        label: start.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }).replace('.', ''),
        start,
        end,
      });
    }
  }
  return buckets.map((b) => {
    const inBucket = tenants.filter((t) => {
      const created = t.created_at ? new Date(t.created_at) : null;
      return created && created >= b.start && created < b.end;
    });
    return {
      ...b,
      registered: inBucket.length,
      paid: inBucket.filter((t) => t.plan !== 'FREE_TRIAL' && t.status === 'ACTIVE').length,
    };
  });
}

function BarChart({ data }) {
  const max = Math.max(...data.flatMap((d) => [d.registered, d.paid]), 1);
  const total = data.reduce((acc, d) => acc + d.registered, 0);
  const gridValues = [max, Math.ceil(max / 2), 0];
  return (
    <div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '190px', fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, textAlign: 'right', minWidth: '22px', paddingBottom: '2px' }}>
          {gridValues.map((v, i) => (
            <span key={i}>{v}</span>
          ))}
        </div>
        <div style={{ flex: 1, position: 'relative' }}>
          {[0, 50, 100].map((pct) => (
            <div key={pct} style={{ position: 'absolute', left: 0, right: 0, top: `${pct}%`, borderTop: pct === 100 ? '1px solid #cbd5e1' : '1px solid #f1f5f9' }} />
          ))}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '190px', position: 'relative' }}>
            {data.map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '3px', height: '100%' }}>
                <div
                  title={`${d.label}: ${d.registered} tienda(s) registrada(s)`}
                  style={{
                    width: '38%',
                    maxWidth: '26px',
                    height: `${Math.max((d.registered / max) * 100, d.registered > 0 ? 4 : 0)}%`,
                    backgroundColor: '#0050f0',
                    borderRadius: '5px 5px 0 0',
                    transition: 'height 0.4s ease',
                  }}
                />
                <div
                  title={`${d.label}: ${d.paid} con plan pago`}
                  style={{
                    width: '38%',
                    maxWidth: '26px',
                    height: `${Math.max((d.paid / max) * 100, d.paid > 0 ? 4 : 0)}%`,
                    backgroundColor: '#10b981',
                    borderRadius: '5px 5px 0 0',
                    transition: 'height 0.4s ease',
                  }}
                />
              </div>
            ))}
          </div>
          {total === 0 && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 16px' }}>
              <p style={{ fontSize: '0.84rem', color: '#64748b', fontWeight: 600, margin: 0, maxWidth: '320px' }}>
                Aún no hay tiendas registradas en este período. Cuando se registren, verás aquí su crecimiento real.
              </p>
            </div>
          )}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '6px', marginLeft: '32px', marginTop: '8px' }}>
        {data.map((d, i) => (
          <span key={i} style={{ flex: 1, textAlign: 'center', fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600, textTransform: 'capitalize' }}>
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function MasterReportsTab({ tenants, metrics, formatMoney, showToast }) {
  const [timeRange, setTimeRange] = useState('30d');
  const [periodTab, setPeriodTab] = useState('Mes');

  const chartData = useMemo(() => buildBuckets(tenants, timeRange), [tenants, timeRange]);
  const planDistribution = PLAN_ROWS.map((row) => ({
    ...row,
    count: tenants.filter((t) => t.plan === row.key).length,
  }));
  const maxPlanCount = Math.max(...planDistribution.map((r) => r.count), 1);
  const totalOrders = tenants.reduce((acc, t) => acc + (Number(t.ordersCount) || 0), 0);

  const periodStats = useMemo(() => {
    const now = new Date();
    const start =
      periodTab === 'Día'
        ? new Date(now.getFullYear(), now.getMonth(), now.getDate())
        : periodTab === 'Mes'
          ? new Date(now.getFullYear(), now.getMonth(), 1)
          : new Date(now.getFullYear(), 0, 1);
    const inPeriod = (value) => value && new Date(value) >= start;
    return {
      newStores: tenants.filter((t) => inPeriod(t.created_at)).length,
      planIncome: tenants
        .filter((t) => inPeriod(t.last_payment_at))
        .reduce((acc, t) => acc + (Number(t.plan_price_paid) || 0), 0),
    };
  }, [tenants, periodTab]);

  const exportSingleReportPDF = (reportTitle, rows) => {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    doc.setFillColor(0, 80, 240);
    doc.rect(0, 0, 210, 32, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(17);
    doc.text(`ZEPLY • ${reportTitle}`, 14, 16);
    doc.setFontSize(10);
    doc.text(`Fecha de emisión: ${new Date().toLocaleString('es-CO')}`, 14, 24);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(11);
    let y = 44;
    rows.forEach((line) => {
      if (y > 275) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, 14, y);
      y += 8;
    });

    const safeFile = reportTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    doc.save(`zeply-${safeFile}.pdf`);
    showToast(`${reportTitle} generado y descargado en PDF.`);
  };

  const availableReports = [
    {
      title: 'Reporte de Ventas',
      desc: 'Ingresos, facturación y suscripciones',
      icon: DollarSign,
      bg: '#eff6ff',
      color: '#0050f0',
      onGenerate: () =>
        exportSingleReportPDF('Reporte de Ventas y Facturación', [
          `Facturación Mensual según planes activos (MRR): ${formatMoney(metrics.mrr)}`,
          `Ventas acumuladas en tiendas: ${formatMoney(metrics.totalGMV)}`,
          `Planes pagos activos: ${metrics.paid}`,
          `Conversión registro a plan pago: ${metrics.conversionRate}%`,
        ]),
    },
    {
      title: 'Reporte de Tiendas',
      desc: 'Registro y crecimiento de comercios',
      icon: Store,
      bg: '#e0f2fe',
      color: '#0284c7',
      onGenerate: () =>
        exportSingleReportPDF('Reporte de Tiendas Registradas', [
          `Total Tiendas: ${metrics.total} | Activas: ${metrics.active} | Suspendidas: ${metrics.suspended}`,
          '--- Listado de Comercios ---',
          ...(tenants.length
            ? tenants.map((t, i) => `${i + 1}. ${t.name} (/tienda/${t.slug}) • Plan: ${t.plan} • Estado: ${t.status}`)
            : ['Aún no hay tiendas registradas.']),
        ]),
    },
    {
      title: 'Reporte de Usuarios',
      desc: 'Datos de usuarios y actividad',
      icon: Users,
      bg: '#dcfce7',
      color: '#16a34a',
      onGenerate: () =>
        exportSingleReportPDF('Reporte de Usuarios y Propietarios', [
          `Total Propietarios Registrados: ${metrics.total}`,
          ...(tenants.length
            ? tenants.map((t, i) => `${i + 1}. ${t.name} • WhatsApp: +57 ${t.whatsapp} • Nicho: ${t.niche || 'General'}`)
            : ['Aún no hay propietarios registrados.']),
        ]),
    },
    {
      title: 'Reporte de Planes',
      desc: 'Rendimiento de cada plan',
      icon: Crown,
      bg: '#fef3c7',
      color: '#d97706',
      onGenerate: () =>
        exportSingleReportPDF('Reporte de Planes de Suscripción', [
          ...planDistribution.map((r) => `Plan ${r.label}: ${r.count} tienda(s)`),
        ]),
    },
    {
      title: 'Reporte de Conversión',
      desc: 'Registros, pruebas y planes pagos',
      icon: BarChart3,
      bg: '#f0f9ff',
      color: '#008be5',
      onGenerate: () =>
        exportSingleReportPDF('Reporte de Conversión', [
          `Tiendas registradas: ${metrics.total}`,
          `En prueba gratuita: ${metrics.trials}`,
          `Planes pagos activos: ${metrics.paid}`,
          `Conversión registro a plan pago: ${metrics.conversionRate}%`,
        ]),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#0050f0', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BarChart3 size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0b1528', margin: 0, letterSpacing: '-0.02em' }}>Reportes</h2>
            <p style={{ fontSize: '0.86rem', color: '#64748b', margin: '2px 0 0' }}>Datos reales de tus tiendas en Supabase</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', backgroundColor: '#ffffff', padding: '8px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <Calendar size={15} color="#0050f0" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              style={{ border: 'none', background: 'none', fontSize: '0.82rem', fontWeight: 700, color: '#0b1528', outline: 'none' }}
            >
              <option value="30d">Últimos 30 días</option>
              <option value="7d">Últimos 7 días</option>
              <option value="year">Últimos 12 meses</option>
            </select>
          </div>

          <button
            type="button"
            onClick={availableReports[0].onGenerate}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '9px 16px',
              borderRadius: '10px',
              border: 'none',
              backgroundColor: '#0050f0',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '0.82rem',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0, 80, 240, 0.25)',
            }}
          >
            <Download size={15} />
            <span>Exportar</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
        {[
          { label: 'Tiendas Registradas', val: metrics.total, sub: `${metrics.active} activa(s)`, icon: Store, bg: '#eff6ff', color: '#0050f0' },
          { label: 'Facturación Mensual', val: formatMoney(metrics.mrr), sub: 'Según planes activos', icon: DollarSign, bg: '#dcfce7', color: '#16a34a' },
          { label: 'Planes Pagos', val: metrics.paid, sub: `${metrics.conversionRate}% de conversión`, icon: Users, bg: '#e0f2fe', color: '#0284c7' },
          { label: 'En Prueba Gratis', val: metrics.trials, sub: 'Prueba de 7 días', icon: Clock, bg: '#f0f9ff', color: '#008be5' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: kpi.bg, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '1.38rem', fontWeight: 900, color: '#0b1528' }}>{kpi.val}</div>
                  <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>{kpi.label}</div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 600 }}>{kpi.sub}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Crecimiento en barras + Distribución por plan */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={18} color="#0050f0" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Crecimiento de Tiendas</h3>
            </div>
            <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '3px', backgroundColor: '#0050f0' }} /> Registradas
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '3px', backgroundColor: '#10b981' }} /> Con plan pago
              </span>
            </div>
          </div>
          <BarChart data={chartData} />
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
            <Crown size={18} color="#0050f0" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Tiendas por Plan</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, justifyContent: 'center' }}>
            {planDistribution.map((row) => (
              <div key={row.key}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  <span>{row.label}</span>
                  <span>
                    {row.count} tienda(s)
                    {metrics.total > 0 ? ` • ${Math.round((row.count / metrics.total) * 100)}%` : ''}
                  </span>
                </div>
                <div style={{ height: '14px', backgroundColor: '#f1f5f9', borderRadius: '7px', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${(row.count / maxPlanCount) * 100}%`,
                      backgroundColor: row.color,
                      borderRadius: '7px',
                      transition: 'width 0.4s ease',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          {metrics.total === 0 && (
            <p style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, margin: '16px 0 0', textAlign: 'center' }}>
              Aún no hay tiendas registradas.
            </p>
          )}
        </div>
      </div>

      {/* Row 3: Reportes Disponibles + Resumen por Período */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <LayoutGrid size={18} color="#0050f0" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Reportes Disponibles</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {availableReports.map((rep) => {
              const Icon = rep.icon;
              return (
                <div key={rep.title} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: rep.bg, color: rep.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={17} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0b1528' }}>{rep.title}</div>
                      <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{rep.desc}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={rep.onGenerate}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      backgroundColor: '#ffffff',
                      color: '#0050f0',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      flexShrink: 0,
                    }}
                  >
                    <span>Generar</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={18} color="#0050f0" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Resumen por Período</h3>
            </div>
            <div style={{ display: 'flex', gap: '4px', backgroundColor: '#f1f5f9', padding: '3px', borderRadius: '8px' }}>
              {['Día', 'Mes', 'Año'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setPeriodTab(t)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    backgroundColor: periodTab === t ? '#0050f0' : 'transparent',
                    color: periodTab === t ? '#ffffff' : '#64748b',
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', flex: 1 }}>
            {[
              { label: 'Nuevas Tiendas', val: periodStats.newStores, sub: periodTab === 'Día' ? 'Registradas hoy' : periodTab === 'Mes' ? 'Registradas este mes' : 'Registradas este año', icon: Store, color: '#0050f0' },
              { label: 'Ingresos por Planes', val: formatMoney(periodStats.planIncome), sub: 'Pagos registrados en el período', icon: DollarSign, color: '#16a34a' },
              { label: 'Pedidos en Tiendas', val: totalOrders, sub: 'Total acumulado', icon: ShoppingBag, color: '#0284c7' },
              { label: 'Ventas en Tiendas', val: formatMoney(metrics.totalGMV), sub: 'Total acumulado', icon: TrendingUp, color: '#008be5' },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} style={{ backgroundColor: '#f8fafc', borderRadius: '14px', padding: '16px', textAlign: 'center', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={20} color={card.color} style={{ marginBottom: '6px' }} />
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>{card.label}</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528', margin: '4px 0' }}>{card.val}</div>
                  <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>{card.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
