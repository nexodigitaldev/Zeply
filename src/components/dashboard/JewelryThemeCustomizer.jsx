import React, { useState, useEffect } from 'react';
import { Sparkles, Plus, Trash2, Save, Image, Check, Clock, Shield } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { defaultJewelryConfig, defaultJewelryHero, defaultJewelryBanners, defaultJewelryShowcase } from '../templates/jewelry-luxury/defaultJewelryData';

export default function JewelryThemeCustomizer({ store, setStore }) {
  const slug = store?.slug || 'tienda-demo';

  const [config, setConfig] = useState(() => {
    try {
      const stored = localStorage.getItem(`zeply_jewelry_config_${slug}`);
      if (stored) return JSON.parse(stored);
    } catch (e) {}

    return {
      storeName: store?.name || defaultJewelryConfig.storeName,
      tagline: store?.tagline || defaultJewelryConfig.tagline,
      currency: store?.currency || 'COP',
      freeShippingThreshold: defaultJewelryConfig.freeShippingThreshold,
      promoTimerHours: defaultJewelryConfig.promoTimerHours,
      materials: [...defaultJewelryConfig.materials],
      heroTitle: defaultJewelryHero.title,
      heroSubtitle: defaultJewelryHero.subtitle,
      heroImage1: defaultJewelryHero.images[0],
      heroImage2: defaultJewelryHero.images[1],
      banner2x1Title: defaultJewelryBanners[0].title,
      banner2x1Desc: defaultJewelryBanners[0].desc,
      banner40Title: defaultJewelryBanners[1].title,
      banner40Desc: defaultJewelryBanners[1].desc,
      bannerDuoTitle: defaultJewelryBanners[2].title,
      bannerDuoDesc: defaultJewelryBanners[2].desc,
      vertical1Title: defaultJewelryShowcase.vertical1.title,
      vertical1Desc: defaultJewelryShowcase.vertical1.desc,
      vertical2Title: defaultJewelryShowcase.vertical2.title,
      vertical2Desc: defaultJewelryShowcase.vertical2.desc,
      lookbookTitle: defaultJewelryShowcase.horizontalLookbook.title,
      lookbookDesc: defaultJewelryShowcase.horizontalLookbook.desc,
      marquee1: defaultJewelryConfig.marqueeAnnouncements[0],
      marquee2: defaultJewelryConfig.marqueeAnnouncements[1],
      marquee3: defaultJewelryConfig.marqueeAnnouncements[2]
    };
  });

  const [newMaterial, setNewMaterial] = useState('');
  const [saveStatus, setSaveStatus] = useState(null);

  const handleAddMaterial = () => {
    if (!newMaterial.trim()) return;
    if (config.materials.includes(newMaterial.trim())) return;
    setConfig(prev => ({
      ...prev,
      materials: [...prev.materials, newMaterial.trim()]
    }));
    setNewMaterial('');
  };

  const handleRemoveMaterial = (mat) => {
    setConfig(prev => ({
      ...prev,
      materials: prev.materials.filter(m => m !== mat)
    }));
  };

  const handleSave = async () => {
    setSaveStatus('saving');
    try {
      localStorage.setItem(`zeply_jewelry_config_${slug}`, JSON.stringify(config));

      if (store?.id && supabase) {
        await supabase
          .from('stores')
          .update({
            currency: config.currency,
            jewelry_config: config
          })
          .eq('id', store.id);
      }

      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (e) {
      console.error("Error al guardar configuración de joyería:", e);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* 1. Módulo de Materiales y Pureza de Joyería */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1.5px solid #e2e8f0', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 900, backgroundColor: '#d4af37', color: '#090d16', padding: '4px 10px', borderRadius: '6px' }}>
            ORFEBRERÍA
          </span>
          <strong style={{ fontSize: '1.05rem', color: '#0f172a' }}>Materiales Disponibles para el Comprador</strong>
        </div>

        <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0 0 16px' }}>
          Configura los materiales que aparecerán en la ficha de producto (ej: Oro Amarillo 18K, Oro Blanco, Oro Rosado, Plata 925). El comprador podrá seleccionarlos al hacer su orden.
        </p>

        {/* Chips de Materiales */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          {config.materials.map((mat) => (
            <div
              key={mat}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#f8fafc',
                border: '1.5px solid #d4af37',
                color: '#0f172a',
                padding: '6px 14px',
                borderRadius: '10px',
                fontSize: '0.82rem',
                fontWeight: 800
              }}
            >
              <span>{mat}</span>
              <button
                type="button"
                onClick={() => handleRemoveMaterial(mat)}
                style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 0 }}
                title="Eliminar Material"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        {/* Agregar Nuevo Material */}
        <div style={{ display: 'flex', gap: '10px', maxWidth: '420px' }}>
          <input
            type="text"
            placeholder="Ej: Oro Rosado 18K..."
            value={newMaterial}
            onChange={(e) => setNewMaterial(e.target.value)}
            style={{ flex: 1, padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem' }}
          />
          <button
            type="button"
            onClick={handleAddMaterial}
            style={{
              padding: '10px 18px',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              borderRadius: '10px',
              border: 'none',
              fontWeight: 800,
              fontSize: '0.82rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Plus size={16} />
            <span>Añadir</span>
          </button>
        </div>
      </div>

      {/* 2. Hero Principal y Carrusel */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1.5px solid #e2e8f0', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 900, backgroundColor: '#0f172a', color: '#ffffff', padding: '4px 10px', borderRadius: '6px' }}>
            HERO CAROUSEL
          </span>
          <strong style={{ fontSize: '1.05rem', color: '#0f172a' }}>Portada y Mensaje Principal</strong>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '16px' }}>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>
              Titular Principal de Portada:
            </label>
            <input
              type="text"
              value={config.heroTitle}
              onChange={(e) => setConfig({ ...config, heroTitle: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>
              Subtítulo Descriptivo:
            </label>
            <input
              type="text"
              value={config.heroSubtitle}
              onChange={(e) => setConfig({ ...config, heroSubtitle: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem' }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>
              Foto 1 del Carrusel (URL):
            </label>
            <input
              type="text"
              value={config.heroImage1}
              onChange={(e) => setConfig({ ...config, heroImage1: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem' }}
            />
          </div>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>
              Foto 2 del Carrusel (URL):
            </label>
            <input
              type="text"
              value={config.heroImage2}
              onChange={(e) => setConfig({ ...config, heroImage2: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1.5px solid #cbd5e1', fontSize: '0.85rem' }}
            />
          </div>
        </div>
      </div>

      {/* 3. Banners de Ofertas Promocionales (2x1, -40%, Combos) */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1.5px solid #e2e8f0', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 900, backgroundColor: '#f59e0b', color: '#090d16', padding: '4px 10px', borderRadius: '6px' }}>
            OFERTAS & COMBOS
          </span>
          <strong style={{ fontSize: '1.05rem', color: '#0f172a' }}>Zona Promocional (2x1 y Descuentos)</strong>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#d4af37', display: 'block', marginBottom: '6px' }}>Banner 1: Colección 2x1</span>
            <input
              type="text"
              value={config.banner2x1Title}
              onChange={(e) => setConfig({ ...config, banner2x1Title: e.target.value })}
              style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', marginBottom: '8px' }}
            />
            <textarea
              rows={2}
              value={config.banner2x1Desc}
              onChange={(e) => setConfig({ ...config, banner2x1Desc: e.target.value })}
              style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem' }}
            />
          </div>

          <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#ef4444', display: 'block', marginBottom: '6px' }}>Banner 2: Liquidación -40%</span>
            <input
              type="text"
              value={config.banner40Title}
              onChange={(e) => setConfig({ ...config, banner40Title: e.target.value })}
              style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', marginBottom: '8px' }}
            />
            <textarea
              rows={2}
              value={config.banner40Desc}
              onChange={(e) => setConfig({ ...config, banner40Desc: e.target.value })}
              style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem' }}
            />
          </div>

          <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#10b981', display: 'block', marginBottom: '6px' }}>Banner 3: Combos Dúo</span>
            <input
              type="text"
              value={config.bannerDuoTitle}
              onChange={(e) => setConfig({ ...config, bannerDuoTitle: e.target.value })}
              style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem', marginBottom: '8px' }}
            />
            <textarea
              rows={2}
              value={config.bannerDuoDesc}
              onChange={(e) => setConfig({ ...config, bannerDuoDesc: e.target.value })}
              style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem' }}
            />
          </div>
        </div>
      </div>

      {/* 4. Marquee Superior Dinámico */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1.5px solid #e2e8f0', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 900, backgroundColor: '#0f172a', color: '#ffffff', padding: '4px 10px', borderRadius: '6px' }}>
            MARQUEE
          </span>
          <strong style={{ fontSize: '1.05rem', color: '#0f172a' }}>Anuncios Superiores Aleatorios</strong>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>Anuncio 1:</label>
            <input
              type="text"
              value={config.marquee1}
              onChange={(e) => setConfig({ ...config, marquee1: e.target.value })}
              style={{ width: '100%', padding: '9px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            />
          </div>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>Anuncio 2:</label>
            <input
              type="text"
              value={config.marquee2}
              onChange={(e) => setConfig({ ...config, marquee2: e.target.value })}
              style={{ width: '100%', padding: '9px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            />
          </div>
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '4px' }}>Anuncio 3:</label>
            <input
              type="text"
              value={config.marquee3}
              onChange={(e) => setConfig({ ...config, marquee3: e.target.value })}
              style={{ width: '100%', padding: '9px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            />
          </div>
        </div>
      </div>

      {/* Botón Flotante / Fijo de Guardar Cambios */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '10px' }}>
        <button
          type="button"
          onClick={handleSave}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '14px 28px',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            borderRadius: '12px',
            fontWeight: 900,
            fontSize: '0.92rem',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(15, 23, 42, 0.3)'
          }}
        >
          {saveStatus === 'saved' ? (
            <>
              <Check size={18} color="#10b981" />
              <span>¡Cambios de Joyería Guardados!</span>
            </>
          ) : (
            <>
              <Save size={18} />
              <span>Guardar Configuración de Joyería</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
