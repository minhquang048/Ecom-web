/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: 'clothing' | 'outfits' | 'accessories';
  categoryVietnamese: string;
  price: number;
  originalPrice?: number;
  shortDescription: string;
  longDescription: string;
  image: string;
  secondaryImages: string[];
  stars: number;
  stock: number;
  isFeatured: boolean;
  sizes: string[];
  colors: { name: string; hex: string }[];
  material: string;
  instructions: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  customerInfo: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
  };
  paymentMethod: 'cod' | 'transfer' | 'ewallet';
  status: 'pending' | 'processing' | 'shipping' | 'completed' | 'cancelled';
  statusVietnamese: string;
  userId?: string;
  userEmail?: string;
}

export interface Customer {
  email: string;
  fullName: string;
  phone: string;
  address: string;
  orders: Order[];
}

export type ViewType =
  | 'home'
  | 'catalog'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'checkout-success'
  | 'account'
  | 'policy';
