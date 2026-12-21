import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './lib/supabase';
import {
  MASTER_LOGIN_PATH,
  clearLegacyMasterSession,
  isMasterUser,
} from './lib/masterAuth';

// Code-splitting para carga ultrarrápida y SEO óptimo
const LandingPage = lazy(() => import('./pages/LandingPage'));
const ClientRegister = lazy(() => import('./pages/ClientRegister'));
const ClientLogin = lazy(() => import('./pages/ClientLogin'));
const ClientDashboard = lazy(() => import('./pages/ClientDashboard'));
const MasterLogin = lazy(() => import('./pages/MasterLogin'));
const MasterPasswordRecovery = lazy(() => import('./pages/MasterPasswordRecovery'));
const MasterDashboard = lazy(() => import('./pages/MasterDashboard'));
const AdvisorLogin = lazy(() => import('./pages/AdvisorLogin'));
const AdvisorRegister = lazy(() => import('./pages/AdvisorRegister'));
const AdvisorPortal = lazy(() => import('./pages/AdvisorPortal'));
const StoreFront = lazy(() => import('./pages/StoreFront'));
const ClothingShoesLanding = lazy(() => import('./components/templates/clothing-and-shoes/ClothingShoesLanding'));
const JewelryLanding = lazy(() => import('./components/templates/jewelry-luxury/JewelryLanding'));
const FragranceLanding = lazy(() => import('./components/templates/fragrance-luxury/FragranceLanding'));
const FragranceNoirLanding = lazy(() => import('./components/templates/fragrance-noir/FragranceNoirLanding'));
const Terminos = lazy(() => import('./pages/legal/Terminos'));
const Privacidad = lazy(() => import('./pages/legal/Privacidad'));
const Cookies = lazy(() => import('./pages/legal/Cookies'));

// Componente de carga suave con estética Zeply
function PageLoadingFallback() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fafcfd',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            border: '3px solid #e0f2fe',
            borderTopColor: '#0050f0',
            animation: 'spin 0.8s linear infinite',
            margin: '0 auto 12px',
          }}
        />
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0050f0' }}>
          Zeply • Cargando...
        </span>
      </div>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// Guardián de seguridad: la Consola Central exige una sesión real de
// Supabase Auth con el correo maestro. Nada de sesiones en localStorage.
function ProtectedAdminRoute({ children }) {
  const [status, setStatus] = useState('checking'); // checking | allowed | denied

  useEffect(() => {
    let cancelled = false;
    clearLegacyMasterSession();

    const verifySession = async (session) => {
      if (cancelled) return;
      if (!session?.user) {
        setStatus('denied');
        return;
      }
      if (!isMasterUser(session.user)) {
        await supabase.auth.signOut();
        if (!cancelled) setStatus('denied');
        return;
      }
      setStatus('allowed');
    };

    supabase.auth.getSession().then(({ data }) => verifySession(data?.session));

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        verifySession(session);
      }
    );

    return () => {
      cancelled = true;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  if (status === 'checking') {
    return <PageLoadingFallback />;
  }
  if (status !== 'allowed') {
    return <Navigate to={MASTER_LOGIN_PATH} replace />;
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoadingFallback />}>
        <Routes>
          {/* Landing Page Principal de Zeply */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/terminos" element={<Terminos />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="/cookies" element={<Cookies />} />

          {/* Registro y Creación de Tiendas para Clientes */}
          <Route path="/registro" element={<ClientRegister />} />
          <Route path="/portal/register" element={<ClientRegister />} />

          {/* Portal y Paneles Administrativos para Clientes */}
          <Route path="/portal/login" element={<ClientLogin />} />
          <Route path="/login" element={<Navigate to="/portal/login" replace />} />
          <Route path="/portal" element={<ClientDashboard />} />
          <Route path="/portal/dashboard" element={<ClientDashboard />} />

          {/* Portal Independiente para Asesoras Comerciales */}
          <Route path="/asesoras/login" element={<AdvisorLogin />} />
          <Route path="/asesoras/registro" element={<AdvisorRegister />} />
          <Route path="/asesoras" element={<AdvisorPortal />} />
          <Route path="/portal-asesoras" element={<Navigate to="/asesoras" replace />} />

          {/* Tienda Online Pública con Carrito Lateral y Embudos */}
          <Route path="/tienda/:slug" element={<StoreFront />} />
          <Route path="/tienda" element={<StoreFront />} />
          <Route path="/landing/:slug" element={<StoreFront />} />
          <Route path="/landing/:slug/:productId" element={<StoreFront />} />

          {/* Plantilla Especializada Independiente: Ropa y Calzado */}
          <Route path="/plantillas/ropa-calzado" element={<ClothingShoesLanding />} />
          <Route path="/plantilla/ropa-calzado" element={<ClothingShoesLanding />} />
          <Route path="/landing-ropa-zapatos" element={<ClothingShoesLanding />} />

          {/* Plantilla Especializada Independiente: Joyería Fina & Relojería (Aura Luxe) */}
          <Route path="/plantillas/joyeria" element={<JewelryLanding />} />
          <Route path="/plantilla/joyeria" element={<JewelryLanding />} />
          <Route path="/plantillas/jewelry-luxury" element={<JewelryLanding />} />
          <Route path="/landing-joyeria" element={<JewelryLanding />} />

          {/* Plantilla Especializada Independiente: Alta Perfumería (Fragrance Lux - Edición Clara) */}
          <Route path="/plantillas/perfumes" element={<FragranceLanding />} />
          <Route path="/plantilla/perfumes" element={<FragranceLanding />} />
          <Route path="/plantillas/fragrance-luxury" element={<FragranceLanding />} />
          <Route path="/landing-perfumes" element={<FragranceLanding />} />

          {/* Plantilla Especializada Independiente: Alta Perfumería Cinematográfica (Fragrance Lux Noir - Humo Real & Hero Oscuro) */}
          <Route path="/plantillas/perfumes-noir" element={<FragranceNoirLanding />} />
          <Route path="/plantilla/perfumes-noir" element={<FragranceNoirLanding />} />
          <Route path="/plantillas/fragrance-noir" element={<FragranceNoirLanding />} />
          <Route path="/plantillas/perfumes-dark" element={<FragranceNoirLanding />} />
          <Route path="/landing-perfumes-noir" element={<FragranceNoirLanding />} />

          {/* Rutas Protegidas y Ocultas del Panel Central de Zeply */}
          <Route path="/zeply-core-v9x" element={<MasterLogin />} />
          <Route
            path="/zeply-core-v9x/recuperar"
            element={<MasterPasswordRecovery />}
          />
          <Route
            path="/zeply-core-v9x/console"
            element={
              <ProtectedAdminRoute>
                <MasterDashboard />
              </ProtectedAdminRoute>
            }
          />

          {/* Bloqueo de rutas de sondeo comunes (/admin, /dashboard, /rey-admin, /wp-admin) */}
          <Route path="/admin" element={<Navigate to="/" replace />} />
          <Route path="/admin/*" element={<Navigate to="/" replace />} />
          <Route path="/dashboard" element={<Navigate to="/" replace />} />
          <Route path="/dashboard/*" element={<Navigate to="/" replace />} />
          <Route path="/rey-admin" element={<Navigate to="/" replace />} />
          <Route path="/rey-admin/*" element={<Navigate to="/" replace />} />
          <Route path="/wp-admin" element={<Navigate to="/" replace />} />

          {/* Fallback de seguridad al home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
