import React, { useState } from 'react';
import { 
  ChevronDown, 
  HelpCircle, 
  MessageCircle, 
  ArrowRight
} from 'lucide-react';

const FAQS_DATA = [
  // Columna Izquierda (1 a 6)
  {
    q: '¿Cómo funciona exactamente el pedido por WhatsApp en Zeply?',
    a: 'El cliente entra a tu tienda online o catálogo, selecciona sus productos con tallas y colores, y hace clic en "Pedir por WhatsApp". El sistema redacta y estructura la orden con nombre, dirección, barrio, ciudad y monto total, listo para que solo confirmes el despacho.',
  },
  {
    q: '¿Necesito tener WhatsApp Business o puedo usar mi número normal?',
    a: 'Funciona al 100% con ambos. Puedes vincular tu número de WhatsApp personal o una línea de WhatsApp Business. Los pedidos llegarán directamente a la línea configurada en tu panel en segundos.',
  },
  {
    q: '¿Cómo me ayuda Zeply a no perder clientes en las noches o fines de semana?',
    a: 'Cuando un cliente te escribe a altas horas y tardas en responder, el 65% se va a comprar a otra parte. Con Zeply tu tienda web está activa las 24 horas recibiendo pedidos estructurados listos para ser despachados cuando abras tu negocio.',
  },
  {
    q: '¿Puedo enviar notificaciones automáticas de estado a mis clientes?',
    a: 'Sí. Desde tu panel administrativo puedes cambiar el estado de cualquier pedido (Confirmado, En Camino / Despachado, Entregado) y presionar "Notificar WhatsApp" para enviar mensajes profesionales pre-redactados con el número de guía de la transportadora.',
  },
  {
    q: '¿Zeply cobra comisiones por cada venta que realizo?',
    a: 'Absolutamente no. En Zeply cobramos 0% de comisión por venta. El 100% del dinero de tus ventas ingresa directo a tu cuenta bancaria (Nequi, Daviplata, Bancolombia) o lo cobras contraentrega. Solo pagas la suscripción mensual fija de tu plan.',
  },
  {
    q: '¿Cómo recibo el dinero si el cliente paga con transferencia o contraentrega?',
    a: 'Tú tienes el control total. Puedes recibir transferencias inmediatas a tus llaves de Nequi o cuentas Bancolombia sin intermediarios, o activar el pago contraentrega en efectivo para que la transportadora te liquide tus recaudos directamente.',
  },

  // Columna Derecha (7 a 12)
  {
    q: '¿Hay costos ocultos o cargos sorpresa por visitas?',
    a: 'Ninguno. No cobramos por visitas recibidas, no cobramos por pedidos recibidos, ni por ancho de banda. Tu tarifa mensual en pesos colombianos es fija, clara y transparente.',
  },
  {
    q: '¿Cómo funciona la alianza logística con Envía?',
    a: 'Zeply cuenta con tarifas preferenciales corporativas con descuento para despachos urbanos y nacionales con Envía, Coordinadora e Inter Rapidísimo. Puedes programar recogidas en tu puerta sin costo adicional y gestionar los envíos desde tu panel.',
  },
  {
    q: '¿Puedo configurar precios de envío diferentes por cada ciudad o barrio?',
    a: 'Sí. En tu módulo de "Envíos & Transportadoras" puedes definir tarifas personalizadas (ej. Bogotá $9.500 COP, Medellín $12.000 COP, Domicilio Moto $8.000 COP) y configurar entregas gratis a partir del monto de compra que elijas.',
  },
  {
    q: '¿Cómo se le cobra el envío al cliente en el carrito?',
    a: 'Cuando el comprador selecciona su ciudad y escribe su barrio en el carrito, el sistema calcula automáticamente el costo de flete correspondiente y lo suma al total del pedido que te envía a WhatsApp.',
  },
  {
    q: '¿Puedo conectar mi propio dominio personalizado (.com o .co)?',
    a: 'Sí. Tu tienda viene lista con una dirección oficial rápida (ejemplo: mitienda.zeply.co), pero a partir del Plan Pro puedes conectar fácilmente tu propio dominio personalizado (.com, .co, .store) para máxima presencia de marca.',
  },
  {
    q: '¿Cómo funciona la prueba gratuita de 7 días?',
    a: 'Te registras en menos de 2 minutos sin ingresar ninguna tarjeta de crédito. Obtienes acceso total e ilimitado a tu panel administrativo para subir productos, personalizar colores, banners y empezar a recibir pedidos de inmediato.',
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(-1);

  const leftColFaqs = FAQS_DATA.slice(0, 6);
  const rightColFaqs = FAQS_DATA.slice(6, 12);

  const renderFaqCard = (faq, idx) => {
    const isOpen = openIndex === idx;

    return (
      <div
        key={idx}
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          border: isOpen ? '2px solid #0050f0' : '1px solid #e2e8f0',
          boxShadow: isOpen
            ? '0 10px 25px rgba(0, 80, 240, 0.08)'
            : '0 2px 6px rgba(15, 23, 42, 0.02)',
          overflow: 'hidden',
          transition: 'all 0.25s ease',
          marginBottom: '14px',
        }}
      >
        <button
          onClick={() => setOpenIndex(isOpen ? -1 : idx)}
          style={{
            width: '100%',
            padding: '18px 20px',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: isOpen ? '#f8fafc' : '#ffffff',
            gap: '14px',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '0.96rem',
              fontWeight: 800,
              color: isOpen ? '#0050f0' : '#0b1528',
              lineHeight: 1.35,
            }}
          >
            {faq.q}
          </span>

          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: isOpen ? '#dbeafe' : '#f1f5f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              color: isOpen ? '#0050f0' : '#64748b',
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.25s ease',
            }}
          >
            <ChevronDown size={16} />
          </div>
        </button>

        {isOpen && (
          <div
            style={{
              padding: '0 20px 20px',
              backgroundColor: '#f8fafc',
              color: '#475569',
              fontSize: '0.88rem',
              lineHeight: 1.6,
              borderTop: '1px solid #f1f5f9',
              paddingTop: '12px',
            }}
          >
            {faq.a}
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      id="faq"
      className="faq-section-wrapper"
      style={{
        padding: '90px 24px 110px',
        backgroundColor: '#fafcfd',
        position: 'relative',
        borderTop: '1px solid #f1f5f9',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {/* Cabecera Centrada de Preguntas Frecuentes */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 48px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 14px',
              borderRadius: '9999px',
              backgroundColor: '#eff6ff',
              border: '1px solid #bfdbfe',
              color: '#0050f0',
              fontSize: '0.8rem',
              fontWeight: 800,
              marginBottom: '12px',
            }}
          >
            <HelpCircle size={15} />
            <span>CENTRO DE RESPUESTAS</span>
          </div>

          <h2
            style={{
              fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: 'clamp(2.1rem, 3.8vw, 2.9rem)',
              fontWeight: 900,
              color: '#0b1528',
              letterSpacing: '-0.025em',
              margin: '0 0 12px',
            }}
          >
            Preguntas Frecuentes
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              color: '#64748b',
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            Todo lo que necesitas saber sobre tu tienda online, embudos de venta y cómo vender más por WhatsApp sin comisiones.
          </p>
        </div>

        {/* 2 COLUMNAS PERFECTAMENTE EQUILIBRADAS (6 PREGUNTAS A LA IZQUIERDA Y 6 A LA DERECHA) */}
        <div
          className="landing-faq-grid"
          style={{
            marginBottom: '48px',
          }}
        >
          {/* Columna Izquierda (Preguntas 1 a 6) */}
          <div style={{ minWidth: 0 }}>
            {leftColFaqs.map((faq, idx) => renderFaqCard(faq, idx))}
          </div>

          {/* Columna Derecha (Preguntas 7 a 12) */}
          <div style={{ minWidth: 0 }}>
            {rightColFaqs.map((faq, idx) => renderFaqCard(faq, idx + 6))}
          </div>
        </div>

        {/* Banner Inferior de Asesoría en Vivo y Prueba Gratuita */}
        <div
          className="faq-bottom-banner"
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            border: '1px solid #e2e8f0',
            padding: '30px 36px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#16a34a', boxShadow: '0 0 8px #16a34a' }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#166534', textTransform: 'uppercase' }}>
                Asesoría Humana en Vivo • Respuesta en 2 Minutos
              </span>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0b1528', margin: '0 0 4px' }}>
              ¿Tienes una pregunta específica sobre tu negocio?
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#64748b', margin: 0 }}>
              Habla directamente con un especialista de Zeply por WhatsApp y te ayudamos a configurar tu tienda hoy mismo.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href="https://wa.me/573124567890?text=Hola,%20tengo%20una%20duda%20sobre%20Zeply%20para%20mi%20tienda"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 24px',
                borderRadius: '9999px',
                backgroundColor: '#16a34a',
                color: '#ffffff',
                fontSize: '0.92rem',
                fontWeight: 800,
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(22, 163, 74, 0.3)',
              }}
            >
              <MessageCircle size={18} />
              <span>Hablar con un Asesor por WhatsApp</span>
            </a>

            <a
              href="/registro"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 24px',
                borderRadius: '9999px',
                backgroundColor: '#0050f0',
                color: '#ffffff',
                fontSize: '0.92rem',
                fontWeight: 800,
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(0, 80, 240, 0.3)',
              }}
            >
              <span>Crear mi Tienda Gratis (7 Días)</span>
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 767px) {
          .faq-section-wrapper {
            padding: 60px 16px 72px !important;
          }
          .faq-bottom-banner {
            padding: 22px 18px !important;
          }
        }
      `}</style>
    </section>
  );
}
