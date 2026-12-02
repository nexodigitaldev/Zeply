import { supabase } from '../../../lib/supabase';
import {
  defaultNoirAdminConfig,
  noirCatalogProducts
} from './defaultNoirData';

// =========================================================================
// 1. PERSISTENCIA DE CONFIGURACIÓN ADMINISTRATIVA NOIR
// =========================================================================
export function loadNoirConfig(store = null) {
  const slug = store?.slug || 'tienda-demo';
  let saved = null;

  try {
    const raw = localStorage.getItem(`zeply_fragrance_noir_config_${slug}`);
    if (raw) saved = JSON.parse(raw);
  } catch {
    saved = null;
  }

  const dbConfig = store?.fragrance_noir_config || null;
  const mergedSource = saved || dbConfig || {};

  // Fusión profunda garantizando valores por defecto seguros
  return {
    ...defaultNoirAdminConfig,
    storeName: mergedSource.storeName || store?.name || defaultNoirAdminConfig.storeName,
    currency: mergedSource.currency || store?.currency || defaultNoirAdminConfig.currency,
    whatsappNumber: mergedSource.whatsappNumber || store?.whatsapp || defaultNoirAdminConfig.whatsappNumber,
    whatsappWelcome: mergedSource.whatsappWelcome || defaultNoirAdminConfig.whatsappWelcome,
    hero: {
      ...defaultNoirAdminConfig.hero,
      ...(mergedSource.hero || {}),
      slides:
        Array.isArray(mergedSource.hero?.slides) && mergedSource.hero.slides.length > 0
          ? mergedSource.hero.slides
          : defaultNoirAdminConfig.hero.slides
    },
    categories:
      Array.isArray(mergedSource.categories) && mergedSource.categories.length > 0
        ? mergedSource.categories
        : defaultNoirAdminConfig.categories,
    featuredProductIds:
      Array.isArray(mergedSource.featuredProductIds) && mergedSource.featuredProductIds.length > 0
        ? mergedSource.featuredProductIds
        : defaultNoirAdminConfig.featuredProductIds,
    offerProductIds:
      Array.isArray(mergedSource.offerProductIds) && mergedSource.offerProductIds.length > 0
        ? mergedSource.offerProductIds
        : defaultNoirAdminConfig.offerProductIds,
    shipping: {
      ...defaultNoirAdminConfig.shipping,
      ...(mergedSource.shipping || {}),
      defaultShippingCost:
        mergedSource.shipping?.defaultShippingCost !== undefined
          ? Number(mergedSource.shipping.defaultShippingCost)
          : defaultNoirAdminConfig.shipping.defaultShippingCost,
      freeShippingThreshold:
        mergedSource.shipping?.freeShippingThreshold !== undefined
          ? Number(mergedSource.shipping.freeShippingThreshold)
          : (store?.free_shipping_threshold !== undefined
              ? Number(store.free_shipping_threshold)
              : defaultNoirAdminConfig.shipping.freeShippingThreshold),
      freeShippingProductIds: Array.isArray(mergedSource.shipping?.freeShippingProductIds)
        ? mergedSource.shipping.freeShippingProductIds
        : defaultNoirAdminConfig.shipping.freeShippingProductIds,
      codProductIds: Array.isArray(mergedSource.shipping?.codProductIds)
        ? mergedSource.shipping.codProductIds
        : defaultNoirAdminConfig.shipping.codProductIds
    },
    socialLinks: {
      instagram: { ...defaultNoirAdminConfig.socialLinks.instagram, ...(mergedSource.socialLinks?.instagram || {}) },
      tiktok: { ...defaultNoirAdminConfig.socialLinks.tiktok, ...(mergedSource.socialLinks?.tiktok || {}) },
      youtube: { ...defaultNoirAdminConfig.socialLinks.youtube, ...(mergedSource.socialLinks?.youtube || {}) },
      facebook: { ...defaultNoirAdminConfig.socialLinks.facebook, ...(mergedSource.socialLinks?.facebook || {}) }
    },
    helpPages: {
      faq: { ...defaultNoirAdminConfig.helpPages.faq, ...(mergedSource.helpPages?.faq || {}) },
      shipping: { ...defaultNoirAdminConfig.helpPages.shipping, ...(mergedSource.helpPages?.shipping || {}) },
      payment: { ...defaultNoirAdminConfig.helpPages.payment, ...(mergedSource.helpPages?.payment || {}) },
      terms: { ...defaultNoirAdminConfig.helpPages.terms, ...(mergedSource.helpPages?.terms || {}) }
    }
  };
}

