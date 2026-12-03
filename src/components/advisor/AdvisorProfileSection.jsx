import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Building2, Lock, Save, Eye, EyeOff } from 'lucide-react';
import {
  ACCOUNT_TYPE_OPTIONS,
  BANK_OPTIONS,
  updateAdvisorBankAccount,
} from '../../lib/advisorService';
import {
  changeAdvisorPassword,
  updateAdvisorProfile,
} from '../../lib/advisorAuthService';

export default function AdvisorProfileSection({ advisor, onReload, showToast }) {
  const [profileForm, setProfileForm] = useState({
    fullName: advisor.full_name || '',
    whatsapp: advisor.whatsapp || '',
    documentId: advisor.document_id || '',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const [bankForm, setBankForm] = useState({
    bankName: advisor.bank_name || 'Nequi',
    accountType: advisor.account_type || 'Nequi / Billetera Digital',
    accountNumber: advisor.account_number || '',
    accountHolderName: advisor.account_holder_name || advisor.full_name || '',
    accountHolderDoc: advisor.account_holder_doc || advisor.document_id || '',
  });
  const [savingBank, setSavingBank] = useState(false);

  const [passForm, setPassForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    const { error } = await updateAdvisorProfile(advisor.id, profileForm);
    setSavingProfile(false);
    if (error) {
      showToast(`Error: ${error.message}`);
      return;
    }
    showToast('Datos de perfil actualizados en Supabase.');
    onReload?.();
  };

  const handleSaveBank = async (e) => {
    e.preventDefault();
    setSavingBank(true);
    const { error } = await updateAdvisorBankAccount(advisor.id, bankForm);
    setSavingBank(false);
    if (error) {
      showToast(`Error guardando cuenta: ${error.message}`);
      return;
    }
    showToast('Cuenta bancaria guardada para recibir tus pagos.');
    onReload?.();
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passForm.newPassword !== passForm.confirmPassword) {
      showToast('La nueva contraseña y su confirmación no coinciden.');
      return;
    }
    setSavingPass(true);
    const { ok, error } = await changeAdvisorPassword(
      advisor.id,
      passForm.currentPassword,
      passForm.newPassword
    );
    setSavingPass(false);
    if (!ok || error) {
      showToast(error?.message || 'No se pudo cambiar la contraseña.');
      return;
    }
    setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    showToast('Contraseña actualizada con éxito.');
  };

  const inputStyle = {
    width: '100%',
    padding: '9px 11px',
    borderRadius: '9px',
    border: '1px solid #cbd5e1',
    fontSize: '0.86rem',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
          Mi Perfil y Seguridad
        </h2>
        <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '3px 0 0' }}>
          Actualiza tus datos personales, cuenta bancaria destino y contraseña de acceso
        </p>
      </div>

      {/* Datos Personales */}
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSaveProfile}
        style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <UserCheck size={18} color="#0050f0" />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Información Personal</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px', marginBottom: '14px' }}>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Nombre completo *</label>
            <input type="text" required value={profileForm.fullName} onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })} style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>WhatsApp *</label>
            <input type="tel" required value={profileForm.whatsapp} onChange={(e) => setProfileForm({ ...profileForm, whatsapp: e.target.value.replace(/\D/g, '') })} style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Cédula / Documento</label>
            <input type="text" value={profileForm.documentId} onChange={(e) => setProfileForm({ ...profileForm, documentId: e.target.value })} style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Correo electrónico (Acceso)</label>
            <input type="text" readOnly value={advisor.email || ''} style={{ ...inputStyle, backgroundColor: '#f8fafc', color: '#64748b' }} />
          </div>
        </div>

        <button type="submit" disabled={savingProfile} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '10px 18px', borderRadius: '10px', border: 'none', backgroundColor: '#0050f0', color: '#ffffff', fontWeight: 800, fontSize: '0.84rem', cursor: 'pointer' }}>
          <Save size={15} />
          <span>{savingProfile ? 'Guardando...' : 'Guardar Datos Personales'}</span>
        </button>
      </motion.form>

      {/* Cuenta Bancaria */}
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        onSubmit={handleSaveBank}
        style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <Building2 size={18} color="#0050f0" />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Cuenta Bancaria para Liquidación de Comisiones</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '14px' }}>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Banco o Billetera *</label>
            <select value={bankForm.bankName} onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })} style={{ ...inputStyle, backgroundColor: '#ffffff' }}>
              {BANK_OPTIONS.map((b) => (<option key={b} value={b}>{b}</option>))}
            </select>
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Tipo de Cuenta *</label>
            <select value={bankForm.accountType} onChange={(e) => setBankForm({ ...bankForm, accountType: e.target.value })} style={{ ...inputStyle, backgroundColor: '#ffffff' }}>
              {ACCOUNT_TYPE_OPTIONS.map((t) => (<option key={t} value={t}>{t}</option>))}
            </select>
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Número de Cuenta / Celular *</label>
            <input type="text" required value={bankForm.accountNumber} onChange={(e) => setBankForm({ ...bankForm, accountNumber: e.target.value })} style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Titular de la Cuenta *</label>
            <input type="text" required value={bankForm.accountHolderName} onChange={(e) => setBankForm({ ...bankForm, accountHolderName: e.target.value })} style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Cédula del Titular *</label>
            <input type="text" required value={bankForm.accountHolderDoc} onChange={(e) => setBankForm({ ...bankForm, accountHolderDoc: e.target.value.replace(/\D/g, '') })} style={inputStyle} />
          </div>
        </div>

        <button type="submit" disabled={savingBank} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '10px 18px', borderRadius: '10px', border: 'none', backgroundColor: '#16a34a', color: '#ffffff', fontWeight: 800, fontSize: '0.84rem', cursor: 'pointer' }}>
          <Save size={15} />
          <span>{savingBank ? 'Guardando...' : 'Guardar Cuenta Bancaria'}</span>
        </button>
      </motion.form>

      {/* Seguridad: Cambiar Contraseña */}
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.14 }}
        onSubmit={handleChangePassword}
        style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '22px', border: '1px solid #e2e8f0' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lock size={18} color="#0050f0" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Cambiar Contraseña</h3>
          </div>
          <button type="button" onClick={() => setShowPass(!showPass)} style={{ border: 'none', background: 'none', color: '#64748b', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
            <span>{showPass ? 'Ocultar' : 'Mostrar'}</span>
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '14px' }}>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Contraseña actual *</label>
            <input type={showPass ? 'text' : 'password'} required value={passForm.currentPassword} onChange={(e) => setPassForm({ ...passForm, currentPassword: e.target.value })} placeholder="••••••••" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Nueva contraseña (mín. 6 car.) *</label>
            <input type={showPass ? 'text' : 'password'} required minLength={6} value={passForm.newPassword} onChange={(e) => setPassForm({ ...passForm, newPassword: e.target.value })} placeholder="••••••••" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Confirmar nueva contraseña *</label>
            <input type={showPass ? 'text' : 'password'} required minLength={6} value={passForm.confirmPassword} onChange={(e) => setPassForm({ ...passForm, confirmPassword: e.target.value })} placeholder="••••••••" style={inputStyle} />
          </div>
        </div>

        <button type="submit" disabled={savingPass} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '10px 18px', borderRadius: '10px', border: 'none', backgroundColor: '#0b1528', color: '#ffffff', fontWeight: 800, fontSize: '0.84rem', cursor: 'pointer' }}>
          <Lock size={15} />
          <span>{savingPass ? 'Actualizando...' : 'Actualizar Contraseña'}</span>
        </button>
      </motion.form>
    </div>
  );
}
