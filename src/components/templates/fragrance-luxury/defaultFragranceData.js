// Datos de muestra y configuración inicial para la plantilla Fragrance Lux
// Inspirada en la estética de alta perfumería francesa/internacional

export const formatCurrency = (amount, currency = 'COP') => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0
  }).format(amount);
};

export const defaultFragranceHeroSlides = [
  {
    id: 1,
    tagline: 'DESCUBRE TU ESENCIA',
    titleMain: 'Perfumes que',
    titleItalic: 'inspiran',
    description: 'Fragancias únicas para cada momento, con la elegancia que mereces.',
    ctaText: 'Comprar Ahora',
    ctaLink: '#catalogo',
    perfumeName: 'CHANCE EAU DE PARFUM',
    perfumeBrand: 'CHANEL',
    // Imagen limpia y nítida de frasco de perfume ámbar/oro de lujo
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=900&auto=format&fit=crop&q=85',
    accentColor: '#C69238',
    bgGradient: 'radial-gradient(ellipse at 75% 45%, #FDF8F0 0%, #F8EFE3 55%, #FBF6EE 100%)'
  },
  {
    id: 2,
    tagline: 'PODER & SEDUCCIÓN',
    titleMain: 'Aromas que',
    titleItalic: 'conquistan',
    description: 'Notas amaderadas y especias intensas forjadas para imponer tu presencia.',
    ctaText: 'Explorar Hombre',
    ctaLink: '#catalogo',
    perfumeName: 'SAUVAGE ELIXIR',
    perfumeBrand: 'DIOR',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=900&auto=format&fit=crop&q=85',
    accentColor: '#1A237E',
    bgGradient: 'radial-gradient(ellipse at 75% 45%, #F4F6F9 0%, #E8EDF5 55%, #F5F7FA 100%)'
  },
  {
    id: 3,
    tagline: 'ALTA PERFUMERÍA ÁRABE',
    titleMain: 'Estela que',
    titleItalic: 'enamora',
    description: 'Vainilla pura de Bourbon, canela y maderas exóticas de fijación extrema.',
    ctaText: 'Ver Árabes & Nicho',
    ctaLink: '#catalogo',
    perfumeName: 'KHAMRAH QAHWA',
    perfumeBrand: 'LATTAFA',
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=900&auto=format&fit=crop&q=85',
    accentColor: '#8D6E63',
    bgGradient: 'radial-gradient(ellipse at 75% 45%, #FCF8F2 0%, #F5EAE0 55%, #FAF5EE 100%)'
  }
];

export const defaultFragranceCategories = [
  {
    id: 'hombre',
    label: 'Perfumes para Hombre',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&auto=format&fit=crop&q=80',
    color: '#E8ECF2',
    count: 24
  },
  {
    id: 'mujer',
    label: 'Perfumes para Mujer',
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=400&auto=format&fit=crop&q=80',
    color: '#FDEEF0',
    count: 32
  },
  {
    id: 'unisex',
    label: 'Perfumes Unisex',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&auto=format&fit=crop&q=80',
    color: '#F5EFE6',
    count: 18
  },
  {
    id: 'estuches',
    label: 'Estuches Especiales',
    image: 'https://images.unsplash.com/photo-1583445013765-46c20c4a6772?w=400&auto=format&fit=crop&q=80',
    color: '#EDE8E1',
    count: 12
  },
  {
    id: 'mini',
    label: 'Mini Perfumes',
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&auto=format&fit=crop&q=80',
    color: '#F7EFE3',
    count: 15
  },
  {
    id: 'ofertas',
    label: 'Ofertas',
    isSpecial: true,
    image: 'https://images.unsplash.com/photo-1608528577891-eb055944f2e7?w=400&auto=format&fit=crop&q=80',
    color: '#FBF0E4',
    count: 9
  }
];

