export type Gender = 'men' | 'women' | 'unisex';

export type FragranceFamily =
  | 'woody'
  | 'floral'
  | 'oriental'
  | 'citrus'
  | 'fresh'
  | 'gourmand'
  | 'aromatic';

export type Season = 'بهار' | 'تابستان' | 'پاییز' | 'زمستان' | 'چهار فصل';

export interface VolumeOption {
  volume: number; // in ml, e.g., 30, 50, 75, 100
  priceMultiplier: number; // e.g., 1.0 for default, 0.6 for 30ml, etc.
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  recommended: boolean;
}

export interface Product {
  id: string;
  slug: string;
  persianName: string;
  englishName: string;
  brand: string;
  brandPersian: string;
  price: number; // in Toman for standard volume
  oldPrice?: number;
  discount?: number; // percentage
  stock: number;
  volume: number; // default volume in ml
  availableVolumes: number[]; // e.g. [30, 50, 100]
  gender: Gender;
  fragranceFamily: FragranceFamily;
  fragranceFamilyPersian: string;
  topNotes: string[];
  middleNotes: string[];
  baseNotes: string[];
  longevity: string; // e.g., "بسیار طولانی (بیش از ۱۲ ساعت)"
  projection: string; // e.g., "قوی و گیرا"
  season: Season[];
  bestTime: 'روز' | 'شب' | 'روز و شب';
  description: string;
  shortDescription: string;
  rating: number;
  reviewCount: number;
  images: string[];
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  category: string;
  categoryPersian: string;
  tags: string[];
  concentration: 'ادو پرفیوم' | 'اکستریت د پرفیوم' | 'پرفیوم' | 'ادو توالت' | 'پرفیوم خالص';
  originCountry: string;
}

export interface CartItem {
  product: Product;
  selectedVolume: number;
  unitPrice: number;
  quantity: number;
}

export interface CategoryItem {
  id: string;
  slug: string;
  persianTitle: string;
  englishTitle: string;
  description: string;
  iconName?: string;
  image: string;
  filterKey: 'category' | 'gender' | 'fragranceFamily';
  filterValue: string;
  productCount: number;
}

export interface FilterState {
  search: string;
  category: string;
  gender: string;
  brand: string;
  fragranceFamily: string;
  season: string;
  volume: string;
  priceRange: [number, number];
  inStockOnly: boolean;
  discountOnly: boolean;
  sortBy: 'newest' | 'bestselling' | 'popular' | 'price-asc' | 'price-desc' | 'discount';
}

export interface OrderCustomerInfo {
  fullName: string;
  phoneNumber: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  shippingMethod: 'express' | 'standard';
  notes?: string;
}
