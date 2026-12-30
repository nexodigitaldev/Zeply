// =============================================================================
// ZEPLY — Plantillas por nicho e inventario de muestra del registro
// -----------------------------------------------------------------------------
// Registro único de plantillas que se le ofrecen a cada nicho. Cada plantilla
// reutiliza un tema visual EXISTENTE (baseThemeId: el id que ya entienden
// ClientDashboard > Temas y StoreFront) y, cuando el nicho necesita más
// opciones que temas completos, suma variantes de paleta + tipografía de
// acento + estilo de tarjetas sobre esa misma base. Nada de esto es fijo:
// paleta, tipografía y tarjetas son personalizables desde el panel; la
// plantilla solo define el punto de partida al crear la tienda.
//
// Al crear la tienda se guarda:
//   - tenants.selected_theme  -> baseThemeId (compatibilidad con Temas)
//   - tenants.settings.template_id / product_types / niche (si la columna
//     settings existe; ver nota SQL en el reporte de la rama)
//   - localStorage zeply_theme_<slug> y zeply_store_colors_<slug>
// StoreFront resuelve en este orden: ?theme= > tema guardado en el navegador
// (lo que aplica Temas en el dashboard) > selected_theme del tenant >
// plantilla guardada en settings > plantilla por defecto del nicho+tipo.
// Los colores personalizados guardados (zeply_store_colors_<slug>) siempre
// ganan sobre la paleta de la plantilla.
// =============================================================================

const SANS = "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif";
const BODY = "'Inter', system-ui, sans-serif";
const SERIF = "'Playfair Display', Georgia, serif";

// Paleta Zeply de marca (base para variantes claras).
const ZEPLY = { primary: '#0647E8', accent: '#16C79A', background: '#F7F9FC', surface: '#FFFFFF', text: '#07111F' };

const template = (t) => ({
  customizable: true,
  typography: { heading: SANS, body: BODY, accent: 'normal' },
  cardStyle: { radius: '16px', border: '1px solid #E3EAF3', shadow: 'none', imageRatio: '1 / 1' },
  ...t,
});

