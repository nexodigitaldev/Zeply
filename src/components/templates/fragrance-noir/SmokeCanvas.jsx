import React, { useEffect, useRef } from 'react';

/**
 * SmokeCanvas - Motor WebGL de Humo Volumétrico Cinematográfico (Domain-Warped fBm Shader)
 *
 * Renderiza humo orgánico en tiempo real mediante 2 niveles de Domain Warping sobre
 * Ruido Fractal Browniano (fBm) de 5 octavas directamente en GPU:
 * - Filamentos sedosos y volutas turbulentas continuas (cero loops, cero cortes).
 * - Variación real de densidad, expansión, dispersión e iluminación lateral.
 * - Concentrado detrás y alrededor del frasco para no opacar la tipografía izquierda.
 * - Reacción fluida al cursor del usuario (viento y parallax).
 * - Respeto estricto a `prefers-reduced-motion` y fallback automático a Canvas 2D.
 */
export default function SmokeCanvas({
  mousePos = { x: 0, y: 0 },
  bottleCenterX = 0.68,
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
      // Escala optimizada para mantener 60 FPS en GPU móvil y desktop sin sacrificar nitidez de humo
      return isMobile ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.25);
    };

    const resizeCanvas = () => {
      if (!canvas || !canvas.parentElement) return;
      const dpr = getPixelRatio();
      const w = canvas.parentElement.offsetWidth || window.innerWidth;
      const h = canvas.parentElement.offsetHeight || 680;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
    };

    resizeCanvas();

    // Intentar inicializar contexto WebGL para el shader procedural de humo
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

        // Hash y ruido suave 2D
        float hash(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
        }

        const mat2 rotMat = mat2(0.80, 0.60, -0.60, 0.80);

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 5; i++) {
            v += a * noise(p);
            p = rotMat * p * 2.04 + vec2(17.1, 31.7);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec2 uv = gl_FragCoord.xy / u_resolution.xy;
          float aspect = u_resolution.x / max(u_resolution.y, 1.0);

          // Espacio de coordenadas centrado en el eje del perfume (derecha en PC, centro en móvil)
          vec2 p = vec2((uv.x - u_centerX) * aspect, uv.y - 0.12);

          // Influencia sutil del cursor sobre el flujo de aire
          vec2 mouseOffset = u_mouse * 0.012;
          p -= mouseOffset * (0.4 + uv.y * 0.8);

          // Ascenso lento y continuo con deriva diagonal natural
          float t = u_time * 0.14;
          vec2 flow = p * 2.15 + vec2(-t * 0.28, -t * 0.95);

          // Nivel 1 de Domain Warping (corrientes principales)
          vec2 q = vec2(
            fbm(flow + vec2(0.0, 0.0)),
            fbm(flow + vec2(5.2, 1.3))
          );

          // Nivel 2 de Domain Warping (volutas y filamentos sedosos)
          vec2 r = vec2(
            fbm(flow + 2.6 * q + vec2(1.7, 9.2) + 0.18 * t),
            fbm(flow + 2.6 * q + vec2(8.3, 2.8) - 0.14 * t)
          );

          float f = fbm(flow + 2.35 * r);

          // Realzar crestas y valles para simular filamentos reales de incienso/niebla
          float filaments = smoothstep(0.22, 0.84, f);
          float detail = smoothstep(0.35, 0.92, length(r) * 0.72);
          float smokeDensity = mix(filaments, filaments * detail * 1.45, 0.55);

          // Envolvente espacial: nace detrás del pedestal y se expande hacia arriba y a los lados
          float plumeWidth = mix(0.34, 0.92, pow(clamp(uv.y, 0.0, 1.0), 0.75));
          float horizMask = exp(-pow((uv.x - u_centerX) * aspect / plumeWidth, 2.0));
          float vertMask = smoothstep(0.0, 0.18, uv.y) * smoothstep(1.05, 0.15, uv.y);

          // Velo ambiental sutil en el centro-derecha para profundidad
          float ambientMask = exp(-pow((uv.x - (u_centerX - 0.08)) * aspect / 1.15, 2.0)) * 0.38;
          float spatialMask = clamp(horizMask * vertMask + ambientMask * vertMask, 0.0, 1.0);

          // Proteger legibilidad del texto a la izquierda en pantallas anchas
          float leftTextGuard = smoothstep(0.08, 0.42, uv.x);
          if (u_centerX < 0.55) {
            leftTextGuard = 1.0; // En móvil centrado
          }

          float alpha = smokeDensity * spatialMask * leftTextGuard;
          alpha = clamp(pow(alpha, 1.08) * 0.78, 0.0, 0.85);

          // Paleta de iluminación cinematográfica: gris plata frío + halo azul noche + destello dorado sutil
          vec3 coolSmoke = vec3(0.76, 0.82, 0.90);
          vec3 brightWisp = vec3(0.93, 0.95, 0.98);
          vec3 goldRim = vec3(0.84, 0.67, 0.36);

          vec3 col = mix(coolSmoke, brightWisp, smoothstep(0.45, 0.88, f));
          // Toque cálido sutil cerca de la base / luz de contorno
          float goldHint = smoothstep(0.55, 0.95, q.x) * (1.0 - uv.y * 0.75) * 0.24;
          col = mix(col, goldRim, goldHint);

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

            const elapsed = prefersReducedMotion ? 12.0 : (now - startTime) * 0.001 + 10.0;
            const effectiveCenterX = window.innerWidth < 1024 ? 0.5 : bottleCenterX;

            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform2f(resLoc, canvas.width, canvas.height);
            gl.uniform1f(timeLoc, elapsed);
            gl.uniform2f(mouseLoc, mouseCurrentRef.current.x, mouseCurrentRef.current.y);
            gl.uniform1f(centerXLoc, effectiveCenterX);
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

    // Fallback en Canvas 2D si WebGL no estuviera disponible
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const handleResize2D = () => resizeCanvas();
    window.addEventListener('resize', handleResize2D);

    const drawStaticFallback = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const grad = ctx.createRadialGradient(w * 0.68, h * 0.55, 20, w * 0.68, h * 0.55, w * 0.42);
      grad.addColorStop(0, 'rgba(200, 212, 228, 0.24)');
      grad.addColorStop(0.5, 'rgba(130, 145, 170, 0.10)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    };
    drawStaticFallback();

    return () => {
      disposed = true;
      window.removeEventListener('resize', handleResize2D);
    };
  }, [bottleCenterX]);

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
