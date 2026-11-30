import React from 'react';
import { ArrowRight } from 'lucide-react';
import { noirCategories } from './defaultNoirData';

export default function FragranceNoirCategories({ onSelectCategory }) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabecera de la sección */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-6 bg-[#c69238]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#c69238] uppercase">
              CATEGORÍAS
            </span>
            <span className="h-[1px] w-6 bg-[#c69238]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 tracking-tight">
            Encuentra tu fragancia ideal
          </h2>
        </div>

        {/* Grid de 5 tarjetas editoriales con estética Noir */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {noirCategories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory?.(cat.id)}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden cursor-pointer bg-neutral-950 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 border border-neutral-800"
            >
              {/* Imagen de fondo con humo cinemático */}
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.75] contrast-[1.1] transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />

              {/* Capa de humo y gradiente oscuro de legibilidad */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-75" />

              {/* Tag superior discreto */}
              {cat.tag && (
                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-black/60 text-neutral-300 border border-white/10 backdrop-blur-md">
                    {cat.tag}
                  </span>
                </div>
              )}

              {/* Título de la tarjeta y enlace con flecha */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-10 flex flex-col justify-end">
                <div className="flex items-center justify-between text-white font-medium text-sm sm:text-base group-hover:text-[#e2b467] transition-colors">
                  <span className="font-serif leading-snug">
                    {cat.title.replace(' →', '')}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-white/10 group-hover:bg-[#c69238] flex items-center justify-center transition-all duration-300 transform group-hover:translate-x-1 shrink-0 ml-2">
                    <ArrowRight className="w-3.5 h-3.5 text-white group-hover:text-neutral-950 transition-colors" />
                  </div>
                </div>
              </div>

              {/* Borde sutil dorado al hacer hover */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-[#c69238]/40 transition-colors pointer-events-none" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
