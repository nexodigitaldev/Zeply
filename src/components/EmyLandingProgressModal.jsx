import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, Gift, ArrowRight } from 'lucide-react';

export default function EmyLandingProgressModal({
  productName = 'Producto Seleccionado',
  paletteName = 'Premium grafito',
  angleName = 'Dolor diario',
  isOpen = false,
  onFinish = () => {},
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(15);

  useEffect(() => {
    if (!isOpen) {
      setStepIndex(0);
      setProgressPercent(15);
      return;
    }

    const t1 = setTimeout(() => {
      setStepIndex(1);
      setProgressPercent(40);
    }, 700);

    const t2 = setTimeout(() => {
      setStepIndex(2);
      setProgressPercent(70);
    }, 1500);

    const t3 = setTimeout(() => {
      setStepIndex(3);
      setProgressPercent(95);
    }, 2200);

    const t4 = setTimeout(() => {
      setStepIndex(4);
      setProgressPercent(100);
      setTimeout(() => {
        onFinish();
      }, 500);
    }, 3000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const steps = [
    { title: 'Producto leído' },
    { title: 'Diseñando tu sesión de fotos...' },
    { title: 'Escribiendo los textos de venta' },
    { title: 'Armando las secciones' },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 140,
        backgroundColor: 'rgba(5, 14, 20, 0.88)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '680px',
          backgroundColor: '#091f29',
          borderRadius: '24px',
          border: '1px solid #143542',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)',
          overflow: 'hidden',
          color: '#ffffff',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del Modal */}
        <div style={{ padding: '28px 32px 20px', borderBottom: '1px solid #132d38' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                backgroundColor: 'rgba(20, 184, 166, 0.15)',
                border: '1px solid rgba(20, 184, 166, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#2dd4bf',
                flexShrink: 0,
              }}
            >
              <Sparkles size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#f1f5f9', margin: '0 0 4px', letterSpacing: '-0.3px' }}>
                Creando tu landing...
              </h2>
              <p style={{ fontSize: '0.82rem', color: '#94a3b8', margin: 0 }}>
                {productName} · <span style={{ color: '#2dd4bf', fontWeight: 700 }}>{paletteName}</span> · <span style={{ color: '#38bdf8', fontWeight: 700 }}>{angleName}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Cuerpo: Mockup animado a la izquierda + Pasos a la derecha */}
        <div
          style={{
            padding: '32px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          {/* Mockup Card Animada estilo EmyCommerce */}
          <div
            style={{
              backgroundColor: '#0c2734',
              borderRadius: '20px',
              border: '1.5px solid #164254',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
            }}
          >
            {/* Pill PAGO CONTRA ENTREGA */}
            <div
              style={{
                backgroundColor: 'rgba(20, 184, 166, 0.25)',
                color: '#2dd4bf',
                padding: '6px 12px',
                borderRadius: '999px',
                fontSize: '0.68rem',
                fontWeight: 900,
                textAlign: 'center',
                letterSpacing: '1px',
              }}
            >
              PAGO CONTRA ENTREGA
            </div>

            {/* Imagen Mockup con Pulso */}
            <div
              style={{
                height: '140px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #133a4c 0%, #0d2836 100%)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(90deg, transparent 0%, rgba(45, 212, 191, 0.15) 50%, transparent 100%)',
                  animation: 'shimmerMockup 2s infinite',
                }}
              />
            </div>

            {/* Skeleton Bars Cyan */}
            <div style={{ height: '8px', backgroundColor: '#2dd4bf', borderRadius: '4px', width: '85%' }} />
            <div style={{ height: '8px', backgroundColor: 'rgba(45, 212, 191, 0.5)', borderRadius: '4px', width: '65%' }} />
            <div style={{ height: '6px', backgroundColor: '#164254', borderRadius: '4px', width: '90%' }} />
          </div>

          {/* Checklist de 4 Pasos */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {steps.map((s, idx) => {
              const isDone = stepIndex > idx;
              const isCurrent = stepIndex === idx;

              return (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: isDone
                        ? '#10b981'
                        : isCurrent
                        ? 'rgba(45, 212, 191, 0.2)'
                        : '#143542',
                      color: isDone ? '#ffffff' : isCurrent ? '#2dd4bf' : '#64748b',
                      border: isCurrent ? '2px solid #2dd4bf' : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.78rem',
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {isDone ? (
                      '✓'
                    ) : isCurrent ? (
                      <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>⟳</span>
                    ) : (
                      idx + 1
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: '0.92rem',
                      fontWeight: isCurrent || isDone ? 800 : 600,
                      color: isDone ? '#10b981' : isCurrent ? '#f1f5f9' : '#64748b',
                    }}
                  >
                    {s.title}
                  </span>
                </div>
              );
            })}

            {/* Barra de Progreso Cyan */}
            <div style={{ marginTop: '14px' }}>
              <div
                style={{
                  width: '100%',
                  height: '6px',
                  backgroundColor: '#143542',
                  borderRadius: '999px',
                  overflow: 'hidden',
                  marginBottom: '10px',
                }}
              >
                <div
                  style={{
                    width: `${progressPercent}%`,
                    height: '100%',
                    backgroundColor: '#06b6d4',
                    borderRadius: '999px',
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                  Tiempo estimado: ~1 minuto
                </span>
                <span
                  style={{
                    backgroundColor: 'rgba(6, 182, 212, 0.15)',
                    color: '#22d3ee',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    padding: '3px 10px',
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Gift size={12} />
                  <span>2 de regalo</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer del Modal */}
        <div
          style={{
            padding: '18px 32px',
            backgroundColor: '#071720',
            borderTop: '1px solid #132d38',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
          }}
        >
          <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0, maxWidth: '360px', lineHeight: 1.4 }}>
            Puedes salir sin perder nada. Te avisamos aquí y en tu lista de landings cuando esté lista.
          </p>

          <button
            type="button"
            onClick={onFinish}
            style={{
              padding: '10px 18px',
              borderRadius: '999px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#ffffff',
              fontSize: '0.82rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>Ver mi landing</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes shimmerMockup {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
