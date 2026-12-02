import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { loginAdvisor } from '../lib/advisorService';

export default function AdvisorLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    const { advisor, error } = await loginAdvisor(email, password);
    setLoading(false);

    if (error || !advisor) {
      setErrorMsg(error?.message || 'Credenciales incorrectas.');
      return;
    }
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
        background: 'radial-gradient(circle at top right, #e0f2fe 0%, #f8fafc 48%, #f1f5f9 100%)',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '430px',
          backgroundColor: '#ffffff',
          borderRadius: '22px',
          padding: '36px 30px',
          boxShadow: '0 20px 45px -12px rgba(15, 23, 42, 0.09), 0 0 0 1px #e2e8f0',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <Link to="/" style={{ display: 'inline-block', marginBottom: '12px' }}>
            <img src="/zeply-logo.png" alt="Zeply" style={{ height: '40px', width: 'auto' }} />
          </Link>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '5px 12px', borderRadius: '999px', backgroundColor: '#eff6ff', color: '#0050f0', fontSize: '0.74rem', fontWeight: 800, marginBottom: '10px' }}>
            <UserCheck size={14} /> PORTAL DE ASESORAS ZEPLY
          </div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
            Inicia sesión como Asesora
          </h1>
          <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0 }}>
            Consulta tus clientes vinculados, comisiones acumuladas y transferencias
          </p>
        </div>

        {errorMsg && (
          <div style={{ padding: '10px 12px', borderRadius: '10px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: '0.82rem', fontWeight: 700, marginBottom: '14px' }}>
            {errorMsg}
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
            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '5px' }}>
              Contraseña *
            </label>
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
      </div>
    </div>
  );
}
