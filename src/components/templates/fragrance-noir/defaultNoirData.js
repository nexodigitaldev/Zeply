// Datos maestros para la plantilla cinematográfica Fragrance Lux Noir
// Inspirada en la estética publicitaria de alta gama (Dior Sauvage, Bleu de Chanel, YSL)

export const formatCurrency = (amount, currency = 'COP') => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0
  }).format(amount);
};

export const noirHeroData = {
  eyebrow: 'PERFUMES DE ALTA GAMA',
  titlePart1: 'Define tu',
  titlePart2: 'esencia',
  subtitle: 'Fragancias que dejan huella',
  ctaText: 'Comprar Ahora',
  ctaLink: '#catalogo',
  bottle: {
    name: 'Bleu de Chanel',
    brand: 'CHANEL PARIS',
    concentration: 'Eau de Parfum • 100ml',
    // Frasco Bleu de Chanel de alta nitidez sobre fondo oscuro
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=1000&auto=format&fit=crop&q=90'
  },
  pagination: [
    { id: '01', active: true, title: 'Bleu de Chanel' },
    { id: '02', active: false, title: 'Sauvage Dior' },
    { id: '03', active: false, title: '1 Million Elixir' }
  ]
};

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
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=80',
    link: '#catalogo',
    tag: 'Unisex'
  },
  {
    id: 'lujo',
    title: 'Perfumes de Lujo',
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=600&auto=format&fit=crop&q=80',
    link: '#catalogo',
    tag: 'Colección Privada'
  },
  {
    id: 'regalos',
    title: 'Regalos Especiales',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80',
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
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700&auto=format&fit=crop&q=85',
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
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=700&auto=format&fit=crop&q=85',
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
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&auto=format&fit=crop&q=85',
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
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=700&auto=format&fit=crop&q=85',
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

export const noirPromoBanners = {
  left: {
    tag: 'Hasta',
    title: '50% OFF',
    subtitle: 'en fragancias seleccionadas',
    buttonText: 'Comprar Oferta →',
    link: '#catalogo',
    image: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?w=800&auto=format&fit=crop&q=85',
    brandName: 'YSL BEAUTY'
  },
  right: {
    tag: 'COLECCIÓN EXCLUSIVA',
    title: 'Perfumes de Lujo',
    subtitle: 'Elegancia en cada detalle',
    buttonText: 'Descubrir →',
    link: '#catalogo',
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&auto=format&fit=crop&q=85',
    brandName: 'DIOR PRIVÉE'
  }
};

export const noirBrands = [
  { id: 'chanel', name: 'CHANEL' },
  { id: 'dior', name: 'DIOR' },
  { id: 'versace', name: 'VERSACE' },
  { id: 'paco-rabanne', name: 'paco rabanne' },
  { id: 'ysl', name: 'YVES SAINT LAURENT' },
  { id: 'calvin-klein', name: 'Calvin Klein' },
  { id: 'boss', name: 'BOSS' }
];

export const noirTrustItems = [
  {
    id: 'envio',
    title: 'Envíos Rápidos',
    subtitle: 'a todo el país',
    icon: 'truck'
  },
  {
    id: 'segura',
    title: 'Compra Segura',
    subtitle: 'tus datos protegidos',
    icon: 'shield'
  },
  {
    id: 'atencion',
    title: 'Atención 24/7',
    subtitle: 'Siempre contigo',
    icon: 'headset'
  },
  {
    id: 'pagos',
    title: 'Múltiples Métodos',
    subtitle: 'de Pago protegidos',
    icon: 'credit-card'
  }
];
