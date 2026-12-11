export interface MenuItem {
  id: string;
  category:
    | 'Morning Breakfast'
    | 'Bangla & Fish'
    | 'Kebab & Grill'
    | 'Rice & Polao'
    | 'Desserts & Drinks';
  name: string;
  price: number;
  description: string;
  tags: string[];
  pairing: string;
  image?: string;
  isChefSpecial?: boolean;
}

export interface SignatureDish {
  id: string;
  name: string;
  course: string;
  price: number;
  description: string;
  image?: string;
  accentMotif: 'steak' | 'risotto' | 'dessert' | 'duck' | 'pasta' | 'tartare';
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
}

export interface CulinaryEvent {
  id: string;
  title: string;
  schedule: string;
  capacity: string;
  pricePerGuest: number;
  summary: string;
  image: string;
}

export interface GuestReview {
  id: string;
  name: string;
  role: string;
  occasion: string;
  date: string;
  rating: number;
  image: string;
  imageAlt: string;
  quote: string;
}

export const BRAND_LOGO = '/assets/aistudio/image_ab749719.png';

export const PURNIMA_PHOTOS = {
  chickenTikka: '/assets/aistudio/image_0ebf2121.png',
  chickenGrill: '/assets/aistudio/image_c2d77670.png',
  chickenBoti: '/assets/aistudio/image_9c0737db.png',
  duckWinter: '/assets/aistudio/image_1f0faa50.png',
  kebabPlatter: '/assets/aistudio/image_c13c60de.png',
  deshiChicken: '/assets/aistudio/image_ff64a74d.png',
  duckBhuna: '/assets/aistudio/image_fa4a4442.png',
  morogPolao: '/assets/aistudio/image_1d213c42.png',
  boalFish: '/assets/aistudio/image_bc3b61ab.png',
  parathaPaya: '/assets/aistudio/image_e1cf122d.png',
  parathaSoup: '/assets/aistudio/image_ed78e5c9.png',
  kacchiBiryani: '/assets/aistudio/image_105e3fe8.png',
  breakfastCombo: '/assets/aistudio/image_c96149f6.png',
  beefSeekhNaan: '/assets/aistudio/image_377070ec.png',
} as const;

export const HIGH_RES_PHOTOS = {
  heroKacchi: '/src/assets/images/purnima_hero_kacchi_1796997853808.jpg',
  heroKebabs: '/src/assets/images/purnima_hero_kebabs_1796997853148.jpg',
  heroBanglaFeast: '/src/assets/images/purnima_hero_bangla_feast_1796997854943.jpg',
  dishMorogPolao: '/src/assets/images/purnima_dish_morog_polao_1796997855514.jpg',
  dishBoalFish: '/src/assets/images/purnima_dish_boal_fish_1796997853792.jpg',
  dishDuckBhuna: '/src/assets/images/purnima_dish_duck_bhuna_1796997853465.jpg',
} as const;

