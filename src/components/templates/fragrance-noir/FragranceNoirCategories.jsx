import React from 'react';
import { ArrowRight } from 'lucide-react';
import { noirCategories } from './defaultNoirData';

export default function FragranceNoirCategories({ onSelectCategory }) {
  return (
    <section className="py-14 sm:py-20 bg-[#faf7f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Cabecera editorial */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 bg-[#c69238]/60" />
            <span className="text-[11px] font-bold tracking-[0.22em] text-[#9e7225] uppercase">
              CATEGORÍAS
            </span>
            <span className="h-[1px] w-10 bg-[#c69238]/60" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 tracking-tight">
            Encuentra tu fragancia ideal
          </h2>
        </div>

        {/* Grid de 5 tarjetas oscuras horizontales */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
          {noirCategories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory?.(cat.id)}
              className="group relative h-52 sm:h-64 rounded-2xl overflow-hidden cursor-pointer bg-[#090a0d] shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-neutral-800/80"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.8] contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />

              {/* Gradiente oscuro elegante desde abajo */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/15 transition-opacity duration-300 group-hover:opacity-85" />

              {/* Tag superior sutil */}
              {cat.tag && (
                <div className="absolute top-3 left-3 z-10">
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full bg-black/65 text-neutral-200 border border-white/15 backdrop-blur-md">
                    {cat.tag}
                  </span>
                </div>
              )}

              {/* Título inferior y flecha */}
              <div className="absolute bottom-0 inset-x-0 p-4 z-10 flex items-end justify-between gap-2">
                <span className="font-serif font-medium text-sm sm:text-base text-white group-hover:text-[#e2b467] transition-colors leading-snug">
                  {cat.title}
                </span>
                <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-[#c69238] flex items-center justify-center transition-all duration-300 shrink-0">
                  <ArrowRight className="w-3.5 h-3.5 text-white group-hover:text-neutral-950 transition-colors" />
                </div>
              </div>

              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-[#c69238]/50 transition-colors pointer-events-none" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
