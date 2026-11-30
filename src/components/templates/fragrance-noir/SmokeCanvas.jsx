import React, { useEffect, useRef } from 'react';

/**
 * SmokeCanvas - Motor de simulación de humo cinematográfico para Fragrance Lux Noir
 * 
 * Genera humo volumétrico orgánico, continuo, lento y realista con:
 * - Variación procedural de densidad, dispersión y expansión.
 * - Perturbación curl y reacción suave al cursor del usuario.
 * - Rendimiento optimizado mediante sprites off-screen en memoria (60 FPS sostenido).
 * - Detección de 'prefers-reduced-motion' y auto-regulación para dispositivos móviles.
 */
export default function SmokeCanvas({
  mousePos = { x: 0, y: 0 },
  density = 65,
  colorScheme = 'noir', // 'noir' (blanco/gris humo sobre negro) | 'gold' | 'blue'
  className = ''
}) {
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const particlesRef = useRef([]);
  const spritesRef = useRef([]);
  const mouseWindRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const isReducedMotionRef = useRef(false);

  // Escuchar posición del cursor para generar una suave corriente de viento
  useEffect(() => {
    mouseWindRef.current.targetX = mousePos.x * 0.45;
    mouseWindRef.current.targetY = mousePos.y * 0.35;
  }, [mousePos.x, mousePos.y]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Detectar preferencias de accesibilidad
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    isReducedMotionRef.current = mediaQuery.matches;

    // Ajustar resolución retina
    let width = (canvas.width = canvas.parentElement.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight || 650);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // =========================================================================
    // 1. GENERACIÓN DE SPRITES DE HUMO OFF-SCREEN (Cero cálculos de gradiente por frame)
    // =========================================================================
    const createSmokeSprite = (radius, opacityPeak = 0.22, tint = '225, 230, 238') => {
      const offscreen = document.createElement('canvas');
      offscreen.width = radius * 2;
      offscreen.height = radius * 2;
      const offCtx = offscreen.getContext('2d');

      const grad = offCtx.createRadialGradient(radius, radius, 0, radius, radius, radius);
      grad.addColorStop(0, `rgba(${tint}, ${opacityPeak})`);
      grad.addColorStop(0.25, `rgba(${tint}, ${opacityPeak * 0.85})`);
      grad.addColorStop(0.55, `rgba(${tint}, ${opacityPeak * 0.4})`);
      grad.addColorStop(0.8, `rgba(${tint}, ${opacityPeak * 0.15})`);
      grad.addColorStop(1, `rgba(${tint}, 0)`);

      offCtx.fillStyle = grad;
      offCtx.beginPath();
      offCtx.arc(radius, radius, radius, 0, Math.PI * 2);
      offCtx.fill();

      return offscreen;
    };

    // Preparamos 4 variantes de bocanadas con diferentes diámetros y matices
    spritesRef.current = [
      createSmokeSprite(160, 0.22, '220, 226, 235'), // Pluma central densa
      createSmokeSprite(220, 0.18, '205, 215, 228'), // Bocanada ancha de dispersión
      createSmokeSprite(140, 0.24, '235, 238, 245'), // Filamento fino de alta definición
      createSmokeSprite(280, 0.12, '180, 190, 205')  // Neblina de fondo ambiental
    ];

    // =========================================================================
    // 2. POOL DE PARTÍCULAS ORGÁNICAS
    // =========================================================================
    const isMobile = window.innerWidth < 768;
    const maxParticles = isReducedMotionRef.current ? 12 : (isMobile ? Math.min(density, 35) : density);

    const initParticle = (p = {}, isInitialWarmup = false) => {
      // Emitter ubicado detrás del pedestal del perfume (70% - 85% de la altura, centrado horizontalmente)
      const emitterCenterX = width * 0.52;
      const emitterCenterY = height * 0.72;

      p.x = emitterCenterX + (Math.random() - 0.5) * (width * 0.22);
      p.y = isInitialWarmup
        ? emitterCenterY - Math.random() * (height * 0.75) // Si es inicio, esparcir para no ver el canvas vacío
        : emitterCenterY + (Math.random() - 0.5) * 40;

      // Velocidad lenta y flotabilidad natural
      p.vx = (Math.random() - 0.5) * 0.45;
      p.vy = -(0.55 + Math.random() * 0.65); // Flotabilidad hacia arriba lenta

      p.angle = Math.random() * Math.PI * 2;
      p.vAngle = (Math.random() - 0.5) * 0.0035; // Rotación sutil y pausada

      p.scale = isInitialWarmup ? 0.6 + Math.random() * 1.2 : 0.25 + Math.random() * 0.25;
      p.growth = 0.0018 + Math.random() * 0.0022; // Expansión constante conforme asciende

      p.life = isInitialWarmup ? Math.random() : 0;
      p.maxLife = 400 + Math.random() * 320; // Larga duración de vida para movimiento orgánico
      p.peakAlpha = 0.45 + Math.random() * 0.4;
      p.spriteIdx = Math.floor(Math.random() * spritesRef.current.length);

      // Frecuencias para onda de turbulencia procedural
      p.turbFreq = 0.0025 + Math.random() * 0.002;
      p.turbPhase = Math.random() * Math.PI * 2;

      return p;
    };

    particlesRef.current = [];
    for (let i = 0; i < maxParticles; i++) {
      particlesRef.current.push(initParticle({}, true));
    }

    // =========================================================================
    // 3. BUCLE DE RENDERIZADO Y TURBULENCIA CONTINUA
    // =========================================================================
    let time = 0;
    let lastTime = performance.now();

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      time += dt;

      // Inercia suave en la reacción al cursor (viento simulado)
      mouseWindRef.current.x += (mouseWindRef.current.targetX - mouseWindRef.current.x) * 0.05;
      mouseWindRef.current.y += (mouseWindRef.current.targetY - mouseWindRef.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Renderizar partículas con modo de fusión screen para emular iluminación cinematográfica
      ctx.globalCompositeOperation = 'screen';

      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!isReducedMotionRef.current) {
          p.life += 1;

          // Física de turbulencia (vórtice suave tipo curl noise)
          const curlX = Math.cos(p.y * p.turbFreq + time * 0.7 + p.turbPhase) * 0.35;
          const curlY = Math.sin(p.x * p.turbFreq + time * 0.5) * 0.15;

          p.x += (p.vx + curlX + mouseWindRef.current.x) * (dt * 60);
          p.y += (p.vy + curlY + mouseWindRef.current.y * 0.4) * (dt * 60);
          p.angle += p.vAngle;
          p.scale += p.growth;

          // Si superó su tiempo de vida o salió del encuadre, renacer en el pedestal
          if (p.life >= p.maxLife || p.y < -150 || p.x < -150 || p.x > width + 150) {
            initParticle(p, false);
          }
        }

        // Curva de opacidad orgánica: suave entrada (fade-in), expansión sostenida y dispersión final
        const progress = p.life / p.maxLife;
        let alpha = 0;
        if (progress < 0.22) {
          alpha = (progress / 0.22) * p.peakAlpha;
        } else if (progress < 0.65) {
          alpha = p.peakAlpha;
        } else {
          alpha = (1 - (progress - 0.65) / 0.35) * p.peakAlpha;
        }

        const sprite = spritesRef.current[p.spriteIdx];
        if (sprite && alpha > 0.005) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          const drawW = sprite.width * p.scale;
          const drawH = sprite.height * p.scale;
          ctx.drawImage(sprite, -drawW / 2, -drawH / 2, drawW, drawH);
          ctx.restore();
        }
      }

      ctx.globalCompositeOperation = 'source-over';

      if (!isReducedMotionRef.current) {
        animFrameRef.current = requestAnimationFrame(render);
      }
    };

    // Iniciar loop
    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [density, colorScheme]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-10 w-full h-full ${className}`}
      style={{
        mixBlendMode: 'screen',
        willChange: 'transform'
      }}
      aria-hidden="true"
    />
  );
}