export const HERO_SLIDES = [
  {
    id: 'kacchi',
    eyebrow: 'Gulshan Branch (01912-102538) · Shajadpur Branch (01849-785074)',
    headline: 'Aromatic Mutton Kacchi Biryani & authentic Bangladeshi hospitality',
    subcopy:
      'Slow-cooked saffron Chinigura rice, tender spiced mutton, and chilled house borhani served fresh daily at Purnima Restaurant.',
    image: HIGH_RES_PHOTOS.heroKacchi,
    alt: 'Steaming Bangladeshi Mutton Kacchi Biryani with chilled borhani on a warm restaurant table',
    ctaLabel: 'Explore Full Menu',
    ctaTarget: '#menu',
  },
  {
    id: 'kebabs',
    eyebrow: 'Live Charcoal Grill & Tandoor · Daily Service',
    headline: 'Sizzling Beef Seekh, Chicken Tikka & Boti Kebabs over live coals',
    subcopy:
      'Enjoy smoky charcoal skewers paired with blistered butter naan and house mint-mustard chutneys at Gulshan and Shajadpur.',
    image: HIGH_RES_PHOTOS.heroKebabs,
    alt: 'Sizzling Bangladeshi charcoal Beef Seekh Kebabs, Chicken Tikka, Boti Kabab, and butter naan',
    ctaLabel: 'Book Family Table',
    ctaTarget: '#reservations',
  },
  {
    id: 'feast',
    eyebrow: 'Morning Breakfast to Family Dinner',
    headline: 'Morog Polao, Winter Duck Bhuna & fresh Boal Fish Curry every day',
    subcopy:
      'From morning paratha & mutton paya to generous family feasts, Purnima brings classic home-style Bengali flavor to every table.',
    image: HIGH_RES_PHOTOS.heroBanglaFeast,
    alt: 'Bangladeshi family feast spread with Morog Polao, Duck Bhuna, fish curry, and parathas',
    ctaLabel: 'View Signature Dishes',
    ctaTarget: '#specialties',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Morning Breakfast
  {
    id: 'mb-1',
    category: 'Morning Breakfast',
    name: 'Paratha & Mutton Paya (পায়া)',
    price: 320,
    description:
      'Slow-simmered traditional mutton paya cooked overnight with whole aromatic spices, ginger, and fresh coriander, served with flaky hot paratha.',
    tags: ['Gulshan Morning Special', 'Halal'],
    pairing: 'Hot Milk Chai & Green Chili',
    image: PURNIMA_PHOTOS.parathaPaya,
    isChefSpecial: true,
  },
  {
    id: 'mb-2',
    category: 'Morning Breakfast',
    name: 'Paratha & Chicken Soup',
    price: 240,
    description:
      'Comforting slow-cooked spiced chicken broth served steaming hot alongside crispy multi-layered tawa paratha.',
    tags: ['Breakfast Favorite', 'Light & Warm'],
    pairing: 'Fresh Lemon & Pepper',
    image: PURNIMA_PHOTOS.parathaSoup,
  },
  {
    id: 'mb-3',
    category: 'Morning Breakfast',
    name: 'Deshi Morning Combo (Paratha, Dal & Bhaji)',
    price: 160,
    description:
      'Two golden flaky parathas served with thick spiced chana/masoor dal and seasonal mixed vegetable bhaji.',
    tags: ['Vegetarian', 'Morning Classic'],
    pairing: 'Poached Egg or Cardamom Tea',
    image: PURNIMA_PHOTOS.breakfastCombo,
    isChefSpecial: true,
  },
  {
    id: 'mb-4',
    category: 'Morning Breakfast',
    name: 'Special Bhuna Khichuri & Beef Rezala',
    price: 380,
    description:
      'Fragrant Kalijeera rice and roasted moong dal served with tender slow-braised beef rezala.',
    tags: ['Traditional', 'Hearty'],
    pairing: 'Mango Pickle & Salad',
  },

  // Bangla & Fish
  {
    id: 'bf-1',
    category: 'Bangla & Fish',
    name: 'Boal Macher Bhuna Curry (বোয়াল মাছ)',
    price: 380,
    description:
      'Fresh river Boal fish steaks simmered in rich caramelized onion, tomato, turmeric, and roasted cumin bhuna gravy.',
    tags: ['Gluten-Free', 'River Fish'],
    pairing: 'Steamed Miniket Rice & Lemon',
    image: PURNIMA_PHOTOS.boalFish,
    isChefSpecial: true,
  },
  {
    id: 'bf-2',
    category: 'Bangla & Fish',
    name: 'Winter Special Duck Bhuna (হাঁসের ভুনা)',
    price: 440,
    description:
      'Traditional Bangladeshi duck curry slow-cooked with roasted whole spices, garlic, chili, and rich mustard-spiced gravy.',
    tags: ['Gluten-Free', 'Chef Signature'],
    pairing: 'Chita Pitha, Paratha, or Plain Rice',
    image: PURNIMA_PHOTOS.duckBhuna,
    isChefSpecial: true,
  },
  {
    id: 'bf-3',
    category: 'Bangla & Fish',
    name: 'Deshi Murgir Bhuna (দেশি মুরগি)',
    price: 340,
    description:
      'Free-range deshi chicken braised in traditional Bengali spice paste with green chilies and whole garam masala.',
    tags: ['Gluten-Free', 'Deshi Classic'],
    pairing: 'Steamed Rice or Plain Polao',
    image: PURNIMA_PHOTOS.deshiChicken,
  },
  {
    id: 'bf-4',
    category: 'Bangla & Fish',
    name: 'Taki & Shutki Bhorta Platter',
    price: 220,
    description:
      'Freshly mashed charred taki fish, spicy shutki bhorta, and roasted begun bhorta served with hot steamed rice.',
    tags: ['Bangladeshi Classic', 'Spicy'],
    pairing: 'Thick Masoor Dal',
  },

  // Kebab & Grill
  {
    id: 'kg-1',
    category: 'Kebab & Grill',
    name: 'Beef Seekh Kabab & Special Naan',
    price: 350,
    description:
      'Juicy hand-minced beef seekh skewers char-grilled over live coals, paired with freshly baked special butter naan.',
    tags: ['Evening Favorite', 'Charcoal Grill'],
    pairing: 'Tamarind & Mint Chutney',
    image: PURNIMA_PHOTOS.beefSeekhNaan,
    isChefSpecial: true,
  },
  {
    id: 'kg-2',
    category: 'Kebab & Grill',
    name: 'Chicken Tikka Kabab',
    price: 290,
    description:
      'Quarter chicken marinated overnight in yogurt, Kashmiri chili, and roasted spices, charred over glowing embers.',
    tags: ['Gluten-Free', 'Charcoal Grill'],
    pairing: 'Mint Dip & Garlic Naan',
    image: PURNIMA_PHOTOS.chickenTikka,
    isChefSpecial: true,
  },
  {
    id: 'kg-3',
    category: 'Kebab & Grill',
    name: 'Charcoal Chicken Grill (Quarter / Half)',
    price: 280,
    description:
      'Classic Dhaka-style smoky spiced grill chicken basted with butter and served with house sauces.',
    tags: ['Gluten-Free', 'Tandoor'],
    pairing: 'Plain Naan & Onion Salad',
    image: PURNIMA_PHOTOS.chickenGrill,
  },
  {
    id: 'kg-4',
    category: 'Kebab & Grill',
    name: 'Chicken Boti Kabab',
    price: 320,
    description:
      'Tender boneless chicken cubes skewered and roasted to smoky perfection, served with green chili-coriander chutney.',
    tags: ['Gluten-Free', 'Boneless'],
    pairing: 'Paratha or Butter Naan',
    image: PURNIMA_PHOTOS.chickenBoti,
  },

  // Rice & Polao
  {
    id: 'rp-1',
    category: 'Rice & Polao',
    name: 'Purnima Special Mutton Kacchi Biryani',
    price: 490,
    description:
      'Slow-dum cooked aromatic rice layered with tender marinated mutton, golden potato, and saffron ghee.',
    tags: ['Gulshan Signature', 'Halal'],
    pairing: 'Chilled Mint Borhani',
    image: PURNIMA_PHOTOS.kacchiBiryani,
    isChefSpecial: true,
  },
  {
    id: 'rp-2',
    category: 'Rice & Polao',
    name: 'Shahi Morog Polao (মোরগ পোলাও)',
    price: 360,
    description:
      'Fragrant ghee-cooked polao crowned with traditional braised chicken roast, boiled egg, and fresh cucumber salad.',
    tags: ['House Classic', 'Mild Spice'],
    pairing: 'Borhani or Jali Kabab',
    image: PURNIMA_PHOTOS.morogPolao,
    isChefSpecial: true,
  },
  {
    id: 'rp-3',
    category: 'Rice & Polao',
    name: 'Grand Kabab & Polao Feast Platter',
    price: 680,
    description:
      'Shareable table spread combining Beef Seekh, Mutton Kabab, Chicken Grill, Chicken Tikka, Boti Kabab, Paratha & Butter Naan.',
    tags: ['Group Platter', 'Shareable'],
    pairing: 'Mint & Mustard Dips',
    image: PURNIMA_PHOTOS.kebabPlatter,
  },
  {
    id: 'rp-4',
    category: 'Rice & Polao',
    name: 'Old Dhaka Style Beef Tehari',
    price: 340,
    description:
      'Mustard-oil infused short-grain rice tossed with spiced boneless beef cubes and whole green chilies.',
    tags: ['Signature Rice', 'Spicy'],
    pairing: 'Fresh Salad & Borhani',
  },

  // Desserts & Drinks
  {
    id: 'dd-1',
    category: 'Desserts & Drinks',
    name: 'Shahi Saffron Firni',
    price: 140,
    description:
      'Slow-thickened ground rice pudding simmered in cardamom milk, chilled in earthen pots with pistachio slivers.',
    tags: ['Vegetarian', 'Signature Dessert'],
    pairing: 'Enjoyed chilled after Kacchi Biryani',
    isChefSpecial: true,
  },
  {
    id: 'dd-2',
    category: 'Desserts & Drinks',
    name: 'Bogra Sweet Curd (Mishti Doi)',
    price: 120,
    description:
      'Creamy caramelized milk curd set slowly in traditional clay pots.',
    tags: ['Vegetarian', 'Gluten-Free'],
    pairing: 'Traditional Bengali Finish',
  },
  {
    id: 'dd-3',
    category: 'Desserts & Drinks',
    name: 'Dhaka Spiced Borhani',
    price: 110,
    description:
      'Refreshing house-churned yogurt drink blended with fresh mint, coriander, roasted cumin, and black salt.',
    tags: ['Vegetarian', 'Digestif'],
    pairing: 'Essential companion to Kacchi & Morog Polao',
    isChefSpecial: true,
  },
  {
    id: 'dd-4',
    category: 'Desserts & Drinks',
    name: 'Alphonso Mango Lassi',
    price: 160,
    description:
      'Thick chilled yogurt smoothie blended with ripe golden mango pulp and cardamom.',
    tags: ['Vegetarian', 'Zero-Proof'],
    pairing: 'Ideal with charcoal kebabs',
  },
];

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'sig-kacchi',
    name: 'Purnima Special Kacchi Biryani',
    course: 'Gulshan Signature',
    price: 490,
    description:
      'Slow-dum Chinigura rice, saffron aroma, golden potato, and tender bone-in mutton pieces.',
    image: HIGH_RES_PHOTOS.heroKacchi,
    accentMotif: 'risotto',
  },
  {
    id: 'sig-platter',
    name: 'Grand Kabab & Naan Platter',
    course: 'Live Charcoal Grill',
    price: 680,
    description:
      'Beef Seekh, Mutton Kabab, Chicken Grill, Chicken Tikka, Boti Kabab, Paratha, and Butter Naan.',
    image: HIGH_RES_PHOTOS.heroKebabs,
    accentMotif: 'steak',
  },
  {
    id: 'sig-morog',
    name: 'Shahi Morog Polao',
    course: 'Heritage Rice',
    price: 360,
    description:
      'Fragrant ghee polao crowned with tender spiced chicken roast, boiled egg, and fresh salad.',
    image: HIGH_RES_PHOTOS.dishMorogPolao,
    accentMotif: 'pasta',
  },
  {
    id: 'sig-seekh',
    name: 'Charcoal Roasted Steak & Herbs',
    course: 'Evening Grill',
    price: 540,
    description:
      'Tender wood-and-charcoal seared prime cuts basted in spiced herb butter with roasted heirloom vegetables.',
    image: '/src/assets/images/dish_signature_steak_1796996494308.jpg',
    accentMotif: 'steak',
  },
  {
    id: 'sig-boal',
    name: 'Boal Macher Bhuna Curry',
    course: 'Fresh River Fish',
    price: 380,
    description:
      'Fresh river Boal fish simmered in rich onion, tomato, and roasted Bengali spice gravy.',
    image: HIGH_RES_PHOTOS.dishBoalFish,
    accentMotif: 'duck',
  },
  {
    id: 'sig-duck',
    name: 'Winter Special Duck Bhuna',
    course: 'Seasonal Favorite',
    price: 440,
    description:
      'Slow-cooked duck bhuna with whole aromatic spices, garlic, and flaky tawa parathas.',
    image: HIGH_RES_PHOTOS.dishDuckBhuna,
    accentMotif: 'tartare',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Grand Kabab & Paratha Platter',
    caption: 'Beef Seekh, Mutton Kabab, Chicken Grill, Tikka, Boti, Paratha & Butter Naan.',
    category: 'Kebab & Grill',
    image: PURNIMA_PHOTOS.kebabPlatter,
  },
  {
    id: 'gal-2',
    title: 'Purnima Special Kacchi Biryani',
    caption: 'Slow-cooked saffron mutton kacchi served hot at our Gulshan branch.',
    category: 'Rice & Polao',
    image: PURNIMA_PHOTOS.kacchiBiryani,
  },
  {
    id: 'gal-3',
    title: 'Shahi Morog Polao',
    caption: 'Aromatic ghee polao with spiced chicken roast, egg & fresh salad.',
    category: 'Rice & Polao',
    image: PURNIMA_PHOTOS.morogPolao,
  },
  {
    id: 'gal-4',
    title: 'Chicken Tikka Kabab',
    caption: 'Charcoal-grilled yogurt & spice marinated tikka served with mustard & mint dips.',
    category: 'Kebab & Grill',
    image: PURNIMA_PHOTOS.chickenTikka,
  },
  {
    id: 'gal-5',
    title: 'Chicken Grill',
    caption: 'Smoky tandoori-charred grill chicken available across Gulshan & Shajadpur.',
    category: 'Kebab & Grill',
    image: PURNIMA_PHOTOS.chickenGrill,
  },
  {
    id: 'gal-6',
    title: 'Chicken Boti Kabab',
    caption: 'Tender boneless chicken boti skewers cooked over live charcoal.',
    category: 'Kebab & Grill',
    image: PURNIMA_PHOTOS.chickenBoti,
  },
  {
    id: 'gal-7',
    title: 'Beef Seekh Kabab & Special Naan',
    caption: 'Juicy beef seekh kabab paired with freshly baked special naan.',
    category: 'Kebab & Grill',
    image: PURNIMA_PHOTOS.beefSeekhNaan,
  },
  {
    id: 'gal-8',
    title: 'Boal Macher Bhuna Curry',
    caption: 'Rich Bengali river Boal fish bhuna cooked fresh for lunch & dinner.',
    category: 'Bangla & Fish',
    image: PURNIMA_PHOTOS.boalFish,
  },
  {
    id: 'gal-9',
    title: 'Deshi Murgi Bhuna',
    caption: 'Authentic home-style deshi chicken curry slow-simmered in aromatic masala.',
    category: 'Bangla & Fish',
    image: PURNIMA_PHOTOS.deshiChicken,
  },
  {
    id: 'gal-10',
    title: 'Winter Special Duck Bhuna',
    caption: 'Hearty spiced duck curry—a seasonal favorite year-round.',
    category: 'Bangla & Fish',
    image: PURNIMA_PHOTOS.duckBhuna,
  },
  {
    id: 'gal-11',
    title: 'Shiter Hash (Winter Duck Curry)',
    caption: 'Traditional rich duck bhuna slow-cooked with whole garam masala.',
    category: 'Bangla & Fish',
    image: PURNIMA_PHOTOS.duckWinter,
  },
  {
    id: 'gal-12',
    title: 'Paratha & Mutton Paya',
    caption: 'Traditional Dhaka morning breakfast served fresh at our Gulshan branch.',
    category: 'Breakfast',
    image: PURNIMA_PHOTOS.parathaPaya,
  },
  {
    id: 'gal-13',
    title: 'Paratha & Chicken Soup',
    caption: 'Warm spiced chicken soup paired with flaky morning paratha.',
    category: 'Breakfast',
    image: PURNIMA_PHOTOS.parathaSoup,
  },
  {
    id: 'gal-14',
    title: 'Morning Deshi Breakfast',
    caption: 'Flaky paratha with hot dal and vegetable bhaji at Gulshan branch.',
    category: 'Breakfast',
    image: PURNIMA_PHOTOS.breakfastCombo,
  },
];

