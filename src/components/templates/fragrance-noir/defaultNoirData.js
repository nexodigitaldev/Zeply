// Datos maestros y catálogo base para Fragrance Lux Noir
// Todo texto, categoría, portada, destacado, red social y página legal es administrable desde Zeply

export const formatCurrency = (amount, currency = 'COP') => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: currency || 'COP',
    maximumFractionDigits: 0
  }).format(Number(amount) || 0);
};

// Todos los 32 departamentos de Colombia + Bogotá, D.C.
export const COLOMBIA_DEPARTMENTS = [
  'Amazonas',
  'Antioquia',
  'Arauca',
  'Atlántico',
  'Bogotá, D.C.',
  'Bolívar',
  'Boyacá',
  'Caldas',
  'Caquetá',
  'Casanare',
  'Cauca',
  'Cesar',
  'Chocó',
  'Córdoba',
  'Cundinamarca',
  'Guainía',
  'Guaviare',
  'Huila',
  'La Guajira',
  'Magdalena',
  'Meta',
  'Nariño',
  'Norte de Santander',
  'Putumayo',
  'Quindío',
  'Risaralda',
  'San Andrés y Providencia',
  'Santander',
  'Sucre',
  'Tolima',
  'Valle del Cauca',
  'Vaupés',
  'Vichada'
];

export const noirHeroSlides = [
  {
    id: '01',
    eyebrow: 'PERFUMES DE ALTA GAMA',
    titlePart1: 'Define tu',
    titlePart2: 'esencia',
    subtitle: 'Fragancias que dejan huella',
    name: 'Bleu de Chanel',
    brand: 'CHANEL PARIS',
    concentration: 'Eau de Parfum • 100ml',
    image: '/assets/fragrance-noir/hero-bleu.jpg',
    glowColor: 'rgba(35, 75, 145, 0.35)'
  },
  {
    id: '02',
    eyebrow: 'SEDUCCIÓN NOCTURNA',
    titlePart1: 'El poder de la',
    titlePart2: 'noche',
    subtitle: 'La firma olfativa que impone tu presencia',
    name: 'Sauvage Dior',
    brand: 'DIOR',
    concentration: 'Parfum Concentré • 100ml',
    image: '/assets/fragrance-noir/hero-sauvage.jpg',
    glowColor: 'rgba(65, 85, 120, 0.35)'
  },
  {
    id: '03',
    eyebrow: 'LUJO EN ORO PURO',
    titlePart1: 'Desafía cada',
    titlePart2: 'límite',
    subtitle: 'Notas amaderadas y especias magnéticas',
    name: '1 Million Elixir',
    brand: 'PACO RABANNE',
    concentration: 'Parfum Intense • 100ml',
    image: '/assets/fragrance-noir/hero-gold.jpg',
    glowColor: 'rgba(198, 146, 56, 0.32)'
  }
];

export const noirCategories = [
  {
    id: 'hombre',
    title: 'Perfumes para Hombre',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80',
    tag: 'HOMBRE',
    visibleInHome: true,
    visibleInMenu: true,
    description: 'Esencias amaderadas, especiadas y magnéticas diseñadas para destacar.'
  },
  {
    id: 'unisex',
    title: 'Perfumes Unisex',
    image: '/assets/fragrance-noir/cat-unisex.jpg',
    tag: 'UNISEX',
    visibleInHome: true,
    visibleInMenu: true,
    description: 'Fragancias de autor sin género, equilibradas con ámbar, oud y cítricos nobles.'
  },
  {
    id: 'lujo',
    title: 'Perfumes de Lujo',
    image: '/assets/fragrance-noir/promo-left.jpg',
    tag: 'COLECCIÓN PRIVADA',
    visibleInHome: true,
    visibleInMenu: true,
    description: 'Extraits y ediciones exclusivas de alta fijación internacional.'
  },
  {
    id: 'regalos',
    title: 'Regalos Especiales',
    image: '/assets/fragrance-noir/cat-gift.jpg',
    tag: 'COFRES DE LUJO',
    visibleInHome: true,
    visibleInMenu: false,
    description: 'Sets y cofres de presentación en caja negra con listón dorado.'
  },
  {
    id: 'ofertas',
    title: 'Ofertas Imperdibles',
    image: 'https://images.unsplash.com/photo-1608528577891-eb055944f2e7?w=600&auto=format&fit=crop&q=80',
    tag: 'HASTA 50% OFF',
    visibleInHome: true,
    visibleInMenu: false,
    isSpecial: true,
    description: 'Descuentos exclusivos por tiempo limitado en fragancias originales.'
  },
  {
    id: 'mujer',
    title: 'Perfumes para Mujer',
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&auto=format&fit=crop&q=80',
    tag: 'MUJER',
    visibleInHome: false,
    visibleInMenu: true,
    description: 'Bouquets florales, vainilla bourbon y estelas envolventes de alta costura.'
  }
];

