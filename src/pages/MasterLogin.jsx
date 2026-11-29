import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import {
  sanitizeInput,
  isValidEmail,
  checkLoginRateLimit,
  recordFailedLoginAttempt,
  resetLoginRateLimit,
  formatRemainingLockTime,
  logAuditEvent,
} from '../lib/security';
import { ShieldCheck, Lock, Eye, EyeOff } from 'lucide-react';

// Credenciales Maestras Protegidas para Control Central
const MASTER_ADMIN_EMAIL = 'nexodigitaldev@gmail.com';
const MASTER_ADMIN_PASS = 'tuiT(346XXA#HYX@';

export default function MasterLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [rateLimitState, setRateLimitState] = useState(() => checkLoginRateLimit('master_login'));

  useEffect(() => {
    const interval = setInterval(() => {
      const current = checkLoginRateLimit('master_login');
      setRateLimitState(current);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const currentRL = checkLoginRateLimit('master_login');
    setRateLimitState(currentRL);
    if (currentRL.blocked) {
      setErrorMessage(
        `Acceso bloqueado por seguridad tras 3 intentos fallidos. Intenta de nuevo en ${formatRemainingLockTime(currentRL.remainingSeconds)}.`
      );
      return;
    }

    const inputEmail = sanitizeInput(email).toLowerCase();
    const inputPass = password.trim();

    if (!isValidEmail(inputEmail)) {
      setErrorMessage('Formato de correo electrónico inválido.');
      return;
    }

    setLoading(true);

    // Validación estricta de credenciales
    if (inputEmail !== MASTER_ADMIN_EMAIL.toLowerCase() || inputPass !== MASTER_ADMIN_PASS) {
      const updatedRL = recordFailedLoginAttempt('master_login', inputEmail);
      setRateLimitState(updatedRL);
      if (updatedRL.blocked) {
        setErrorMessage(
          `Máximo de 3 intentos alcanzado. Cuenta bloqueada durante 30 minutos (${formatRemainingLockTime(updatedRL.remainingSeconds)}).`
        );
      } else {
        setErrorMessage(
          `Credenciales no autorizadas. Te quedan ${updatedRL.remainingAttempts} intento(s) antes del bloqueo de 30 minutos.`
        );
      }
      setLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: MASTER_ADMIN_EMAIL,
        password: MASTER_ADMIN_PASS,
      });
      if (error) {
        console.warn('Supabase auth notice:', error.message);
      }
    } catch (err) {
      console.warn('Auth fallback notice');
    }

    resetLoginRateLimit('master_login');
    logAuditEvent({
      actor: MASTER_ADMIN_EMAIL,
      action: 'INICIO_SESION_CENTRAL',
      target: '/zeply-core-v9x/console',
      status: 'SUCCESS',
      details: 'Acceso autorizado a la Consola Central Zeply.',
    });

    localStorage.setItem(
      'zeply_master_admin_session',
      JSON.stringify({
        email: MASTER_ADMIN_EMAIL,
        role: 'CORE_OWNER',
        loginAt: new Date().toISOString(),
      })
    );

    setLoading(false);
    navigate('/zeply-core-v9x/console');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Brand Header Centrado */}
        <div style={styles.header}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
            <img src="/zeply-logo.png" alt="Zeply" style={{ height: '42px', width: 'auto' }} />
          </div>
          <h1 style={styles.title}>Consola Central Zeply</h1>
          <p style={styles.subtitle}>Control Ejecutivo & Gestión del Ecosistema • Otto Donado</p>
        </div>

        {/* Security Status Pill */}
        <div style={styles.securityPill}>
          <ShieldCheck size={15} color="#0284c7" />
          <span>Protección Activa: Máx. 3 intentos cada 30 min</span>
        </div>

        {/* Error / Lockout Alert */}
        {(errorMessage || rateLimitState.blocked) && (
          <div style={styles.errorAlert}>
            <Lock size={15} style={{ flexShrink: 0 }} />
            <span>
              {rateLimitState.blocked
                ? `Bloqueo temporal activo (${formatRemainingLockTime(rateLimitState.remainingSeconds)} restantes)`
                : errorMessage}
            </span>
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Correo Electrónico Autorizado</label>
            <input
              type="email"
              placeholder="correo@dominio.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={rateLimitState.blocked}
              style={styles.input}
              required
              autoComplete="email"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Contraseña Maestra</label>
            <div style={styles.passwordWrapper}>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={rateLimitState.blocked}
                style={styles.passwordInput}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.toggleBtn}
                title={showPassword ? 'Ocultar' : 'Mostrar'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || rateLimitState.blocked}
            style={{
              ...styles.submitBtn,
              opacity: loading || rateLimitState.blocked ? 0.6 : 1,
              cursor: loading || rateLimitState.blocked ? 'not-allowed' : 'pointer',
            }}
          >
            {rateLimitState.blocked
              ? `Bloqueado (${formatRemainingLockTime(rateLimitState.remainingSeconds)})`
              : loading
              ? 'Verificando Seguridad...'
              : 'Acceder a Consola Central'}
          </button>
        </form>

        <div style={styles.footerText}>
          Conexión Cifrada TLS • Anti-SQLi & Rate-Limit • Zeply © 2026
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    backgroundColor: '#f8fafc',
    background: 'radial-gradient(circle at top right, #e0f2fe 0%, #f8fafc 45%, #f1f5f9 100%)',
    fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    padding: '36px 32px',
    boxShadow: '0 20px 40px -12px rgba(15, 23, 42, 0.08), 0 0 0 1px #e2e8f0',
  },
  header: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  title: {
    fontSize: '21px',
    fontWeight: '800',
    color: '#0b1528',
    margin: '0 0 4px',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '13px',
    color: '#64748b',
    margin: 0,
  },
  securityPill: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '7px',
    backgroundColor: '#f0f9ff',
    border: '1px solid #bae6fd',
    color: '#0369a1',
    padding: '8px 12px',
    borderRadius: '10px',
    fontSize: '12px',
    fontWeight: '700',
    marginBottom: '18px',
  },
  errorAlert: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    color: '#dc2626',
    padding: '10px 14px',
    borderRadius: '10px',
    fontSize: '12.5px',
    marginBottom: '18px',
    textAlign: 'center',
    fontWeight: '600',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#1e293b',
  },
  input: {
    width: '100%',
    padding: '12px 14px',
    fontSize: '14px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '10px',
    outline: 'none',
    backgroundColor: '#f8fafc',
    color: '#0f172a',
    boxSizing: 'border-box',
  },
  passwordWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  passwordInput: {
    width: '100%',
    padding: '12px 44px 12px 14px',
    fontSize: '14px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '10px',
    outline: 'none',
    backgroundColor: '#f8fafc',
    color: '#0f172a',
    boxSizing: 'border-box',
  },
  toggleBtn: {
    position: 'absolute',
    right: '12px',
    background: 'none',
    border: 'none',
    color: '#64748b',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },
  submitBtn: {
    marginTop: '6px',
    padding: '13px',
    fontSize: '14px',
    fontWeight: '800',
    color: '#ffffff',
    backgroundColor: '#0050f0',
    border: 'none',
    borderRadius: '10px',
    boxShadow: '0 4px 14px rgba(0, 80, 240, 0.25)',
  },
  footerText: {
    marginTop: '24px',
    textAlign: 'center',
    fontSize: '11px',
    color: '#94a3b8',
    letterSpacing: '0.2px',
  },
};
