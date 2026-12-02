import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import SmokeCanvas from './SmokeCanvas';
import { noirHeroSlides } from './defaultNoirData';

export default function FragranceNoirHero({
  heroConfig = null,
  categoryBannerOverlay = null,
  onExploreClick
}) {
  const heroRef = useRef(null);
  const sceneLayerRef = useRef(null);
  const stoneGlowRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const slides =
    heroConfig?.slides && heroConfig.slides.length > 0 ? heroConfig.slides : noirHeroSlides;
  const safeIdx = currentSlide >= slides.length ? 0 : currentSlide;
  const activeSlide = slides[safeIdx] || slides[0];

  const eyebrow = categoryBannerOverlay?.tag || heroConfig?.eyebrow || activeSlide.eyebrow || 'PERFUMES DE ALTA GAMA';
  const titlePart1 = categoryBannerOverlay ? categoryBannerOverlay.title : (heroConfig?.titlePart1 || activeSlide.titlePart1 || 'Define tu');
  const titlePart2 = categoryBannerOverlay ? '' : (heroConfig?.titlePart2 ?? activeSlide.titlePart2 ?? 'esencia');
  const subtitle = categoryBannerOverlay?.subtitle || heroConfig?.subtitle || activeSlide.subtitle || 'Fragancias que dejan huella';
  const ctaText = heroConfig?.ctaText || 'Comprar Ahora';

  // Rotación automática cada 60 segundos (configurable desde panel administrativo)
  const rotationMs = Math.max(10, Number(heroConfig?.rotationSeconds) || 60) * 1000;
  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, rotationMs);
    return () => clearInterval(timer);
  }, [slides.length, rotationMs]);

  // =========================================================================
  // 1. COORDINACIÓN DE ENTRADA GSAP SIN OCULTAMIENTO INICIAL (SIEMPRE VISIBLE)
  // =========================================================================
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.fromTo('.gsap-noir-eyebrow', { y: -8, opacity: 0.85 }, { y: 0, opacity: 1, duration: 0.45 }, 0)
        .fromTo('.gsap-noir-title', { y: 14, opacity: 0.9 }, { y: 0, opacity: 1, duration: 0.55 }, 0)
        .fromTo('.gsap-noir-sub', { y: 10, opacity: 0.9 }, { y: 0, opacity: 1, duration: 0.5 }, 0.05)
        .fromTo('.gsap-noir-cta', { y: 8, opacity: 0.9 }, { y: 0, opacity: 1, duration: 0.45 }, 0.08)
        .fromTo('.gsap-noir-pagination', { opacity: 0.85 }, { opacity: 1, duration: 0.4 }, 0.1);

      if (sceneLayerRef.current) {
        tl.fromTo(
          sceneLayerRef.current,
          { y: 12, scale: 0.985, opacity: 0.92 },
          { y: 0, scale: 1, opacity: 1, duration: 0.65 },
          0
        );
      }
    });

    return () => mm.revert();
  }, [safeIdx]);

  // =========================================================================
  // 2. PARALLAX SUAVE EN ESCENA Y HUMO AL MOVIMIENTO DEL CURSOR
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
      gsap.to(sceneLayerRef.current, { x: 0, y: 0, duration: 1.0, ease: 'power2.out' });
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
      <div className="relative isolate w-full max-w-[1440px] mx-auto h-full flex items-center">

        {/* Resplandor de estudio */}
        <div
          ref={stoneGlowRef}
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background: `radial-gradient(ellipse 46% 72% at 69% 54%, ${
              activeSlide.glowColor || 'rgba(35, 75, 145, 0.35)'
            } 0%, rgba(16, 22, 34, 0.45) 45%, rgba(5, 6, 8, 0) 78%)`
          }}
        />

        {/* Grid Responsivo */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full h-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4 pt-12 pb-6 lg:py-0">

          {/* Columna Izquierda: Tipografía administrable */}
          <div className="lg:col-span-5 relative z-30 space-y-5 text-center lg:text-left mx-auto lg:mx-0 max-w-lg">
            <div className="gsap-noir-eyebrow flex items-center justify-center lg:justify-start gap-3">
              <span className="h-[1px] w-8 bg-[#c69238]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] text-[#d4a853] uppercase">
                {eyebrow}
              </span>
              <span className="h-[1px] w-8 bg-[#c69238]" />
            </div>

            <h1 className="gsap-noir-title text-4xl sm:text-6xl xl:text-[4.3rem] font-serif tracking-tight leading-[1.06] text-white">
              <span className="block">{titlePart1}</span>
              {titlePart2 && (
                <span
                  className="block italic font-normal text-[#d4a558]"
                  style={{
                    fontFamily: "'Playfair Display', Didot, Georgia, serif",
                    textShadow: '0 4px 28px rgba(212, 165, 88, 0.28)'
                  }}
                >
                  {titlePart2}
                </span>
              )}
            </h1>

            <p className="gsap-noir-sub text-base sm:text-lg text-neutral-300 font-light tracking-wide">
              {subtitle}
            </p>

            {!categoryBannerOverlay && (
              <div className="gsap-noir-cta pt-2 flex justify-center lg:justify-start">
                <a
                  href="#catalogo"
                  onClick={onExploreClick}
                  className="group relative inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-sm font-semibold text-neutral-950 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-[0_10px_30px_rgba(198,146,56,0.28)]"
                  style={{
                    background: 'linear-gradient(135deg, #e7bf78 0%, #c69238 65%, #a27426 100%)'
                  }}
                >
                  <span>{ctaText}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            )}

            {/* Paginación y Controles */}
            <div className="gsap-noir-pagination pt-3 flex items-center justify-center lg:justify-start gap-5 text-xs text-neutral-400">
              <div className="flex items-center gap-3 tracking-widest font-mono">
                {slides.map((s, idx) => (
                  <button
                    key={s.id || idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`flex items-center gap-2 transition-colors duration-200 cursor-pointer ${
                      idx === safeIdx ? 'text-white font-bold' : 'text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    {idx === safeIdx && <span className="inline-block w-6 h-[1.5px] bg-[#d4a853]" />}
                  </button>
                ))}
              </div>

              {slides.length > 1 && (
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
              )}
            </div>
          </div>

          {/* Columna Derecha: Frasco rotatorio administrable sobre piedra volcánica */}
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
                src={activeSlide.image}
                alt={activeSlide.name || 'Perfume de lujo'}
                className="w-full h-full object-cover object-right-bottom"
                loading="eager"
              />
            </div>
          </div>

        </div>

        {/* Motor WebGL de Humo Sedoso alrededor del frasco y la piedra */}
        <SmokeCanvas mousePos={mousePos} bottleCenterX={0.69} occludeBottle={true} className="z-20" />

      </div>

      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#c69238]/40 to-transparent z-30" />
    </section>
  );
}