export const noirCatalogProducts = [
  {
    id: 'sauvage-dior',
    title: 'Sauvage Dior',
    brand: 'Dior',
    concentration: 'Parfum Concentré • 100ml',
    price: 279900,
    comparePrice: null,
    rating: 4.8,
    reviewsCount: '2.5k',
    badge: 'Más Vendido',
    badgeType: 'gold',
    image: '/assets/fragrance-noir/prod-sauvage.jpg',
    category: 'hombre',
    categories: ['hombre', 'lujo'],
    sizes: ['60ml', '100ml', '200ml'],
    notes: {
      top: 'Bergamota de Calabria y Mandarina especiada',
      heart: 'Cedro de Virginia y Sándalo cremoso de Sri Lanka',
      base: 'Absoluto de Vainilla ahumada y Haba Tonka'
    },
    description: 'Una fragancia magnética y nocturna. La masculinidad rebelde y sofisticada inspirada en los espacios abiertos.'
  },
  {
    id: 'bleu-chanel',
    title: 'Bleu de Chanel',
    brand: 'Chanel',
    concentration: 'Eau de Parfum • 100ml',
    price: 299900,
    comparePrice: 349900,
    rating: 4.7,
    reviewsCount: '1.8k',
    badge: 'Oferta',
    badgeType: 'red',
    image: '/assets/fragrance-noir/prod-bleu.jpg',
    category: 'hombre',
    categories: ['hombre', 'ofertas', 'lujo'],
    sizes: ['50ml', '100ml', '150ml'],
    notes: {
      top: 'Toronja fresca, Limón y Menta crujiente',
      heart: 'Jengibre picante, Iso E Super y Jazmín nocturno',
      base: 'Incienso ahumado, Ámbar, Cedro y Pachulí'
    },
    description: 'El elogio a la libertad en un aroma amaderado aromático de estela cautivadora y elegante.'
  },
  {
    id: '212-vip-men',
    title: '212 VIP Men',
    brand: 'Carolina Herrera',
    concentration: 'Eau de Toilette • 100ml',
    price: 229900,
    comparePrice: null,
    rating: 4.8,
    reviewsCount: '1.2k',
    badge: 'Nuevo',
    badgeType: 'cyan',
    image: '/assets/fragrance-noir/prod-212.jpg',
    category: 'hombre',
    categories: ['hombre', 'regalos'],
    sizes: ['50ml', '100ml', '200ml'],
    notes: {
      top: 'Lima caviar, Pimienta negra y Menta helada',
      heart: 'Vodka helado, Jengibre y Manzana crujiente',
      base: 'Madera de King Wood, Ámbar salado y Haba Tonka'
    },
    description: 'La fragancia para el hombre que lidera la noche en Nueva York.'
  },
  {
    id: 'one-million-pr',
    title: '1 Million Paco Rabanne',
    brand: 'Paco Rabanne',
    concentration: 'Parfum • 100ml',
    price: 249900,
    comparePrice: null,
    rating: 4.7,
    reviewsCount: '1.8k',
    badge: 'Más Vendido',
    badgeType: 'gold',
    image: '/assets/fragrance-noir/prod-1million.jpg',
    category: 'hombre',
    categories: ['hombre', 'lujo', 'regalos'],
    sizes: ['50ml', '100ml', '200ml'],
    notes: {
      top: 'Mandarina roja, Pomelo y Menta piperita',
      heart: 'Canela de Ceilán, Notas especiadas y Rosa absoluta',
      base: 'Cuero rubio, Ámbar ketal y Pachulí de la India'
    },
    description: 'El icónico lingote de oro que desafía todas las reglas. Estela insolente y seductora.'
  },
  {
    id: 'ysl-y-le-parfum',
    title: 'Y Le Parfum',
    brand: 'Yves Saint Laurent',
    concentration: 'Le Parfum • 100ml',
    price: 319900,
    comparePrice: 389900,
    rating: 4.9,
    reviewsCount: '940',
    badge: 'Oferta',
    badgeType: 'red',
    image: '/assets/fragrance-noir/promo-left.jpg',
    category: 'lujo',
    categories: ['hombre', 'lujo', 'ofertas'],
    sizes: ['60ml', '100ml'],
    notes: {
      top: 'Manzana verde, Pomelo negro y Jengibre',
      heart: 'Salvia francesa, Lavanda Diva y Geranio',
      base: 'Incienso, Cedro oscuro y Haba Tonka'
    },
    description: 'Intensidad absoluta en frasco negro lacado. Fougère oscuro de proyección magnética.'
  },
  {
    id: 'dior-priv-oud',
    title: 'Ambre Nuit Privé',
    brand: 'Dior',
    concentration: 'Extrait de Parfum • 125ml',
    price: 389900,
    comparePrice: null,
    rating: 4.9,
    reviewsCount: '620',
    badge: 'Colección Privada',
    badgeType: 'gold',
    image: '/assets/fragrance-noir/promo-right.jpg',
    category: 'unisex',
    categories: ['unisex', 'lujo'],
    sizes: ['100ml', '125ml'],
    notes: {
      top: 'Bergamota y Pomelo rosado',
      heart: 'Rosa damascena turca y Pimienta rosa',
      base: 'Ámbar gris aterciopelado y Cedro'
    },
    description: 'El encuentro nocturno entre la fuerza sensual del ámbar y la delicadeza de la rosa.'
  },
  {
    id: 'ombre-nomade-noir',
    title: 'Ombre Noir Intense',
    brand: 'Chanel',
    concentration: 'Extrait • 100ml',
    price: 419900,
    comparePrice: 489900,
    rating: 4.9,
    reviewsCount: '810',
    badge: '-15% OFF',
    badgeType: 'red',
    image: '/assets/fragrance-noir/cat-unisex.jpg',
    category: 'unisex',
    categories: ['unisex', 'lujo', 'ofertas'],
    sizes: ['50ml', '100ml'],
    notes: {
      top: 'Azafrán, Incienso y Frambuesa oscura',
      heart: 'Rosa búlgara y Cuero ahumado',
      base: 'Madera de Oud y Ámbar negro'
    },
    description: 'Creación unisex hipnótica de fijación superior a 14 horas sobre piel.'
  },
  {
    id: 'miss-dior-bloom',
    title: 'Miss Dior Blooming',
    brand: 'Dior',
    concentration: 'Eau de Parfum • 100ml',
    price: 259900,
    comparePrice: 310000,
    rating: 4.8,
    reviewsCount: '2.1k',
    badge: 'Oferta',
    badgeType: 'red',
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=700&auto=format&fit=crop&q=85',
    category: 'mujer',
    categories: ['mujer', 'ofertas', 'regalos'],
    sizes: ['50ml', '100ml', '150ml'],
    notes: {
      top: 'Mandarina siciliana y Bergamota',
      heart: 'Peonía rosa y Rosa de Damasco',
      base: 'Almizcle blanco sedoso'
    },
    description: 'Un abrazo floral luminoso y elegante para cada ocasión especial.'
  },
  {
    id: 'libre-ysl-woman',
    title: 'Libre Intense EDP',
    brand: 'Yves Saint Laurent',
    concentration: 'Eau de Parfum • 90ml',
    price: 289900,
    comparePrice: null,
    rating: 4.9,
    reviewsCount: '1.4k',
    badge: 'Más Vendido',
    badgeType: 'gold',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&auto=format&fit=crop&q=85',
    category: 'mujer',
    categories: ['mujer', 'lujo'],
    sizes: ['50ml', '100ml'],
    notes: {
      top: 'Lavanda francesa y Mandarina',
      heart: 'Orquídea ardiente y Flor de azahar',
      base: 'Vainilla de Madagascar y Ámbar gris'
    },
    description: 'La fragancia de la mujer audaz, libre y sofisticada.'
  },
  {
    id: 'eros-versace-flame',
    title: 'Eros Flame EDP',
    brand: 'Versace',
    concentration: 'Eau de Parfum • 100ml',
    price: 239900,
    comparePrice: 289900,
    rating: 4.7,
    reviewsCount: '1.1k',
    badge: 'Oferta',
    badgeType: 'red',
    image: '/assets/fragrance-noir/hero-sauvage.jpg',
    category: 'hombre',
    categories: ['hombre', 'ofertas'],
    sizes: ['50ml', '100ml', '200ml'],
    notes: {
      top: 'Chinotto, Limón y Pimienta negra de Madagascar',
      heart: 'Romero silvestre y Geranio',
      base: 'Cedro de Texas, Haba Tonka y Vainilla'
    },
    description: 'Contraste cálido y frío lleno de pasión y carisma mediterráneo.'
  },
  {
    id: 'santal-unisex-elixir',
    title: 'Santal Velours 33',
    brand: 'Fragrance Privé',
    concentration: 'Eau de Parfum • 100ml',
    price: 269900,
    comparePrice: null,
    rating: 4.8,
    reviewsCount: '730',
    badge: 'Unisex',
    badgeType: 'cyan',
    image: '/assets/fragrance-noir/cat-unisex.jpg',
    category: 'unisex',
    categories: ['unisex', 'lujo'],
    sizes: ['50ml', '100ml'],
    notes: {
      top: 'Cardamomo, Iris y Violeta',
      heart: 'Sándalo australiano y Papiro',
      base: 'Cuero suave, Cedro y Ámbar'
    },
    description: 'El clásico de culto neoyorquino con maderas cremosas y especias limpias.'
  },
  {
    id: 'cofre-oro-noir',
    title: 'Cofre Dúo Imperio Noir',
    brand: 'Fragrance Lux',
    concentration: 'Gift Set • 100ml + Travel 15ml',
    price: 339900,
    comparePrice: 410000,
    rating: 4.9,
    reviewsCount: '540',
    badge: 'Regalo Ideal',
    badgeType: 'gold',
    image: '/assets/fragrance-noir/cat-gift.jpg',
    category: 'regalos',
    categories: ['regalos', 'ofertas', 'lujo'],
    sizes: ['100ml'],
    notes: {
      top: 'Bergamota real y Pimienta rosa',
      heart: 'Incienso blanco y Jazmín nocturno',
      base: 'Sándalo de Mysore y Ámbar Dorado'
    },
    description: 'Caja rígida de lujo con lazo satinado dorado: incluye frasco principal y atomizador de viaje.'
  },
  {
    id: 'baccarat-crystal-unisex',
    title: 'Cristal Rouge Extrait',
    brand: 'Maison Privé',
    concentration: 'Extrait de Parfum • 70ml',
    price: 399900,
    comparePrice: 470000,
    rating: 4.9,
    reviewsCount: '1.9k',
    badge: 'Lujo Nicho',
    badgeType: 'gold',
    image: '/assets/fragrance-noir/promo-right.jpg',
    category: 'unisex',
    categories: ['unisex', 'lujo', 'mujer', 'ofertas'],
    sizes: ['60ml', '100ml'],
    notes: {
      top: 'Azafrán de Cachemira y Almendra amarga',
      heart: 'Jazmín egipcio y Madera de cedro',
      base: 'Ámbar gris mineral y Almizcle blanco'
    },
    description: 'Estela cristalina inconfundible admirada en todo el mundo.'
  },
  {
    id: 'black-opium-noir',
    title: 'Black Opium Le Parfum',
    brand: 'Yves Saint Laurent',
    concentration: 'Le Parfum • 90ml',
    price: 274900,
    comparePrice: null,
    rating: 4.8,
    reviewsCount: '1.6k',
    badge: 'Nuevo',
    badgeType: 'cyan',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700&auto=format&fit=crop&q=85',
    category: 'mujer',
    categories: ['mujer', 'lujo'],
    sizes: ['50ml', '100ml'],
    notes: {
      top: 'Pera jugosa y Mandarina verde',
      heart: 'Café espresso y Flores blancas solares',
      base: 'Cuatro tipos de Vainilla y Pachulí'
    },
    description: 'Adicción nocturna intensa con acorde de café negro y vainilla cremosa.'
  },
  {
    id: 'khamrah-unisex-arab',
    title: 'Khamrah Qahwa Gold',
    brand: 'Lattafa Privé',
    concentration: 'Eau de Parfum • 100ml',
    price: 189900,
    comparePrice: 239900,
    rating: 4.8,
    reviewsCount: '2.3k',
    badge: 'Top Árabe',
    badgeType: 'gold',
    image: '/assets/fragrance-noir/hero-gold.jpg',
    category: 'unisex',
    categories: ['unisex', 'ofertas', 'hombre', 'mujer'],
    sizes: ['100ml'],
    notes: {
      top: 'Cardamomo, Jengibre y Canela cálida',
      heart: 'Praliné, Flores blancas y Frutas confitadas',
      base: 'Café arábica, Vainilla y Benjuí'
    },
    description: 'Gourmand especiado árabe de proyección bestial y dulzura adictiva.'
  }
];

