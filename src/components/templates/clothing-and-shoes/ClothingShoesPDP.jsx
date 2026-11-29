import React, { useState, useEffect } from 'react';
import { 
  Star, 
  ShoppingBag, 
  Zap, 
  Clock, 
  Ruler, 
  ShieldCheck, 
  Truck, 
  ChevronDown, 
  Check, 
  Flame,
  ArrowLeft
} from 'lucide-react';

export default function ClothingShoesPDP({
  product,
  onBackToCatalog,
  onAddToCart,
  onBuyNowShopify,
  onOpenSizeGuide
}) {
  const images = product?.images && product.images.length > 0 
    ? product.images 
    : [product?.image];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product?.colors && product.colors.length > 0 ? product.colors[0] : { name: "Negro", hex: "#18181b" }
  );
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes && product.sizes.length > 0 ? product.sizes[0] : "41"
  );
  const [quantity, setQuantity] = useState(1);

  // Temporizador de cuenta regresiva para la oferta flash
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 42, seconds: 19 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTwoDigits = (num) => String(num).padStart(2, '0');

  const isShoe = product?.category === 'calzado';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Breadcrumb & Botón Volver */}
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToCatalog}
          className="text-xs font-bold text-slate-600 hover:text-slate-950 flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Volver al Catálogo</span>
        </button>

        <nav className="hidden sm:flex text-xs text-slate-400 gap-2 font-medium">
          <span className="hover:text-slate-600 cursor-pointer" onClick={onBackToCatalog}>Catálogo</span>
          <span>/</span>
          <span className="text-slate-900 font-bold">{product?.title}</span>
        </nav>
      </div>

      {/* Tarjeta Principal de la Ficha de Producto */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* COLUMNA IZQUIERDA: GALERÍA MULTI-ÁNGULO + ACORDEONES */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Imagen Principal Grande con Zoom/Badges */}
          <div className="relative aspect-4/3 rounded-2xl bg-slate-100 overflow-hidden border border-slate-200">
            <img
              src={images[activeImageIndex] || product?.image}
              alt={product?.title}
              className="w-full h-full object-cover object-center transition-all duration-300"
            />

            {/* Badge de Oferta */}
            {product?.discount && (
              <div className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-black uppercase px-3 py-1 rounded-md shadow-md flex items-center gap-1">
                <Flame size={12} className="fill-white" />
                <span>{product.discount} OFERTA FLASH</span>
              </div>
            )}

            {/* Sincronización Shopify SKU */}
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-[11px] font-bold text-slate-700 border border-slate-200 flex items-center gap-2 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Shopify Sync: <strong className="font-mono text-slate-950">{product?.sku || 'SKU-001'}</strong></span>
            </div>
          </div>

          {/* Miniaturas de Ángulos */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`aspect-square rounded-xl overflow-hidden p-0.5 border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? 'border-slate-950 shadow-md scale-102'
                      : 'border-transparent hover:border-slate-300 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`Ángulo ${idx + 1}`}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Acordeones Informativos */}
          <div className="pt-6 border-t border-slate-200 space-y-3">
            <details className="group bg-slate-50 rounded-2xl p-4 border border-slate-200 cursor-pointer" open>
              <summary className="font-extrabold text-xs uppercase tracking-wider text-slate-900 flex justify-between items-center select-none">
                <span>Materiales y Composición</span>
                <ChevronDown size={16} className="group-open:rotate-180 transition-transform text-slate-400" />
              </summary>
              <div className="pt-3 text-xs text-slate-600 space-y-1.5 leading-relaxed">
                {product?.materials ? (
                  product.materials.map((m, i) => <p key={i}>• {m}</p>)
                ) : (
                  <>
                    <p>• Tejidos y materiales probados contra desgaste y abrasión.</p>
                    <p>• Suela antideslizante con agarre multidireccional.</p>
                  </>
                )}
              </div>
            </details>

            <details className="group bg-slate-50 rounded-2xl p-4 border border-slate-200 cursor-pointer">
              <summary className="font-extrabold text-xs uppercase tracking-wider text-slate-900 flex justify-between items-center select-none">
                <span>Envíos, Cambios y Garantía de Calce</span>
                <ChevronDown size={16} className="group-open:rotate-180 transition-transform text-slate-400" />
              </summary>
              <div className="pt-3 text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <p>• <strong>Despacho rápido:</strong> Preparamos y enviamos en menos de 24 horas hábiles.</p>
                <p>• <strong>Cambio de talla gratuito:</strong> Si al recibirlo no te queda bien, gestionamos el cambio sin costo extra.</p>
                <p>• <strong>Seguimiento en línea:</strong> Notificaciones directas a tu WhatsApp con el número de guía de mensajería.</p>
              </div>
            </details>
          </div>
        </div>

        {/* COLUMNA DERECHA: CONFIGURADOR DE COMPRA */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Título, Categoría y Reseñas */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex text-amber-400 text-sm">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs font-black text-slate-800">{product?.rating || 4.9}</span>
              <span className="text-xs text-slate-400 font-medium">({product?.reviewsCount || 120} reseñas verificadas)</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight">
              {product?.title}
            </h1>

            <p className="text-xs text-slate-500 mt-1 uppercase font-bold tracking-wider">
              Categoría: {isShoe ? 'Calzado Deportivo & Urbano' : 'Ropa Streetwear'} • Oficial
            </p>
          </div>

          {/* Tarjeta de Precios con Contador Regresivo */}
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-2.5">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-rose-600">
                ${product?.price?.toFixed(2)}
              </span>
              {product?.comparePrice && (
                <>
                  <span className="text-base text-slate-400 line-through font-medium">
                    ${product.comparePrice.toFixed(2)}
                  </span>
                  <span className="text-xs font-black text-white bg-rose-600 px-2 py-0.5 rounded-md">
                    Ahorras ${(product.comparePrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-rose-800 pt-1 border-t border-rose-200/60">
              <Clock size={14} className="animate-pulse text-rose-600" />
              <span>
                ¡La oferta finaliza en{' '}
                <strong className="font-mono text-rose-950 font-black">
                  {formatTwoDigits(timeLeft.hours)}h {formatTwoDigits(timeLeft.minutes)}m {formatTwoDigits(timeLeft.seconds)}s
                </strong>!
              </span>
            </div>
          </div>

          {/* Selector de Colores */}
          {product?.colors && product.colors.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase text-slate-800">
                  Color Seleccionado: <strong className="text-slate-950">{selectedColor.name}</strong>
                </span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    className={`w-9 h-9 rounded-full transition-all cursor-pointer relative flex items-center justify-center border border-slate-300 ${
                      selectedColor.name === c.name
                        ? 'ring-3 ring-slate-950 ring-offset-2 scale-105'
                        : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {selectedColor.name === c.name && (
                      <Check size={14} className={c.hex === '#f4f4f5' || c.hex === '#f8fafc' ? 'text-black' : 'text-white'} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selector Dinámico de Talla con Enlace a Guía de Tallas */}
          {product?.sizes && product.sizes.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase text-slate-800">
                  Talla Seleccionada: <strong className="text-slate-950">{selectedSize} {isShoe ? 'EUR' : ''}</strong>
                </span>

                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-xs font-extrabold text-slate-800 underline hover:text-black flex items-center gap-1 cursor-pointer"
                >
                  <Ruler size={13} />
                  <span>Guía de Tallas (cm)</span>
                </button>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {product.sizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`py-2.5 text-xs font-black rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-2 border-slate-950 bg-slate-950 text-white shadow-md'
                          : 'border-slate-200 bg-white hover:border-slate-400 text-slate-800'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              {/* Alerta de Escasez */}
              <div className="mt-2.5 flex items-center gap-2 text-[11px] font-bold text-amber-700 bg-amber-50 p-2 rounded-xl border border-amber-200">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                <span>¡Quedan solo 3 unidades en talla {selectedSize}! Alta demanda en las últimas 2 horas.</span>
              </div>
            </div>
          )}

          {/* Cantidad + Acciones de Compra */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              {/* Ajustador de Cantidad */}
              <div className="flex items-center border border-slate-300 rounded-xl bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-200 font-black hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  -
                </button>
                <span className="w-12 text-center font-black text-sm text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-200 font-black hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>

              {/* Botón Añadir a la Bolsa */}
              <button
                type="button"
                onClick={() => onAddToCart(product, selectedSize, selectedColor?.name, quantity)}
                className="flex-1 py-4 bg-slate-950 hover:bg-slate-800 text-white font-extrabold text-sm rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag size={18} />
                <span>Añadir a la Bolsa</span>
              </button>
            </div>

            {/* Botón Principal: Compra Rápida en 1 Clic con Shopify Checkout */}
            <button
              type="button"
              onClick={() => onBuyNowShopify(product, selectedSize, selectedColor?.name, quantity)}
              className="w-full py-4.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm rounded-xl transition shadow-xl shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap size={19} className="fill-white" />
              <span>COMPRAR AHORA (Shopify 1-Click Checkout)</span>
            </button>
          </div>

          {/* Garantías de Pago Encriptado */}
          <div className="pt-4 border-t border-slate-200 text-center space-y-2">
            <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
              Pago 100% Protegido con Encriptación SSL
            </p>
            <div className="flex flex-wrap justify-center items-center gap-2 text-xs font-bold text-slate-600">
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg border border-slate-200">Shop Pay</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg border border-slate-200">Visa / Mastercard</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg border border-slate-200">Apple Pay</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg border border-slate-200">Contra Entrega</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
