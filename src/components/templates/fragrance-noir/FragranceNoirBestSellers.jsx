import React, { useState } from 'react';
import { Star, Heart, ShoppingBag, Eye, ArrowRight, Check } from 'lucide-react';
import { noirBestSellers, formatCurrency } from './defaultNoirData';

export default function FragranceNoirBestSellers({
  products = noirBestSellers,
  isExpanded = false,
  activeFilterLabel = null,
  onClearFilters,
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
        return 'bg-neutral-900 text-white';
    }
  };

  return (
    <section id="catalogo" className="py-12 sm:py-16 bg-[#faf7f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Cabecera centrada con Ver todos a la derecha */}
        <div className="relative flex flex-col items-center text-center mb-10 sm:mb-12 gap-2">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 bg-[#c69238]/60" />
            <span className="text-[11px] font-bold tracking-[0.22em] text-[#9e7225] uppercase">
              LOS MÁS VENDIDOS
            </span>
            <span className="h-[1px] w-10 bg-[#c69238]/60" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-neutral-900 tracking-tight">
            Fragancias que marcan la diferencia
          </h2>

          <div className="md:absolute md:right-0 md:bottom-1 flex items-center gap-3 mt-1 md:mt-0">
            {activeFilterLabel && (
              <button
                onClick={onClearFilters}
                className="text-xs font-medium px-3 py-1 rounded-full bg-neutral-200/80 hover:bg-neutral-300 text-neutral-800 transition-colors cursor-pointer"
              >
                Filtro: {activeFilterLabel} ✕
              </button>
            )}
            <button
              onClick={onViewAll}
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-neutral-800 hover:text-[#c69238] transition-colors cursor-pointer"
            >
              <span>{isExpanded ? 'Ver destacados' : 'Ver todos'}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Grid 2x2 móvil, 4 columnas desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {(products.length > 0 ? products : noirBestSellers).map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenQuickView?.(item)}
              className="group bg-[#f4f2ee] rounded-2xl border border-neutral-200/80 p-3.5 sm:p-5 flex flex-col justify-between hover:shadow-xl hover:bg-white transition-all duration-300 relative cursor-pointer"
            >
              <div>
                {/* Badge & Wishlist */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide ${getBadgeStyle(
                      item.badgeType
                    )}`}
                  >
                    {item.badge}
                  </span>

                  <button
                    onClick={(e) => toggleWishlist(item.id, e)}
                    className="p-1.5 rounded-full text-neutral-400 hover:text-red-500 hover:bg-white transition-colors"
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

                {/* Imagen limpia de estudio */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#f3f2ef] flex items-center justify-center mb-3.5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="hidden sm:flex absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 bg-white/95 text-neutral-900 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                      <Eye className="w-3.5 h-3.5" />
                      Ver Producto
                    </span>
                  </div>
                </div>

                {/* Título */}
                <div className="text-center space-y-1 mb-2">
                  <h3 className="font-serif font-bold text-sm sm:text-base text-neutral-900 group-hover:text-[#9e7225] transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                </div>

                {/* Estrellas y Reseñas */}
                <div className="flex items-center justify-center gap-1 mb-2">
                  <div className="flex items-center text-[#eab308]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 fill-current stroke-none"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-neutral-700 font-semibold ml-1">
                    ({item.reviewsCount})
                  </span>
                </div>

                {/* Precio */}
                <div className="flex items-center justify-center gap-2 mb-4">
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
                    : 'bg-neutral-950 hover:bg-neutral-800 text-white shadow-sm'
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
