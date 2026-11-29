// Configuración base y catálogo con moneda colombiana (COP) por defecto
export const formatCurrency = (amount, currency = 'COP') => {
  const num = Number(amount) || 0;
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
  }
  if (currency === 'MXN') {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(num);
  }
  // Formato estándar para Pesos Colombianos (COP) y similares sin decimales
  return `$${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(num)}`;
};

export const defaultClothingShoesConfig = {
  storeName: "Urban Kicks & Wear",
  logoInitial: "U",
  tagline: "Tienda Oficial de Calzado y Streetwear",
  logoUrl: null,
  currency: "COP",
  currencySymbol: "$",
  primaryColor: "#0f172a", // Slate 900
  accentColor: "#059669",  // Emerald 600 para checkout
  promoColor: "#e11d48",   // Rose 600
  announcementText: "⚡ OFERTA DE TEMPORADA: Hasta 40% OFF en Calzado y 2x1 en Ropa Seleccionada • Envío Gratis en compras mayores a $150.000",
  freeShippingThreshold: 150000,
  promoTimerHours: 4,
  externalCheckoutDomain: "",
  banners: [
    {
      id: "b1",
      campaign: "2x1",
      tag: "OFERTA FLASH CALZADO",
      title: "2x1 en Sneakers Urbanos",
      desc: "Lleva 2 pares y el de menor valor te sale gratis. ¡Aplica automáticamente en el checkout!",
      cta: "Aprovechar 2x1 →",
      btnBg: "#ffffff",
      btnText: "#be123c",
      bgGradient: "linear-gradient(135deg, #dc2626 0%, #be123c 100%)",
      tagBg: "rgba(0, 0, 0, 0.3)"
    },
    {
      id: "b2",
      campaign: "40off",
      tag: "CUPÓN -40% OFF",
      title: "Hoodies & Chaquetas",
      desc: "Prendas urbanas de colección con hasta 40% de descuento directo en referencias seleccionadas.",
      cta: "Comprar Ropa →",
      btnBg: "#fbbf24",
      btnText: "#0f172a",
      bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      tagBg: "#fbbf24",
      tagText: "#0f172a"
    },
    {
      id: "b3",
      campaign: "envio-gratis",
      tag: "OUTFIT COMPLETO",
      title: "Arma tu Look & Ahorra",
      desc: "Arma tu combo con 1 calzado + 1 prenda y recibe flete prioritario gratis a toda Colombia.",
      cta: "Crear mi Outfit →",
      btnBg: "#ffffff",
      btnText: "#065f46",
      bgGradient: "linear-gradient(135deg, #047857 0%, #0f766e 100%)",
      tagBg: "rgba(0, 0, 0, 0.3)"
    }
  ]
};