export const defaultNoirSocialLinks = {
  instagram: { enabled: true, url: 'https://instagram.com' },
  tiktok: { enabled: true, url: 'https://tiktok.com' },
  youtube: { enabled: true, url: 'https://youtube.com' },
  facebook: { enabled: true, url: 'https://facebook.com' }
};

export const defaultNoirHelpPages = {
  faq: {
    id: 'faq',
    title: 'Preguntas Frecuentes',
    subtitle: 'Resolvemos tus dudas sobre autenticidad, envíos y concentración de nuestras fragancias.',
    content: `• ¿Los perfumes son 100% originales?
Sí. Todos nuestros perfumes cuentan con sello original de fabricante, código batch verificable y empaque sellado de fábrica.

• ¿Cuánto tarda el envío?
Despachamos en menos de 24 horas hábiles. En ciudades principales entregas entre 1 y 3 días hábiles, y resto del país de 2 a 5 días hábiles.

• ¿Cómo elegir entre Eau de Parfum (EDP) y Parfum?
El Eau de Parfum ofrece un equilibrio perfecto de proyección (6-9 horas), mientras que el Parfum o Extrait brinda mayor concentración de aceites esenciales (10-14+ horas).`
  },
  shipping: {
    id: 'shipping',
    title: 'Envíos y Devoluciones',
    subtitle: 'Despacho asegurado a todo el país con seguimiento en tiempo real.',
    content: `• Cobertura Nacional Asegurada
Enviamos mediante transportadoras certificadas con empaque protector anti-impacto sin costo adicional en compras superiores al monto promocional.

• Política de Cambios y Garantía
Si tu producto llega con alguna novedad de transporte o avería en el atomizador, cuentas con 5 días calendario tras recibir el paquete para solicitar reposición o devolución inmediata manteniendo el sello íntegro.`
  },
  payment: {
    id: 'payment',
    title: 'Formas de Pago',
    subtitle: 'Aceptamos los principales métodos electrónicos y pago seguro en Colombia.',
    content: `• Métodos Disponibles
Puedes pagar de forma rápida con Nequi, llaves Bre-B, tarjetas de crédito/débito Visa y Mastercard, o confirmar pago asistido directamente vía WhatsApp.

• Protección de Datos
Toda transacción se valida de manera cifrada y jamás almacenamos números completos ni códigos CVV de tu tarjeta.`
  },
  terms: {
    id: 'terms',
    title: 'Términos y Condiciones',
    subtitle: 'Condiciones de uso, precios, disponibilidad e información legal de la tienda.',
    content: `• Condiciones Generales de Compra
Al confirmar un pedido en nuestra tienda aceptas la verificación de disponibilidad de inventario, los tiempos de despacho informados y nuestras políticas vigentes de garantía y retracto conforme a la ley de comercio electrónico aplicable.

• Precios y Promociones
Las promociones etiquetadas en "Ofertas Imperdibles" aplican hasta agotar existencias o finalizar el periodo promocional.`
  }
};

