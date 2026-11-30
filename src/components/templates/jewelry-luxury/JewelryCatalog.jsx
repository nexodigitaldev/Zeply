import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, RotateCcw, Sparkles, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { defaultJewelryProducts } from './defaultJewelryData';
import JewelryProductCard from './JewelryProductCard';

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
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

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
  // MODO 1: PORTADA HOME (Sección "LOS MÁS VENDIDOS" - 2x2 en móvil, 4 en PC)
  // =========================================================================
  if (isHomeFeatured) {
    const featuredItems = allProducts.slice(0, 4);

    return (
      <section 
        style={{
          backgroundColor: '#05070c',
          padding: isMobile ? '24px 12px 42px' : '32px 16px 54px',
          width: '100%',
          maxWidth: '100%',
          overflowX: 'hidden',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
          {/* Título de la Sección */}
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '20px' : '32px' }}>
            <h2 
              style={{
                fontFamily: 'serif',
                fontSize: isMobile ? '1.45rem' : '1.85rem',
                fontWeight: 900,
                color: '#ffffff',
                margin: 0,
                letterSpacing: '0.06em'
              }}
            >
              LOS MÁS VENDIDOS
            </h2>
          </div>

          {/* Cuadrícula de Productos: 2 por fila en móvil, 4 en PC */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
              gap: isMobile ? '10px' : '20px',
              width: '100%',
              boxSizing: 'border-box'
            }}
          >
            {featuredItems.map((prod) => (
              <JewelryProductCard
                key={prod.id}
                product={prod}
                currency={currency}
                isMobile={isMobile}
                onOpenDetail={onOpenProductDetail}
                onAddToCart={onAddToCart}
                buttonText="Añadir al Joyero"
                showQuickAdd={false}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // MODO 2: CATÁLOGO COMPLETO (Sidebar en PC / Acordeón Inteligente en Móvil)
  // =========================================================================
  const currentCatObj = categories.find(c => c.id === selectedCategory);

  return (
    <div 
      style={{ 
        backgroundColor: '#05070c', 
        minHeight: '80vh', 
        padding: isMobile ? '20px 12px 60px' : '36px 16px 80px',
        width: '100%',
        maxWidth: '100%',
        overflowX: 'hidden',
        boxSizing: 'border-box'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>

        {/* Encabezado y Breadcrumbs */}
        <div style={{ marginBottom: isMobile ? '18px' : '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '6px' }}>
            <span>Inicio</span>
            <span>/</span>
            <span style={{ color: '#d4af37', fontWeight: 700 }}>Catálogo Oficial de Joyería</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h1 
                style={{ 
                  fontFamily: 'serif', 
                  fontSize: isMobile ? '1.65rem' : '2.4rem', 
                  fontWeight: 900, 
                  color: '#ffffff', 
                  margin: 0,
                  letterSpacing: '0.02em' 
                }}
              >
                Colecciones Exclusivas
              </h1>
              <p style={{ color: '#94a3b8', fontSize: isMobile ? '0.78rem' : '0.9rem', margin: '4px 0 0' }}>
                Mostrando {filteredProducts.length} piezas forjadas en Oro 18K y Relojería de Alta Gama.
              </p>
            </div>

            {/* Selector de Orden */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Ordenar:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  backgroundColor: '#0a0e17',
                  border: '1px solid rgba(212, 175, 55, 0.35)',
                  color: '#f3e5ab',
                  padding: isMobile ? '6px 10px' : '8px 12px',
                  borderRadius: '8px',
                  fontSize: isMobile ? '0.75rem' : '0.82rem',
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

        {/* En móvil: Pastillas Horizontales Rápidas de Categoría */}
        {isMobile && (
          <div 
            style={{
              display: 'flex',
              gap: '8px',
              overflowX: 'auto',
              paddingBottom: '10px',
              marginBottom: '14px',
              scrollbarWidth: 'none',
              width: '100%',
              boxSizing: 'border-box'
            }}
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    backgroundColor: active ? '#d4af37' : '#0c121e',
                    color: active ? '#090d16' : '#cbd5e1',
                    border: active ? '1px solid #d4af37' : '1px solid rgba(212, 175, 55, 0.25)',
                    borderRadius: '20px',
                    padding: '6px 14px',
                    fontSize: '0.75rem',
                    fontWeight: active ? 900 : 600,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    flexShrink: 0
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        )}

        {/* En móvil: Botón Acordeón Inteligente para Filtros Avanzados */}
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '11px 14px',
              backgroundColor: '#070a10',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              borderRadius: '10px',
              color: '#f3e5ab',
              fontWeight: 800,
              fontSize: '0.82rem',
              cursor: 'pointer',
              marginBottom: '16px',
              boxSizing: 'border-box'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <SlidersHorizontal size={15} color="#d4af37" />
              <span>Filtros ({currentCatObj?.label || 'Todos'})</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#d4af37', fontSize: '0.74rem' }}>
              <span>{mobileFilterOpen ? 'Ocultar' : 'Filtrar Material & Precio'}</span>
              {mobileFilterOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </div>
          </button>
        )}

        {/* Layout: Sidebar a la izquierda en PC / Desplegado Condicional en Móvil */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '260px 1fr',
            gap: isMobile ? '16px' : '32px',
            alignItems: 'start',
            width: '100%',
            boxSizing: 'border-box'
          }}
        >
          {/* SIDEBAR DE FILTROS: En móvil solo visible si mobileFilterOpen está abierto */}
          {(!isMobile || mobileFilterOpen) && (
            <aside
              style={{
                backgroundColor: '#070a10',
                border: '1px solid rgba(212, 175, 55, 0.35)',
                borderRadius: '14px',
                padding: isMobile ? '14px' : '24px',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.7)',
                display: 'flex',
                flexDirection: 'column',
                gap: isMobile ? '14px' : '22px',
                position: isMobile ? 'static' : 'sticky',
                top: '90px',
                width: '100%',
                boxSizing: 'border-box'
              }}
            >
              {/* Cabecera del Sidebar */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Filter size={15} color="#d4af37" />
                  <span style={{ fontSize: '0.82rem', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#ffffff' }}>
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

              {/* Filtro 1: Categorías (solo en desktop, ya que móvil tiene pastillas) */}
              {!isMobile && (
                <div>
                  <h4 style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#d4af37', margin: '0 0 10px' }}>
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
              )}

              {/* Filtro 2: Material / Acabado */}
              <div>
                <h4 style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#d4af37', margin: '0 0 8px' }}>
                  Material / Pureza
                </h4>
                <div style={{ display: 'flex', flexDirection: isMobile ? 'row' : 'column', flexWrap: 'wrap', gap: '6px' }}>
                  {materialsList.map((mat) => {
                    const isActive = selectedMaterial === mat.id;
                    return (
                      <button
                        key={mat.id}
                        type="button"
                        onClick={() => setSelectedMaterial(mat.id)}
                        style={{
                          background: isActive ? 'rgba(212, 175, 55, 0.18)' : 'none',
                          border: isActive ? '1px solid #d4af37' : '1px solid rgba(255, 255, 255, 0.1)',
                          color: isActive ? '#f3e5ab' : '#94a3b8',
                          padding: isMobile ? '5px 9px' : '7px 10px',
                          borderRadius: '8px',
                          textAlign: 'left',
                          fontSize: isMobile ? '0.74rem' : '0.8rem',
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
                <h4 style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#d4af37', margin: '0 0 8px' }}>
                  Rango de Precio
                </h4>
                <div style={{ display: 'flex', flexDirection: isMobile ? 'row' : 'column', flexWrap: 'wrap', gap: '6px' }}>
                  {[
                    { id: 'all', label: 'Todos' },
                    { id: 'under-200k', label: 'Hasta $200K' },
                    { id: '200k-350k', label: '$200K - $350K' },
                    { id: 'over-350k', label: '+ $350K' }
                  ].map((rng) => {
                    const isActive = priceRange === rng.id;
                    return (
                      <button
                        key={rng.id}
                        type="button"
                        onClick={() => setPriceRange(rng.id)}
                        style={{
                          background: isActive ? 'rgba(212, 175, 55, 0.18)' : 'none',
                          border: isActive ? '1px solid #d4af37' : '1px solid rgba(255, 255, 255, 0.1)',
                          color: isActive ? '#f3e5ab' : '#94a3b8',
                          padding: isMobile ? '5px 9px' : '7px 10px',
                          borderRadius: '8px',
                          textAlign: 'left',
                          fontSize: isMobile ? '0.74rem' : '0.8rem',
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
                  padding: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: '#f3e5ab', fontWeight: 700 }}>
                  <ShieldCheck size={14} color="#d4af37" />
                  <span>Garantía de Kilataje 18K</span>
                </div>
                <p style={{ fontSize: '0.7rem', color: '#cbd5e1', margin: 0 }}>
                  Cada joya incluye certificado físico de autenticidad.
                </p>
              </div>
            </aside>
          )}

          {/* ÁREA DERECHA: GRILLA DE PRODUCTOS (Estrictamente de dos en dos en móvil) */}
          <main style={{ width: '100%', minWidth: 0, boxSizing: 'border-box' }}>
            {filteredProducts.length === 0 ? (
              <div 
                style={{
                  backgroundColor: '#070a10',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '50px 20px',
                  textAlign: 'center',
                  color: '#94a3b8'
                }}
              >
                <Sparkles size={36} color="#d4af37" style={{ margin: '0 auto 12px' }} />
                <h3 style={{ color: '#ffffff', fontSize: '1.1rem', margin: '0 0 8px' }}>
                  No se encontraron piezas con estos filtros
                </h3>
                <p style={{ fontSize: '0.82rem', margin: '0 0 16px' }}>
                  Intenta cambiar la categoría o limpiar los filtros.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  style={{
                    padding: '8px 18px',
                    backgroundColor: '#d4af37',
                    color: '#090d16',
                    borderRadius: '8px',
                    border: 'none',
                    fontWeight: 800,
                    cursor: 'pointer',
                    fontSize: '0.82rem'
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
                  gap: isMobile ? '10px' : '22px',
                  width: '100%',
                  boxSizing: 'border-box'
                }}
              >
                {filteredProducts.map((prod) => (
                  <JewelryProductCard
                    key={prod.id}
                    product={prod}
                    currency={currency}
                    isMobile={isMobile}
                    onOpenDetail={onOpenProductDetail}
                    onAddToCart={onAddToCart}
                    buttonText="Ver Pieza"
                    showQuickAdd={true}
                  />
                ))}
              </div>
            )}
          </main>
        </div>

      </div>
    </div>
  );
}
