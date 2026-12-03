import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, ShieldCheck, UserCheck, KeyRound, X, CheckCircle2 } from 'lucide-react';
import { loginAdvisor } from '../lib/advisorService';
import {
  requestAdvisorPasswordReset,
  confirmAdvisorPasswordReset,
} from '../lib/advisorAuthService';

export default function AdvisorLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Modal Restablecer Contraseña
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetStep, setResetStep] = useState(1);
  const [resetEmail, setResetEmail] = useState('');
  const [resetWhatsapp, setResetWhatsapp] = useState('');
  const [generatedHintCode, setGeneratedHintCode] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetError, setResetError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);
    const { advisor, error } = await loginAdvisor(email, password);
    setLoading(false);

    if (error || !advisor) {
      setErrorMsg(error?.message || 'Credenciales incorrectas.');
      return;
    }
    navigate('/asesoras');
  };

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setResetError('');
    setResetLoading(true);
    const res = await requestAdvisorPasswordReset(resetEmail, resetWhatsapp);
    setResetLoading(false);

    if (res.error || !res.resetCode) {
      setResetError(res.error?.message || 'No se pudo verificar tu cuenta.');
      return;
    }
    setGeneratedHintCode(res.resetCode);
    setResetCode(res.resetCode);
    setResetStep(2);
  };

  const handleConfirmReset = async (e) => {
    e.preventDefault();
    setResetError('');
    setResetLoading(true);
    const { ok, error } = await confirmAdvisorPasswordReset(resetEmail, resetCode, newPassword);
    setResetLoading(false);

    if (!ok || error) {
      setResetError(error?.message || 'No se pudo restablecer la contraseña.');
      return;
    }
    setEmail(resetEmail);
    setPassword('');
    setShowResetModal(false);
    setResetStep(1);
    setSuccessMsg('Contraseña restablecida con éxito. Ya puedes iniciar sesión.');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        background: 'radial-gradient(circle at top right, #e0f2fe 0%, #f8fafc 48%, #f1f5f9 100%)',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          width: '100%',
          maxWidth: '430px',
          backgroundColor: '#ffffff',
          borderRadius: '22px',
          padding: '36px 30px',
          boxShadow: '0 20px 45px -12px rgba(15, 23, 42, 0.09), 0 0 0 1px #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '22px' }}>
          <Link to="/" style={{ display: 'inline-block', marginBottom: '12px' }}>
            <img src="/zeply-logo.png" alt="Zeply" style={{ height: '40px', width: 'auto', display: 'block' }} />
          </Link>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 12px', borderRadius: '999px', backgroundColor: '#eff6ff', color: '#0050f0', fontSize: '0.74rem', fontWeight: 800, marginBottom: '10px' }}>
            <UserCheck size={14} /> PORTAL DE ASESORAS ZEPLY
          </div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
            Inicia sesión como Asesora
          </h1>
          <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0 }}>
            Accede a tus estadísticas, clientes vinculados, pagos y cortes
          </p>
        </div>

        {errorMsg && (
          <div style={{ padding: '10px 12px', borderRadius: '10px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: '0.82rem', fontWeight: 700, marginBottom: '14px' }}>
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div style={{ padding: '10px 12px', borderRadius: '10px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d', fontSize: '0.82rem', fontWeight: 700, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle2 size={15} /> <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '5px' }}>
              Correo electrónico *
            </label>
            <input
              type="email"
              required
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '11px 13px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
              <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>
                Contraseña *
              </label>
              <button
                type="button"
                onClick={() => {
                  setResetEmail(email);
                  setResetStep(1);
                  setResetError('');
                  setShowResetModal(true);
                }}
                style={{ border: 'none', background: 'none', color: '#0050f0', fontSize: '0.76rem', fontWeight: 800, cursor: 'pointer', padding: 0 }}
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
            <div style={{ position: 'relative' }}>
              <input
                type={showPass ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: '100%', padding: '11px 38px 11px 13px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'none', cursor: 'pointer', color: '#64748b' }}
              >
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '12px',
              border: 'none',
              background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '0.92rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              marginTop: '4px',
              boxShadow: '0 6px 18px rgba(0, 80, 240, 0.28)',
            }}
          >
            <span>{loading ? 'Ingresando...' : 'Entrar a mi Portal'}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ marginTop: '18px', paddingTop: '14px', borderTop: '1px solid #f1f5f9', textAlign: 'center', fontSize: '0.82rem', color: '#64748b' }}>
          ¿Te invitaron como asesora?{' '}
          <Link to="/asesoras/registro" style={{ color: '#0050f0', fontWeight: 800, textDecoration: 'none' }}>
            Regístrate aquí
          </Link>
        </div>

        <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', fontSize: '0.72rem', color: '#94a3b8' }}>
          <ShieldCheck size={13} /> Conectado en tiempo real a Base de Datos Zeply
        </div>
      </motion.div>

      {/* Modal Restablecer Contraseña */}
      <AnimatePresence>
        {showResetModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResetModal(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 140, backgroundColor: 'rgba(15,23,42,0.65)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: '100%', maxWidth: '420px', backgroundColor: '#ffffff', borderRadius: '20px', padding: '26px', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <KeyRound size={18} color="#0050f0" />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Restablecer Contraseña</h3>
                </div>
                <button onClick={() => setShowResetModal(false)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
              </div>

              {resetError && (
                <div style={{ padding: '9px 11px', borderRadius: '9px', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: '0.78rem', fontWeight: 700, marginBottom: '12px' }}>
                  {resetError}
                </div>
              )}

              {resetStep === 1 ? (
                <form onSubmit={handleRequestReset} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                    Verifica tu correo y el WhatsApp con el que te registraste para emitir un código de recuperación.
                  </p>
                  <input type="email" required placeholder="Correo electrónico *" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
                  <input type="tel" required placeholder="WhatsApp registrado *" value={resetWhatsapp} onChange={(e) => setResetWhatsapp(e.target.value.replace(/\D/g, ''))} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
                  <button type="submit" disabled={resetLoading} style={{ padding: '11px', borderRadius: '10px', border: 'none', backgroundColor: '#0050f0', color: '#ffffff', fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer' }}>
                    {resetLoading ? 'Verificando...' : 'Generar Código de Recuperación'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleConfirmReset} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ padding: '10px 12px', borderRadius: '10px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', color: '#1e40af', fontSize: '0.79rem', fontWeight: 700 }}>
                    Identidad verificada. Código temporal generado: <strong>{generatedHintCode}</strong> (válido por 30 min).
                  </div>
                  <input type="text" required placeholder="Código de 6 dígitos *" value={resetCode} onChange={(e) => setResetCode(e.target.value)} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 800, boxSizing: 'border-box' }} />
                  <input type="password" required minLength={6} placeholder="Nueva contraseña (mín. 6 car.) *" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.86rem', boxSizing: 'border-box' }} />
                  <button type="submit" disabled={resetLoading} style={{ padding: '11px', borderRadius: '10px', border: 'none', backgroundColor: '#16a34a', color: '#ffffff', fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer' }}>
                    {resetLoading ? 'Guardando...' : 'Guardar Nueva Contraseña'}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
