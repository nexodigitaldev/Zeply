import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const brands = [
  {
    id: 'chanel',
    name: 'CHANEL',
    logoSvg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 120 24">
        <text x="60" y="18" textAnchor="middle" fontFamily="Didot, 'Cinzel', serif" fontSize="20" letterSpacing="4" fontWeight="bold">CHANEL</text>
      </svg>
    )
  },
  {
    id: 'dior',
    name: 'DIOR',
    logoSvg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 90 24">
        <text x="45" y="18" textAnchor="middle" fontFamily="'Bodoni MT', Didot, serif" fontSize="22" letterSpacing="5" fontWeight="bold">DIOR</text>
      </svg>
    )
  },
  {
    id: 'versace',
    name: 'VERSACE',
    logoSvg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 140 24">
        <text x="70" y="18" textAnchor="middle" fontFamily="Futura, 'Helvetica Neue', sans-serif" fontSize="17" letterSpacing="5" fontWeight="bold">VERSACE</text>
      </svg>
    )
  },
  {
    id: 'paco-rabanne',
    name: 'paco rabanne',
    logoSvg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 175 24">
        <text x="87.5" y="18" textAnchor="middle" fontFamily="'Courier New', Courier, monospace" fontSize="16" letterSpacing="2" fontWeight="bold">paco rabanne</text>
      </svg>
    )
  },
  {
    id: 'ysl',
    name: 'YVES SAINT LAURENT',
    logoSvg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 80 24">
        <text x="40" y="18" textAnchor="middle" fontFamily="Didot, serif" fontSize="21" letterSpacing="3" fontWeight="bold">YSL</text>
      </svg>
    )
  },
  {
    id: 'calvin-klein',
    name: 'Calvin Klein',
    logoSvg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 140 24">
        <text x="70" y="18" textAnchor="middle" fontFamily="Futura, sans-serif" fontSize="17" letterSpacing="1" fontWeight="300">Calvin Klein</text>
      </svg>
    )
  },
  {
    id: 'boss',
    name: 'BOSS',
    logoSvg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 95 24">
        <text x="47.5" y="18" textAnchor="middle" fontFamily="Impact, Arial Black, sans-serif" fontSize="20" letterSpacing="3">BOSS</text>
      </svg>
    )
  }
];

export default function FragranceNoirBrandCarousel({ onSelectBrand }) {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -220 : 220;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="marcas" className="py-12 bg-[#faf7f2] border-t border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabecera con título tipográfico y líneas finas */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className="h-[1px] w-12 sm:w-20 bg-[#c69238]/60" />
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 tracking-wide">
            Nuestras Marcas
          </h2>
          <span className="h-[1px] w-12 sm:w-20 bg-[#c69238]/60" />
        </div>

        {/* Carrusel interactivo con flechas de navegación */}
        <div className="relative flex items-center">
          
          {/* Botón scroll izquierdo */}
          <button
            onClick={() => scroll('left')}
            className="hidden sm:flex absolute -left-4 z-10 w-9 h-9 rounded-full bg-white shadow-md border border-neutral-200 items-center justify-center text-neutral-600 hover:text-black hover:border-black transition-all"
            aria-label="Marcas anteriores"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Contenedor horizontal scrolleable con margen lateral para flechas */}
          <div
            ref={scrollContainerRef}
            className="flex items-center justify-between gap-8 sm:gap-12 overflow-x-auto scrollbar-none py-4 w-full px-4 sm:px-10"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {brands.map((brand) => (
              <div
                key={brand.id}
                onClick={() => onSelectBrand?.(brand.name)}
                className="shrink-0 text-neutral-700 hover:text-black hover:scale-110 transition-all duration-300 cursor-pointer opacity-80 hover:opacity-100 px-3 py-2"
                title={brand.name}
              >
                {brand.logoSvg}
              </div>
            ))}
          </div>

          {/* Botón scroll derecho */}
          <button
            onClick={() => scroll('right')}
            className="hidden sm:flex absolute -right-4 z-10 w-9 h-9 rounded-full bg-white shadow-md border border-neutral-200 items-center justify-center text-neutral-600 hover:text-black hover:border-black transition-all"
            aria-label="Siguientes marcas"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

        </div>
      </div>
    </section>
  );
}
