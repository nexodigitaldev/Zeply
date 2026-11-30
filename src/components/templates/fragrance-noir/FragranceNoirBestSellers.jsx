import React, { useState } from 'react';
import { Star, Heart, ShoppingBag, Eye, ArrowRight, Check } from 'lucide-react';
import { noirBestSellers, formatCurrency } from './defaultNoirData';

export default function FragranceNoirBestSellers({
  onAddToCart,
  onOpenQuickView,
  onViewAll
}) {
  const [wishlist, setWishlist] = useState({});
  const [addedAnimation, setAddedAnimation] = useState({});

  const toggleWishlist = (id, e) => {
    e.stopPropagation();
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAdd = (product, e) => {
    e.stopPropagation();
    onAddToCart?.(product);
    setAddedAnimation((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedAnimation((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const getBadgeStyle = (type) => {
    switch (type) {
      case 'red':
        return 'bg-[#dc2626] text-white';
      case 'cyan':
        return 'bg-[#0284c7] text-white';
      case 'gold':
      default:
        return 'bg-neutral-900 text-white border border-neutral-700';
    }
  };

  return (
    <section id="catalogo" className="py-16 sm:py-20 bg-[#fbfbfd]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabecera de la sección */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-5 bg-[#c69238]" />
              <span className="text-xs font-bold tracking-[0.2em] text-[#c69238] uppercase">
                LOS MÁS VENDIDOS
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-neutral-900 tracking-tight">
              Fragancias que marcan la diferencia
            </h2>
          </div>

          <button
            onClick={onViewAll}
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-neutral-800 hover:text-[#c69238] transition-colors self-start md:self-auto cursor-pointer"
          >
            <span>Ver todos</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Grid de productos: 2 columnas en móvil, 4 columnas en desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {noirBestSellers.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenQuickView?.(item)}
              className="group bg-white rounded-2xl border border-neutral-200/80 p-3 sm:p-4 flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:border-neutral-300 relative cursor-pointer"
            >
              <div>
                {/* Header de la tarjeta: Badge y Wishlist */}
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <span
                    className={`text-[9px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${getBadgeStyle(
                      item.badgeType
                    )}`}
                  >
                    {item.badge}
                  </span>

                  <button
                    onClick={(e) => toggleWishlist(item.id, e)}
                    className="p-1.5 rounded-full text-neutral-400 hover:text-red-500 hover:bg-neutral-50 transition-colors"
                    aria-label="Guardar en favoritos"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        wishlist[item.id]
                          ? 'fill-red-500 text-red-500'
                          : 'stroke-current'
                      }`}
                    />
                  </button>
                </div>

                {/* Imagen del perfume con efecto zoom */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-gradient-to-b from-neutral-50 to-neutral-100 flex items-center justify-center p-2 mb-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-contain filter contrast-[1.05] transition-transform duration-500 ease-out group-hover:scale-108"
                    loading="lazy"
                  />

                  {/* Botón flotante para vista rápida */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 bg-white/95 text-neutral-900 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                      <Eye className="w-3.5 h-3.5" />
                      Vista Rápida
                    </span>
                  </div>
                </div>

                {/* Título y Marca */}
                <div className="text-center space-y-1 mb-2">
                  <p className="text-[11px] text-neutral-600 font-medium tracking-wider uppercase">
                    {item.brand}
                  </p>
                  <h3 className="font-serif font-bold text-sm sm:text-base text-neutral-900 group-hover:text-[#c69238] transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                </div>

                {/* Calificación por estrellas */}
                <div className="flex items-center justify-center gap-1 mb-2.5">
                  <div className="flex items-center text-[#eab308]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 fill-current stroke-none"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-neutral-700 font-bold ml-1">
                    {item.rating}
                  </span>
                  <span className="text-[10px] text-neutral-400">
                    ({item.reviewsCount})
                  </span>
                </div>

                {/* Precio */}
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="text-sm sm:text-base font-bold text-neutral-900">
                    {formatCurrency(item.price)}
                  </span>
                  {item.comparePrice && (
                    <span className="text-xs text-neutral-400 line-through">
                      {formatCurrency(item.comparePrice)}
                    </span>
                  )}
                </div>
              </div>

              {/* Botón Agregar al Carrito */}
              <button
                onClick={(e) => handleAdd(item, e)}
                className={`w-full py-2.5 px-3 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 cursor-pointer ${
                  addedAnimation[item.id]
                    ? 'bg-emerald-600 text-white'
                    : 'bg-neutral-900 hover:bg-neutral-800 text-white shadow-sm'
                }`}
              >
                {addedAnimation[item.id] ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>¡Agregado!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Agregar al carrito</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
