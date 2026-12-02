import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Save,
  Check,
  Plus,
  Trash2,
  Users,
  FileText,
  Layers,
  Tag,
  Sliders,
  ExternalLink
} from 'lucide-react';
import FragranceNoirShippingPanel from './FragranceNoirShippingPanel';
import {
  loadNoirConfig,
  saveNoirConfig,
  buildMergedCatalog,
  getStoreCustomers,
  getCustomerOrders
} from '../templates/fragrance-noir/noirConfigStore';

export default function FragranceNoirCustomizer({ store, setStore }) {
  const slug = store?.slug || 'tienda-demo';
  const [config, setConfig] = useState(() => loadNoirConfig(store));
  const [activeSection, setActiveSection] = useState('hero'); // hero | categories | featured | help | customers
  const [saveState, setSaveState] = useState(null);

  const catalogProducts = useMemo(() => buildMergedCatalog(slug), [slug]);
  const registeredCustomers = useMemo(() => getStoreCustomers(slug), [slug, activeSection]);
  const allOrders = useMemo(() => getCustomerOrders(slug), [slug, activeSection]);

  const handleSaveAll = async () => {
    setSaveState('saving');
    await saveNoirConfig(store, config);
    if (setStore) {
      setStore((prev) => ({
        ...prev,
        fragrance_noir_config: config,
        currency: config.currency,
        whatsapp: config.whatsappNumber
      }));
    }
    setSaveState('saved');
    setTimeout(() => setSaveState(null), 3000);
  };

  const toggleProductInList = (field, id) => {
    setConfig((prev) => {
      const list = prev[field] || [];
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
      return { ...prev, [field]: next };
    });
  };

  const updateCategoryField = (idx, field, val) => {
    setConfig((prev) => {
      const nextCats = prev.categories.map((c, i) => (i === idx ? { ...c, [field]: val } : c));
      return { ...prev, categories: nextCats };
    });
  };

  const handleAddCategory = () => {
    const uid = `cat-${Date.now().toString().slice(-4)}`;
    setConfig((prev) => ({
      ...prev,
      categories: [
        ...prev.categories,
        {
          id: uid,
          title: 'Nueva Categoría',
          tag: 'EXCLUSIVO',
          image: '/assets/fragrance-noir/cat-unisex.jpg',
          visibleInHome: true,
          visibleInMenu: true,
          description: 'Selección exclusiva de fragancias.'
        }
      ]
    }));
  };

  const updateHeroSlide = (idx, field, val) => {
    setConfig((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        slides: prev.hero.slides.map((s, i) => (i === idx ? { ...s, [field]: val } : s))
      }
    }));
  };

  const addHeroSlide = () => {
    if (config.hero.slides.length >= 4) return;
    setConfig((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        slides: [
          ...prev.hero.slides,
          {
            id: `0${prev.hero.slides.length + 1}`,
            name: 'Nuevo Perfume Portada',
            brand: 'MARCA LUX',
            concentration: 'Eau de Parfum • 100ml',
            image: '/assets/fragrance-noir/hero-bleu.jpg',
            glowColor: 'rgba(198, 146, 56, 0.35)'
          }
        ]
      }
    }));
  };

  const removeHeroSlide = (idx) => {
    if (config.hero.slides.length <= 1) return;
    setConfig((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        slides: prev.hero.slides.filter((_, i) => i !== idx)
      }
    }));
  };

  const sectionsNav = [
    { id: 'hero', label: 'Portada & Rotación 60s', icon: Sparkles },
    { id: 'categories', label: 'Categorías & Menú', icon: Layers },
    { id: 'featured', label: 'Destacados & Ofertas', icon: Tag },
    { id: 'help', label: 'Ayuda & Redes Sociales', icon: FileText },
    { id: 'customers', label: `Usuarios (${registeredCustomers.length})`, icon: Users }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Header del Customizer */}
      <div
        style={{
          backgroundColor: '#07080b',
          color: '#ffffff',
          borderRadius: '18px',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
          border: '1px solid #27272a'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 900, backgroundColor: '#c69238', color: '#07080b', padding: '3px 9px', borderRadius: '999px' }}>
              CMS FRAGRANCE LUX NOIR
            </span>
          </div>
          <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>
            Administrador Completo de Perfumería Cinematográfica
          </h3>
          <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#a1a1aa' }}>
            Configura portada rotatoria cada 60s, categorías, productos destacados, ofertas, textos legales, redes sociales y clientes registrados.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={() => window.open(`/tienda/${slug}?theme=fragrance-noir`, '_blank')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 16px',
              borderRadius: '12px',
              backgroundColor: 'rgba(255,255,255,0.08)',
              color: '#e2b467',
              fontWeight: 700,
              fontSize: '0.8rem',
              border: '1px solid rgba(255,255,255,0.16)',
              cursor: 'pointer'
            }}
          >
            <ExternalLink size={14} />
            <span>Ver Tienda</span>
          </button>

          <button
            type="button"
            onClick={handleSaveAll}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '10px 20px',
              borderRadius: '12px',
              backgroundColor: saveState === 'saved' ? '#10b981' : '#c69238',
              color: saveState === 'saved' ? '#ffffff' : '#09090b',
              fontWeight: 900,
              fontSize: '0.84rem',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {saveState === 'saved' ? <Check size={16} /> : <Save size={16} />}
            <span>{saveState === 'saved' ? '¡Cambios Guardados!' : 'Guardar Todo'}</span>
          </button>
        </div>
      </div>

      {/* Pestañas del CMS */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {sectionsNav.map((tab) => {
          const Icon = tab.icon;
          const active = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSection(tab.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '9px 15px',
                borderRadius: '12px',
                backgroundColor: active ? '#0f172a' : '#f1f5f9',
                color: active ? '#e2b467' : '#334155',
                border: active ? '1.5px solid #c69238' : '1px solid #cbd5e1',
                fontWeight: 800,
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================== */}
      {/* TAB 1: HERO TEXTS & ROTATING PERFUMES (60s)                        */}
      {/* ================================================================== */}
      {activeSection === 'hero' && (
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1px solid #e2e8f0', padding: '22px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <strong style={{ fontSize: '1rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sliders size={16} color="#c69238" />
            <span>Identidad General & Textos Izquierdos de Portada</span>
          </strong>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Nombre de la Tienda</label>
              <input
                type="text"
                value={config.storeName}
                onChange={(e) => setConfig({ ...config, storeName: e.target.value })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Eyebrow Superior Hero</label>
              <input
                type="text"
                value={config.hero.eyebrow}
                onChange={(e) => setConfig({ ...config, hero: { ...config.hero, eyebrow: e.target.value } })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Título Parte 1 (Blanco)</label>
              <input
                type="text"
                value={config.hero.titlePart1}
                onChange={(e) => setConfig({ ...config, hero: { ...config.hero, titlePart1: e.target.value } })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Título Parte 2 (Dorado Cursiva)</label>
              <input
                type="text"
                value={config.hero.titlePart2}
                onChange={(e) => setConfig({ ...config, hero: { ...config.hero, titlePart2: e.target.value } })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Subtítulo Hero</label>
              <input
                type="text"
                value={config.hero.subtitle}
                onChange={(e) => setConfig({ ...config, hero: { ...config.hero, subtitle: e.target.value } })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Rotación Automática (segundos)</label>
              <input
                type="number"
                min={10}
                max={300}
                value={config.hero.rotationSeconds}
                onChange={(e) => setConfig({ ...config, hero: { ...config.hero, rotationSeconds: Number(e.target.value) || 60 } })}
                style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
              />
            </div>
          </div>

          {/* Perfumes Rotativos en la Portada de Humo */}
          <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <strong style={{ fontSize: '0.92rem', color: '#0f172a' }}>
                Perfumes Rotativos sobre Piedra Volcánica ({config.hero.slides.length}/4)
              </strong>
              {config.hero.slides.length < 4 && (
                <button
                  type="button"
                  onClick={addHeroSlide}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '6px 12px', borderRadius: '8px', backgroundColor: '#0f172a', color: '#ffffff', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer' }}
                >
                  <Plus size={14} />
                  <span>Añadir Perfume</span>
                </button>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
              {config.hero.slides.map((slide, idx) => (
                <div key={idx} style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '12px', border: '1px solid #cbd5e1', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#9e7225' }}>SLIDE #{idx + 1}</span>
                    {config.hero.slides.length > 1 && (
                      <button type="button" onClick={() => removeHeroSlide(idx)} style={{ color: '#ef4444', cursor: 'pointer', background: 'none' }}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    placeholder="Nombre del perfume"
                    value={slide.name}
                    onChange={(e) => updateHeroSlide(idx, 'name', e.target.value)}
                    style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.8rem', fontWeight: 700 }}
                  />
                  <input
                    type="text"
                    placeholder="URL de imagen del perfume"
                    value={slide.image}
                    onChange={(e) => updateHeroSlide(idx, 'image', e.target.value)}
                    style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.75rem' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 2: CATEGORÍAS ("ENCUENTRA TU FRAGANCIA IDEAL") & MENÚ          */}
      {/* ================================================================== */}
      {activeSection === 'categories' && (
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1px solid #e2e8f0', padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <strong style={{ fontSize: '1rem', color: '#0f172a' }}>Categorías de Home & Menú Desplegable</strong>
              <p style={{ margin: '2px 0 0', fontSize: '0.78rem', color: '#64748b' }}>
                Personaliza etiqueta superior (ej: COFRES DE LUJO, HASTA 50% OFF), título, imagen y dónde aparece cada categoría.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddCategory}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '10px', backgroundColor: '#0f172a', color: '#ffffff', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
            >
              <Plus size={14} />
              <span>Nueva Categoría</span>
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
            {config.categories.map((cat, idx) => (
              <div key={cat.id} style={{ backgroundColor: '#f8fafc', borderRadius: '14px', padding: '14px', border: '1px solid #cbd5e1', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <img src={cat.image} alt={cat.title} style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'cover', backgroundColor: '#090a0d' }} />
                  <div style={{ flex: 1 }}>
                    <input
                      type="text"
                      value={cat.tag}
                      onChange={(e) => updateCategoryField(idx, 'tag', e.target.value)}
                      placeholder="Etiqueta superior"
                      style={{ width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.7rem', fontWeight: 800, marginBottom: '4px' }}
                    />
                    <input
                      type="text"
                      value={cat.title}
                      onChange={(e) => updateCategoryField(idx, 'title', e.target.value)}
                      placeholder="Título categoría"
                      style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.82rem', fontWeight: 700 }}
                    />
                  </div>
                </div>

                <input
                  type="text"
                  value={cat.image}
                  onChange={(e) => updateCategoryField(idx, 'image', e.target.value)}
                  placeholder="URL Imagen de categoría"
                  style={{ width: '100%', padding: '6px 9px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.74rem' }}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', paddingTop: '4px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: 600 }}>
                    <input
                      type="checkbox"
                      checked={cat.visibleInHome !== false}
                      onChange={(e) => updateCategoryField(idx, 'visibleInHome', e.target.checked)}
                    />
                    <span>Mostrar en Home</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: 600 }}>
                    <input
                      type="checkbox"
                      checked={cat.visibleInMenu !== false}
                      onChange={(e) => updateCategoryField(idx, 'visibleInMenu', e.target.checked)}
                    />
                    <span>Mostrar en Menú</span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 3: FRAGANCIAS QUE MARCAN LA DIFERENCIA & OFERTAS EXCLUSIVAS    */}
      {/* ================================================================== */}
      {activeSection === 'featured' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1px solid #e2e8f0', padding: '20px' }}>
            <strong style={{ fontSize: '0.96rem', color: '#0f172a', display: 'block', marginBottom: '4px' }}>
              Sección Home: &ldquo;Fragancias que marcan la diferencia&rdquo;
            </strong>
            <p style={{ fontSize: '0.76rem', color: '#64748b', margin: '0 0 12px' }}>
              Selecciona los perfumes que se mostrarán en la vitrina principal de inicio (máx. 8).
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '340px', overflowY: 'auto' }}>
              {catalogProducts.map((p) => {
                const checked = config.featuredProductIds.includes(p.id);
                return (
                  <label
                    key={p.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '8px 10px',
                      borderRadius: '10px',
                      backgroundColor: checked ? '#fef9ee' : '#f8fafc',
                      border: checked ? '1.5px solid #c69238' : '1px solid #e2e8f0',
                      cursor: 'pointer'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleProductInList('featuredProductIds', p.id)}
                    />
                    <img src={p.image} alt={p.title} style={{ width: '34px', height: '34px', borderRadius: '6px', objectFit: 'cover' }} />
                    <div style={{ flex: 1, fontSize: '0.8rem' }}>
                      <strong style={{ display: 'block', color: '#0f172a' }}>{p.title}</strong>
                      <span style={{ fontSize: '0.72rem', color: '#64748b' }}>{p.brand}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1px solid #e2e8f0', padding: '20px' }}>
            <strong style={{ fontSize: '0.96rem', color: '#0f172a', display: 'block', marginBottom: '4px' }}>
              Sección &ldquo;Ofertas Exclusivas&rdquo;
            </strong>
            <p style={{ fontSize: '0.76rem', color: '#64748b', margin: '0 0 12px' }}>
              Elige las fragancias que aparecerán cuando el cliente pulse Ofertas o Ofertas Imperdibles.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '340px', overflowY: 'auto' }}>
              {catalogProducts.map((p) => {
                const checked = config.offerProductIds.includes(p.id);
                return (
                  <label
                    key={p.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '8px 10px',
                      borderRadius: '10px',
                      backgroundColor: checked ? '#fef2f2' : '#f8fafc',
                      border: checked ? '1.5px solid #ef4444' : '1px solid #e2e8f0',
                      cursor: 'pointer'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleProductInList('offerProductIds', p.id)}
                    />
                    <img src={p.image} alt={p.title} style={{ width: '34px', height: '34px', borderRadius: '6px', objectFit: 'cover' }} />
                    <div style={{ flex: 1, fontSize: '0.8rem' }}>
                      <strong style={{ display: 'block', color: '#0f172a' }}>{p.title}</strong>
                      <span style={{ fontSize: '0.72rem', color: '#64748b' }}>{p.brand}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
          </div>
          <FragranceNoirShippingPanel
            config={config}
            setConfig={setConfig}
            catalogProducts={catalogProducts}
          />
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 4: PÁGINAS DE AYUDA, WHATSAPP Y REDES SOCIALES                 */}
      {/* ================================================================== */}
      {activeSection === 'help' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1px solid #e2e8f0', padding: '20px' }}>
            <strong style={{ fontSize: '0.98rem', color: '#0f172a', display: 'block', marginBottom: '12px' }}>
              Redes Sociales (solo las habilitadas se mostrarán en el Header y Footer) &amp; WhatsApp
            </strong>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '12px', marginBottom: '14px' }}>
              {['instagram', 'tiktok', 'youtube', 'facebook'].map((net) => (
                <div key={net} style={{ padding: '12px', borderRadius: '12px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1' }}>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', cursor: 'pointer', fontWeight: 800, textTransform: 'capitalize', fontSize: '0.85rem' }}>
                    <span>{net}</span>
                    <input
                      type="checkbox"
                      checked={Boolean(config.socialLinks[net]?.enabled)}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          socialLinks: {
                            ...config.socialLinks,
                            [net]: { ...config.socialLinks[net], enabled: e.target.checked }
                          }
                        })
                      }
                    />
                  </label>
                  <input
                    type="text"
                    placeholder={`https://${net}.com/tu-tienda`}
                    value={config.socialLinks[net]?.url || ''}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        socialLinks: {
                          ...config.socialLinks,
                          [net]: { ...config.socialLinks[net], url: e.target.value }
                        }
                      })
                    }
                    style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.76rem' }}
                  />
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>Número WhatsApp Oficial (con indicativo país)</label>
                <input
                  type="text"
                  value={config.whatsappNumber}
                  onChange={(e) => setConfig({ ...config, whatsappNumber: e.target.value })}
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                />
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1px solid #e2e8f0', padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            {['faq', 'shipping', 'payment', 'terms'].map((key) => {
              const page = config.helpPages[key];
              return (
                <div key={key} style={{ backgroundColor: '#f8fafc', borderRadius: '14px', padding: '14px', border: '1px solid #cbd5e1', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input
                    type="text"
                    value={page.title}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        helpPages: { ...config.helpPages, [key]: { ...page, title: e.target.value } }
                      })
                    }
                    style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', fontWeight: 800 }}
                  />
                  <textarea
                    rows={5}
                    value={page.content}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        helpPages: { ...config.helpPages, [key]: { ...page, content: e.target.value } }
                      })
                    }
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.78rem', lineHeight: 1.5 }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 5: USUARIOS REGISTRADOS EN LA TIENDA                           */}
      {/* ================================================================== */}
      {activeSection === 'customers' && (
        <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1px solid #e2e8f0', padding: '22px' }}>
          <strong style={{ fontSize: '1rem', color: '#0f172a', display: 'block', marginBottom: '6px' }}>
            Clientes Registrados en la Tienda ({registeredCustomers.length})
          </strong>
          <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '0 0 16px' }}>
            Listado completo de compradores que crearon su cuenta desde el icono de usuario en tu storefront.
          </p>

          {registeredCustomers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 16px', backgroundColor: '#f8fafc', borderRadius: '14px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.84rem' }}>
              Aún no hay usuarios registrados desde la tienda pública. Cuando un cliente cree su cuenta en tu tienda aparecerá aquí con su historial y datos de envío.
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'left' }}>
                    <th style={{ padding: '10px 12px' }}>Nombre</th>
                    <th style={{ padding: '10px 12px' }}>Correo</th>
                    <th style={{ padding: '10px 12px' }}>WhatsApp</th>
                    <th style={{ padding: '10px 12px' }}>Ciudad / Dirección</th>
                    <th style={{ padding: '10px 12px' }}>Pedidos</th>
                    <th style={{ padding: '10px 12px' }}>Registro</th>
                  </tr>
                </thead>
                <tbody>
                  {registeredCustomers.map((cust) => {
                    const userOrdersCount = allOrders.filter(
                      (o) =>
                        o.customerId === cust.id ||
                        (o.customerEmail && o.customerEmail.toLowerCase() === cust.email?.toLowerCase())
                    ).length;
                    return (
                      <tr key={cust.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '10px 12px', fontWeight: 700, color: '#0f172a' }}>{cust.fullName}</td>
                        <td style={{ padding: '10px 12px', color: '#475569' }}>{cust.email}</td>
                        <td style={{ padding: '10px 12px', color: '#475569' }}>{cust.phone || '—'}</td>
                        <td style={{ padding: '10px 12px', color: '#475569' }}>
                          {[cust.city, cust.address].filter(Boolean).join(' • ') || '—'}
                        </td>
                        <td style={{ padding: '10px 12px', fontWeight: 700, color: '#0284c7' }}>{userOrdersCount}</td>
                        <td style={{ padding: '10px 12px', color: '#64748b' }}>
                          {cust.createdAt ? new Date(cust.createdAt).toLocaleDateString('es-CO') : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
