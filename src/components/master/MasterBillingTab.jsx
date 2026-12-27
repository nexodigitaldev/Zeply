import React, { useMemo } from 'react';
import { jsPDF } from 'jspdf';
import { CreditCard, DollarSign, Download, FileText, Receipt, ShoppingBag } from 'lucide-react';

// Facturación con datos reales de Supabase: solo pagos registrados en
// tenants (last_payment_at + plan_price_paid). Sin cifras inventadas.
// La factura descargable es un comprobante de cobro: los datos legales
// del responsable aún no están definidos por Otto, así que van como
// «Por definir» y nunca se fabrican.

const PLAN_LABEL = { BASIC: 'Básico', STARTER: 'Starter', PRO: 'Pro VIP', FREE_TRIAL: 'Prueba gratis' };

function fechaEs(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function generarFacturaPDF({ tienda, plan, monto, fecha, formatMoney }) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const azul = [6, 71, 232]; const tinta = [7, 17, 31]; const gris = [100, 116, 139]; const menta = [22, 199, 154];
  // Encabezado tinta con marca
  doc.setFillColor(...tinta); doc.rect(0, 0, 210, 38, 'F');
  doc.setFillColor(...menta); doc.rect(0, 38, 210, 1.6, 'F');
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(24);
  doc.text('zeply', 14, 20);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(203, 213, 225);
  doc.text('Tu tienda online, vendiendo por WhatsApp y en automático', 14, 28);
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(15);
  doc.text('Comprobante de cobro', 196, 18, { align: 'right' });
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(203, 213, 225);
  doc.text(`Fecha: ${fechaEs(fecha)}`, 196, 26, { align: 'right' });

  // Emisor / cliente
  let y = 54;
  doc.setTextColor(...gris); doc.setFontSize(9); doc.setFont('helvetica', 'bold');
  doc.text('EMITE', 14, y); doc.text('CLIENTE', 110, y);
  doc.setTextColor(...tinta); doc.setFontSize(11);
  doc.text('Zeply', 14, y + 7); doc.text(tienda || '—', 110, y + 7);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(...gris);
  doc.text('Responsable legal: Por definir', 14, y + 13);
  doc.text('Identificación tributaria: Por definir', 14, y + 19);
  doc.text('Ciudad: Por definir', 14, y + 25);

  // Tabla de concepto
  y = 96;
  doc.setFillColor(247, 249, 252); doc.roundedRect(14, y - 7, 182, 12, 2, 2, 'F');
  doc.setTextColor(...gris); doc.setFont('helvetica', 'bold'); doc.setFontSize(9);
  doc.text('CONCEPTO', 18, y); doc.text('PLAN', 130, y); doc.text('VALOR', 192, y, { align: 'right' });
  y += 12;
  doc.setTextColor(...tinta); doc.setFont('helvetica', 'normal'); doc.setFontSize(11);
  doc.text('Suscripción mensual Zeply', 18, y);
  doc.text(PLAN_LABEL[plan] || plan || '—', 130, y);
  doc.text(formatMoney(monto), 192, y, { align: 'right' });
  doc.setDrawColor(226, 232, 240); doc.line(14, y + 6, 196, y + 6);

  // Total
  y += 20;
  doc.setFillColor(...azul); doc.roundedRect(118, y - 8, 78, 16, 3, 3, 'F');
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(12);
  doc.text('Total pagado', 124, y + 2);
  doc.text(formatMoney(monto), 192, y + 2, { align: 'right' });

  doc.setTextColor(...gris); doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
  doc.text('Este comprobante resume el cobro registrado en Zeply. No reemplaza la factura', 14, 262);
  doc.text('electrónica de venta cuando el responsable legal la emita.', 14, 268);
  doc.text('zeply • tienda-zeply.vercel.app', 196, 282, { align: 'right' });
  return doc;
}

