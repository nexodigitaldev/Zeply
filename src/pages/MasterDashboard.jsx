import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { MASTER_LOGIN_PATH, clearLegacyMasterSession } from '../lib/masterAuth';
import {
  sanitizeInput,
  sanitizeObject,
  logAuditEvent,
  getAuditLogs,
} from '../lib/security';
import MasterOverviewTab from '../components/master/MasterOverviewTab';
import MasterPlansTab from '../components/master/MasterPlansTab';
import MasterBillingTab from '../components/master/MasterBillingTab';
import MasterReportsTab from '../components/master/MasterReportsTab';
import MasterGatewaysTab from '../components/master/MasterGatewaysTab';
import MasterNotifications from '../components/master/MasterNotifications';
import MasterStoresTab from '../components/master/MasterStoresTab';
import MasterAdvisorsTab from '../components/master/MasterAdvisorsTab';
import {
  MasterSidebarContent,
  MasterUsersTab,
  MasterAuditTab,
  MasterSupportTab,
} from '../components/master/MasterSystemTabs';
import MasterSettingsTab from '../components/master/MasterSettingsTab';
import {
  DEFAULT_PLATFORM_SETTINGS,
  fetchPlatformSettings,
  savePlatformSettings,
} from '../lib/platformSettings';
import {
  fetchAdvisorsWithStats,
  getCurrentPeriodMonth,
  processTenantSubscriptionEvent,
} from '../lib/advisorService';
import {
  Home,
  Store,
  Users,
  UserCheck,
  Crown,
  CreditCard,
  BarChart3,
  ShieldCheck,
  Settings,
  Headphones,
  Wallet,
  CheckCircle2,
  Search,
  Menu,
  RefreshCw,
} from 'lucide-react';

const ALL_NICHES = [
  { id: 'all', label: 'Todos los Nichos' },
  { id: 'ropa', label: 'Ropa & Moda' },
  { id: 'celulares', label: 'Celulares & Smartphones' },
  { id: 'tecnologia', label: 'Tecnología & Gadgets' },
  { id: 'calzado', label: 'Calzado & Sneakers' },
  { id: 'joyeria', label: 'Joyería & Relojes' },
  { id: 'perfumeria', label: 'Perfumería & Fragancias' },
  { id: 'accesorios', label: 'Accesorios & Bolsos' },
  { id: 'lenceria', label: 'Lencería & Pijamas' },
  { id: 'belleza', label: 'Belleza & Cosméticos' },
  { id: 'hogar', label: 'Hogar & Decoración' },
];

const PLANS_CONFIG = {
  FREE_TRIAL: { id: 'FREE_TRIAL', name: 'Prueba Gratis (7 días)', priceCOP: 0, color: '#64748b', bg: '#f1f5f9' },
  BASIC: { id: 'BASIC', name: 'Plan Básico', priceCOP: 21900, color: '#10b981', bg: '#dcfce7' },
  STARTER: { id: 'STARTER', name: 'Plan Starter', priceCOP: 49900, color: '#0050f0', bg: '#eff6ff' },
  PRO: { id: 'PRO', name: 'Plan Pro VIP', priceCOP: 89900, color: '#0284c7', bg: '#e0f2fe' },
};

