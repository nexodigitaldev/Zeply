import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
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
import {
  MASTER_ADMIN_EMAIL,
  MASTER_CONSOLE_PATH,
  MASTER_RECOVERY_PATH,
  clearLegacyMasterSession,
  isMasterUser,
} from '../lib/masterAuth';
import { ShieldCheck, Lock, Eye, EyeOff, CheckCircle2, Mail } from 'lucide-react';

// La clave maestra la verifica Supabase Auth en el servidor;
// en el código solo queda el correo autorizado (src/lib/masterAuth.js).

export default function MasterLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const passwordUpdated = searchParams.get('clave') === 'actualizada';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [rateLimitState, setRateLimitState] = useState(() => checkLoginRateLimit('master_login'));
  const [successMessage, setSuccessMessage] = useState(
    passwordUpdated ? 'Clave actualizada. Entra con tu clave nueva.' : ''
  );
  const [sendingRecovery, setSendingRecovery] = useState(false);
  const [recoveryCooldown, setRecoveryCooldown] = useState(0);

  useEffect(() => {
    clearLegacyMasterSession();
    let cancelled = false;
    supabase.auth.getSession().then(({ data }) => {
      if (!cancelled && isMasterUser(data?.session?.user)) {
        navigate(MASTER_CONSOLE_PATH, { replace: true });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  useEffect(() => {
    if (recoveryCooldown <= 0) return undefined;
    const timer = setTimeout(() => setRecoveryCooldown((v) => v - 1), 1000);
    return () => clearTimeout(timer);
  }, [recoveryCooldown]);

  useEffect(() => {
    const interval = setInterval(() => {
      const current = checkLoginRateLimit('master_login');
      setRateLimitState(current);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const registerFailedAttempt = (inputEmail) => {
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
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const currentRL = checkLoginRateLimit('master_login');
    setRateLimitState(currentRL);
    if (currentRL.blocked) {
      setErrorMessage(
        `Acceso bloqueado por seguridad tras 3 intentos fallidos. Intenta de nuevo en ${formatRemainingLockTime(currentRL.remainingSeconds)}.`
      );
      return;
    }

    const inputEmail = sanitizeInput(email).toLowerCase();

    if (!isValidEmail(inputEmail)) {
      setErrorMessage('Formato de correo electrónico inválido.');
      return;
    }

    // Solo el correo maestro puede entrar a la Consola Central.
    if (inputEmail !== MASTER_ADMIN_EMAIL) {
      registerFailedAttempt(inputEmail);
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: MASTER_ADMIN_EMAIL,
      password,
    });

    if (error || !isMasterUser(data?.user)) {
      if (data?.user) {
        await supabase.auth.signOut();
      }
      setLoading(false);
      registerFailedAttempt(inputEmail);
      return;
    }

    resetLoginRateLimit('master_login');
    clearLegacyMasterSession();
    logAuditEvent({
      actor: MASTER_ADMIN_EMAIL,
      action: 'INICIO_SESION_CENTRAL',
      target: MASTER_CONSOLE_PATH,
      status: 'SUCCESS',
      details: 'Acceso autorizado a la Consola Central Zeply.',
    });

    setLoading(false);
    navigate(MASTER_CONSOLE_PATH);
  };

  const handleForgotPassword = async () => {
    if (sendingRecovery || recoveryCooldown > 0) return;
    setErrorMessage('');
    setSuccessMessage('');
    setSendingRecovery(true);

    // El enlace siempre va al correo maestro fijo, nunca a otro correo.
    const { error } = await supabase.auth.resetPasswordForEmail(
      MASTER_ADMIN_EMAIL,
      { redirectTo: `${window.location.origin}${MASTER_RECOVERY_PATH}` }
    );

    setSendingRecovery(false);
    if (error) {
      setErrorMessage(
        'No se pudo enviar el correo de recuperación en este momento. Espera un minuto e inténtalo de nuevo.'
      );
      return;
    }

    setRecoveryCooldown(60);
    setSuccessMessage(
      'Si el correo maestro está registrado, te llegará un enlace para poner una clave nueva. Revisa tu bandeja de entrada y también el correo no deseado.'
    );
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

        {successMessage && (
          <div style={styles.successAlert}>
            <CheckCircle2 size={15} style={{ flexShrink: 0 }} />
            <span>{successMessage}</span>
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

          <button
            type="button"
            onClick={handleForgotPassword}
            disabled={sendingRecovery || recoveryCooldown > 0}
            style={{
              ...styles.forgotBtn,
              opacity: sendingRecovery || recoveryCooldown > 0 ? 0.6 : 1,
              cursor: sendingRecovery || recoveryCooldown > 0 ? 'not-allowed' : 'pointer',
            }}
          >
            <Mail size={14} />
            {sendingRecovery
              ? 'Enviando correo de recuperación…'
              : recoveryCooldown > 0
              ? `Correo enviado. Puedes pedir otro en ${recoveryCooldown} s`
              : 'Olvidé mi clave'}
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
  successAlert: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    backgroundColor: '#ecfdf5',
    border: '1px solid #a7f3d0',
    color: '#047857',
    padding: '10px 14px',
    borderRadius: '10px',
    fontSize: '12.5px',
    marginBottom: '18px',
    textAlign: 'center',
    fontWeight: '600',
  },
  forgotBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '7px',
    background: 'none',
    border: 'none',
    color: '#0050f0',
    fontSize: '13px',
    fontWeight: '700',
    padding: '4px',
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