export const defaultNoirPromoBanners = {
  left: {
    tag: 'Hasta',
    title: '50% OFF',
    subtitle: 'en fragancias seleccionadas',
    buttonText: 'Comprar Oferta →',
    link: '#ofertas',
    image: '/assets/fragrance-noir/promo-left.jpg',
    brandName: 'YSL BEAUTY'
  },
  right: {
    tag: 'EDICIÓN DE LUJO',
    title: 'Perfumes de Lujo',
    subtitle: 'Elegancia en cada detalle',
    buttonText: 'Descubrir →',
    link: '#catalogo',
    image: '/assets/fragrance-noir/promo-right.jpg',
    brandName: 'DIOR PRIVÉE'
  }
};

export const defaultNoirAdminConfig = {
  storeName: 'Fragrance Lux',
  currency: 'COP',
  whatsappNumber: '573000000000',
  whatsappWelcome: '¡Hola! Vengo de la tienda Fragrance Lux y deseo recibir asesoría para elegir mi perfume ideal.',
  hero: {
    eyebrow: 'PERFUMES DE ALTA GAMA',
    titlePart1: 'Define tu',
    titlePart2: 'esencia',
    subtitle: 'Fragancias que dejan huella',
    ctaText: 'Comprar Ahora',
    rotationSeconds: 60,
    slides: noirHeroSlides.map((s) => ({
      id: s.id,
      name: s.name,
      brand: s.brand,
      concentration: s.concentration,
      image: s.image,
      glowColor: s.glowColor,
      eyebrow: s.eyebrow,
      titlePart1: s.titlePart1,
      titlePart2: s.titlePart2,
      subtitle: s.subtitle
    }))
  },
  categories: noirCategories,
  featuredProductIds: ['sauvage-dior', 'bleu-chanel', '212-vip-men', 'one-million-pr'],
  offerProductIds: ['bleu-chanel', 'ysl-y-le-parfum', 'ombre-nomade-noir', 'miss-dior-bloom', 'eros-versace-flame', 'cofre-oro-noir', 'baccarat-crystal-unisex', 'khamrah-unisex-arab'],
  shipping: {
    defaultShippingCost: 14000,
    freeShippingThreshold: 250000,
    enableCOD: true,
    freeShippingProductIds: [],
    codProductIds: []
  },
  socialLinks: defaultNoirSocialLinks,
  helpPages: defaultNoirHelpPages
};
