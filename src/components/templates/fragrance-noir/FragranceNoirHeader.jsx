import React, { useState } from 'react';
import { Search, ShoppingBag, User, ChevronDown, Menu, X, Sparkles } from 'lucide-react';

export default function FragranceNoirHeader({
  cartCount = 0,
  onOpenCart,
  onSearchChange,
  searchTerm = '',
  onSelectCategory
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPerfumeDropdownOpen, setIsPerfumeDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 transition-all duration-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* ================================================================ */}
          {/* 1. LOGO PRINCIPAL DE LÍNEA FINA: FRAGRANCE LUX                     */}
          {/* ================================================================ */}
          <div className="flex items-center gap-3">
            {/* Botón menú móvil */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-neutral-800 hover:text-black rounded-lg"
              aria-label="Abrir menú"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <a href="#" className="flex items-center gap-3 group">
              {/* Icono de línea fina de frasco de perfume */}
              <div className="w-9 h-9 border border-neutral-800 rounded-lg flex flex-col items-center justify-between p-1.5 transition-transform duration-300 group-hover:scale-105">
                <div className="w-3.5 h-1 border border-neutral-800 rounded-sm" />
                <div className="w-6 h-4 border border-neutral-800 rounded-sm relative flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c69238]" />
                </div>
              </div>

              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 leading-none">
                  Fragrance
                </span>
                <span className="text-[10px] tracking-[0.3em] font-semibold text-neutral-600 uppercase">
                  LUX
                </span>
              </div>
            </a>
          </div>

          {/* ================================================================ */}
          {/* 2. MENÚ DE NAVEGACIÓN PRINCIPAL (DESKTOP)                         */}
          {/* ================================================================ */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-neutral-700">
            <a href="#" className="text-black font-semibold hover:text-[#c69238] transition-colors">
              Inicio
            </a>

            {/* Dropdown Perfumes */}
            <div
              className="relative"
              onMouseEnter={() => setIsPerfumeDropdownOpen(true)}
              onMouseLeave={() => setIsPerfumeDropdownOpen(false)}
            >
              <button className="flex items-center gap-1.5 hover:text-[#c69238] transition-colors py-2 cursor-pointer">
                <span>Perfumes</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isPerfumeDropdownOpen ? 'rotate-180 text-[#c69238]' : ''}`} />
              </button>

              {/* Menú desplegable */}
              {isPerfumeDropdownOpen && (
                <div className="absolute top-full left-0 w-52 bg-white rounded-xl shadow-xl border border-neutral-100 py-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <a
                    href="#catalogo"
                    onClick={() => {
                      onSelectCategory?.('hombre');
                      setIsPerfumeDropdownOpen(false);
                    }}
                    className="block px-4 py-2 text-xs hover:bg-neutral-50 hover:text-[#c69238] transition-colors"
                  >
                    Perfumes para Hombre
                  </a>
                  <a
                    href="#catalogo"
                    onClick={() => {
                      onSelectCategory?.('mujer');
                      setIsPerfumeDropdownOpen(false);
                    }}
                    className="block px-4 py-2 text-xs hover:bg-neutral-50 hover:text-[#c69238] transition-colors"
                  >
                    Perfumes para Mujer
                  </a>
                  <a
                    href="#catalogo"
                    onClick={() => {
                      onSelectCategory?.('unisex');
                      setIsPerfumeDropdownOpen(false);
                    }}
                    className="block px-4 py-2 text-xs hover:bg-neutral-50 hover:text-[#c69238] transition-colors"
                  >
                    Perfumes Unisex
                  </a>
                  <div className="border-t border-neutral-100 my-1" />
                  <a
                    href="#catalogo"
                    onClick={() => {
                      onSelectCategory?.('lujo');
                      setIsPerfumeDropdownOpen(false);
                    }}
                    className="flex items-center justify-between px-4 py-2 text-xs hover:bg-neutral-50 text-[#9e7225] font-medium"
                  >
                    <span>Colección de Lujo</span>
                    <Sparkles className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>

            <a href="#marcas" className="hover:text-[#c69238] transition-colors">
              Marcas
            </a>

            <a href="#ofertas" className="hover:text-[#c69238] transition-colors">
              Ofertas
            </a>

            <a href="#contacto" className="hover:text-[#c69238] transition-colors">
              Contacto
            </a>
          </nav>

          {/* ================================================================ */}
          {/* 3. BARRA DE BÚSQUEDA PILL & ACCIONES                              */}
          {/* ================================================================ */}
          <div className="flex items-center gap-4">
            {/* Input pill de búsqueda idéntico a la referencia */}
            <div className="relative hidden md:block w-56 lg:w-64">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder="Buscar perfumes..."
                className="w-full bg-neutral-100/80 hover:bg-neutral-100 focus:bg-white text-xs text-neutral-800 placeholder-neutral-400 pl-4 pr-9 py-2 rounded-full border border-neutral-200/80 focus:border-[#c69238] focus:outline-none focus:ring-1 focus:ring-[#c69238] transition-all"
              />
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Icono de Usuario */}
            <button
              className="p-2 text-neutral-700 hover:text-black transition-colors rounded-full hover:bg-neutral-100"
              aria-label="Cuenta de usuario"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Icono de Carrito con Contador Badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-neutral-800 hover:text-black transition-transform duration-200 active:scale-95"
              aria-label="Ver carrito"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#c69238] text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* ================================================================ */}
        {/* 4. MENÚ MÓVIL DESPLEGABLE                                         */}
        {/* ================================================================ */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-neutral-100 py-4 space-y-3 bg-white">
            <div className="px-2 pb-2">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  placeholder="Buscar perfumes..."
                  className="w-full bg-neutral-100 text-xs text-neutral-800 placeholder-neutral-400 pl-4 pr-9 py-2.5 rounded-full border border-neutral-200 focus:border-[#c69238] focus:outline-none"
                />
                <Search className="w-4 h-4 text-neutral-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="flex flex-col space-y-1 text-sm font-medium text-neutral-700 px-2">
              <a
                href="#"
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-neutral-50 text-black font-semibold"
              >
                Inicio
              </a>
              <a
                href="#catalogo"
                onClick={() => {
                  onSelectCategory?.('hombre');
                  setIsMenuOpen(false);
                }}
                className="px-3 py-2 rounded-lg hover:bg-neutral-50"
              >
                Perfumes para Hombre
              </a>
              <a
                href="#catalogo"
                onClick={() => {
                  onSelectCategory?.('mujer');
                  setIsMenuOpen(false);
                }}
                className="px-3 py-2 rounded-lg hover:bg-neutral-50"
              >
                Perfumes para Mujer
              </a>
              <a
                href="#catalogo"
                onClick={() => {
                  onSelectCategory?.('unisex');
                  setIsMenuOpen(false);
                }}
                className="px-3 py-2 rounded-lg hover:bg-neutral-50"
              >
                Perfumes Unisex
              </a>
              <a
                href="#marcas"
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-neutral-50"
              >
                Marcas Oficiales
              </a>
              <a
                href="#ofertas"
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-neutral-50 text-[#9e7225] font-semibold"
              >
                Ofertas Especiales
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
