export type PageRoute = '/' | '/menu' | '/gallery' | '/about' | '/contact';

export const BUSINESS_INFO = {
  name: 'S K Family Restaurant',
  shortName: 'S K Family Restaurant',
  category: 'Family Restaurant',
  tagline: 'Family Dining & Fresh Flavors on Dumari Road',
  address: '25R5+CRF, Dumari Road, nearby Block Office, Chirki, Giridih, Jharkhand 825108',
  shortAddress: 'Dumari Road, near Block Office, Chirki, Giridih 825108',
  plusCode: '25R5+CRF',
  phoneDisplay: '+91 91994 15708',
  phoneLocalDisplay: '091994 15708',
  phoneHref: 'tel:+919199415708',
  whatsappHref:
    'https://wa.me/919199415708?text=Hello%20S%20K%20Family%20Restaurant%2C%20I%20would%20like%20to%20make%20a%20table%20inquiry.',
  hours: 'Monday – Sunday, 9:00 AM – 10:00 PM',
  hoursShort: '9:00 AM – 10:00 PM',
  rating: 4.1,
  reviewCount: 50,
  coordinates: {
    lat: 24.0412733,
    lng: 86.1594953,
    display: '24.0412733, 86.1594953',
  },
  satelliteEmbedUrl:
    'https://maps.google.com/maps?q=24.0412733,86.1594953&t=k&z=20&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=24.0412733,86.1594953',
  writeReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=S+K+Family+Restaurant+24.0412733,86.1594953',
} as const;

export const RESTAURANT_IMAGES = {
  heroFeast: '/src/assets/images/hero_family_feast_1798623828506.jpg',
  paneerTikka: '/src/assets/images/dish_paneer_tikka_1798623828867.jpg',
  chickenBiryani: '/src/assets/images/dish_chicken_biryani_1798623829635.jpg',
  butterChicken: '/src/assets/images/dish_butter_chicken_1798623829949.jpg',
  diningHall: '/src/assets/images/interior_dining_hall_1798623829952.jpg',
  hakkaNoodles: '/src/assets/images/dish_hakka_noodles_1798623829793.jpg',
} as const;

