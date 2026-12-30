import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

// Recorrido guiado de primera vez al ingresar al panel de la tienda.
//
// - Se muestra una sola vez por tienda: al terminar o saltarlo guarda
//   localStorage `zeply_tour_done_<slug>`.
// - Para repetirlo, el padre cambia la prop `openSignal` (botón "Ver
//   recorrido guiado" -> setTourSignal((n) => n + 1)) y cada cambio lo
//   vuelve a abrir desde el primer paso, aunque ya se hubiera visto.
// - En cada paso llama `onNavigate(tab)` para cambiar de sección, si el
//   padre lo pasa. Sin onNavigate, el tour funciona como tarjetas centradas.
// - Resaltado: busca primero `[data-tour="<tab>"]`; si no existe, busca el
//   botón del menú lateral cuyo texto coincide con la sección. Si el
//   elemento no está visible (móvil, menú cerrado), muestra tarjeta
//   centrada sobre fondo oscurecido.

const STEPS = [
  {
    tab: 'overview',
    menuText: 'Dashboard',
    title: 'Resumen de tu tienda',
    text: 'Aquí ves cómo va tu tienda de un vistazo: ventas, pedidos y el estado general de tu negocio. Es la primera pantalla al entrar al panel.',
  },
  {
    tab: 'inventory',
    menuText: 'Inventario',
    title: 'Productos e inventario',
    text: 'Crea tus productos, ajusta precios y controla el stock desde Inventario. Con "+ Crear Producto" agregas uno nuevo con sus variantes de talla y color.',
  },
  {
    tab: 'orders',
    menuText: 'Pedidos',
    title: 'Pedidos',
    text: 'Todos los pedidos de tu tienda llegan aquí: los de WhatsApp y los de pago en línea. Desde cada pedido puedes ver el detalle y asignar la transportadora y la guía.',
  },
  {
    tab: 'themes',
    menuText: 'Temas',
    title: 'Temas y diseño',
    text: 'Elige el diseño de tu tienda y ajústalo a tu marca. También puedes crear banners promocionales para tu página principal.',
  },
  {
    tab: 'payments',
    menuText: 'Pasarelas',
    title: 'Pasarelas y pagos',
    text: 'Desde el Plan Starter conectas tu propia cuenta de Wompi, Mercado Pago o Bold para cobrar en línea; Wava (Nequi y Bre-B) está en activación. En el Plan Básico y en la prueba vendes con pedidos por WhatsApp.',
  },
  {
    tab: 'collaborators',
    menuText: 'Colaboradores',
    title: 'Colaboradores',
    text: 'Dale acceso a tu equipo con permisos por sección, sin que vean tus pasarelas ni tu plan. El Plan Starter incluye 1 colaborador y el Pro VIP hasta 3.',
  },
  {
    tab: 'plan',
    menuText: 'Mi Plan',
    title: 'Mi plan',
    text: 'Aquí ves tu plan actual, sus límites y puedes cambiar de plan cuando lo necesites: Básico $21.900, Starter $49.900 o Pro VIP $89.900 COP al mes.',
  },
];

function tourDoneKey(storeSlug) {
  return `zeply_tour_done_${storeSlug}`;
}

function findStepTarget(step) {
  if (typeof document === 'undefined') return null;
  // Si hay varios [data-tour] (botón del menú y contenedor de la sección),
  // se resalta el más pequeño visible: el botón del menú.
  const marked = [...document.querySelectorAll(`[data-tour="${step.tab}"]`)]
    .map((el) => ({ el, rect: visibleRect(el) }))
    .filter((x) => x.rect && x.rect.width <= window.innerWidth * 0.65)
    .sort((a, b) => a.rect.width * a.rect.height - b.rect.width * b.rect.height);
  if (marked.length) return marked[0].el;
  // Respaldo sin tocar el menú: botón cuyo texto nombra la sección.
  const buttons = document.querySelectorAll('button, a');
  for (const el of buttons) {
    const text = (el.textContent || '').trim();
    if (text && text.length <= 60 && text.includes(step.menuText) && visibleRect(el)) return el;
  }
  return null;
}

function visibleRect(el) {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  const inViewport =
    rect.width >= 40 && rect.height >= 20 &&
    rect.bottom > 0 && rect.right > 0 &&
    rect.top < window.innerHeight && rect.left < window.innerWidth;
  return inViewport ? rect : null;
}

