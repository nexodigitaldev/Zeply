import React from 'react';
import { ShoppingBag, Search, Sparkles } from 'lucide-react';

export default function ClothingShoesHeader({
  storeConfig,
  currentTab,
  onSwitchTab,
  onOpenCart,
  cartItemsCount,
  onOpenAdminSimulator
}) {
  const storeName = storeConfig?.storeName || 'TIENDA OFICIAL';
  const logoInitial = storeConfig?.logoInitial || storeName.charAt(0).toUpperCase();
  const tagline = storeConfig?.tagline || 'Calzado & Moda Urbana';
  const logoUrl = storeConfig?.logoUrl;
  const announcementText = storeConfig?.announcementText || '⚡ OFERTAS DE TEMPORADA: Hasta 40% OFF en Calzado y 2x1 en Prendas';

  return (
    <>
      {/* 1. Barra de Anuncios Superior */}
      <div 
        className="text-white text-xs font-semibold py-2 px-4 text-center tracking-wider flex items-center justify-center gap-2 select-none"
        style={{ backgroundColor: '#09090b' }}
      >
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>{announcementText}</span>
      </div>

      {/* 2. Cabecera Principal */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo y Nombre del Cliente (100% dinámico, NUNCA 'Zeply') */}
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => onSwitchTab('home')}
              className="flex items-center gap-3 text-left group cursor-pointer focus:outline-hidden"
            >
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={storeName}
                  className="h-10 w-auto max-w-[150px] object-contain rounded-lg"
                />
              ) : (
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md transition-transform duration-200 group-hover:scale-105"
                  style={{ backgroundColor: 'var(--store-primary, #0f172a)' }}
                >
                  {logoInitial}
                </div>
              )}
              
              <div>
                <span className="font-extrabold text-xl tracking-tight text-slate-900 block leading-tight group-hover:text-slate-800">
                  {storeName}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block -mt-0.5">
                  {tagline}
                </span>
              </div>
            </button>

            {/* Enlaces de Navegación de Escritorio */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
              <button
                type="button"
                onClick={() => onSwitchTab('home')}
                className={`pb-1 transition-colors cursor-pointer ${
                  currentTab === 'home'
                    ? 'text-slate-950 border-b-2 font-bold'
                    : 'hover:text-slate-950'
                }`}
                style={{
                  borderBottomColor: currentTab === 'home' ? 'var(--store-primary, #0f172a)' : 'transparent'
                }}
              >
                Inicio
              </button>

              <button
                type="button"
                onClick={() => onSwitchTab('catalog')}
                className={`pb-1 transition-colors cursor-pointer ${
                  currentTab === 'catalog'
                    ? 'text-slate-950 border-b-2 font-bold'
                    : 'hover:text-slate-950'
                }`}
                style={{
                  borderBottomColor: currentTab === 'catalog' ? 'var(--store-primary, #0f172a)' : 'transparent'
                }}
              >
                Catálogo Completo
              </button>

              <button
                type="button"
                onClick={() => onSwitchTab('catalog', '2x1')}
                className="pb-1 text-rose-600 hover:text-rose-700 transition-colors font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>👟 Zona 2x1</span>
                <span className="text-[10px] bg-rose-100 text-rose-700 px-1.5 py-0.2 rounded font-black">PROMO</span>
              </button>

              <button
                type="button"
                onClick={() => onSwitchTab('catalog', '40off')}
                className="pb-1 text-amber-600 hover:text-amber-700 transition-colors font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>🔥 Liquidación -40%</span>
              </button>
            </nav>
          </div>

          {/* Acciones: Pastillas de Navegación + Carrito */}
          <div className="flex items-center gap-3">
            {/* Selector de vistas rápido */}
            <div className="hidden sm:flex bg-slate-100 p-1 rounded-xl text-xs font-semibold border border-slate-200">
              <button
                type="button"
                onClick={() => onSwitchTab('home')}
                className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
                  currentTab === 'home' ? 'bg-white shadow-xs text-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onSwitchTab('catalog')}
                className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
                  currentTab === 'catalog' ? 'bg-white shadow-xs text-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Catálogo
              </button>
              <button
                type="button"
                onClick={() => onSwitchTab('product')}
                className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
                  currentTab === 'product' ? 'bg-white shadow-xs text-slate-950 font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Producto
              </button>
            </div>

            {/* Botón Carrito de Compras */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-800 transition cursor-pointer"
              title="Ver Bolsa de Compras"
            >
              <ShoppingBag size={20} />
              {cartItemsCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 text-white text-[11px] font-black rounded-full flex items-center justify-center border-2 border-white shadow-xs"
                  style={{ backgroundColor: 'var(--store-primary, #0f172a)' }}
                >
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
