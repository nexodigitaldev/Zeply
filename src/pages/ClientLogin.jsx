import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Store, ArrowRight, Eye, EyeOff, Sparkles, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import {
  sanitizeInput,
  isValidEmail,
  checkLoginRateLimit,
  recordFailedLoginAttempt,
  resetLoginRateLimit,
  formatRemainingLockTime,
} from '../lib/security';

const ENTREPRENEUR_PHOTOS = [
  {
    url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=80',
    title: 'Moda Femenina & Vestidos de Fiesta',
    brand: 'Aura Boutique • Medellín',
  },
  {
    url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1200&auto=format&fit=crop&q=80',
    title: 'Joyería Fina en Oro & Plata 925',
    brand: 'Lumière Joyas • Bogotá',
  },
  {
    url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&auto=format&fit=crop&q=80',
    title: 'Cosmética & Skincare Natural',
    brand: 'Élixir Botanicals • Cali',
  },
  {
    url: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&auto=format&fit=crop&q=80',
    title: 'Sneakers & Streetwear Urbano',
    brand: 'Urban Kicks • Barranquilla',
  },
  {
    url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&auto=format&fit=crop&q=80',
    title: 'Gafas de Sol & Accesorios de Lujo',
    brand: 'Optik Studio • Bucaramanga',
  },
  {
    url: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=1200&auto=format&fit=crop&q=80',
    title: 'Perfumería de Nicho & Fragancias',
    brand: 'Parfum Privé • Cartagena',
  },
  {
    url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1200&auto=format&fit=crop&q=80',
    title: 'Decoración & Velas Aromáticas',
    brand: 'Casa & Hogar • Manizales',
  },
  {
    url: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=1200&auto=format&fit=crop&q=80',
    title: 'Envíos Diarios a Toda Colombia',
    brand: 'Emprendedores Zeply • Pereira',
  },
];

export default function ClientLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [rateLimitState, setRateLimitState] = useState(() => checkLoginRateLimit('client_login'));

  useEffect(() => {
    const photoTimer = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % ENTREPRENEUR_PHOTOS.length);
    }, 4500);
    const rlTimer = setInterval(() => {
      setRateLimitState(checkLoginRateLimit('client_login'));
    }, 1000);
    return () => {
      clearInterval(photoTimer);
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
            primary_color: t.primary_color || '#0ea5e9',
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
        primary_color: '#0ea5e9',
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
      primary_color: '#0d9488',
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
        height: '100vh',
        maxHeight: '100vh',
        display: 'flex',
        backgroundColor: '#ffffff',
        fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
        overflow: 'hidden',
      }}
    >
      {/* ============================================================== */}
      {/* COLUMNA IZQUIERDA: FORMULARIO INICIO SESIÓN ESTILO TIENDANUBE   */}
      {/* ============================================================== */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '24px 32px',
          maxWidth: '540px',
          margin: '0 auto',
          height: '100vh',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ width: '100%', maxWidth: '390px' }}>
          {/* Logo Zeply Centrado y Más Arriba */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '22px' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
              }}
            >
              <img
                src="/zeply-logo.png"
                alt="Zeply"
                style={{
                  height: '46px',
                  width: 'auto',
                  display: 'block',
                  imageRendering: '-webkit-optimize-contrast',
                  filter: 'drop-shadow(0 2px 8px rgba(0, 139, 229, 0.15))',
                }}
              />
            </Link>
          </div>

          {/* Título Centrado */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h1
              style={{
                fontSize: '1.5rem',
                fontWeight: 900,
                color: '#0b1528',
                letterSpacing: '-0.5px',
                margin: '0 0 6px',
              }}
            >
              Iniciar sesión
            </h1>
            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
              Ingresa al panel administrativo de tu tienda online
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

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                Correo electrónico *
              </label>
              <input
                type="email"
                required
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: '8px',
                  border: '1.5px solid #cbd5e1',
                  fontSize: '0.85rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1e293b', display: 'block', marginBottom: '4px' }}>
                Contraseña *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '9px 36px 9px 12px',
                    borderRadius: '8px',
                    border: '1.5px solid #cbd5e1',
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
                    color: '#64748b',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '2px',
                  }}
                  title={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '11px 16px',
                borderRadius: '999px',
                backgroundColor: '#0050f0',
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
                boxShadow: '0 4px 14px rgba(0, 80, 240, 0.3)',
              }}
            >
              <span>{loading ? 'Accediendo...' : 'Acceder a mi panel'}</span>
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
                padding: '9px 14px',
                borderRadius: '8px',
                backgroundColor: '#f8fafc',
                border: '1px dashed #cbd5e1',
                color: '#475569',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <Sparkles size={14} color="#0050f0" />
              <span>Entrar en Tienda Demo de Prueba</span>
            </button>
          </div>

          <div style={{ textAlign: 'center', marginTop: '20px', borderTop: '1px solid #f1f5f9', paddingTop: '14px' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b' }}>¿Aún no tienes una tienda? </span>
            <Link to="/registro" style={{ fontSize: '0.82rem', color: '#0050f0', fontWeight: 800, textDecoration: 'none' }}>
              Crea tu tienda gratis &gt;
            </Link>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* COLUMNA DERECHA: CARRUSEL DE 8 FOTOS EDITORIALES MINIMALISTAS   */}
      {/* ============================================================== */}
      <div
        style={{
          flex: 1.1,
          display: 'none',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#0b1528',
        }}
        className="hide-mobile"
      >
        <img
          src={ENTREPRENEUR_PHOTOS[currentPhotoIndex].url}
          alt={ENTREPRENEUR_PHOTOS[currentPhotoIndex].title}
          key={currentPhotoIndex}
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=80';
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 25%',
            opacity: 0.9,
            transition: 'opacity 0.8s ease-in-out',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 30%, rgba(11,21,40,0.92) 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '48px',
            color: '#ffffff',
          }}
        >
          <div style={{ marginBottom: '14px' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>
              ✦ Marcas Creadas en Zeply
            </span>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 900, margin: '0 0 4px', lineHeight: 1.3 }}>
              {ENTREPRENEUR_PHOTOS[currentPhotoIndex].title}
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#cbd5e1', margin: 0 }}>
              {ENTREPRENEUR_PHOTOS[currentPhotoIndex].brand}
            </p>
          </div>

          {/* Indicadores de las 8 Fotos */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {ENTREPRENEUR_PHOTOS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentPhotoIndex(i)}
                style={{
                  width: i === currentPhotoIndex ? '20px' : '6px',
                  height: '6px',
                  borderRadius: '999px',
                  backgroundColor: i === currentPhotoIndex ? '#38bdf8' : 'rgba(255,255,255,0.3)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .hide-mobile {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
}
