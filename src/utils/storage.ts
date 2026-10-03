import { CartItem } from '../types';

const CART_STORAGE_KEY = 'nova_cart_items_v1';
const FAVORITES_STORAGE_KEY = 'nova_favorites_v1';

export function loadCartFromStorage(): CartItem[] {
  try {
    const data = localStorage.getItem(CART_STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as CartItem[];
  } catch (error) {
    console.error('Failed to load cart from localStorage:', error);
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save cart to localStorage:', error);
  }
}

export function loadFavoritesFromStorage(): string[] {
  try {
    const data = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as string[];
  } catch (error) {
    console.error('Failed to load favorites from localStorage:', error);
    return [];
  }
}

export function saveFavoritesToStorage(ids: string[]): void {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
  } catch (error) {
    console.error('Failed to save favorites to localStorage:', error);
  }
}
