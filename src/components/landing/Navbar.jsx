import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useScrollPosition } from '../../hooks/useMotion';
import { User, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const { isScrolled } = useScrollPosition(30);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Tiendas Demo', href: '#tiendas' },
    { label: 'Precios', href: '#precios' },
    { label: 'Preguntas', href: '#faq' },
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.25)',
            backdropFilter: 'blur(3px)',
            zIndex: 990,
          }}
          aria-hidden="true"
        />
      )}

      <header
        className="zeply-navbar-header"
        style={{
          position: 'fixed',
          top: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000,
          width: 'min(94%, 960px)',
          transition: 'all 0.3s ease',
        }}
      >
        {/* Contenedor Flotante Estilo Tiendanube */}
        <div
          className="zeply-navbar-pill"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            borderRadius: '9999px',
            boxShadow: isScrolled
              ? '0 12px 30px -6px rgba(15, 23, 42, 0.12), 0 0 0 1px #e2e8f0'
              : '0 8px 25px -5px rgba(15, 23, 42, 0.08), 0 0 0 1px #e2e8f0',
            transition: 'all 0.25s ease',
          }}
        >
          {/* Logo Zeply a la izquierda */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <img
              src="/zeply-logo.png"
              alt="Zeply"
              className="zeply-navbar-logo"
              style={{
                width: 'auto',
                display: 'block',
              }}
            />
          </Link>

          {/* Links Centrales - Desktop */}
          <nav
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '26px',
            }}
            className="desktop-nav"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                style={{
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  color: '#334155',
                  textDecoration: 'none',
                  transition: 'color 0.15s ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#0284c7')}
                onMouseLeave={(e) => (e.target.style.color = '#334155')}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Acciones Derecha */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <Link
              to="/portal/login"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#334155',
                textDecoration: 'none',
                transition: 'color 0.15s ease',
                marginRight: '4px',
              }}
              className="login-btn-desktop"
              onMouseEnter={(e) => (e.currentTarget.style.color = '#0284c7')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#334155')}
            >
              <User size={17} />
              <span>Login</span>
            </Link>

            <Link
              to="/registro"
              className="zeply-navbar-cta"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                fontWeight: 700,
                color: '#ffffff',
                backgroundColor: '#0284c7',
                borderRadius: '9999px',
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(2, 132, 199, 0.32)',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#0369a1';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#0284c7';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <span className="cta-label-desktop">Crear tienda online</span>
              <span className="cta-label-mobile">Crear tienda</span>
            </Link>

            {/* Botón Móvil */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                borderRadius: '9999px',
                backgroundColor: mobileMenuOpen ? '#e0f2fe' : '#f1f5f9',
                border: '1px solid #e2e8f0',
                color: mobileMenuOpen ? '#0284c7' : '#0f172a',
                flexShrink: 0,
              }}
              className="mobile-toggle"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Menú Desplegable Móvil */}
        {mobileMenuOpen && (
          <div
            style={{
              marginTop: '10px',
              padding: '18px 20px',
              backgroundColor: '#ffffff',
              borderRadius: '22px',
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.16)',
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  color: '#0f172a',
                  padding: '12px 10px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid #f1f5f9',
                }}
              >
                <span>{item.label}</span>
                <ArrowRight size={15} color="#94a3b8" />
              </a>
            ))}
            <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
              <Link
                to="/portal/login"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  flex: 1,
                  textAlign: 'center',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  backgroundColor: '#f1f5f9',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  color: '#0f172a',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                <User size={16} />
                <span>Login</span>
              </Link>
              <Link
                to="/registro"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  flex: 1.6,
                  textAlign: 'center',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  backgroundColor: '#0284c7',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  boxShadow: '0 4px 12px rgba(2, 132, 199, 0.28)',
                }}
              >
                <span>Crear tienda gratis</span>
              </Link>
            </div>
          </div>
        )}

        <style>{`
          .zeply-navbar-pill {
            padding: 8px 12px 8px 24px;
          }
          .zeply-navbar-logo {
            height: 32px;
          }
          .zeply-navbar-cta {
            font-size: 0.9rem;
            padding: 11px 22px;
          }
          .cta-label-desktop {
            display: inline;
          }
          .cta-label-mobile {
            display: none;
          }

          @media (min-width: 820px) {
            .desktop-nav {
              display: flex !important;
            }
            .login-btn-desktop {
              display: inline-flex !important;
            }
            .mobile-toggle {
              display: none !important;
            }
          }

          @media (max-width: 819px) {
            .zeply-navbar-header {
              top: max(12px, env(safe-area-inset-top)) !important;
              width: calc(100% - 24px) !important;
            }
            .zeply-navbar-pill {
              padding: 7px 8px 7px 16px !important;
            }
            .zeply-navbar-logo {
              height: 26px !important;
            }
            .zeply-navbar-cta {
              font-size: 0.8rem !important;
              padding: 9px 14px !important;
            }
            .cta-label-desktop {
              display: none !important;
            }
            .cta-label-mobile {
              display: inline !important;
            }
            .desktop-nav {
              display: none !important;
            }
            .login-btn-desktop {
              display: none !important;
            }
            .mobile-toggle {
              display: flex !important;
            }
          }
        `}</style>
      </header>
    </>
  );
}
