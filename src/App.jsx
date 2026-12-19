import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Code-splitting para carga ultrarrápida y SEO óptimo
const LandingPage = lazy(() => import('./pages/LandingPage'));
const ClientRegister = lazy(() => import('./pages/ClientRegister'));
const ClientLogin = lazy(() => import('./pages/ClientLogin'));
const ClientDashboard = lazy(() => import('./pages/ClientDashboard'));
const MasterLogin = lazy(() => import('./pages/MasterLogin'));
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

// Guardián de seguridad: Solo permite el acceso al Panel Central si tiene sesión válida y vigente
function ProtectedAdminRoute({ children }) {
  const session = localStorage.getItem('zeply_master_admin_session');
  if (!session) {
    return <Navigate to="/zeply-core-v9x" replace />;
  }
  try {
    const parsed = JSON.parse(session);
    const maxAgeMs = 8 * 60 * 60 * 1000; // 8 horas de sesión máxima
    const loginTime = parsed.loginAt ? new Date(parsed.loginAt).getTime() : 0;
    const isExpired = !loginTime || Date.now() - loginTime > maxAgeMs;

    if (parsed.email !== 'nexodigitaldev@gmail.com' || parsed.role !== 'CORE_OWNER' || isExpired) {
      localStorage.removeItem('zeply_master_admin_session');
      return <Navigate to="/zeply-core-v9x" replace />;
    }
  } catch {
    localStorage.removeItem('zeply_master_admin_session');
    return <Navigate to="/zeply-core-v9x" replace />;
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