export default function MasterDashboard() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [currency, setCurrency] = useState('COP');
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedNiche, setSelectedNiche] = useState('all');
  const [selectedPlanFilter, setSelectedPlanFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 960 : false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Datos en tiempo real desde Supabase
  const [tenants, setTenants] = useState([]);
  const [advisorsState, setAdvisorsState] = useState({ advisors: [], missingSchema: false });
  const [isSupabaseLive, setIsSupabaseLive] = useState(false);
  const [supabaseError, setSupabaseError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modales
  const [detailModalStore, setDetailModalStore] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newStore, setNewStore] = useState({
    name: '',
    slug: '',
    ownerName: '',
    ownerEmail: '',
    niche: 'ropa',
    whatsapp: '',
    plan: 'STARTER',
    advisorId: '',
  });

  // Auditoría y Configuración Global
  const [auditLogs, setAuditLogs] = useState(() => getAuditLogs());
  const [auditFilter, setAuditFilter] = useState('ALL');
  // Configuración global: vive en Supabase (platform_settings). El
  // localStorage solo es caché/fallback honesto mientras la tabla no exista.
  const [systemSettings, setSystemSettings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('zeply_global_settings') || 'null');
      if (saved) {
        return {
          platformName: saved.platformName || DEFAULT_PLATFORM_SETTINGS.platformName,
          supportWhatsapp: saved.supportWhatsapp || DEFAULT_PLATFORM_SETTINGS.supportWhatsapp,
          trialDays: Number(saved.trialDays) || DEFAULT_PLATFORM_SETTINGS.trialDays,
        };
      }
    } catch {
      // ignore
    }
    return { ...DEFAULT_PLATFORM_SETTINGS };
  });
  const [settingsState, setSettingsState] = useState({
    loading: true,
    missingSchema: false,
    error: null,
    saveError: null,
    updatedAt: null,
    source: 'local',
    savedSettings: null,
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3200);
  };

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 960);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    loadPlatformData();
    loadPlatformSettings();
  }, []);

  const loadPlatformSettings = async () => {
    setSettingsState((prev) => ({ ...prev, loading: true }));
    const res = await fetchPlatformSettings();
    if (res.source === 'supabase') {
      setSystemSettings(res.settings);
      try { localStorage.setItem('zeply_global_settings', JSON.stringify(res.settings)); } catch { /* ignore */ }
      setSettingsState({
        loading: false, missingSchema: false, error: null, saveError: null,
        updatedAt: res.updatedAt, source: 'supabase', savedSettings: res.settings,
      });
    } else {
      // Tabla aún no activada o sin conexión: se conservan los valores de
      // este navegador y se avisa con honestidad en la pestaña.
      setSettingsState((prev) => ({
        loading: false,
        missingSchema: res.missingSchema,
        error: res.error,
        saveError: null,
        updatedAt: null,
        source: 'local',
        savedSettings: prev.savedSettings,
      }));
    }
    return res;
  };

  const reloadAdvisors = async (periodMonth = getCurrentPeriodMonth()) => {
    const res = await fetchAdvisorsWithStats(periodMonth);
    setAdvisorsState({ advisors: res.advisors || [], missingSchema: Boolean(res.missingSchema) });
  };

  const loadPlatformData = async () => {
    setLoading(true);
    try {
      const [{ data: tenantsData, error: tErr }] = await Promise.all([
        supabase.from('tenants').select('*').order('created_at', { ascending: false }),
        reloadAdvisors(),
      ]);

      if (tErr) {
        setSupabaseError(tErr.message);
        setIsSupabaseLive(false);
        setTenants([]);
      } else {
        setIsSupabaseLive(true);
        setSupabaseError(null);

        const { data: ordersData } = await supabase.from('orders').select('id, tenant_id, total, created_at');
        const { data: productsData } = await supabase.from('products').select('id, tenant_id');

        const safeOrders = ordersData || [];
        const safeProducts = productsData || [];

        const mapped = (tenantsData || []).map((item) => {
          const storeOrders = safeOrders.filter((o) => o.tenant_id === item.id);
          const storeProducts = safeProducts.filter((p) => p.tenant_id === item.id);
          const realSales = storeOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
          const planKey = item.plan || 'BASIC';
          const planFee = PLANS_CONFIG[planKey]?.priceCOP ?? 29900;

          return {
            ...item,
            plan: planKey,
            status: item.status || 'ACTIVE',
            monthlyFeeCOP: item.status === 'SUSPENDED' ? 0 : planFee,
            baseSalesCOP: realSales,
            ordersCount: storeOrders.length,
            productsCount: storeProducts.length,
          };
        });

        setTenants(mapped);
      }
    } catch (err) {
      setSupabaseError(err.message || 'Error de conexión');
      setIsSupabaseLive(false);
    } finally {
      setLoading(false);
    }
  };

  const formatMoney = (amountCOP) => {
    const val = Number(amountCOP) || 0;
    if (currency === 'USD') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(val / 4000);
    }
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const metrics = useMemo(() => {
    const total = tenants.length;
    const active = tenants.filter((t) => t.status === 'ACTIVE').length;
    const suspended = tenants.filter((t) => t.status === 'SUSPENDED').length;
    const trials = tenants.filter((t) => t.plan === 'FREE_TRIAL' || t.status === 'TRIAL').length;
    const paid = tenants.filter((t) => t.plan !== 'FREE_TRIAL' && t.status === 'ACTIVE').length;
    const mrr = tenants.reduce((acc, t) => acc + (Number(t.monthlyFeeCOP) || 0), 0);
    const totalGMV = tenants.reduce((acc, t) => acc + (Number(t.baseSalesCOP) || 0), 0);
    const conversionRate = total > 0 ? Math.round((paid / total) * 100) : 0;

    return { total, active, suspended, trials, paid, mrr, totalGMV, conversionRate };
  }, [tenants]);

  const filteredTenants = useMemo(() => {
    const q = sanitizeInput(searchQuery).toLowerCase();
    return tenants.filter((t) => {
      const matchesSearch =
        !q ||
        (t.name || '').toLowerCase().includes(q) ||
        (t.slug || '').toLowerCase().includes(q) ||
        (t.whatsapp || '').toLowerCase().includes(q);
      const matchesNiche = selectedNiche === 'all' || t.niche === selectedNiche;
      const matchesPlan = selectedPlanFilter === 'all' || t.plan === selectedPlanFilter;
      return matchesSearch && matchesNiche && matchesPlan;
    });
  }, [tenants, searchQuery, selectedNiche, selectedPlanFilter]);

  const handleCreateTenant = async (e) => {
    e.preventDefault();
    const cleanData = sanitizeObject(newStore);
    if (!cleanData.name || !cleanData.whatsapp) return;

    const generatedSlug =
      (cleanData.slug || cleanData.name).toLowerCase().replace(/[^a-z0-9-]/g, '') || `tienda-${Date.now()}`;
    const selectedPlan = cleanData.plan || 'STARTER';
    const isTrial = selectedPlan === 'FREE_TRIAL';
    const planFee = PLANS_CONFIG[selectedPlan]?.priceCOP ?? 49900;
    const matchedAdv = advisorsState.advisors.find((a) => (a.advisor || a).id === cleanData.advisorId)?.advisor;

    const payload = {
      name: cleanData.name,
      slug: generatedSlug,
      niche: cleanData.niche || 'ropa',
      country: 'Colombia',
      country_code: '+57',
      whatsapp: cleanData.whatsapp.replace(/\D/g, ''),
      plan: selectedPlan,
      currency: 'COP',
      currency_symbol: '$',
      primary_color: '#0050f0',
      status: isTrial ? 'TRIAL' : 'ACTIVE',
      owner_name: cleanData.ownerName || cleanData.name,
      owner_email: cleanData.ownerEmail || '',
      advisor_id: matchedAdv?.id || null,
      advisor_code: matchedAdv?.referral_code || null,
      created_at: new Date().toISOString(),
    };

    try {
      const { data, error } = await supabase.from('tenants').insert([payload]).select();
      if (error) {
        showToast(`Error creando tienda en BD: ${error.message}`);
        return;
      }
      const inserted = data[0];
      if (!isTrial && inserted?.advisor_id) {
        await processTenantSubscriptionEvent({
          tenant: inserted,
          newPlanId: selectedPlan,
          billingCycle: 'MONTHLY',
          eventTypeOverride: 'NEW_SUBSCRIPTION',
        });
        await reloadAdvisors();
      }
      setTenants((prev) => [{ ...inserted, monthlyFeeCOP: isTrial ? 0 : planFee, baseSalesCOP: 0, ordersCount: 0, productsCount: 0 }, ...prev]);
      setAuditLogs(
        logAuditEvent({
          actor: 'Otto Donado',
          action: 'CREACION_TIENDA_MANUAL',
          target: payload.slug,
          status: 'SUCCESS',
          details: `Tienda "${payload.name}" creada con plan ${payload.plan}.`,
        })
      );
      showToast(`Tienda "${payload.name}" registrada en base de datos.`);
    } catch {
      showToast('Error al registrar tienda.');
    }

    setShowCreateModal(false);
    setNewStore({ name: '', slug: '', ownerName: '', ownerEmail: '', niche: 'ropa', whatsapp: '', plan: 'STARTER', advisorId: '' });
  };

  const handleToggleStoreStatus = async (storeObj) => {
    const nextStatus = storeObj.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    const nextFee = nextStatus === 'SUSPENDED' ? 0 : PLANS_CONFIG[storeObj.plan]?.priceCOP ?? 29900;

    setTenants((prev) => prev.map((t) => (t.id === storeObj.id ? { ...t, status: nextStatus, monthlyFeeCOP: nextFee } : t)));
    if (detailModalStore?.id === storeObj.id) {
      setDetailModalStore((prev) => ({ ...prev, status: nextStatus, monthlyFeeCOP: nextFee }));
    }

    try {
      await supabase.from('tenants').update({ status: nextStatus }).eq('id', storeObj.id);
    } catch {
      // ignore
    }

    setAuditLogs(
      logAuditEvent({
        actor: 'Otto Donado',
        action: nextStatus === 'SUSPENDED' ? 'SUSPENSION_TIENDA' : 'REACTIVACION_TIENDA',
        target: storeObj.slug,
        status: nextStatus === 'SUSPENDED' ? 'WARNING' : 'SUCCESS',
        details: `Estado cambiado a ${nextStatus} para ${storeObj.name}.`,
      })
    );
    showToast(`Tienda ${nextStatus === 'ACTIVE' ? 'reactivada' : 'suspendida'}.`);
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    if (savingSettings) return;
    setSavingSettings(true);
    setSettingsState((prev) => ({ ...prev, saveError: null }));
    const res = await savePlatformSettings(systemSettings);
    setSavingSettings(false);
    if (!res.ok) {
      setSettingsState((prev) => ({ ...prev, missingSchema: res.missingSchema || prev.missingSchema, saveError: res.error }));
      showToast(res.error);
      return;
    }
    setSystemSettings(res.settings);
    try { localStorage.setItem('zeply_global_settings', JSON.stringify(res.settings)); } catch { /* ignore */ }
    setSettingsState({
      loading: false, missingSchema: false, error: null, saveError: null,
      updatedAt: res.updatedAt, source: 'supabase', savedSettings: res.settings,
    });
    setAuditLogs(
      logAuditEvent({
        actor: 'Otto Donado',
        action: 'ACTUALIZACION_CONFIG_GLOBAL',
        target: 'Sistema Zeply',
        status: 'SUCCESS',
        details: `Configuración guardada en Supabase (${res.settings.trialDays} días de prueba).`,
      })
    );
    showToast('Configuración guardada en la base de datos.');
  };

  const handleLogout = async () => {
    logAuditEvent({
      actor: 'Otto Donado',
      action: 'CIERRE_SESION_CENTRAL',
      target: 'Consola Central',
      status: 'SUCCESS',
      details: 'Sesión cerrada de forma segura.',
    });
    await supabase.auth.signOut();
    clearLegacyMasterSession();
    navigate(MASTER_LOGIN_PATH);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'stores', label: 'Tiendas', icon: Store, badge: tenants.length },
    { id: 'advisors', label: 'Asesoras', icon: UserCheck, badge: advisorsState.advisors.length },
    { id: 'users', label: 'Usuarios', icon: Users },
    { id: 'plans', label: 'Planes', icon: Crown },
    { id: 'billing', label: 'Facturación', icon: CreditCard },
    { id: 'gateways', label: 'Pasarelas', icon: Wallet },
    { id: 'reports', label: 'Reportes', icon: BarChart3 },
    { id: 'audit', label: 'Auditoría', icon: ShieldCheck },
    { id: 'settings', label: 'Configuración', icon: Settings },
    { id: 'support', label: 'Soporte', icon: Headphones },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif", color: '#0f172a' }}>
      {toastMessage && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 200, backgroundColor: '#0b1528', color: '#ffffff', padding: '12px 18px', borderRadius: '12px', fontSize: '0.86rem', fontWeight: 700, boxShadow: '0 10px 25px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle2 size={16} color="#10b981" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Desktop Sidebar */}
      {!isMobile && (
        <aside style={{ width: '256px', flexShrink: 0, borderRight: '1px solid #e2e8f0', position: 'sticky', top: 0, height: '100vh', zIndex: 30, overflowY: 'auto' }}>
          <MasterSidebarContent navItems={navItems} activeTab={activeTab} setActiveTab={setActiveTab} setMobileMenuOpen={setMobileMenuOpen} handleLogout={handleLogout} />
        </aside>
      )}

      {/* Mobile Drawer */}
      {isMobile && mobileMenuOpen && (
        <div onClick={() => setMobileMenuOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 90, backgroundColor: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(3px)' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '264px', height: '100%', backgroundColor: '#ffffff', overflowY: 'auto' }}>
            <MasterSidebarContent navItems={navItems} activeTab={activeTab} setActiveTab={setActiveTab} setMobileMenuOpen={setMobileMenuOpen} handleLogout={handleLogout} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top Search & User Bar */}
        <header style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: isMobile ? '12px 16px' : '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14px', position: 'sticky', top: 0, zIndex: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, maxWidth: '460px' }}>
            {isMobile && (
              <button type="button" onClick={() => setMobileMenuOpen(true)} style={{ border: '1px solid #e2e8f0', backgroundColor: '#ffffff', borderRadius: '8px', padding: '7px', display: 'flex', cursor: 'pointer' }}>
                <Menu size={20} color="#0b1528" />
              </button>
            )}
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Buscar tiendas, usuarios o planes..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'stores' && e.target.value.trim()) {
                    setActiveTab('stores');
                  }
                }}
                style={{ width: '100%', padding: '9px 14px 9px 36px', borderRadius: '999px', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '0.84rem', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button type="button" onClick={loadPlatformData} title="Sincronizar Supabase" style={{ border: '1px solid #e2e8f0', backgroundColor: '#ffffff', borderRadius: '9px', padding: '8px', cursor: 'pointer', display: 'flex', color: '#475569' }}>
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>

            {!isMobile && (
              <div style={{ display: 'flex', backgroundColor: '#f1f5f9', padding: '3px', borderRadius: '9px', border: '1px solid #e2e8f0' }}>
                {['COP', 'USD'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '7px',
                      border: 'none',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      backgroundColor: currency === c ? '#0050f0' : 'transparent',
                      color: currency === c ? '#ffffff' : '#64748b',
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            <MasterNotifications tenants={tenants} formatMoney={formatMoney} setActiveTab={setActiveTab} isMobile={isMobile} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.84rem' }}>
                OD
              </div>
              {!isMobile && (
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0b1528', lineHeight: 1.1 }}>Otto Donado</div>
                  <div style={{ fontSize: '0.7rem', color: isSupabaseLive ? '#16a34a' : '#d97706', fontWeight: 700 }}>
                    {isSupabaseLive ? '● En Línea' : '● Local'}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main style={{ padding: isMobile ? '16px' : '26px 32px', maxWidth: '1400px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
          {activeTab === 'dashboard' && (
            <MasterOverviewTab
              tenants={tenants}
              metrics={metrics}
              formatMoney={formatMoney}
              setActiveTab={setActiveTab}
              timeRange={timeRange}
              setTimeRange={setTimeRange}
            />
          )}

          {activeTab === 'plans' && (
            <MasterPlansTab
              tenants={tenants}
              metrics={metrics}
              formatMoney={formatMoney}
              showToast={showToast}
            />
          )}

          {activeTab === 'billing' && (
            <MasterBillingTab
              tenants={tenants}
              metrics={metrics}
              formatMoney={formatMoney}
              showToast={showToast}
            />
          )}

          {(activeTab === 'gateways' || activeTab === 'wava') && (
            <MasterGatewaysTab tenants={tenants} showToast={showToast} initialProvider="wava" />
          )}

          {activeTab === 'reports' && (
            <MasterReportsTab
              tenants={tenants}
              metrics={metrics}
              formatMoney={formatMoney}
              showToast={showToast}
            />
          )}

          {/* TAB: DIRECTORIO DE TIENDAS */}
          {activeTab === 'stores' && (
            <MasterStoresTab
              filteredTenants={filteredTenants}
              allNiches={ALL_NICHES}
              plansConfig={PLANS_CONFIG}
              advisorsList={advisorsState.advisors}
              selectedNiche={selectedNiche}
              setSelectedNiche={setSelectedNiche}
              selectedPlanFilter={selectedPlanFilter}
              setSelectedPlanFilter={setSelectedPlanFilter}
              showCreateModal={showCreateModal}
              setShowCreateModal={setShowCreateModal}
              newStore={newStore}
              setNewStore={setNewStore}
              detailModalStore={detailModalStore}
              setDetailModalStore={setDetailModalStore}
              handleCreateTenant={handleCreateTenant}
              handleToggleStoreStatus={handleToggleStoreStatus}
              onStoreMutated={loadPlatformData}
              formatMoney={formatMoney}
              showToast={showToast}
            />
          )}

          {/* TAB: ASESORAS & COMISIONES */}
          {activeTab === 'advisors' && (
            <MasterAdvisorsTab
              advisorsState={advisorsState}
              onReloadAdvisors={reloadAdvisors}
              showToast={showToast}
            />
          )}

          {activeTab === 'users' && <MasterUsersTab tenants={tenants} />}

          {activeTab === 'audit' && (
            <MasterAuditTab
              auditLogs={auditLogs}
              auditFilter={auditFilter}
              setAuditFilter={setAuditFilter}
            />
          )}

          {activeTab === 'settings' && (
            <MasterSettingsTab
              isMobile={isMobile}
              systemSettings={systemSettings}
              setSystemSettings={setSystemSettings}
              handleSaveSettings={handleSaveSettings}
              savingSettings={savingSettings}
              settingsState={settingsState}
              onRetrySettings={loadPlatformSettings}
              showToast={showToast}
              isSupabaseLive={isSupabaseLive}
              tenantsCount={tenants.length}
              advisorsCount={advisorsState.advisors.length}
            />
          )}

          {activeTab === 'support' && (
            <MasterSupportTab supportWhatsapp={systemSettings.supportWhatsapp} />
          )}
        </main>
      </div>
    </div>
  );
}
