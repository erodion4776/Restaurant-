import { MenuCategory, MenuItem, Review } from './types';

export const RESTAURANT_NAME = "Lumière Dining";
export const RESTAURANT_TAGLINE = "A Taste You’ll Always Remember";
export const CONTACT_EMAIL = "reservations@lumieredining.com";
export const CONTACT_PHONE = "+1 (555) 123-4567";

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 's1',
    name: 'Truffle Arancini',
    description: 'Crispy risotto balls infused with black truffle oil, served with garlic aioli.',
    price: '$14',
    category: MenuCategory.STARTERS,
    image: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: 's2',
    name: 'Wagyu Beef Carpaccio',
    description: 'Thinly sliced raw wagyu, parmesan shavings, capers, and truffle balsamic glaze.',
    price: '$22',
    category: MenuCategory.STARTERS,
    image: 'https://picsum.photos/400/300?random=2',
    popular: true
  },
  // Mains
  {
    id: 'm1',
    name: 'Pan-Seared Scallops',
    description: 'Jumbo scallops, cauliflower purée, crispy pancetta, and lemon butter sauce.',
    price: '$34',
    category: MenuCategory.MAINS,
    image: 'https://picsum.photos/400/300?random=3',
    popular: true
  },
  {
    id: 'm2',
    name: 'Herb-Crusted Lamb Rack',
    description: 'Served with fondant potatoes, seasonal greens, and a red wine jus.',
    price: '$42',
    category: MenuCategory.MAINS,
    image: 'https://picsum.photos/400/300?random=4'
  },
  // Grills
  {
    id: 'g1',
    name: 'Tomahawk Steak (For Two)',
    description: '40oz premium bone-in ribeye, grilled to perfection over charcoal.',
    price: '$120',
    category: MenuCategory.GRILLS,
    image: 'https://picsum.photos/400/300?random=5'
  },
  // Pasta
  {
    id: 'p1',
    name: 'Lobster Linguine',
    description: 'Fresh lobster tail, cherry tomatoes, chili, garlic, and white wine.',
    price: '$38',
    category: MenuCategory.PASTA,
    image: 'https://picsum.photos/400/300?random=6'
  },
  // Desserts
  {
    id: 'd1',
    name: 'Gold Leaf Chocolate Dome',
    description: 'Dark chocolate mousse, hazelnut praline, and warm caramel pour-over.',
    price: '$18',
    category: MenuCategory.DESSERTS,
    image: 'https://picsum.photos/400/300?random=7'
  },
  // Drinks
  {
    id: 'dr1',
    name: 'Smoked Old Fashioned',
    description: 'Bourbon, maple syrup, angostura bitters, smoked with oak chips.',
    price: '$16',
    category: MenuCategory.DRINKS,
    image: 'https://picsum.photos/400/300?random=8'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Eleanor Rigby",
    rating: 5,
    comment: "An absolute masterpiece of culinary art. The service was impeccable and the food divine.",
    role: "Food Critic"
  },
  {
    id: 2,
    name: "James Harrington",
    rating: 5,
    comment: "The atmosphere is unmatched. Perfect for our anniversary dinner. The Wagyu is a must-try.",
    role: "Verified Guest"
  },
  {
    id: 3,
    name: "Sarah Chen",
    rating: 5,
    comment: "Simply the best dining experience in the city. The wine list is extensive and perfectly curated.",
    role: "Sommelier"
  }
];

export const CHEF_BIO = "Chef Alexander Sterling brings over 20 years of Michelin-star experience from Paris and Tokyo. His philosophy marries classical French techniques with bold, modern flavors, creating dishes that are visually stunning and palate-pleasing.";
