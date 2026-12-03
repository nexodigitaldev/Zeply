import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  FileText,
  ExternalLink,
  DollarSign,
  Calendar,
  ArrowRight,
  X,
} from 'lucide-react';
import { formatCOP } from '../../lib/plansCatalog';
import {
  buildAdvisorChartsAndCutoffs,
  getCutoffInfoForDate,
  PLAN_META,
} from '../../lib/advisorAnalytics';

export default function AdvisorPayoutsSection({
  dashboardData,
  periodMonth,
  setActiveSection,
}) {
  const { advisor, myCommissions, myPayouts, stats } = dashboardData;
  const [receiptPreview, setReceiptPreview] = useState(null);

  const { cutoffs } = buildAdvisorChartsAndCutoffs(dashboardData, periodMonth);

  const payoutById = {};
  myPayouts.forEach((p) => {
    payoutById[p.id] = p;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Encabezado Pagos y Cortes */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
            Pagos y Cortes
          </h2>
          <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '3px 0 0' }}>
            Resumen mensual de comisiones ganadas por plan vendido, fechas de corte, día de pago y comprobantes
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveSection('profile')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '9px 14px',
            borderRadius: '10px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            color: '#0b1528',
            fontWeight: 800,
            fontSize: '0.8rem',
            cursor: 'pointer',
          }}
        >
          <Building2 size={15} color="#0050f0" />
          <span>
            {advisor.account_number
              ? `${advisor.bank_name} • ${advisor.account_number}`
              : 'Configurar Cuenta Bancaria'}
          </span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* 4 Tarjetas de Totales y Cortes */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))', gap: '16px' }}>
        {[
          {
            label: 'Total Acumulado del Mes',
            val: formatCOP(stats.monthCommissionCOP),
            sub: `${stats.monthLicenses} licencia(s) vendidas`,
            icon: DollarSign,
            bg: '#eff6ff',
            color: '#0050f0',
          },
          {
            label: 'Corte 1 (Días 1–15)',
            val: formatCOP(cutoffs.cutoff1COP),
            sub: `Día de pago: ${cutoffs.cutoff1Date} (${cutoffs.cutoff1Count} ventas)`,
            icon: Calendar,
            bg: '#e0f2fe',
            color: '#0284c7',
          },
          {
            label: 'Corte 2 (Días 16–30)',
            val: formatCOP(cutoffs.cutoff2COP),
            sub: `Día de pago: ${cutoffs.cutoff2Date} (${cutoffs.cutoff2Count} ventas)`,
            icon: Calendar,
            bg: '#f3e8ff',
            color: '#7c3aed',
          },
          {
            label: 'Comisiones Ya Pagadas',
            val: formatCOP(stats.paidBalanceCOP),
            sub: `Por liberar: ${formatCOP(stats.availableBalanceCOP)}`,
            icon: CheckCircle2,
            bg: '#dcfce7',
            color: '#15803d',
          },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '18px', border: '1px solid #e2e8f0' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: kpi.bg, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} />
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b' }}>{kpi.label}</div>
              </div>
              <div style={{ fontSize: '1.55rem', fontWeight: 900, color: '#0b1528' }}>{kpi.val}</div>
              <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '3px', fontWeight: 600 }}>{kpi.sub}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Tabla Detallada de Comisiones por Plan Vendido */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 900, color: '#0b1528', margin: '0 0 14px' }}>
          Historial de Comisiones por Plan Vendido ({myCommissions.length})
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.72rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '10px 9px' }}>Fecha Venta</th>
                <th style={{ padding: '10px 9px' }}>Plan Vendido</th>
                <th style={{ padding: '10px 9px' }}>Tienda / Cliente</th>
                <th style={{ padding: '10px 9px' }}>Comisión Ganada</th>
                <th style={{ padding: '10px 9px' }}>Día de Pago</th>
                <th style={{ padding: '10px 9px' }}>Estado & Comprobante</th>
              </tr>
            </thead>
            <tbody>
              {myCommissions.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ padding: '24px', textAlign: 'center', color: '#94a3b8' }}>
                    Cuando un cliente vinculado pague o renueve un plan, verás aquí tu comisión y su día de pago.
                  </td>
                </tr>
              ) : (
                myCommissions.map((c) => {
                  const cutoff = getCutoffInfoForDate(c.created_at);
                  const linkedPayout = c.payout_id ? payoutById[c.payout_id] : null;
                  const payDayLabel = linkedPayout?.paid_at
                    ? new Date(linkedPayout.paid_at).toLocaleDateString('es-CO', { dateStyle: 'medium' })
                    : cutoff.payoutDateLabel;

                  return (
                    <tr key={c.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '11px 9px', color: '#64748b' }}>
                        {new Date(c.created_at).toLocaleDateString('es-CO')}
                      </td>
                      <td style={{ padding: '11px 9px' }}>
                        <div style={{ fontWeight: 800, color: '#0b1528' }}>
                          {PLAN_META[c.plan_id]?.name || c.plan_id}
                        </div>
                        <div style={{ fontSize: '0.71rem', color: '#64748b' }}>
                          {c.event_type} • {formatCOP(c.gross_amount_cop)}
                        </div>
                      </td>
                      <td style={{ padding: '11px 9px', fontWeight: 700, color: '#1e293b' }}>
                        {c.tenant_name}
                      </td>
                      <td style={{ padding: '11px 9px', fontWeight: 900, color: '#16a34a' }}>
                        +{formatCOP(c.commission_amount_cop)}{' '}
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b' }}>
                          ({c.commission_pct}%)
                        </span>
                      </td>
                      <td style={{ padding: '11px 9px', fontWeight: 700, color: '#0b1528' }}>
                        <div>{payDayLabel}</div>
                        <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{cutoff.cutoffLabel}</div>
                      </td>
                      <td style={{ padding: '11px 9px' }}>
                        {c.status === 'PAID' ? (
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '4px 9px', borderRadius: '999px', backgroundColor: '#dcfce7', color: '#15803d' }}>
                              Pagada
                            </span>
                            {linkedPayout?.receipt_url && (
                              <button
                                type="button"
                                onClick={() => setReceiptPreview(linkedPayout)}
                                style={{ border: 'none', background: 'none', color: '#0050f0', fontWeight: 800, fontSize: '0.74rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px', padding: 0 }}
                              >
                                <FileText size={12} /> Comprobante
                              </button>
                            )}
                          </div>
                        ) : (
                          <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '4px 9px', borderRadius: '999px', backgroundColor: '#eff6ff', color: '#0050f0' }}>
                            En {cutoff.cutoffIndex === 1 ? 'Corte 1' : 'Corte 2'}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Historial de Transferencias Liquidadas */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 900, color: '#0b1528', margin: '0 0 12px' }}>
          Transferencias Liquidadas & Comprobantes ({myPayouts.length})
        </h3>
        {myPayouts.length === 0 ? (
          <div style={{ fontSize: '0.84rem', color: '#64748b' }}>Aún no hay desembolsos registrados en tu historial.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {myPayouts.map((p) => (
              <div key={p.id} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', padding: '14px', borderRadius: '12px', border: '1px solid #bbf7d0', backgroundColor: '#f0fdf4' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 9px', borderRadius: '999px', backgroundColor: '#16a34a', color: '#ffffff', fontSize: '0.72rem', fontWeight: 800 }}>
                      <CheckCircle2 size={12} /> Transferencia Exitosa
                    </span>
                    <strong style={{ fontSize: '1.05rem', color: '#0b1528' }}>{formatCOP(p.amount_cop)}</strong>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#334155', marginTop: '4px' }}>
                    {p.bank_name} • Cuenta {p.account_number} • Ref: <strong>{p.reference_code}</strong> • {p.licenses_count} licencia(s)
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                    Pagado el {new Date(p.paid_at || p.created_at).toLocaleString('es-CO')} {p.notes ? `• ${p.notes}` : ''}
                  </div>
                </div>

                {p.receipt_url && (
                  <button
                    type="button"
                    onClick={() => setReceiptPreview(p)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 13px', borderRadius: '9px', border: '1px solid #93c5fd', backgroundColor: '#ffffff', color: '#0050f0', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    <FileText size={14} /> Ver Comprobante
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Visor de Comprobante */}
      {receiptPreview && (
        <div onClick={() => setReceiptPreview(null)} style={{ position: 'fixed', inset: 0, zIndex: 160, backgroundColor: 'rgba(15,23,42,0.72)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '520px', backgroundColor: '#ffffff', borderRadius: '20px', padding: '22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h4 style={{ margin: 0, fontWeight: 900, color: '#0b1528' }}>Comprobante • Ref {receiptPreview.reference_code}</h4>
              <button onClick={() => setReceiptPreview(null)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#64748b' }}><X size={20} /></button>
            </div>
            {String(receiptPreview.receipt_url).startsWith('data:application/pdf') || String(receiptPreview.receipt_url).endsWith('.pdf') ? (
              <div style={{ padding: '24px', textAlign: 'center', backgroundColor: '#f8fafc', borderRadius: '12px' }}>
                <a href={receiptPreview.receipt_url} target="_blank" rel="noreferrer" download={receiptPreview.receipt_filename || 'comprobante.pdf'} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '10px 16px', borderRadius: '10px', backgroundColor: '#0050f0', color: '#ffffff', fontWeight: 800, textDecoration: 'none' }}>
                  Descargar / Abrir Comprobante PDF <ExternalLink size={14} />
                </a>
              </div>
            ) : (
              <img src={receiptPreview.receipt_url} alt="Comprobante de transferencia" style={{ width: '100%', maxHeight: '65vh', objectFit: 'contain', borderRadius: '12px', border: '1px solid #e2e8f0' }} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