export const CULINARY_EVENTS: CulinaryEvent[] = [
  {
    id: 'ev-family',
    title: 'Weekend Family Mezban & Kacchi Feast',
    schedule: 'Friday & Saturday · Lunch & Dinner',
    capacity: 'Gulshan & Shajadpur · 4–12 Guests',
    pricePerGuest: 750,
    summary:
      'Family-style spread featuring Mutton Kacchi, Morog Polao, Duck Bhuna, Beef Seekh Kebabs, Borhani, and Shahi Firni.',
    image: HIGH_RES_PHOTOS.heroKacchi,
  },
  {
    id: 'ev-corporate',
    title: 'Corporate Lunch & Executive Box Service',
    schedule: 'Sunday – Thursday · 12:00 PM – 3:30 PM',
    capacity: 'Gulshan Avenue Dining · Up to 40 Guests',
    pricePerGuest: 550,
    summary:
      'Punctual group seating or packed executive platters tailored for Gulshan-1 and Shajadpur offices and meetings.',
    image: HIGH_RES_PHOTOS.dishMorogPolao,
  },
  {
    id: 'ev-celebration',
    title: 'Private Birthday, Holud & Family Gatherings',
    schedule: 'Custom Dates · Advance Booking',
    capacity: 'Private Lounge · 15–50 Guests',
    pricePerGuest: 890,
    summary:
      'Dedicated serving staff, customized Bangla and Kabab banquet menus, and private seating for family milestones.',
    image: HIGH_RES_PHOTOS.heroKebabs,
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    name: 'Tahmidul Karim',
    role: 'Software Lead · Gulshan-1',
    occasion: 'Gulshan Branch · Team Lunch',
    date: 'Nov 2026',
    rating: 5,
    image: '/src/assets/images/reviewer_tahmid_1796998724837.jpg',
    imageAlt: 'Portrait of Tahmidul Karim',
    quote:
      'Opposite Navana Tower, Purnima is our go-to for authentic Bengali lunch. The Boal Fish Bhuna, Deshi Murgi, and Morog Polao taste genuinely home-cooked every single time.',
  },
  {
    id: 'rev-2',
    name: 'Nusrat Jahan',
    role: 'Architect & Resident · Shajadpur',
    occasion: 'Shajadpur Branch · Kebab Dinner',
    date: 'Oct 2026',
    rating: 5,
    image: '/src/assets/images/reviewer_nusrat_1796998724906.jpg',
    imageAlt: 'Portrait of Nusrat Jahan',
    quote:
      'Whether we order Beef Seekh Kabab with Special Naan or Chicken Tikka from the Shajadpur branch, the smoky flavor and generous portions never disappoint.',
  },
  {
    id: 'rev-3',
    name: 'Mahmudur Rahman',
    role: 'Operations Director · Banani',
    occasion: 'Gulshan Branch · Kacchi Lunch',
    date: 'Dec 2026',
    rating: 4.9,
    image: '/src/assets/images/reviewer_mahmud_1796998726164.jpg',
    imageAlt: 'Portrait of Mahmudur Rahman',
    quote:
      'Starting the morning with hot paratha and mutton paya at Gulshan—and returning with clients for Kacchi Biryani—makes Purnima unmatched for neighborhood hospitality.',
  },
];
