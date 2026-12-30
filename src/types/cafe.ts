export type MenuCategory =
  | 'Dosa Specials'
  | 'Idli & Vada'
  | 'Uttapam'
  | 'Rice Specials'
  | 'Filter Coffee';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  image: string;
  imagePosition?: string;
  servingNote: string;
  isVeg: boolean;
  isBestSeller?: boolean;
  isSignature?: boolean;
}

export interface PromotionalOffer {
  id: string;
  label: string;
  headline: string;
  description: string;
  priceNote: string;
  ctaLabel: string;
  ctaTarget: 'menu' | 'kaapi' | 'item' | 'bestsellers';
  targetItemId?: string;
  image: string;
  theme: 'dark' | 'light';
}

export interface CafeHighlight {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface CartItem {
  itemId: string;
  quantity: number;
}

export interface GuestReview {
  id: string;
  author: string;
  location: string;
  dish: string;
  rating: number;
  comment: string;
  date: string;
}
