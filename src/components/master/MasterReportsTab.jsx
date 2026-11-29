import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import {
  BarChart3,
  Store,
  DollarSign,
  Users,
  MousePointerClick,
  Calendar,
  Download,
  PieChart,
  TrendingUp,
  Crown,
  ArrowRight,
  LayoutGrid,
} from 'lucide-react';

export default function MasterReportsTab({ tenants, metrics, formatMoney, showToast }) {
  const [timeRange, setTimeRange] = useState('30d');
  const [periodTab, setPeriodTab] = useState('Mes');

  const landingVisits = Math.max(12850, metrics.total * 518);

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
          `Total Facturación Mensual (MRR): ${formatMoney(metrics.mrr)}`,
          `GMV Acumulado en Tiendas: ${formatMoney(metrics.totalGMV)}`,
          `Suscripciones Pagas: ${metrics.paid}`,
          `Tasa de Conversión: ${metrics.conversionRate}%`,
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
          ...tenants.map((t, i) => `${i + 1}. ${t.name} (/tienda/${t.slug}) • Plan: ${t.plan} • Estado: ${t.status}`),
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
          ...tenants.map((t, i) => `${i + 1}. ${t.name} • WhatsApp: +57 ${t.whatsapp} • Nicho: ${t.niche || 'General'}`),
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
          `Plan Pro VIP: ${tenants.filter((t) => t.plan === 'PRO').length} tiendas`,
          `Plan Starter: ${tenants.filter((t) => t.plan === 'STARTER').length} tiendas`,
          `Plan Básico: ${tenants.filter((t) => t.plan === 'BASIC').length} tiendas`,
          `Prueba Gratis: ${tenants.filter((t) => t.plan === 'FREE_TRIAL').length} tiendas`,
        ]),
    },
    {
      title: 'Reporte de Tráfico',
      desc: 'Visitas y conversiones en la landing',
      icon: BarChart3,
      bg: '#f0f9ff',
      color: '#008be5',
      onGenerate: () =>
        exportSingleReportPDF('Reporte de Tráfico y Landing', [
          `Visitas Totales Estimadas: ${landingVisits.toLocaleString('es-CO')}`,
          `Tasa de Conversión Registro -> Pago: ${metrics.conversionRate}%`,
          `Tiendas en Prueba Gratuita: ${metrics.trials}`,
        ]),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BarChart3 size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0b1528', margin: 0, letterSpacing: '-0.02em' }}>Reportes</h2>
            <p style={{ fontSize: '0.86rem', color: '#64748b', margin: '2px 0 0' }}>Analiza el crecimiento y rendimiento de Zeply</p>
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
              <option value="year">Este Año</option>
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
              background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)',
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
          { label: 'Tiendas Registradas', val: metrics.total, pct: '+12.5%', icon: Store, bg: '#eff6ff', color: '#0050f0' },
          { label: 'Facturación Total', val: formatMoney(metrics.mrr), pct: '+20.3%', icon: DollarSign, bg: '#dcfce7', color: '#16a34a' },
          { label: 'Planes Vendidos', val: metrics.paid, pct: '+18.7%', icon: Users, bg: '#e0f2fe', color: '#0284c7' },
          { label: 'Visitas a la Landing', val: `${(landingVisits / 1000).toFixed(1)}K`, pct: '+15.9%', icon: MousePointerClick, bg: '#f0f9ff', color: '#008be5' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: kpi.bg, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '1.38rem', fontWeight: 900, color: '#0b1528' }}>{kpi.val}</div>
                  <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>{kpi.label}</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '999px' }}>↑ {kpi.pct}</span>
                <svg width="90" height="24" viewBox="0 0 90 24">
                  <path d="M2,21 Q25,16 48,14 T88,4" fill="none" stroke={kpi.color} strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Rendimiento General (3 Líneas) + Distribución de Reportes */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={18} color="#0050f0" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Rendimiento General</h3>
            </div>
            <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#0050f0' }} /> Visitas
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#0ea5e9' }} /> Registros
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} /> Ventas
              </span>
            </div>
          </div>

          <svg viewBox="0 0 400 175" style={{ width: '100%', height: '190px' }}>
            <line x1="0" y1="35" x2="400" y2="35" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="80" x2="400" y2="80" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="125" x2="400" y2="125" stroke="#f1f5f9" strokeWidth="1" />
            {/* Visitas */}
            <polyline fill="none" stroke="#0050f0" strokeWidth="2.5" points="10,95 60,82 110,85 160,65 210,55 260,52 310,36 360,30 390,18" />
            {/* Registros */}
            <polyline fill="none" stroke="#0ea5e9" strokeWidth="2.5" points="10,125 60,112 110,115 160,96 210,88 260,82 310,72 360,66 390,54" />
            {/* Ventas */}
            <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points="10,152 60,142 110,145 160,132 210,125 260,122 310,115 360,108 390,96" />
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#94a3b8', fontWeight: 600 }}>
            <span>1 Nov</span>
            <span>7 Nov</span>
            <span>14 Nov</span>
            <span>21 Nov</span>
            <span>30 Nov</span>
          </div>
        </div>

        {/* Distribución de Reportes */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PieChart size={18} color="#0050f0" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Distribución de Reportes</h3>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexWrap: 'wrap', gap: '16px', margin: '14px 0' }}>
            <div style={{ width: '160px', height: '160px', position: 'relative' }}>
              <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" strokeWidth="4.3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#0050f0" strokeWidth="4.3" strokeDasharray="52.3, 100" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#0ea5e9" strokeWidth="4.3" strokeDasharray="32.1, 100" strokeDashoffset="-52.3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10b981" strokeWidth="4.3" strokeDasharray="15.6, 100" strokeDashoffset="-84.4" />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528' }}>42.8K</span>
                <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700 }}>Total</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700 }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#0050f0' }} /> Visitas
                </div>
                <strong style={{ paddingLeft: '15px', fontSize: '0.92rem' }}>52.3%</strong>
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700 }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#0ea5e9' }} /> Registros
                </div>
                <strong style={{ paddingLeft: '15px', fontSize: '0.92rem' }}>32.1%</strong>
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700 }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#10b981' }} /> Ventas
                </div>
                <strong style={{ paddingLeft: '15px', fontSize: '0.92rem' }}>15.6%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Reportes Disponibles + Resumen por Período */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
        {/* Reportes Disponibles */}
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
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: rep.bg, color: rep.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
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

        {/* Resumen por Período */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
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

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {[
              { label: 'Nuevas Tiendas', val: periodTab === 'Día' ? Math.max(1, Math.round(metrics.total / 12)) : periodTab === 'Mes' ? metrics.total : metrics.total * 8, pct: '+16.9%', icon: Store, color: '#0050f0' },
              { label: 'Ingresos del Período', val: formatMoney(periodTab === 'Día' ? Math.round(metrics.mrr / 30) : periodTab === 'Mes' ? metrics.mrr : metrics.mrr * 12), pct: '+20.3%', icon: DollarSign, color: '#16a34a' },
              { label: 'Planes Vendidos', val: periodTab === 'Día' ? Math.max(1, Math.round(metrics.paid / 10)) : periodTab === 'Mes' ? metrics.paid : metrics.paid * 9, pct: '+18.7%', icon: Users, color: '#0284c7' },
              { label: 'Visitas del Período', val: periodTab === 'Día' ? '4.2K' : periodTab === 'Mes' ? `${(landingVisits / 1000).toFixed(1)}K` : '142.0K', pct: '+15.9%', icon: MousePointerClick, color: '#008be5' },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} style={{ backgroundColor: '#f8fafc', borderRadius: '14px', padding: '16px', textAlign: 'center', border: '1px solid #f1f5f9' }}>
                  <Icon size={20} color={card.color} style={{ margin: '0 auto 6px' }} />
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>{card.label}</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528', margin: '4px 0' }}>{card.val}</div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '999px' }}>
                    ↑ {card.pct}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