export async function saveNoirConfig(store, nextConfig) {
  const slug = store?.slug || 'tienda-demo';
  try {
    localStorage.setItem(`zeply_fragrance_noir_config_${slug}`, JSON.stringify(nextConfig));
  } catch (e) {
    console.warn('Error guardando config local:', e);
  }

  if (store?.id && store.id !== 'tenant-demo') {
    try {
      await supabase
        .from('tenants')
        .update({
          fragrance_noir_config: nextConfig,
          currency: nextConfig.currency || store.currency || 'COP',
          whatsapp: nextConfig.whatsappNumber || store.whatsapp
        })
        .eq('id', store.id);
    } catch (e) {
      console.warn('Fallback local para tenants fragrance_noir_config:', e);
    }
  }
}

// =========================================================================
// 2. NORMALIZACIÓN DE CATÁLOGO (PRODUCTOS DEL CLIENTE + BASE DE MUESTRA)
// =========================================================================
function mapCategorySlug(rawCategory = '') {
  const lc = String(rawCategory).toLowerCase();
  if (lc.includes('hombre') || lc.includes('masculin')) return 'hombre';
  if (lc.includes('mujer') || lc.includes('femenin')) return 'mujer';
  if (lc.includes('unisex')) return 'unisex';
  if (lc.includes('lujo') || lc.includes('privad') || lc.includes('nicho')) return 'lujo';
  if (lc.includes('regal') || lc.includes('cofre') || lc.includes('set')) return 'regalos';
  if (lc.includes('ofert') || lc.includes('promo') || lc.includes('descuent')) return 'ofertas';
  return 'unisex';
}

export function buildMergedCatalog(slug = 'tienda-demo', propProducts = []) {
  let rawStoreProducts = Array.isArray(propProducts) ? propProducts : [];
  if (rawStoreProducts.length === 0) {
    try {
      const stored = localStorage.getItem(`zeply_store_products_${slug}`);
      if (stored) rawStoreProducts = JSON.parse(stored);
    } catch {
      rawStoreProducts = [];
    }
  }

  // Solo incorporar productos de la tienda que pertenezcan a perfumería o creados explícitamente por el usuario
  const mappedOwnerProducts = rawStoreProducts
    .filter((p) => p && p.is_active !== false && (p.name || p.title))
    .filter((p) => {
      const cat = String(p.category || '').toLowerCase();
      // Evitar mezclar chaquetas/zapatos demo por defecto con el catálogo de perfumería
      return !['chaquetas & abrigos', 'vestidos', 'básicos', 'relojes & accesorios', 'joyería fina', 'calzado'].includes(cat);
    })
    .map((p) => {
      const primaryCat = mapCategorySlug(p.category);
      const cats = [primaryCat];
      if (p.compare_at_price && Number(p.compare_at_price) > Number(p.price)) {
        cats.push('ofertas');
      }
      return {
        id: String(p.id),
        title: p.title || p.name,
        brand: p.brand || 'Fragrance Lux',
        concentration: p.concentration || 'Eau de Parfum • 100ml',
        price: Number(p.price) || 199000,
        comparePrice: p.compare_at_price ? Number(p.compare_at_price) : null,
        rating: p.rating || 4.8,
        reviewsCount: p.reviewsCount || '320',
        badge: p.compare_at_price ? 'Oferta' : (p.badge || 'Disponible'),
        badgeType: p.compare_at_price ? 'red' : 'gold',
        image: (Array.isArray(p.images) && p.images[0]) || p.image || '/assets/fragrance-noir/prod-bleu.jpg',
        category: primaryCat,
        categories: cats,
        sizes: (p.variations?.sizes?.length ? p.variations.sizes : ['50ml', '100ml']),
        notes: p.notes || {
          top: 'Notas de salida frescas seleccionadas',
          heart: 'Acorde aromático central de larga duración',
          base: 'Maderas nobles y fijación profunda'
        },
        description: p.description || 'Fragancia seleccionada del catálogo oficial.',
        free_shipping: Boolean(p.free_shipping),
        allow_cod: p.allow_cod !== false
      };
    });

  // Combinar productos del dueño primero, seguidos de las referencias base sin duplicar IDs
  const ownerIds = new Set(mappedOwnerProducts.map((p) => p.id));
  const fallbackItems = noirCatalogProducts.filter((p) => !ownerIds.has(p.id));
  return [...mappedOwnerProducts, ...fallbackItems];
}

