import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Tag,
  MapPin,
  Banknote,
  Check,
  Truck
} from 'lucide-react';
import { formatCurrency, COLOMBIA_DEPARTMENTS } from './defaultNoirData';
import { evaluateCartShippingAndCOD } from './noirConfigStore';

export default function FragranceNoirCartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  currentUser = null,
  storeSlug = 'tienda-demo',
  store = null,
  config = null,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) {
  const [step, setStep] = useState('cart'); // 'cart' | 'checkout'
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [isCashOnDelivery, setIsCashOnDelivery] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    whatsapp: '',
    department: '',
    city: '',
    neighborhood: '',
    address: '',
    email: '',
    notes: ''
  });

  // Prellenar con datos del cliente si está autenticado
  useEffect(() => {
    if (isOpen && currentUser) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || String(currentUser.fullName || '').replace(/[0-9]/g, ''),
        whatsapp: prev.whatsapp || String(currentUser.phone || '').replace(/\D/g, ''),
        email: prev.email || currentUser.email || '',
        city: prev.city || currentUser.city || '',
        address: prev.address || currentUser.address || ''
      }));
    }
    if (!isOpen) {
      setStep('cart');
    }
  }, [isOpen, currentUser]);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const effectiveSubtotal = Math.max(0, subtotal - discount);

  const shippingEval = useMemo(
    () =>
      evaluateCartShippingAndCOD({
        slug: storeSlug,
        store,
        config,
        cartItems,
        subtotal: effectiveSubtotal,
        city: formData.city,
        neighborhood: formData.neighborhood
      }),
    [storeSlug, store, config, cartItems, effectiveSubtotal, formData.city, formData.neighborhood]
  );

  // Si la tienda no permite contraentrega para estos artículos, asegurar desactivado
  useEffect(() => {
    if (!shippingEval.codAllowed && isCashOnDelivery) {
      setIsCashOnDelivery(false);
    }
  }, [shippingEval.codAllowed, isCashOnDelivery]);

  if (!isOpen) return null;

  const shippingCost = shippingEval.cost;
  const total = effectiveSubtotal + shippingCost;
  const threshold = shippingEval.threshold;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'LUX10' || couponCode.trim().toUpperCase() === 'ZEPLY') {
      setCouponApplied(true);
    }
  };

  // Validación estricta: Nombre sin números, WhatsApp sin letras
  const handleNameChange = (e) => {
    const clean = e.target.value.replace(/[0-9]/g, '');
    setFormData((prev) => ({ ...prev, fullName: clean }));
  };

  const handleWhatsappChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '');
    setFormData((prev) => ({ ...prev, whatsapp: digitsOnly }));
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    onCheckout?.(cartItems, total, {
      ...formData,
      subtotal,
      discount,
      shippingCost,
      shippingReason: shippingEval.reason,
      paymentMethod: isCashOnDelivery ? 'Pago Contraentrega' : 'Pago Electronico / Transferencia'
    });
  };

  const inputCls =
    'w-full bg-neutral-900 text-xs sm:text-sm text-white placeholder-neutral-500 px-3.5 py-2.5 rounded-xl border border-neutral-700 focus:border-[#c69238] focus:outline-none transition-colors';

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-screen max-w-md bg-[#0a0b0e] text-white shadow-2xl border-l border-neutral-800 flex flex-col justify-between">

          {/* HEADER */}
          <div className="p-5 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {step === 'checkout' ? (
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e2b467] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Volver al carrito</span>
                </button>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5 text-[#c69238]" />
                  <h3 className="font-serif font-bold text-lg text-white">Tu Carrito de Lujo</h3>
                  <span className="text-xs bg-white/10 text-neutral-300 px-2 py-0.5 rounded-full font-mono">
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                </>
              )}
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Cerrar carrito"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* ================================================================ */}
          {/* PASO 1: ARTÍCULOS Y BOTÓN "COMPLETAR PEDIDO"                     */}
          {/* ================================================================ */}
          {step === 'cart' ? (
            <>
              <div className="px-5 py-3 bg-neutral-900/60 border-b border-neutral-800/80">
                {shippingEval.isFree ? (
                  <p className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Envío Gratis asegurado ({shippingEval.reason}).</span>
                  </p>
                ) : threshold > 0 ? (
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-neutral-300">
                      <span>Envío Gratis desde {formatCurrency(threshold)}</span>
                      <span>Te faltan {formatCurrency(Math.max(0, threshold - effectiveSubtotal))}</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#e8be74] to-[#c69238] transition-all duration-300"
                        style={{ width: `${Math.min(100, (effectiveSubtotal / threshold) * 100)}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-neutral-300 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#c69238]" />
                    <span>Costo de envío nacional calculado al completar pedido.</span>
                  </p>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 text-neutral-400">
                    <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-500">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-white">Tu carrito está vacío</p>
                      <p className="text-xs text-neutral-400 mt-1">
                        Explora nuestra colección y añade tus fragancias favoritas.
                      </p>
                    </div>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedSize || 'std'}`}
                      className="flex gap-4 p-3 rounded-2xl bg-neutral-900/40 border border-neutral-800/80 hover:border-neutral-700 transition-colors"
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-neutral-950 p-1 shrink-0 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain filter contrast-105"
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] text-neutral-400 uppercase tracking-wider">{item.brand}</p>
                            <h4 className="text-xs sm:text-sm font-semibold text-white line-clamp-1">{item.title}</h4>
                            {item.selectedSize && (
                              <span className="text-[10px] text-[#d4a853] font-mono">{item.selectedSize}</span>
                            )}
                          </div>

                          <button
                            onClick={() => onRemoveItem?.(item.id, item.selectedSize)}
                            className="text-neutral-500 hover:text-red-400 transition-colors p-1 cursor-pointer"
                            aria-label="Eliminar producto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2 border border-neutral-700 rounded-full px-2 py-0.5 bg-neutral-950">
                            <button
                              onClick={() => onUpdateQuantity?.(item.id, item.selectedSize, item.quantity - 1)}
                              className="text-neutral-400 hover:text-white cursor-pointer"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-mono font-bold w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity?.(item.id, item.selectedSize, item.quantity + 1)}
                              className="text-neutral-400 hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-xs sm:text-sm font-bold text-white">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="p-5 border-t border-neutral-800 bg-neutral-950/80 space-y-4">
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Código de cupón (Ej: LUX10)"
                        className="w-full bg-neutral-900 text-xs text-white placeholder-neutral-500 pl-8 pr-3 py-2 rounded-xl border border-neutral-800 focus:border-[#c69238] focus:outline-none uppercase"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold text-white rounded-xl transition-colors cursor-pointer"
                    >
                      Aplicar
                    </button>
                  </form>

                  <div className="space-y-1.5 text-xs text-neutral-400 border-t border-neutral-800/80 pt-3">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-white font-mono">{formatCurrency(subtotal)}</span>
                    </div>
                    {couponApplied && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Descuento (10%)</span>
                        <span className="font-mono">-{formatCurrency(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Costo de envío</span>
                      <span className="text-white font-mono">
                        {shippingEval.isFree ? 'GRATIS' : formatCurrency(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-neutral-800">
                      <span>Total</span>
                      <span className="font-mono text-[#e2b467]">{formatCurrency(total)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm text-neutral-950 flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-[#c69238]/25 cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, #e8be74 0%, #c69238 60%, #9e7225 100%)'
                    }}
                  >
                    <span>Completar pedido</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            /* ================================================================ */
            /* PASO 2: FORMULARIO DENTRO DEL CARRITO (ORDEN EXACTO Y VALIDACIÓN)*/
            /* ================================================================ */
            <form onSubmit={handleConfirmOrder} className="flex-1 flex flex-col justify-between overflow-hidden">
              <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
                <div className="flex items-center gap-2 pb-1">
                  <MapPin className="w-4 h-4 text-[#c69238]" />
                  <h4 className="font-serif font-bold text-base text-white">
                    Datos de Envío y Confirmación
                  </h4>
                </div>

                {/* 1. Nombre completo (solo letras, cero números) */}
                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1">
                    Nombre completo * <span className="text-[10px] text-neutral-500 font-normal">(solo letras)</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleNameChange}
                    placeholder="Ej: Andrés Felipe Gómez"
                    className={inputCls}
                  />
                </div>

                {/* 2. Número de WhatsApp (solo números, cero letras) */}
                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1">
                    Número de WhatsApp * <span className="text-[10px] text-neutral-500 font-normal">(solo dígitos)</span>
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{7,15}"
                    required
                    value={formData.whatsapp}
                    onChange={handleWhatsappChange}
                    placeholder="3001234567"
                    className={inputCls}
                  />
                </div>

                {/* 3. Departamento (Todos los departamentos de Colombia) */}
                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1">
                    Departamento (Colombia) *
                  </label>
                  <select
                    required
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className={inputCls}
                  >
                    <option value="">Selecciona tu departamento...</option>
                    {COLOMBIA_DEPARTMENTS.map((dep) => (
                      <option key={dep} value={dep} className="bg-neutral-900 text-white">
                        {dep}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 4. Ciudad y Barrio manuales */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">
                      Ciudad / Municipio *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Escribe tu ciudad"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">
                      Barrio / Sector *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.neighborhood}
                      onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                      placeholder="Nombre del barrio"
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* 5. PAGO CONTRAENTREGA DESTACADO (SELECCIONABLE Y DESELECCIONABLE) DEBAJO DE CIUDAD Y BARRIO */}
                {shippingEval.codAllowed && (
                  <div className="pt-0.5">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isCashOnDelivery}
                      onClick={() => setIsCashOnDelivery((prev) => !prev)}
                      className={`w-full p-3.5 rounded-2xl border-2 text-left transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                        isCashOnDelivery
                          ? 'bg-gradient-to-r from-[#c69238]/25 via-[#c69238]/15 to-emerald-500/15 border-[#e2b467] shadow-[0_0_24px_rgba(198,146,56,0.22)]'
                          : 'bg-neutral-900/90 border-[#c69238]/40 hover:border-[#e2b467]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isCashOnDelivery ? 'bg-[#e2b467] text-neutral-950' : 'bg-[#c69238]/20 text-[#e2b467]'
                          }`}
                        >
                          <Banknote className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-white">
                              Pago Contraentrega
                            </span>
                            <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#c69238]/25 text-[#e8be74] border border-[#c69238]/40">
                              {isCashOnDelivery ? 'Activo' : 'Opcional'}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-300 leading-snug mt-0.5">
                            {isCashOnDelivery
                              ? 'Pagas al recibir tu pedido en casa. Toca para quitar selección.'
                              : 'Toca aquí si deseas pagar al momento de recibir.'}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                          isCashOnDelivery
                            ? 'bg-emerald-500 border-emerald-400 text-neutral-950'
                            : 'border-neutral-500 bg-transparent'
                        }`}
                      >
                        {isCashOnDelivery && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </button>
                  </div>
                )}

                {/* 6. Dirección exacta */}
                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1">
                    Dirección exacta *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Calle / Carrera / Número / Apto o Casa"
                    className={inputCls}
                  />
                </div>

                {/* 7. Correo electrónico DEBAJO DE DIRECCIÓN */}
                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1">
                    Correo electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="correo@ejemplo.com"
                    className={inputCls}
                  />
                </div>

                {/* 8. Nota / Descripción o referencia */}
                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1">
                    Nota / Descripción o referencia de entrega
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Ej: Casa esquinera reja negra, entregar en portería..."
                    className={inputCls}
                  />
                </div>
              </div>

              {/* Resumen de envío, modalidad y total antes de Finalizar Pedido Seguro */}
              <div className="p-5 border-t border-neutral-800 bg-neutral-950/90 space-y-2.5">
                <div className="space-y-1 text-xs text-neutral-300">
                  <div className="flex justify-between">
                    <span>Subtotal ({cartItems.reduce((a, b) => a + b.quantity, 0)} art.)</span>
                    <span className="font-mono text-white">{formatCurrency(effectiveSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>
                      Costo de envío{' '}
                      <span className="text-[10px] text-neutral-400">({shippingEval.reason})</span>
                    </span>
                    <span className={`font-mono font-semibold ${shippingEval.isFree ? 'text-emerald-400' : 'text-white'}`}>
                      {shippingEval.isFree ? 'GRATIS' : formatCurrency(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Modalidad de pago</span>
                    <span className={isCashOnDelivery ? 'text-[#e2b467] font-semibold' : 'text-neutral-200'}>
                      {isCashOnDelivery ? 'Pago Contraentrega' : 'Transferencia / Tarjeta'}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-sm sm:text-base font-bold text-white pt-2 border-t border-neutral-800">
                  <span>Total a Pagar</span>
                  <span className="font-mono text-[#e2b467]">{formatCurrency(total)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm text-neutral-950 flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-[#c69238]/25 cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #e8be74 0%, #c69238 60%, #9e7225 100%)'
                  }}
                >
                  <span>Finalizar pedido seguro</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