export default function GuidedTour({ storeSlug, onNavigate, openSignal = 0, onClose }) {
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState(null);
  const cardRef = useRef(null);
  const navigateRef = useRef(onNavigate);
  navigateRef.current = onNavigate;

  // Primera vez por tienda: abrir solo si nunca se completó ni se saltó.
  useEffect(() => {
    if (!storeSlug) return undefined;
    let done = false;
    try { done = localStorage.getItem(tourDoneKey(storeSlug)) === '1'; } catch { done = false; }
    if (done) return undefined;
    const timer = setTimeout(() => setIsOpen(true), 700);
    return () => clearTimeout(timer);
  }, [storeSlug]);

  // Repetición manual: cada cambio de openSignal (desde 1) lo reabre.
  const firstSignal = useRef(openSignal);
  useEffect(() => {
    if (openSignal !== firstSignal.current) setIsOpen(true);
  }, [openSignal]);

  const close = useCallback(() => {
    if (storeSlug) {
      try { localStorage.setItem(tourDoneKey(storeSlug), '1'); } catch { /* sin almacenamiento */ }
    }
    setIsOpen(false);
    setStepIndex(0);
    setTargetRect(null);
    onClose?.();
    navigateRef.current?.('overview');
  }, [onClose, storeSlug]);

  // Al abrir (primera vez o repetición) empezar desde el primer paso.
  useEffect(() => {
    if (isOpen) setStepIndex(0);
  }, [isOpen]);

  // Cambiar de sección y ubicar el elemento a resaltar. Se espera un poco
  // a que la sección nueva pinte antes de medir.
  useEffect(() => {
    if (!isOpen) return undefined;
    const step = STEPS[stepIndex];
    navigateRef.current?.(step.tab);
    setTargetRect(null);
    let cancelled = false;
    const measure = () => {
      if (cancelled) return;
      setTargetRect(visibleRect(findStepTarget(step)));
    };
    const timer = setTimeout(measure, 380);
    const onResize = () => measure();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onResize, true);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onResize, true);
    };
  }, [isOpen, stepIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;
    cardRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
      if (e.key === 'ArrowLeft') setStepIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  if (!isOpen) return null;

  const step = STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === STEPS.length - 1;
  const cardWidth = 380;

  // Posición de la tarjeta: junto al elemento resaltado si cabe; si no,
  // centrada. En pantallas angostas siempre centrada abajo.
  let cardStyle = {
    position: 'fixed', left: '50%', top: '50%',
    transform: 'translate(-50%, -50%)',
    width: `min(${cardWidth}px, calc(100vw - 32px))`,
  };
  if (targetRect && window.innerWidth >= 760) {
    const spaceRight = window.innerWidth - targetRect.right;
    const left = spaceRight >= cardWidth + 40
      ? targetRect.right + 20
      : Math.max(16, targetRect.left - cardWidth - 20);
    const top = Math.min(
      Math.max(16, targetRect.top),
      Math.max(16, window.innerHeight - 340),
    );
    cardStyle = { position: 'fixed', left: `${left}px`, top: `${top}px`, width: `${cardWidth}px` };
  }

  return (
    <div role="dialog" aria-modal="true" aria-label="Recorrido guiado del panel" style={{ position: 'fixed', inset: 0, zIndex: 300 }}>
      {targetRect ? (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: `${targetRect.left - 6}px`,
            top: `${targetRect.top - 6}px`,
            width: `${targetRect.width + 12}px`,
            height: `${targetRect.height + 12}px`,
            borderRadius: '14px',
            border: '2px solid #16C79A',
            boxShadow: '0 0 0 9999px rgba(7, 17, 31, 0.62)',
            pointerEvents: 'none',
            transition: 'all 0.25s ease',
          }}
        />
      ) : (
        <div aria-hidden="true" style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(7, 17, 31, 0.62)' }} />
      )}

      <div
        ref={cardRef}
        tabIndex={-1}
        style={{
          ...cardStyle,
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          border: '1px solid #e2e8f0',
          padding: '26px 26px 22px',
          boxShadow: '0 24px 60px rgba(7, 17, 31, 0.35)',
          outline: 'none',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#0647E8', backgroundColor: '#eef4ff', padding: '3px 9px', borderRadius: '999px' }}>
            Paso {stepIndex + 1} de {STEPS.length}
          </span>
          <button
            type="button"
            onClick={close}
            aria-label="Saltar recorrido"
            style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer', padding: '2px', display: 'flex' }}
          >
            <X size={18} />
          </button>
        </div>

        <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#07111F', margin: '0 0 8px', fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>
          {step.title}
        </h3>
        <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.6, margin: '0 0 18px' }}>
          {step.text}
        </p>

        <div style={{ display: 'flex', gap: '6px', marginBottom: '18px' }} aria-hidden="true">
          {STEPS.map((s, i) => (
            <span
              key={s.tab}
              style={{
                height: '5px', flex: 1, borderRadius: '999px',
                backgroundColor: i <= stepIndex ? '#16C79A' : '#e2e8f0',
              }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={close}
            style={{ border: 'none', background: 'none', color: '#64748b', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', padding: '10px 4px' }}
          >
            Saltar
          </button>
          <div style={{ flex: 1 }} />
          {!isFirst && (
            <button
              type="button"
              onClick={() => setStepIndex((i) => Math.max(i - 1, 0))}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                padding: '11px 18px', borderRadius: '12px',
                border: '1px solid #cbd5e1', backgroundColor: '#ffffff',
                color: '#07111F', fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer',
              }}
            >
              <ArrowLeft size={15} /> Anterior
            </button>
          )}
          <button
            type="button"
            onClick={() => (isLast ? close() : setStepIndex((i) => Math.min(i + 1, STEPS.length - 1)))}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '11px 20px', borderRadius: '12px', border: 'none',
              backgroundColor: '#0647E8', color: '#ffffff',
              fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer',
            }}
          >
            {isLast ? 'Terminar' : 'Siguiente'} {!isLast && <ArrowRight size={15} />}
          </button>
        </div>
      </div>
    </div>
  );
}
