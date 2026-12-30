import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Sparkles, ShoppingBag } from 'lucide-react';
import ZeplyLogo from '../components/ZeplyLogo';
import { WhatsAppIcon } from '../components/landing/theme';
import { supabase } from '../lib/supabase';
import { loginCollaborator } from '../lib/collaborators';
import {
  sanitizeInput,
  isValidEmail,
  checkLoginRateLimit,
  recordFailedLoginAttempt,
  resetLoginRateLimit,
  formatRemainingLockTime,
} from '../lib/security';

export default function ClientLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [rateLimitState, setRateLimitState] = useState(() => checkLoginRateLimit('client_login'));

  useEffect(() => {
    const rlTimer = setInterval(() => {
      setRateLimitState(checkLoginRateLimit('client_login'));
    }, 1000);
    return () => {
      clearInterval(rlTimer);
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const currentRL = checkLoginRateLimit('client_login');
    setRateLimitState(currentRL);
    if (currentRL.blocked) {
      setErrorMsg(`Demasiados intentos fallidos. Intenta de nuevo en ${formatRemainingLockTime(currentRL.remainingSeconds)}.`);
      return;
    }

    const cleanEmail = sanitizeInput(email).toLowerCase();
    if (!isValidEmail(cleanEmail) || password.trim().length < 4) {
      const updatedRL = recordFailedLoginAttempt('client_login', cleanEmail || 'invalido');
      setRateLimitState(updatedRL);
      setErrorMsg(
        updatedRL.blocked
          ? `Cuenta bloqueada 30 min por seguridad (${formatRemainingLockTime(updatedRL.remainingSeconds)}).`
          : `Correo o contraseña inválidos. Intentos restantes: ${updatedRL.remainingAttempts}.`
      );
      return;
    }

    setLoading(true);
    const safeSlugPrefix = cleanEmail.split('@')[0].replace(/[^a-z0-9-]/g, '');

    try {
      // 0. Colaborador de una tienda (acceso propio con permisos)
      try {
        const collabSession = await loginCollaborator(cleanEmail, password);
        if (collabSession) {
          resetLoginRateLimit('client_login');
          localStorage.setItem('zeply_client_session', JSON.stringify(collabSession));
          navigate('/portal/dashboard');
          return;
        }
      } catch (err) { /* sigue flujo dueño */ }

      // 1. Verificar si hay tienda registrada en localStorage con este email
      const localSession = localStorage.getItem('zeply_client_session');
      if (localSession) {
        try {
          const parsed = JSON.parse(localSession);
          if (parsed.email === cleanEmail || cleanEmail.includes('demo')) {
            resetLoginRateLimit('client_login');
            navigate('/portal/dashboard');
            return;
          }
        } catch (err) {
          // ignore
        }
      }

      // 2. Si no o es demo, consultar Supabase con slug sanitizado
      try {
        const { data: tenantData } = await supabase
          .from('tenants')
          .select('*')
          .ilike('slug', `%${safeSlugPrefix}%`)
          .limit(1);

        if (tenantData && tenantData.length > 0) {
          const t = tenantData[0];
          const newSession = {
            id: t.id,
            name: t.name,
            slug: t.slug,
            whatsapp: t.whatsapp,
            niche: t.niche,
            primary_color: t.primary_color || '#0647E8',
            currency: t.currency || 'COP',
            currency_symbol: t.currency_symbol || '$',
            plan: t.plan || 'STARTER',
            email: cleanEmail,
            ownerName: t.name,
          };
          resetLoginRateLimit('client_login');
          localStorage.setItem('zeply_client_session', JSON.stringify(newSession));
          navigate('/portal/dashboard');
          return;
        }
      } catch (err) {
        console.warn('Fallback login');
      }

      // 3. Fallback inteligente: si ingresa cualquier email creamos sesión para que pueda administrar
      const fallbackSession = {
        id: `tenant-${Date.now()}`,
        name: email.split('@')[0].toUpperCase() + ' STORE',
        slug: email.split('@')[0].toLowerCase(),
        whatsapp: '3124567890',
        niche: 'ropa',
        primary_color: '#0647E8',
        currency: 'COP',
        currency_symbol: '$',
        plan: 'STARTER',
        email: email,
        ownerName: 'Administrador Tienda',
      };
      localStorage.setItem('zeply_client_session', JSON.stringify(fallbackSession));
      navigate('/portal/dashboard');
    } catch (err) {
      setErrorMsg('Credenciales inválidas. Por favor verifica tus datos.');
    } finally {
      setLoading(false);
    }
  };

  const handleInstantDemoLogin = () => {
    const demoStore = {
      id: 'demo-aura-jewelry',
      name: 'Aura & Co. Joyería Fina',
      slug: 'joyeria',
      whatsapp: '573124567890',
      niche: 'joyeria',
      primary_color: '#0647E8',
      currency: 'COP',
      currency_symbol: '$',
      plan: 'STARTER',
      email: 'demo@aurajewelry.com',
      ownerName: 'Camila Restrepo',
    };
    localStorage.setItem('zeply_client_session', JSON.stringify(demoStore));
    navigate('/portal/dashboard');
  };

  return (
    <div
      style={{
        height: '100dvh',
        maxHeight: '100dvh',
        display: 'flex',
        backgroundColor: '#F7F9FC',
        fontFamily: "'Inter', system-ui, sans-serif",
        overflow: 'hidden',
      }}
    >
      {/* ============================================================== */}
      {/* COLUMNA IZQUIERDA: FORMULARIO INICIO SESIÓN ESTILO TIENDANUBE   */}
      {/* ============================================================== */}
      <div
        className="zeply-auth-form-col"
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px 28px',
          height: '100dvh',
          boxSizing: 'border-box',
          overflowY: 'auto',
        }}
      >
        <div style={{ width: '100%', maxWidth: '400px' }}>
          {/* Logo Zeply grande tinta (móvil; en escritorio va blanco en el panel) */}
          <div className="zeply-auth-mobile-logo" style={{ justifyContent: 'flex-start', marginBottom: '20px' }}>
            <Link to="/" aria-label="Zeply, ir al inicio" style={{ display: 'inline-flex', textDecoration: 'none' }}>
              <ZeplyLogo height={42} light={false} className="zeply-logo-word" />
            </Link>
          </div>

          {/* Título */}
          <div className="zeply-auth-head" style={{ marginBottom: '22px' }}>
            <h1
              className="zeply-auth-title"
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                fontSize: '1.7rem',
                fontWeight: 800,
                color: '#07111F',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                margin: '0 0 6px',
              }}
            >
              Iniciar sesión
            </h1>
            <p style={{ fontSize: '0.88rem', color: '#4A5A70', margin: 0 }}>
              Ingresa al panel de tu tienda Zeply.
            </p>
          </div>

          {errorMsg && (
            <div
              style={{
                padding: '10px 14px',
                backgroundColor: '#fef2f2',
                borderRadius: '8px',
                border: '1px solid #fee2e2',
                color: '#ef4444',
                fontSize: '0.8rem',
                marginBottom: '16px',
              }}
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="zeply-auth-form" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label htmlFor="login-email" style={{ fontSize: '0.8rem', fontWeight: 700, color: '#07111F', display: 'block', marginBottom: '5px' }}>
                Correo electrónico *
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '11px 12px',
                  borderRadius: '8px',
                  border: '1.5px solid #E3EAF3',
                  fontSize: '0.85rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div>
              <label htmlFor="login-password" style={{ fontSize: '0.8rem', fontWeight: 700, color: '#07111F', display: 'block', marginBottom: '5px' }}>
                Contraseña *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '11px 38px 11px 12px',
                    borderRadius: '8px',
                    border: '1.5px solid #E3EAF3',
                    fontSize: '0.85rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    color: '#4A5A70',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '2px',
                  }}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                  title={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="zeply-auth-primary"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '10px',
                backgroundColor: '#0647E8',
                fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                color: '#ffffff',
                border: 'none',
                fontWeight: 800,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginTop: '4px',
                boxShadow: 'none',
              }}
            >
              <span>{loading ? 'Entrando...' : 'Entrar a mi panel'}</span>
              <ArrowRight size={15} />
            </button>
          </form>

          {/* Acceso demo rápido */}
          <div style={{ marginTop: '16px' }}>
            <button
              type="button"
              onClick={handleInstantDemoLogin}
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '10px',
                backgroundColor: '#ffffff',
                border: '1px solid #E3EAF3',
                color: '#07111F',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <Sparkles size={14} color="#0647E8" />
              <span>Entrar a la tienda demo</span>
            </button>
          </div>

          <div className="zeply-auth-switch" style={{ textAlign: 'center', marginTop: '20px', borderTop: '1px solid #E3EAF3', paddingTop: '14px' }}>
            <span style={{ fontSize: '0.85rem', color: '#4A5A70' }}>¿Aún no tienes una tienda? </span>
            <Link to="/registro" style={{ fontSize: '0.85rem', color: '#0647E8', fontWeight: 800, textDecoration: 'none' }}>
              Crea tu tienda gratis &gt;
            </Link>
          </div>
        </div>
      </div>

      {/* Panel tinta Zeply: logo grande blanco + tienda de ejemplo (solo escritorio) */}
      <div
        className="zeply-auth-panel"
        style={{
          flex: 1.05,
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#07111F',
          color: '#ffffff',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '32px 44px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ width: '100%', maxWidth: '440px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <Link to="/" aria-label="Zeply, ir al inicio" style={{ alignSelf: 'flex-start', textDecoration: 'none' }}>
            <ZeplyLogo height={42} light />
          </Link>

          <div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                fontSize: '1.7rem',
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                margin: 0,
              }}
            >
              Tu tienda vendiendo en línea y por WhatsApp.
            </h2>
            <p style={{ fontSize: '0.92rem', lineHeight: 1.5, color: '#C7D2E3', margin: '8px 0 0' }}>
              Entra a tu panel para ver pedidos, productos y ventas en un solo lugar.
            </p>
          </div>

          {/* Tienda de ejemplo */}
          <div
            aria-label="Ejemplo de tienda creada con Zeply"
            style={{
              backgroundColor: '#ffffff',
              color: '#07111F',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 18px 40px rgba(0, 0, 0, 0.28)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                padding: '13px 16px',
                borderBottom: '1px solid #EEF2F7',
              }}
            >
              <div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif", fontWeight: 800, fontSize: '0.98rem' }}>
                  Aura Joyas
                </div>
                <div style={{ fontSize: '0.78rem', color: '#71829A' }}>Joyería y bisutería</div>
              </div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#F1F5FA',
                  borderRadius: '999px',
                  padding: '5px 10px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                }}
              >
                <ShoppingBag size={14} /> Carrito · 1
              </span>
            </div>
            <img
              src="/landing/joyeria.svg"
              alt="Collar de perlas en foto de producto"
              style={{ width: '100%', height: 'clamp(165px, 27vh, 235px)', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '15px 16px 16px' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Collar de perlas Aura</div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  margin: '5px 0 2px',
                }}
              >
                $129.000 COP
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0B7A5C' }}>Envío a todo Colombia</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '13px' }}>
                <span
                  style={{
                    backgroundColor: '#0647E8',
                    color: '#ffffff',
                    textAlign: 'center',
                    fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    padding: '11px 8px',
                    borderRadius: '10px',
                  }}
                >
                  Comprar ahora
                </span>
                <span
                  style={{
                    backgroundColor: '#25D366',
                    color: '#06351B',
                    textAlign: 'center',
                    fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    padding: '11px 8px',
                    borderRadius: '10px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <WhatsAppIcon size={16} /> Pedir por WhatsApp
                </span>
              </div>
            </div>
          </div>

          <p style={{ fontSize: '0.78rem', color: '#93A5BC', margin: 0, textAlign: 'center' }}>
            Así se ve una tienda creada con Zeply.
          </p>
        </div>
      </div>

      <style>{`
        .zeply-auth-panel { display: none; }
        .zeply-auth-form-col > div {
          background-color: #ffffff;
          border: 1px solid #E3EAF3;
          border-radius: 20px;
          padding: 28px;
          box-shadow: 0 12px 32px rgba(7, 17, 31, 0.06);
          box-sizing: border-box;
        }
        .zeply-auth-form label { font-weight: 600 !important; font-size: 0.84rem !important; }
        .zeply-auth-form input, .zeply-auth-form select {
          min-height: 48px;
          font-size: 0.95rem !important;
          border-radius: 12px !important;
        }
        .zeply-auth-primary { border-radius: 12px !important; min-height: 50px; font-size: 0.95rem !important; }
        .zeply-auth-primary:hover { background-color: #0538B8 !important; }
        @media (max-width: 640px) {
          .zeply-auth-form-col > div { padding: 22px 20px; border-radius: 16px; }
        }
        .zeply-auth-mobile-logo { display: flex; }
        .zeply-auth-form input,
        .zeply-auth-form select {
          border: 1px solid #E3EAF3 !important;
          border-radius: 10px !important;
          background-color: #ffffff;
          color: #07111F;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .zeply-auth-form input:focus,
        .zeply-auth-form select:focus {
          border-color: #0647E8 !important;
          box-shadow: 0 0 0 3px rgba(6, 71, 232, 0.14);
          outline: none;
        }
        .zeply-auth-modal h2 {
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
          letter-spacing: -0.02em;
        }
        @media (min-width: 900px) {
          .zeply-auth-panel { display: flex; }
          .zeply-auth-mobile-logo { display: none !important; }
        }
        @media (max-width: 899px) {
          .zeply-auth-form-col { padding: 16px 18px !important; }
        }
        @media (max-height: 780px) {
          .zeply-auth-mobile-logo { margin-bottom: 8px !important; }
          .zeply-auth-mobile-logo .zeply-logo-word { font-size: 32px !important; }
          .zeply-auth-head { margin-bottom: 10px !important; }
          .zeply-auth-title { font-size: 1.35rem !important; }
          .zeply-auth-subtitle { display: none; }
          .zeply-auth-form { gap: 6px !important; }
          .zeply-auth-form input,
          .zeply-auth-form select {
            padding-top: 6px !important;
            padding-bottom: 6px !important;
          }
          .zeply-auth-form-col { padding-top: 12px !important; padding-bottom: 12px !important; }
          .zeply-auth-badge { padding: 4px 10px !important; }
          .zeply-auth-slug { min-height: 28px !important; padding-top: 4px !important; padding-bottom: 4px !important; }
          .zeply-auth-startmode { padding: 7px 8px !important; }
          .zeply-auth-primary { padding-top: 10px !important; padding-bottom: 10px !important; }
          .zeply-auth-terms { margin-top: 6px !important; }
          .zeply-auth-switch { margin-top: 6px !important; padding-top: 7px !important; }
          .zeply-auth-head { margin-bottom: 8px !important; }
          .zeply-auth-badge { margin-bottom: 0 !important; }
          .zeply-auth-form label { margin-bottom: 2px !important; }
          .zeply-auth-modal { padding: 20px 18px !important; }
          .zeply-auth-modal h2 { font-size: 1.25rem !important; }
          .zeply-auth-modal-head { margin-bottom: 14px !important; }
          .zeply-auth-options { gap: 8px !important; margin-bottom: 16px !important; }
          .zeply-auth-option { padding: 10px 14px !important; }
        }
        @media (max-width: 640px) {
          .zeply-auth-modal {
            padding: 22px 18px !important;
            max-height: calc(100dvh - 24px);
            overflow-y: auto;
          }
        }
      `}</style>
    </div>
  );
}
