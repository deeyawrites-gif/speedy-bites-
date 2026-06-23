export interface FoodCustomization {
  momoType?: 'Steam' | 'Fry' | 'Chilli Garlic';
  spiceLevel: 'Mild' | 'Medium' | 'Extra Spicy 🔥' | 'Legendary 🌶️🌶️🌶️';
  addOns: string[];
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  rating: number;
  image: string;
  category: 'veg-momos' | 'chicken-momos' | 'chicken-starters' | 'veg-starters' | 'rolls';
  popular?: boolean;
  countInfo?: string;
}

export interface CartItem {
  cartId: string; // unique ID incorporating customizations
  menuItem: MenuItem;
  quantity: number;
  customization: FoodCustomization;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: string;
}

export interface OrderDetails {
  orderId: string;
  name: string;
  phone: string;
  address: string;
  orderType: 'delivery' | 'pickup';
  paymentMethod: 'upi' | 'cod' | 'card';
  paymentCompleted: boolean;
  instructions: string;
  total: number;
  items: CartItem[];
  timestamp: string;
}

