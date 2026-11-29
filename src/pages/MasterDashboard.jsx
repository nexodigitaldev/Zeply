import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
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
import {
  Home,
  Store,
  Users,
  Crown,
  CreditCard,
  BarChart3,
  ShieldCheck,
  Settings,
  Headphones,
  Rocket,
  LogOut,
  Plus,
  Search,
  ExternalLink,
  Eye,
  CheckCircle2,
  Ban,
  X,
  Menu,
  RefreshCw,
  Database,
  Lock,
  MessageCircle,
  Calendar,
  Bell,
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
  BASIC: { id: 'BASIC', name: 'Plan Básico', priceCOP: 29900, color: '#10b981', bg: '#dcfce7' },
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
  const [isSupabaseLive, setIsSupabaseLive] = useState(false);
  const [supabaseError, setSupabaseError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modales
  const [detailModalStore, setDetailModalStore] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newStore, setNewStore] = useState({
    name: '',
    slug: '',
    niche: 'ropa',
    whatsapp: '',
    plan: 'STARTER',
  });

  // Auditoría y Configuración Global
  const [auditLogs, setAuditLogs] = useState(() => getAuditLogs());
  const [auditFilter, setAuditFilter] = useState('ALL');
  const [systemSettings, setSystemSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('zeply_global_settings');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      platformName: 'Zeply',
      supportWhatsapp: '3184804720',
      basicPriceCOP: 29900,
      starterPriceCOP: 49900,
      proPriceCOP: 89900,
      trialDays: 7,
      maintenanceMode: false,
      allowRegistrations: true,
      strictRateLimit: true,
    };
  });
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
  }, []);

  const loadPlatformData = async () => {
    setLoading(true);
    try {
      const { data: tenantsData, error: tErr } = await supabase
        .from('tenants')
        .select('*')
        .order('created_at', { ascending: false });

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
    const planFee = PLANS_CONFIG[cleanData.plan]?.priceCOP ?? 49900;

    const payload = {
      name: cleanData.name,
      slug: generatedSlug,
      niche: cleanData.niche || 'ropa',
      country: 'Colombia',
      country_code: '+57',
      whatsapp: cleanData.whatsapp.replace(/\D/g, ''),
      plan: cleanData.plan || 'STARTER',
      currency: 'COP',
      currency_symbol: '$',
      primary_color: '#0050f0',
      status: 'ACTIVE',
      created_at: new Date().toISOString(),
    };

    try {
      const { data, error } = await supabase.from('tenants').insert([payload]).select();
      const inserted = !error && data && data.length > 0 ? data[0] : { id: `local-${Date.now()}`, ...payload };
      setTenants((prev) => [{ ...inserted, monthlyFeeCOP: planFee, baseSalesCOP: 0, ordersCount: 0, productsCount: 0 }, ...prev]);
      setAuditLogs(
        logAuditEvent({
          actor: 'Otto Donado',
          action: 'CREACION_TIENDA_MANUAL',
          target: payload.slug,
          status: 'SUCCESS',
          details: `Tienda "${payload.name}" creada con plan ${payload.plan}.`,
        })
      );
      showToast(`Tienda "${payload.name}" registrada.`);
    } catch {
      showToast('Error al registrar tienda.');
    }

    setShowCreateModal(false);
    setNewStore({ name: '', slug: '', niche: 'ropa', whatsapp: '', plan: 'STARTER' });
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

  const handleChangeStorePlan = async (storeObj, newPlan) => {
    const newFee = storeObj.status === 'SUSPENDED' ? 0 : PLANS_CONFIG[newPlan]?.priceCOP ?? 29900;
    setTenants((prev) => prev.map((t) => (t.id === storeObj.id ? { ...t, plan: newPlan, monthlyFeeCOP: newFee } : t)));
    if (detailModalStore?.id === storeObj.id) {
      setDetailModalStore((prev) => ({ ...prev, plan: newPlan, monthlyFeeCOP: newFee }));
    }

    try {
      await supabase.from('tenants').update({ plan: newPlan }).eq('id', storeObj.id);
    } catch {
      // ignore
    }

    setAuditLogs(
      logAuditEvent({
        actor: 'Otto Donado',
        action: 'CAMBIO_PLAN_TIENDA',
        target: storeObj.slug,
        status: 'SUCCESS',
        details: `Plan actualizado de ${storeObj.plan} a ${newPlan}.`,
      })
    );
    showToast(`Plan actualizado a ${PLANS_CONFIG[newPlan]?.name || newPlan}.`);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    const cleaned = sanitizeObject(systemSettings);
    localStorage.setItem('zeply_global_settings', JSON.stringify(cleaned));
    setAuditLogs(
      logAuditEvent({
        actor: 'Otto Donado',
        action: 'ACTUALIZACION_CONFIG_GLOBAL',
        target: 'Sistema Zeply',
        status: 'SUCCESS',
        details: `Parámetros globales guardados (${cleaned.trialDays} días de prueba).`,
      })
    );
    showToast('Configuración global guardada y auditada.');
  };

  const handleLogout = () => {
    logAuditEvent({
      actor: 'Otto Donado',
      action: 'CIERRE_SESION_CENTRAL',
      target: 'Consola Central',
      status: 'SUCCESS',
      details: 'Sesión cerrada de forma segura.',
    });
    localStorage.removeItem('zeply_master_admin_session');
    navigate('/zeply-core-v9x');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'stores', label: 'Tiendas', icon: Store, badge: tenants.length },
    { id: 'users', label: 'Usuarios', icon: Users },
    { id: 'plans', label: 'Planes', icon: Crown },
    { id: 'billing', label: 'Facturación', icon: CreditCard },
    { id: 'reports', label: 'Reportes', icon: BarChart3 },
    { id: 'audit', label: 'Auditoría', icon: ShieldCheck },
    { id: 'settings', label: 'Configuración', icon: Settings },
    { id: 'support', label: 'Soporte', icon: Headphones },
  ];

  const SidebarContent = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', backgroundColor: '#ffffff' }}>
      <div>
        {/* Logo Zeply Centrado */}
        <div style={{ padding: '22px 20px 16px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <img src="/zeply-logo.png" alt="Zeply" style={{ height: '38px', width: 'auto' }} />
        </div>

        {/* Menú Principal */}
        <div style={{ padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '10px 13px',
                  borderRadius: '12px',
                  border: 'none',
                  background: isActive ? 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)' : 'transparent',
                  color: isActive ? '#ffffff' : '#475569',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 600,
                  cursor: 'pointer',
                  textAlign: 'left',
                  boxShadow: isActive ? '0 4px 14px rgba(0, 80, 240, 0.28)' : 'none',
                  transition: 'all 0.15s ease',
                  fontFamily: 'inherit',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
                  <Icon size={18} strokeWidth={isActive ? 2.2 : 1.9} />
                  <span>{item.label}</span>
                </div>
                {typeof item.badge === 'number' && (
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      padding: '2px 7px',
                      borderRadius: '999px',
                      backgroundColor: isActive ? 'rgba(255,255,255,0.22)' : '#f1f5f9',
                      color: isActive ? '#ffffff' : '#64748b',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pie de Sidebar: Tarjeta Cohete + Cerrar Sesión */}
      <div style={{ padding: '14px', borderTop: '1px solid #f1f5f9', backgroundColor: '#fcfdfe', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div
          style={{
            background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
            borderRadius: '16px',
            padding: '14px 12px',
            textAlign: 'center',
            border: '1px solid #bfdbfe',
          }}
        >
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px', boxShadow: '0 4px 10px rgba(0, 80, 240, 0.12)' }}>
            <Rocket size={18} color="#0050f0" />
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0b1528', marginBottom: '8px' }}>
            Haz crecer tu plataforma
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveTab('plans');
              setMobileMenuOpen(false);
            }}
            style={{
              width: '100%',
              padding: '7px 10px',
              borderRadius: '9px',
              border: 'none',
              background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '0.76rem',
              cursor: 'pointer',
            }}
          >
            Ver planes →
          </button>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            width: '100%',
            padding: '9px 12px',
            borderRadius: '10px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#dc2626',
            fontWeight: 700,
            fontSize: '0.82rem',
            cursor: 'pointer',
          }}
        >
          <LogOut size={15} />
          <span>Cerrar Sesión</span>
        </button>

        <div style={{ textAlign: 'center', fontSize: '0.7rem', color: '#94a3b8' }}>v2.6.0</div>
      </div>
    </div>
  );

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
          <SidebarContent />
        </aside>
      )}

      {/* Mobile Drawer */}
      {isMobile && mobileMenuOpen && (
        <div onClick={() => setMobileMenuOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 90, backgroundColor: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(3px)' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '264px', height: '100%', backgroundColor: '#ffffff', overflowY: 'auto' }}>
            <SidebarContent />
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

            <button
              type="button"
              onClick={() => setActiveTab('audit')}
              style={{ position: 'relative', border: '1px solid #e2e8f0', backgroundColor: '#ffffff', borderRadius: '10px', padding: '8px', cursor: 'pointer', display: 'flex' }}
              title="Alertas de Auditoría"
            >
              <Bell size={17} color="#475569" />
              <span style={{ position: 'absolute', top: '-4px', right: '-4px', backgroundColor: '#ef4444', color: '#fff', fontSize: '0.62rem', fontWeight: 900, width: '16px', height: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {auditLogs.length}
              </span>
            </button>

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
            <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
                <div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                    Directorio de Tiendas ({filteredTenants.length})
                  </h2>
                  <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '3px 0 0' }}>
                    Haz clic en "Ver Detalle" para revisar el plan, métricas o suspender la tienda.
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                  <select value={selectedNiche} onChange={(e) => setSelectedNiche(e.target.value)} style={{ padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.84rem', backgroundColor: '#ffffff' }}>
                    {ALL_NICHES.map((n) => (
                      <option key={n.id} value={n.id}>{n.label}</option>
                    ))}
                  </select>
                  <select value={selectedPlanFilter} onChange={(e) => setSelectedPlanFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.84rem', backgroundColor: '#ffffff' }}>
                    <option value="all">Todos los Planes</option>
                    {Object.values(PLANS_CONFIG).map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(true)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '9px', border: 'none', background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)', color: '#fff', fontWeight: 800, fontSize: '0.82rem', cursor: 'pointer' }}
                  >
                    <Plus size={15} /> Nueva Tienda
                  </button>
                </div>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                      <th style={{ padding: '12px 10px' }}>Tienda & URL</th>
                      <th style={{ padding: '12px 10px' }}>Nicho</th>
                      <th style={{ padding: '12px 10px' }}>WhatsApp</th>
                      <th style={{ padding: '12px 10px' }}>Plan Actual</th>
                      <th style={{ padding: '12px 10px' }}>Estado</th>
                      <th style={{ padding: '12px 10px', textAlign: 'right' }}>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTenants.length === 0 ? (
                      <tr>
                        <td colSpan="6" style={{ padding: '32px', textAlign: 'center', color: '#64748b' }}>No se encontraron tiendas con los filtros actuales.</td>
                      </tr>
                    ) : (
                      filteredTenants.map((t) => {
                        const planInfo = PLANS_CONFIG[t.plan] || PLANS_CONFIG.BASIC;
                        const isActive = t.status === 'ACTIVE';
                        return (
                          <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                            <td style={{ padding: '14px 10px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '34px', height: '34px', borderRadius: '9px', backgroundColor: t.primary_color || '#0050f0', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
                                  {(t.name || 'T').charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <div style={{ fontWeight: 800, color: '#0b1528' }}>{t.name}</div>
                                  <div style={{ fontSize: '0.74rem', color: '#64748b' }}>/tienda/{t.slug}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: '14px 10px', color: '#475569' }}>{ALL_NICHES.find((n) => n.id === t.niche)?.label || t.niche || 'General'}</td>
                            <td style={{ padding: '14px 10px' }}>
                              <a href={`https://wa.me/57${(t.whatsapp || '').replace(/\D/g, '')}`} target="_blank" rel="noreferrer" style={{ color: '#16a34a', fontWeight: 700, textDecoration: 'none' }}>
                                +{t.whatsapp}
                              </a>
                            </td>
                            <td style={{ padding: '14px 10px' }}>
                              <span style={{ fontSize: '0.74rem', fontWeight: 800, padding: '4px 10px', borderRadius: '8px', backgroundColor: planInfo.bg, color: planInfo.color }}>
                                {planInfo.name}
                              </span>
                            </td>
                            <td style={{ padding: '14px 10px' }}>
                              <span style={{ fontSize: '0.74rem', fontWeight: 800, padding: '4px 10px', borderRadius: '999px', backgroundColor: isActive ? '#dcfce7' : '#fef2f2', color: isActive ? '#15803d' : '#dc2626' }}>
                                {isActive ? 'Operando' : 'Suspendida'}
                              </span>
                            </td>
                            <td style={{ padding: '14px 10px', textAlign: 'right' }}>
                              <div style={{ display: 'inline-flex', gap: '8px' }}>
                                <button type="button" onClick={() => setDetailModalStore(t)} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: '#0b1528', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                                  <Eye size={14} color="#0050f0" />
                                  <span>Ver Detalle</span>
                                </button>
                                <button type="button" onClick={() => window.open(`/tienda/${t.slug}`, '_blank')} style={{ display: 'inline-flex', alignItems: 'center', padding: '7px 10px', borderRadius: '8px', border: 'none', backgroundColor: '#eff6ff', color: '#0050f0', cursor: 'pointer' }}>
                                  <ExternalLink size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: USUARIOS REGISTRADOS */}
          {activeTab === 'users' && (
            <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: '0 0 6px' }}>Usuarios & Propietarios ({tenants.length})</h2>
              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 18px' }}>Cuentas registradas en la plataforma con acceso al panel de comercio.</p>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.74rem', textTransform: 'uppercase' }}>
                      <th style={{ padding: '10px' }}>Tienda / Titular</th>
                      <th style={{ padding: '10px' }}>WhatsApp</th>
                      <th style={{ padding: '10px' }}>Plan</th>
                      <th style={{ padding: '10px' }}>Registro</th>
                      <th style={{ padding: '10px' }}>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tenants.map((t) => (
                      <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '12px 10px', fontWeight: 800, color: '#0b1528' }}>{t.name}</td>
                        <td style={{ padding: '12px 10px', color: '#16a34a', fontWeight: 700 }}>+{t.whatsapp}</td>
                        <td style={{ padding: '12px 10px' }}>{t.plan}</td>
                        <td style={{ padding: '12px 10px', color: '#64748b' }}>{t.created_at ? new Date(t.created_at).toLocaleDateString('es-CO') : 'Reciente'}</td>
                        <td style={{ padding: '12px 10px' }}>{t.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: AUDITORÍA & SEGURIDAD */}
          {activeTab === 'audit' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                {[
                  { title: 'Rate Limit Activo', sub: 'Máx. 3 intentos / 30 min', icon: Lock, bg: '#dcfce7', color: '#16a34a' },
                  { title: 'Sanitización SQLi & XSS', sub: 'Entradas filtradas y validadas', icon: ShieldCheck, bg: '#eff6ff', color: '#0050f0' },
                  { title: 'Rutas Blindadas', sub: '/admin y /dashboard bloqueadas', icon: Ban, bg: '#e0f2fe', color: '#0284c7' },
                  { title: 'Cabeceras HTTP', sub: 'CSP, HSTS & X-Frame DENY', icon: Database, bg: '#ecfdf5', color: '#10b981' },
                ].map((c) => {
                  const Icon = c.icon;
                  return (
                    <div key={c.title} style={{ backgroundColor: '#ffffff', borderRadius: '14px', padding: '18px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: c.bg, color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0b1528' }}>{c.title}</div>
                        <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{c.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Registro de Auditoría en Tiempo Real</h3>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {['ALL', 'SUCCESS', 'WARNING', 'BLOCKED'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setAuditFilter(st)}
                        style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer', backgroundColor: auditFilter === st ? '#0050f0' : '#ffffff', color: auditFilter === st ? '#ffffff' : '#475569' }}
                      >
                        {st === 'ALL' ? 'Todos' : st}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.82rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.72rem', textTransform: 'uppercase' }}>
                        <th style={{ padding: '10px' }}>Fecha</th>
                        <th style={{ padding: '10px' }}>Actor</th>
                        <th style={{ padding: '10px' }}>Acción</th>
                        <th style={{ padding: '10px' }}>Estado</th>
                        <th style={{ padding: '10px' }}>Detalle</th>
                      </tr>
                    </thead>
                    <tbody>
                      {auditLogs
                        .filter((l) => auditFilter === 'ALL' || l.status === auditFilter)
                        .map((log) => (
                          <tr key={log.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                            <td style={{ padding: '11px 10px', color: '#64748b', whiteSpace: 'nowrap' }}>{new Date(log.timestamp).toLocaleString('es-CO')}</td>
                            <td style={{ padding: '11px 10px', fontWeight: 700, color: '#0b1528' }}>{log.actor}</td>
                            <td style={{ padding: '11px 10px', fontWeight: 700, color: '#0050f0' }}>{log.action}</td>
                            <td style={{ padding: '11px 10px' }}>
                              <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '3px 8px', borderRadius: '6px', backgroundColor: log.status === 'BLOCKED' ? '#fef2f2' : log.status === 'WARNING' ? '#fffbeb' : '#dcfce7', color: log.status === 'BLOCKED' ? '#dc2626' : log.status === 'WARNING' ? '#d97706' : '#15803d' }}>
                                {log.status}
                              </span>
                            </td>
                            <td style={{ padding: '11px 10px', color: '#475569' }}>{log.details}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB: CONFIGURACIÓN GLOBAL */}
          {activeTab === 'settings' && (
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.4fr 1fr', gap: '20px', alignItems: 'start' }}>
              <form onSubmit={handleSaveSettings} style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Parámetros Globales de Zeply</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px' }}>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '5px' }}>Nombre del Software</label>
                    <input type="text" value={systemSettings.platformName} onChange={(e) => setSystemSettings({ ...systemSettings, platformName: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '5px' }}>WhatsApp Soporte Central</label>
                    <input type="text" value={systemSettings.supportWhatsapp} onChange={(e) => setSystemSettings({ ...systemSettings, supportWhatsapp: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '5px' }}>Días de Prueba Gratis</label>
                    <input type="number" value={systemSettings.trialDays} onChange={(e) => setSystemSettings({ ...systemSettings, trialDays: Number(e.target.value) })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }} />
                  </div>
                </div>
                <button type="submit" style={{ alignSelf: 'flex-start', padding: '11px 22px', borderRadius: '10px', background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', border: 'none', fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer' }}>
                  Guardar Configuración Global
                </button>
              </form>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #e2e8f0', fontSize: '0.84rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Infraestructura & Base de Datos</h3>
                <div>Estado Supabase: <strong style={{ color: isSupabaseLive ? '#16a34a' : '#dc2626' }}>{isSupabaseLive ? '● Conectado' : '● Desconectado'}</strong></div>
                {supabaseError && <div style={{ color: '#dc2626', fontSize: '0.76rem' }}>Error: {supabaseError}</div>}
                <div>Aislamiento Multi-Tenant: <strong>RLS Activo</strong></div>
                <div>Ruta Protegida: <code style={{ backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>/zeply-core-v9x</code></div>
              </div>
            </div>
          )}

          {/* TAB: SOPORTE CENTRAL */}
          {activeTab === 'support' && (
            <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '28px', border: '1px solid #e2e8f0', maxWidth: '640px' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0b1528', margin: '0 0 8px' }}>Centro de Soporte Zeply</h2>
              <p style={{ fontSize: '0.86rem', color: '#64748b', margin: '0 0 20px' }}>Canal directo para atención de comercios y asistencia técnica prioritaria.</p>
              <a
                href={`https://wa.me/57${(systemSettings.supportWhatsapp || '3184804720').replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 20px', borderRadius: '12px', backgroundColor: '#16a34a', color: '#ffffff', fontWeight: 800, fontSize: '0.9rem', textDecoration: 'none' }}
              >
                <MessageCircle size={18} />
                <span>Abrir WhatsApp de Soporte (+57 {systemSettings.supportWhatsapp})</span>
              </a>
            </div>
          )}
        </main>
      </div>

      {/* MODAL DETALLE DE TIENDA */}
      {detailModalStore && (
        <div onClick={() => setDetailModalStore(null)} style={{ position: 'fixed', inset: 0, zIndex: 120, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '520px', backgroundColor: '#ffffff', borderRadius: '20px', padding: '26px', boxShadow: '0 25px 50px rgba(0,0,0,0.25)', borderTop: '5px solid #0050f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: detailModalStore.primary_color || '#0050f0', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>
                  {(detailModalStore.name || 'T').charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>{detailModalStore.name}</h3>
                  <span style={{ fontSize: '0.78rem', color: '#64748b' }}>/tienda/{detailModalStore.slug}</span>
                </div>
              </div>
              <button onClick={() => setDetailModalStore(null)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px' }}>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>PRODUCTOS</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900 }}>{detailModalStore.productsCount || 0}</div>
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>PEDIDOS</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900 }}>{detailModalStore.ordersCount || 0}</div>
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>VENTAS</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#16a34a' }}>{formatMoney(detailModalStore.baseSalesCOP)}</div>
              </div>
            </div>

            <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '14px', border: '1px solid #e2e8f0', marginBottom: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#475569' }}>Estado:</span>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, padding: '4px 10px', borderRadius: '999px', backgroundColor: detailModalStore.status === 'ACTIVE' ? '#dcfce7' : '#fef2f2', color: detailModalStore.status === 'ACTIVE' ? '#15803d' : '#dc2626' }}>
                  {detailModalStore.status === 'ACTIVE' ? '● Activa' : '● Suspendida'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#475569' }}>Plan Asignado:</span>
                <select value={detailModalStore.plan} onChange={(e) => handleChangeStorePlan(detailModalStore, e.target.value)} style={{ padding: '7px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', fontWeight: 700, backgroundColor: '#ffffff' }}>
                  {Object.values(PLANS_CONFIG).map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({formatMoney(p.priceCOP)}/mes)</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: '#64748b' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Calendar size={14} /> Registro:</span>
                <strong style={{ color: '#0b1528' }}>{detailModalStore.created_at ? new Date(detailModalStore.created_at).toLocaleDateString('es-CO') : 'Reciente'}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button type="button" onClick={() => window.open(`/tienda/${detailModalStore.slug}`, '_blank')} style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', backgroundColor: '#0050f0', color: '#fff', fontWeight: 800, fontSize: '0.84rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <ExternalLink size={15} /> Ver Tienda
              </button>
              <a href={`https://wa.me/57${(detailModalStore.whatsapp || '').replace(/\D/g, '')}`} target="_blank" rel="noreferrer" style={{ flex: 1, padding: '10px', borderRadius: '10px', backgroundColor: '#16a34a', color: '#fff', fontWeight: 800, fontSize: '0.84rem', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <MessageCircle size={15} /> WhatsApp
              </a>
              <button type="button" onClick={() => handleToggleStoreStatus(detailModalStore)} style={{ padding: '10px 14px', borderRadius: '10px', border: '1px solid #e2e8f0', backgroundColor: detailModalStore.status === 'ACTIVE' ? '#fef2f2' : '#ecfdf5', color: detailModalStore.status === 'ACTIVE' ? '#dc2626' : '#16a34a', fontWeight: 800, fontSize: '0.84rem', cursor: 'pointer' }}>
                {detailModalStore.status === 'ACTIVE' ? 'Suspender' : 'Reactivar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL REGISTRO MANUAL DE TIENDA */}
      {showCreateModal && (
        <div onClick={() => setShowCreateModal(false)} style={{ position: 'fixed', inset: 0, zIndex: 120, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '460px', backgroundColor: '#ffffff', borderRadius: '20px', padding: '26px', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>Registrar Tienda Manual</h3>
              <button onClick={() => setShowCreateModal(false)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <input type="text" required placeholder="Nombre de la Tienda *" value={newStore.name} onChange={(e) => setNewStore({ ...newStore, name: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }} />
              <input type="text" placeholder="Slug / URL (Opcional)" value={newStore.slug} onChange={(e) => setNewStore({ ...newStore, slug: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }} />
              <input type="text" required placeholder="WhatsApp (10 dígitos) *" value={newStore.whatsapp} onChange={(e) => setNewStore({ ...newStore, whatsapp: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.88rem', boxSizing: 'border-box' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <select value={newStore.niche} onChange={(e) => setNewStore({ ...newStore, niche: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.84rem', backgroundColor: '#ffffff' }}>
                  {ALL_NICHES.filter((n) => n.id !== 'all').map((n) => (<option key={n.id} value={n.id}>{n.label}</option>))}
                </select>
                <select value={newStore.plan} onChange={(e) => setNewStore({ ...newStore, plan: e.target.value })} style={{ width: '100%', padding: '10px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.84rem', backgroundColor: '#ffffff' }}>
                  {Object.values(PLANS_CONFIG).map((p) => (<option key={p.id} value={p.id}>{p.name}</option>))}
                </select>
              </div>
              <button type="submit" style={{ marginTop: '6px', padding: '11px', borderRadius: '10px', border: 'none', background: 'linear-gradient(90deg, #0050f0 0%, #008be5 100%)', color: '#ffffff', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer' }}>
                Crear Tienda en Plataforma
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
