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
  // WhatsApp
  {
    category: 'whatsapp',
    q: '¿Cómo funciona exactamente el pedido por WhatsApp en Zeply?',
    a: 'El cliente entra a tu tienda online o revista PDF interactiva, selecciona el producto, elige color y talla, y hace clic en "Pedir por WhatsApp". El sistema arma un mensaje completamente redactado con la orden, nombre, ciudad, barrio, dirección de entrega y valor total. Tú solo recibes el mensaje en tu WhatsApp listo para confirmar y despachar.',
  },
  {
    category: 'whatsapp',
    q: '¿Necesito tener WhatsApp Business o puedo usar mi número normal?',
    a: 'Funciona al 100% con ambos. Puedes vincular tu número de WhatsApp personal o una línea de WhatsApp Business. Los pedidos llegarán directamente al número que configures en tu perfil de tienda en segundos.',
  },
  {
    category: 'whatsapp',
    q: '¿Cómo me ayuda Zeply a no perder clientes en las noches o fines de semana?',
    a: 'Cuando un cliente te escribe a las 11:00 PM y tardas 15 minutos en responder, el 65% se cansa y le compra a otro. Con Zeply tu tienda web y catálogo están activos las 24 horas. El comprador navega, arma su pedido completo y te lo deja listo en WhatsApp para que tú lo confirmes cuando estés disponible.',
  },
  {
    category: 'whatsapp',
    q: '¿Puedo enviar notificaciones automáticas de estado a mis clientes?',
    a: 'Sí. Desde tu panel administrativo puedes cambiar el estado de cualquier orden (Confirmado, En Camino / Despachado, Entregado) y presionar "Notificar WhatsApp" para enviar mensajes profesionales pre-redactados con el número de guía de la transportadora.',
  },

  // Comisiones & Pagos
  {
    category: 'comisiones',
    q: '¿Zeply cobra comisiones por cada venta que realizo?',
    a: 'Absolutamente no. En Zeply cobramos 0% de comisión por venta. El 100% del dinero de tus ventas ingresa directo a tu cuenta bancaria (Nequi, Daviplata, Bancolombia) o lo cobras contraentrega. Solo pagas la suscripción mensual fija de tu plan.',
  },
  {
    category: 'comisiones',
    q: '¿Cómo recibo el dinero si el cliente paga con transferencia o contraentrega?',
    a: 'Tú tienes el control total. Puedes recibir transferencias inmediatas a tus llaves de Nequi o cuentas Bancolombia sin pasarelas intermediarias, o activar el pago contraentrega en efectivo para que la transportadora te liquide tus recaudos directamente.',
  },
  {
    category: 'comisiones',
    q: '¿Hay costos ocultos o cargos sorpresa por visitas?',
    a: 'Ninguno. No cobramos por visitas, no cobramos por pedidos recibidos, ni por ancho de banda. Tu tarifa mensual en pesos colombianos es fija y transparente.',
  },
  {
    category: 'comisiones',
    q: '¿Cómo funciona la prueba gratuita de 7 días?',
    a: 'Te registras en menos de 2 minutos sin ingresar ninguna tarjeta de crédito. Obtienes acceso total e ilimitado a tu panel administrativo para subir productos, personalizar colores, banners y empezar a recibir pedidos de inmediato.',
  },

  // Envíos & Transportadoras
  {
    category: 'envios',
    q: '¿Cómo funciona la alianza logística con Envía?',
    a: 'Zeply cuenta con tarifas preferenciales corporativas con descuento para despachos urbanos y nacionales con Envía, Coordinadora e Inter Rapidísimo. Puedes programar recogidas en tu puerta sin costo adicional y gestionar los envíos desde tu panel.',
  },
  {
    category: 'envios',
    q: '¿Puedo configurar precios de envío diferentes por cada ciudad o barrio?',
    a: 'Sí. En tu módulo de "Envíos & Transportadoras" puedes definir tarifas personalizadas (ej. Bogotá $9.500 COP, Medellín $12.000 COP, Domicilio Moto $8.000 COP) y configurar entregas gratis a partir del monto de compra que elijas.',
  },
  {
    category: 'envios',
    q: '¿Cómo se le cobra el envío al cliente en el carrito?',
    a: 'Cuando el comprador selecciona su ciudad y escribe su barrio en el carrito, el sistema calcula automáticamente el costo de flete correspondiente y lo suma al total del pedido que te envía a WhatsApp.',
  },
  {
    category: 'envios',
    q: '¿Puedo usar mis propios domiciliarios en moto?',
    a: 'Claro que sí. Puedes activar la opción "Domicilio Express en Moto" o agregar cualquier transportadora local personalizada para despachos rápidos el mismo día en tu ciudad.',
  },

  // Revista PDF & Catálogo
  {
    category: 'revista',
    q: '¿Qué es la Revista Digital PDF y cómo la ven mis clientes?',
    a: 'Es una innovación exclusiva de Zeply inspirada en los catálogos de lujo estilo Avon o Ésika. El sistema genera automáticamente una revista digital interactiva en PDF que tus clientes pueden hojear en su celular pasando las hojas con el dedo. Al tocar cualquier producto, se abre inmediatamente para pedirlo por WhatsApp.',
  },
  {
    category: 'revista',
    q: '¿Puedo conectar mi propio dominio (.com o .co)?',
    a: 'Sí. Tu tienda viene lista con una dirección oficial rápida (ejemplo: mitienda.zeply.co), pero a partir del Plan Pro puedes conectar fácilmente tu propio dominio personalizado (.com, .co, .store) para máxima presencia de marca.',
  },
  {
    category: 'revista',
    q: '¿Cómo actualizo los precios y fotos de mi catálogo?',
    a: 'Cualquier cambio que realices en tu panel de control (precio, descuento, fotos o stock) se refleja al instante tanto en tu tienda web como en tu revista digital PDF sin necesidad de reprogramar nada.',
  },
  {
    category: 'revista',
    q: '¿Puedo subir videos o múltiples fotos por producto?',
    a: 'Sí. Cada producto admite foto principal, fotos secundarias para diferentes ángulos y vinculación de fotos a colores específicos para que el cliente vea la prenda exacta al elegir su color favorito.',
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
        padding: '90px 24px',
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
            gridTemplateColumns: 'minmax(280px, 360px) 1fr',
            gap: '40px',
            alignItems: 'stretch',
          }}
          className="faq-two-columns"
        >
          {/* Columna Izquierda: Categorías y Tarjeta de Ayuda WhatsApp */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '9999px',
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                color: '#0050f0',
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
                fontWeight: 900,
                color: '#0b1528',
                letterSpacing: '-0.02em',
                lineHeight: 1.18,
                marginBottom: '14px',
              }}
            >
              Preguntas Frecuentes
            </h2>

            <p style={{ fontSize: '0.96rem', color: '#64748b', lineHeight: 1.6, marginBottom: '24px' }}>
              Selecciona una categoría para resolver cualquier duda sobre cómo Zeply potencia tus ventas en Colombia.
            </p>

            {/* Categorías Interactivas */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '28px' }}>
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const Icon = cat.icon || Sparkles;

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setOpenIndex(0);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 18px',
                      borderRadius: '14px',
                      fontSize: '0.9rem',
                      fontWeight: 800,
                      backgroundColor: isActive ? '#0050f0' : '#f8fafc',
                      color: isActive ? '#ffffff' : '#475569',
                      border: isActive ? '1px solid #0050f0' : '1px solid #e2e8f0',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Icon size={16} color={isActive ? '#ffffff' : '#64748b'} />
                      <span>{cat.label}</span>
                    </div>
                    {isActive && <span style={{ fontSize: '0.75rem', color: '#ffffff' }}>●</span>}
                  </button>
                );
              })}
            </div>

            {/* Tarjeta de Soporte Humano WhatsApp */}
            <div
              style={{
                backgroundColor: '#f0fdf4',
                borderRadius: '20px',
                border: '1px solid #bbf7d0',
                padding: '22px',
                boxShadow: '0 6px 20px rgba(16, 185, 129, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#16a34a',
                    boxShadow: '0 0 8px #16a34a',
                  }}
                />
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#166534', textTransform: 'uppercase' }}>
                  Asesoría en Vivo
                </span>
              </div>

              <h4 style={{ fontSize: '1rem', fontWeight: 900, color: '#14532d', marginBottom: '6px' }}>
                ¿Tienes una duda puntual?
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#166534', lineHeight: 1.5, marginBottom: '14px' }}>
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
                  padding: '11px',
                  borderRadius: '10px',
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  fontSize: '0.86rem',
                  fontWeight: 800,
                  textDecoration: 'none',
                  boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)',
                }}
              >
                <MessageCircle size={16} />
                <span>Hablar con un asesor</span>
              </a>
            </div>
          </div>

          {/* Columna Derecha: Acordeones de Preguntas y Respuestas sin espacios en blanco */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '18px',
                    border: isOpen ? '2px solid #0050f0' : '1px solid #e2e8f0',
                    boxShadow: isOpen
                      ? '0 10px 25px rgba(0, 80, 240, 0.1)'
                      : '0 2px 6px rgba(15, 23, 42, 0.02)',
                    overflow: 'hidden',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '20px 22px',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: isOpen ? '#f8fafc' : '#ffffff',
                      gap: '16px',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.02rem',
                        fontWeight: 800,
                        color: isOpen ? '#0050f0' : '#0b1528',
                        lineHeight: 1.35,
                      }}
                    >
                      {faq.q}
                    </span>

                    <div
                      style={{
                        width: '30px',
                        height: '30px',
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
                      <ChevronDown size={17} />
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: '0 22px 22px',
                        backgroundColor: '#f8fafc',
                        color: '#475569',
                        fontSize: '0.92rem',
                        lineHeight: 1.65,
                        borderTop: '1px solid #f1f5f9',
                        paddingTop: '14px',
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
