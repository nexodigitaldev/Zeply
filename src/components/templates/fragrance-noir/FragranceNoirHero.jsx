import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import SmokeCanvas from './SmokeCanvas';
import { noirHeroData } from './defaultNoirData';

export default function FragranceNoirHero({ onExploreClick }) {
  const heroRef = useRef(null);
  const textGroupRef = useRef(null);
  const bottleContainerRef = useRef(null);
  const bottleImgRef = useRef(null);
  const pedestalRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const slides = [
    {
      id: '01',
      eyebrow: 'PERFUMES DE ALTA GAMA',
      titlePart1: 'Define tu',
      titlePart2: 'esencia',
      subtitle: 'Fragancias que dejan huella',
      name: 'Bleu de Chanel',
      brand: 'CHANEL PARIS',
      concentration: 'Eau de Parfum • 100ml',
      image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=1000&auto=format&fit=crop&q=90',
      glowColor: 'rgba(30, 60, 110, 0.45)'
    },
    {
      id: '02',
      eyebrow: 'SEDUCCIÓN NOCTURNA',
      titlePart1: 'El poder de la',
      titlePart2: 'noche',
      subtitle: 'La firma olfativa que impone tu presencia',
      name: 'Sauvage Dior',
      brand: 'DIOR',
      concentration: 'Parfum Concentré • 100ml',
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1000&auto=format&fit=crop&q=90',
      glowColor: 'rgba(50, 40, 80, 0.45)'
    },
    {
      id: '03',
      eyebrow: 'LUJO EN ORO PURO',
      titlePart1: 'Desafía cada',
      titlePart2: 'límite',
      subtitle: 'Notas amaderadas y especias magnéticas',
      name: '1 Million Elixir',
      brand: 'PACO RABANNE',
      concentration: 'Parfum Intense • 100ml',
      image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=1000&auto=format&fit=crop&q=90',
      glowColor: 'rgba(180, 130, 40, 0.4)'
    }
  ];

  const activeData = slides[currentSlide];

  // =========================================================================
  // 1. ANIMACIÓN DE ENTRADA CON GSAP TIMELINE
  // =========================================================================
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Animación de textos
      tl.fromTo(
        '.gsap-noir-eyebrow',
        { opacity: 0, y: -20, letterSpacing: '4px' },
        { opacity: 1, y: 0, letterSpacing: '3px', duration: 0.9 }
      )
        .fromTo(
          '.gsap-noir-title',
          { opacity: 0, y: 35, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 1.1 },
          '-=0.6'
        )
        .fromTo(
          '.gsap-noir-sub',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.7'
        )
        .fromTo(
          '.gsap-noir-cta',
          { opacity: 0, scale: 0.9, y: 15 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          '.gsap-noir-pagination',
          { opacity: 0 },
          { opacity: 1, duration: 0.7 },
          '-=0.5'
        );

      // Entrada del frasco de perfume elevándose con iluminación dramática
      tl.fromTo(
        bottleContainerRef.current,
        { opacity: 0, y: 60, scale: 0.92, filter: 'brightness(0.6)' },
        { opacity: 1, y: 0, scale: 1, filter: 'brightness(1)', duration: 1.4, ease: 'power2.out' },
        '-=1.2'
      );

      // Respiración sutil continua del frasco (float effect)
      gsap.to(bottleImgRef.current, {
        y: -10,
        rotation: 0.5,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, heroRef);

    return () => ctx.revert();
  }, [currentSlide]);

  // =========================================================================
  // 2. PARALLAX SUAVE AL MOVIMIENTO DEL CURSOR
  // =========================================================================
  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setMousePos({ x: x * 35, y: y * 25 });

    if (bottleContainerRef.current) {
      gsap.to(bottleContainerRef.current, {
        x: x * 22,
        y: y * 16,
        rotationY: x * 8,
        rotationX: -y * 6,
        duration: 0.8,
        ease: 'power2.out'
      });
    }

    if (pedestalRef.current) {
      gsap.to(pedestalRef.current, {
        x: x * 10,
        y: y * 8,
        duration: 1,
        ease: 'power2.out'
      });
    }
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[640px] lg:min-h-[720px] bg-[#07080b] text-white overflow-hidden flex items-center select-none"
      style={{
        backgroundImage: `
          radial-gradient(circle at 72% 52%, ${activeData.glowColor} 0%, rgba(10, 12, 18, 0.85) 45%, #07080b 80%),
          radial-gradient(circle at 20% 30%, rgba(200, 155, 60, 0.04) 0%, transparent 60%)
        `
      }}
    >
      {/* 1. MOTOR DE HUMO CINEMATOGRÁFICO DE FONDO */}
      <SmokeCanvas mousePos={mousePos} density={60} />

      {/* Sutil textura de granulado / viñeta cinematográfica */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25 z-10"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)'
        }}
      />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ================================================================ */}
          {/* COLUMNA IZQUIERDA: CONTENIDO EDITORIAL DE LUJO                   */}
          {/* ================================================================ */}
          <div ref={textGroupRef} className="lg:col-span-6 z-30 space-y-6 text-center lg:text-left">
            {/* Tagline / Eyebrow */}
            <div className="gsap-noir-eyebrow flex items-center justify-center lg:justify-start gap-3">
              <span className="h-[1px] w-8 bg-[#c69238]" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#d4a853] uppercase">
                {activeData.eyebrow}
              </span>
              <span className="h-[1px] w-8 bg-[#c69238]" />
            </div>

            {/* Título Principal Tipográfico: "Define tu esencia" */}
            <h1 className="gsap-noir-title text-5xl sm:text-6xl lg:text-7xl font-serif tracking-tight leading-[1.08] text-white">
              {activeData.titlePart1}{' '}
              <span
                className="italic font-normal text-[#e2b467]"
                style={{
                  fontFamily: 'Playfair Display, Didot, Georgia, serif',
                  textShadow: '0 0 25px rgba(226, 180, 103, 0.35)'
                }}
              >
                {activeData.titlePart2}
              </span>
            </h1>

            {/* Subtítulo */}
            <p className="gsap-noir-sub text-base sm:text-lg text-neutral-300 font-light max-w-lg mx-auto lg:mx-0 leading-relaxed">
              {activeData.subtitle}
            </p>

            {/* Botón CTA Dorado de Lujo */}
            <div className="gsap-noir-cta pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#catalogo"
                onClick={onExploreClick}
                className="group relative inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-sm font-semibold text-neutral-950 transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] shadow-lg shadow-[#c69238]/20"
                style={{
                  background: 'linear-gradient(135deg, #e8be74 0%, #c69238 60%, #9e7225 100%)'
                }}
              >
                <span>Comprar Ahora</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-15 transition-opacity" />
              </a>
            </div>

            {/* Paginador Estilo Editorial: 01 — 02 03  < > */}
            <div className="gsap-noir-pagination pt-4 flex items-center justify-center lg:justify-start gap-5 text-sm text-neutral-400">
              <div className="flex items-center gap-2 tracking-widest font-mono text-xs">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrentSlide(idx)}
                    className={`transition-colors duration-200 cursor-pointer ${
                      idx === currentSlide
                        ? 'text-white font-bold text-sm border-b-2 border-[#c69238] pb-0.5'
                        : 'text-neutral-500 hover:text-neutral-300'
                    }`}
                  >
                    {s.id}
                  </button>
                ))}
              </div>

              <span className="text-neutral-600">|</span>

              {/* Botones de navegación < > */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevSlide}
                  className="w-8 h-8 rounded-full border border-neutral-700/80 hover:border-[#c69238] flex items-center justify-center text-neutral-400 hover:text-white transition-all bg-black/40 hover:bg-[#c69238]/20"
                  aria-label="Anterior fragancia"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextSlide}
                  className="w-8 h-8 rounded-full border border-neutral-700/80 hover:border-[#c69238] flex items-center justify-center text-neutral-400 hover:text-white transition-all bg-black/40 hover:bg-[#c69238]/20"
                  aria-label="Siguiente fragancia"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* ================================================================ */}
          {/* COLUMNA DERECHA: FRASCO SOBRE PEDESTAL DE ROCA CON HUMO          */}
          {/* ================================================================ */}
          <div className="lg:col-span-6 relative flex justify-center items-center py-6 lg:py-0">
            {/* Contenedor del frasco con perspectiva 3D */}
            <div
              ref={bottleContainerRef}
              className="relative z-30 max-w-[340px] sm:max-w-[420px] lg:max-w-[460px] w-full"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Resplandor focal detrás de la botella */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full pointer-events-none blur-3xl opacity-60"
                style={{
                  background: activeData.glowColor
                }}
              />

              {/* Imagen del perfume de alta gama */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-[2px]">
                <img
                  ref={bottleImgRef}
                  src={activeData.image}
                  alt={activeData.name}
                  className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover object-center filter drop-shadow-[0_20px_45px_rgba(0,0,0,0.9)]"
                  loading="eager"
                />

                {/* Pedestal de roca volcánica oscura / base de pizarra */}
                <div
                  ref={pedestalRef}
                  className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none flex items-end p-5"
                >
                  <div className="w-full flex items-center justify-between text-xs text-neutral-400">
                    <div>
                      <p className="font-semibold text-white tracking-widest uppercase text-[11px]">
                        {activeData.brand}
                      </p>
                      <p className="text-[#d4a853] text-[10px] tracking-wider">
                        {activeData.concentration}
                      </p>
                    </div>
                    <span className="flex items-center gap-1 text-[10px] bg-white/10 px-2.5 py-1 rounded-full border border-white/10 text-neutral-200 backdrop-blur-sm">
                      <Sparkles className="w-3 h-3 text-[#d4a853]" />
                      Edición Seleccionada
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
