import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, RotateCcw, ShoppingBag, Eye, ShieldCheck, Sparkles } from 'lucide-react';
import { formatCurrency, defaultJewelryProducts } from './defaultJewelryData';

export default function JewelryCatalog({
  products = [],
  currency = 'COP',
  initialCategory = 'all',
  isHomeFeatured = false,
  onOpenProductDetail,
  onAddToCart,
  searchQuery = ''
}) {
  const allProducts = (products && products.length > 0) ? products : defaultJewelryProducts;

  // Estado de Filtros para Catálogo Completo
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedMaterial, setSelectedMaterial] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 850);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Si cambia initialCategory desde fuera (por navegación en navbar)
  React.useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const categories = [
    { id: 'all', label: 'Todas las Joyas' },
    { id: 'oro18k', label: 'Oro 18K Italiano' },
    { id: 'relojes', label: 'Relojería de Alta Gama' },
    { id: 'compromiso', label: 'Compromiso & Nupcial' },
    { id: 'ofertas', label: 'Ofertas Flash' }
  ];

  const materialsList = [
    { id: 'all', label: 'Todos los Materiales' },
    { id: 'Oro Amarillo 18K', label: 'Oro Amarillo 18K' },
    { id: 'Oro Blanco 18K', label: 'Oro Blanco 18K' },
    { id: 'Oro Rosado 18K', label: 'Oro Rosado 18K' },
    { id: 'Acero Quirúrgico & Bisel Oro', label: 'Acero & Bisel Oro' }
  ];

  // Filtrado reactivo
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // Búsqueda por texto
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) ||
        (p.desc && p.desc.toLowerCase().includes(q)) ||
        (p.purity && p.purity.toLowerCase().includes(q))
      );
    }

    // Categoría
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'ofertas') {
        result = result.filter(p => p.isFlashOffer || p.discount);
      } else {
        result = result.filter(p => p.category === selectedCategory || p.subCategory === selectedCategory);
      }
    }

    // Material
    if (selectedMaterial !== 'all') {
      result = result.filter(p => 
        (p.materials && p.materials.includes(selectedMaterial)) ||
        (p.purity && p.purity.includes(selectedMaterial))
      );
    }

    // Rango de precio
    if (priceRange === 'under-200k') {
      result = result.filter(p => p.price <= 200000);
    } else if (priceRange === '200k-350k') {
      result = result.filter(p => p.price > 200000 && p.price <= 350000);
    } else if (priceRange === 'over-350k') {
      result = result.filter(p => p.price > 350000);
    }

    // Ordenamiento
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      result.sort((a, b) => {
        const discA = a.comparePrice ? a.comparePrice - a.price : 0;
        const discB = b.comparePrice ? b.comparePrice - b.price : 0;
        return discB - discA;
      });
    }

    return result;
  }, [allProducts, searchQuery, selectedCategory, selectedMaterial, priceRange, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedMaterial('all');
    setPriceRange('all');
    setSortBy('featured');
  };

  // =========================================================================
  // MODO 1: PORTADA HOME (Sección "LOS MÁS VENDIDOS" con 4 tarjetas exactas)
  // =========================================================================
  if (isHomeFeatured) {
    const featuredItems = allProducts.slice(0, 4);

    return (
      <section 
        style={{
          backgroundColor: '#05070c',
          padding: '32px 16px 54px'
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          {/* Título de la Sección */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 
              style={{
                fontFamily: 'serif',
                fontSize: '1.85rem',
                fontWeight: 900,
                color: '#ffffff',
                margin: 0,
                letterSpacing: '0.06em'
              }}
            >
              LOS MÁS VENDIDOS
            </h2>
          </div>

          {/* Cuadrícula de 4 Productos Exacta del Mockup */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '20px'
            }}
          >
            {featuredItems.map((prod) => (
              <div
                key={prod.id}
                style={{
                  backgroundColor: '#070a10',
                  border: '1px solid rgba(212, 175, 55, 0.45)',
                  borderRadius: '10px',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)'
                }}
              >
                {/* Badge Superior Oro 18K */}
                <div style={{ marginBottom: '8px' }}>
                  <span 
                    style={{
                      border: '1px solid #d4af37',
                      color: '#d4af37',
                      fontSize: '0.66rem',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '4px',
                      display: 'inline-block'
                    }}
                  >
                    {prod.purity ? prod.purity.slice(0, 7) : 'Oro 18K'}
                  </span>
                </div>

                {/* Imagen del Producto Nítida */}
                <div 
                  onClick={() => onOpenProductDetail && onOpenProductDetail(prod)}
                  style={{
                    width: '100%',
                    height: '190px',
                    margin: '8px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    overflow: 'hidden'
                  }}
                >
                  <img 
                    src={prod.image} 
                    alt={prod.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>

                {/* Título y Precio */}
                <div style={{ textAlign: 'center', marginBottom: '14px' }}>
                  <h3 
                    onClick={() => onOpenProductDetail && onOpenProductDetail(prod)}
                    style={{
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      margin: '0 0 6px',
                      cursor: 'pointer'
                    }}
                  >
                    {prod.title}
                  </h3>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#f3e5ab' }}>
                    {formatCurrency(prod.price, currency)}
                  </div>
                </div>

                {/* Botón Añadir al Joyero */}
                <button
                  type="button"
                  onClick={() => onAddToCart && onAddToCart(prod, prod.sizes?.[0] || '7', prod.materials?.[0] || 'Oro Amarillo 18K', 1)}
                  style={{
                    width: '100%',
                    padding: '11px',
                    backgroundColor: '#d4af37',
                    border: 'none',
                    borderRadius: '6px',
                    color: '#090d16',
                    fontWeight: 900,
                    fontSize: '0.84rem',
                    letterSpacing: '0.04em',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(212, 175, 55, 0.3)'
                  }}
                >
                  Añadir al Joyero
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // MODO 2: CATÁLOGO COMPLETO CON SIDEBAR A LA IZQUIERDA Y GRID A LA DERECHA
  // =========================================================================
  return (
    <div style={{ backgroundColor: '#05070c', minHeight: '80vh', padding: '36px 16px 80px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

        {/* Encabezado y Breadcrumbs */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: '#94a3b8', marginBottom: '8px' }}>
            <span>Inicio</span>
            <span>/</span>
            <span style={{ color: '#d4af37', fontWeight: 700 }}>Catálogo Oficial de Joyería & Relojería</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 
                style={{ 
                  fontFamily: 'serif', 
                  fontSize: '2.4rem', 
                  fontWeight: 900, 
                  color: '#ffffff', 
                  margin: 0,
                  letterSpacing: '0.02em' 
                }}
              >
                Colecciones Exclusivas
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: '6px 0 0' }}>
                Mostrando {filteredProducts.length} piezas forjadas en Oro 18K y Relojería de Alta Gama.
              </p>
            </div>

            {/* Selector de Orden */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Ordenar:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  backgroundColor: '#0a0e17',
                  border: '1px solid rgba(212, 175, 55, 0.35)',
                  color: '#f3e5ab',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  fontSize: '0.82rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="featured">Destacados</option>
                <option value="price-low">Menor Precio</option>
                <option value="price-high">Mayor Precio</option>
                <option value="discount">Mayor Descuento</option>
              </select>
            </div>
          </div>
        </div>

        {/* Layout: Sidebar a la izquierda en PC / Arriba en Móvil */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '260px 1fr',
            gap: isMobile ? '24px' : '32px',
            alignItems: 'start'
          }}
        >
          {/* SIDEBAR DE FILTROS IZQUIERDO (En móvil position: static para evitar superposiciones) */}
          <aside
            style={{
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              borderRadius: '16px',
              padding: isMobile ? '16px 18px' : '24px',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.7)',
              display: 'flex',
              flexDirection: 'column',
              gap: isMobile ? '18px' : '24px',
              position: isMobile ? 'static' : 'sticky',
              top: '90px',
              width: '100%',
              boxSizing: 'border-box'
            }}
          >
            {/* Cabecera del Sidebar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Filter size={16} color="#d4af37" />
                <span style={{ fontSize: '0.84rem', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#ffffff' }}>
                  Filtros de Joyería
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  fontSize: '0.74rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <RotateCcw size={12} />
                <span>Limpiar</span>
              </button>
            </div>

            {/* Filtro 1: Categorías */}
            <div>
              <h4 style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#d4af37', margin: '0 0 12px' }}>
                Categorías
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      style={{
                        background: isActive ? 'rgba(212, 175, 55, 0.15)' : 'none',
                        border: isActive ? '1px solid #d4af37' : '1px solid transparent',
                        color: isActive ? '#f3e5ab' : '#cbd5e1',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        textAlign: 'left',
                        fontSize: '0.84rem',
                        fontWeight: isActive ? 800 : 500,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filtro 2: Material / Acabado */}
            <div>
              <h4 style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#d4af37', margin: '0 0 12px' }}>
                Material / Pureza
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {materialsList.map((mat) => {
                  const isActive = selectedMaterial === mat.id;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setSelectedMaterial(mat.id)}
                      style={{
                        background: isActive ? 'rgba(212, 175, 55, 0.15)' : 'none',
                        border: isActive ? '1px solid #d4af37' : '1px solid transparent',
                        color: isActive ? '#f3e5ab' : '#94a3b8',
                        padding: '7px 10px',
                        borderRadius: '8px',
                        textAlign: 'left',
                        fontSize: '0.8rem',
                        cursor: 'pointer'
                      }}
                    >
                      {mat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filtro 3: Rango de Precio */}
            <div>
              <h4 style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#d4af37', margin: '0 0 12px' }}>
                Rango de Precio
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  { id: 'all', label: 'Todos los Precios' },
                  { id: 'under-200k', label: 'Hasta $200.000' },
                  { id: '200k-350k', label: '$200.000 - $350.000' },
                  { id: 'over-350k', label: 'Más de $350.000' }
                ].map((rng) => {
                  const isActive = priceRange === rng.id;
                  return (
                    <button
                      key={rng.id}
                      type="button"
                      onClick={() => setPriceRange(rng.id)}
                      style={{
                        background: isActive ? 'rgba(212, 175, 55, 0.15)' : 'none',
                        border: isActive ? '1px solid #d4af37' : '1px solid transparent',
                        color: isActive ? '#f3e5ab' : '#94a3b8',
                        padding: '7px 10px',
                        borderRadius: '8px',
                        textAlign: 'left',
                        fontSize: '0.8rem',
                        cursor: 'pointer'
                      }}
                    >
                      {rng.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Garantía y Autenticidad */}
            <div 
              style={{
                backgroundColor: 'rgba(212, 175, 55, 0.08)',
                border: '1px solid rgba(212, 175, 55, 0.25)',
                borderRadius: '10px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#f3e5ab', fontWeight: 700 }}>
                <ShieldCheck size={16} color="#d4af37" />
                <span>Garantía de Kilataje 18K</span>
              </div>
              <p style={{ fontSize: '0.72rem', color: '#cbd5e1', margin: 0 }}>
                Cada joya incluye certificado físico de autenticidad y estuche de terciopelo.
              </p>
            </div>
          </aside>

          {/* ÁREA DERECHA: GRILLA DE PRODUCTOS (De dos en dos en móvil) */}
          <main style={{ width: '100%', boxSizing: 'border-box' }}>
            {filteredProducts.length === 0 ? (
              <div 
                style={{
                  backgroundColor: '#070a10',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '60px 20px',
                  textAlign: 'center',
                  color: '#94a3b8'
                }}
              >
                <Sparkles size={40} color="#d4af37" style={{ margin: '0 auto 16px' }} />
                <h3 style={{ color: '#ffffff', fontSize: '1.2rem', margin: '0 0 8px' }}>
                  No se encontraron piezas con estos filtros
                </h3>
                <p style={{ fontSize: '0.88rem', margin: '0 0 20px' }}>
                  Intenta cambiar la categoría o limpiar los filtros para ver más piezas exclusivas.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#d4af37',
                    color: '#090d16',
                    borderRadius: '8px',
                    border: 'none',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Restablecer Filtros
                </button>
              </div>
            ) : (
              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fill, minmax(240px, 1fr))',
                  gap: isMobile ? '12px' : '22px'
                }}
              >
                {filteredProducts.map((prod) => (
                  <div
                    key={prod.id}
                    style={{
                      backgroundColor: '#070a10',
                      border: '1px solid rgba(212, 175, 55, 0.45)',
                      borderRadius: '12px',
                      padding: isMobile ? '12px 10px' : '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.7)',
                      transition: 'border-color 0.2s, transform 0.2s'
                    }}
                  >
                    {/* Badge Superior */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span 
                        style={{
                          border: '1px solid #d4af37',
                          color: '#d4af37',
                          fontSize: isMobile ? '0.58rem' : '0.64rem',
                          fontWeight: 800,
                          padding: '2px 5px',
                          borderRadius: '4px'
                        }}
                      >
                        {prod.purity ? prod.purity.slice(0, 10) : 'Oro 18K'}
                      </span>

                      {prod.discount && (
                        <span 
                          style={{
                            backgroundColor: 'rgba(239, 68, 68, 0.2)',
                            border: '1px solid #ef4444',
                            color: '#f87171',
                            fontSize: isMobile ? '0.58rem' : '0.64rem',
                            fontWeight: 900,
                            padding: '2px 5px',
                            borderRadius: '4px'
                          }}
                        >
                          {prod.discount}
                        </span>
                      )}
                    </div>

                    {/* Imagen del Producto Nítida */}
                    <div 
                      onClick={() => onOpenProductDetail && onOpenProductDetail(prod)}
                      style={{
                        width: '100%',
                        height: isMobile ? '140px' : '200px',
                        margin: '6px 0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        backgroundColor: '#05070c'
                      }}
                    >
                      <img 
                        src={prod.image} 
                        alt={prod.title} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      />
                    </div>

                    {/* Título y Precios */}
                    <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                      <h3 
                        onClick={() => onOpenProductDetail && onOpenProductDetail(prod)}
                        style={{
                          fontSize: isMobile ? '0.82rem' : '0.96rem',
                          fontWeight: 700,
                          color: '#ffffff',
                          margin: '0 0 4px',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                        title={prod.title}
                      >
                        {prod.title}
                      </h3>
                      
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                        <span style={{ fontSize: isMobile ? '0.98rem' : '1.2rem', fontWeight: 900, color: '#f3e5ab' }}>
                          {formatCurrency(prod.price, currency)}
                        </span>
                        {prod.comparePrice && !isMobile && (
                          <span style={{ fontSize: '0.85rem', color: '#64748b', textDecoration: 'line-through' }}>
                            {formatCurrency(prod.comparePrice, currency)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Acciones */}
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button
                        type="button"
                        onClick={() => onOpenProductDetail && onOpenProductDetail(prod)}
                        style={{
                          flex: 1,
                          padding: isMobile ? '9px 4px' : '11px',
                          backgroundColor: '#d4af37',
                          border: 'none',
                          borderRadius: '6px',
                          color: '#090d16',
                          fontWeight: 900,
                          fontSize: isMobile ? '0.74rem' : '0.84rem',
                          cursor: 'pointer'
                        }}
                      >
                        Ver Pieza
                      </button>

                      {!isMobile && (
                        <button
                          type="button"
                          onClick={() => onAddToCart && onAddToCart(prod, prod.sizes?.[0] || '7', prod.materials?.[0] || 'Oro Amarillo 18K', 1)}
                          style={{
                            padding: '11px',
                            backgroundColor: 'rgba(255, 255, 255, 0.06)',
                            border: '1px solid rgba(212, 175, 55, 0.5)',
                            borderRadius: '6px',
                            color: '#d4af37',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title="Añadir directo al joyero"
                        >
                          <ShoppingBag size={16} />
                        </button>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            )}
          </main>
        </div>

      </div>
    </div>
  );
}
