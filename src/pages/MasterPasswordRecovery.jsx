import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import {
  MASTER_LOGIN_PATH,
  clearLegacyMasterSession,
  isMasterUser,
} from '../lib/masterAuth';
import { ShieldCheck, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

// Página a la que llega el enlace de recuperación del correo maestro.
// Supabase crea una sesión temporal de recovery; con ella se pone la
// clave nueva y luego se cierra la sesión para entrar desde el login.
export default function MasterPasswordRecovery() {
  const navigate = useNavigate();
  const [status, setStatus] = useState('checking'); // checking | ready | invalid | done
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let cancelled = false;
    clearLegacyMasterSession();

    const hashParams = new URLSearchParams(
      window.location.hash.replace(/^#/, '')
    );
    if (hashParams.get('error') || hashParams.get('error_code')) {
      setStatus('invalid');
      return undefined;
    }

    const acceptSession = async (session) => {
      if (cancelled) return;
      if (!session?.user) return;
      if (!isMasterUser(session.user)) {
        await supabase.auth.signOut();
        if (!cancelled) setStatus('invalid');
        return;
      }
      setStatus('ready');
    };

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN') {
          acceptSession(session);
        }
      }
    );

    supabase.auth.getSession().then(({ data }) => {
      if (data?.session) {
        acceptSession(data.session);
      }
    });

    // Si el enlace no trae sesión de recovery, no hay nada que cambiar.
    const timer = setTimeout(() => {
      if (!cancelled) {
        setStatus((current) => (current === 'checking' ? 'invalid' : current));
      }
    }, 4000);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (password.length < 10) {
      setErrorMessage('La clave nueva debe tener al menos 10 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Las dos claves no coinciden. Revísalas e inténtalo de nuevo.');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setLoading(false);
      setErrorMessage(
        'No se pudo guardar la clave nueva. El enlace pudo vencer: pide uno nuevo desde «Olvidé mi clave» en el ingreso.'
      );
      return;
    }

    await supabase.auth.signOut();
    clearLegacyMasterSession();
    setLoading(false);
    setStatus('done');
    setTimeout(() => {
      navigate(`${MASTER_LOGIN_PATH}?clave=actualizada`, { replace: true });
    }, 1600);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
            <img src="/zeply-logo.png" alt="Zeply" style={{ height: '42px', width: 'auto' }} />
          </div>
          <h1 style={styles.title}>Nueva clave maestra</h1>
          <p style={styles.subtitle}>Consola Central Zeply • Acceso solo para Otto Donado</p>
        </div>

        <div style={styles.securityPill}>
          <ShieldCheck size={15} color="#0284c7" />
          <span>Enlace personal de recuperación • No lo compartas</span>
        </div>

        {status === 'checking' && (
          <p style={styles.infoText}>Verificando tu enlace de recuperación…</p>
        )}

        {status === 'invalid' && (
          <>
            <div style={styles.errorAlert}>
              <Lock size={15} style={{ flexShrink: 0 }} />
              <span>
                Este enlace no es válido o ya venció. Vuelve al ingreso y pide uno
                nuevo con «Olvidé mi clave»; te llegará al correo maestro.
              </span>
            </div>
            <button
              type="button"
              style={styles.submitBtn}
              onClick={() => navigate(MASTER_LOGIN_PATH, { replace: true })}
            >
              Volver al ingreso
            </button>
          </>
        )}

        {status === 'done' && (
          <div style={styles.successAlert}>
            <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
            <span>Clave actualizada. Te llevamos al ingreso para entrar con tu clave nueva…</span>
          </div>
        )}

        {status === 'ready' && (
          <form onSubmit={handleSubmit} style={styles.form}>
            {errorMessage && (
              <div style={styles.errorAlert}>
                <Lock size={15} style={{ flexShrink: 0 }} />
                <span>{errorMessage}</span>
              </div>
            )}

            <div style={styles.inputGroup}>
              <label style={styles.label}>Clave nueva (mínimo 10 caracteres)</label>
              <div style={styles.passwordWrapper}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.passwordInput}
                  required
                  autoComplete="new-password"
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

            <div style={styles.inputGroup}>
              <label style={styles.label}>Repite la clave nueva</label>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={styles.input}
                required
                autoComplete="new-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{ ...styles.submitBtn, opacity: loading ? 0.6 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? 'Guardando clave…' : 'Guardar clave nueva'}
            </button>
          </form>
        )}

        <div style={styles.footerText}>
          Conexión Cifrada TLS • Zeply © 2026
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
    boxSizing: 'border-box',
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    padding: '36px 32px',
    boxShadow: '0 20px 40px -12px rgba(15, 23, 42, 0.08), 0 0 0 1px #e2e8f0',
    boxSizing: 'border-box',
  },
  header: { textAlign: 'center', marginBottom: '20px' },
  title: {
    fontSize: '21px',
    fontWeight: '800',
    color: '#0b1528',
    margin: '0 0 4px',
    letterSpacing: '-0.02em',
  },
  subtitle: { fontSize: '13px', color: '#64748b', margin: 0 },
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
    textAlign: 'center',
  },
  infoText: {
    fontSize: '13.5px',
    color: '#475569',
    textAlign: 'center',
    margin: '8px 0 4px',
    fontWeight: '600',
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
    marginBottom: '6px',
    textAlign: 'center',
    fontWeight: '600',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '700', color: '#1e293b' },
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
  passwordWrapper: { position: 'relative', display: 'flex', alignItems: 'center' },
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
    width: '100%',
    marginTop: '6px',
    padding: '13px',
    fontSize: '14px',
    fontWeight: '800',
    color: '#ffffff',
    backgroundColor: '#0050f0',
    border: 'none',
    borderRadius: '10px',
    boxShadow: '0 4px 14px rgba(0, 80, 240, 0.25)',
    cursor: 'pointer',
    boxSizing: 'border-box',
  },
  footerText: {
    marginTop: '24px',
    textAlign: 'center',
    fontSize: '11px',
    color: '#94a3b8',
    letterSpacing: '0.2px',
  },
};
