import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  FileText,
  ExternalLink,
  Save,
  DollarSign,
  X,
} from 'lucide-react';
import { formatCOP } from '../../lib/plansCatalog';
import {
  ACCOUNT_TYPE_OPTIONS,
  BANK_OPTIONS,
  updateAdvisorBankAccount,
} from '../../lib/advisorService';

export default function AdvisorPayoutsSection({
  dashboardData,
  onReload,
  showToast,
}) {
  const { advisor, myCommissions, myPayouts, stats } = dashboardData;
  const [bankForm, setBankForm] = useState({
    bankName: advisor.bank_name || 'Nequi',
    accountType: advisor.account_type || 'Nequi / Billetera Digital',
    accountNumber: advisor.account_number || '',
    accountHolderName: advisor.account_holder_name || advisor.full_name || '',
    accountHolderDoc: advisor.account_holder_doc || advisor.document_id || '',
  });
  const [savingBank, setSavingBank] = useState(false);
  const [receiptPreview, setReceiptPreview] = useState(null);

  const handleSaveBank = async (e) => {
    e.preventDefault();
    setSavingBank(true);
    const { error } = await updateAdvisorBankAccount(advisor.id, bankForm);
    setSavingBank(false);
    if (error) {
      showToast(`Error guardando cuenta: ${error.message}`);
      return;
    }
    showToast('Cuenta bancaria guardada en Supabase para tus transferencias.');
    onReload?.();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Resumen Saldo Real */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#15803d', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <DollarSign size={15} /> Saldo Real Disponible por Liberar
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#15803d', marginTop: '4px' }}>
            {formatCOP(stats.availableBalanceCOP)}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
            Equivalente a {stats.availableLicenses} licencia(s) listas para transferencia
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#0050f0' }}>Total Ya Transferido</div>
          <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#0b1528', marginTop: '4px' }}>
            {formatCOP(stats.paidBalanceCOP)}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
            {myPayouts.length} transferencia(s) exitosa(s) registradas
          </div>
        </div>
      </div>

      {/* Formulario Cuenta Bancaria */}
      <form onSubmit={handleSaveBank} style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <Building2 size={19} color="#0050f0" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
            Mi Cuenta Bancaria para Recibir Pagos
          </h3>
        </div>
        <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 16px' }}>
          Registra Nequi, Bancolombia, Davivienda o tu banco de preferencia. El administrador verá estos datos al transferirte tus comisiones.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '14px' }}>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Banco o Billetera *</label>
            <select value={bankForm.bankName} onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', backgroundColor: '#ffffff' }}>
              {BANK_OPTIONS.map((b) => (<option key={b} value={b}>{b}</option>))}
            </select>
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Tipo de Cuenta *</label>
            <select value={bankForm.accountType} onChange={(e) => setBankForm({ ...bankForm, accountType: e.target.value })} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', backgroundColor: '#ffffff' }}>
              {ACCOUNT_TYPE_OPTIONS.map((t) => (<option key={t} value={t}>{t}</option>))}
            </select>
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Número de Cuenta / Celular *</label>
            <input type="text" required value={bankForm.accountNumber} onChange={(e) => setBankForm({ ...bankForm, accountNumber: e.target.value })} placeholder="Ej: 3001234567 o 01234567890" style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Nombre Completo del Titular *</label>
            <input type="text" required value={bankForm.accountHolderName} onChange={(e) => setBankForm({ ...bankForm, accountHolderName: e.target.value })} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Cédula del Titular *</label>
            <input type="text" required value={bankForm.accountHolderDoc} onChange={(e) => setBankForm({ ...bankForm, accountHolderDoc: e.target.value.replace(/\D/g, '') })} placeholder="1098765432" style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
          </div>
        </div>

        <button type="submit" disabled={savingBank} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '10px 18px', borderRadius: '10px', border: 'none', backgroundColor: '#0050f0', color: '#ffffff', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer' }}>
          <Save size={15} />
          <span>{savingBank ? 'Guardando...' : 'Guardar Cuenta Bancaria'}</span>
        </button>
      </form>

      {/* Historial de Transferencias & Comprobantes */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 900, color: '#0b1528', margin: '0 0 14px' }}>
          Transferencias Recibidas & Comprobantes ({myPayouts.length})
        </h3>
        {myPayouts.length === 0 ? (
          <div style={{ fontSize: '0.84rem', color: '#64748b' }}>Aún no tienes transferencias liquidadas.</div>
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
                    {new Date(p.paid_at || p.created_at).toLocaleString('es-CO')} {p.notes ? `• ${p.notes}` : ''}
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

      {/* Detalle de Comisiones por Licencia */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 900, color: '#0b1528', margin: '0 0 14px' }}>
          Desglose de Comisiones ({myCommissions.length})
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.81rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.72rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '9px' }}>Fecha</th>
                <th style={{ padding: '9px' }}>Tienda</th>
                <th style={{ padding: '9px' }}>Evento / Plan</th>
                <th style={{ padding: '9px' }}>Valor Pagado</th>
                <th style={{ padding: '9px' }}>Tu Comisión</th>
                <th style={{ padding: '9px' }}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {myCommissions.map((c) => (
                <tr key={c.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '10px 9px', color: '#64748b' }}>{new Date(c.created_at).toLocaleDateString('es-CO')}</td>
                  <td style={{ padding: '10px 9px', fontWeight: 800, color: '#0b1528' }}>{c.tenant_name}</td>
                  <td style={{ padding: '10px 9px' }}>{c.event_type} • {c.plan_id}</td>
                  <td style={{ padding: '10px 9px' }}>{formatCOP(c.gross_amount_cop)}</td>
                  <td style={{ padding: '10px 9px', fontWeight: 800, color: '#16a34a' }}>
                    {formatCOP(c.commission_amount_cop)} ({c.commission_pct}%)
                  </td>
                  <td style={{ padding: '10px 9px' }}>
                    <span style={{ fontSize: '0.71rem', fontWeight: 800, padding: '3px 8px', borderRadius: '999px', backgroundColor: c.status === 'PAID' ? '#dcfce7' : '#eff6ff', color: c.status === 'PAID' ? '#15803d' : '#0050f0' }}>
                      {c.status === 'PAID' ? 'Transferida' : 'Por Liberar'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
