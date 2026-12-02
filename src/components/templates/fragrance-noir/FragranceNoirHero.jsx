import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import SmokeCanvas from './SmokeCanvas';
import { noirHeroSlides } from './defaultNoirData';

export default function FragranceNoirHero({ onExploreClick }) {
  const heroRef = useRef(null);
  const sceneLayerRef = useRef(null);
  const stoneGlowRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const slides = noirHeroSlides;
  const activeData = slides[currentSlide] || slides[0];

  // =========================================================================
  // 1. COORDINACIÓN CINEMATOGRÁFICA GSAP (RESPETA prefers-reduced-motion)
  // =========================================================================
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.gsap-noir-eyebrow',
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 0.75 }
      )
        .fromTo(
          '.gsap-noir-title',
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.95 },
          '-=0.5'
        )
        .fromTo(
          '.gsap-noir-sub',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.65'
        )
        .fromTo(
          '.gsap-noir-cta',
          { opacity: 0, y: 14, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7 },
          '-=0.55'
        )
        .fromTo(
          '.gsap-noir-pagination',
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          '-=0.45'
        );

      if (sceneLayerRef.current) {
        tl.fromTo(
          sceneLayerRef.current,
          { opacity: 0, scale: 1.03, y: 18 },
          { opacity: 1, scale: 1.0, y: 0, duration: 1.3, ease: 'power2.out' },
          0.1
        );
      }
    });

    return () => mm.revert();
  }, [currentSlide]);

  // =========================================================================
  // 2. PARALLAX SUTIL EN ESCENA, LUZ DE PIEDRA Y HUMO AL MOVER EL CURSOR
  // =========================================================================
  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    setMousePos({ x: nx * 24, y: ny * 18 });

    if (sceneLayerRef.current) {
      gsap.to(sceneLayerRef.current, {
        x: nx * -18,
        y: ny * -12,
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }

    if (stoneGlowRef.current) {
      gsap.to(stoneGlowRef.current, {
        x: nx * 20,
        y: ny * 14,
        duration: 1.1,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
    if (sceneLayerRef.current) {
      gsap.to(sceneLayerRef.current, {
        x: 0,
        y: 0,
        duration: 1.0,
        ease: 'power2.out'
      });
    }
  };

  const handleNextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const handlePrevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[580px] sm:min-h-[630px] lg:min-h-[680px] bg-[#050608] text-white overflow-hidden flex items-center select-none"
    >
      {/* CAPA 0: RESPLANDOR AMBIENTAL TRAS LA PIEDRA Y EL FRASCO */}
      <div
        ref={stoneGlowRef}
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle at 68% 52%, ${activeData.glowColor} 0%, rgba(12, 16, 26, 0.55) 40%, #050608 75%)`
        }}
      />

      {/* CAPA 1: MOTOR WEBGL DE HUMO VOLUMÉTRICO ORGÁNICO (DETRÁS DEL PERFUME) */}
      <SmokeCanvas mousePos={mousePos} bottleCenterX={0.68} className="z-10 opacity-95" />

      {/* CAPA 2: SUTIL ESCUDO DE CONTRASTE EN LA SILUETA CENTRAL DEL VIDRIO */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none z-[12]"
        style={{
          background: 'radial-gradient(ellipse 14% 28% at 70% 50%, rgba(5, 6, 8, 0.52) 0%, transparent 100%)'
        }}
      />

      {/* CAPA 3: ESCENA COMPLETA INTEGRADA (BOTELLA SOBRE ROCA VOLCÁNICA, SIN CAJA NI BORDES) */}
      <div
        ref={sceneLayerRef}
        className="absolute inset-0 z-20 pointer-events-none overflow-hidden flex justify-end items-end"
      >
        <img
          src={activeData.image}
          alt={activeData.name}
          className="w-full h-full object-cover object-[72%_40%] sm:object-[75%_38%] lg:object-[82%_36%] opacity-95"
          style={{
            mixBlendMode: 'screen',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 36%, rgba(0,0,0,1) 58%, rgba(0,0,0,1) 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 36%, rgba(0,0,0,1) 58%, rgba(0,0,0,1) 100%)'
          }}
          loading="eager"
        />
      </div>

      {/* CAPA 4: VOLUTAS DELANTERAS MUY SUTILES EN LA BASE DE PIEDRA */}
      <div
        className="absolute inset-0 pointer-events-none z-[24]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.22) 24%, transparent 52%)',
          maskImage:
            'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.22) 24%, transparent 52%)'
        }}
      >
        <SmokeCanvas mousePos={mousePos} bottleCenterX={0.68} className="opacity-35" />
      </div>

      {/* CAPA 5: PROTECCIÓN DE LECTURA IZQUIERDA & VIÑETA DE BORDES */}
      <div
        className="absolute inset-0 pointer-events-none z-[25]"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,6,8,0.94) 0%, rgba(5,6,8,0.78) 34%, rgba(5,6,8,0.28) 54%, transparent 72%), linear-gradient(to top, rgba(5,6,8,0.5) 0%, transparent 18%)'
        }}
      />

      {/* CAPA 6: CONTENIDO EDITORIAL ALINEADO AL CONTENEDOR CENTRAL */}
      <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-16 lg:py-20">
        <div className="max-w-xl space-y-6 text-center lg:text-left mx-auto lg:mx-0">

          {/* Eyebrow Editorial */}
          <div className="gsap-noir-eyebrow flex items-center justify-center lg:justify-start gap-3">
            <span className="h-[1px] w-8 bg-[#c69238]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#d4a853] uppercase">
              {activeData.eyebrow}
            </span>
            <span className="h-[1px] w-8 bg-[#c69238]" />
          </div>

          {/* Título Principal Tipográfico */}
          <h1 className="gsap-noir-title text-5xl sm:text-6xl lg:text-[4.6rem] font-serif tracking-tight leading-[1.04] text-white">
            <span className="block">{activeData.titlePart1}</span>
            <span
              className="block italic font-normal text-[#d4a558]"
              style={{
                fontFamily: "'Playfair Display', Didot, Georgia, serif",
                textShadow: '0 4px 28px rgba(212, 165, 88, 0.28)'
              }}
            >
              {activeData.titlePart2}
            </span>
          </h1>

          {/* Subtítulo */}
          <p className="gsap-noir-sub text-base sm:text-lg text-neutral-300 font-light tracking-wide max-w-md mx-auto lg:mx-0">
            {activeData.subtitle}
          </p>

          {/* CTA Dorado */}
          <div className="gsap-noir-cta pt-2 flex justify-center lg:justify-start">
            <a
              href="#catalogo"
              onClick={onExploreClick}
              className="group relative inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-sm font-semibold text-neutral-950 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-[0_10px_30px_rgba(198,146,56,0.28)]"
              style={{
                background: 'linear-gradient(135deg, #e7bf78 0%, #c69238 65%, #a27426 100%)'
              }}
            >
              <span>Comprar Ahora</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Paginación Editorial + Controles < > */}
          <div className="gsap-noir-pagination pt-5 flex items-center justify-center lg:justify-start gap-5 text-xs text-neutral-400">
            <div className="flex items-center gap-3 tracking-widest font-mono">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`flex items-center gap-2 transition-colors duration-200 cursor-pointer ${
                    idx === currentSlide
                      ? 'text-white font-bold'
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                >
                  <span>{s.id}</span>
                  {idx === currentSlide && (
                    <span className="inline-block w-6 h-[1.5px] bg-[#d4a853]" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevSlide}
                className="w-8 h-8 rounded-full border border-white/20 hover:border-[#d4a853] flex items-center justify-center text-neutral-300 hover:text-white transition-all bg-black/40 hover:bg-[#c69238]/15"
                aria-label="Anterior fragancia"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextSlide}
                className="w-8 h-8 rounded-full border border-white/20 hover:border-[#d4a853] flex items-center justify-center text-neutral-300 hover:text-white transition-all bg-black/40 hover:bg-[#c69238]/15"
                aria-label="Siguiente fragancia"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Borde inferior dorado sutil para enmarcar el cambio a fondo claro */}
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#c69238]/40 to-transparent z-30" />
    </section>
  );
}
