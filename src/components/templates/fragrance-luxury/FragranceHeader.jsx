import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Menu, X, ChevronDown } from 'lucide-react';

export default function FragranceHeader({
  storeName = 'Fragrance Lux',
  cartItemCount = 0,
  activeTab = 'home',
  onSelectCategory,
  onOpenCart,
  onOpenSearch
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [perfumeDropdownOpen, setPerfumeDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const checkResize = () => {
      const mobile = window.innerWidth < 880;
      setIsMobile(mobile);
      if (!mobile) setMobileMenuOpen(false);
    };
    const checkScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    checkResize();
    window.addEventListener('resize', checkResize);
    window.addEventListener('scroll', checkScroll);
    return () => {
      window.removeEventListener('resize', checkResize);
      window.removeEventListener('scroll', checkScroll);
    };
  }, []);

  const perfumeCategories = [
    { id: 'hombre', label: 'Perfumes para Hombre' },
    { id: 'mujer', label: 'Perfumes para Mujer' },
    { id: 'unisex', label: 'Perfumes Unisex' },
    { id: 'estuches', label: 'Estuches Especiales' },
    { id: 'mini', label: 'Mini Perfumes & Decants' }
  ];

  return (
    <header 
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
        position: 'sticky',
        top: 0,
        zIndex: 90,
        boxShadow: isScrolled ? '0 4px 20px rgba(0, 0, 0, 0.05)' : 'none',
        transition: 'box-shadow 0.25s ease'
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
          position: 'relative'
        }}
      >
        {/* Lado Izquierdo: Menú Móvil / Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#121417',
                padding: '4px'
              }}
              aria-label="Abrir Menú"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}

          {/* Logotipo Fragrance Lux con Icono Line-Art Minimalista */}
          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              userSelect: 'none'
            }}
          >
            {/* Icono de Frasco Lineal Elegante */}
            <svg width="26" height="34" viewBox="0 0 28 36" fill="none" stroke="#121417" strokeWidth="1.8">
              {/* Tapa */}
              <rect x="9" y="2" width="10" height="6" rx="1.5" />
              {/* Cuello */}
              <path d="M11 8V12H17V8" />
              {/* Cuerpo del Frasco con esquinas biseladas */}
              <path d="M5 14H23C24.1 14 25 14.9 25 16V30C25 32.2 23.2 34 21 34H7C4.8 34 3 32.2 3 30V16C3 14.9 3.9 14 5 14Z" />
              {/* Línea interior de líquido */}
              <line x1="7" y1="26" x2="21" y2="26" stroke="#C69238" strokeDasharray="2 2" />
            </svg>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span 
                style={{
                  fontFamily: 'serif',
                  fontSize: isMobile ? '1.25rem' : '1.45rem',
                  fontWeight: 800,
                  color: '#121417',
                  lineHeight: 1.05,
                  letterSpacing: '0.04em'
                }}
              >
                Fragrance
              </span>
              <span 
                style={{
                  fontFamily: 'serif',
                  fontSize: isMobile ? '1.05rem' : '1.2rem',
                  fontWeight: 600,
                  color: '#121417',
                  lineHeight: 0.95,
                  letterSpacing: '0.08em'
                }}
              >
                Lux
              </span>
            </div>
          </div>
        </div>

        {/* Centro: Enlaces de Navegación en Desktop */}
        {!isMobile && (
          <nav>
            <ul 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '28px',
                listStyle: 'none',
                margin: 0,
                padding: 0
              }}
            >
              <li>
                <a 
                  href="#inicio" 
                  style={{
                    color: '#121417',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    textDecoration: 'none',
                    borderBottom: '2px solid #121417',
                    paddingBottom: '4px'
                  }}
                >
                  Inicio
                </a>
              </li>

              {/* Dropdown Perfumes */}
              <li 
                style={{ position: 'relative' }}
                onMouseEnter={() => setPerfumeDropdownOpen(true)}
                onMouseLeave={() => setPerfumeDropdownOpen(false)}
              >
                <div 
                  style={{
                    color: '#4B5563',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '8px 0',
                    transition: 'color 0.2s'
                  }}
                >
                  <span>Perfumes</span>
                  <ChevronDown size={14} color="#6B7280" />
                </div>

                {perfumeDropdownOpen && (
                  <div 
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: '-20px',
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.1)',
                      borderRadius: '10px',
                      border: '1px solid #F3EDE3',
                      padding: '10px 0',
                      minWidth: '220px',
                      zIndex: 100,
                      animation: 'fadeIn 0.2s ease'
                    }}
                  >
                    {perfumeCategories.map((cat) => (
                      <div
                        key={cat.id}
                        onClick={() => {
                          onSelectCategory && onSelectCategory(cat.id);
                          setPerfumeDropdownOpen(false);
                        }}
                        style={{
                          padding: '10px 18px',
                          fontSize: '0.84rem',
                          fontWeight: 600,
                          color: '#374151',
                          cursor: 'pointer',
                          transition: 'background 0.15s, color 0.15s'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#FAF6F0';
                          e.currentTarget.style.color = '#C69238';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = '#374151';
                        }}
                      >
                        {cat.label}
                      </div>
                    ))}
                  </div>
                )}
              </li>

              <li>
                <a 
                  href="#ofertas" 
                  style={{
                    color: '#4B5563',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                    textDecoration: 'none',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#C69238'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#4B5563'}
                >
                  Ofertas
                </a>
              </li>

              <li>
                <a 
                  href="#nosotros" 
                  style={{
                    color: '#4B5563',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                    textDecoration: 'none',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#C69238'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#4B5563'}
                >
                  Nosotros
                </a>
              </li>

              <li>
                <a 
                  href="#contacto" 
                  style={{
                    color: '#4B5563',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                    textDecoration: 'none',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#C69238'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#4B5563'}
                >
                  Contacto
                </a>
              </li>
            </ul>
          </nav>
        )}

        {/* Lado Derecho: Iconos de Búsqueda, Usuario y Bolsa */}
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '12px' : '18px' }}>
          {/* Búsqueda */}
          <button
            type="button"
            onClick={onOpenSearch}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#121417',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'color 0.2s'
            }}
            aria-label="Buscar"
          >
            <Search size={20} />
          </button>

          {/* Usuario */}
          <button
            type="button"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#121417',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label="Mi Cuenta"
          >
            <User size={20} />
          </button>

          {/* Carrito con Contador */}
          <button
            type="button"
            onClick={onOpenCart}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#121417',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
            aria-label="Bolsa de Compras"
          >
            <ShoppingBag size={21} />
            <span 
              style={{
                position: 'absolute',
                top: '0px',
                right: '0px',
                backgroundColor: '#121417',
                color: '#FFFFFF',
                fontSize: '0.62rem',
                fontWeight: 800,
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
          </button>
        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {isMobile && mobileMenuOpen && (
        <div 
          style={{
            backgroundColor: '#FFFFFF',
            borderTop: '1px solid #F3EDE3',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
          }}
        >
          <a href="#inicio" onClick={() => setMobileMenuOpen(false)} style={{ color: '#121417', fontWeight: 700, fontSize: '0.92rem', textDecoration: 'none' }}>Inicio</a>
          <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#121417', paddingTop: '6px' }}>Categorías de Perfumes:</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '12px' }}>
            {perfumeCategories.map((c) => (
              <span 
                key={c.id} 
                onClick={() => {
                  onSelectCategory && onSelectCategory(c.id);
                  setMobileMenuOpen(false);
                }}
                style={{ color: '#4B5563', fontSize: '0.85rem', cursor: 'pointer' }}
              >
                • {c.label}
              </span>
            ))}
          </div>
          <a href="#ofertas" onClick={() => setMobileMenuOpen(false)} style={{ color: '#121417', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none' }}>Ofertas</a>
          <a href="#nosotros" onClick={() => setMobileMenuOpen(false)} style={{ color: '#121417', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none' }}>Nosotros</a>
          <a href="#contacto" onClick={() => setMobileMenuOpen(false)} style={{ color: '#121417', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none' }}>Contacto</a>
        </div>
      )}
    </header>
  );
}
