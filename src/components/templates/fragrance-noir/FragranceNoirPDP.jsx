import React, { useState } from 'react';
import {
  X,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  ShoppingBag,
  Zap,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle
} from 'lucide-react';
import { formatCurrency, noirBestSellers } from './defaultNoirData';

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
  const [carouselIndex, setCarouselIndex] = useState(0);

  if (!product) return null;

  const sizes = product.sizes || ['50ml', '100ml', '150ml'];
  const suggestedProducts = noirBestSellers.filter((p) => p.id !== product.id);

  const handleNextSuggested = () => {
    setCarouselIndex((prev) => (prev + 1) % suggestedProducts.length);
  };

  const handlePrevSuggested = () => {
    setCarouselIndex((prev) => (prev - 1 + suggestedProducts.length) % suggestedProducts.length);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-[#0b0c10] text-white rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden my-6">
        
        {/* Botón de cierre */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-all cursor-pointer"
          aria-label="Cerrar detalle"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-4 sm:p-8 space-y-8">
          
          {/* ============================================================== */}
          {/* SECCIÓN SUPERIOR: GALERÍA Y DETALLES PRINCIPALES               */}
          {/* ============================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center">
            
            {/* COLUMNA IZQUIERDA: IMAGEN CON EFECTO DE RESPLANDOR (5 col) */}
            <div className="md:col-span-5 relative">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-neutral-900 to-neutral-950 border border-neutral-800 flex items-center justify-center p-6 shadow-inner">
                {/* Halo de luz ambiental */}
                <div className="absolute inset-0 bg-radial from-[#c69238]/15 via-transparent to-transparent pointer-events-none" />

                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]"
                />

                {/* Badge de concentración */}
                <span className="absolute top-4 left-4 text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 rounded-full bg-black/70 border border-white/10 text-[#d4a853]">
                  {product.brand}
                </span>

                {/* Botón de favoritos */}
                <button
                  onClick={() => setIsWishlist(!isWishlist)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 border border-white/10 text-neutral-300 hover:text-red-500 transition-colors"
                >
                  <Heart className={`w-4 h-4 ${isWishlist ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>
            </div>

            {/* COLUMNA DERECHA: CONFIGURADOR Y COMPRA (7 col) */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#d4a853] uppercase mb-1">
                  {product.brand} • {product.concentration}
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">
                  {product.title}
                </h2>

                {/* Calificación y reseñas */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center text-[#eab308]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current stroke-none" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-neutral-300">
                    {product.rating}
                  </span>
                  <span className="text-xs text-neutral-500">
                    ({product.reviewsCount} opiniones verificadas)
                  </span>
                </div>
              </div>

              {/* Precio */}
              <div className="flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {formatCurrency(product.price)}
                </span>
                {product.comparePrice && (
                  <span className="text-sm text-neutral-500 line-through">
                    {formatCurrency(product.comparePrice)}
                  </span>
                )}
                <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2 py-0.5 rounded-full">
                  Envío Gratis
                </span>
              </div>

              {/* Selector de Tamaño */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-300">
                  <span className="font-semibold">Tamaño:</span>
                  <span className="text-neutral-400 font-mono">{selectedSize}</span>
                </div>
                <div className="flex items-center gap-2">
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-[#c69238] text-neutral-950 font-bold shadow-md shadow-[#c69238]/20'
                          : 'bg-neutral-900 border border-neutral-700 text-neutral-300 hover:border-neutral-500'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stock Urgencia */}
              <div className="inline-flex items-center gap-2 text-xs text-amber-300/90 bg-amber-950/40 border border-amber-800/60 px-3 py-1.5 rounded-lg">
                <Sparkles className="w-3.5 h-3.5 text-[#d4a853]" />
                <span>¡Quedan solo 3 unidades en stock! Alta demanda.</span>
              </div>

              {/* Botones de Acción */}
              <div className="space-y-2.5 pt-1">
                {/* Botón Rápido 1-Clic en una sola línea */}
                <button
                  onClick={() => onFastBuy?.(product, quantity, selectedSize)}
                  className="w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm text-neutral-950 flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-[#c69238]/25 cursor-pointer whitespace-nowrap"
                  style={{
                    background: 'linear-gradient(135deg, #e8be74 0%, #c69238 60%, #9e7225 100%)'
                  }}
                >
                  <Zap className="w-4 h-4 fill-current shrink-0" />
                  <span className="truncate">COMPRAR AHORA (PAGO SEGURO 1-CLIC)</span>
                </button>

                {/* Botón Agregar al Carrito */}
                <button
                  onClick={() => onAddToCart?.(product, quantity, selectedSize)}
                  className="w-full py-3 px-6 rounded-full font-semibold text-xs sm:text-sm text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Añadir al Carrito</span>
                </button>
              </div>

              {/* Métodos de Pago con fondo blanco limpio para resaltar */}
              <div className="pt-2">
                <p className="text-[10px] text-neutral-400 uppercase tracking-widest text-center font-mono mb-2">
                  PAGO 100% PROTEGIDO & CIFRADO
                </p>
                <div className="flex items-center justify-center gap-2 bg-white rounded-xl p-2 shadow-sm border border-neutral-200">
                  <span className="text-[11px] font-bold text-[#6700D4] tracking-tight">NEQUI</span>
                  <span className="h-3.5 w-[1px] bg-neutral-300" />
                  <span className="text-[11px] font-bold text-[#00AA55] tracking-tight">Bre-B</span>
                  <span className="h-3.5 w-[1px] bg-neutral-300" />
                  <span className="text-[11px] font-bold text-[#EB001B] tracking-tight">Mastercard</span>
                  <span className="h-3.5 w-[1px] bg-neutral-300" />
                  <span className="text-[11px] font-bold text-[#1A1F71] tracking-tight">VISA</span>
                </div>
              </div>

            </div>
          </div>

          {/* ============================================================== */}
          {/* SECCIÓN INTERMEDIA: PIRÁMIDE OLFATIVA                          */}
          {/* ============================================================== */}
          {product.notes && (
            <div className="border-t border-neutral-800/80 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#d4a853] font-mono mb-3">
                Pirámide Olfativa & Notas
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <p className="text-[10px] uppercase font-bold text-neutral-400">Salida (Top)</p>
                  <p className="text-xs text-neutral-200 mt-1">{product.notes.top}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <p className="text-[10px] uppercase font-bold text-neutral-400">Corazón (Heart)</p>
                  <p className="text-xs text-neutral-200 mt-1">{product.notes.heart}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                  <p className="text-[10px] uppercase font-bold text-neutral-400">Fondo (Base)</p>
                  <p className="text-xs text-neutral-200 mt-1">{product.notes.base}</p>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SECCIÓN INFERIOR: CARRUSEL DE PRODUCTOS SUGERIDOS              */}
          {/* (4 en PC, 2 en Móvil con navegación fluida)                    */}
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

              {/* Botones de navegación del carrusel */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrevSuggested}
                  className="w-7 h-7 rounded-full border border-neutral-700 bg-neutral-900 text-neutral-300 hover:text-white hover:border-[#c69238] flex items-center justify-center transition-all"
                  aria-label="Anterior sugerido"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextSuggested}
                  className="w-7 h-7 rounded-full border border-neutral-700 bg-neutral-900 text-neutral-300 hover:text-white hover:border-[#c69238] flex items-center justify-center transition-all"
                  aria-label="Siguiente sugerido"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Grid carrusel: 2 en móvil, 4 en PC */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {suggestedProducts.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectProduct?.(item)}
                  className="group bg-neutral-900/80 rounded-xl border border-neutral-800 p-2.5 sm:p-3 flex flex-col justify-between hover:border-[#c69238]/50 transition-all cursor-pointer"
                >
                  <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-black/40 p-2 mb-2">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain filter contrast-105 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] text-neutral-400 uppercase tracking-wider">{item.brand}</p>
                    <h4 className="text-xs font-semibold text-white group-hover:text-[#d4a853] transition-colors truncate">
                      {item.title}
                    </h4>
                    <p className="text-xs font-bold text-white mt-1">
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