export type MenuCategory =
  | 'Starters'
  | 'Indian Main Course'
  | 'Tandoor & Breads'
  | 'Rice & Biryani'
  | 'Fast Food / Chinese'
  | 'Beverages & Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  diet: 'veg' | 'non-veg';
  featured?: boolean;
  image?: string;
  spiceNote?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Indian Main Course',
  'Tandoor & Breads',
  'Rice & Biryani',
  'Fast Food / Chinese',
  'Beverages & Desserts',
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    category: 'Starters',
    description:
      'Marinated cottage cheese cubes grilled in the tandoor with capsicum, onion, and house spices.',
    price: 240,
    diet: 'veg',
    featured: true,
    image: RESTAURANT_IMAGES.paneerTikka,
    spiceNote: 'Medium spiced · Mint chutney',
  },
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka',
    category: 'Starters',
    description:
      'Boneless chicken pieces marinated overnight in yogurt and Kashmiri chili, roasted over charcoal.',
    price: 290,
    diet: 'non-veg',
    spiceNote: 'Char-grilled · Served hot',
  },
  {
    id: 'veg-crispy-corn',
    name: 'Crispy Chilli Baby Corn',
    category: 'Starters',
    description:
      'Golden-fried baby corn tossed with crushed garlic, green chilies, and tangy spring onion glaze.',
    price: 210,
    diet: 'veg',
    spiceNote: 'Crunchy starter · Sharing plate',
  },
  {
    id: 'chicken-lollipop',
    name: 'Chicken Lollipop (6 pcs)',
    category: 'Starters',
    description:
      'Crisp spiced chicken drumettes served alongside house Schezwan dipping sauce.',
    price: 270,
    diet: 'non-veg',
    spiceNote: 'Mild to fiery dip',
  },

  // Indian Main Course
  {
    id: 'butter-chicken',
    name: 'Butter Chicken (Murgh Makhani)',
    category: 'Indian Main Course',
    description:
      'Tender tandoori chicken simmered in a silky tomato, butter, and cashew gravy finished with cream.',
    price: 340,
    diet: 'non-veg',
    featured: true,
    image: RESTAURANT_IMAGES.butterChicken,
    spiceNote: 'House signature · Mild & rich',
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    category: 'Indian Main Course',
    description:
      'Soft paneer cubes folded into a rich, lightly sweet tomato-cashew masala with fresh coriander.',
    price: 260,
    diet: 'veg',
    featured: true,
    image: RESTAURANT_IMAGES.heroFeast,
    spiceNote: 'Family favorite · Creamy',
  },
  {
    id: 'kadhai-paneer',
    name: 'Kadhai Paneer',
    category: 'Indian Main Course',
    description:
      'Cottage cheese cooked with roasted coriander seeds, bell peppers, and chunky onion-tomato gravy.',
    price: 250,
    diet: 'veg',
    spiceNote: 'Medium spiced · Bold masala',
  },
  {
    id: 'dal-tadka',
    name: 'Dal Tadka (Yellow Lentils)',
    category: 'Indian Main Course',
    description:
      'Slow-simmered toor and moong lentils tempered with desi ghee, cumin, garlic, and red chili.',
    price: 160,
    diet: 'veg',
    spiceNote: 'Homestyle comfort',
  },
  {
    id: 'chicken-curry-home',
    name: 'Chicken Curry (Homestyle)',
    category: 'Indian Main Course',
    description:
      'Bone-in chicken cooked slowly with whole spices, caramelized onions, ginger, and fresh herbs.',
    price: 300,
    diet: 'non-veg',
    spiceNote: 'Traditional Jharkhand-style',
  },
  {
    id: 'mutton-handi',
    name: 'Mutton Handi Masala',
    category: 'Indian Main Course',
    description:
      'Slow-braised goat cuts in a thick aromatic gravy of roasted onions, garlic, and whole garam masala.',
    price: 440,
    diet: 'non-veg',
    spiceNote: 'Rich · Slow cooked',
  },

  // Tandoor & Breads
  {
    id: 'garlic-naan',
    name: 'Butter Garlic Naan',
    category: 'Tandoor & Breads',
    description:
      'Leavened clay-oven flatbread topped with toasted minced garlic, butter, and chopped coriander.',
    price: 65,
    diet: 'veg',
    spiceNote: 'Fresh from the tandoor',
  },
  {
    id: 'butter-naan',
    name: 'Butter Naan',
    category: 'Tandoor & Breads',
    description: 'Soft, lightly blistered flatbread brushed generously with melted butter.',
    price: 50,
    diet: 'veg',
  },
  {
    id: 'tandoori-roti',
    name: 'Tandoori Roti (Plain / Butter)',
    category: 'Tandoor & Breads',
    description: 'Whole wheat flatbread baked crisp inside our charcoal clay oven.',
    price: 25,
    diet: 'veg',
  },
  {
    id: 'lachha-paratha',
    name: 'Lachha Paratha',
    category: 'Tandoor & Breads',
    description: 'Multi-layered flaky whole wheat bread roasted with ghee until golden.',
    price: 55,
    diet: 'veg',
  },

  // Rice & Biryani
  {
    id: 'chicken-dum-biryani',
    name: 'Chicken Dum Biryani',
    category: 'Rice & Biryani',
    description:
      'Fragrant aged basmati rice layered with spiced chicken, saffron, mint, and caramelized onions, served with raita.',
    price: 280,
    diet: 'non-veg',
    featured: true,
    image: RESTAURANT_IMAGES.chickenBiryani,
    spiceNote: 'Served in handi · With raita',
  },
  {
    id: 'veg-dum-biryani',
    name: 'Subz Dum Biryani',
    category: 'Rice & Biryani',
    description:
      'Seasonal vegetables and paneer layered with aromatic basmati rice, saffron, and fried onions.',
    price: 220,
    diet: 'veg',
    spiceNote: 'Aromatic · With raita',
  },
  {
    id: 'jeera-rice',
    name: 'Jeera Rice',
    category: 'Rice & Biryani',
    description: 'Steamed long-grain basmati tossed with roasted cumin seeds and fresh coriander.',
    price: 140,
    diet: 'veg',
  },
  {
    id: 'mutton-biryani',
    name: 'Mutton Biryani',
    category: 'Rice & Biryani',
    description:
      'Slow-cooked tender mutton sealed with fragrant basmati rice, rose water, and whole spices.',
    price: 380,
    diet: 'non-veg',
    spiceNote: 'Weekend special · With raita',
  },

  // Fast Food / Chinese
  {
    id: 'veg-hakka-noodles',
    name: 'Veg Hakka Noodles & Chilli Paneer',
    category: 'Fast Food / Chinese',
    description:
      'Wok-tossed noodles with crisp bell peppers, cabbage, and spring onions served with glazed chilli paneer.',
    price: 220,
    diet: 'veg',
    featured: true,
    image: RESTAURANT_IMAGES.hakkaNoodles,
    spiceNote: 'Wok-tossed combo',
  },
  {
    id: 'chicken-chowmein',
    name: 'Chicken Chowmein',
    category: 'Fast Food / Chinese',
    description:
      'High-flame stir-fried noodles with shredded chicken, vegetables, soy sauce, and cracked pepper.',
    price: 200,
    diet: 'non-veg',
  },
  {
    id: 'veg-manchurian',
    name: 'Veg Manchurian (Dry / Gravy)',
    category: 'Fast Food / Chinese',
    description:
      'Crispy vegetable dumplings tossed in a savory garlic, ginger, and dark soy sauce.',
    price: 190,
    diet: 'veg',
  },
  {
    id: 'chilli-chicken',
    name: 'Chilli Chicken (Dry / Gravy)',
    category: 'Fast Food / Chinese',
    description:
      'Boneless chicken bites stir-fried with green chilies, capsicum, onions, and tangy Indo-Chinese sauce.',
    price: 260,
    diet: 'non-veg',
    spiceNote: 'Customer favorite',
  },

  // Beverages & Desserts
  {
    id: 'masala-chai',
    name: 'Kulhad Masala Chai',
    category: 'Beverages & Desserts',
    description: 'Strong Assam tea brewed with crushed cardamom, ginger, and fresh milk.',
    price: 30,
    diet: 'veg',
    spiceNote: 'Available all day from 9 AM',
  },
  {
    id: 'fresh-lime-soda',
    name: 'Fresh Lime Soda (Sweet / Salted)',
    category: 'Beverages & Desserts',
    description: 'Chilled sparkling refresher with freshly squeezed lime and roasted cumin option.',
    price: 60,
    diet: 'veg',
  },
  {
    id: 'sweet-lassi',
    name: 'Punjabi Sweet Lassi',
    category: 'Beverages & Desserts',
    description: 'Thick churned yogurt drink topped with chilled malai and a hint of cardamom.',
    price: 80,
    diet: 'veg',
  },
  {
    id: 'gulab-jamun',
    name: 'Hot Gulab Jamun (2 pcs)',
    category: 'Beverages & Desserts',
    description: 'Soft golden milk-solid dumplings soaked in warm cardamom-saffron sugar syrup.',
    price: 70,
    diet: 'veg',
    spiceNote: 'Served warm',
  },
];

