import React, { useState, useEffect } from 'react';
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
  MapPin
} from 'lucide-react';
import { formatCurrency, COLOMBIA_DEPARTMENTS } from './defaultNoirData';

export default function FragranceNoirCartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  currentUser = null,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) {
  const [step, setStep] = useState('cart'); // 'cart' | 'checkout'
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    whatsapp: '',
    email: '',
    department: '',
    city: '',
    neighborhood: '',
    address: '',
    notes: ''
  });

  // Prellenar con datos del cliente si está autenticado
  useEffect(() => {
    if (isOpen && currentUser) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || currentUser.fullName || '',
        whatsapp: prev.whatsapp || currentUser.phone || '',
        email: prev.email || currentUser.email || '',
        city: prev.city || currentUser.city || '',
        address: prev.address || currentUser.address || ''
      }));
    }
    if (!isOpen) {
      setStep('cart');
    }
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const freeShippingThreshold = 250000;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingCost = isFreeShipping ? 0 : 12000;
  const total = subtotal - discount + shippingCost;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'LUX10' || couponCode.trim().toUpperCase() === 'ZEPLY') {
      setCouponApplied(true);
    }
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    onCheckout?.(cartItems, total, {
      ...formData,
      subtotal,
      discount,
      shippingCost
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

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#0a0b0e] text-white shadow-2xl border-l border-neutral-800 flex flex-col justify-between">

          {/* HEADER DEL CARRITO / CHECKOUT */}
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
          {/* PASO 1: LISTA DE ARTÍCULOS Y BOTÓN "COMPLETAR PEDIDO"            */}
          {/* ================================================================ */}
          {step === 'cart' ? (
            <>
              <div className="px-5 py-3 bg-neutral-900/60 border-b border-neutral-800/80">
                {isFreeShipping ? (
                  <p className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    ¡Felicidades! Tienes Envío Gratis asegurado.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-neutral-300">
                      <span>Envío Gratis</span>
                      <span>Te faltan {formatCurrency(freeShippingThreshold - subtotal)}</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#e8be74] to-[#c69238] transition-all duration-300"
                        style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                      />
                    </div>
                  </div>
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
                      <span>Envío</span>
                      <span className="text-white font-mono">{isFreeShipping ? 'GRATIS' : formatCurrency(shippingCost)}</span>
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
            /* PASO 2: FORMULARIO COMPLETO DE ENVÍO DENTRO DEL CARRITO          */
            /* ================================================================ */
            <form onSubmit={handleConfirmOrder} className="flex-1 flex flex-col justify-between overflow-hidden">
              <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
                <div className="flex items-center gap-2 pb-1">
                  <MapPin className="w-4 h-4 text-[#c69238]" />
                  <h4 className="font-serif font-bold text-base text-white">
                    Datos de Envío y Confirmación
                  </h4>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-neutral-300 block mb-1">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Ej: Andrés Felipe Gómez"
                    className={inputCls}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-300 block mb-1">
                      Número de WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="300 123 4567"
                      className={inputCls}
                    />
                  </div>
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
                </div>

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
                      placeholder="Escribe tu ciudad o municipio"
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

              {/* Resumen fijo inferior + Botón Finalizar Pedido Seguro */}
              <div className="p-5 border-t border-neutral-800 bg-neutral-950/90 space-y-3">
                <div className="flex justify-between items-center text-sm font-bold text-white">
                  <span>Total a Pagar ({cartItems.reduce((a, b) => a + b.quantity, 0)} art.)</span>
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
