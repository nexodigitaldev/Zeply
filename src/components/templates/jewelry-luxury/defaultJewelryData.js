/**
 * Configuración y datos maestros predeterminados para la plantilla de Joyería Fina & Relojería (Aura Luxe)
 * Especializada para Oro 18K, Oro Laminado, Anillos, Cadenas, Pulseras y Relojes de Alta Gama.
 */

export const formatCurrency = (val, currency = 'COP') => {
  const num = Number(val) || 0;
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
  }
  return `$${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(num)}`;
};

export const defaultJewelryConfig = {
  storeName: "Aura Luxe Joyas",
  tagline: "Alta Joyería en Oro 18K & Relojería Exclusiva",
  currency: "COP",
  materials: ["Oro Amarillo 18K", "Oro Blanco 18K", "Oro Rosado 18K"],
  freeShippingThreshold: 150000,
  promoTimerHours: 4,
  announcementText: "Envíos asegurados gratis a toda Colombia en compras mayores a $150.000",
  marqueeAnnouncements: [
    "💎 ENVÍO ASEGURADO A TODA COLOMBIA",
    "⚡ ORO LAMINADO 18K CERTIFICADO DE POR VIDA",
    "🎁 ESTUCHE DE TERCIOPELO DE REGALO EN CADA ORDEN",
    "🛡️ CERTIFICADO DE AUTENTICIDAD FÍSICO INCLUIDO",
    "✨ COLECCIÓN NUPCIAL & COMPROMISO CON DIAMANTES GIA",
    "⌚ RELOJERÍA SUIZA CON GARANTÍA DE PRECISIÓN 24 MESES"
  ]
};

export const defaultJewelryHero = {
  title: "Piezas Eternas en Oro 18K & Relojería Exclusiva.",
  subtitle: "Descubre orfebrería de alta gama forjada a mano con oro laminado 18K de calidad inalterable y cronógrafos suizos de máxima precisión. Envío asegurado y garantía de por vida.",
  ctaExplore: "Explorar Colección Completa",
  ctaPromo: "Aprovechar 2x1 en Anillos",
  images: [
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=80"
  ]
};

export const defaultJewelryBanners = [
  {
    id: "banner-2x1-anillos",
    badge: "OFERTA FLASH ORO 18K",
    title: "2x1 en Anillos & Solitarios",
    desc: "Lleva 2 anillos de compromiso o moda y el de menor valor va por cuenta de la casa. ¡Aplica automático!",
    cta: "Aprovechar 2x1 ➔",
    tag: "2x1",
    bgGradient: "linear-gradient(135deg, #131b2e 0%, #1e293b 100%)",
    borderColor: "#d4af37"
  },
  {
    id: "banner-40-relojes",
    badge: "LIQUIDACIÓN EXCLUSIVA",
    title: "Relojería de Precisión -40%",
    desc: "Cronógrafos automáticos en acero inoxidable y detalles en oro con hasta 40% de descuento directo.",
    cta: "Ver Relojes ➔",
    tag: "40off",
    bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
    borderColor: "#f59e0b"
  },
  {
    id: "banner-combos-duo",
    badge: "PACKS DE VALOR",
    title: "Arma tu Dúo Cadena + Pulsera",
    desc: "Combina 1 cadena eslabón cubano + 1 pulsera en oro laminado y recibe estuche de terciopelo y envío gratis.",
    cta: "Ver Combos Dúo ➔",
    tag: "combos",
    bgGradient: "linear-gradient(135deg, #090d16 0%, #064e3b 100%)",
    borderColor: "#10b981"
  }
];

export const defaultJewelryShowcase = {
  vertical1: {
    tag: "CRONÓGRAFOS DE ALTA GAMA",
    title: "Relojería Suiza de Precisión",
    desc: "Mecanismo automático, cristal de zafiro anti-rayones y resistencia 5 ATM sumergible. Ediciones numeradas.",
    cta: "Ver Colección Relojes ➔",
    category: "relojes",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80"
  },
  vertical2: {
    tag: "ORFEBRERÍA ITALIANA",
    title: "Oro Laminado 18K Inalterable",
    desc: "Capas triples de oro puro 18 kilates con alma de titanio. No mancha, no despinta, 100% resistente al agua.",
    cta: "Ver Cadenas y Dijes ➔",
    category: "cadenas",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
  },
  horizontalLookbook: {
    tag: "COMPROMISO & MATRIMONIO",
    title: "Colección Nupcial Diamantes & Esmeraldas",
    desc: "Anillos solitarios certificados con gemas naturales colombianas. Incluye estuche premium y paño de pulido profesional.",
    cta: "Descubrir Colección Nupcial ➔",
    category: "anillos",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=80"
  }
};

