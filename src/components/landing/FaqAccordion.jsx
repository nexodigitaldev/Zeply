import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { C, FONT_DISPLAY, Reveal, SectionHead, wrap } from './theme';

const FAQS = [
  {
    q: '¿Cómo vendo con Zeply: por WhatsApp o en automático?',
    a: 'De las dos formas, según tu plan. En todos los planes recibes pedidos estructurados en tu WhatsApp. En el plan Pro VIP además vendes en automático en línea con checkout y pasarelas de pago (Wompi, PSE, Nequi), las 24 horas.',
  },
  {
    q: '¿Zeply cobra comisiones por cada venta?',
    a: 'No. Zeply cobra 0% de comisión por venta. El dinero de tus productos es tuyo; solo pagas la mensualidad de tu plan en pesos colombianos.',
  },
  {
    q: '¿Qué es la revista digital Flipbook 3D?',
    a: 'Es tu catálogo como revista digital interactiva: tus clientes la hojean y tocan un producto para pedirlo. Está incluida desde el plan Starter.',
  },
  {
    q: '¿Cuántos productos puedo subir?',
    a: 'Depende de tu plan: hasta 30 productos en Básico, hasta 100 en Starter y más de 200 / catálogo ilimitado en Pro VIP.',
  },
  {
    q: '¿Puedo usar mi propio dominio?',
    a: 'Sí, desde el plan Starter puedes conectar tu dominio propio (.com, .co). En el plan Básico tu tienda usa un subdominio de Zeply.',
  },
  {
    q: '¿Puedo probar Zeply gratis antes de pagar?',
    a: 'Sí. Tienes 7 días de prueba gratuita sin ingresar tarjeta de crédito: crea tu tienda, sube tus productos y empieza a recibir pedidos hoy mismo.',
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" style={{ backgroundColor: C.fondo, padding: '64px 0' }}>
      <div style={{ ...wrap, maxWidth: 820 }}>
        <SectionHead eyebrow="Preguntas frecuentes" title="Lo que necesitas saber" />
        <Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} style={{ backgroundColor: C.blanco, border: `1px solid ${C.borde}`, borderRadius: 14, overflow: 'hidden' }}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}
                    style={{
                      width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14,
                      background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
                      padding: '18px 20px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: '0.98rem', color: C.tinta,
                    }}>
                    {f.q}
                    <ChevronDown size={20} color={C.azul} style={{ flexShrink: 0, transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }} />
                  </button>
                  {isOpen && (
                    <p style={{ margin: 0, padding: '0 20px 20px', fontSize: '0.94rem', lineHeight: 1.65, color: C.textoSuave }}>{f.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
