import React from 'react';
import { ArrowRight } from 'lucide-react';
import { noirPromoBanners } from './defaultNoirData';

export default function FragranceNoirPromoBanners({ onSelectPromo }) {
  const { left, right } = noirPromoBanners;

  return (
    <section id="ofertas" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* ============================================================== */}
          {/* BANNER 1: HASTA 50% OFF EN FRAGANCIAS SELECCIONADAS            */}
          {/* ============================================================== */}
          <div
            onClick={() => onSelectPromo?.('oferta-50')}
            className="group relative rounded-2xl overflow-hidden bg-[#0a0a0c] text-white p-6 sm:p-8 flex items-center justify-between min-h-[220px] sm:min-h-[250px] shadow-lg border border-neutral-800 cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
          >
            {/* Contenido Editorial */}
            <div className="relative z-10 max-w-[55%] space-y-2">
              <span className="text-xs sm:text-sm font-light tracking-widest uppercase text-neutral-400">
                {left.tag}
              </span>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-none">
                {left.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 font-light">
                {left.subtitle}
              </p>

              <div className="pt-3">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/50 text-xs font-medium text-white group-hover:border-[#c69238] group-hover:text-[#c69238] transition-colors bg-white/5 backdrop-blur-sm">
                  <span>{left.buttonText.replace(' →', '')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </div>

            {/* Imagen del frasco de lujo YSL */}
            <div className="absolute right-0 top-0 bottom-0 w-[45%] overflow-hidden flex items-center justify-center">
              <img
                src={left.image}
                alt={left.brandName}
                className="w-full h-full object-cover object-center filter contrast-[1.1] transition-transform duration-500 group-hover:scale-108"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c] via-transparent to-transparent" />
            </div>
          </div>

          {/* ============================================================== */}
          {/* BANNER 2: PERFUMES DE LUJO - ELEGANCIA EN CADA DETALLE         */}
          {/* ============================================================== */}
          <div
            onClick={() => onSelectPromo?.('lujo-exclusivo')}
            className="group relative rounded-2xl overflow-hidden bg-[#121318] text-white p-6 sm:p-8 flex items-center justify-between min-h-[220px] sm:min-h-[250px] shadow-lg border border-neutral-800 cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
            style={{
              backgroundImage: 'radial-gradient(circle at 80% 50%, rgba(200, 155, 60, 0.15) 0%, transparent 60%)'
            }}
          >
            {/* Contenido Editorial */}
            <div className="relative z-10 max-w-[55%] space-y-2">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
                {right.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 font-light">
                {right.subtitle}
              </p>

              <div className="pt-3">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/50 text-xs font-medium text-white group-hover:border-[#c69238] group-hover:text-[#c69238] transition-colors bg-white/5 backdrop-blur-sm">
                  <span>{right.buttonText.replace(' →', '')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </div>

            {/* Imagen del frasco de lujo Dior */}
            <div className="absolute right-0 top-0 bottom-0 w-[45%] overflow-hidden flex items-center justify-center">
              <img
                src={right.image}
                alt={right.brandName}
                className="w-full h-full object-cover object-center filter contrast-[1.1] transition-transform duration-500 group-hover:scale-108"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#121318] via-transparent to-transparent" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
