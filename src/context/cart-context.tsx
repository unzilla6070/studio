'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { CartItem, Product, StitchingDetails } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';


interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number, stitchingDetails?: StitchingDetails) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const storedCart = localStorage.getItem('saram-cart');
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('saram-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: Product, quantity: number, stitchingDetails?: StitchingDetails) => {
    const newItem: CartItem = { product, quantity, stitchingDetails };
    // For simplicity, we add as a new item even if product is the same.
    // A real implementation might check for existing items and update quantity.
    setCartItems(prevItems => [...prevItems, newItem]);
    toast({
        title: 'Added to Cart!',
        description: `${product.name} has been added to your cart.`,
    });
  };

  const removeFromCart = (productId: string) => {
    // This is a simplified removal, assumes we want to remove all items of this product
    setCartItems(prevItems => prevItems.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCartItems([]);
  };
  
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
