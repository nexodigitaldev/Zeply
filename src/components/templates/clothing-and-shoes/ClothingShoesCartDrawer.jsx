import React from 'react';
import { X, Trash2, Plus, Minus, Zap, Truck, ShoppingBag } from 'lucide-react';

export default function ClothingShoesCartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onCheckoutShopify
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 60;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div 
        className="bg-white h-full max-w-md w-full p-6 shadow-2xl flex flex-col justify-between overflow-hidden animate-slideLeft"
      >
        
        {/* Cabecera del Carrito */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800">
                <ShoppingBag size={18} />
              </div>
              <h3 className="font-black text-lg text-slate-900">
                Tu Bolsa de Compra
              </h3>
              <span className="bg-slate-950 text-white text-xs px-2.5 py-0.5 rounded-full font-bold">
                {items.reduce((acc, it) => acc + it.quantity, 0)} items
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600 cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Barra de Envío Gratis Dinámica */}
          <div className="mt-4 p-3 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1.5 text-xs">
            <div className="flex items-center justify-between font-bold text-emerald-900">
              <div className="flex items-center gap-1.5">
                <Truck size={14} className="text-emerald-600" />
                <span>
                  {isFreeShipping 
                    ? '¡Felicidades! Tienes Envío Gratis asegurado' 
                    : `Agrega $${remainingForFreeShipping.toFixed(2)} más para Envío Gratis`}
                </span>
              </div>
              <span>{Math.round(freeShippingProgress)}%</span>
            </div>

            <div className="w-full h-2 bg-emerald-200/60 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Lista de Productos en el Carrito */}
          <div className="mt-4 space-y-3 max-h-[48vh] overflow-y-auto pr-1">
            {items.length > 0 ? (
              items.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex gap-3 items-center p-3 rounded-2xl bg-slate-50 border border-slate-200"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-xl shrink-0 bg-white border border-slate-200"
                  />

                  <div className="flex-1 text-xs space-y-1">
                    <h5 className="font-extrabold text-slate-900 line-clamp-1">
                      {item.title}
                    </h5>
                    <p className="text-slate-500 text-[11px]">
                      Talla: <strong className="text-slate-800">{item.selectedSize}</strong> | Color: <strong className="text-slate-800">{item.selectedColor}</strong>
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-black text-sm text-slate-950">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>

                      {/* Control de Cantidad en Carrito */}
                      <div className="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item, item.quantity - 1)}
                          className="px-2 py-0.5 font-bold hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="px-2 font-black text-xs">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item, item.quantity + 1)}
                          className="px-2 py-0.5 font-bold hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus size={11} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item)}
                        className="text-slate-400 hover:text-red-600 transition p-1 cursor-pointer"
                        title="Eliminar de la bolsa"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                Tu bolsa de compras está vacía.
              </div>
            )}
          </div>
        </div>

        {/* Resumen de Compra + Checkout con Shopify */}
        <div className="pt-4 border-t border-slate-200 space-y-3">
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal:</span>
              <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-emerald-600 font-bold">
              <span>Envío Nacional:</span>
              <span>{isFreeShipping ? 'GRATIS ($0.00)' : '$5.00'}</span>
            </div>
            <div className="flex justify-between text-base font-black text-slate-950 pt-2 border-t border-slate-200">
              <span>Total Estimado:</span>
              <span>${(subtotal + (isFreeShipping ? 0 : 5)).toFixed(2)} USD</span>
            </div>
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => onCheckoutShopify(items)}
            className={`w-full py-4 text-white font-black text-sm rounded-xl transition shadow-xl flex items-center justify-center gap-2 cursor-pointer ${
              items.length > 0 
                ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/25' 
                : 'bg-slate-300 cursor-not-allowed'
            }`}
          >
            <Zap size={18} className="fill-white" />
            <span>Pagar con Shopify Checkout →</span>
          </button>

          <p className="text-[10px] text-center text-slate-400">
            Impuestos y cupones se validan en el checkout oficial cifrado de Shopify.
          </p>
        </div>

      </div>
    </div>
  );
}
