import React, { useState, useMemo, useEffect } from 'react';
import {
  SlidersHorizontal,
  X,
  ArrowLeft,
  Star,
  Heart,
  ShoppingBag,
  Eye,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import FragranceNoirHero from './FragranceNoirHero';
import { formatCurrency } from './defaultNoirData';

const ITEMS_PER_PAGE = 12;

export default function FragranceNoirCategoryView({
  products = [],
  categories = [],
  activeCategoryId = 'all',
  searchQuery = '',
  currency = 'COP',
  heroConfig,
  offerProductIds = [],
  onSelectCategory,
  onClearSearch,
  onBackHome,
  onAddToCart,
  onOpenQuickView,
  onClearAll
}) {
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [wishlist, setWishlist] = useState({});
  const [addedAnimation, setAddedAnimation] = useState({});

  // Resetear página al cambiar categoría o filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategoryId, searchQuery, selectedBrand, selectedSize, priceRange, onlyOffers, sortBy]);

  useEffect(() => {
    setOnlyOffers(activeCategoryId === 'ofertas');
  }, [activeCategoryId]);

  const currentCatObj = categories.find((c) => c.id === activeCategoryId);

  const pageHeading = searchQuery
    ? `Resultados para "${searchQuery}"`
    : currentCatObj?.title || (activeCategoryId === 'ofertas' ? 'Ofertas Exclusivas' : 'Catálogo Completo');

  const pageDescription = searchQuery
    ? `Explora las fragancias que coinciden con tu búsqueda.`
    : currentCatObj?.description || 'Selección completa de fragancias originales con envío a todo el país.';

  // Extraer marcas y tamaños disponibles dinámicamente
  const availableBrands = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.brand).filter(Boolean))).sort();
  }, [products]);

  const availableSizes = useMemo(() => {
    const sizeSet = new Set();
    products.forEach((p) => (p.sizes || []).forEach((s) => sizeSet.add(s)));
    return Array.from(sizeSet);
  }, [products]);

  // Filtrado inteligente completo
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      // 1. Categoría o Sección Ofertas
      if (activeCategoryId && activeCategoryId !== 'all') {
        if (activeCategoryId === 'ofertas') {
          const isOffer =
            offerProductIds.includes(item.id) ||
            (item.comparePrice && item.comparePrice > item.price) ||
            item.categories?.includes('ofertas') ||
            item.category === 'ofertas';
          if (!isOffer) return false;
        } else {
          const inCat =
            item.category === activeCategoryId ||
            (Array.isArray(item.categories) && item.categories.includes(activeCategoryId));
          if (!inCat) return false;
        }
      }

      // 2. Búsqueda global (título, marca, concentración, notas olfativas)
      if (q) {
        const haystack = [
          item.title,
          item.brand,
          item.concentration,
          item.category,
          item.description,
          item.notes?.top,
          item.notes?.heart,
          item.notes?.base
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      // 3. Marca
      if (selectedBrand !== 'all' && item.brand !== selectedBrand) return false;

      // 4. Tamaño
      if (selectedSize !== 'all' && !(item.sizes || []).includes(selectedSize)) return false;

      // 5. Precio
      if (priceRange === 'under250' && item.price >= 250000) return false;
      if (priceRange === '250to350' && (item.price < 250000 || item.price > 350000)) return false;
      if (priceRange === 'over350' && item.price <= 350000) return false;

      // 6. Solo ofertas
      if (onlyOffers && !(item.comparePrice > item.price || offerProductIds.includes(item.id) || item.categories?.includes('ofertas'))) {
        return false;
      }

      return true;
    });

    // Ordenamiento
    const sorted = [...list];
    if (sortBy === 'price_asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') sorted.sort((a, b) => (b.rating || 5) - (a.rating || 5));
    return sorted;
  }, [products, activeCategoryId, searchQuery, selectedBrand, selectedSize, priceRange, onlyOffers, sortBy, offerProductIds]);

  // Paginación estricta cada 12 perfumes
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (nextPage) => {
    setCurrentPage(nextPage);
    document.getElementById('category-results-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetSideFilters = () => {
    setSelectedBrand('all');
    setSelectedSize('all');
    setPriceRange('all');
    setOnlyOffers(activeCategoryId === 'ofertas');
    setSortBy('featured');
    onClearSearch?.();
  };

  const handleAdd = (item, e) => {
    e.stopPropagation();
    onAddToCart?.(item, 1, item.sizes?.[0] || '100ml');
    setAddedAnimation((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => setAddedAnimation((prev) => ({ ...prev, [item.id]: false })), 1400);
  };

  const getBadgeStyle = (type) => {
    if (type === 'red') return 'bg-[#dc2626] text-white';
    if (type === 'cyan') return 'bg-[#0284c7] text-white';
    return 'bg-neutral-900 text-white';
  };

  const renderSidebarContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <div className="flex items-center gap-2 font-serif font-bold text-neutral-900 text-base">
          <SlidersHorizontal className="w-4 h-4 text-[#c69238]" />
          <span>Filtros Inteligentes</span>
        </div>
        <button
          onClick={resetSideFilters}
          className="text-xs font-medium text-neutral-500 hover:text-neutral-900 flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Limpiar</span>
        </button>
      </div>

      {/* Categorías */}
      <div className="space-y-2">
        <h4 className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
          Categoría
        </h4>
        <div className="flex flex-col gap-1">
          <button
            onClick={() => onSelectCategory?.('all')}
            className={`text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              activeCategoryId === 'all'
                ? 'bg-neutral-950 text-white font-semibold'
                : 'text-neutral-700 hover:bg-neutral-200/60'
            }`}
          >
            Todo el Catálogo
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory?.(cat.id)}
              className={`text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between cursor-pointer ${
                activeCategoryId === cat.id
                  ? 'bg-neutral-950 text-[#e2b467] font-semibold'
                  : 'text-neutral-700 hover:bg-neutral-200/60'
              }`}
            >
              <span>{cat.title}</span>
              {activeCategoryId === cat.id && <Sparkles className="w-3 h-3" />}
            </button>
          ))}
        </div>
      </div>

      {/* Marcas */}
      <div className="space-y-2 border-t border-neutral-200 pt-4">
        <h4 className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
          Marca
        </h4>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelectedBrand('all')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
              selectedBrand === 'all'
                ? 'bg-neutral-900 border-neutral-900 text-white'
                : 'bg-white border-neutral-300 text-neutral-700 hover:border-neutral-500'
            }`}
          >
            Todas
          </button>
          {availableBrands.map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                selectedBrand === brand
                  ? 'bg-neutral-900 border-neutral-900 text-[#e2b467]'
                  : 'bg-white border-neutral-300 text-neutral-700 hover:border-neutral-500'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Rango de Precio */}
      <div className="space-y-2 border-t border-neutral-200 pt-4">
        <h4 className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
          Precio
        </h4>
        <div className="flex flex-col gap-1.5">
          {[
            { id: 'all', label: 'Cualquier precio' },
            { id: 'under250', label: 'Hasta $250.000' },
            { id: '250to350', label: '$250.000 – $350.000' },
            { id: 'over350', label: 'Más de $350.000' }
          ].map((rng) => (
            <button
              key={rng.id}
              onClick={() => setPriceRange(rng.id)}
              className={`text-left px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                priceRange === rng.id
                  ? 'bg-[#c69238]/20 text-neutral-950 font-semibold border border-[#c69238]/60'
                  : 'text-neutral-700 hover:bg-neutral-200/50'
              }`}
            >
              {rng.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tamaños */}
      {availableSizes.length > 0 && (
        <div className="space-y-2 border-t border-neutral-200 pt-4">
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">
            Tamaño / Mililitros
          </h4>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSelectedSize('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
                selectedSize === 'all'
                  ? 'bg-neutral-900 text-white border-neutral-900'
                  : 'bg-white text-neutral-700 border-neutral-300'
              }`}
            >
              Todos
            </button>
            {availableSizes.map((sz) => (
              <button
                key={sz}
                onClick={() => setSelectedSize(sz)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
                  selectedSize === sz
                    ? 'bg-neutral-900 text-[#e2b467] border-neutral-900'
                    : 'bg-white text-neutral-700 border-neutral-300'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Toggle Ofertas */}
      <div className="border-t border-neutral-200 pt-4">
        <label className="flex items-center justify-between text-xs font-semibold text-neutral-800 cursor-pointer">
          <span>Solo Ofertas y Descuentos</span>
          <input
            type="checkbox"
            checked={onlyOffers}
            onChange={(e) => setOnlyOffers(e.target.checked)}
            className="w-4 h-4 accent-[#c69238] cursor-pointer"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="bg-[#faf7f2] min-h-screen">
      {/* MISMO BANNER PORTADA CINEMATOGRÁFICO CON HUMO Y PARALLAX */}
      <FragranceNoirHero
        heroConfig={heroConfig}
        categoryBannerOverlay={{
          tag: currentCatObj?.tag || 'CATÁLOGO OFICIAL',
          title: pageHeading,
          subtitle: pageDescription
        }}
        onExploreClick={() => {
          document.getElementById('category-results-anchor')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* BARRA DE NAVEGACIÓN Y CABECERA DE CATEGORÍA */}
      <div id="category-results-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
          <div className="space-y-1">
            <button
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-[#9e7225] transition-colors cursor-pointer mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver al Inicio</span>
            </button>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900">
              {pageHeading}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600">
              {filteredProducts.length} fragancias disponibles • Página {currentPage} de {totalPages}
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Botón filtro móvil */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-950 text-white text-xs font-semibold cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#c69238]" />
              <span>Filtros</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-neutral-300 text-xs font-medium text-neutral-800 px-3.5 py-2 rounded-full focus:outline-none focus:border-[#c69238] cursor-pointer"
            >
              <option value="featured">Ordenar: Destacados</option>
              <option value="price_asc">Menor a Mayor Precio</option>
              <option value="price_desc">Mayor a Menor Precio</option>
              <option value="rating">Mejor Valorados</option>
            </select>
          </div>
        </div>

        {/* LAYOUT SIDEBAR IZQUIERDO + GRID 12 PERFUMES POR PÁGINA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">

          {/* Sidebar Izquierdo Desktop */}
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-2xl border border-neutral-200/90 p-5 sticky top-24 shadow-sm">
            {renderSidebarContent()}
          </aside>

          {/* Grid de Productos */}
          <div className="lg:col-span-9 space-y-8">
            {paginatedProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center space-y-3">
                <p className="text-lg font-serif font-bold text-neutral-900">
                  No encontramos fragancias con estos filtros
                </p>
                <p className="text-xs sm:text-sm text-neutral-500">
                  Prueba ampliando tu búsqueda o seleccionando otra categoría.
                </p>
                <button
                  onClick={() => {
                    resetSideFilters();
                    onClearAll?.();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-950 text-white text-xs font-semibold cursor-pointer"
                >
                  Ver todo el catálogo
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
                {paginatedProducts.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onOpenQuickView?.(item)}
                    className="group bg-white rounded-2xl border border-neutral-200/80 p-3.5 sm:p-4 flex flex-col justify-between hover:shadow-xl transition-all duration-300 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${getBadgeStyle(item.badgeType)}`}>
                          {item.badge || 'Original'}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setWishlist((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                          }}
                          className="p-1.5 rounded-full text-neutral-400 hover:text-red-500"
                          aria-label="Favorito"
                        >
                          <Heart className={`w-4 h-4 ${wishlist[item.id] ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                      </div>

                      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#f3f2ef] mb-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="hidden sm:flex absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center pointer-events-none">
                          <span className="inline-flex items-center gap-1.5 bg-white/95 text-neutral-900 text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                            <Eye className="w-3.5 h-3.5" />
                            <span>Ver Detalle</span>
                          </span>
                        </div>
                      </div>

                      <div className="text-center space-y-1 mb-2">
                        <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">{item.brand}</p>
                        <h3 className="font-serif font-bold text-sm sm:text-base text-neutral-900 line-clamp-1 group-hover:text-[#9e7225]">
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-center gap-1 mb-2">
                        <div className="flex text-[#eab308]">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className="w-3 h-3 fill-current stroke-none" />
                          ))}
                        </div>
                        <span className="text-[11px] text-neutral-600">({item.reviewsCount})</span>
                      </div>

                      <div className="flex items-center justify-center gap-2 mb-3.5">
                        <span className="text-sm sm:text-base font-bold text-neutral-900">
                          {formatCurrency(item.price, currency)}
                        </span>
                        {item.comparePrice && (
                          <span className="text-xs text-neutral-400 line-through">
                            {formatCurrency(item.comparePrice, currency)}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={(e) => handleAdd(item, e)}
                      className={`w-full py-2.5 px-3 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        addedAnimation[item.id]
                          ? 'bg-emerald-600 text-white'
                          : 'bg-neutral-950 hover:bg-neutral-800 text-white'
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
            )}

            {/* PAGINACIÓN CADA 12 PERFUMES */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                <button
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="w-9 h-9 rounded-full border border-neutral-300 bg-white flex items-center justify-center text-neutral-700 disabled:opacity-40 cursor-pointer hover:border-neutral-900"
                  aria-label="Página anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      page === currentPage
                        ? 'bg-neutral-950 text-[#e2b467] shadow-md'
                        : 'bg-white border border-neutral-300 text-neutral-700 hover:border-neutral-900'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="w-9 h-9 rounded-full border border-neutral-300 bg-white flex items-center justify-center text-neutral-700 disabled:opacity-40 cursor-pointer hover:border-neutral-900"
                  aria-label="Página siguiente"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* DRAWER DE FILTROS PARA MÓVIL */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div onClick={() => setIsMobileFilterOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-5 shadow-2xl">
            <div className="flex justify-end mb-2">
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1.5 rounded-full bg-neutral-100 text-neutral-800"
                aria-label="Cerrar filtros"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderSidebarContent()}
          </div>
        </div>
      )}
    </div>
  );
}
