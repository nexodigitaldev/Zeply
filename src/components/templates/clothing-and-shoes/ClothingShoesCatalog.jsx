import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, Star, ShoppingBag, Eye, RotateCcw, Flame, Check } from 'lucide-react';

export default function ClothingShoesCatalog({
  products,
  initialCategory = 'all',
  activeCampaign = null,
  onResetCampaign,
  onOpenProductDetail,
  onQuickAddToCart
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [maxPrice, setMaxPrice] = useState(150);
  const [sortBy, setSortBy] = useState('featured');

  // Filtrado reactivo en memoria (100% optimizado y sin latencia de red)
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Filtrar por Campaña si viene de un Banner de Oferta
    if (activeCampaign) {
      result = result.filter((p) => p.campaign === activeCampaign);
    }

    // 2. Filtrar por Categoría principal o subcategoría
    if (selectedCategory !== 'all') {
      result = result.filter(
        (p) => p.category === selectedCategory || p.subCategory === selectedCategory
      );
    }

    // 3. Filtrar por Precio
    result = result.filter((p) => p.price <= maxPrice);

    // 4. Filtrar por Tallas seleccionadas (si hay alguna activa)
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes?.some((s) => selectedSizes.includes(s))
      );
    }

    // 5. Ordenamiento
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      result.sort((a, b) => {
        const discA = a.comparePrice ? a.comparePrice - a.price : 0;
        const discB = b.comparePrice ? b.comparePrice - b.price : 0;
        return discB - discA;
      });
    }

    return result;
  }, [products, activeCampaign, selectedCategory, maxPrice, selectedSizes, sortBy]);

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedSizes([]);
    setMaxPrice(150);
    setSortBy('featured');
    if (onResetCampaign) onResetCampaign();
  };

  const shoeSizes = ['38', '39', '40', '41', '42', '43', '44', '45'];
  const clothSizes = ['S', 'M', 'L', 'XL'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Banner de Campaña de Oferta Activa (Si se hizo clic en un banner de la Home) */}
      {activeCampaign && (
        <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-rose-700 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-black text-lg shrink-0">
              <Flame size={22} className="text-amber-300" />
            </div>
            <div>
              <h4 className="font-black text-base">
                {activeCampaign === '2x1' && '👟 Promoción Activa: 2x1 en Sneakers Urbanos'}
                {activeCampaign === '40off' && '🔥 Promoción Activa: Liquidación -40% en Hoodies y Chaquetas'}
                {activeCampaign === 'envio-gratis' && '📦 Promoción Activa: Arma tu Outfit & Envío Gratis'}
              </h4>
              <p className="text-xs text-rose-100">
                {activeCampaign === '2x1' && 'Añade 2 pares elegibles al carrito y el de menor valor se descontará automáticamente.'}
                {activeCampaign === '40off' && 'Prendas con el mayor descuento de temporada disponible.'}
                {activeCampaign === 'envio-gratis' && 'Lleva 1 calzado + 1 prenda de vestir y recibe flete gratuito.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onResetCampaign}
            className="px-4 py-2 bg-white text-rose-700 font-extrabold text-xs rounded-xl hover:bg-rose-50 shadow-md cursor-pointer shrink-0 transition"
          >
            Ver Todo el Catálogo
          </button>
        </div>
      )}

      {/* Encabezado y Contador */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <nav className="flex text-xs text-slate-400 gap-2 mb-1.5 font-medium">
            <span>Inicio</span>
            <span>/</span>
            <span className="text-slate-900 font-bold">Catálogo Oficial de Ropa y Calzado</span>
          </nav>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Catálogo Completo
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-bold px-3 py-1.5 bg-slate-100 rounded-lg text-slate-700">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'producto' : 'productos'}
          </span>
          {(selectedCategory !== 'all' || selectedSizes.length > 0 || maxPrice < 150 || activeCampaign) && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-bold text-red-600 hover:text-red-700 underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>Limpiar Filtros</span>
            </button>
          )}
        </div>
      </div>

      {/* Layout de 2 Columnas: Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* BARRA LATERAL DE FILTROS */}
        <aside className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 lg:sticky lg:top-24">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Filter size={14} className="text-slate-600" />
              <span>Filtros Específicos</span>
            </h3>
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
              Categoría
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`py-2 px-3 rounded-xl border font-bold text-center cursor-pointer transition ${
                  selectedCategory === 'all'
                    ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-950'
                }`}
              >
                Todos
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('calzado')}
                className={`py-2 px-3 rounded-xl border font-bold text-center cursor-pointer transition ${
                  selectedCategory === 'calzado'
                    ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-950'
                }`}
              >
                👟 Calzado
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('ropa')}
                className={`py-2 px-3 rounded-xl border font-bold text-center cursor-pointer transition col-span-2 ${
                  selectedCategory === 'ropa'
                    ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-950'
                }`}
              >
                👕 Ropa & Streetwear
              </button>
            </div>
          </div>

          {/* Tallas de Calzado (Números) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold uppercase text-slate-700">
                Tallas Calzado (EUR)
              </label>
              <span className="text-[10px] text-slate-400 font-semibold">Números</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {shoeSizes.map((size) => {
                const isActive = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleSize(size)}
                    className={`py-1.5 text-xs font-bold rounded-lg border cursor-pointer transition ${
                      isActive
                        ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-slate-900'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tallas de Ropa (Letras) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold uppercase text-slate-700">
                Tallas Ropa
              </label>
              <span className="text-[10px] text-slate-400 font-semibold">Letras</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {clothSizes.map((size) => {
                const isActive = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleSize(size)}
                    className={`py-1.5 text-xs font-bold rounded-lg border cursor-pointer transition ${
                      isActive
                        ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-slate-900'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slider de Precio */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold uppercase text-slate-700">
                Precio Máximo
              </label>
              <span className="text-xs font-black text-slate-950">
                ${maxPrice}.00
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="150"
              step="5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-slate-950 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>$30</span>
              <span>$90</span>
              <span>$150</span>
            </div>
          </div>
        </aside>

        {/* GRILLA DE PRODUCTOS + TOOLBAR */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Toolbar de Ordenamiento */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 font-semibold">Ordenar por:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-bold text-slate-800 focus:outline-hidden focus:border-slate-950 cursor-pointer"
              >
                <option value="featured">Populares / Más vendidos</option>
                <option value="price-low">Precio: Menor a Mayor</option>
                <option value="price-high">Precio: Mayor a Menor</option>
                <option value="discount">Mayor Descuento</option>
              </select>
            </div>

            {/* Accesos rápidos de campaña */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-slate-400 font-semibold mr-1">Filtro rápido:</span>
              <button
                type="button"
                onClick={() => setSelectedCategory('calzado')}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px] cursor-pointer"
              >
                Solo Calzado
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('ropa')}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px] cursor-pointer"
              >
                Solo Ropa
              </button>
            </div>
          </div>

          {/* Grid de Productos */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Foto con Badges y Overlay */}
                  <div
                    className="relative aspect-4/5 bg-slate-100 overflow-hidden cursor-pointer"
                    onClick={() => onOpenProductDetail(p)}
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Badges Flotantes */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                      <span className="bg-black/85 backdrop-blur-md text-white text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-xs">
                        {p.badge}
                      </span>
                      {p.discount && (
                        <span className="bg-rose-600 text-white text-[10px] font-black uppercase px-1.5 py-0.5 rounded shadow-xs">
                          {p.discount}
                        </span>
                      )}
                    </div>

                    {/* Botón Overlay al Pasar Cursor */}
                    <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenProductDetail(p);
                        }}
                        className="w-full py-2.5 bg-white/95 backdrop-blur-xs text-slate-950 font-bold text-xs rounded-xl shadow-lg hover:bg-slate-950 hover:text-white transition cursor-pointer"
                      >
                        Ver Detalles & Tallas →
                      </button>
                    </div>
                  </div>

                  {/* Información del Producto */}
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                        <span className="uppercase font-bold tracking-wider text-slate-400">
                          {p.category === 'calzado' ? '👟 Calzado' : '👕 Ropa'}
                        </span>
                        <span className="font-extrabold text-amber-500 flex items-center gap-0.5">
                          <Star size={12} className="fill-amber-400 text-amber-400" />
                          <span>{p.rating}</span>
                        </span>
                      </div>

                      <h4
                        onClick={() => onOpenProductDetail(p)}
                        className="font-extrabold text-sm text-slate-900 group-hover:text-slate-950 line-clamp-1 cursor-pointer"
                      >
                        {p.title}
                      </h4>

                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Tallas: {p.sizes?.slice(0, 5).join(', ')}{p.sizes?.length > 5 ? '...' : ''}
                      </p>
                    </div>

                    {/* Precio y Botón Rápido */}
                    <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between">
                      <div>
                        <span className="text-base font-black text-slate-950">
                          ${p.price.toFixed(2)}
                        </span>
                        {p.comparePrice && (
                          <span className="text-xs text-slate-400 line-through ml-1.5 font-medium">
                            ${p.comparePrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onQuickAddToCart(p)}
                        className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-950 hover:text-white flex items-center justify-center transition cursor-pointer"
                        title="Añadir a la bolsa"
                      >
                        <ShoppingBag size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Estado Vacío */
            <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300 p-8 space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <SlidersHorizontal size={24} />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">
                No encontramos productos con estos filtros
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Prueba ampliando el rango de precio o restableciendo las tallas seleccionadas.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-4 py-2 bg-slate-950 text-white text-xs font-bold rounded-xl cursor-pointer hover:bg-slate-800 transition"
              >
                Restablecer todos los filtros
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
