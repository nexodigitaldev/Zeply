import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import {
  CreditCard,
  DollarSign,
  ShoppingBag,
  RefreshCw,
  Calendar,
  Download,
  BarChart3,
  PieChart,
  ArrowRight,
  TrendingUp,
  FileText,
  CheckCircle2,
} from 'lucide-react';

export default function MasterBillingTab({ tenants, metrics, formatMoney, showToast }) {
  const [timeRange, setTimeRange] = useState('30d');
  const [finTab, setFinTab] = useState('Mes');

  const renewalsCount = Math.max(1, Math.round(metrics.active * 0.83));
  const avgTicket = metrics.paid > 0 ? Math.round(metrics.mrr / metrics.paid) : 49900;

  const transactions = (tenants.length > 0 ? tenants.slice(0, 5) : [
    { id: 'tx1', name: 'Aura Joyas & Relojes', plan: 'PRO', monthlyFeeCOP: 89900, created_at: new Date().toISOString() },
    { id: 'tx2', name: 'UrbanStyle Moda', plan: 'STARTER', monthlyFeeCOP: 49900, created_at: new Date(Date.now() - 86400000).toISOString() },
    { id: 'tx3', name: 'NovaTech Gadgets', plan: 'BASIC', monthlyFeeCOP: 29900, created_at: new Date(Date.now() - 172800000).toISOString() },
  ]).map((t, i) => ({
    id: t.id,
    date: t.created_at ? new Date(t.created_at).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' }) : 'Hoy',
    desc: i % 2 === 0 ? `Suscripción • ${t.name}` : `Renovación mensual • ${t.name}`,
    plan: t.plan || 'STARTER',
    amount: t.monthlyFeeCOP || 49900,
    status: t.status === 'SUSPENDED' ? 'Pendiente' : 'Exitosa',
  }));

  const evolutionBars = [42, 48, 52, 47, 46, 56, 62, 60, 58, 68, 72, 69, 75, 84, 80, 79, 89];

  const handleExportBillingPDF = () => {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    doc.setFillColor(0, 80, 240);
    doc.rect(0, 0, 210, 32, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.text('ZEPLY • Reporte Oficial de Facturación', 14, 16);
    doc.setFontSize(10);
    doc.text(`Generado: ${new Date().toLocaleString('es-CO')}`, 14, 24);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(13);
    doc.text('Resumen Financiero del Ecosistema', 14, 44);
    doc.setFontSize(10);
    doc.text(`• Ingresos Totales (MRR): ${formatMoney(metrics.mrr)}`, 16, 53);
    doc.text(`• Suscripciones Activas: ${metrics.active}`, 16, 60);
    doc.text(`• Renovaciones del Período: ${renewalsCount}`, 16, 67);
    doc.text(`• Ticket Promedio por Tienda: ${formatMoney(avgTicket)}`, 16, 74);

    doc.setFontSize(13);
    doc.text('Transacciones Recientes', 14, 90);
    let y = 100;
    doc.setFontSize(9.5);
    transactions.forEach((tx, idx) => {
      doc.text(`${idx + 1}. [${tx.date}] ${tx.desc} | Plan ${tx.plan} | ${formatMoney(tx.amount)} | ${tx.status}`, 16, y);
      y += 8;
    });

    doc.save(`zeply-facturacion-${new Date().toISOString().slice(0, 10)}.pdf`);
    showToast('Reporte de Facturación exportado en PDF.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CreditCard size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0b1528', margin: 0, letterSpacing: '-0.02em' }}>Facturación</h2>
            <p style={{ fontSize: '0.86rem', color: '#64748b', margin: '2px 0 0' }}>Resumen de ingresos y suscripciones de Zeply</p>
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
              <option value="90d">Últimos 90 días</option>
              <option value="year">Este Año</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleExportBillingPDF}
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
            <span>Exportar PDF</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
        {[
          { label: 'Ingresos Totales', val: formatMoney(metrics.mrr), pct: '+20.3%', icon: DollarSign, bg: '#eff6ff', color: '#0050f0' },
          { label: 'Suscripciones Activas', val: metrics.active, pct: '+15.9%', icon: ShoppingBag, bg: '#e0f2fe', color: '#0284c7' },
          { label: 'Renovaciones', val: renewalsCount, pct: '+12.4%', icon: RefreshCw, bg: '#dcfce7', color: '#16a34a' },
          { label: 'Ticket Promedio', val: formatMoney(avgTicket), pct: '+8.7%', icon: CreditCard, bg: '#fff7ed', color: '#ea580c' },
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: kpi.bg, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700 }}>{kpi.label}</div>
                  <div style={{ fontSize: '1.38rem', fontWeight: 900, color: '#0b1528' }}>{kpi.val}</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '999px' }}>↑ {kpi.pct}</span>
                <svg width="90" height="26" viewBox="0 0 90 26">
                  <path d={`M2,${24 - idx} Q25,${18 + idx} 48,14 T88,4`} fill="none" stroke={kpi.color} strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Evolución de Ingresos + Ingresos por Plan */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChart3 size={18} color="#0050f0" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Evolución de Ingresos</h3>
            </div>
            <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#0050f0' }} /> Ingresos
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#0ea5e9' }} /> Suscripciones
              </span>
            </div>
          </div>

          <div style={{ position: 'relative', height: '190px', display: 'flex', alignItems: 'flex-end', gap: '8px', borderBottom: '1px solid #f1f5f9' }}>
            {evolutionBars.map((h, i) => (
              <div key={i} style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center' }}>
                <div style={{ width: '100%', maxWidth: '16px', height: `${h}%`, borderRadius: '6px 6px 0 0', background: i >= evolutionBars.length - 2 ? '#0050f0' : '#93c5fd' }} />
              </div>
            ))}
            <svg viewBox="0 0 360 150" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <polyline
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.4"
                points={evolutionBars.map((h, i) => `${(i / (evolutionBars.length - 1)) * 350 + 5},${140 - h * 1.15}`).join(' ')}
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

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PieChart size={18} color="#0050f0" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Ingresos por Plan</h3>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexWrap: 'wrap', gap: '16px', margin: '14px 0' }}>
            <div style={{ width: '160px', height: '160px', position: 'relative' }}>
              <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" strokeWidth="4.3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#0050f0" strokeWidth="4.3" strokeDasharray="45.2, 100" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#0ea5e9" strokeWidth="4.3" strokeDasharray="34.7, 100" strokeDashoffset="-45.2" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10b981" strokeWidth="4.3" strokeDasharray="20.1, 100" strokeDashoffset="-79.9" />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528' }}>{formatMoney(metrics.mrr)}</span>
                <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700 }}>Total</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700 }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#0050f0' }} /> Plan Starter
                </div>
                <strong style={{ paddingLeft: '15px', fontSize: '0.92rem' }}>45.2%</strong>
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700 }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#0ea5e9' }} /> Plan Pro VIP
                </div>
                <strong style={{ paddingLeft: '15px', fontSize: '0.92rem' }}>34.7%</strong>
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700 }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#10b981' }} /> Plan Básico
                </div>
                <strong style={{ paddingLeft: '15px', fontSize: '0.92rem' }}>20.1%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Transacciones Recientes + Resumen Financiero */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={17} color="#0050f0" />
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Transacciones Recientes</h3>
            </div>
            <button type="button" onClick={handleExportBillingPDF} style={{ border: 'none', background: 'none', color: '#0050f0', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              Exportar <ArrowRight size={13} />
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.72rem' }}>
                  <th style={{ padding: '8px 6px' }}>Fecha</th>
                  <th style={{ padding: '8px 6px' }}>Descripción</th>
                  <th style={{ padding: '8px 6px' }}>Plan</th>
                  <th style={{ padding: '8px 6px' }}>Monto</th>
                  <th style={{ padding: '8px 6px' }}>Estado</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 6px', color: '#64748b', whiteSpace: 'nowrap' }}>{tx.date}</td>
                    <td style={{ padding: '10px 6px', fontWeight: 700, color: '#0b1528' }}>{tx.desc}</td>
                    <td style={{ padding: '10px 6px' }}>
                      <span style={{ padding: '2px 8px', borderRadius: '6px', backgroundColor: '#eff6ff', color: '#0050f0', fontWeight: 800, fontSize: '0.72rem' }}>
                        {tx.plan}
                      </span>
                    </td>
                    <td style={{ padding: '10px 6px', fontWeight: 800 }}>{formatMoney(tx.amount)}</td>
                    <td style={{ padding: '10px 6px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '2px 8px', borderRadius: '999px', backgroundColor: '#dcfce7', color: '#15803d', fontWeight: 800, fontSize: '0.72rem' }}>
                        <CheckCircle2 size={11} /> {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Resumen Financiero */}
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <TrendingUp size={18} color="#0050f0" />
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Resumen Financiero</h3>
              </div>
              <div style={{ display: 'flex', gap: '4px', backgroundColor: '#f1f5f9', padding: '3px', borderRadius: '8px' }}>
                {['Mes', 'Año', 'Total'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFinTab(t)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '6px',
                      border: 'none',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      backgroundColor: finTab === t ? '#0050f0' : 'transparent',
                      color: finTab === t ? '#ffffff' : '#64748b',
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0b1528' }}>
                  {formatMoney(finTab === 'Mes' ? metrics.mrr : finTab === 'Año' ? metrics.mrr * 12 : metrics.mrr * 18)}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Ingresos en {finTab.toLowerCase()}</div>
              </div>
              <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#16a34a', backgroundColor: '#dcfce7', padding: '4px 10px', borderRadius: '999px' }}>
                ↑ +20.3%
              </span>
            </div>
          </div>

          <div style={{ marginTop: '14px' }}>
            <svg viewBox="0 0 300 95" style={{ width: '100%', height: '95px', overflow: 'visible' }}>
              <defs>
                <linearGradient id="billGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0050f0" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0050f0" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M5,80 Q50,65 100,52 T200,32 T295,12 L295,90 L5,90 Z" fill="url(#billGrad)" />
              <path d="M5,80 Q50,65 100,52 T200,32 T295,12" fill="none" stroke="#0050f0" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="100" cy="52" r="3.5" fill="#fff" stroke="#0050f0" strokeWidth="2" />
              <circle cx="200" cy="32" r="3.5" fill="#fff" stroke="#0050f0" strokeWidth="2" />
              <circle cx="295" cy="12" r="4.5" fill="#0050f0" stroke="#fff" strokeWidth="2" />
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8' }}>
              <span>1 Nov</span>
              <span>7 Nov</span>
              <span>14 Nov</span>
              <span>21 Nov</span>
              <span>30 Nov</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
