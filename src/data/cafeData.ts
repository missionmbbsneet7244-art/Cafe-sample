import type {
  CafeHighlight,
  GuestReview,
  MenuCategory,
  MenuItem,
  PromotionalOffer,
} from '../types/cafe';

export const CAFE_IMAGES = {
  heroFeast: '/src/assets/images/hero_south_indian_feast_1798566079589.jpg',
  masalaDosa: '/src/assets/images/dosa_masala_special_1798566077859.jpg',
  filterKaapi: '/src/assets/images/filter_kaapi_davara_1798566078692.jpg',
  idliVada: '/src/assets/images/idli_vada_combo_1798566080863.jpg',
  uttapamRice: '/src/assets/images/uttapam_rice_meals_1798566080727.jpg',
  specialCombo: '/src/assets/images/special_combo_breakfast_1798566082381.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'Dosa Specials',
  'Idli & Vada',
  'Uttapam',
  'Rice Specials',
  'Filter Coffee',
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // Dosa — single variant
  {
    id: 'plain-dosa',
    name: 'Plain Dosa',
    category: 'Dosa Specials',
    price: 60,
    description:
      'Paper-crisp single fermented rice and urad dal crepe griddled to golden lace, served with fresh coconut chutney, mint chutney, and aromatic sambar.',
    image: CAFE_IMAGES.masalaDosa,
    imagePosition: 'center center',
    servingNote: '1 piece · Served on banana leaf',
    isVeg: true,
    isBestSeller: true,
    isSignature: true,
  },

  // Idli & Vada — single variant of each
  {
    id: 'steamed-idli',
    name: 'Steamed Idli (1 piece)',
    category: 'Idli & Vada',
    price: 20,
    description:
      'One feather-light steamed rice and lentil cake fermented overnight for airy softness, accompanied by fresh coconut and mint chutneys.',
    image: CAFE_IMAGES.idliVada,
    imagePosition: '26% 52%',
    servingNote: '1 piece · Steamed fresh',
    isVeg: true,
    isBestSeller: true,
  },
  {
    id: 'medu-vada',
    name: 'Medu Vada (1 piece)',
    category: 'Idli & Vada',
    price: 25,
    description:
      'One crisp golden urad dal fritter flecked with cracked peppercorn, ginger, and fresh curry leaves — light and tender inside.',
    image: CAFE_IMAGES.idliVada,
    imagePosition: '56% 52%',
    servingNote: '1 piece · Fried to order',
    isVeg: true,
    isBestSeller: true,
  },

  // Uttapam — single variant
  {
    id: 'plain-uttapam',
    name: 'Plain Uttapam',
    category: 'Uttapam',
    price: 70,
    description:
      'Single thick, softly fermented savoury griddle cake with lightly crisp edges and a tender centre, ideal for dipping in fresh chutneys.',
    image: CAFE_IMAGES.uttapamRice,
    imagePosition: '32% 35%',
    servingNote: '1 piece · Slow-fermented batter',
    isVeg: true,
  },

  // Rice & Meals — single variant of each
  {
    id: 'lemon-rice',
    name: 'Lemon Rice',
    category: 'Rice Specials',
    price: 80,
    description:
      'Single bowl of fluffy steamed rice tossed with fresh-squeezed lime, fragrant curry leaves, green chillies, and roasted lentil tempering.',
    image: CAFE_IMAGES.uttapamRice,
    imagePosition: '42% 72%',
    servingNote: 'Single bowl · Bright & aromatic',
    isVeg: true,
  },
  {
    id: 'south-indian-veg-meals',
    name: 'South Indian Veg Meals',
    category: 'Rice Specials',
    price: 130,
    description:
      'A single banana-leaf vegetarian meal plate featuring steamed rice, seasonal poriyal, sambar, rasam, curd, crisp papad, and fresh chutneys.',
    image: CAFE_IMAGES.uttapamRice,
    imagePosition: 'center center',
    servingNote: 'Single leaf plate',
    isVeg: true,
    isBestSeller: true,
  },

  // Filter Coffee — single signature variant
  {
    id: 'traditional-degree-filter-coffee',
    name: 'Traditional Degree Filter Coffee',
    category: 'Filter Coffee',
    price: 40,
    description:
      'Slow-dripped brass filter decoction blended with farm-fresh rich milk and poured yard-high into a gleaming steel davara and tumbler.',
    image: CAFE_IMAGES.filterKaapi,
    imagePosition: 'center center',
    servingNote: '1 cup · Steel davara & tumbler',
    isVeg: true,
    isBestSeller: true,
    isSignature: true,
  },
];

