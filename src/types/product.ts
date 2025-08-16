export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  isNew?: boolean;
  isSale?: boolean;
  description: string;
  specifications: Record<string, string>;
}

export type Category = 'electronics' | 'fashion' | 'home' | 'other';

export interface CartItem extends Product {
  quantity: number;
}