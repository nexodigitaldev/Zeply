/**
 * Configuración maestra y catálogo para la plantilla AURA LUXE - JOYERÍA FINA
 */

export const formatCurrency = (val, currency = 'COP') => {
  const num = Number(val) || 0;
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
  }
  return `$${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(num)}`;
};

export const defaultJewelryConfig = {
  storeName: "AURA LUXE",
  tagline: "JOYERÍA FINA",
  currency: "COP",
  materials: ["Oro Amarillo 18K", "Oro Blanco 18K", "Oro Rosado 18K"],
  freeShippingThreshold: 150000,
  promoTimerHours: 4,
  announcementText: "ENVÍO ASEGURADO A TODA COLOMBIA • ORO LAMINADO 18K CERTIFICADO • ESTUCHE DE REGALO INCLUIDO",
  marqueeAnnouncements: [
    "ENVÍO ASEGURADO A TODA COLOMBIA • ORO LAMINADO 18K CERTIFICADO • ESTUCHE DE REGALO INCLUIDO",
    "GARANTÍA DE KILATAJE DE POR VIDA • CERTIFICADO FÍSICO DE AUTENTICIDAD",
    "COLECCIÓN NUPCIAL & COMPROMISO CON DIAMANTES GIA Y ESMERALDAS",
    "RELOJERÍA SUIZA DE PRECISIÓN • ENVÍO GRATIS EN COMPRAS MAYORES A $150.000"
  ]
};

export const defaultJewelryHero = {
  title: "Piezas Eternas en Oro\n18K & Relojería Exclusiva",
  subtitle: "Oro laminado 18K certificado con envío asegurado a todo el país.",
  ctaExplore: "EXPLORAR COLECCIÓN",
  ctaWatch: "VER RELOJERÍA",
  image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85"
};

export const defaultJewelryCategories = [
  { id: "all", name: "Colecciones", count: 12 },
  { id: "oro18k", name: "Oro 18K", count: 8 },
  { id: "relojes", name: "Relojería", count: 4 },
  { id: "compromiso", name: "Compromiso", count: 5 },
  { id: "ofertas", name: "Ofertas Flash", count: 6 }
];

export const defaultJewelryBanners = [
  {
    id: "promo-rings",
    promoBadge: "2x1",
    title: "Anillos y Solitarios",
    category: "compromiso",
    imageLeft: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=400&q=80",
    imageRight: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "promo-watches",
    promoBadge: "-40%",
    title: "Liquidación Relojería",
    category: "relojes",
    imageLeft: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=400&q=80",
    imageRight: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "promo-chains",
    promoBadge: "Combos",
    title: "Dúo Cadena + Pulsera",
    category: "oro18k",
    imageLeft: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80",
    imageRight: "https://images.unsplash.com/photo-1611591475879-da60a37392c0?auto=format&fit=crop&w=400&q=80"
  }
];

export const defaultJewelryShowcase = {
  watchBanner: {
    title: "Relojería de Precisión Suiza",
    subtitle: "Movimiento automático y bisel en oro",
    category: "relojes",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85"
  },
  chainBanner: {
    title: "Oro Laminado Italiano 18K",
    subtitle: "Calidad inalterable garantizada",
    category: "oro18k",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85"
  },
  chainWide: {
    title: "Colección Compromiso & Nupcial - Diamantes GIA & Esmeraldas Colombianas",
    category: "oro18k",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85"
  },
  ringsWide: {
    title: "Colección Compromiso & Nupcial - Diamantes GIA & Esmeraldas Colombianas",
    category: "compromiso",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85"
  }
};