export default function MasterBillingTab({ tenants, metrics, formatMoney, showToast }) {
  const pagos = useMemo(() => tenants
    .filter((t) => t.last_payment_at && Number(t.plan_price_paid) > 0)
    .map((t) => ({ id: t.id, tienda: t.name, plan: t.plan, monto: Number(t.plan_price_paid), fecha: t.last_payment_at }))
    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha)), [tenants]);

  const totalIngresos = pagos.reduce((a, p) => a + p.monto, 0);
  const ticket = pagos.length ? Math.round(totalIngresos / pagos.length) : 0;
  const porPlan = ['BASIC', 'STARTER', 'PRO'].map((plan) => ({
    plan, label: PLAN_LABEL[plan],
    monto: pagos.filter((p) => p.plan === plan).reduce((a, p) => a + p.monto, 0),
  }));
  const maxPlan = Math.max(1, ...porPlan.map((p) => p.monto));

  const descargarFactura = (p) => {
    generarFacturaPDF({ ...p, formatMoney }).save(`zeply-comprobante-${(p.tienda || 'tienda').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`);
    showToast('Comprobante de cobro descargado.');
  };

  const card = { backgroundColor: '#fff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0' };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Facturación</h2>
          <p style={{ fontSize: '0.86rem', color: '#64748b', margin: '2px 0 0' }}>Pagos de planes registrados en Supabase, sin cifras estimadas</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
        {[
          { label: 'Ingresos registrados', val: formatMoney(totalIngresos), icon: DollarSign },
          { label: 'Pagos registrados', val: pagos.length, icon: Receipt },
          { label: 'Tiendas con plan pago', val: metrics.paid, icon: ShoppingBag },
          { label: 'Ticket promedio real', val: formatMoney(ticket), icon: CreditCard },
        ].map(({ label, val, icon: Icon }) => (
          <div key={label} style={card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#64748b', fontSize: '0.78rem', fontWeight: 700 }}>
              <Icon size={17} color="#0050f0" /> {label}
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0b1528', marginTop: '8px' }}>{val}</div>
          </div>
        ))}
      </div>

      <div style={card}>
        <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b1528', margin: '0 0 16px' }}>Ingresos por plan</h3>
        {porPlan.map((p) => (
          <div key={p.plan} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ width: '90px', fontSize: '0.82rem', fontWeight: 700, color: '#0b1528' }}>{p.label}</span>
            <div style={{ flex: 1, height: '22px', backgroundColor: '#f1f5f9', borderRadius: '7px', overflow: 'hidden' }}>
              <div style={{ width: `${(p.monto / maxPlan) * 100}%`, height: '100%', backgroundColor: '#0050f0', borderRadius: '7px' }} />
            </div>
            <span style={{ width: '110px', textAlign: 'right', fontSize: '0.84rem', fontWeight: 800, color: '#0b1528' }}>{formatMoney(p.monto)}</span>
          </div>
        ))}
      </div>

      <div style={card}>
        <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b1528', margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText size={17} color="#0050f0" /> Pagos registrados
        </h3>
        {pagos.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
            Aún no hay pagos de planes registrados. Cuando una tienda pague su plan, el pago aparecerá aquí
            con su comprobante de cobro descargable.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.72rem' }}>
                  <th style={{ padding: '8px 6px' }}>Fecha</th><th style={{ padding: '8px 6px' }}>Tienda</th>
                  <th style={{ padding: '8px 6px' }}>Plan</th><th style={{ padding: '8px 6px' }}>Monto</th>
                  <th style={{ padding: '8px 6px' }}>Comprobante</th>
                </tr>
              </thead>
              <tbody>
                {pagos.map((p) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 6px', color: '#64748b' }}>{fechaEs(p.fecha)}</td>
                    <td style={{ padding: '10px 6px', fontWeight: 700, color: '#0b1528' }}>{p.tienda}</td>
                    <td style={{ padding: '10px 6px' }}>{PLAN_LABEL[p.plan] || p.plan}</td>
                    <td style={{ padding: '10px 6px', fontWeight: 800 }}>{formatMoney(p.monto)}</td>
                    <td style={{ padding: '10px 6px' }}>
                      <button type="button" onClick={() => descargarFactura(p)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#0050f0', fontWeight: 800, fontSize: '0.78rem', cursor: 'pointer' }}>
                        <Download size={13} /> Descargar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
