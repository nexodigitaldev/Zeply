import React, { useState } from 'react';
import {
  X,
  Upload,
  CheckCircle2,
  Building2,
  ExternalLink,
  MessageCircle,
  FileText,
  Save,
} from 'lucide-react';
import { formatCOP } from '../../lib/plansCatalog';
import {
  createAdvisorAccount,
  executeAdvisorPayout,
  generateReferralCode,
  updateAdvisorSettings,
} from '../../lib/advisorService';

export function CreateAdvisorModal({ onClose, onCreated, showToast }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    documentId: '',
    referralCode: '',
    monthlyGoalCOP: 500000,
    password: '',
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    setSaving(true);
    const { advisor, error } = await createAdvisorAccount({
      ...form,
      createdBy: 'MASTER_ADMIN',
    });
    setSaving(false);
    if (error) {
      setErr(error.message || 'No se pudo registrar la asesora.');
      return;
    }
    showToast(`Asesora ${advisor.full_name} (${advisor.referral_code}) registrada.`);
    onCreated?.(advisor);
    onClose();
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 140, backgroundColor: 'rgba(15,23,42,0.65)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '490px', backgroundColor: '#ffffff', borderRadius: '20px', padding: '26px', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Registrar Nueva Asesora</h3>
          <button onClick={onClose} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
        </div>

        {err && (
          <div style={{ padding: '10px 12px', borderRadius: '10px', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: '0.8rem', fontWeight: 700, marginBottom: '12px' }}>
            {err}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>Nombre completo *</label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value, referralCode: form.referralCode || generateReferralCode(e.target.value) })}
                placeholder="Ej: Sofía Martínez"
                style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>WhatsApp *</label>
              <input
                type="tel"
                required
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value.replace(/\D/g, '') })}
                placeholder="3001234567"
                style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>Correo de acceso *</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="sofia@correo.com" style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>Cédula / ID</label>
              <input type="text" value={form.documentId} onChange={(e) => setForm({ ...form, documentId: e.target.value })} placeholder="Opcional" style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>Código de referido</label>
              <input type="text" value={form.referralCode} onChange={(e) => setForm({ ...form, referralCode: e.target.value.toUpperCase() })} placeholder="SOFIA2026" style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>Meta Mensual (COP)</label>
              <input type="number" min="50000" value={form.monthlyGoalCOP} onChange={(e) => setForm({ ...form, monthlyGoalCOP: Number(e.target.value) })} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>Contraseña inicial del portal *</label>
            <input type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Mínimo 6 caracteres" style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }} />
          </div>

          <button type="submit" disabled={saving} style={{ marginTop: '6px', padding: '12px', borderRadius: '10px', border: 'none', background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer' }}>
            {saving ? 'Registrando en Supabase...' : 'Crear Cuenta de Asesora'}
          </button>
        </form>
      </div>
    </div>
  );
}