export const defaultJewelryProducts = [
  {
    id: "anillo-solitario-real",
    title: "Anillo Solitario Real",
    category: "compromiso",
    subCategory: "oro18k",
    price: 189000,
    comparePrice: 280000,
    purity: "Oro 18K",
    badge: "MÁS VENDIDO",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=900&q=85"
    ],
    sizes: ["5", "6", "7", "8", "9", "10"],
    materials: ["Oro Amarillo 18K", "Oro Blanco 18K", "Oro Rosado 18K"],
    stockLeft: 2,
    isFlashOffer: true,
    discount: "-30%",
    desc: "Anillo solitario forjado en oro laminado 18K con circonia corte brillante engastada en 4 uñas de máxima seguridad. Incluye estuche de terciopelo y certificado de autenticidad."
  },
  {
    id: "anillo-halo-diamante",
    title: "Anillo Halo Diamante",
    category: "compromiso",
    subCategory: "oro18k",
    price: 249000,
    comparePrice: 350000,
    purity: "Oro 18K",
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85"
    ],
    sizes: ["5", "6", "7", "8", "9", "10"],
    materials: ["Oro Amarillo 18K", "Oro Blanco 18K", "Oro Rosado 18K"],
    stockLeft: 3,
    isFlashOffer: true,
    discount: "-20%",
    desc: "Corona central rodeada por halo de micro-circonias suizas reflectivas en montura de oro 18K. Brillo deslumbrante garantizado para ocasiones memorables."
  },
  {
    id: "anillo-esmeralda",
    title: "Anillo Esmeralda Muzo",
    category: "compromiso",
    subCategory: "oro18k",
    price: 319000,
    comparePrice: 480000,
    purity: "Oro 18K",
    badge: "ORIGEN COLOMBIA",
    image: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85"
    ],
    sizes: ["6", "7", "8", "9"],
    materials: ["Oro Amarillo 18K", "Oro Blanco 18K"],
    stockLeft: 2,
    isFlashOffer: true,
    discount: "-35%",
    desc: "Gema verde esmeralda facetada en talla rectangular montada en orfebrería de oro 18K con detalles laterales calados a mano."
  },
  {
    id: "anillo-pave-doble",
    title: "Anillo Pavé Doble Banda",
    category: "compromiso",
    subCategory: "oro18k",
    price: 279000,
    comparePrice: 390000,
    purity: "Oro 18K",
    badge: "EXCLUSIVO",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85"
    ],
    sizes: ["5", "6", "7", "8", "9", "10"],
    materials: ["Oro Amarillo 18K", "Oro Blanco 18K", "Oro Rosado 18K"],
    stockLeft: 4,
    isFlashOffer: true,
    discount: "-40%",
    desc: "Doble hilera de circonias engastadas en micro-pavé sobre riel de oro laminado. Resistencia inalterable al contacto diario."
  },
  {
    id: "reloj-cronografo-imperial-esmeralda",
    title: "Reloj Cronógrafo Imperial Esmeralda",
    category: "relojes",
    subCategory: "relojes",
    price: 459000,
    comparePrice: 650000,
    purity: "Acero Quirúrgico & Bisel Oro",
    badge: "ALTA GAMA",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85"
    ],
    sizes: ["42mm"],
    materials: ["Bisel Oro Amarillo", "Bisel Oro Rosa", "Bisel Plata Zafiro"],
    stockLeft: 2,
    isFlashOffer: true,
    discount: "-35%",
    desc: "Cronógrafo de precisión suiza con esfera verde esmeralda y correa en eslabón presidential bañado en oro 18K. Cristal de zafiro anti-rayas y resistencia 5 ATM sumergible."
  },
  {
    id: "reloj-cronografo-suizo-black",
    title: "Reloj Cronógrafo Obsidian Black",
    category: "relojes",
    subCategory: "relojes",
    price: 419000,
    comparePrice: 580000,
    purity: "Titanio & Bisel Oro",
    badge: "EDICIÓN LIMITADA",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85"
    ],
    sizes: ["40mm", "42mm"],
    materials: ["Negro Mate & Oro", "Negro Titanio"],
    stockLeft: 3,
    isFlashOffer: true,
    discount: "-25%",
    desc: "Reloj deportivo de lujo con carátula en negro azabache y manecillas luminiscentes con acentos en oro. Maquinaria automática de alta durabilidad."
  },
  {
    id: "cadena-cubana-diamantada-18k",
    title: "Cadena Eslabón Cubano 8mm Diamantada",
    category: "oro18k",
    subCategory: "oro18k",
    price: 289000,
    comparePrice: 420000,
    purity: "Oro Laminado 18K",
    badge: "ORO ITALIANO",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1611591475879-da60a37392c0?auto=format&fit=crop&w=900&q=85"
    ],
    sizes: ["50cm", "55cm", "60cm"],
    materials: ["Oro Amarillo 18K", "Oro Blanco 18K"],
    stockLeft: 4,
    isFlashOffer: true,
    discount: "-40%",
    desc: "Tejido cubano de 8mm de grosor con acabado espejo diamantado. Broche de seguridad tipo cajón con grabado de kilataje."
  },
  {
    id: "pulsera-tenis-circonias-18k",
    title: "Pulsera Tenis Luxury Full Circonias",
    category: "oro18k",
    subCategory: "oro18k",
    price: 199000,
    comparePrice: 310000,
    purity: "Oro Blanco & Circonias",
    badge: "TENDENCIA",
    image: "https://images.unsplash.com/photo-1611591475879-da60a37392c0?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1611591475879-da60a37392c0?auto=format&fit=crop&w=900&q=85"
    ],
    sizes: ["17cm", "19cm", "21cm"],
    materials: ["Oro Blanco 18K", "Oro Amarillo 18K"],
    stockLeft: 3,
    isFlashOffer: false,
    desc: "Clásica pulsera tenis con hilera continua de gemas engastadas individualmente en base de oro laminado. Brillo destellante garantizado."
  }
];
