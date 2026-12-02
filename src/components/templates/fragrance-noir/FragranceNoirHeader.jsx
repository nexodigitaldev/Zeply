import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, ShoppingBag, User, ChevronDown, Menu, X, Sparkles, ArrowRight } from 'lucide-react';
import { formatCurrency } from './defaultNoirData';

export default function FragranceNoirHeader({
  storeName = 'Fragrance Lux',
  cartCount = 0,
  onOpenCart,
  onSearchChange,
  onSearchSubmit,
  searchTerm = '',
  products = [],
  menuCategories = [],
  currency = 'COP',
  currentUser = null,
  onOpenAccount,
  onGoHome,
  onSelectCategory,
  onGoBrands,
  onSelectProduct
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPerfumeDropdownOpen, setIsPerfumeDropdownOpen] = useState(false);
  const [showLiveResults, setShowLiveResults] = useState(false);
  const searchBoxRef = useRef(null);

  // Filtrado predictivo instantáneo del buscador
  const liveMatches = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((item) => {
        const text = [
          item.title,
          item.brand,
          item.concentration,
          item.category,
          item.notes?.top,
          item.notes?.heart,
          item.notes?.base
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return text.includes(q);
      })
      .slice(0, 6);
  }, [searchTerm, products]);

  // Cerrar dropdown predictivo al hacer clic afuera
  useEffect(() => {
    const handleOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setShowLiveResults(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    setShowLiveResults(false);
    setIsMenuOpen(false);
    onSearchSubmit?.(searchTerm.trim());
  };

  // Separar nombre comercial para logo tipográfico
  const [firstWord, ...restWords] = storeName.trim().split(' ');
  const subWord = restWords.join(' ') || 'LUX';

  const dropdownCats =
    menuCategories.length > 0
      ? menuCategories.filter((c) => c.visibleInMenu !== false && c.id !== 'ofertas' && c.id !== 'regalos')
      : [];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 transition-all duration-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">

          {/* 1. LOGO PRINCIPAL */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-neutral-800 hover:text-black rounded-lg cursor-pointer"
              aria-label="Abrir menú"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <button
              onClick={() => {
                setIsMenuOpen(false);
                onGoHome?.();
              }}
              className="flex items-center gap-3 group text-left cursor-pointer"
            >
              <div className="w-9 h-9 border border-neutral-800 rounded-lg flex flex-col items-center justify-between p-1.5 transition-transform duration-300 group-hover:scale-105">
                <div className="w-3.5 h-1 border border-neutral-800 rounded-sm" />
                <div className="w-6 h-4 border border-neutral-800 rounded-sm relative flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c69238]" />
                </div>
              </div>

              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 leading-none">
                  {firstWord || 'Fragrance'}
                </span>
                <span className="text-[10px] tracking-[0.28em] font-semibold text-neutral-600 uppercase">
                  {subWord}
                </span>
              </div>
            </button>
          </div>

          {/* 2. MENÚ DE NAVEGACIÓN PRINCIPAL (SIN CONTACTO) */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-neutral-700">
            <button
              onClick={onGoHome}
              className="text-black font-semibold hover:text-[#c69238] transition-colors cursor-pointer"
            >
              Inicio
            </button>

            {/* Dropdown Perfumes administrable */}
            <div
              className="relative"
              onMouseEnter={() => setIsPerfumeDropdownOpen(true)}
              onMouseLeave={() => setIsPerfumeDropdownOpen(false)}
            >
              <button
                onClick={() => onSelectCategory?.('all')}
                className="flex items-center gap-1.5 hover:text-[#c69238] transition-colors py-2 cursor-pointer"
              >
                <span>Perfumes</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isPerfumeDropdownOpen ? 'rotate-180 text-[#c69238]' : ''
                  }`}
                />
              </button>

              {isPerfumeDropdownOpen && (
                <div className="absolute top-full left-0 w-56 bg-white rounded-xl shadow-xl border border-neutral-100 py-2.5 z-50">
                  {dropdownCats.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onSelectCategory?.(cat.id);
                        setIsPerfumeDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-neutral-50 hover:text-[#c69238] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>{cat.title}</span>
                      {cat.id === 'lujo' && <Sparkles className="w-3 h-3 text-[#c69238]" />}
                    </button>
                  ))}
                  <div className="border-t border-neutral-100 my-1" />
                  <button
                    onClick={() => {
                      onSelectCategory?.('all');
                      setIsPerfumeDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-[#9e7225] hover:bg-neutral-50 cursor-pointer"
                  >
                    Ver Todo el Catálogo →
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={onGoBrands}
              className="hover:text-[#c69238] transition-colors cursor-pointer"
            >
              Marcas
            </button>

            <button
              onClick={() => onSelectCategory?.('ofertas')}
              className="hover:text-[#c69238] transition-colors cursor-pointer"
            >
              Ofertas
            </button>
          </nav>

          {/* 3. BUSCADOR FUNCIONAL 100%, USUARIO & CARRITO */}
          <div className="flex items-center gap-3 sm:gap-4">

            {/* Buscador Desktop con Resultados Predictivos */}
            <div ref={searchBoxRef} className="relative hidden md:block w-60 lg:w-72">
              <form onSubmit={handleFormSubmit}>
                <input
                  type="text"
                  value={searchTerm}
                  onFocus={() => setShowLiveResults(true)}
                  onChange={(e) => {
                    onSearchChange?.(e.target.value);
                    setShowLiveResults(true);
                  }}
                  placeholder="Buscar perfumes, marcas..."
                  className="w-full bg-neutral-100/90 hover:bg-neutral-100 focus:bg-white text-xs text-neutral-900 placeholder-neutral-400 pl-4 pr-10 py-2.5 rounded-full border border-neutral-200 focus:border-[#c69238] focus:outline-none focus:ring-1 focus:ring-[#c69238] transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-[#c69238] cursor-pointer"
                  aria-label="Buscar perfumes"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* Dropdown de Resultados en Vivo */}
              {showLiveResults && searchTerm.trim().length > 0 && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden z-50">
                  {liveMatches.length === 0 ? (
                    <div className="p-4 text-xs text-neutral-500 text-center">
                      No encontramos fragancias para &ldquo;{searchTerm}&rdquo;.
                    </div>
                  ) : (
                    <>
                      <div className="max-h-72 overflow-y-auto divide-y divide-neutral-100">
                        {liveMatches.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setShowLiveResults(false);
                              onSelectProduct?.(item);
                            }}
                            className="w-full p-2.5 flex items-center gap-3 hover:bg-neutral-50 text-left transition-colors cursor-pointer"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-11 h-11 rounded-lg object-cover bg-neutral-100 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-[10px] text-neutral-400 uppercase font-semibold">{item.brand}</p>
                              <p className="text-xs font-bold text-neutral-900 truncate">{item.title}</p>
                              <p className="text-xs font-semibold text-[#9e7225]">
                                {formatCurrency(item.price, currency)}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleFormSubmit}
                        className="w-full py-2.5 px-4 bg-neutral-950 text-[#e2b467] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-neutral-900 cursor-pointer"
                      >
                        <span>Ver todos los resultados</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Icono de Usuario (Login / Registro / Perfil & Pedidos) */}
            <button
              onClick={onOpenAccount}
              className="relative p-2 text-neutral-700 hover:text-black transition-colors rounded-full hover:bg-neutral-100 cursor-pointer"
              aria-label={currentUser ? 'Mi cuenta' : 'Iniciar sesión o registrarse'}
              title={currentUser ? `Cuenta de ${currentUser.fullName}` : 'Iniciar sesión / Registrarse'}
            >
              <User className="w-5 h-5" />
              {currentUser && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
              )}
            </button>

            {/* Carrito */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-neutral-800 hover:text-black transition-transform duration-200 active:scale-95 cursor-pointer"
              aria-label="Ver carrito"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#c69238] text-[10px] font-bold text-white flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* 4. MENÚ MÓVIL + BUSCADOR MÓVIL */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-neutral-100 py-4 space-y-3 bg-white">
            <form onSubmit={handleFormSubmit} className="px-2 pb-2">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  placeholder="Buscar perfumes, marcas..."
                  className="w-full bg-neutral-100 text-xs text-neutral-800 placeholder-neutral-400 pl-4 pr-10 py-2.5 rounded-full border border-neutral-200 focus:border-[#c69238] focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 cursor-pointer"
                  aria-label="Buscar"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="flex flex-col space-y-1 text-sm font-medium text-neutral-700 px-2">
              <button
                onClick={() => {
                  onGoHome?.();
                  setIsMenuOpen(false);
                }}
                className="text-left px-3 py-2 rounded-lg hover:bg-neutral-50 text-black font-semibold"
              >
                Inicio
              </button>
              {dropdownCats.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectCategory?.(cat.id);
                    setIsMenuOpen(false);
                  }}
                  className="text-left px-3 py-2 rounded-lg hover:bg-neutral-50"
                >
                  {cat.title}
                </button>
              ))}
              <button
                onClick={() => {
                  onGoBrands?.();
                  setIsMenuOpen(false);
                }}
                className="text-left px-3 py-2 rounded-lg hover:bg-neutral-50"
              >
                Marcas Oficiales
              </button>
              <button
                onClick={() => {
                  onSelectCategory?.('ofertas');
                  setIsMenuOpen(false);
                }}
                className="text-left px-3 py-2 rounded-lg hover:bg-neutral-50 text-[#9e7225] font-semibold"
              >
                Ofertas Exclusivas
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