// Cálculo dinámico de costo de envío y elegibilidad de Pago Contraentrega
export function evaluateCartShippingAndCOD({
  slug = 'tienda-demo',
  store = null,
  config = null,
  cartItems = [],
  subtotal = 0,
  city = '',
  neighborhood = ''
}) {
  const shipCfg = config?.shipping || defaultNoirAdminConfig.shipping;
  const freeIds = shipCfg.freeShippingProductIds || [];
  const codIds = shipCfg.codProductIds || [];

  // 1. Verificar elegibilidad de Contraentrega (global o marcada por producto)
  const codAllowed =
    shipCfg.enableCOD !== false ||
    cartItems.some((item) => item.allow_cod === true || codIds.includes(item.id));

  // 2. Envío gratis si todos los productos del carrito tienen envío gratis configurado
  const allProductsFree =
    cartItems.length > 0 &&
    cartItems.every((item) => item.free_shipping === true || freeIds.includes(item.id));

  if (allProductsFree) {
    return {
      cost: 0,
      isFree: true,
      reason: 'Producto con envío gratis',
      threshold: Number(shipCfg.freeShippingThreshold) || 0,
      codAllowed
    };
  }

  // 3. Envío gratis si el dueño configuró un mínimo de compra y se cumple
  const threshold = Number(shipCfg.freeShippingThreshold ?? store?.free_shipping_threshold ?? 0);
  if (threshold > 0 && subtotal >= threshold) {
    return {
      cost: 0,
      isFree: true,
      reason: `Supera mínimo de compra ($${threshold.toLocaleString('es-CO')})`,
      threshold,
      codAllowed
    };
  }

  // 4. Buscar tarifa personalizada por ciudad o barrio en ClientDashboard (zeply_store_shipping_${slug})
  let matchedRate = null;
  try {
    const rawShip = localStorage.getItem(`zeply_store_shipping_${slug}`);
    if (rawShip) {
      const parsed = JSON.parse(rawShip);
      const rates = Array.isArray(parsed?.rates) ? parsed.rates : [];
      const cityNorm = String(city || '').trim().toLowerCase();
      const hoodNorm = String(neighborhood || '').trim().toLowerCase();
      matchedRate = rates.find((r) => {
        const target = String(r.city || '').trim().toLowerCase();
        return (
          (hoodNorm && target.includes(hoodNorm)) ||
          (cityNorm && (target === cityNorm || target.includes(cityNorm) || cityNorm.includes(target)))
        );
      });
    }
  } catch {
    matchedRate = null;
  }

  if (matchedRate && Number(matchedRate.price) >= 0) {
    return {
      cost: Number(matchedRate.price),
      isFree: Number(matchedRate.price) === 0,
      reason: `Tarifa ${matchedRate.city}`,
      threshold,
      codAllowed
    };
  }

  const baseCost = Math.max(0, Number(shipCfg.defaultShippingCost ?? 14000));
  return {
    cost: baseCost,
    isFree: baseCost === 0,
    reason: baseCost === 0 ? 'Envío Gratis' : 'Tarifa de envío nacional',
    threshold,
    codAllowed
  };
}

// =========================================================================
// 3. GESTIÓN DE USUARIOS / CLIENTES DE LA TIENDA & PEDIDOS
// =========================================================================
const customersKey = (slug) => `zeply_noir_customers_${slug || 'tienda-demo'}`;
const sessionKey = (slug) => `zeply_noir_customer_session_${slug || 'tienda-demo'}`;
const ordersKey = (slug) => `zeply_store_orders_${slug || 'tienda-demo'}`;

