import React from 'react';
import { ArrowRight } from 'lucide-react';
import { defaultNoirPromoBanners as noirPromoBanners } from './defaultNoirData';

export default function FragranceNoirPromoBanners({ onSelectPromo }) {
  const { left, right } = noirPromoBanners;

  return (
    <section id="ofertas" className="py-10 sm:py-14 bg-[#faf7f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">

          {/* ============================================================== */}
          {/* BANNER IZQUIERDO: OSCURO VOLCÁNICO - HASTA 50% OFF              */}
          {/* ============================================================== */}
          <div
            onClick={() => onSelectPromo?.('oferta-50')}
            className="group relative rounded-2xl overflow-hidden bg-[#050608] text-white min-h-[220px] sm:min-h-[250px] shadow-lg border border-neutral-800 cursor-pointer flex items-center"
          >
            {/* Imagen de fondo full bleed */}
            <img
              src={left.image}
              alt={left.brandName}
              className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Gradiente de lectura oscuro izquierdo */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#050608] via-[#050608]/85 to-transparent" />

            <div className="relative z-10 p-6 sm:p-9 max-w-[65%] space-y-2">
              <span className="block font-serif italic text-lg sm:text-xl text-[#d4a853]">
                {left.tag}
              </span>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#e5be79] tracking-tight leading-none">
                {left.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 font-light">
                {left.subtitle}
              </p>

              <div className="pt-3">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#c69238]/70 text-xs font-medium text-white group-hover:bg-[#c69238] group-hover:text-neutral-950 transition-all bg-black/40 backdrop-blur-sm">
                  <span>{left.buttonText.replace(' →', '')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* BANNER DERECHO: PIEDRA CLARA EDITORIAL - PERFUMES DE LUJO      */}
          {/* ============================================================== */}
          <div
            onClick={() => onSelectPromo?.('lujo-exclusivo')}
            className="group relative rounded-2xl overflow-hidden bg-[#dcdad5] text-neutral-900 min-h-[220px] sm:min-h-[250px] shadow-md border border-neutral-300/70 cursor-pointer flex items-center"
          >
            <img
              src={right.image}
              alt={right.brandName}
              className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#dcdad5] via-[#dcdad5]/85 to-transparent" />

            <div className="relative z-10 p-6 sm:p-9 max-w-[65%] space-y-2">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-neutral-900 tracking-tight leading-tight">
                {right.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-700 font-normal">
                {right.subtitle}
              </p>

              <div className="pt-3">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-neutral-800/70 text-xs font-semibold text-neutral-900 group-hover:bg-neutral-900 group-hover:text-white transition-all bg-white/45 backdrop-blur-sm">
                  <span>{right.buttonText.replace(' →', '')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
