import React, { useState, useEffect } from 'react';
import { ShoppingBag, Flame, Menu, X } from 'lucide-react';

export default function ClothingShoesHeader({
  storeConfig,
  currentTab,
  onSwitchTab,
  onOpenCart,
  cartItemsCount,
  cartBadgeBounce = false
}) {
  const storeName = storeConfig?.storeName || 'TIENDA OFICIAL';
  const logoInitial = storeConfig?.logoInitial || storeName.charAt(0).toUpperCase();
  const tagline = storeConfig?.tagline || 'Calzado & Moda Urbana';
  const logoUrl = storeConfig?.logoUrl;
  const announcementText = storeConfig?.announcementText || '⚡ OFERTAS DE TEMPORADA: Hasta 40% OFF en Calzado y 2x1 en Ropa Seleccionada • Envío Gratis en compras > $150.000 COP';
  const primaryColor = storeConfig?.primaryColor || '#0f172a';

  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMobileNav = (tab, campaign = null) => {
    onSwitchTab(tab, campaign);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* 1. Barra de Anuncios Superior */}
      <div 
        style={{
          backgroundColor: '#09090b',
          color: '#ffffff',
          fontSize: '0.78rem',
          fontWeight: 700,
          padding: '9px 16px',
          textAlign: 'center',
          letterSpacing: '0.04em',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          borderBottom: '1px solid rgba(255,255,255,0.08)'
        }}
      >
        <span 
          style={{
            display: 'inline-block',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: '#10b981',
            boxShadow: '0 0 10px #10b981'
          }} 
        />
        <span>{announcementText}</span>
      </div>

      {/* 2. Cabecera Principal */}
      <header 
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid #e2e8f0',
          boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
        }}
      >
        <div 
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 20px',
            height: '68px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px'
          }}
        >
          {/* Logo y Nombre del Cliente (100% dinámico, NUNCA 'Zeply') */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <button
              type="button"
              onClick={() => onSwitchTab('home')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'left',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: 0
              }}
            >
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
                    backgroundColor: primaryColor,
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: '1.25rem',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.15)'
                  }}
                >
                  {logoInitial}
                </div>
              )}
              
              <div>
                <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528', display: 'block', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
                  {storeName}
                </span>
                <span style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#64748b', display: 'block', marginTop: '2px' }}>
                  {tagline}
                </span>
              </div>
            </button>

            {/* Enlaces de Navegación de Escritorio (Oculto en Móvil) */}
            {!isMobile && (
              <nav style={{ display: 'flex', alignItems: 'center', gap: '28px', marginLeft: '12px' }}>
                <button
                  type="button"
                  onClick={() => onSwitchTab('home')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '8px 4px',
                    fontSize: '0.92rem',
                    fontWeight: currentTab === 'home' ? 800 : 600,
                    color: currentTab === 'home' ? '#0b1528' : '#475569',
                    borderBottom: currentTab === 'home' ? `2px solid ${primaryColor}` : '2px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  Inicio
                </button>

                <button
                  type="button"
                  onClick={() => onSwitchTab('catalog')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '8px 4px',
                    fontSize: '0.92rem',
                    fontWeight: currentTab === 'catalog' ? 800 : 600,
                    color: currentTab === 'catalog' ? '#0b1528' : '#475569',
                    borderBottom: currentTab === 'catalog' ? `2px solid ${primaryColor}` : '2px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  Catálogo Completo
                </button>

                <button
                  type="button"
                  onClick={() => onSwitchTab('catalog', '2x1')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '8px 4px',
                    fontSize: '0.92rem',
                    fontWeight: 800,
                    color: '#e11d48',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s'
                  }}
                >
                  <span>👟 Zona 2x1</span>
                  <span style={{ fontSize: '0.62rem', backgroundColor: '#ffe4e6', color: '#e11d48', padding: '2px 7px', borderRadius: '4px', fontWeight: 900 }}>
                    HOT
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSwitchTab('catalog', '40off')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '8px 4px',
                    fontSize: '0.92rem',
                    fontWeight: 800,
                    color: '#d97706',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s'
                  }}
                >
                  <Flame size={15} color="#d97706" />
                  <span>Liquidación -40%</span>
                </button>
              </nav>
            )}
          </div>

          {/* Acciones Derecha: Carrito + Botón Menú Hamburguesa en Móvil */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={onOpenCart}
              style={{
                position: 'relative',
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: cartBadgeBounce ? '#e2e8f0' : '#f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0f172a',
                border: 'none',
                cursor: 'pointer',
                transform: cartBadgeBounce ? 'scale(1.22)' : 'scale(1)',
                transition: 'all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
              title="Ver Bolsa de Compras"
            >
              <ShoppingBag size={19} />
              {cartItemsCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-2px',
                    right: '-2px',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: primaryColor,
                    color: '#ffffff',
                    fontSize: '0.7rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #ffffff',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                    transform: cartBadgeBounce ? 'scale(1.25)' : 'scale(1)',
                    transition: 'transform 0.25s'
                  }}
                >
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Botón Hamburguesa solo en Móvil */}
            {isMobile && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  backgroundColor: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0f172a',
                  cursor: 'pointer'
                }}
                title="Menú de Navegación"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            )}
          </div>
        </div>

        {/* Menú Desplegable Móvil */}
        {isMobile && mobileMenuOpen && (
          <div
            style={{
              backgroundColor: '#ffffff',
              borderTop: '1px solid #e2e8f0',
              padding: '16px 20px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              boxShadow: '0 12px 30px rgba(0,0,0,0.12)'
            }}
          >
            <button
              type="button"
              onClick={() => handleMobileNav('home')}
              style={{
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: '12px',
                border: 'none',
                backgroundColor: currentTab === 'home' ? '#f1f5f9' : 'transparent',
                fontWeight: currentTab === 'home' ? 900 : 700,
                fontSize: '0.96rem',
                color: '#0f172a',
                cursor: 'pointer'
              }}
            >
              🏠 Inicio
            </button>

            <button
              type="button"
              onClick={() => handleMobileNav('catalog')}
              style={{
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: '12px',
                border: 'none',
                backgroundColor: currentTab === 'catalog' ? '#f1f5f9' : 'transparent',
                fontWeight: currentTab === 'catalog' ? 900 : 700,
                fontSize: '0.96rem',
                color: '#0f172a',
                cursor: 'pointer'
              }}
            >
              📦 Catálogo Completo
            </button>

            <button
              type="button"
              onClick={() => handleMobileNav('catalog', '2x1')}
              style={{
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: '12px',
                border: 'none',
                backgroundColor: '#fff1f2',
                fontWeight: 900,
                fontSize: '0.96rem',
                color: '#e11d48',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>👟 Zona 2x1 en Calzado</span>
              <span style={{ fontSize: '0.65rem', backgroundColor: '#e11d48', color: '#ffffff', padding: '2px 8px', borderRadius: '6px' }}>HOT</span>
            </button>

            <button
              type="button"
              onClick={() => handleMobileNav('catalog', '40off')}
              style={{
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: '12px',
                border: 'none',
                backgroundColor: '#fef3c7',
                fontWeight: 900,
                fontSize: '0.96rem',
                color: '#b45309',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>🔥 Liquidación -40% en Ropa</span>
              <span style={{ fontSize: '0.65rem', backgroundColor: '#d97706', color: '#ffffff', padding: '2px 8px', borderRadius: '6px' }}>-40%</span>
            </button>
          </div>
        )}
      </header>
    </>
  );
}
