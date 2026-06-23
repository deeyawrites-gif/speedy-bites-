import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem, CartItem, FoodCustomization, OrderDetails } from '../types';
import { saveOrderToSupabase, fetchOrdersFromSupabase } from '../lib/supabase';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, qty: number, customization: FoodCustomization) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  orders: OrderDetails[];
  placeOrder: (orderDetails: Omit<OrderDetails, 'orderId' | 'timestamp' | 'items' | 'total'>) => Promise<OrderDetails>;
  generateWhatsAppLink: (order: OrderDetails) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orders, setOrders] = useState<OrderDetails[]>([]);

  // Load cart and orders from localStorage and Supabase on init
  useEffect(() => {
    const savedCart = localStorage.getItem('speedybite_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart', e);
      }
    }

    // Try loading local cached orders first
    const savedOrders = localStorage.getItem('speedybite_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error('Error loading orders', e);
      }
    }

    // Fetch fresh synchronized orders from Supabase DB in the background
    const syncWithSupabase = async () => {
      const dbOrders = await fetchOrdersFromSupabase();
      if (dbOrders && dbOrders.length > 0) {
        setOrders(dbOrders);
        localStorage.setItem('speedybite_orders', JSON.stringify(dbOrders));
      }
    };
    syncWithSupabase();
  }, []);

  // Save cart to localStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('speedybite_cart', JSON.stringify(newCart));
  };

  // Save orders to localStorage
  const saveOrders = (newOrders: OrderDetails[]) => {
    setOrders(newOrders);
    localStorage.setItem('speedybite_orders', JSON.stringify(newOrders));
  };

  const addToCart = (item: MenuItem, qty: number = 1, customization: FoodCustomization) => {
    // Generate unique ID based on item and customizations
    const addOnKey = [...customization.addOns].sort().join(',');
    const cartId = `${item.id}-${customization.momoType || 'default'}-${customization.spiceLevel}-${addOnKey}`;
    
    let newCart = [...cart];
    const existingIndex = newCart.findIndex((i) => i.cartId === cartId);
    
    if (existingIndex > -1) {
      newCart[existingIndex].quantity += qty;
    } else {
      newCart.push({ cartId, menuItem: item, quantity: qty, customization });
    }
    
    saveCart(newCart);
  };

  const removeFromCart = (cartId: string) => {
    const newCart = cart.filter((i) => i.cartId !== cartId);
    saveCart(newCart);
  };

  const updateQuantity = (cartId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartId);
      return;
    }
    const newCart = cart.map((item) =>
      item.cartId === cartId ? { ...item, quantity } : item
    );
    saveCart(newCart);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.menuItem.price * item.quantity, 0);

  const placeOrder = async (orderDetails: Omit<OrderDetails, 'orderId' | 'timestamp' | 'items' | 'total'>) => {
    const orderId = 'SB-' + Math.floor(100000 + Math.random() * 900000);
    const timestamp = new Date().toLocaleString();
    
    const newOrder: OrderDetails = {
      ...orderDetails,
      orderId,
      timestamp,
      items: [...cart],
      total: cartTotal,
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    saveOrders(updatedOrders);
    
    // Save to the connected Supabase cloud database
    await saveOrderToSupabase(newOrder);
    
    return newOrder;
  };

  const generateWhatsAppLink = (order: OrderDetails) => {
    const restaurantPhone = '917827273152'; // Format country code + number
    
    let text = `*⚡ NEW ORDER FOR SPEEDY BITE ⚡*\n\n`;
    text += `*Order ID:* \`${order.orderId}\`\n`;
    text += `*Type:* ${order.orderType === 'delivery' ? '🚗 Home Delivery' : '🛍️ Self Pickup'}\n`;
    text += `*Payment:* ${order.paymentMethod.toUpperCase()} (${order.paymentCompleted ? 'Paid Online ✅' : 'Pay on Delivery/Pickup ⏳'})\n\n`;
    
    text += `*Customer Details:*\n`;
    text += `👤 Name: ${order.name}\n`;
    text += `📞 Phone: ${order.phone}\n`;
    if (order.orderType === 'delivery') {
      text += `📍 Address: ${order.address}\n`;
    }
    if (order.instructions.trim()) {
      text += `💬 Notes: ${order.instructions}\n`;
    }
    text += `\n*Order Summary:*\n`;
    
    order.items.forEach((item, index) => {
      const subtotal = item.menuItem.price * item.quantity;
      text += `${index + 1}. *${item.menuItem.name}* x ${item.quantity}\n`;
      
      const customParts = [];
      if (item.customization.momoType) {
        customParts.push(`Type: ${item.customization.momoType}`);
      }
      customParts.push(`Spice: ${item.customization.spiceLevel}`);
      if (item.customization.addOns.length > 0) {
        customParts.push(`Add-ons: ${item.customization.addOns.join(', ')}`);
      }
      text += `   _${customParts.join(' | ')}_\n`;
      text += `   Price: *₹${subtotal}*\n`;
    });
    
    text += `\n*💰 Grand Total: ₹${order.total}*`;
    text += `\n\n_Thank you for ordering directly from Speedy Bite! We are preparing your hot, fresh masterclass now._ ⚡🔥`;

    return `https://wa.me/${restaurantPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        orders,
        placeOrder,
        generateWhatsAppLink,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