export const defaultJewelryCategories = [
  { id: "all", name: "Todas las Joyas", icon: "Sparkles" },
  { id: "anillos", name: "Anillos & Solitarios", icon: "CircleDot" },
  { id: "pulseras", name: "Pulseras & Brazaletes", icon: "Disc" },
  { id: "cadenas", name: "Cadenas & Dijes", icon: "Link" },
  { id: "relojes", name: "Relojería Exclusiva", icon: "Watch" }
];

export const defaultJewelryProducts = [
  {
    id: "anillo-solitario-corona-18k",
    title: "Anillo Solitario Corona Real 18K",
    category: "anillos",
    price: 249000,
    comparePrice: 380000,
    badge: "MÁS VENDIDO",
    purity: "Oro 18K Certificado",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["5", "6", "7", "8", "9", "10"],
    materials: ["Oro Amarillo 18K", "Oro Blanco 18K", "Oro Rosado 18K"],
    stockLeft: 2,
    isFlashOffer: true,
    desc: "Anillo solitario forjado en oro laminado 18K con circonia grado AAA+ corte brillante. Estructura de engaste en 4 uñas de alta seguridad."
  },
  {
    id: "cadena-cubana-diamantada-18k",
    title: "Cadena Eslabón Cubano 8mm Diamantada",
    category: "cadenas",
    price: 289000,
    comparePrice: 420000,
    badge: "ORO ITALIANO",
    purity: "Oro Laminado 18K",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611591475879-da60a37392c0?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["50cm", "55cm", "60cm"],
    materials: ["Oro Amarillo 18K", "Oro Blanco 18K"],
    stockLeft: 4,
    isFlashOffer: false,
    desc: "Tejido cubano pesado de 8mm de grosor con acabado espejo diamantado. Broche tipo cajón con doble seguro de seguridad antirobo."
  },
  {
    id: "pulsera-tenis-circonias-18k",
    title: "Pulsera Tenis Luxury Full Circonias",
    category: "pulseras",
    price: 199000,
    comparePrice: 310000,
    badge: "TENDENCIA",
    purity: "Oro Blanco & Circonias",
    image: "https://images.unsplash.com/photo-1611591475879-da60a37392c0?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1611591475879-da60a37392c0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["17cm", "19cm", "21cm"],
    materials: ["Oro Blanco 18K", "Oro Amarillo 18K"],
    stockLeft: 3,
    isFlashOffer: true,
    desc: "Clásica pulsera tenis con hilera continua de gemas engastadas individualmente en base de oro laminado. Brillo destellante garantizado."
  },
  {
    id: "reloj-cronografo-suizo-obsidian",
    title: "Reloj Cronógrafo Imperial Esmeralda",
    category: "relojes",
    price: 459000,
    comparePrice: 650000,
    badge: "EDICIÓN LIMITADA",
    purity: "Acero Quirúrgico & Bisel Oro",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["42mm"],
    materials: ["Bisel Oro Amarillo", "Bisel Oro Rosa", "Bisel Plata Zafiro"],
    stockLeft: 2,
    isFlashOffer: true,
    desc: "Cronógrafo deportivo y elegante con esfera verde esmeralda y detalles en oro 18K. Movimiento japonés de cuarzo de alta fidelidad con fechador."
  },
  {
    id: "anillo-esmeralda-colombiana-18k",
    title: "Anillo Esmeralda Muzo Natural 18K",
    category: "anillos",
    price: 329000,
    comparePrice: 480000,
    badge: "ORIGEN COLOMBIA",
    purity: "Oro Amarillo 18K",
    image: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["6", "7", "8", "9"],
    materials: ["Oro Amarillo 18K", "Oro Blanco 18K"],
    stockLeft: 3,
    isFlashOffer: false,
    desc: "Inspirado en la orfebrería precolombina de alta gama con gema verde esmeralda facetada en talla esmeralda y halo de circonias suizas."
  },
  {
    id: "pulsera-eslabon-rolex-18k",
    title: "Brazalete Presidencial Eslabón 10mm",
    category: "pulseras",
    price: 269000,
    comparePrice: 390000,
    badge: "EXCLUSIVO",
    purity: "Oro Laminado Bicolor",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["19cm", "21cm"],
    materials: ["Bicolor Oro/Plata", "Oro Amarillo 18K"],
    stockLeft: 4,
    isFlashOffer: false,
    desc: "Brazalete macizo de 10mm con eslabón de estilo presidencial. Acabado cepillado central y bordes pulidos a mano con brillo de espejo."
  }
];
