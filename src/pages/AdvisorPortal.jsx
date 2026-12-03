import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Crown,
  Users,
  Wallet,
  ShieldCheck,
  LogOut,
  RefreshCw,
  Calendar,
  Menu,
  CheckCircle2,
} from 'lucide-react';
import {
  fetchAdvisorDashboardData,
  getAdvisorSession,
  getCurrentPeriodMonth,
  logoutAdvisor,
} from '../lib/advisorService';
import AdvisorOverviewSection from '../components/advisor/AdvisorOverviewSection';
import AdvisorPlansSection from '../components/advisor/AdvisorPlansSection';
import AdvisorClientsSection from '../components/advisor/AdvisorClientsSection';
import AdvisorPayoutsSection from '../components/advisor/AdvisorPayoutsSection';
import AdvisorProfileSection from '../components/advisor/AdvisorProfileSection';

export default function AdvisorPortal() {
  const navigate = useNavigate();
  const [section, setSection] = useState('overview');
  const [periodMonth, setPeriodMonth] = useState(getCurrentPeriodMonth());
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [toast, setToast] = useState('');
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 960 : false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 960);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const loadData = async (month = periodMonth) => {
    const session = getAdvisorSession();
    if (!session?.id) {
      navigate('/asesoras/login');
      return;
    }
    setLoading(true);
    const { data, error } = await fetchAdvisorDashboardData(session.id, month);
    setLoading(false);
    if (error || !data) {
      setErrorMsg(error?.message || 'No se pudo cargar tu información desde Supabase.');
      return;
    }
    setErrorMsg('');
    setDashboardData(data);
  };

  useEffect(() => {
    loadData(periodMonth);
  }, [periodMonth]);

  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: Home },
    { id: 'clients', label: 'Clientes Registrados', icon: Users, badge: dashboardData?.stats?.totalTenants },
    { id: 'plans', label: 'Planes Más Vendidos', icon: Crown },
    { id: 'payouts', label: 'Pagos y Cortes', icon: Wallet },
    { id: 'profile', label: 'Mi Perfil y Seguridad', icon: ShieldCheck },
  ];

  const handleLogout = () => {
    logoutAdvisor();
    navigate('/asesoras/login');
  };

  const Sidebar = () => (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', backgroundColor: '#ffffff' }}>
      <div>
        <div style={{ padding: '20px', borderBottom: '1px solid #f1f5f9', textAlign: 'center' }}>
          <img src="/zeply-logo.png" alt="Zeply" style={{ height: '34px', width: 'auto', margin: '0 auto' }} />
          <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#0050f0', marginTop: '6px', letterSpacing: '0.05em' }}>
            PORTAL DE ASESORES
          </div>
        </div>
        <div style={{ padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id);
                  setMobileMenu(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '10px 13px',
                  borderRadius: '11px',
                  border: 'none',
                  background: active ? 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)' : 'transparent',
                  color: active ? '#ffffff' : '#475569',
                  fontSize: '0.85rem',
                  fontWeight: active ? 800 : 600,
                  cursor: 'pointer',
                  boxShadow: active ? '0 4px 14px rgba(0, 80, 240, 0.25)' : 'none',
                  transition: 'all 0.16s ease',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                  <Icon size={17} />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === 'number' && (
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '2px 7px', borderRadius: '999px', backgroundColor: active ? 'rgba(255,255,255,0.22)' : '#f1f5f9', color: active ? '#ffffff' : '#64748b' }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ padding: '14px', borderTop: '1px solid #f1f5f9' }}>
        <button
          type="button"
          onClick={handleLogout}
          style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#dc2626', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px' }}
        >
          <LogOut size={15} /> Cerrar Sesión
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#fafcfd', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}>
      {toast && (
        <div style={{ position: 'fixed', bottom: '22px', right: '22px', zIndex: 200, backgroundColor: '#0b1528', color: '#ffffff', padding: '11px 17px', borderRadius: '12px', fontSize: '0.84rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
          <CheckCircle2 size={16} color="#10b981" /> <span>{toast}</span>
        </div>
      )}

      {!isMobile && (
        <aside style={{ width: '252px', flexShrink: 0, borderRight: '1px solid #e2e8f0', position: 'sticky', top: 0, height: '100vh' }}>
          <Sidebar />
        </aside>
      )}

      {isMobile && mobileMenu && (
        <div onClick={() => setMobileMenu(false)} style={{ position: 'fixed', inset: 0, zIndex: 100, backgroundColor: 'rgba(15,23,42,0.5)' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '256px', height: '100%', backgroundColor: '#ffffff' }}>
            <Sidebar />
          </div>
        </div>
      )}

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: isMobile ? '12px 16px' : '14px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', position: 'sticky', top: 0, zIndex: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {isMobile && (
              <button type="button" onClick={() => setMobileMenu(true)} style={{ border: '1px solid #e2e8f0', backgroundColor: '#ffffff', borderRadius: '8px', padding: '7px', cursor: 'pointer' }}>
                <Menu size={19} />
              </button>
            )}
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 900, color: '#0b1528' }}>
                Hola, {dashboardData?.advisor?.full_name || 'Asesora'}
              </div>
              <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                {dashboardData?.advisor?.email}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#f8fafc', padding: '7px 10px', borderRadius: '9px', border: '1px solid #e2e8f0' }}>
              <Calendar size={14} color="#0050f0" />
              <input type="month" value={periodMonth} onChange={(e) => setPeriodMonth(e.target.value)} style={{ border: 'none', background: 'none', fontSize: '0.8rem', fontWeight: 700, outline: 'none' }} />
            </div>
            <button type="button" onClick={() => loadData(periodMonth)} style={{ border: '1px solid #e2e8f0', backgroundColor: '#ffffff', borderRadius: '9px', padding: '8px', cursor: 'pointer' }} title="Actualizar">
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </header>

        <main style={{ padding: isMobile ? '16px' : '24px 28px', maxWidth: '1320px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
          {errorMsg && (
            <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontWeight: 700, fontSize: '0.85rem', marginBottom: '16px' }}>
              {errorMsg}
            </div>
          )}

          {!dashboardData && loading ? (
            <div style={{ padding: '48px', textAlign: 'center', color: '#64748b', fontWeight: 700 }}>
              Cargando tus ventas y gráficas en tiempo real...
            </div>
          ) : (
            dashboardData && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={section}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  {section === 'overview' && (
                    <AdvisorOverviewSection
                      dashboardData={dashboardData}
                      periodMonth={periodMonth}
                      setActiveSection={setSection}
                      showToast={showToast}
                    />
                  )}
                  {section === 'clients' && (
                    <AdvisorClientsSection
                      myTenants={dashboardData.myTenants}
                      myCommissions={dashboardData.myCommissions}
                    />
                  )}
                  {section === 'plans' && (
                    <AdvisorPlansSection
                      dashboardData={dashboardData}
                      periodMonth={periodMonth}
                      showToast={showToast}
                    />
                  )}
                  {section === 'payouts' && (
                    <AdvisorPayoutsSection
                      dashboardData={dashboardData}
                      periodMonth={periodMonth}
                      setActiveSection={setSection}
                    />
                  )}
                  {section === 'profile' && (
                    <AdvisorProfileSection
                      advisor={dashboardData.advisor}
                      onReload={() => loadData(periodMonth)}
                      showToast={showToast}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            )
          )}
        </main>
      </div>
    </div>
  );
}