export function PayoutTransferModal({ entry, onClose, onCompleted, showToast }) {
  const { advisor, availableCommissions, stats } = entry;
  const [referenceCode, setReferenceCode] = useState(`ZP-${Date.now().toString().slice(-6)}`);
  const [notes, setNotes] = useState('');
  const [receiptFile, setReceiptFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleConfirmPayout = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const { payout, error } = await executeAdvisorPayout({
      advisor,
      commissionIds: availableCommissions.map((c) => c.id),
      amountCOP: stats.availableBalanceCOP,
      referenceCode,
      notes,
      receiptFile,
    });
    setSubmitting(false);

    if (error) {
      showToast(`Error registrando transferencia: ${error.message}`);
      return;
    }
    showToast(`Transferencia exitosa registrada por ${formatCOP(payout.amount_cop)} para ${advisor.full_name}.`);
    onCompleted?.(payout);
    onClose();
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 145, backgroundColor: 'rgba(15,23,42,0.68)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '500px', backgroundColor: '#ffffff', borderRadius: '22px', padding: '26px', boxShadow: '0 25px 50px rgba(0,0,0,0.28)', borderTop: '5px solid #16a34a' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Transferir Comisión & Subir Comprobante</h3>
          <button onClick={onClose} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
        </div>

        <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '14px', padding: '14px', marginBottom: '14px' }}>
          <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#166534' }}>Total a transferir ({stats.availableLicenses} licencias acumuladas)</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 900, color: '#15803d', marginTop: '2px' }}>{formatCOP(stats.availableBalanceCOP)}</div>
        </div>

        {/* Datos Bancarios registrados por la asesora */}
        <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '14px', marginBottom: '16px', fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, color: '#0b1528', marginBottom: '8px' }}>
            <Building2 size={15} color="#0050f0" />
            <span>Cuenta Bancaria Destino ({advisor.full_name})</span>
          </div>
          {advisor.account_number ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', color: '#334155' }}>
              <div><strong>Banco:</strong> {advisor.bank_name}</div>
              <div><strong>Tipo:</strong> {advisor.account_type || 'N/A'}</div>
              <div><strong>Número:</strong> {advisor.account_number}</div>
              <div><strong>Titular:</strong> {advisor.account_holder_name || advisor.full_name}</div>
              {advisor.account_holder_doc && <div><strong>Cédula:</strong> {advisor.account_holder_doc}</div>}
            </div>
          ) : (
            <div style={{ color: '#b45309', fontWeight: 700 }}>
              La asesora aún no ha registrado su cuenta bancaria en su portal. Puedes coordinar por WhatsApp (+57 {advisor.whatsapp}).
            </div>
          )}
        </div>

        <form onSubmit={handleConfirmPayout} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Referencia / CUS de Transferencia *</label>
            <input type="text" required value={referenceCode} onChange={(e) => setReferenceCode(e.target.value)} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
          </div>

          <div>
            <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Subir Comprobante (Imagen o PDF) *</label>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px', borderRadius: '12px', border: '2px dashed #93c5fd', backgroundColor: '#eff6ff', color: '#0050f0', fontWeight: 800, fontSize: '0.84rem', cursor: 'pointer' }}>
              <Upload size={16} />
              <span>{receiptFile ? receiptFile.name : 'Seleccionar comprobante de pago'}</span>
              <input type="file" accept="image/*,.pdf" required onChange={(e) => setReceiptFile(e.target.files?.[0] || null)} style={{ display: 'none' }} />
            </label>
          </div>

          <div>
            <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Nota para la asesora (Opcional)</label>
            <input type="text" placeholder="Ej: Transferido vía Nequi hoy 2:30 PM" value={notes} onChange={(e) => setNotes(e.target.value)} style={{ width: '100%', padding: '9px 11px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
          </div>

          <button type="submit" disabled={submitting} style={{ padding: '12px', borderRadius: '11px', border: 'none', backgroundColor: '#16a34a', color: '#ffffff', fontWeight: 900, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px' }}>
            <CheckCircle2 size={17} />
            <span>{submitting ? 'Subiendo comprobante...' : 'Confirmar Transferencia Exitosa'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function AdvisorDetailModal({ entry, onClose, onRefresh, showToast }) {
  const { advisor, myTenants, myPayouts, stats } = entry;
  const [goalInput, setGoalInput] = useState(stats.monthlyGoalCOP);
  const [savingGoal, setSavingGoal] = useState(false);

  const handleSaveGoal = async () => {
    setSavingGoal(true);
    const { error } = await updateAdvisorSettings(advisor.id, { monthly_goal_cop: Number(goalInput) || 500000 });
    setSavingGoal(false);
    if (error) {
      showToast(`Error guardando meta: ${error.message}`);
    } else {
      showToast('Meta mensual actualizada.');
      onRefresh?.();
    }
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 140, backgroundColor: 'rgba(15,23,42,0.65)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '720px', backgroundColor: '#ffffff', borderRadius: '22px', padding: '26px', boxShadow: '0 25px 50px rgba(0,0,0,0.28)', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>{advisor.full_name}</h3>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
              {advisor.email} • WhatsApp +{advisor.whatsapp} • Código <strong>{advisor.referral_code}</strong>
            </span>
          </div>
          <button onClick={onClose} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
        </div>

        {/* Meta mensual editable */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', backgroundColor: '#f8fafc', padding: '12px 14px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '16px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155' }}>Meta mensual de comisión (Día 1-30):</span>
          <input type="number" value={goalInput} onChange={(e) => setGoalInput(Number(e.target.value))} style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', fontWeight: 800, width: '140px' }} />
          <button type="button" disabled={savingGoal} onClick={handleSaveGoal} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 12px', borderRadius: '8px', border: 'none', backgroundColor: '#0050f0', color: '#ffffff', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer' }}>
            <Save size={14} /> Guardar Meta
          </button>
        </div>

        {/* Tiendas vinculadas */}
        <h4 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0b1528', margin: '0 0 8px' }}>Tiendas Vinculadas ({myTenants.length})</h4>
        <div style={{ overflowX: 'auto', marginBottom: '18px', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                <th style={{ padding: '9px 10px' }}>Tienda & Titular</th>
                <th style={{ padding: '9px 10px' }}>Contacto</th>
                <th style={{ padding: '9px 10px' }}>Plan</th>
                <th style={{ padding: '9px 10px' }}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {myTenants.length === 0 ? (
                <tr><td colSpan="4" style={{ padding: '16px', textAlign: 'center', color: '#94a3b8' }}>Aún no tiene tiendas vinculadas.</td></tr>
              ) : (
                myTenants.map((t) => (
                  <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '9px 10px' }}>
                      <div style={{ fontWeight: 800, color: '#0b1528' }}>{t.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{t.owner_name || 'Titular'}</div>
                    </td>
                    <td style={{ padding: '9px 10px' }}>
                      <a href={`https://wa.me/57${String(t.whatsapp || '').replace(/\D/g, '')}`} target="_blank" rel="noreferrer" style={{ color: '#16a34a', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <MessageCircle size={12} /> +{t.whatsapp}
                      </a>
                      {t.owner_email && <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{t.owner_email}</div>}
                    </td>
                    <td style={{ padding: '9px 10px', fontWeight: 800 }}>{t.plan}</td>
                    <td style={{ padding: '9px 10px' }}>{t.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagos Realizados */}
        <h4 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0b1528', margin: '0 0 8px' }}>Transferencias Realizadas ({myPayouts.length})</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {myPayouts.length === 0 ? (
            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>No hay transferencias previas registradas.</div>
          ) : (
            myPayouts.map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '0.8rem' }}>
                <div>
                  <strong style={{ color: '#15803d' }}>{formatCOP(p.amount_cop)}</strong> • {p.bank_name} ({p.account_number}) • Ref: {p.reference_code}
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{new Date(p.paid_at || p.created_at).toLocaleString('es-CO')}</div>
                </div>
                {p.receipt_url && (
                  <a href={p.receipt_url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '5px 10px', borderRadius: '7px', backgroundColor: '#eff6ff', color: '#0050f0', fontWeight: 800, textDecoration: 'none', fontSize: '0.76rem' }}>
                    <FileText size={13} /> Comprobante <ExternalLink size={12} />
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