export const NICHE_TEMPLATES = {
  // ------------------------------------------------------------------ ROPA
  ropa: [
    template({
      id: 'urbano',
      name: 'Urbano',
      niche: 'ropa',
      baseThemeId: 'clothing-and-shoes',
      isDefault: true,
      isVariant: false,
      description: 'Tema completo de ropa y streetwear: banners de ofertas, filtros de tallas y checkout optimizado.',
      palette: { primary: '#07111F', accent: '#0647E8', background: '#F7F9FC', surface: '#FFFFFF', text: '#07111F' },
      cardStyle: { radius: '16px', border: '1px solid #E3EAF3', shadow: 'none', imageRatio: '4 / 5' },
    }),
    template({
      id: 'atlantico-boutique',
      name: 'Atlántico Boutique',
      niche: 'ropa',
      baseThemeId: 'atlantico-moda',
      isVariant: false,
      description: 'Fotografía amplia estilo editorial, selector de tallas y colores y compra directa por WhatsApp.',
      palette: { primary: '#DB2777', accent: '#07111F', background: '#FFFFFF', surface: '#FFFFFF', text: '#07111F' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '4px', border: '1px solid #EEF2F7', shadow: 'none', imageRatio: '3 / 4' },
    }),
    template({
      id: 'urbano-claro',
      name: 'Urbano Claro',
      niche: 'ropa',
      baseThemeId: 'clothing-and-shoes',
      isVariant: true,
      description: 'Variante clara de Urbano: paleta azul Zeply y tarjetas suaves sobre el mismo tema de ropa.',
      palette: { ...ZEPLY },
      cardStyle: { radius: '20px', border: '1px solid #E3EAF3', shadow: '0 2px 10px rgba(7,17,31,0.04)', imageRatio: '4 / 5' },
    }),
  ],

  // --------------------------------------------------------------- CALZADO
  calzado: [
    template({
      id: 'urbano-sneakers',
      name: 'Urbano Sneakers',
      niche: 'calzado',
      baseThemeId: 'clothing-and-shoes',
      isDefault: true,
      isVariant: false,
      description: 'Tema completo de ropa y calzado con filtros de tallas EUR y banners de ofertas.',
      palette: { primary: '#07111F', accent: '#16C79A', background: '#F7F9FC', surface: '#FFFFFF', text: '#07111F' },
      cardStyle: { radius: '16px', border: '1px solid #E3EAF3', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'ipanema-deportivo',
      name: 'Ipanema Deportivo',
      niche: 'calzado',
      baseThemeId: 'ipanema-sports',
      isVariant: false,
      description: 'Diseño enérgico para calzado y deporte, con llamados a la acción en alto contraste.',
      palette: { primary: '#059669', accent: '#07111F', background: '#F7F9FC', surface: '#FFFFFF', text: '#07111F' },
      cardStyle: { radius: '12px', border: '1px solid #E3EAF3', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'urbano-nocturno',
      name: 'Urbano Nocturno',
      niche: 'calzado',
      baseThemeId: 'clothing-and-shoes',
      isVariant: true,
      description: 'Variante oscura de Urbano: fondo tinta y tarjetas rectas, ideal para sneakers de edición limitada.',
      palette: { primary: '#16C79A', accent: '#FFFFFF', background: '#07111F', surface: '#0D1B2E', text: '#FFFFFF' },
      cardStyle: { radius: '6px', border: '1px solid #1C2E47', shadow: 'none', imageRatio: '1 / 1' },
    }),
  ],

  // ------------------------------------------------------------ PERFUMERÍA
  perfumeria: [
    template({
      id: 'fragrance-lux-noir',
      name: 'Fragrance Lux Noir',
      niche: 'perfumeria',
      baseThemeId: 'fragrance-noir',
      isDefault: true,
      isVariant: false,
      description: 'Tema completo de alta perfumería: hero oscuro cinematográfico y categorías paginadas.',
      palette: { primary: '#C69238', accent: '#07111F', background: '#0A0A0A', surface: '#141414', text: '#FFFFFF' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '8px', border: '1px solid #262626', shadow: 'none', imageRatio: '3 / 4' },
    }),
    template({
      id: 'fragrance-lux-editorial',
      name: 'Fragrance Lux Editorial',
      niche: 'perfumeria',
      baseThemeId: 'fragrance-luxury',
      isVariant: false,
      description: 'Estética editorial clara estilo boutique, con carruseles y pirámide olfativa.',
      palette: { primary: '#B45309', accent: '#07111F', background: '#FBF7F0', surface: '#FFFFFF', text: '#07111F' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '12px', border: '1px solid #EFE6D8', shadow: 'none', imageRatio: '3 / 4' },
    }),
    template({
      id: 'elixir-paris',
      name: 'Élixir París',
      niche: 'perfumeria',
      baseThemeId: 'elixir-perfume',
      isVariant: false,
      description: 'Diseño sensorial estilo boutique parisina para fragancias y esencias.',
      palette: { primary: '#831843', accent: '#C69238', background: '#FDF6F8', surface: '#FFFFFF', text: '#07111F' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '16px', border: '1px solid #F3DCE5', shadow: 'none', imageRatio: '3 / 4' },
    }),
  ],

  // --------------------------------------------------------------- JOYERÍA
  joyeria: [
    template({
      id: 'aura-luxe',
      name: 'Aura Luxe',
      niche: 'joyeria',
      baseThemeId: 'jewelry-luxury',
      isDefault: true,
      isVariant: false,
      description: 'Tema completo de joyería fina: obsidiana y oro champagne, selector de material y ofertas flash.',
      palette: { primary: '#D4AF37', accent: '#07111F', background: '#0B0B0F', surface: '#15151C', text: '#FFFFFF' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '10px', border: '1px solid #26262E', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'baires',
      name: 'Baires',
      niche: 'joyeria',
      baseThemeId: 'baires-jewelry',
      isVariant: false,
      description: 'Tonos dorados y negros con tarjetas elegantes para joyas y gemas.',
      palette: { primary: '#D97706', accent: '#07111F', background: '#FFFFFF', surface: '#FFFFFF', text: '#07111F' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '14px', border: '1px solid #F0E4CF', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'aura-clara',
      name: 'Aura Clara',
      niche: 'joyeria',
      baseThemeId: 'jewelry-luxury',
      isVariant: true,
      description: 'Variante clara de Aura Luxe: fondo marfil y oro suave sobre el mismo tema de joyería.',
      palette: { primary: '#B45309', accent: '#D4AF37', background: '#FBF7EF', surface: '#FFFFFF', text: '#07111F' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '18px', border: '1px solid #EFE3CC', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'baires-rosa',
      name: 'Baires Rosa',
      niche: 'joyeria',
      baseThemeId: 'baires-jewelry',
      isVariant: true,
      description: 'Variante oro rosa de Baires, pensada para bisutería fina y piezas femeninas.',
      palette: { primary: '#BE5A6B', accent: '#D4AF37', background: '#FDF6F7', surface: '#FFFFFF', text: '#07111F' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '18px', border: '1px solid #F3DCE0', shadow: 'none', imageRatio: '1 / 1' },
    }),
  ],

  // --------------------------------------------------------------- RELOJES
  relojes: [
    template({
      id: 'aura-luxe-relojes',
      name: 'Aura Luxe Relojes',
      niche: 'relojes',
      baseThemeId: 'jewelry-luxury',
      isDefault: true,
      isVariant: true,
      description: 'El tema Aura Luxe (joyería y relojería) con paleta tinta y oro para cronógrafos.',
      palette: { primary: '#D4AF37', accent: '#FFFFFF', background: '#07111F', surface: '#0D1B2E', text: '#FFFFFF' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '10px', border: '1px solid #1C2E47', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'baires-relojes',
      name: 'Baires Relojes',
      niche: 'relojes',
      baseThemeId: 'baires-jewelry',
      isVariant: true,
      description: 'Variante de Baires para alta relojería: dorado sobre blanco y tarjetas sobrias.',
      palette: { primary: '#92400E', accent: '#07111F', background: '#FFFFFF', surface: '#FFFFFF', text: '#07111F' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '8px', border: '1px solid #E7DFD2', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'relojes-claro',
      name: 'Relojes Claro',
      niche: 'relojes',
      baseThemeId: 'jewelry-luxury',
      isVariant: true,
      description: 'Variante clara y minimalista sobre Aura Luxe, con acento azul Zeply.',
      palette: { ...ZEPLY, primary: '#07111F', accent: '#0647E8' },
      cardStyle: { radius: '16px', border: '1px solid #E3EAF3', shadow: 'none', imageRatio: '1 / 1' },
    }),
  ],

  // ------------------------------------------------------------ TECNOLOGÍA
  celulares: [
    template({
      id: 'toluca',
      name: 'Toluca',
      niche: 'celulares',
      baseThemeId: 'toluca-electronics',
      isDefault: true,
      isVariant: false,
      description: 'Tema de electrónica con mega menú por categorías: tecnología, sonido y accesorios.',
      palette: { ...ZEPLY },
      cardStyle: { radius: '14px', border: '1px solid #E3EAF3', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'toluca-nocturna',
      name: 'Toluca Nocturna',
      niche: 'celulares',
      baseThemeId: 'toluca-electronics',
      isVariant: true,
      description: 'Variante oscura de Toluca: fondo tinta y acento verde para gadgets y gaming.',
      palette: { primary: '#16C79A', accent: '#0647E8', background: '#07111F', surface: '#0D1B2E', text: '#FFFFFF' },
      cardStyle: { radius: '10px', border: '1px solid #1C2E47', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'toluca-verde',
      name: 'Toluca Verde',
      niche: 'celulares',
      baseThemeId: 'toluca-electronics',
      isVariant: true,
      description: 'Variante clara de Toluca con verde como color principal y tarjetas suaves.',
      palette: { ...ZEPLY, primary: '#0B7A5C', accent: '#0647E8' },
      cardStyle: { radius: '18px', border: '1px solid #D9EDE4', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'toluca-editorial',
      name: 'Toluca Editorial',
      niche: 'celulares',
      baseThemeId: 'atlantico-moda',
      isVariant: true,
      description: 'Variante editorial sobre Atlántico: foto amplia y tarjetas rectas para lanzamientos.',
      palette: { ...ZEPLY, primary: '#07111F', accent: '#0647E8', background: '#FFFFFF' },
      cardStyle: { radius: '4px', border: '1px solid #EEF2F7', shadow: 'none', imageRatio: '4 / 3' },
    }),
  ],

  // ----------------------------------------------------------------- HOGAR
  hogar: [
    template({
      id: 'recife-deco',
      name: 'Recife Deco',
      niche: 'hogar',
      baseThemeId: 'recife-deco',
      isDefault: true,
      isVariant: false,
      description: 'Paleta orgánica minimalista y tipografía refinada para muebles y decoración.',
      palette: { primary: '#1B4332', accent: '#B45309', background: '#F7F5F0', surface: '#FFFFFF', text: '#07111F' },
      typography: { heading: SERIF, body: BODY, accent: 'editorial' },
      cardStyle: { radius: '12px', border: '1px solid #E8E2D6', shadow: 'none', imageRatio: '4 / 3' },
    }),
    template({
      id: 'recife-clara',
      name: 'Recife Clara',
      niche: 'hogar',
      baseThemeId: 'recife-deco',
      isVariant: true,
      description: 'Variante clara de Recife: fondo Zeply y tarjetas redondeadas sobre el mismo tema de hogar.',
      palette: { ...ZEPLY, primary: '#1B4332', accent: '#16C79A' },
      cardStyle: { radius: '18px', border: '1px solid #E3EAF3', shadow: 'none', imageRatio: '4 / 3' },
    }),
  ],

  // --------------------------------------------------------------- GENERAL
  default: [
    template({
      id: 'general-zeply',
      name: 'General Zeply',
      niche: 'default',
      baseThemeId: 'toluca-electronics',
      isDefault: true,
      isVariant: true,
      description: 'Plantilla multicategoría con la paleta Zeply sobre la base genérica de tienda.',
      palette: { ...ZEPLY },
      cardStyle: { radius: '16px', border: '1px solid #E3EAF3', shadow: 'none', imageRatio: '1 / 1' },
    }),
    template({
      id: 'digital-servicios',
      name: 'Digital & Servicios',
      niche: 'default',
      baseThemeId: 'atlantico-moda',
      isVariant: true,
      description: 'Para productos digitales y servicios con citas: catálogo limpio, sin tallas ni envíos físicos.',
      palette: { ...ZEPLY, primary: '#0B7A5C', accent: '#0647E8' },
      cardStyle: { radius: '18px', border: '1px solid #D9EDE4', shadow: 'none', imageRatio: '4 / 3' },
    }),
  ],
};

// Alias de nichos que pueden llegar de registros o datos viejos.
const NICHE_ALIASES = {
  tecnologia: 'celulares',
  celulares_tecnologia: 'celulares',
  perfumes: 'perfumeria',
  belleza: 'perfumeria',
  joyas: 'joyeria',
  zapatos: 'calzado',
  sneakers: 'calzado',
  moda: 'ropa',
  general: 'default',
  multicategoria: 'default',
};

// Alias de ids de tema viejos -> id canónico que entiende StoreFront/Temas.
export const THEME_ID_ALIASES = {
  toluca: 'toluca-electronics',
  urbano: 'clothing-and-shoes',
  joyeria: 'jewelry-luxury',
  perfumes: 'fragrance-luxury',
  perfumeria: 'fragrance-luxury',
  'perfumes-noir': 'fragrance-noir',
  'perfumes-dark': 'fragrance-noir',
};

export function normalizeNiche(niche) {
  const key = String(niche || 'default').trim().toLowerCase();
  if (NICHE_TEMPLATES[key]) return key;
  return NICHE_ALIASES[key] || 'default';
}

export function getTemplatesForNiche(niche) {
  return NICHE_TEMPLATES[normalizeNiche(niche)] || NICHE_TEMPLATES.default;
}

export function getTemplateById(templateId) {
  if (!templateId) return null;
  for (const list of Object.values(NICHE_TEMPLATES)) {
    const found = list.find((t) => t.id === templateId);
    if (found) return found;
  }
  return null;
}

const DIGITAL_SERVICE_TYPES = ['digital', 'services'];

export function isDigitalOrServicesOnly(productTypes) {
  const types = Array.isArray(productTypes) ? productTypes.filter(Boolean) : [];
  return types.length > 0 && types.every((t) => DIGITAL_SERVICE_TYPES.includes(t));
}

/**
 * Plantilla por defecto al crear la tienda, según tipo(s) + nicho.
 * Si solo vende digitales/servicios, manda la plantilla Digital & Servicios
 * (los temas de nicho asumen catálogo físico con tallas y envíos); en el
 * resto de casos manda la plantilla por defecto del nicho.
 */
export function resolveDefaultTemplate(niche, productTypes) {
  if (isDigitalOrServicesOnly(productTypes)) {
    return getTemplateById('digital-servicios');
  }
  const list = getTemplatesForNiche(niche);
  return list.find((t) => t.isDefault) || list[0];
}

/**
 * Resuelve el tema que debe renderizar StoreFront.
 * Prioridad: ?theme= (id de tema o de plantilla) > tema aplicado en Temas
 * (localStorage) > selected_theme del tenant > plantilla de settings >
 * plantilla por defecto del nicho+tipo. Devuelve también la plantilla (para
 * paleta/tarjetas) cuando se conoce.
 */
export function resolveStoreTheme({ urlTheme, storedTheme, selectedTheme, settings, niche, productTypes } = {}) {
  const fromValue = (value) => {
    if (!value) return null;
    const asTemplate = getTemplateById(value);
    if (asTemplate) return { themeId: asTemplate.baseThemeId, template: asTemplate };
    return { themeId: THEME_ID_ALIASES[value] || value, template: null };
  };

  const settingsTemplate = getTemplateById(settings?.template_id || settings?.templateId);
  const resolved =
    fromValue(urlTheme) ||
    fromValue(storedTheme) ||
    fromValue(selectedTheme) ||
    (settingsTemplate ? { themeId: settingsTemplate.baseThemeId, template: settingsTemplate } : null) ||
    (() => {
      const fallback = resolveDefaultTemplate(niche, productTypes);
      return { themeId: fallback.baseThemeId, template: fallback };
    })();

  // Si el tema viene de Temas/tenant sin plantilla asociada, se busca una
  // plantilla del nicho con esa base para heredar paleta y tarjetas.
  if (!resolved.template) {
    resolved.template =
      getTemplatesForNiche(niche).find((t) => t.baseThemeId === resolved.themeId) ||
      Object.values(NICHE_TEMPLATES).flat().find((t) => t.baseThemeId === resolved.themeId) ||
      null;
  }
  return resolved;
}

// =============================================================================
// Inventario de muestra por nicho y tipo
// -----------------------------------------------------------------------------
// Productos de EJEMPLO para que la tienda no nazca vacía: nombre con
// "(Ejemplo)", flag is_sample: true (para borrarlos de un clic/filtro),
// sales_count y views_count en 0 y sin precio tachado inventado. Los precios
// son de referencia y la descripción lo dice explícitamente.
// =============================================================================

const img = (id) => `https://images.unsplash.com/${id}?w=600&auto=format&fit=crop&q=80`;

const SAMPLE_CATALOG = {
  ropa: [
    { name: 'Chaqueta Bomber Aviator', price: 295000, stock: 18, sku: 'EJE-ROP-01', category: 'Chaquetas & Abrigos', image: img('photo-1551028719-00167b16eac5'), sizes: ['S', 'M', 'L', 'XL'], colors: ['Negro', 'Café'] },
    { name: 'Vestido Midi Floral', price: 189000, stock: 12, sku: 'EJE-ROP-02', category: 'Vestidos', image: img('photo-1572804013309-59a88b7e92f1'), sizes: ['XS', 'S', 'M'], colors: ['Rojo Carmesí', 'Blanco'] },
    { name: 'Camisa Oversize Algodón', price: 125000, stock: 30, sku: 'EJE-ROP-03', category: 'Camisas', image: img('photo-1598033129183-c4f50c736f10'), sizes: ['S', 'M', 'L'], colors: ['Beige', 'Blanco'] },
  ],
  calzado: [
    { name: 'Sneakers Retro Classic Street', price: 320000, stock: 25, sku: 'EJE-CAL-01', category: 'Sneakers Urbanos', image: img('photo-1542291026-7eec264c27ff'), sizes: ['38', '39', '40', '41', '42'], colors: ['Rojo', 'Blanco'] },
    { name: 'Botines Chelsea Cuero', price: 285000, stock: 15, sku: 'EJE-CAL-02', category: 'Botas de Cuero', image: img('photo-1608256246200-53e635b5b65f'), sizes: ['39', '40', '41', '42'], colors: ['Café', 'Negro'] },
    { name: 'Tenis Running Ultralight', price: 215000, stock: 30, sku: 'EJE-CAL-03', category: 'Calzado Deportivo', image: img('photo-1595950653106-6c9ebd614d3a'), sizes: ['37', '38', '39', '40', '41'], colors: ['Gris', 'Negro'] },
  ],
  joyeria: [
    { name: 'Anillo Solitario Oro 18K', price: 289000, stock: 14, sku: 'EJE-JOY-01', category: 'Anillos Solitarios', image: img('photo-1605100804763-247f67b3557e'), sizes: ['Talla 6', 'Talla 7', 'Talla 8'], colors: ['Oro Amarillo', 'Oro Blanco'] },
    { name: 'Cadena Tejido Cubano Plata 925', price: 195000, stock: 18, sku: 'EJE-JOY-02', category: 'Cadenas & Dijes', image: img('photo-1599643478518-a784e5dc4c8f'), sizes: ['50 cm', '55 cm'], colors: ['Plata'] },
    { name: 'Pulsera Tennis Baño de Oro Rosa', price: 165000, stock: 20, sku: 'EJE-JOY-03', category: 'Pulseras Tennis', image: img('photo-1611591475819-79b7b9148d52'), sizes: ['Única Ajustable'], colors: ['Oro Rosa'] },
  ],
  relojes: [
    { name: 'Reloj Cronógrafo Signature Black', price: 420000, stock: 10, sku: 'EJE-REL-01', category: 'Cronógrafos Automáticos', image: img('photo-1522335789203-aabd1fc54bc9'), sizes: ['Caja 42mm'], colors: ['Negro Mate', 'Plata Acero'] },
    { name: 'Reloj Clásico Correa Cuero', price: 310000, stock: 16, sku: 'EJE-REL-02', category: 'Relojes de Lujo', image: img('photo-1524805444758-089113d48a6d'), sizes: ['Caja 40mm'], colors: ['Cuero Café', 'Cuero Negro'] },
    { name: 'Reloj Minimalista Esfera Blanca', price: 265000, stock: 14, sku: 'EJE-REL-03', category: 'Relojes de Lujo', image: img('photo-1523275335684-37898b6baf30'), sizes: ['Caja 38mm'], colors: ['Blanco', 'Negro'] },
  ],
  perfumeria: [
    { name: 'Eau de Parfum Amber & Wood 100ml', price: 280000, stock: 20, sku: 'EJE-PER-01', category: 'Perfumes Masculinos', image: img('photo-1523293182086-7651a899d37f'), sizes: ['100 ml', '50 ml'], colors: ['Ámbar'] },
    { name: 'Fragancia Floral Velvet Rose 100ml', price: 260000, stock: 22, sku: 'EJE-PER-02', category: 'Fragancias Femeninas', image: img('photo-1594035910387-fea47794261f'), sizes: ['100 ml'], colors: ['Rosa'] },
    { name: 'Perfume Unisex Cítrico 50ml', price: 195000, stock: 18, sku: 'EJE-PER-03', category: 'Unisex Nicho', image: img('photo-1592945403244-b3fbafd7f539'), sizes: ['50 ml', '100 ml'], colors: ['Cristalino'] },
  ],
  celulares: [
    { name: 'Smartphone 128GB Titanio', price: 4350000, stock: 8, sku: 'EJE-TEC-01', category: 'Celulares Libres', image: img('photo-1695048133142-1a20484d2569'), sizes: ['128 GB', '256 GB'], colors: ['Titanio Natural', 'Negro'] },
    { name: 'Audífonos Inalámbricos Pro', price: 390000, stock: 18, sku: 'EJE-TEC-02', category: 'Audio & Audífonos', image: img('photo-1590658268037-6bf12165a8df'), sizes: ['Único'], colors: ['Blanco', 'Negro'] },
    { name: 'Parlante Bluetooth Portátil', price: 249000, stock: 16, sku: 'EJE-TEC-03', category: 'Audio & Audífonos', image: img('photo-1550009158-9ebf69173e03'), sizes: ['Único'], colors: ['Negro'] },
  ],
  hogar: [
    { name: 'Silla Decorativa Tapizada', price: 459000, stock: 6, sku: 'EJE-HOG-01', category: 'Muebles', image: img('photo-1586023492125-27b2c045efd7'), sizes: ['Única'], colors: ['Beige', 'Gris'] },
    { name: 'Lámpara de Mesa Cerámica', price: 189000, stock: 12, sku: 'EJE-HOG-02', category: 'Decoración', image: img('photo-1556905055-8f358a7a47b2'), sizes: ['Única'], colors: ['Blanco'] },
    { name: 'Set de Cojines Decorativos x2', price: 99000, stock: 20, sku: 'EJE-HOG-03', category: 'Decoración', image: img('photo-1584100936595-c0654b55a2e2'), sizes: ['45 x 45 cm'], colors: ['Arena', 'Verde'] },
  ],
  default: [
    { name: 'Producto Destacado de tu Tienda', price: 99900, stock: 20, sku: 'EJE-GEN-01', category: 'General', image: img('photo-1441986300917-64674bd600d8'), sizes: ['Estándar'], colors: ['Negro', 'Blanco'] },
    { name: 'Accesorio Más Buscado', price: 59900, stock: 25, sku: 'EJE-GEN-02', category: 'General', image: img('photo-1523275335684-37898b6baf30'), sizes: ['Estándar'], colors: ['Negro'] },
    { name: 'Kit de Inicio para tus Clientes', price: 149900, stock: 10, sku: 'EJE-GEN-03', category: 'General', image: img('photo-1556742049-0cfed4f6a45d'), sizes: ['Estándar'], colors: ['Blanco'] },
  ],
  digital: [
    { name: 'Curso en Línea Grabado', price: 149000, stock: 999, sku: 'EJE-DIG-01', category: 'Cursos Digitales', image: img('photo-1501504905252-473c47e087f8'), sizes: ['Acceso en línea'], colors: ['Digital'] },
    { name: 'Ebook Guía Práctica PDF', price: 49000, stock: 999, sku: 'EJE-DIG-02', category: 'Ebooks & Guías', image: img('photo-1544716278-ca5e3f4abd8c'), sizes: ['Descargable'], colors: ['Digital'] },
    { name: 'Plantillas Descargables Editables', price: 79000, stock: 999, sku: 'EJE-DIG-03', category: 'Plantillas', image: img('photo-1558655146-9f40138edfeb'), sizes: ['Descargable'], colors: ['Digital'] },
  ],
  services: [
    { name: 'Asesoría Personalizada 1 Hora', price: 120000, stock: 10, sku: 'EJE-SER-01', category: 'Asesorías', image: img('photo-1556742049-0cfed4f6a45d'), sizes: ['60 minutos'], colors: ['Presencial', 'Virtual'] },
    { name: 'Sesión de Tratamiento / Cita', price: 90000, stock: 10, sku: 'EJE-SER-02', category: 'Citas & Reservas', image: img('photo-1560066984-138dadb4c035'), sizes: ['45 minutos'], colors: ['Presencial'] },
    { name: 'Paquete de 4 Sesiones', price: 320000, stock: 5, sku: 'EJE-SER-03', category: 'Paquetes', image: img('photo-1571019613454-1cb2f99b2d8b'), sizes: ['4 sesiones'], colors: ['Presencial', 'Virtual'] },
  ],
};

/**
 * Productos de muestra según tipo(s) + nicho.
 * - Solo digitales/servicios: muestras de ese tipo (digitales y/o servicios).
 * - Físicos/dropshipping: muestras del nicho; si además marcó digital o
 *   servicios, se suma una muestra de ese tipo.
 */
export function buildSampleProducts({ niche, productTypes, tenantId } = {}) {
  const types = Array.isArray(productTypes) && productTypes.length ? productTypes : ['physical'];
  let seeds;
  if (isDigitalOrServicesOnly(types)) {
    seeds = [
      ...(types.includes('digital') ? SAMPLE_CATALOG.digital : []),
      ...(types.includes('services') ? SAMPLE_CATALOG.services : []),
    ].slice(0, 4);
  } else {
    seeds = [...(SAMPLE_CATALOG[normalizeNiche(niche)] || SAMPLE_CATALOG.default)];
    if (types.includes('digital')) seeds.push(SAMPLE_CATALOG.digital[0]);
    if (types.includes('services')) seeds.push(SAMPLE_CATALOG.services[0]);
  }

  const now = Date.now();
  return seeds.map((seed, index) => ({
    id: `p-${now}-${index + 1}`,
    tenant_id: tenantId || null,
    name: `${seed.name} (Ejemplo)`,
    description:
      'Producto de ejemplo creado al registrar tu tienda para que veas cómo se ve tu catálogo. ' +
      'Edítalo con tus datos reales o elimínalo cuando quieras; el precio es de referencia.',
    price: seed.price,
    compare_at_price: null,
    stock: seed.stock,
    sku: seed.sku,
    category: seed.category,
    image: seed.image,
    images: [seed.image],
    variations: { sizes: seed.sizes || ['Única'], colors: seed.colors || ['Estándar'] },
    is_active: true,
    is_sample: true,
    sales_count: 0,
    views_count: 0,
  }));
}
