import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';

export default function JewelryHeader({
  storeConfig,
  cartItemCount = 0,
  activeTab = 'home',
  onSwitchTab,
  onOpenCart,
  searchQuery = '',
  onSearchChange
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 850;
      setIsMobile(mobile);
      if (!mobile) setMobileMenuOpen(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const storeName = storeConfig?.storeName || 'AURA LUXE';
  const tagline = storeConfig?.tagline || 'JOYERÍA FINA';

  const handleNavClick = (tab, filter = null) => {
    onSwitchTab(tab, filter);
    setMobileMenuOpen(false);
  };

  return (
    <header 
      style={{
        backgroundColor: '#06080d',
        borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.6)'
      }}
    >
      {/* 1. Fila Superior: Logo Centrado + Iconos */}
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: isMobile ? '12px 16px' : '18px 24px 10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative'
        }}
      >
        {/* Izquierda: Menú Hamburguesa en móvil o Espaciador */}
        <div style={{ width: '40px' }}>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                color: '#d4af37',
                padding: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
              aria-label="Abrir Menú"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>

        {/* Centro: Logotipo Serif Oficial como en el Mockup */}
        <div 
          onClick={() => handleNavClick('home')}
          style={{
            textAlign: 'center',
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          <span 
            style={{ 
              fontFamily: 'serif',
              fontSize: isMobile ? '1.45rem' : '1.85rem', 
              fontWeight: 900, 
              letterSpacing: '0.18em',
              color: '#f3e5ab', 
              display: 'block',
              lineHeight: 1.1
            }}
          >
            {storeName.toUpperCase()}
          </span>
          <span 
            style={{ 
              fontSize: '0.64rem', 
              fontWeight: 700, 
              letterSpacing: '0.26em', 
              textTransform: 'uppercase', 
              color: '#cbd5e1', 
              display: 'block',
              marginTop: '3px'
            }}
          >
            {tagline.toUpperCase()}
          </span>
        </div>

        {/* Derecha: Iconos de Búsqueda y Joyero */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'flex-end', width: '40px' }}>
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: '#d4af37',
              padding: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
            title="Buscar"
          >
            <Search size={20} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            style={{
              background: 'none',
              border: 'none',
              color: '#d4af37',
              padding: '4px',
              cursor: 'pointer',
              position: 'relative',
              display: 'flex',
              alignItems: 'center'
            }}
            title="Ver Joyero"
          >
            <ShoppingBag size={20} />
            {cartItemCount > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-6px',
                  backgroundColor: '#d4af37',
                  color: '#090d16',
                  fontSize: '0.65rem',
                  fontWeight: 900,
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Input de Búsqueda Desplegable */}
      {searchOpen && (
        <div style={{ padding: '0 20px 12px', maxWidth: '400px', margin: '0 auto' }}>
          <input
            type="text"
            placeholder="Buscar joyas, anillos, cadenas..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            autoFocus
            style={{
              width: '100%',
              backgroundColor: '#131b2e',
              border: '1px solid #d4af37',
              borderRadius: '8px',
              padding: '8px 14px',
              color: '#ffffff',
              fontSize: '0.84rem',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>
      )}

      {/* 2. Fila Inferior: Navegación Centrada de Escritorio */}
      {!isMobile && (
        <nav 
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '4px 24px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '32px'
          }}
        >
          <button
            type="button"
            onClick={() => handleNavClick('catalog', 'all')}
            style={{ background: 'none', border: 'none', color: '#e2e8f0', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.04em', cursor: 'pointer' }}
          >
            Colecciones
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog', 'cadenas')}
            style={{ background: 'none', border: 'none', color: '#e2e8f0', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.04em', cursor: 'pointer' }}
          >
            Oro 18K
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog', 'relojes')}
            style={{ background: 'none', border: 'none', color: '#e2e8f0', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.04em', cursor: 'pointer' }}
          >
            Relojería
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog', 'anillos')}
            style={{ background: 'none', border: 'none', color: '#e2e8f0', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.04em', cursor: 'pointer' }}
          >
            Compromiso
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog', '40off')}
            style={{ background: 'none', border: 'none', color: '#d4af37', fontSize: '0.82rem', fontWeight: 800, letterSpacing: '0.04em', cursor: 'pointer' }}
          >
            Ofertas
          </button>
        </nav>
      )}

      {/* Menú Móvil */}
      {isMobile && mobileMenuOpen && (
        <div 
          style={{
            backgroundColor: '#0a0d14',
            borderTop: '1px solid rgba(212, 175, 55, 0.2)',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <button
            type="button"
            onClick={() => handleNavClick('catalog', 'all')}
            style={{ background: 'none', border: 'none', textAlign: 'left', color: '#ffffff', fontSize: '0.95rem', fontWeight: 700, padding: '6px 0', cursor: 'pointer' }}
          >
            💎 Colecciones
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog', 'cadenas')}
            style={{ background: 'none', border: 'none', textAlign: 'left', color: '#ffffff', fontSize: '0.95rem', fontWeight: 700, padding: '6px 0', cursor: 'pointer' }}
          >
            ⚡ Oro 18K
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog', 'relojes')}
            style={{ background: 'none', border: 'none', textAlign: 'left', color: '#ffffff', fontSize: '0.95rem', fontWeight: 700, padding: '6px 0', cursor: 'pointer' }}
          >
            ⌚ Relojería
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog', 'anillos')}
            style={{ background: 'none', border: 'none', textAlign: 'left', color: '#ffffff', fontSize: '0.95rem', fontWeight: 700, padding: '6px 0', cursor: 'pointer' }}
          >
            💍 Compromiso
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog', '40off')}
            style={{ background: 'none', border: 'none', textAlign: 'left', color: '#d4af37', fontSize: '0.95rem', fontWeight: 900, padding: '6px 0', cursor: 'pointer' }}
          >
            🔥 Ofertas Flash
          </button>
        </div>
      )}
    </header>
  );
}
