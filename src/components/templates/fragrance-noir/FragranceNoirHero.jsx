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
  // 1. ANIMACIÓN DE ENTRADA GSAP (RESPETA prefers-reduced-motion)
  // =========================================================================
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.gsap-noir-eyebrow',
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          '.gsap-noir-title',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9 },
          '-=0.45'
        )
        .fromTo(
          '.gsap-noir-sub',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.6'
        )
        .fromTo(
          '.gsap-noir-cta',
          { opacity: 0, y: 12, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.65 },
          '-=0.5'
        )
        .fromTo(
          '.gsap-noir-pagination',
          { opacity: 0 },
          { opacity: 1, duration: 0.55 },
          '-=0.4'
        );

      if (sceneLayerRef.current) {
        tl.fromTo(
          sceneLayerRef.current,
          { opacity: 0, y: 20, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power2.out' },
          0.1
        );
      }
    });

    return () => mm.revert();
  }, [currentSlide]);

  // =========================================================================
  // 2. PARALLAX SUAVE EN BOTELLA, LUZ Y HUMO AL MOVER EL CURSOR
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
        x: nx * -16,
        y: ny * -10,
        duration: 0.85,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }

    if (stoneGlowRef.current) {
      gsap.to(stoneGlowRef.current, {
        x: nx * 18,
        y: ny * 12,
        duration: 1.0,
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
      className="relative bg-[#050608] text-white overflow-hidden select-none lg:h-[600px] xl:h-[640px] flex items-center"
    >
      {/* ESCENARIO CONTENEDOR CENTRADO (MISMA ESCALA PROPORCIONAL EN 13", 16" Y 27"+) */}
      <div className="relative isolate w-full max-w-[1440px] mx-auto h-full flex items-center">

        {/* CAPA 0: RESPLANDOR DE ESTUDIO DETRÁS DEL FRASCO Y PIEDRA */}
        <div
          ref={stoneGlowRef}
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background: `radial-gradient(ellipse 46% 72% at 69% 54%, ${activeData.glowColor} 0%, rgba(16, 22, 34, 0.45) 45%, rgba(5, 6, 8, 0) 78%)`
          }}
        />

        {/* CAPA 1: FRASCO OPACO Y SÓLIDO SOBRE PIEDRA VOLCÁNICA (FUNDE SUAVEMENTE EN #050608 SIN TRANSPARENCIAS) */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full h-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4 pt-12 pb-6 lg:py-0">

          {/* COLUMNA IZQUIERDA: CONTENIDO EDITORIAL */}
          <div className="lg:col-span-5 relative z-30 space-y-5 text-center lg:text-left mx-auto lg:mx-0 max-w-lg">
            {/* Eyebrow */}
            <div className="gsap-noir-eyebrow flex items-center justify-center lg:justify-start gap-3">
              <span className="h-[1px] w-8 bg-[#c69238]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#d4a853] uppercase">
                {activeData.eyebrow}
              </span>
              <span className="h-[1px] w-8 bg-[#c69238]" />
            </div>

            {/* Título */}
            <h1 className="gsap-noir-title text-5xl sm:text-6xl xl:text-[4.4rem] font-serif tracking-tight leading-[1.04] text-white">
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
            <p className="gsap-noir-sub text-base sm:text-lg text-neutral-300 font-light tracking-wide">
              {activeData.subtitle}
            </p>

            {/* CTA */}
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

            {/* Paginación Editorial */}
            <div className="gsap-noir-pagination pt-4 flex items-center justify-center lg:justify-start gap-5 text-xs text-neutral-400">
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

          {/* COLUMNA DERECHA: FRASCO SÓLIDO Y NÍTIDO (SIN QUE EL HUMO LO HAGA TRANSPARENTE) */}
          <div className="lg:col-span-7 relative z-10 flex items-end justify-center lg:justify-end self-end pointer-events-none pt-4 lg:pt-8">
            <div
              ref={sceneLayerRef}
              className="relative w-full max-w-[760px] aspect-video flex items-end justify-end"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 18%, black 34%, black 100%), linear-gradient(to left, transparent 0%, rgba(0,0,0,0.75) 10%, black 24%, black 100%), radial-gradient(ellipse 72% 90% at 62% 62%, black 45%, rgba(0,0,0,0.5) 74%, transparent 96%)',
                WebkitMaskComposite: 'source-in',
                maskImage:
                  'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 18%, black 34%, black 100%), linear-gradient(to left, transparent 0%, rgba(0,0,0,0.75) 10%, black 24%, black 100%), radial-gradient(ellipse 72% 90% at 62% 62%, black 45%, rgba(0,0,0,0.5) 74%, transparent 96%)',
                maskComposite: 'intersect'
              }}
            >
              <img
                src={activeData.image}
                alt={activeData.name}
                className="w-full h-full object-cover object-right-bottom"
                loading="eager"
              />
            </div>
          </div>

        </div>

        {/* CAPA 2: HUMO SEDOSO WEBGL ENVOLVIENDO EL CONTORNO Y LA ROCA SIN TAPAR EL PERFUME */}
        <SmokeCanvas
          mousePos={mousePos}
          bottleCenterX={0.69}
          occludeBottle={true}
          className="z-20"
        />

      </div>

      {/* Borde inferior dorado sutil */}
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#c69238]/40 to-transparent z-30" />
    </section>
  );
}
