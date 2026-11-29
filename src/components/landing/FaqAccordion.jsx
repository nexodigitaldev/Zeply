import React, { useState } from 'react';
import { 
  ChevronDown, 
  HelpCircle, 
  Sparkles, 
  MessageCircle, 
  CheckCircle2, 
  ShieldCheck, 
  DollarSign, 
  Truck, 
  BookOpen,
  ArrowRight
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'Todas las preguntas' },
  { id: 'whatsapp', label: 'Ventas por WhatsApp', icon: MessageCircle },
  { id: 'comisiones', label: 'Pagos & 0% Comisiones', icon: DollarSign },
  { id: 'envios', label: 'Envíos con Envía', icon: Truck },
  { id: 'revista', label: 'Revista PDF & Catálogo', icon: BookOpen },
];

const FAQS_DATA = [
  {
    category: 'whatsapp',
    q: '¿Cómo funciona exactamente el pedido por WhatsApp en Zeply?',
    a: 'El cliente entra a tu tienda online o revista PDF interactiva, selecciona el producto, elige color y talla, y hace clic en "Pedir por WhatsApp". El sistema arma un mensaje completamente redactado con la orden, nombre, ciudad, barrio, dirección de entrega y valor total. Tú solo recibes el mensaje en tu WhatsApp listo para confirmar y despachar.',
  },
  {
    category: 'comisiones',
    q: '¿Zeply cobra comisiones por cada venta que realizo?',
    a: 'Absolutamente no. En Zeply cobramos 0% de comisión por venta. El 100% del dinero de tus ventas ingresa directo a tu cuenta bancaria (Nequi, Daviplata, Bancolombia) o lo cobras contraentrega. Solo pagas la suscripción mensual fija de tu plan.',
  },
  {
    category: 'envios',
    q: '¿Cómo funciona la alianza logística con Envía?',
    a: 'Zeply cuenta con tarifas preferenciales y tiempos de entrega optimizados para despachos urbanos y nacionales con Envía, Coordinadora e Inter Rapidísimo. En tu panel administrativo puedes configurar costos por ciudad y activar la transportadora que prefieras.',
  },
  {
    category: 'revista',
    q: '¿Qué es la Revista Digital PDF y cómo la ven mis clientes?',
    a: 'Es una innovación exclusiva de Zeply inspirada en los catálogos de lujo. Nuestro sistema genera automáticamente una revista digital interactiva en PDF que tus clientes pueden hojear en su celular pasando las hojas con el dedo. Al tocar cualquier producto, se abre inmediatamente para pedirlo por WhatsApp sin salir de la revista.',
  },
  {
    category: 'comisiones',
    q: '¿Cómo recibo el dinero si el cliente paga con tarjeta o transferencia?',
    a: 'Puedes recibir pagos directos por transferencia a tus llaves de Nequi o Bancolombia, o cobrar contraentrega en efectivo cuando la transportadora entrega el paquete. No retenemos fondos ni aplicamos plazos de espera de 15 días como otras plataformas.',
  },
  {
    category: 'whatsapp',
    q: '¿Necesito tener WhatsApp Business o sirve WhatsApp normal?',
    a: 'Funciona perfecto con ambos. Puedes vincular tu número de WhatsApp personal o una línea de WhatsApp Business. Los pedidos llegarán directamente al número que configures en tu perfil.',
  },
  {
    category: 'revista',
    q: '¿Puedo conectar mi propio dominio (.com o .co)?',
    a: 'Sí. Tu tienda viene lista con una dirección oficial rápida (ejemplo: mitienda.zeply.co), pero a partir del Plan Pro puedes conectar fácilmente tu propio dominio personalizado (.com, .co, .store) para máxima presencia de marca.',
  },
  {
    category: 'comisiones',
    q: '¿Cómo funciona la prueba gratuita de 7 días?',
    a: 'Te registras en 2 minutos sin ingresar ninguna tarjeta de crédito. Obtienes acceso total e ilimitado a tu panel administrativo para subir productos, personalizar colores, banners y empezar a recibir pedidos de inmediato.',
  },
];