export const PROMOTIONAL_OFFERS: PromotionalOffer[] = [
  {
    id: 'todays-special',
    label: "Today's Special",
    headline: 'Start Your Morning the South Indian Way!',
    description:
      'Hot off the griddle single Plain Dosa cooked crisp and golden, served fresh on a green banana leaf with homemade chutneys.',
    priceNote: 'Plain Dosa ₹60 · Served fresh all day',
    ctaLabel: 'Order Now',
    ctaTarget: 'item',
    targetItemId: 'plain-dosa',
    image: CAFE_IMAGES.masalaDosa,
    theme: 'dark',
  },
  {
    id: 'filter-coffee-special',
    label: 'Filter Coffee Special',
    headline: 'One Sip of Kaapi, A Thousand Memories.',
    description:
      'Our single signature cup — slow-dripped brass filter decoction pulled high for velvety foam and served hot in a steel davara tumbler.',
    priceNote: 'Degree Filter Coffee ₹40 · Brewed hourly',
    ctaLabel: 'Explore Offers',
    ctaTarget: 'kaapi',
    image: CAFE_IMAGES.filterKaapi,
    theme: 'light',
  },
  {
    id: 'single-morning-favourites',
    label: 'Morning Tiffin',
    headline: 'Every Classic Served Single, Fresh to Order.',
    description:
      'Simple menu, one perfected version of each dish — Steamed Idli (₹20), Medu Vada (₹25), and golden Plain Dosa (₹60).',
    priceNote: 'Single items from ₹20 to ₹130',
    ctaLabel: 'Order Now',
    ctaTarget: 'item',
    targetItemId: 'steamed-idli',
    image: CAFE_IMAGES.idliVada,
    theme: 'light',
  },
  {
    id: 'best-sellers',
    label: 'Best Sellers',
    headline: 'Authentic Taste. Affordable Prices.',
    description:
      'Our perfected single classics — golden Plain Dosa, crisp Medu Vada, Lemon Rice, and Degree Filter Coffee.',
    priceNote: 'Crafted fresh · Honest ₹20–₹130 menu',
    ctaLabel: 'Order Now',
    ctaTarget: 'bestsellers',
    image: CAFE_IMAGES.heroFeast,
    theme: 'dark',
  },
  {
    id: 'limited-time',
    label: 'Limited-Time Offers',
    headline: 'Fresh Morning Medu Vada Batch',
    description:
      'Drop in between 7:00 AM and 10:30 AM for single piping-hot crisp medu vadas straight out of the kitchen.',
    priceNote: 'Medu Vada (1 pc) ₹25 · Daily morning service',
    ctaLabel: 'Order Now',
    ctaTarget: 'item',
    targetItemId: 'medu-vada',
    image: CAFE_IMAGES.specialCombo,
    theme: 'light',
  },
  {
    id: 'festival-specials',
    label: 'Festival Specials',
    headline: 'Banana-Leaf Veg Meals Plate',
    description:
      'Celebrate everyday tradition with a single hearty South Indian Veg Meals plate served fresh on glistening banana leaves.',
    priceNote: 'Full plate ₹130 · Prepared fresh daily',
    ctaLabel: 'Order Now',
    ctaTarget: 'item',
    targetItemId: 'south-indian-veg-meals',
    image: CAFE_IMAGES.uttapamRice,
    theme: 'dark',
  },
];

export const CAFE_HIGHLIGHTS: CafeHighlight[] = [
  {
    id: 'recipes',
    index: '01',
    title: 'Authentic South Indian Recipes',
    description:
      'Time-honoured family batter ratios, stone-ground chutneys, and slow-simmered sambar passed across generations.',
  },
  {
    id: 'ingredients',
    index: '02',
    title: 'Fresh Ingredients',
    description:
      'Daily-sourced coconut, crisp curry leaves, farm-fresh milk, and single-estate Chikmagalur coffee beans.',
  },
  {
    id: 'coffee-craft',
    index: '03',
    title: 'Traditional Coffee Preparation',
    description:
      'First-press decoction brewed in classic brass filters and poured generously into gleaming stainless-steel davara tumblers.',
  },
  {
    id: 'hygiene',
    index: '04',
    title: 'Hygienic Food Preparation',
    description:
      'Spotless open-kitchen standards with trimmed banana leaves, filtered water, and disciplined food handling.',
  },
  {
    id: 'affordable',
    index: '05',
    title: 'Affordable Pricing',
    description:
      'Premium café comfort paired with everyday neighbourhood value, with single items starting from ₹20.',
  },
  {
    id: 'freshly-prepared',
    index: '06',
    title: 'Freshly Prepared Meals',
    description:
      'Every plain dosa is spread crisp on order, idlis are steamed in rolling small batches, and kaapi is frothed right before serving.',
  },
];

export const INITIAL_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'Priya Sundaram',
    location: 'Mylapore, Chennai',
    dish: 'Traditional Degree Filter Coffee',
    rating: 5,
    comment:
      'That thick frothy steel davara kaapi reminds me of Sunday mornings at my grandmother’s home. Crisp golden Plain Dosa came straight off the griddle.',
    date: '2 days ago',
  },
  {
    id: 'rev-2',
    author: 'Karthik Natarajan',
    location: 'Adyar, Chennai',
    dish: 'Plain Dosa',
    rating: 5,
    comment:
      'Spotless open kitchen, fresh banana-leaf service, and honest neighbourhood prices. The single Plain Dosa and mint chutney are unbeatable at ₹60.',
    date: '1 week ago',
  },
  {
    id: 'rev-3',
    author: 'Meenakshi Iyer',
    location: 'T. Nagar, Chennai',
    dish: 'Steamed Idli (1 piece)',
    rating: 5,
    comment:
      'Love the minimalist single-variant menu — one cloud-soft steamed idli, one crisp vada, and one perfected degree filter kaapi.',
    date: '2 weeks ago',
  },
];

export const CAFE_INFO = {
  name: 'Sample',
  tagline: 'Authentic South Indian Café',
  phone: '+91 44 2815 4490',
  email: 'hello@sample.in',
  address: '42 Cathedral Road, Gopalapuram, Chennai 600086',
  hours: 'Daily · 7:00 AM – 10:00 PM',
  morningHours: 'Breakfast 7:00 AM – 11:30 AM · Meals & Tiffin 12:00 PM – 10:00 PM',
};