export const defaultClothingShoesProducts = [
  {
    id: "runner-pro-street",
    title: "Runner Pro Street V2 (Sneakers)",
    category: "calzado",
    subCategory: "sneakers",
    price: 249000,
    comparePrice: 350000,
    discount: "-35%",
    campaign: "2x1",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=1200&q=80"
    ],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: [
      { name: "Negro Carbón", hex: "#18181b" },
      { name: "Blanco Minimal", hex: "#f4f4f5" },
      { name: "Azul Marino", hex: "#0c4a6e" },
      { name: "Verde Militar", hex: "#44403c" }
    ],
    isFeatured: true,
    isNew: true,
    badge: "🔥 Más Vendido",
    rating: 4.9,
    reviewsCount: 142,
    sku: "SNK-001",
    description: "Diseñadas para la alta exigencia del pavimento urbano, estas sneakers combinan tecnología de retorno de energía con una estructura exterior de malla transpirable y refuerzos en cuero sintético vulcanizado.",
    materials: [
      "Malla transpirable 'AirFlow' ultra resistente",
      "Suela ergonómica con espuma EVA de alto rebote",
      "Plantilla acolchada lavable con soporte para arco plantar"
    ]
  },
  {
    id: "bomber-jacket-street",
    title: "Chaqueta Bomber Aviator Cuero Genuino",
    category: "ropa",
    subCategory: "chaquetas",
    price: 189000,
    comparePrice: 280000,
    discount: "-40%",
    campaign: "40off",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Negro Mate", hex: "#18181b" },
      { name: "Verde Oliva", hex: "#3f3f46" }
    ],
    isFeatured: true,
    isNew: true,
    badge: "🔥 -40% Liquidación",
    rating: 4.8,
    reviewsCount: 89,
    sku: "JKT-002",
    description: "Chaqueta bomber de corte contemporáneo confeccionada con forro térmico satinado y cremallera metálica reforzada. Ideal para noches frescas y looks urbanos impecables.",
    materials: [
      "Exterior en poliéster de microfibra cortaviento e impermeable",
      "Puños y cuello acanalados de alta durabilidad",
      "Bolsillo de seguridad en manga izquierda"
    ]
  },
  {
    id: "classic-leather-shoe",
    title: "Calzado Retro Leather Oxford",
    category: "calzado",
    subCategory: "calzado",
    price: 289000,
    comparePrice: 390000,
    discount: "-30%",
    campaign: "2x1",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1200&q=80"
    ],
    sizes: ["39", "40", "41", "42", "43"],
    colors: [
      { name: "Café Caramelo", hex: "#78350f" },
      { name: "Negro Clásico", hex: "#0f172a" }
    ],
    isFeatured: true,
    isNew: false,
    badge: "👟 2x1 Elegible",
    rating: 4.7,
    reviewsCount: 64,
    sku: "SHOE-003",
    description: "Un clásico renovado con suela cómoda y forro interno suave que evita rozaduras durante largas jornadas de uso diario.",
    materials: [
      "Cuero sintético premium de alta elasticidad",
      "Suela cosida artesanalmente con agarre antideslizante",
      "Cordones encerados de alta resistencia"
    ]
  },
  {
    id: "heavyweight-tee",
    title: "Camiseta Boxy Oversize 240g",
    category: "ropa",
    subCategory: "camisetas",
    price: 79000,
    comparePrice: 110000,
    discount: "-28%",
    campaign: "envio-gratis",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Blanco Tiza", hex: "#f8fafc" },
      { name: "Negro Lavado", hex: "#27272a" }
    ],
    isFeatured: true,
    isNew: false,
    badge: "📦 Pack Outfit",
    rating: 5.0,
    reviewsCount: 112,
    sku: "TEE-004",
    description: "Camiseta de gramaje pesado (240g) con caída estructurada y cuello cerrado que no se deforma con las lavadas.",
    materials: [
      "100% Algodón peinado de tacto sedoso",
      "Costuras reforzadas a doble aguja en hombros y dobladillo"
    ]
  },
  {
    id: "urban-skate-shoe",
    title: "Sneaker Urban Skate High-Top",
    category: "calzado",
    subCategory: "sneakers",
    price: 219000,
    comparePrice: 290000,
    discount: "-25%",
    campaign: "2x1",
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1200&q=80"
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: [
      { name: "Gris Humo", hex: "#64748b" },
      { name: "Blanco Hielo", hex: "#f1f5f9" }
    ],
    isFeatured: false,
    isNew: true,
    badge: "👟 2x1 Elegible",
    rating: 4.8,
    reviewsCount: 47,
    sku: "SNK-005",
    description: "Estilo retro skate con caña media que protege el tobillo y base vulcanizada que otorga máxima durabilidad.",
    materials: [
      "Lona de alta densidad reforzada con paneles laterales",
      "Suela de goma vulcanizada con patrón gofrado"
    ]
  },
  {
    id: "cargo-pants-tactical",
    title: "Pantalón Cargo Táctico Street",
    category: "ropa",
    subCategory: "pantalones",
    price: 149000,
    comparePrice: 210000,
    discount: "-40%",
    campaign: "40off",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Verde Militar", hex: "#3f3f46" },
      { name: "Negro Táctico", hex: "#18181b" }
    ],
    isFeatured: false,
    isNew: false,
    badge: "🔥 -40% Liquidación",
    rating: 4.6,
    reviewsCount: 39,
    sku: "PNT-006",
    description: "Pantalón funcional con bolsillos tipo fuelle, pretina ajustable y tobillos con bota recta adaptable.",
    materials: [
      "Tejido Ripstop antidesgarro con 3% de elastano",
      "6 bolsillos funcionales con cierres de velcro resistentes"
    ]
  },
  {
    id: "running-aero-speed",
    title: "Sneaker Aero Speed Cushion",
    category: "calzado",
    subCategory: "sneakers",
    price: 269000,
    comparePrice: 360000,
    discount: "-25%",
    campaign: "envio-gratis",
    image: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=1200&q=80"
    ],
    sizes: ["38", "39", "40", "41", "42"],
    colors: [
      { name: "Azul Eléctrico", hex: "#1d4ed8" },
      { name: "Negro Stealth", hex: "#09090b" }
    ],
    isFeatured: false,
    isNew: true,
    badge: "📦 Pack Outfit",
    rating: 4.9,
    reviewsCount: 78,
    sku: "SNK-007",
    description: "Amortiguación reactiva y ligereza extrema. Ideal para caminatas prolongadas o trotes urbanos.",
    materials: [
      "Malla técnica sin costuras para cero fricciones",
      "Suela con cápsulas independientes de absorción de choque"
    ]
  },
  {
    id: "hoodie-essential",
    title: "Hoodie Felpa Pesada Minimalist",
    category: "ropa",
    subCategory: "chaquetas",
    price: 159000,
    comparePrice: 230000,
    discount: "-31%",
    campaign: "40off",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Gris Melange", hex: "#71717a" },
      { name: "Negro Profundo", hex: "#18181b" }
    ],
    isFeatured: false,
    isNew: false,
    badge: "🔥 -40% Liquidación",
    rating: 4.9,
    reviewsCount: 95,
    sku: "HD-008",
    description: "Buzo con capota de doble capa que mantiene su forma erguida, bolsillo canguro amplio y felpa interna térmica ultra suave.",
    materials: [
      "80% Algodón peinado / 20% Poliéster térmico",
      "Cordones tubulares con punteras metálicas anodizadas"
    ]
  }
];
