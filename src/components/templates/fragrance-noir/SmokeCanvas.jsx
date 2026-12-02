import React, { useEffect, useRef } from 'react';

/**
 * SmokeCanvas - Motor WebGL de Humo Sedoso Volumétrico (C2 Quintic fBm + Domain Warping)
 *
 * - Utiliza interpolación quíntica (C2 continua) y funciones suaves sin pliegues `abs()`,
 *   logrando volutas de humo aterciopeladas, orgánicas y fluidas (cero facetas ni triángulos).
 * - Se integra alrededor del perfume y la piedra volcánica sin tapar la nitidez del frasco ni los textos.
 * - Responde suavemente al cursor y respeta `prefers-reduced-motion`.
 */
export default function SmokeCanvas({
  mousePos = { x: 0, y: 0 },
  bottleCenterX = 0.68,
  occludeBottle = false,
  className = ''
}) {
  const canvasRef = useRef(null);
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseCurrentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    mouseTargetRef.current = { x: mousePos.x, y: mousePos.y };
  }, [mousePos.x, mousePos.y]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReducedMotion = mediaQuery.matches;

    let animFrame = null;
    let disposed = false;

    const getPixelRatio = () => {
      const isMobile = window.innerWidth < 768;
      return isMobile ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.25);
    };

    const resizeCanvas = () => {
      if (!canvas || !canvas.parentElement) return;
      const dpr = getPixelRatio();
      const w = canvas.parentElement.offsetWidth || window.innerWidth;
      const h = canvas.parentElement.offsetHeight || 620;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
    };

    resizeCanvas();

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      powerPreference: 'high-performance'
    });

    if (gl) {
      const vertexSrc = `
        attribute vec2 a_position;
        void main() {
          gl_Position = vec4(a_position, 0.0, 1.0);
        }
      `;

      const fragmentSrc = `
        precision highp float;

        uniform vec2 u_resolution;
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform float u_centerX;
        uniform float u_occlude;

        // Hash clásico sin patrones direccionales ni triángulos
        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        // Ruido suave 2D con interpolación quíntica C2 continua
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
        }

        const mat2 rotMat = mat2(0.80, 0.60, -0.60, 0.80);

        // Ruido Fractal Browniano suave de 4 octavas (sin crestas cortantes)
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rotMat * p * 2.01 + vec2(13.7, 29.3);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec2 uv = gl_FragCoord.xy / u_resolution.xy;
          float aspect = u_resolution.x / max(u_resolution.y, 1.0);
          float clampedAspect = min(aspect, 2.2);

          vec2 p = vec2((uv.x - u_centerX) * clampedAspect, uv.y - 0.10);

          // Brisa sutil con el cursor
          vec2 mouseOffset = u_mouse * 0.012;
          p -= mouseOffset * (0.3 + uv.y * 0.7);

          // Flujo ascendente lento y orgánico
          float t = u_time * 0.13;
          vec2 flow = p * 2.1 + vec2(-t * 0.22, -t * 0.82);

          // Domain Warping sedoso (2 niveles)
          vec2 q = vec2(
            fbm(flow + vec2(0.0, 0.0)),
            fbm(flow + vec2(5.2, 1.3))
          );

          vec2 r = vec2(
            fbm(flow + 1.9 * q + vec2(1.7, 9.2) + 0.14 * t),
            fbm(flow + 1.9 * q + vec2(8.3, 2.8) - 0.12 * t)
          );

          float f = fbm(flow + 1.65 * r);

          // Capas suaves de niebla + volutas sedosas luminosas (cero bordes duros)
          float baseMist = smoothstep(0.18, 0.72, f);
          float softVeil = smoothstep(0.28, 0.80, q.y * 0.55 + f * 0.55);
          float smokeDensity = clamp(baseMist * 0.85 + softVeil * 0.45, 0.0, 1.0);

          // Envolvente espacial: halo envolvente alrededor del frasco
          float spreadWidth = mix(0.38, 0.84, pow(clamp(uv.y, 0.0, 1.0), 0.7));
          float plumeMask = exp(-pow((uv.x - u_centerX) * clampedAspect / spreadWidth, 2.0));
          float ambientMask = exp(-pow((uv.x - (u_centerX - 0.04)) * clampedAspect / 1.05, 2.0)) * 0.46;
          float verticalMask = smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.08, uv.y);

          float spatialMask = clamp((plumeMask + ambientMask) * verticalMask, 0.0, 1.0);

          // Proteger zona izquierda de texto editorial en PC
          float leftTextGuard = u_centerX > 0.55 ? smoothstep(0.20, 0.46, uv.x) : 1.0;

          // Si se usa como atmósfera alrededor/encima del frasco, atenuar el centro del vidrio para no tapar el producto
          float bottleGuard = 1.0;
          if (u_occlude > 0.5) {
            float dx = (uv.x - (u_centerX + 0.02)) * clampedAspect / 0.22;
            float dy = (uv.y - 0.44) / 0.34;
            float dist2 = dx * dx + dy * dy;
            bottleGuard = mix(0.10, 1.0, smoothstep(0.30, 1.15, dist2));
          }

          float alpha = clamp(smokeDensity * spatialMask * leftTextGuard * bottleGuard * 0.88, 0.0, 0.88);

          // Paleta sutil de estudio: gris plata azulado + bruma cálida dorada en la piedra
          vec3 mistCool = vec3(0.56, 0.64, 0.76);
          vec3 mistSilk = vec3(0.86, 0.90, 0.96);
          vec3 mistGold = vec3(0.80, 0.65, 0.38);

          vec3 col = mix(mistCool, mistSilk, smoothstep(0.35, 0.85, f));
          float warmEdge = smoothstep(0.42, 0.88, r.x) * (1.0 - uv.y * 0.7) * 0.18;
          col = mix(col, mistGold, warmEdge);

          gl_FragColor = vec4(col * alpha, alpha);
        }
      `;

      const compileShader = (type, source) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compileShader(gl.VERTEX_SHADER, vertexSrc);
      const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSrc);

      if (vs && fs) {
        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);

          const buffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );

          const posLoc = gl.getAttribLocation(program, 'a_position');
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

          const resLoc = gl.getUniformLocation(program, 'u_resolution');
          const timeLoc = gl.getUniformLocation(program, 'u_time');
          const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
          const centerXLoc = gl.getUniformLocation(program, 'u_centerX');
          const occludeLoc = gl.getUniformLocation(program, 'u_occlude');

          gl.enable(gl.BLEND);
          gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

          const startTime = performance.now();

          const handleResize = () => {
            resizeCanvas();
            gl.viewport(0, 0, canvas.width, canvas.height);
          };
          window.addEventListener('resize', handleResize);
          gl.viewport(0, 0, canvas.width, canvas.height);

          const renderGL = (now) => {
            if (disposed) return;

            mouseCurrentRef.current.x += (mouseTargetRef.current.x - mouseCurrentRef.current.x) * 0.06;
            mouseCurrentRef.current.y += (mouseTargetRef.current.y - mouseCurrentRef.current.y) * 0.06;

            const elapsed = prefersReducedMotion ? 14.0 : (now - startTime) * 0.001 + 12.0;
            const effectiveCenterX = window.innerWidth < 1024 ? 0.5 : bottleCenterX;

            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform2f(resLoc, canvas.width, canvas.height);
            gl.uniform1f(timeLoc, elapsed);
            gl.uniform2f(mouseLoc, mouseCurrentRef.current.x, mouseCurrentRef.current.y);
            gl.uniform1f(centerXLoc, effectiveCenterX);
            gl.uniform1f(occludeLoc, occludeBottle ? 1.0 : 0.0);
            gl.drawArrays(gl.TRIANGLES, 0, 6);

            if (!prefersReducedMotion) {
              animFrame = requestAnimationFrame(renderGL);
            }
          };

          animFrame = requestAnimationFrame(renderGL);

          return () => {
            disposed = true;
            window.removeEventListener('resize', handleResize);
            if (animFrame) cancelAnimationFrame(animFrame);
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
            gl.deleteBuffer(buffer);
          };
        }
      }
    }

    // Fallback estático suave en Canvas 2D
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const handleResize2D = () => resizeCanvas();
    window.addEventListener('resize', handleResize2D);

    const drawStaticFallback = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const grad = ctx.createRadialGradient(w * bottleCenterX, h * 0.5, 20, w * bottleCenterX, h * 0.5, w * 0.36);
      grad.addColorStop(0, 'rgba(200, 212, 230, 0.32)');
      grad.addColorStop(0.5, 'rgba(130, 145, 170, 0.12)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    };
    drawStaticFallback();

    return () => {
      disposed = true;
      window.removeEventListener('resize', handleResize2D);
    };
  }, [bottleCenterX, occludeBottle]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none w-full h-full ${className}`}
      style={{
        mixBlendMode: 'screen',
        willChange: 'transform'
      }}
      aria-hidden="true"
    />
  );
}
