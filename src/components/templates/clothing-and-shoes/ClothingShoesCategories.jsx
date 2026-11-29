import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ClothingShoesCategories({ onFilterCategory, onExploreAll, customCategories = null }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const defaultCategories = [
    {
      id: "calzado",
      title: "Sneakers & Calzado",
      subtitle: "Deportivos, casuales y retro",
      modelsCount: "42 MODELOS",
      image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "chaquetas",
      title: "Chaquetas & Hoodies",
      subtitle: "Algodón pesado y térmicas",
      modelsCount: "28 MODELOS",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "camisetas",
      title: "Camisetas & Tops",
      subtitle: "Corte regular y oversize 240g",
      modelsCount: "35 MODELOS",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "pantalones",
      title: "Jeans & Joggers",
      subtitle: "Corte táctico y comodidad total",
      modelsCount: "19 MODELOS",
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const categories = customCategories || defaultCategories;

  return (
    <section 
      style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '64px 20px 48px'
      }}
    >
      <div 
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '28px',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <span 
            style={{
              fontSize: '0.72rem',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#64748b',
              display: 'block',
              marginBottom: '4px'
            }}
          >
            Navegación Rápida
          </span>
          <h2 
            style={{
              fontSize: '2rem',
              fontWeight: 900,
              color: '#0b1528',
              letterSpacing: '-0.02em',
              margin: 0
            }}
          >
            Especialidades de la Tienda
          </h2>
        </div>

        <button
          type="button"
          onClick={onExploreAll}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '0.88rem',
            fontWeight: 800,
            color: '#0b1528',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer'
          }}
        >
          <span>Ver catálogo completo</span>
          <ArrowRight size={16} />
        </button>
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: isMobile ? '12px' : '20px'
        }}
      >
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onFilterCategory(cat.id)}
            style={{
              height: isMobile ? '210px' : '320px',
              borderRadius: isMobile ? '16px' : '24px',
              overflow: 'hidden',
              position: 'relative',
              backgroundColor: '#0f172a',
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
              transition: 'transform 0.25s, box-shadow 0.25s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 16px 36px rgba(0,0,0,0.16)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)';
            }}
          >
            <img
              src={cat.image}
              alt={cat.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block'
              }}
            />
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.25) 50%, transparent 100%)'
              }} 
            />
            
            <div 
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                right: '20px',
                color: '#ffffff'
              }}
            >
              <span 
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#fde047',
                  display: 'block',
                  marginBottom: '4px'
                }}
              >
                {cat.modelsCount}
              </span>
              <h4 
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  lineHeight: 1.15,
                  margin: 0
                }}
              >
                {cat.title}
              </h4>
              <p 
                style={{
                  fontSize: '0.8rem',
                  color: '#cbd5e1',
                  margin: '4px 0 0',
                  lineHeight: 1.35
                }}
              >
                {cat.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
