import React, { useState, useMemo } from 'react';
import { Sparkles, ShoppingBag, ArrowUpDown, Filter, Eye } from 'lucide-react';
import { defaultJewelryCategories, formatCurrency } from './defaultJewelryData';

export default function JewelryCatalog({
  products = [],
  currency = 'COP',
  initialCategory = 'all',
  onOpenProductDetail,
  onAddToCart,
  searchQuery = ''
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('relevant');

  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Filtro por categoría
    if (selectedCategory !== 'all') {
      if (selectedCategory === '2x1') {
        list = list.filter(p => p.category === 'anillos' || p.category === 'pulseras');
      } else if (selectedCategory === '40off') {
        list = list.filter(p => p.comparePrice > p.price);
      } else {
        list = list.filter(p => p.category === selectedCategory);
      }
    }

    // Filtro por búsqueda
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) || 
        (p.desc && p.desc.toLowerCase().includes(q)) ||
        (p.purity && p.purity.toLowerCase().includes(q))
      );
    }

    // Ordenamiento
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      list.sort((a, b) => (b.comparePrice - b.price) - (a.comparePrice - a.price));
    }

    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <section 
      style={{
        backgroundColor: '#090d16',
        padding: '50px 16px 80px',
        minHeight: '70vh'
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Cabecera del Catálogo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span style={{ color: '#d4af37', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
            Orfebrería Fina & Colecciones Oficiales
          </span>
          <h2 style={{ fontFamily: 'serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 900, color: '#ffffff', margin: 0 }}>
            Catálogo de Joyas & Relojería
          </h2>
        </div>

        {/* Barra de Filtros por Categoría */}
        <div 
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '36px'
          }}
        >
          {defaultJewelryCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '12px',
                  fontSize: '0.84rem',
                  fontWeight: isSelected ? 900 : 700,
                  cursor: 'pointer',
                  backgroundColor: isSelected ? '#d4af37' : '#131b2e',
                  color: isSelected ? '#090d16' : '#cbd5e1',
                  border: isSelected ? '1px solid #d4af37' : '1px solid rgba(212, 175, 55, 0.25)',
                  boxShadow: isSelected ? '0 4px 14px rgba(212, 175, 55, 0.35)' : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Barra de Conteo y Ordenamiento */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            paddingBottom: '20px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: '28px',
            color: '#94a3b8',
            fontSize: '0.82rem'
          }}
        >
          <span>Mostrando <strong>{filteredProducts.length}</strong> piezas exclusivas</span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ArrowUpDown size={15} color="#d4af37" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                backgroundColor: '#131b2e',
                color: '#ffffff',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '8px',
                padding: '6px 12px',
                fontSize: '0.8rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="relevant">Más relevantes</option>
              <option value="price-asc">Menor precio</option>
              <option value="price-desc">Mayor precio</option>
              <option value="discount">Mayor descuento</option>
            </select>
          </div>
        </div>

        {/* Cuadrícula de Joyas (2 cols en móvil, 4 cols en desktop) */}
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
            <p style={{ fontSize: '1.1rem', margin: '0 0 12px' }}>No se encontraron joyas que coincidan con la búsqueda.</p>
            <button
              type="button"
              onClick={() => { setSelectedCategory('all'); }}
              style={{
                backgroundColor: '#d4af37',
                color: '#090d16',
                padding: '10px 20px',
                borderRadius: '10px',
                fontWeight: 900,
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Ver Todas las Joyas
            </button>
          </div>
        ) : (
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '22px'
            }}
          >
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                style={{
                  backgroundColor: '#0d131f',
                  borderRadius: '18px',
                  border: '1.5px solid rgba(212, 175, 55, 0.22)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 10px 28px rgba(0, 0, 0, 0.45)',
                  transition: 'transform 0.2s ease, border-color 0.2s ease'
                }}
              >
                {/* Imagen del Producto */}
                <div 
                  onClick={() => onOpenProductDetail(prod)}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '240px',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    backgroundColor: '#131b2e'
                  }}
                >
                  <img 
                    src={prod.image} 
                    alt={prod.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />

                  {/* Badge de Pureza / Colección */}
                  <div 
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: 'rgba(9, 13, 22, 0.85)',
                      border: '1px solid rgba(212, 175, 55, 0.45)',
                      color: '#d4af37',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '8px'
                    }}
                  >
                    {prod.purity || 'Oro 18K'}
                  </div>

                  {prod.comparePrice && (
                    <div 
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        backgroundColor: '#ef4444',
                        color: '#ffffff',
                        fontSize: '0.68rem',
                        fontWeight: 900,
                        padding: '4px 8px',
                        borderRadius: '6px'
                      }}
                    >
                      PROMO
                    </div>
                  )}
                </div>

                {/* Contenido de la Ficha */}
                <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <h3 
                    onClick={() => onOpenProductDetail(prod)}
                    style={{
                      fontFamily: 'serif',
                      fontSize: '1.08rem',
                      fontWeight: 800,
                      color: '#ffffff',
                      margin: 0,
                      cursor: 'pointer',
                      lineHeight: 1.3,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      minHeight: '2.6em'
                    }}
                  >
                    {prod.title}
                  </h3>

                  {/* Precios en COP */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#f3e5ab' }}>
                      {formatCurrency(prod.price, currency)}
                    </span>
                    {prod.comparePrice && (
                      <span style={{ fontSize: '0.85rem', color: '#64748b', textDecoration: 'line-through' }}>
                        {formatCurrency(prod.comparePrice, currency)}
                      </span>
                    )}
                  </div>

                  {/* Botones de Compra Directa */}
                  <div style={{ display: 'flex', gap: '8px', paddingTop: '6px' }}>
                    <button
                      type="button"
                      onClick={() => onAddToCart(prod, prod.sizes?.[0] || 'Ajustable', prod.materials?.[0] || 'Oro Amarillo 18K')}
                      style={{
                        flex: 1,
                        padding: '11px',
                        background: 'linear-gradient(135deg, #d4af37 0%, #aa7c11 100%)',
                        color: '#090d16',
                        borderRadius: '10px',
                        border: 'none',
                        fontSize: '0.82rem',
                        fontWeight: 900,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <ShoppingBag size={15} />
                      <span>Añadir al Joyero</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenProductDetail(prod)}
                      style={{
                        padding: '11px',
                        backgroundColor: '#131b2e',
                        border: '1px solid rgba(212, 175, 55, 0.3)',
                        borderRadius: '10px',
                        color: '#d4af37',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      title="Ver Detalles"
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
