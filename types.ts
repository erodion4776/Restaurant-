export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  image: string;
  popular?: boolean;
}

export enum MenuCategory {
  STARTERS = 'Starters',
  MAINS = 'Main Courses',
  SOUPS = 'Soups',
  GRILLS = 'Grills',
  SALADS = 'Salads',
  PASTA = 'Pasta',
  PIZZA = 'Pizza',
  DESSERTS = 'Desserts',
  DRINKS = 'Drinks',
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  role?: string;
}

export interface ReservationData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  requests: string;
}