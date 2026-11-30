import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';

export default function JewelryHeader({
  storeConfig,
  cartItemCount = 0,
  activeTab = 'home',
  activeCategory = 'all',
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

  // Forzar branding oficial del mockup si es genérico
  const rawName = storeConfig?.storeName || '';
  const storeName = (rawName && rawName !== 'Aura Moda & Joyería' && rawName !== 'tienda-demo') 
    ? rawName 
    : 'AURA LUXE';
  
  const rawTag = storeConfig?.tagline || '';
  const tagline = (rawTag && !rawTag.toLowerCase().includes('alta joyería'))
    ? rawTag
    : 'JOYERÍA FINA';

  const navItems = [
    { label: 'Colecciones', tab: 'catalog', cat: 'all' },
    { label: 'Oro 18K', tab: 'catalog', cat: 'oro18k' },
    { label: 'Relojería', tab: 'catalog', cat: 'relojes' },
    { label: 'Compromiso', tab: 'catalog', cat: 'compromiso' },
    { label: 'Ofertas', tab: 'catalog', cat: 'ofertas' }
  ];

  const handleNavClick = (tab, cat) => {
    onSwitchTab(tab, cat);
    setMobileMenuOpen(false);
  };

  return (
    <header 
      style={{
        backgroundColor: '#06080d',
        borderBottom: '1px solid rgba(212, 175, 55, 0.25)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        boxShadow: '0 4px 25px rgba(0, 0, 0, 0.7)'
      }}
    >
      {/* 1. Fila Principal: Menú móvil + Logo Centrado + Iconos */}
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: isMobile ? '12px 16px' : '20px 24px 10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative'
        }}
      >
        {/* Izquierda: Menú Hamburguesa en móvil */}
        <div style={{ width: '48px', display: 'flex', alignItems: 'center' }}>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                color: '#d4af37',
                padding: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              aria-label="Abrir Menú"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          )}
        </div>

        {/* Centro: Logotipo Serif Oficial del Mockup */}
        <div 
          onClick={() => handleNavClick('home', null)}
          style={{
            textAlign: 'center',
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          <span 
            style={{ 
              fontFamily: 'serif',
              fontSize: isMobile ? '1.5rem' : '1.95rem', 
              fontWeight: 900, 
              letterSpacing: '0.22em',
              color: '#f3e5ab', 
              display: 'block',
              lineHeight: 1.1,
              textShadow: '0 2px 12px rgba(243, 229, 171, 0.2)'
            }}
          >
            {storeName.toUpperCase()}
          </span>
          <span 
            style={{ 
              fontSize: '0.64rem', 
              fontWeight: 700, 
              letterSpacing: '0.34em', 
              textTransform: 'uppercase', 
              color: '#cbd5e1', 
              display: 'block',
              marginTop: '4px'
            }}
          >
            {tagline.toUpperCase()}
          </span>
        </div>

        {/* Derecha: Iconos de Búsqueda y Joyero */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'flex-end', width: '48px' }}>
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: '#d4af37',
              padding: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'opacity 0.2s'
            }}
            title="Buscar"
          >
            <Search size={21} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            style={{
              background: 'none',
              border: 'none',
              color: '#d4af37',
              padding: '6px',
              cursor: 'pointer',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title="Ver Joyero"
          >
            <ShoppingBag size={21} />
            {cartItemCount > 0 && (
              <span 
                style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  backgroundColor: '#d4af37',
                  color: '#090d16',
                  fontSize: '0.65rem',
                  fontWeight: 900,
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.5)'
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
        <div style={{ padding: '0 20px 14px', maxWidth: '420px', margin: '0 auto' }}>
          <input
            type="text"
            placeholder="Buscar joyas, anillos, cadenas, relojes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            autoFocus
            style={{
              width: '100%',
              backgroundColor: '#111726',
              border: '1.5px solid #d4af37',
              borderRadius: '8px',
              padding: '9px 16px',
              color: '#ffffff',
              fontSize: '0.86rem',
              outline: 'none',
              boxSizing: 'border-box',
              boxShadow: '0 4px 15px rgba(0,0,0,0.4)'
            }}
          />
        </div>
      )}

      {/* 2. Subnav Centrada en Escritorio */}
      {!isMobile && (
        <nav 
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '4px 24px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '36px'
          }}
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.tab && activeCategory === item.cat;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.tab, item.cat)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: isActive ? '#f3e5ab' : '#e2e8f0',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  position: 'relative',
                  padding: '4px 0',
                  transition: 'color 0.2s'
                }}
              >
                {item.label}
                {isActive && (
                  <span 
                    style={{
                      position: 'absolute',
                      bottom: '-2px',
                      left: '15%',
                      right: '15%',
                      height: '2px',
                      backgroundColor: '#d4af37',
                      borderRadius: '2px'
                    }} 
                  />
                )}
              </button>
            );
          })}
        </nav>
      )}

      {/* 3. Menú Móvil Desplegable */}
      {isMobile && mobileMenuOpen && (
        <div 
          style={{
            backgroundColor: '#0a0e17',
            borderTop: '1px solid rgba(212, 175, 55, 0.2)',
            padding: '16px 20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            boxShadow: '0 12px 24px rgba(0, 0, 0, 0.8)'
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.tab, item.cat)}
              style={{
                background: 'none',
                border: 'none',
                textAlign: 'left',
                color: '#f3e5ab',
                fontSize: '0.96rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                padding: '10px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                cursor: 'pointer'
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
