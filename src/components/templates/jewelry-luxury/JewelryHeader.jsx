import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Sparkles, Gem, Clock, ShieldCheck } from 'lucide-react';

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
      const mobile = window.innerWidth < 900;
      setIsMobile(mobile);
      if (!mobile) setMobileMenuOpen(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const storeName = storeConfig?.storeName || 'Aura Luxe Joyas';
  const tagline = storeConfig?.tagline || 'Alta Joyería en Oro 18K & Relojería Exclusiva';
  const logoInitial = storeConfig?.logoInitial || storeName.charAt(0).toUpperCase();

  const handleNavClick = (tab, filter = null) => {
    onSwitchTab(tab, filter);
    setMobileMenuOpen(false);
  };

  return (
    <header 
      style={{
        backgroundColor: '#090d16',
        borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
      }}
    >
      <div 
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: isMobile ? '12px 16px' : '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}
      >
        {/* Lado Izquierdo: Menú Móvil + Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                background: 'none',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '8px',
                color: '#d4af37',
                padding: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Abrir Menú"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          )}

          {/* Logotipo Boutique */}
          <div 
            onClick={() => handleNavClick('home')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              cursor: 'pointer',
              userSelect: 'none'
            }}
          >
            {storeConfig?.logoUrl ? (
              <img 
                src={storeConfig.logoUrl} 
                alt={storeName} 
                style={{ height: '36px', width: 'auto', maxWidth: '140px', objectFit: 'contain' }}
              />
            ) : (
              <div 
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #d4af37 0%, #f3e5ab 50%, #aa7c11 100%)',
                  color: '#090d16',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.2rem',
                  fontFamily: 'serif',
                  boxShadow: '0 2px 8px rgba(212, 175, 55, 0.4)'
                }}
              >
                {logoInitial}
              </div>
            )}
            <div>
              <span 
                style={{ 
                  fontFamily: 'serif',
                  fontSize: isMobile ? '1.15rem' : '1.35rem', 
                  fontWeight: 900, 
                  letterSpacing: '0.04em',
                  color: '#ffffff', 
                  display: 'block',
                  lineHeight: 1.1
                }}
              >
                {storeName}
              </span>
              <span 
                style={{ 
                  fontSize: '0.62rem', 
                  fontWeight: 700, 
                  letterSpacing: '0.1em', 
                  textTransform: 'uppercase', 
                  color: '#d4af37', 
                  display: isMobile ? 'none' : 'block' 
                }}
              >
                {tagline}
              </span>
            </div>
          </div>
        </div>

        {/* Centro: Navegación de Escritorio */}
        {!isMobile && (
          <nav style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              style={{
                background: 'none',
                border: 'none',
                padding: '6px 0',
                fontSize: '0.88rem',
                fontWeight: activeTab === 'home' ? 800 : 600,
                color: activeTab === 'home' ? '#d4af37' : '#e2e8f0',
                borderBottom: activeTab === 'home' ? '2px solid #d4af37' : '2px solid transparent',
                cursor: 'pointer',
                letterSpacing: '0.03em'
              }}
            >
              Inicio
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('catalog')}
              style={{
                background: 'none',
                border: 'none',
                padding: '6px 0',
                fontSize: '0.88rem',
                fontWeight: activeTab === 'catalog' ? 800 : 600,
                color: activeTab === 'catalog' ? '#d4af37' : '#e2e8f0',
                borderBottom: activeTab === 'catalog' ? '2px solid #d4af37' : '2px solid transparent',
                cursor: 'pointer',
                letterSpacing: '0.03em'
              }}
            >
              Catálogo Joyas
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('catalog', '2x1')}
              style={{
                background: 'none',
                border: 'none',
                padding: '6px 0',
                fontSize: '0.88rem',
                fontWeight: 800,
                color: '#f59e0b',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Sparkles size={14} color="#f59e0b" />
              <span>Colección 2x1 Oro</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('catalog', '40off')}
              style={{
                background: 'none',
                border: 'none',
                padding: '6px 0',
                fontSize: '0.88rem',
                fontWeight: 800,
                color: '#ef4444',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span>Liquidación -40%</span>
            </button>
          </nav>
        )}

        {/* Lado Derecho: Buscador y Joyero (Carrito) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '10px' : '16px' }}>
          {/* Campo de Búsqueda Desplegable */}
          <div style={{ position: 'relative' }}>
            {(!isMobile || searchOpen) && (
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  backgroundColor: '#131b2e', 
                  border: '1px solid rgba(212, 175, 55, 0.3)', 
                  borderRadius: '10px', 
                  padding: '6px 12px',
                  width: isMobile ? '140px' : '200px'
                }}
              >
                <Search size={15} color="#d4af37" />
                <input
                  type="text"
                  placeholder="Buscar joyas..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  style={{
                    background: 'none',
                    border: 'none',
                    outline: 'none',
                    color: '#ffffff',
                    fontSize: '0.8rem',
                    marginLeft: '8px',
                    width: '100%'
                  }}
                />
              </div>
            )}
            {isMobile && !searchOpen && (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                style={{
                  background: 'none',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  borderRadius: '8px',
                  color: '#d4af37',
                  padding: '7px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <Search size={18} />
              </button>
            )}
          </div>

          {/* Botón de Joyero (Carrito) */}
          <button
            type="button"
            onClick={onOpenCart}
            style={{
              backgroundColor: '#131b2e',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              borderRadius: '10px',
              color: '#ffffff',
              padding: isMobile ? '8px 12px' : '10px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <ShoppingBag size={18} color="#d4af37" />
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#d4af37' }}>
              {cartItemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Menú Móvil Desplegable */}
      {isMobile && mobileMenuOpen && (
        <div 
          style={{
            backgroundColor: '#0c111d',
            borderTop: '1px solid rgba(212, 175, 55, 0.2)',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}
        >
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            style={{
              background: 'none',
              border: 'none',
              textAlign: 'left',
              color: activeTab === 'home' ? '#d4af37' : '#ffffff',
              fontSize: '0.95rem',
              fontWeight: 800,
              padding: '8px 0',
              cursor: 'pointer'
            }}
          >
            🏠 Inicio
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog')}
            style={{
              background: 'none',
              border: 'none',
              textAlign: 'left',
              color: activeTab === 'catalog' ? '#d4af37' : '#ffffff',
              fontSize: '0.95rem',
              fontWeight: 800,
              padding: '8px 0',
              cursor: 'pointer'
            }}
          >
            💎 Catálogo de Joyas Completo
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog', '2x1')}
            style={{
              background: 'none',
              border: 'none',
              textAlign: 'left',
              color: '#f59e0b',
              fontSize: '0.95rem',
              fontWeight: 800,
              padding: '8px 0',
              cursor: 'pointer'
            }}
          >
            ✨ Colección 2x1 Oro
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalog', '40off')}
            style={{
              background: 'none',
              border: 'none',
              textAlign: 'left',
              color: '#ef4444',
              fontSize: '0.95rem',
              fontWeight: 800,
              padding: '8px 0',
              cursor: 'pointer'
            }}
          >
            🔥 Liquidación -40%
          </button>
        </div>
      )}
    </header>
  );
}
