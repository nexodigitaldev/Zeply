import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Package,
  LogOut,
  Check,
  ShieldCheck,
  Eye,
  EyeOff
} from 'lucide-react';
import {
  registerStoreCustomer,
  loginStoreCustomer,
  updateStoreCustomerProfile,
  changeStoreCustomerPassword,
  logoutStoreCustomer,
  getCustomerOrders
} from './noirConfigStore';
import { formatCurrency } from './defaultNoirData';

const STATUS_BADGE = {
  pending: { label: 'Pendiente', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
  preparing: { label: 'En Preparación', cls: 'bg-sky-500/20 text-sky-300 border-sky-500/40' },
  shipped: { label: 'Enviado', cls: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' },
  delivered: { label: 'Entregado', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
  cancelled: { label: 'Cancelado', cls: 'bg-red-500/20 text-red-300 border-red-500/40' }
};

export default function FragranceNoirCustomerModal({
  isOpen,
  onClose,
  storeSlug = 'tienda-demo',
  currency = 'COP',
  currentUser,
  onAuthChange
}) {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [accountTab, setAccountTab] = useState('orders'); // 'orders' | 'profile' | 'password'
  const [showPw, setShowPw] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  // Formularios Login / Registro
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [regForm, setRegForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    address: '',
    password: ''
  });

  // Formulario Perfil & Cambio de Contraseña
  const [profileForm, setProfileForm] = useState({
    fullName: currentUser?.fullName || '',
    phone: currentUser?.phone || '',
    city: currentUser?.city || '',
    address: currentUser?.address || ''
  });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (isOpen && currentUser) {
      setProfileForm({
        fullName: currentUser.fullName || '',
        phone: currentUser.phone || '',
        city: currentUser.city || '',
        address: currentUser.address || ''
      });
      setOrders(getCustomerOrders(storeSlug, currentUser));
    }
    setFeedback({ type: '', text: '' });
  }, [isOpen, currentUser, storeSlug]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const res = loginStoreCustomer(storeSlug, loginForm.email, loginForm.password);
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }
    setFeedback({ type: 'success', text: `Bienvenido de vuelta, ${res.user.fullName}` });
    onAuthChange?.(res.user);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const res = registerStoreCustomer(storeSlug, regForm);
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }
    setFeedback({ type: 'success', text: 'Cuenta creada con éxito.' });
    onAuthChange?.(res.user);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    const updated = updateStoreCustomerProfile(storeSlug, currentUser.id, profileForm);
    if (updated) {
      onAuthChange?.(updated);
      setFeedback({ type: 'success', text: 'Datos personales actualizados.' });
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setFeedback({ type: 'error', text: 'Las nuevas contraseñas no coinciden.' });
      return;
    }
    const res = changeStoreCustomerPassword(
      storeSlug,
      currentUser.id,
      pwForm.currentPassword,
      pwForm.newPassword
    );
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }
    setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    onAuthChange?.(res.user);
    setFeedback({ type: 'success', text: 'Contraseña actualizada correctamente.' });
  };

  const handleLogout = () => {
    logoutStoreCustomer(storeSlug);
    onAuthChange?.(null);
    setFeedback({ type: '', text: '' });
  };

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-black/80 backdrop-blur-md flex items-start sm:items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-xl bg-[#0b0c10] text-white rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden my-auto">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
          aria-label="Cerrar"
        >
          <X className="w-4 h-4" />
        </button>

        {/* ================================================================ */}
        {/* VISTA 1: NO AUTENTICADO (LOGIN & REGISTRO EN UN SOLO MODAL)       */}
        {/* ================================================================ */}
        {!currentUser ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-1.5">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#c69238]/15 border border-[#c69238]/40 text-[#e2b467] mb-1">
                <User className="w-6 h-6" />
              </span>
              <h2 className="text-2xl font-serif font-bold text-white">
                {authMode === 'login' ? 'Accede a tu Cuenta' : 'Únete a Fragrance Lux'}
              </h2>
              <p className="text-xs text-neutral-400">
                Consulta el estado de tus pedidos, guarda tu dirección y gestiona tus datos.
              </p>
            </div>

            {/* Switch Login / Registro */}
            <div className="grid grid-cols-2 p-1 rounded-full bg-neutral-900 border border-neutral-800">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setFeedback({ type: '', text: '' });
                }}
                className={`py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  authMode === 'login' ? 'bg-[#c69238] text-neutral-950' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Iniciar Sesión
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setFeedback({ type: '', text: '' });
                }}
                className={`py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  authMode === 'register' ? 'bg-[#c69238] text-neutral-950' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Crear Cuenta
              </button>
            </div>

            {feedback.text && (
              <div
                className={`px-4 py-2.5 rounded-xl text-xs font-medium border ${
                  feedback.type === 'error'
                    ? 'bg-red-950/50 border-red-700 text-red-200'
                    : 'bg-emerald-950/50 border-emerald-700 text-emerald-200'
                }`}
              >
                {feedback.text}
              </div>
            )}

            {authMode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1.5">
                    Correo Electrónico
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={loginForm.email}
                      onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                      placeholder="tu@correo.com"
                      className="w-full bg-neutral-900 border border-neutral-700 focus:border-[#c69238] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1.5">
                    Contraseña
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPw ? 'text' : 'password'}
                      required
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full bg-neutral-900 border border-neutral-700 focus:border-[#c69238] rounded-xl pl-10 pr-10 py-2.5 text-sm text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer"
                    >
                      {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full font-bold text-sm text-neutral-950 cursor-pointer shadow-lg shadow-[#c69238]/20"
                  style={{ background: 'linear-gradient(135deg, #e7bf78 0%, #c69238 70%)' }}
                >
                  Iniciar Sesión
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      value={regForm.fullName}
                      onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
                      placeholder="Ej: Laura Gómez"
                      className="w-full bg-neutral-900 border border-neutral-700 focus:border-[#c69238] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">WhatsApp / Celular *</label>
                    <input
                      type="tel"
                      required
                      value={regForm.phone}
                      onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                      placeholder="3001234567"
                      className="w-full bg-neutral-900 border border-neutral-700 focus:border-[#c69238] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Correo Electrónico *</label>
                  <input
                    type="email"
                    required
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                    placeholder="correo@ejemplo.com"
                    className="w-full bg-neutral-900 border border-neutral-700 focus:border-[#c69238] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Ciudad</label>
                    <input
                      type="text"
                      value={regForm.city}
                      onChange={(e) => setRegForm({ ...regForm, city: e.target.value })}
                      placeholder="Bogotá / Medellín"
                      className="w-full bg-neutral-900 border border-neutral-700 focus:border-[#c69238] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Dirección de Envío</label>
                    <input
                      type="text"
                      value={regForm.address}
                      onChange={(e) => setRegForm({ ...regForm, address: e.target.value })}
                      placeholder="Calle 10 # 20-30"
                      className="w-full bg-neutral-900 border border-neutral-700 focus:border-[#c69238] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Contraseña *</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={regForm.password}
                    onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full bg-neutral-900 border border-neutral-700 focus:border-[#c69238] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full font-bold text-sm text-neutral-950 cursor-pointer shadow-lg shadow-[#c69238]/20 mt-2"
                  style={{ background: 'linear-gradient(135deg, #e7bf78 0%, #c69238 70%)' }}
                >
                  Registrarme Ahora
                </button>
              </form>
            )}
          </div>
        ) : (
          /* ================================================================ */
          /* VISTA 2: CLIENTE AUTENTICADO (PEDIDOS, DATOS Y CONTRASEÑA)       */
          /* ================================================================ */
          <div className="p-5 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-2 pr-11 border-b border-neutral-800 pb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#c69238]/20 border border-[#c69238]/50 flex items-center justify-center text-[#e2b467] font-bold shrink-0">
                  {currentUser.fullName?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif font-bold text-base sm:text-lg text-white leading-tight truncate">
                    {currentUser.fullName}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-neutral-400 truncate">{currentUser.email}</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-[11px] font-medium text-neutral-300 hover:text-red-400 shrink-0 cursor-pointer"
              >
                <LogOut className="w-3 h-3" />
                <span>Salir</span>
              </button>
            </div>

            {/* Navegación interna responsiva sin desbordamiento horizontal */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {[
                { id: 'orders', label: 'Mis Pedidos', icon: Package },
                { id: 'profile', label: 'Mis Datos', icon: MapPin },
                { id: 'password', label: 'Contraseña', icon: ShieldCheck }
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      setAccountTab(t.id);
                      setFeedback({ type: '', text: '' });
                    }}
                    className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2 rounded-full text-[11px] sm:text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                      accountTab === t.id
                        ? 'bg-[#c69238] text-neutral-950'
                        : 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:border-neutral-600'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0 hidden sm:inline-block" />
                    <span className="truncate">{t.label}</span>
                  </button>
                );
              })}
            </div>

            {feedback.text && (
              <div
                className={`px-4 py-2.5 rounded-xl text-xs font-medium border flex items-center gap-2 ${
                  feedback.type === 'error'
                    ? 'bg-red-950/50 border-red-700 text-red-200'
                    : 'bg-emerald-950/50 border-emerald-700 text-emerald-200'
                }`}
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>{feedback.text}</span>
              </div>
            )}

            {accountTab === 'orders' && (
              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {orders.length === 0 ? (
                  <div className="text-center py-8 bg-neutral-900/50 rounded-2xl border border-neutral-800">
                    <Package className="w-8 h-8 text-neutral-500 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-white">Aún no tienes pedidos realizados</p>
                    <p className="text-xs text-neutral-400 mt-1">
                      Al finalizar una compra aparecerá aquí con su estado en tiempo real.
                    </p>
                  </div>
                ) : (
                  orders.map((ord) => {
                    const st = STATUS_BADGE[ord.status] || STATUS_BADGE.pending;
                    return (
                      <div key={ord.id} className="p-4 rounded-2xl bg-neutral-900/70 border border-neutral-800 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-[#e2b467]">#{ord.id}</span>
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${st.cls}`}>
                            {st.label}
                          </span>
                        </div>
                        <div className="text-xs text-neutral-300 space-y-1">
                          {(ord.items || []).map((it, idx) => (
                            <p key={idx} className="truncate">
                              • {it.title} ({it.size}) × {it.quantity}
                            </p>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-neutral-800 text-xs">
                          <span className="text-neutral-400">
                            {ord.createdAt ? new Date(ord.createdAt).toLocaleDateString('es-CO') : ''}
                          </span>
                          <span className="font-bold text-white">{formatCurrency(ord.total, currency)}</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {accountTab === 'profile' && (
              <form onSubmit={handleProfileSave} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Nombre Completo</label>
                    <input
                      type="text"
                      required
                      value={profileForm.fullName}
                      onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Teléfono / WhatsApp</label>
                    <input
                      type="tel"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Ciudad</label>
                    <input
                      type="text"
                      value={profileForm.city}
                      onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Dirección de Envío</label>
                    <input
                      type="text"
                      value={profileForm.address}
                      onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full font-bold text-xs text-neutral-950 bg-[#c69238] hover:bg-[#d8a448] cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </form>
            )}

            {accountTab === 'password' && (
              <form onSubmit={handlePasswordSubmit} className="space-y-3.5">
                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Contraseña Actual</label>
                  <input
                    type="password"
                    required
                    value={pwForm.currentPassword}
                    onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Nueva Contraseña</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={pwForm.newPassword}
                      onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">Confirmar Contraseña</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={pwForm.confirmPassword}
                      onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full font-bold text-xs text-neutral-950 bg-[#c69238] hover:bg-[#d8a448] cursor-pointer"
                >
                  Actualizar Contraseña
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