export type GalleryCategory =
  | 'Interior & Seating'
  | 'Food & Dishes'
  | 'Exterior & Parking'
  | 'Family Events';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Interior & Seating',
  'Food & Dishes',
  'Exterior & Parking',
  'Family Events',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  image?: string;
  aspect?: 'wide' | 'tall' | 'standard';
  isPlaceholder?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-dining-hall',
    title: 'Main Family Dining Hall',
    category: 'Interior & Seating',
    caption: 'Comfortable booth and table seating suited for small dinners and large family gatherings.',
    image: RESTAURANT_IMAGES.diningHall,
    aspect: 'wide',
  },
  {
    id: 'gal-spread',
    title: 'Sunday Family Feast',
    category: 'Food & Dishes',
    caption: 'Fresh butter chicken, paneer butter masala, saffron biryani, and charred garlic naan served together.',
    image: RESTAURANT_IMAGES.heroFeast,
    aspect: 'wide',
  },
  {
    id: 'gal-biryani',
    title: 'Handi Chicken Dum Biryani',
    category: 'Food & Dishes',
    caption: 'Long-grain basmati rice layered with aromatic spices, fried onions, and cool cucumber raita.',
    image: RESTAURANT_IMAGES.chickenBiryani,
    aspect: 'standard',
  },
  {
    id: 'gal-paneer-tikka',
    title: 'Smoky Tandoori Paneer Tikka',
    category: 'Food & Dishes',
    caption: 'Charcoal-roasted paneer skewers plated with mint chutney and pickled onions.',
    image: RESTAURANT_IMAGES.paneerTikka,
    aspect: 'standard',
  },
  {
    id: 'gal-butter-chicken',
    title: 'Signature Butter Chicken',
    category: 'Food & Dishes',
    caption: 'Creamy tomato-butter gravy prepared fresh alongside blistered tandoori garlic naan.',
    image: RESTAURANT_IMAGES.butterChicken,
    aspect: 'standard',
  },
  {
    id: 'gal-chinese',
    title: 'Indo-Chinese Favorites',
    category: 'Food & Dishes',
    caption: 'Wok-tossed Veg Hakka noodles paired with glazed chilli paneer.',
    image: RESTAURANT_IMAGES.hakkaNoodles,
    aspect: 'standard',
  },
  {
    id: 'gal-exterior-parking',
    title: 'Dumari Road Frontage & Parking',
    category: 'Exterior & Parking',
    caption: 'Photo placeholder — Replace with your latest storefront and roadside parking photograph near Block Office, Chirki.',
    isPlaceholder: true,
    aspect: 'standard',
  },
  {
    id: 'gal-family-events',
    title: 'Birthday & Family Celebrations',
    category: 'Family Events',
    caption: 'Photo placeholder — Add photos of group dinners, birthday tables, and festive gatherings hosted at S K Family Restaurant.',
    isPlaceholder: true,
    aspect: 'standard',
  },
  {
    id: 'gal-private-seating',
    title: 'Group Seating Arrangement',
    category: 'Interior & Seating',
    caption: 'Photo placeholder — Add additional photos of your extended family tables and daytime seating area.',
    isPlaceholder: true,
    aspect: 'standard',
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  dateLabel: string;
  text: string;
  visitType: string;
}

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Sample Guest — Rajesh K.',
    rating: 5,
    dateLabel: 'Editable placeholder',
    visitType: 'Family dinner',
    text: 'Clean seating and tasty North Indian curries right on Dumari Road. Our family ordered Paneer Butter Masala, garlic naan, and biryani — everything arrived hot and fresh.',
  },
  {
    id: 'rev-2',
    author: 'Sample Guest — Sunita M.',
    rating: 4,
    dateLabel: 'Editable placeholder',
    visitType: 'Afternoon lunch',
    text: 'Convenient stop near the Chirki Block Office with polite staff and quick service. Prices are very reasonable for families.',
  },
  {
    id: 'rev-3',
    author: 'Sample Guest — Amit V.',
    rating: 4,
    dateLabel: 'Editable placeholder',
    visitType: 'Friends & takeaway',
    text: 'Good portion sizes on the Chicken Dum Biryani and Chilli Paneer. Nice peaceful spot in the evening for a relaxed meal.',
  },
  {
    id: 'rev-4',
    author: 'Sample Guest — Neha S.',
    rating: 4,
    dateLabel: 'Editable placeholder',
    visitType: 'Weekend visit',
    text: 'Comfortable space for parents and kids alike. Loved the tandoori starters and hot kulhad chai at the end of our meal.',
  },
];

export const OWNER_INFO = {
  namePlaceholder: '[Owner Name Placeholder]',
  roleLabel: 'Founder & Proprietor · S K Family Restaurant',
  shortWelcome:
    'Welcome to S K Family Restaurant. Every dish served at our tables on Dumari Road is cooked fresh to order for families, travelers, and neighbors across Chirki and Giridih.',
  storyParagraphs: [
    'Founded with a simple goal — to give families around Chirki and Dumari Road a clean, comfortable, and dependable place to enjoy hearty home-style meals — S K Family Restaurant welcomes guests seven days a week from 9:00 AM to 10:00 PM.',
    'Conveniently located near the Block Office, we focus on familiar North Indian classics, slow-cooked biryanis, fresh tandoor breads, and Indo-Chinese favorites prepared with balanced spices and consistent hygiene.',
    'Edit this section with the owner’s personal story, founding year, and favorite family recipes.',
  ],
};
