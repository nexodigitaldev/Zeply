import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';
import {
  createAdvisorAccount,
  generateReferralCode,
  saveAdvisorSession,
} from '../lib/advisorService';

export default function AdvisorRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    documentId: '',
    referralCode: '',
    password: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    const { advisor, error } = await createAdvisorAccount({
      ...form,
      createdBy: 'INVITE_LINK',
    });
    setLoading(false);

    if (error || !advisor) {
      setErrorMsg(error?.message || 'No se pudo completar tu registro.');
      return;
    }

    saveAdvisorSession(advisor);
    navigate('/asesoras');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        background: 'radial-gradient(circle at top left, #dbeafe 0%, #fafcfd 50%, #f1f5f9 100%)',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '470px',
          backgroundColor: '#ffffff',
          borderRadius: '22px',
          padding: '34px 30px',
          boxShadow: '0 20px 45px -12px rgba(15, 23, 42, 0.09), 0 0 0 1px #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '20px' }}>
          <Link to="/" style={{ display: 'inline-block', marginBottom: '10px' }}>
            <img src="/zeply-logo.png" alt="Zeply" style={{ height: '38px', width: 'auto', display: 'block' }} />
          </Link>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 12px', borderRadius: '999px', backgroundColor: '#ecfdf5', color: '#047857', fontSize: '0.73rem', fontWeight: 800, marginBottom: '8px' }}>
            <Sparkles size={13} /> REGISTRO DE ASESORA COMERCIAL
          </div>
          <h1 style={{ fontSize: '1.38rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
            Crea tu Cuenta de Asesora
          </h1>
          <p style={{ fontSize: '0.83rem', color: '#64748b', margin: 0 }}>
            Gana comisiones recurrentes por cada tienda y renovación de plan en Zeply
          </p>
        </div>

        {errorMsg && (
          <div style={{ padding: '10px 12px', borderRadius: '10px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: '0.8rem', fontWeight: 700, marginBottom: '12px' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
          <div>
            <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>
              Nombre completo *
            </label>
            <input
              type="text"
              required
              placeholder="Ej: Valentina Ríos"
              value={form.fullName}
              onChange={(e) => {
                const name = e.target.value;
                setForm((prev) => ({
                  ...prev,
                  fullName: name,
                  referralCode: prev.referralCode || generateReferralCode(name),
                }));
              }}
              style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>
                WhatsApp *
              </label>
              <input
                type="tel"
                required
                placeholder="3001234567"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value.replace(/\D/g, '') })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>
                Cédula / Documento
              </label>
              <input
                type="text"
                placeholder="1098765432"
                value={form.documentId}
                onChange={(e) => setForm({ ...form, documentId: e.target.value.replace(/\D/g, '') })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>
              Correo electrónico *
            </label>
            <input
              type="email"
              required
              placeholder="valentina@correo.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>
              Tu Código Único de Referido
            </label>
            <input
              type="text"
              required
              value={form.referralCode}
              onChange={(e) => setForm({ ...form, referralCode: e.target.value.toUpperCase().replace(/[^A-Z0-9-_]/g, '') })}
              placeholder="VALEN2026"
              style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', fontWeight: 800, boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.76rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '3px' }}>
              Contraseña (mínimo 6 caracteres) *
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPass ? 'text' : 'password'}
                required
                minLength={6}
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                style={{ width: '100%', padding: '10px 38px 10px 12px', borderRadius: '9px', border: '1.5px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'none', cursor: 'pointer', color: '#64748b' }}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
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
              marginTop: '6px',
              boxShadow: '0 6px 18px rgba(0, 80, 240, 0.28)',
            }}
          >
            <span>{loading ? 'Creando cuenta...' : 'Registrarme y Entrar al Portal'}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #f1f5f9', textAlign: 'center', fontSize: '0.82rem', color: '#64748b' }}>
          ¿Ya tienes cuenta?{' '}
          <Link to="/asesoras/login" style={{ color: '#0050f0', fontWeight: 800, textDecoration: 'none' }}>
            Inicia sesión aquí
          </Link>
        </div>
      </div>
    </div>
  );
}