export default function FaqAccordion() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFaqs = selectedCategory === 'all'
    ? FAQS_DATA
    : FAQS_DATA.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="faq"
      style={{
        padding: '100px 24px',
        backgroundColor: '#ffffff',
        position: 'relative',
        borderTop: '1px solid #f1f5f9',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(300px, 380px) 1fr',
            gap: '50px',
            alignItems: 'flex-start',
          }}
          className="faq-two-columns"
        >
          {/* Columna Izquierda: Categorías y Tarjeta de Ayuda WhatsApp */}
          <div style={{ position: 'sticky', top: '110px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '9999px',
                backgroundColor: '#f0fdfa',
                border: '1px solid #ccfbf1',
                color: '#0d9488',
                fontSize: '0.82rem',
                fontWeight: 800,
                marginBottom: '14px',
              }}
            >
              <HelpCircle size={15} />
              <span>CENTRO DE RESPUESTAS</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.2vw, 2.6rem)',
                fontWeight: 800,
                color: '#0b1528',
                letterSpacing: '-0.02em',
                lineHeight: 1.18,
                marginBottom: '14px',
              }}
            >
              Preguntas Frecuentes
            </h2>

            <p style={{ fontSize: '0.96rem', color: '#64748b', lineHeight: 1.6, marginBottom: '28px' }}>
              Selecciona una categoría para resolver cualquier duda sobre cómo Zeply potencia tus ventas en Colombia.
            </p>

            {/* Categorías Interactivas */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '32px' }}>
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const Icon = cat.icon || Sparkles;

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setOpenIndex(0); // Abre la primera pregunta de la nueva categoría
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 18px',
                      borderRadius: '14px',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      backgroundColor: isActive ? '#0b1528' : '#f8fafc',
                      color: isActive ? '#ffffff' : '#475569',
                      border: isActive ? '1px solid #0b1528' : '1px solid #e2e8f0',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Icon size={16} color={isActive ? '#38bdf8' : '#64748b'} />
                      <span>{cat.label}</span>
                    </div>
                    {isActive && <span style={{ fontSize: '0.75rem', color: '#38bdf8' }}>●</span>}
                  </button>
                );
              })}
            </div>

            {/* Tarjeta de Soporte Humano WhatsApp */}
            <div
              style={{
                backgroundColor: '#f0fdfa',
                borderRadius: '20px',
                border: '1px solid #99f6e4',
                padding: '24px',
                boxShadow: '0 8px 24px rgba(20, 184, 166, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    boxShadow: '0 0 8px #10b981',
                  }}
                />
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f766e', textTransform: 'uppercase' }}>
                  Asesoría en Vivo
                </span>
              </div>

              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#134e4a', marginBottom: '6px' }}>
                ¿Tienes una duda específica?
              </h4>
              <p style={{ fontSize: '0.84rem', color: '#047857', lineHeight: 1.5, marginBottom: '16px' }}>
                Escríbenos directamente y un asesor te responde en menos de 2 minutos sin compromiso.
              </p>

              <a
                href="https://wa.me/573000000000?text=Hola,%20tengo%20una%20consulta%20sobre%20Zeply"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '12px',
                  borderRadius: '12px',
                  backgroundColor: '#25D366',
                  color: '#ffffff',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  textDecoration: 'none',
                  boxShadow: '0 4px 14px rgba(37, 211, 102, 0.3)',
                }}
              >
                <MessageCircle size={17} />
                <span>Hablar con un asesor</span>
              </a>
            </div>
          </div>

          {/* Columna Derecha: Acordeones de Preguntas y Respuestas */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    border: isOpen ? '2px solid #0ea5e9' : '1px solid #e2e8f0',
                    boxShadow: isOpen
                      ? '0 12px 30px rgba(14, 165, 233, 0.12)'
                      : '0 2px 8px rgba(15, 23, 42, 0.03)',
                    overflow: 'hidden',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '22px 24px',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: isOpen ? '#f0f9ff' : '#ffffff',
                      gap: '16px',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: isOpen ? '#0369a1' : '#0b1528',
                        lineHeight: 1.35,
                      }}
                    >
                      {faq.q}
                    </span>

                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: isOpen ? '#e0f2fe' : '#f1f5f9',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        color: isOpen ? '#0284c7' : '#64748b',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                      }}
                    >
                      <ChevronDown size={18} />
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: '0 24px 24px',
                        backgroundColor: '#f0f9ff',
                        color: '#334155',
                        fontSize: '0.94rem',
                        lineHeight: 1.65,
                        borderTop: '1px solid rgba(14, 165, 233, 0.12)',
                        paddingTop: '16px',
                      }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
