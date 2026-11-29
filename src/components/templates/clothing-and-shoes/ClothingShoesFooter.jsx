import React from 'react';
import { 
  Truck, 
  RefreshCw, 
  ShieldCheck, 
  CreditCard, 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  ArrowRight,
  ExternalLink,
  MessageCircle,
  Flame,
  Tag
} from 'lucide-react';

export default function ClothingShoesFooter({
  storeConfig,
  onSwitchTab,
  onOpenSizeGuide
}) {
  const storeName = storeConfig?.storeName || 'Urban Kicks & Wear';
  const logoInitial = storeConfig?.logoInitial || storeName.charAt(0).toUpperCase();
  const tagline = storeConfig?.tagline || 'Tienda Oficial de Calzado y Streetwear';
  const logoUrl = storeConfig?.logoUrl;
  const primaryColor = storeConfig?.primaryColor || '#0f172a';
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      style={{
        backgroundColor: '#090d16',
        color: '#94a3b8',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        marginTop: '60px',
        position: 'relative',
        zIndex: 10
      }}
    >
      {/* 1. Franja Superior de Beneficios / Confianza */}
      <div 
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: 'rgba(255, 255, 255, 0.02)',
          padding: '32px 20px'
        }}
      >
        <div 
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div 
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                color: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <Truck size={22} />
            </div>
            <div>
              <h4 style={{ color: '#ffffff', fontSize: '0.92rem', fontWeight: 800, margin: '0 0 2px' }}>
                Envíos a Toda Colombia
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: '#94a3b8' }}>
                Despacho prioritario en 24 a 48 horas hábiles
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div 
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                backgroundColor: 'rgba(225, 29, 72, 0.12)',
                color: '#f43f5e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <RefreshCw size={22} />
            </div>
            <div>
              <h4 style={{ color: '#ffffff', fontSize: '0.92rem', fontWeight: 800, margin: '0 0 2px' }}>
                Garantía de Calce y Talla
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: '#94a3b8' }}>
                30 días para cambios de talla sin complicaciones
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div 
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                backgroundColor: 'rgba(59, 130, 246, 0.12)',
                color: '#3b82f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <ShieldCheck size={22} />
            </div>
            <div>
              <h4 style={{ color: '#ffffff', fontSize: '0.92rem', fontWeight: 800, margin: '0 0 2px' }}>
                Compra 100% Protegida
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: '#94a3b8' }}>
                Pasarelas certificadas y pago contra entrega disponible
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div 
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                backgroundColor: 'rgba(245, 158, 11, 0.12)',
                color: '#f59e0b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <CreditCard size={22} />
            </div>
            <div>
              <h4 style={{ color: '#ffffff', fontSize: '0.92rem', fontWeight: 800, margin: '0 0 2px' }}>
                Pagos en Moneda Local (COP)
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: '#94a3b8' }}>
                PSE, Nequi, Bancolombia, Daviplata y Tarjetas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Cuerpo Principal de 4 Columnas */}
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '60px 20px 48px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px'
        }}
      >
        {/* Columna 1: Marca y Soporte */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={storeName}
                style={{ height: '42px', width: 'auto', maxWidth: '160px', objectFit: 'contain', borderRadius: '8px' }}
              />
            ) : (
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  backgroundColor: '#ffffff',
                  color: '#090d16',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.25rem'
                }}
              >
                {logoInitial}
              </div>
            )}
            <div>
              <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#ffffff', display: 'block', lineHeight: 1.1 }}>
                {storeName}
              </span>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#64748b', display: 'block', marginTop: '2px' }}>
                {tagline}
              </span>
            </div>
          </div>

          <p style={{ fontSize: '0.84rem', lineHeight: 1.6, color: '#94a3b8', marginBottom: '20px' }}>
            Tu destino oficial para calzado exclusivo, moda urbana streetwear y las mejores ofertas con garantía directa de fábrica.
          </p>

          <a
            href="https://wa.me/573000000000"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '12px',
              backgroundColor: '#16a34a',
              color: '#ffffff',
              fontSize: '0.84rem',
              fontWeight: 800,
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(22, 163, 74, 0.3)',
              transition: 'transform 0.2s'
            }}
          >
            <MessageCircle size={16} />
            <span>Atención WhatsApp 24/7</span>
          </a>
        </div>

        {/* Columna 2: Colecciones y Ofertas */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '18px' }}>
            Colecciones & Ofertas
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li>
              <button
                type="button"
                onClick={() => onSwitchTab('catalog')}
                style={{ background: 'none', border: 'none', padding: 0, color: '#cbd5e1', fontSize: '0.86rem', cursor: 'pointer', textAlign: 'left', transition: 'color 0.2s' }}
              >
                👟 Sneakers & Calzado Urbano
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSwitchTab('catalog', '2x1')}
                style={{ background: 'none', border: 'none', padding: 0, color: '#f43f5e', fontSize: '0.86rem', fontWeight: 700, cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <span>🔥 Colección 2x1 Flash</span>
                <span style={{ fontSize: '0.62rem', backgroundColor: '#e11d48', color: '#fff', padding: '2px 5px', borderRadius: '4px' }}>HOT</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSwitchTab('catalog', '40off')}
                style={{ background: 'none', border: 'none', padding: 0, color: '#fbbf24', fontSize: '0.86rem', fontWeight: 700, cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Flame size={14} />
                <span>Liquidación -40% en Prendas</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSwitchTab('catalog', 'envio-gratis')}
                style={{ background: 'none', border: 'none', padding: 0, color: '#34d399', fontSize: '0.86rem', fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
              >
                📦 Outfits con Envío Gratis
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSwitchTab('catalog')}
                style={{ background: 'none', border: 'none', padding: 0, color: '#cbd5e1', fontSize: '0.86rem', cursor: 'pointer', textAlign: 'left' }}
              >
                👕 Chaquetas, Hoodies & Camisetas
              </button>
            </li>
          </ul>
        </div>

        {/* Columna 3: Servicio al Cliente */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '18px' }}>
            Servicio al Cliente
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {onOpenSizeGuide && (
              <li>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  style={{ background: 'none', border: 'none', padding: 0, color: '#cbd5e1', fontSize: '0.86rem', cursor: 'pointer', textAlign: 'left' }}
                >
                  📏 Guía de Tallas (Calzado y Ropa)
                </button>
              </li>
            )}
            <li>
              <span style={{ color: '#cbd5e1', fontSize: '0.86rem' }}>
                🚚 Tiempos y Cobertura de Envíos
              </span>
            </li>
            <li>
              <span style={{ color: '#cbd5e1', fontSize: '0.86rem' }}>
                🔄 Políticas de Cambios y Devoluciones
              </span>
            </li>
            <li>
              <span style={{ color: '#cbd5e1', fontSize: '0.86rem' }}>
                🔒 Compra Segura y Privacidad de Datos
              </span>
            </li>
            <li>
              <span style={{ color: '#cbd5e1', fontSize: '0.86rem' }}>
                ❓ Preguntas Frecuentes (FAQ)
              </span>
            </li>
          </ul>
        </div>

        {/* Columna 4: Medios de Pago en Colombia y Seguridad */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '18px' }}>
            Medios de Pago Autorizados
          </h4>
          <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.5, marginBottom: '16px' }}>
            Aceptamos las principales formas de pago en Colombia para tu total tranquilidad:
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: '#ffffff', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800 }}>
              PSE
            </span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: '#e02424', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800 }}>
              Nequi
            </span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: '#facc15', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800 }}>
              Bancolombia
            </span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: '#ef4444', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800 }}>
              Daviplata
            </span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: '#60a5fa', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800 }}>
              Visa / Mastercard
            </span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: '#10b981', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800 }}>
              Pago Contra Entrega
            </span>
          </div>

          <div style={{ padding: '12px 14px', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldCheck size={20} color="#10b981" />
            <span style={{ fontSize: '0.75rem', color: '#cbd5e1', fontWeight: 600 }}>
              Certificado SSL 256-bit y Shopify Secure Checkout
            </span>
          </div>
        </div>
      </div>

      {/* 3. Barra de Derechos de Autor y Powered By */}
      <div 
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: '#05080f',
          padding: '20px'
        }}
      >
        <div 
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.8rem',
            color: '#64748b'
          }}
        >
          <div>
            © {currentYear} <strong>{storeName}</strong>. Todos los derechos reservados.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span>Tecnología e-commerce impulsada por <strong>Zeply</strong></span>
            <span>•</span>
            <a href="#terminos" style={{ color: '#94a3b8', textDecoration: 'none' }}>Términos</a>
            <span>•</span>
            <a href="#privacidad" style={{ color: '#94a3b8', textDecoration: 'none' }}>Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