export function getStoreCustomers(slug = 'tienda-demo') {
  try {
    const raw = localStorage.getItem(customersKey(slug));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getStoreCustomerSession(slug = 'tienda-demo') {
  try {
    const raw = localStorage.getItem(sessionKey(slug));
    if (!raw) return null;
    const sessionUser = JSON.parse(raw);
    const list = getStoreCustomers(slug);
    return list.find((u) => u.id === sessionUser.id) || sessionUser;
  } catch {
    return null;
  }
}

export function registerStoreCustomer(slug = 'tienda-demo', payload) {
  const list = getStoreCustomers(slug);
  const emailNorm = String(payload.email || '').trim().toLowerCase();
  if (!emailNorm || !payload.password || !payload.fullName) {
    return { ok: false, error: 'Completa todos los campos obligatorios.' };
  }
  if (list.some((u) => u.email === emailNorm)) {
    return { ok: false, error: 'Ya existe una cuenta registrada con ese correo electrónico.' };
  }

  const newUser = {
    id: `cust-${Date.now()}`,
    fullName: payload.fullName.trim(),
    email: emailNorm,
    phone: (payload.phone || '').trim(),
    address: (payload.address || '').trim(),
    city: (payload.city || '').trim(),
    password: payload.password,
    createdAt: new Date().toISOString()
  };

  const updated = [newUser, ...list];
  localStorage.setItem(customersKey(slug), JSON.stringify(updated));
  localStorage.setItem(sessionKey(slug), JSON.stringify(newUser));
  return { ok: true, user: newUser };
}

export function loginStoreCustomer(slug = 'tienda-demo', email, password) {
  const list = getStoreCustomers(slug);
  const emailNorm = String(email || '').trim().toLowerCase();
  const user = list.find((u) => u.email === emailNorm && u.password === password);
  if (!user) {
    return { ok: false, error: 'Correo o contraseña incorrectos.' };
  }
  localStorage.setItem(sessionKey(slug), JSON.stringify(user));
  return { ok: true, user };
}

export function updateStoreCustomerProfile(slug = 'tienda-demo', customerId, data) {
  const list = getStoreCustomers(slug);
  let updatedUser = null;
  const nextList = list.map((u) => {
    if (u.id === customerId) {
      updatedUser = {
        ...u,
        fullName: data.fullName ?? u.fullName,
        phone: data.phone ?? u.phone,
        address: data.address ?? u.address,
        city: data.city ?? u.city
      };
      return updatedUser;
    }
    return u;
  });
  localStorage.setItem(customersKey(slug), JSON.stringify(nextList));
  if (updatedUser) localStorage.setItem(sessionKey(slug), JSON.stringify(updatedUser));
  return updatedUser;
}

export function changeStoreCustomerPassword(slug = 'tienda-demo', customerId, currentPassword, newPassword) {
  const list = getStoreCustomers(slug);
  const target = list.find((u) => u.id === customerId);
  if (!target) return { ok: false, error: 'Usuario no encontrado.' };
  if (target.password !== currentPassword) {
    return { ok: false, error: 'La contraseña actual no coincide.' };
  }
  if (!newPassword || newPassword.length < 6) {
    return { ok: false, error: 'La nueva contraseña debe tener al menos 6 caracteres.' };
  }
  const updated = { ...target, password: newPassword };
  const nextList = list.map((u) => (u.id === customerId ? updated : u));
  localStorage.setItem(customersKey(slug), JSON.stringify(nextList));
  localStorage.setItem(sessionKey(slug), JSON.stringify(updated));
  return { ok: true, user: updated };
}

export function logoutStoreCustomer(slug = 'tienda-demo') {
  localStorage.removeItem(sessionKey(slug));
}

export function getCustomerOrders(slug = 'tienda-demo', customer = null) {
  try {
    const raw = localStorage.getItem(ordersKey(slug));
    const all = raw ? JSON.parse(raw) : [];
    if (!customer) return all;
    return all.filter(
      (o) =>
        o.customerId === customer.id ||
        (o.customerEmail && o.customerEmail.toLowerCase() === customer.email.toLowerCase()) ||
        (customer.phone && o.customerPhone === customer.phone)
    );
  } catch {
    return [];
  }
}

export function recordStoreOrder(slug = 'tienda-demo', { items, total, customer, shipping = null }) {
  try {
    const existing = JSON.parse(localStorage.getItem(ordersKey(slug)) || '[]');
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      customerId: customer?.id || null,
      customerName: shipping?.fullName || customer?.fullName || 'Cliente Tienda Noir',
      customerEmail: shipping?.email || customer?.email || '',
      customerPhone: shipping?.whatsapp || customer?.phone || '',
      customerDepartment: shipping?.department || '',
      customerCity: shipping?.city || customer?.city || '',
      customerNeighborhood: shipping?.neighborhood || '',
      customerAddress: shipping?.address || customer?.address || '',
      customerNotes: shipping?.notes || '',
      items: items.map((i) => ({
        id: i.id,
        title: i.title,
        size: i.selectedSize || '100ml',
        quantity: i.quantity,
        price: i.price,
        image: i.image
      })),
      total,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(ordersKey(slug), JSON.stringify([newOrder, ...existing]));
    return newOrder;
  } catch (e) {
    console.warn('Error registrando pedido local:', e);
    return null;
  }
}
