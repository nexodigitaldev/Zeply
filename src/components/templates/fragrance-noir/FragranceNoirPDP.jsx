import React, { useState } from 'react';
import {
  X,
  Star,
  ShoppingBag,
  Zap,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Heart
} from 'lucide-react';
import { formatCurrency, noirCatalogProducts } from './defaultNoirData';

export default function FragranceNoirPDP({
  product,
  onClose,
  onAddToCart,
  onFastBuy,
  onSelectProduct
}) {
  const [selectedSize, setSelectedSize] = useState('100ml');
  const [quantity, setQuantity] = useState(1);
  const [isWishlist, setIsWishlist] = useState(false);
  const [carouselOffset, setCarouselOffset] = useState(0);

  if (!product) return null;

  const sizes = product.sizes || ['50ml', '100ml', '150ml'];
  const suggestedPool = noirCatalogProducts.filter((p) => p.id !== product.id);
  const totalPool = suggestedPool.length;

  // Mostrar 4 sugeridos en carrusel rotatorio
  const visibleSuggested = Array.from({ length: Math.min(4, totalPool) }, (_, idx) => {
    return suggestedPool[(carouselOffset + idx) % totalPool];
  });

  const handleNextSuggested = () => {
    setCarouselOffset((prev) => (prev + 1) % totalPool);
  };

  const handlePrevSuggested = () => {
    setCarouselOffset((prev) => (prev - 1 + totalPool) % totalPool);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-start justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-[#0b0c10] text-white rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden my-auto">

        {/* Botón de cierre */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-all cursor-pointer"
          aria-label="Cerrar detalle"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-5 sm:p-8 lg:p-10 space-y-8">

          {/* ============================================================== */}
          {/* SECCIÓN SUPERIOR: GALERÍA Y CONFIGURADOR                       */}
          {/* ============================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center">

            {/* COLUMNA IZQUIERDA: FOTO DEL PRODUCTO (5 col) */}
            <div className="md:col-span-5 relative">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#f3f2ef] border border-neutral-800 flex items-center justify-center shadow-inner">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover object-center"
                />

                {/* Badge de marca */}
                <span className="absolute top-3.5 left-3.5 text-[10px] uppercase font-mono tracking-widest px-3 py-1 rounded-full bg-black/80 border border-white/15 text-[#d4a853]">
                  {product.brand}
                </span>

                {/* Botón de favoritos */}
                <button
                  onClick={() => setIsWishlist(!isWishlist)}
                  className="absolute top-3.5 right-3.5 p-2 rounded-full bg-black/70 border border-white/15 text-neutral-200 hover:text-red-500 transition-colors"
                >
                  <Heart className={`w-4 h-4 ${isWishlist ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>
            </div>

            {/* COLUMNA DERECHA: COMPRA Y MÉTODOS DE PAGO (7 col) */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#d4a853] uppercase mb-1">
                  {product.brand} • {product.concentration}
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">
                  {product.title}
                </h2>

                {/* Calificación */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center text-[#eab308]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current stroke-none" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-neutral-300">
                    {product.rating}
                  </span>
                  <span className="text-xs text-neutral-400">
                    ({product.reviewsCount} opiniones verificadas)
                  </span>
                </div>
              </div>

              {/* Precio */}
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {formatCurrency(product.price)}
                </span>
                {product.comparePrice && (
                  <span className="text-sm text-neutral-500 line-through">
                    {formatCurrency(product.comparePrice)}
                  </span>
                )}
                <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2.5 py-0.5 rounded-full">
                  Envío Gratis
                </span>
              </div>

              {/* Selector de Tamaño */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-300">
                  <span className="font-semibold">Tamaño:</span>
                  <span className="text-[#d4a853] font-mono">{selectedSize}</span>
                </div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                        selectedSize === sz
                          ? 'bg-[#c69238] border-[#c69238] text-neutral-950 font-bold shadow-md shadow-[#c69238]/20'
                          : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-neutral-500'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Urgencia de Stock */}
              <div className="inline-flex items-center gap-2 text-xs text-amber-200 bg-amber-950/40 border border-amber-800/60 px-3.5 py-2 rounded-xl">
                <Sparkles className="w-3.5 h-3.5 text-[#d4a853] shrink-0" />
                <span>¡Quedan solo 3 unidades en stock! Alta demanda hoy.</span>
              </div>

              {/* Botones de Acción */}
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => onFastBuy?.(product, quantity, selectedSize)}
                  className="w-full py-3.5 px-5 rounded-full font-bold text-[11px] sm:text-sm text-neutral-950 flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-[#c69238]/25 cursor-pointer whitespace-nowrap"
                  style={{
                    background: 'linear-gradient(135deg, #e8be74 0%, #c69238 60%, #9e7225 100%)'
                  }}
                >
                  <Zap className="w-4 h-4 fill-current shrink-0" />
                  <span className="truncate">COMPRAR AHORA (PAGO SEGURO 1-CLIC)</span>
                </button>

                <button
                  onClick={() => onAddToCart?.(product, quantity, selectedSize)}
                  className="w-full py-3 px-6 rounded-full font-semibold text-xs sm:text-sm text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Añadir al Carrito</span>
                </button>
              </div>

              {/* Logos Originales de Pago sobre fondo blanco limpio */}
              <div className="pt-2 flex flex-col items-center">
                <p className="text-[10px] text-neutral-400 uppercase tracking-widest text-center font-mono mb-2">
                  PAGO 100% PROTEGIDO
                </p>
                <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 bg-white rounded-xl px-5 py-2.5 shadow-md border border-neutral-200">
                  <img src="/assets/payments/nequi.png" alt="Nequi" className="h-[19px] sm:h-[21px] w-auto object-contain" />
                  <img src="/assets/payments/bre-b.png" alt="Bre-B" className="h-[19px] sm:h-[21px] w-auto object-contain" />
                  <img src="/assets/payments/mastercard.png" alt="Mastercard" className="h-[20px] sm:h-[22px] w-auto object-contain" />
                  <img src="/assets/payments/visa.png" alt="Visa" className="h-[16px] sm:h-[18px] w-auto object-contain" />
                </div>
              </div>

            </div>
          </div>

          {/* ============================================================== */}
          {/* PIRÁMIDE OLFATIVA                                              */}
          {/* ============================================================== */}
          {product.notes && (
            <div className="border-t border-neutral-800/80 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#d4a853] font-mono mb-3">
                Pirámide Olfativa & Notas
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800">
                  <p className="text-[10px] uppercase font-bold text-neutral-400">Salida (Top)</p>
                  <p className="text-xs text-neutral-200 mt-1 leading-relaxed">{product.notes.top}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800">
                  <p className="text-[10px] uppercase font-bold text-neutral-400">Corazón (Heart)</p>
                  <p className="text-xs text-neutral-200 mt-1 leading-relaxed">{product.notes.heart}</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800">
                  <p className="text-[10px] uppercase font-bold text-neutral-400">Fondo (Base)</p>
                  <p className="text-xs text-neutral-200 mt-1 leading-relaxed">{product.notes.base}</p>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* CARRUSEL DE PRODUCTOS SUGERIDOS (4 EN PC, 2 EN MÓVIL)          */}
          {/* ============================================================== */}
          <div className="border-t border-neutral-800/80 pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="space-y-0.5">
                <h3 className="text-sm sm:text-base font-serif font-bold text-white">
                  También te podría gustar
                </h3>
                <p className="text-[11px] text-neutral-400">
                  Fragancias recomendadas que complementan tu estilo
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevSuggested}
                  className="w-8 h-8 rounded-full border border-neutral-700 bg-neutral-900 text-neutral-300 hover:text-white hover:border-[#c69238] flex items-center justify-center transition-all"
                  aria-label="Anterior sugerido"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextSuggested}
                  className="w-8 h-8 rounded-full border border-neutral-700 bg-neutral-900 text-neutral-300 hover:text-white hover:border-[#c69238] flex items-center justify-center transition-all"
                  aria-label="Siguiente sugerido"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {visibleSuggested.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectProduct?.(item)}
                  className="group bg-neutral-900/80 rounded-xl border border-neutral-800 p-3 flex flex-col justify-between hover:border-[#c69238]/60 transition-all cursor-pointer"
                >
                  <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#f3f2ef] mb-2.5">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] text-neutral-400 uppercase tracking-wider">{item.brand}</p>
                    <h4 className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#d4a853] transition-colors truncate">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm font-bold text-[#e2b467] mt-1">
                      {formatCurrency(item.price)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
