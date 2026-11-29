import React, { useState, useMemo, useEffect } from 'react';
import { Filter, SlidersHorizontal, Star, ShoppingBag, RotateCcw, Flame } from 'lucide-react';
import { formatCurrency } from './defaultClothingShoesData';

export default function ClothingShoesCatalog({
  products = [],
  initialCategory = 'all',
  activeCampaign = null,
  currency = 'COP',
  onResetCampaign,
  onOpenProductDetail,
  onQuickAddToCart
}) {
  const highestPrice = useMemo(() => {
    if (!products || products.length === 0) return 600000;
    const max = Math.max(...products.map((p) => p.price || 0));
    return max > 0 ? max : 600000;
  }, [products]);

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [maxPrice, setMaxPrice] = useState(highestPrice);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    setMaxPrice(highestPrice);
  }, [highestPrice]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCampaign) {
      result = result.filter((p) => p.campaign === activeCampaign);
    }

    if (selectedCategory !== 'all') {
      result = result.filter(
        (p) => p.category === selectedCategory || p.subCategory === selectedCategory
      );
    }

    result = result.filter((p) => p.price <= maxPrice);

    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes?.some((s) => selectedSizes.includes(s))
      );
    }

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
  }, [products, activeCampaign, selectedCategory, maxPrice, selectedSizes, sortBy]);

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedSizes([]);
    setMaxPrice(150);
    setSortBy('featured');
    if (onResetCampaign) onResetCampaign();
  };

  const shoeSizes = ['38', '39', '40', '41', '42', '43', '44', '45'];
  const clothSizes = ['S', 'M', 'L', 'XL'];

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '36px 20px 80px' }}>
      
      {/* Banner de Campaña de Oferta Activa */}
      {activeCampaign && (
        <div 
          style={{
            marginBottom: '28px',
            padding: '18px 24px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #dc2626 0%, #be123c 100%)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            boxShadow: '0 10px 25px rgba(220, 38, 38, 0.25)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div 
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900
              }}
            >
              <Flame size={24} className="text-amber-300" />
            </div>
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 900, margin: 0 }}>
                {activeCampaign === '2x1' && '👟 Promoción Activa: 2x1 en Sneakers Urbanos'}
                {activeCampaign === '40off' && '🔥 Promoción Activa: Liquidación -40% en Hoodies y Chaquetas'}
                {activeCampaign === 'envio-gratis' && '📦 Promoción Activa: Arma tu Outfit & Envío Gratis'}
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#ffe4e6', margin: '3px 0 0' }}>
                {activeCampaign === '2x1' && 'Añade 2 pares elegibles al carrito y el de menor valor se descontará automáticamente.'}
                {activeCampaign === '40off' && 'Prendas con el mayor descuento de temporada disponible.'}
                {activeCampaign === 'envio-gratis' && 'Lleva 1 calzado + 1 prenda de vestir y recibe flete gratuito.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onResetCampaign}
            style={{
              padding: '10px 18px',
              backgroundColor: '#ffffff',
              color: '#be123c',
              fontWeight: 900,
              fontSize: '0.82rem',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}
          >
            Ver Todo el Catálogo
          </button>
        </div>
      )}

      {/* Encabezado y Contador */}
      <div 
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '28px'
        }}
      >
        <div>
          <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: '#64748b', fontWeight: 600, marginBottom: '6px' }}>
            <span>Inicio</span>
            <span>/</span>
            <span style={{ color: '#0f172a', fontWeight: 800 }}>Catálogo Oficial de Ropa y Calzado</span>
          </nav>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0b1528', letterSpacing: '-0.02em', margin: 0 }}>
            Catálogo Completo
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span 
            style={{
              fontSize: '0.82rem',
              fontWeight: 800,
              padding: '8px 16px',
              backgroundColor: '#f1f5f9',
              borderRadius: '10px',
              color: '#334155'
            }}
          >
            {filteredProducts.length} {filteredProducts.length === 1 ? 'producto' : 'productos'}
          </span>

          {(selectedCategory !== 'all' || selectedSizes.length > 0 || maxPrice < highestPrice || activeCampaign) && (
            <button
              type="button"
              onClick={handleResetFilters}
              style={{
                fontSize: '0.82rem',
                fontWeight: 800,
                color: '#e11d48',
                background: 'none',
                border: 'none',
                textDecoration: 'underline',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer'
              }}
            >
              <RotateCcw size={13} />
              <span>Limpiar Filtros</span>
            </button>
          )}
        </div>
      </div>

      {/* Layout 2 Columnas: Sidebar + Grid */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '270px 1fr',
          gap: '32px',
          alignItems: 'start'
        }}
      >
        
        {/* BARRA LATERAL DE FILTROS */}
        <aside 
          style={{
            backgroundColor: '#ffffff',
            padding: '24px',
            borderRadius: '20px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 14px rgba(0,0,0,0.03)',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            position: 'sticky',
            top: '88px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid #e2e8f0' }}>
            <h3 style={{ fontSize: '0.78rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0b1528', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              <Filter size={15} color="#475569" />
              <span>Filtros Avanzados</span>
            </h3>
          </div>

          {/* Categoría */}
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#334155', marginBottom: '8px' }}>
              Categoría Principal
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                style={{
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: selectedCategory === 'all' ? '2px solid #0f172a' : '1px solid #e2e8f0',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  backgroundColor: selectedCategory === 'all' ? '#0f172a' : '#f8fafc',
                  color: selectedCategory === 'all' ? '#ffffff' : '#334155',
                  cursor: 'pointer'
                }}
              >
                Todos
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('calzado')}
                style={{
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: selectedCategory === 'calzado' ? '2px solid #0f172a' : '1px solid #e2e8f0',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  backgroundColor: selectedCategory === 'calzado' ? '#0f172a' : '#f8fafc',
                  color: selectedCategory === 'calzado' ? '#ffffff' : '#334155',
                  cursor: 'pointer'
                }}
              >
                👟 Calzado
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('ropa')}
                style={{
                  gridColumn: 'span 2',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: selectedCategory === 'ropa' ? '2px solid #0f172a' : '1px solid #e2e8f0',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  backgroundColor: selectedCategory === 'ropa' ? '#0f172a' : '#f8fafc',
                  color: selectedCategory === 'ropa' ? '#ffffff' : '#334155',
                  cursor: 'pointer'
                }}
              >
                👕 Ropa & Streetwear
              </button>
            </div>
          </div>

          {/* Tallas de Calzado */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#334155' }}>
                Tallas Calzado (EUR)
              </label>
              <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 700 }}>Números</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
              {shoeSizes.map((size) => {
                const isActive = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleSize(size)}
                    style={{
                      padding: '8px 0',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      borderRadius: '8px',
                      border: isActive ? '2px solid #0f172a' : '1px solid #cbd5e1',
                      backgroundColor: isActive ? '#0f172a' : '#ffffff',
                      color: isActive ? '#ffffff' : '#0f172a',
                      cursor: 'pointer'
                    }}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tallas de Ropa */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#334155' }}>
                Tallas Ropa
              </label>
              <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 700 }}>Letras</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
              {clothSizes.map((size) => {
                const isActive = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleSize(size)}
                    style={{
                      padding: '8px 0',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      borderRadius: '8px',
                      border: isActive ? '2px solid #0f172a' : '1px solid #cbd5e1',
                      backgroundColor: isActive ? '#0f172a' : '#ffffff',
                      color: isActive ? '#ffffff' : '#0f172a',
                      cursor: 'pointer'
                    }}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slider de Precio */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#334155' }}>
                Precio Máximo
              </label>
              <span style={{ fontSize: '0.85rem', fontWeight: 900, color: '#0f172a' }}>
                {formatCurrency(maxPrice, currency)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={highestPrice}
              step={highestPrice > 1000 ? 10000 : 5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#0f172a', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', marginTop: '4px' }}>
              <span>{formatCurrency(0, currency)}</span>
              <span>{formatCurrency(highestPrice, currency)}</span>
            </div>
          </div>
        </aside>

        {/* GRILLA DE PRODUCTOS + TOOLBAR */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Toolbar de Ordenamiento */}
          <div 
            style={{
              backgroundColor: '#ffffff',
              padding: '14px 20px',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.82rem' }}>
              <span style={{ color: '#64748b', fontWeight: 700 }}>Ordenar por:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '7px 12px',
                  borderRadius: '10px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  color: '#0f172a',
                  cursor: 'pointer'
                }}
              >
                <option value="featured">Populares / Más vendidos</option>
                <option value="price-low">Precio: Menor a Mayor</option>
                <option value="price-high">Precio: Mayor a Menor</option>
                <option value="discount">Mayor Descuento</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                onClick={() => setSelectedCategory('calzado')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  backgroundColor: '#f1f5f9',
                  border: 'none',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  color: '#0f172a',
                  cursor: 'pointer'
                }}
              >
                Solo Sneakers
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('ropa')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  backgroundColor: '#f1f5f9',
                  border: 'none',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  color: '#0f172a',
                  cursor: 'pointer'
                }}
              >
                Solo Ropa
              </button>
            </div>
          </div>

          {/* Grilla de Cards */}
          {filteredProducts.length > 0 ? (
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '24px'
              }}
            >
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    border: '1px solid #e2e8f0',
                    overflow: 'hidden',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'transform 0.2s, box-shadow 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 14px 30px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.03)';
                  }}
                >
                  {/* Foto de Producto con Badges */}
                  <div
                    onClick={() => onOpenProductDetail(p)}
                    style={{
                      height: '270px',
                      backgroundColor: '#f1f5f9',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer'
                    }}
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block'
                      }}
                    />

                    <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <span 
                        style={{
                          backgroundColor: 'rgba(15, 23, 42, 0.9)',
                          color: '#ffffff',
                          fontSize: '0.68rem',
                          fontWeight: 900,
                          textTransform: 'uppercase',
                          padding: '4px 8px',
                          borderRadius: '6px'
                        }}
                      >
                        {p.badge}
                      </span>
                      {p.discount && (
                        <span 
                          style={{
                            backgroundColor: '#e11d48',
                            color: '#ffffff',
                            fontSize: '0.68rem',
                            fontWeight: 900,
                            textTransform: 'uppercase',
                            padding: '4px 8px',
                            borderRadius: '6px'
                          }}
                        >
                          {p.discount}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Info de Producto */}
                  <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.04em' }}>
                          {p.category === 'calzado' ? '👟 Calzado' : '👕 Ropa'}
                        </span>
                        <span style={{ fontSize: '0.78rem', fontWeight: 900, color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <Star size={13} className="fill-amber-400 text-amber-400" />
                          <span>{p.rating}</span>
                        </span>
                      </div>

                      <h4
                        onClick={() => onOpenProductDetail(p)}
                        style={{
                          fontSize: '0.96rem',
                          fontWeight: 800,
                          color: '#0b1528',
                          margin: '0 0 6px',
                          lineHeight: 1.3,
                          cursor: 'pointer'
                        }}
                      >
                        {p.title}
                      </h4>

                      <p style={{ fontSize: '0.74rem', color: '#64748b', margin: 0 }}>
                        Tallas: {p.sizes?.slice(0, 5).join(', ')}{p.sizes?.length > 5 ? '...' : ''}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9' }}>
                      <div>
                        <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0b1528' }}>
                          {formatCurrency(p.price, currency)}
                        </span>
                        {p.comparePrice && (
                          <span style={{ fontSize: '0.78rem', color: '#94a3b8', textDecoration: 'line-through', marginLeft: '6px' }}>
                            {formatCurrency(p.comparePrice, currency)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onQuickAddToCart(p)}
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '10px',
                          backgroundColor: '#f1f5f9',
                          color: '#0f172a',
                          border: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0f172a'; e.currentTarget.style.color = '#ffffff'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#0f172a'; }}
                        title="Añadir a la bolsa"
                      >
                        <ShoppingBag size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div 
              style={{
                textAlign: 'center',
                padding: '64px 20px',
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                border: '1px dashed #cbd5e1'
              }}
            >
              <SlidersHorizontal size={36} color="#94a3b8" style={{ margin: '0 auto 12px' }} />
              <h4 style={{ fontSize: '1.05rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>
                No encontramos productos con estos filtros
              </h4>
              <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '6px 0 16px' }}>
                Prueba ampliando el rango de precio o restableciendo las tallas seleccionadas.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Restablecer todos los filtros
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
