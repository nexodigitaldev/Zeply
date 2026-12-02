// Datos maestros para la plantilla cinematográfica Fragrance Lux Noir
// Inspirada en campañas publicitarias de alta perfumería (Dior Sauvage, Bleu de Chanel, YSL)

export const formatCurrency = (amount, currency = 'COP') => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0
  }).format(amount);
};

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
    link: '#catalogo',
    tag: 'Hombre'
  },
  {
    id: 'unisex',
    title: 'Perfumes Unisex',
    image: '/assets/fragrance-noir/cat-unisex.jpg',
    link: '#catalogo',
    tag: 'Unisex'
  },
  {
    id: 'lujo',
    title: 'Perfumes de Lujo',
    image: '/assets/fragrance-noir/promo-left.jpg',
    link: '#catalogo',
    tag: 'Colección Privada'
  },
  {
    id: 'regalos',
    title: 'Regalos Especiales',
    image: '/assets/fragrance-noir/cat-gift.jpg',
    link: '#catalogo',
    tag: 'Cofres de Lujo'
  },
  {
    id: 'ofertas',
    title: 'Ofertas Imperdibles',
    image: 'https://images.unsplash.com/photo-1608528577891-eb055944f2e7?w=600&auto=format&fit=crop&q=80',
    link: '#catalogo',
    tag: 'Hasta 50% OFF',
    isSpecial: true
  }
];

export const noirBestSellers = [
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
    sizes: ['60ml', '100ml', '200ml'],
    notes: {
      top: 'Bergamota de Calabria y Mandarina especiada',
      heart: 'Cedro de Virginia y Sándalo cremoso de Sri Lanka',
      base: 'Absoluto de Vainilla ahumada y Haba Tonka'
    },
    description: 'Una fragancia magnética y nocturna. La masculinidad rebelde y sofisticada inspirada en los espacios abiertos bajo un cielo azul noche.'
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
    sizes: ['50ml', '100ml', '150ml'],
    notes: {
      top: 'Toronja fresca, Limón y Menta crujiente',
      heart: 'Jengibre picante, Iso E Super y Jazmín nocturno',
      base: 'Incienso ahumado, Ámbar, Cedro y Pachulí'
    },
    description: 'El elogio a la libertad que se expresa en un aroma amaderado y aromático de estela cautivadora. Atemporal y profundamente elegante.'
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
    sizes: ['50ml', '100ml', '200ml'],
    notes: {
      top: 'Lima caviar, Pimienta negra y Menta helada',
      heart: 'Vodka helado, Jengibre y Manzana crujiente',
      base: 'Madera de King Wood, Ámbar salado y Haba Tonka'
    },
    description: 'La fragancia para el hombre que lidera la noche en Nueva York. Un cóctel magnético de notas cítricas, licorosas y amaderadas.'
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
    sizes: ['50ml', '100ml', '200ml'],
    notes: {
      top: 'Mandarina roja, Pomelo y Menta piperita',
      heart: 'Canela de Ceilán, Notas especiadas y Rosa absoluta',
      base: 'Cuero rubio, Ámbar ketal y Pachulí de la India'
    },
    description: 'El icónico lingote de oro que desafía todas las reglas. Una estela insolente y seductora para el hombre que consigue todo lo que se propone.'
  }
];

export const noirCatalogProducts = [
  ...noirBestSellers,
  {
    id: 'ysl-y-le-parfum',
    title: 'Y Le Parfum',
    brand: 'Yves Saint Laurent',
    concentration: 'Le Parfum • 100ml',
    price: 319900,
    comparePrice: 369900,
    rating: 4.9,
    reviewsCount: '940',
    badge: 'Lujo',
    badgeType: 'gold',
    image: '/assets/fragrance-noir/cat-unisex.jpg',
    category: 'lujo',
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
    brand: 'Dior Collection',
    concentration: 'Extrait de Parfum • 125ml',
    price: 389900,
    comparePrice: null,
    rating: 4.9,
    reviewsCount: '620',
    badge: 'Edición Limitada',
    badgeType: 'gold',
    image: '/assets/fragrance-noir/promo-right.jpg',
    category: 'unisex',
    sizes: ['100ml', '125ml', '250ml'],
    notes: {
      top: 'Bergamota y Pomelo rosado',
      heart: 'Rosa damascena turca y Pimienta rosa',
      base: 'Ámbar gris aterciopelado y Cedro'
    },
    description: 'El encuentro nocturno entre la fuerza sensual del ámbar y la delicadeza de la rosa.'
  }
];

export const noirPromoBanners = {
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