export const defaultFragranceBestSellers = [
  {
    id: 'frag-01',
    title: 'Bleu de Chanel',
    brand: 'Chanel',
    concentration: 'Eau de Parfum • 100ml',
    price: 299900,
    comparePrice: 349900,
    rating: 4.8,
    reviewsCount: '2.5k',
    badge: 'Más Vendido',
    badgeType: 'gold', // gold | red | teal
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format&fit=crop&q=85',
    category: 'hombre',
    sizes: ['50ml', '100ml', '150ml'],
    notes: {
      top: 'Toronja, Limón y Menta aromática',
      heart: 'Jengibre, Jazmín y Nuez Moscada',
      base: 'Incienso, Cedro y Sándalo'
    },
    description: 'Un aroma leñoso aromático con una estela cautivadora. La expresión de la determinación masculina.'
  },
  {
    id: 'frag-02',
    title: 'Miss Dior',
    brand: 'Dior',
    concentration: 'Eau de Parfum • 100ml',
    price: 249900,
    comparePrice: 299900,
    rating: 4.7,
    reviewsCount: '1.8k',
    badge: 'Oferta',
    badgeType: 'red',
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&auto=format&fit=crop&q=85',
    category: 'mujer',
    sizes: ['50ml', '100ml', '150ml'],
    notes: {
      top: 'Lirio de los valles, Peonía y Lirio',
      heart: 'Rosa de Grasse y Durazno suave',
      base: 'Vainilla de Papúa, Haba Tonka y Sándalo'
    },
    description: 'Un milhojas floral luminoso con el lazo de alta costura tejido a mano.'
  },
  {
    id: 'frag-03',
    title: 'Sauvage Dior',
    brand: 'Dior',
    concentration: 'Parfum Concentré • 100ml',
    price: 279900,
    comparePrice: null,
    rating: 4.8,
    reviewsCount: '1.2k',
    badge: 'Nuevo',
    badgeType: 'teal',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=85',
    category: 'hombre',
    sizes: ['60ml', '100ml', '200ml'],
    notes: {
      top: 'Bergamota de Calabria y Mandarina',
      heart: 'Cedro de Virginia y Sándalo de Sri Lanka',
      base: 'Absoluto de Vainilla con acentos ahumados'
    },
    description: 'Una composición fresca y nocturna de extrema nobleza con estela potente.'
  },
  {
    id: 'frag-04',
    title: '212 VIP',
    brand: 'Carolina Herrera',
    concentration: 'Eau de Parfum • 80ml',
    price: 229900,
    comparePrice: 269900,
    rating: 4.7,
    reviewsCount: '1.5k',
    badge: 'Más Vendido',
    badgeType: 'gold',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&auto=format&fit=crop&q=85',
    category: 'mujer',
    sizes: ['50ml', '80ml', '125ml'],
    notes: {
      top: 'Maracuyá y Ron caribeño',
      heart: 'Almizcle blanco y Gardenia suave',
      base: 'Haba tonka y Vainilla cremosa'
    },
    description: 'Inspirada en la juventud neoyorquina que dicta las reglas. Magnética y festiva.'
  }
];

export const defaultFragrancePromoBanners = {
  bannerLeft: {
    badge: 'Hasta',
    discount: '50% OFF',
    subtitle: 'en fragancias seleccionadas',
    buttonText: 'Comprar Ofertas →',
    link: '#ofertas',
    image: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?w=800&auto=format&fit=crop&q=85',
    bg: '#1A1410'
  },
  bannerRight: {
    badge: 'EDICIÓN ESPECIAL',
    title: 'Perfumes de Lujo',
    subtitle: 'Elegancia en cada detalle',
    buttonText: 'Explorar Colección →',
    link: '#catalogo',
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=800&auto=format&fit=crop&q=85',
    bg: '#F9F4EB'
  }
};

export const defaultFragranceTestimonials = [
  {
    id: 1,
    name: 'María Fernanda G.',
    comment: 'Excelente servicio y perfumes originales. Llegó súper rápido.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    name: 'Carlos M.',
    comment: 'La calidad es increíble, 100% recomendado.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    name: 'Laura S.',
    comment: 'Mi tienda de perfumes favorita. Siempre encuentro lo que busco.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  }
];

export const defaultFragranceTrustItems = [
  {
    id: 'envio',
    title: 'Envío Gratis',
    subtitle: 'Por compras desde $99.000',
    icon: 'truck'
  },
  {
    id: 'segura',
    title: 'Compra Segura',
    subtitle: 'Tus datos protegidos',
    icon: 'shield'
  },
  {
    id: 'soporte',
    title: 'Atención 24/7',
    subtitle: 'Siempre contigo',
    icon: 'headset'
  },
  {
    id: 'devolucion',
    title: 'Devoluciones Fáciles',
    subtitle: 'Sin complicaciones',
    icon: 'refresh'
  }
];
