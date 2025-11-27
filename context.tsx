
import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, User, Product } from './types';

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (cartId: string) => void;
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  currency: 'INR' | 'USD';
  isGiftAdvisorOpen: boolean;
  setIsGiftAdvisorOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Safe Cart Init
  const [cart, setCart] = useState<CartItem[]>(() => {
      try {
          const saved = localStorage.getItem('cart');
          return saved ? JSON.parse(saved) : [];
      } catch { return []; }
  });
  
  // Safe Wishlist Init
  const [wishlist, setWishlist] = useState<Product[]>(() => {
      try {
          const saved = localStorage.getItem('wishlist');
          return saved ? JSON.parse(saved) : [];
      } catch { return []; }
  });

  // Safe User Init
  const [user, setUser] = useState<User | null>(() => {
      try {
          const saved = localStorage.getItem('user');
          return saved ? JSON.parse(saved) : null;
      } catch { return null; }
  });

  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [isGiftAdvisorOpen, setIsGiftAdvisorOpen] = useState(false);

  // Persistence Effects
  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { 
      if (user) localStorage.setItem('user', JSON.stringify(user));
      else localStorage.removeItem('user');
  }, [user]);

  const addToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
        const exists = prev.find(p => p.id === product.id);
        if (exists) {
            return prev.filter(p => p.id !== product.id);
        }
        return [...prev, product];
    });
  };

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, wishlist, toggleWishlist, user, setUser, currency, isGiftAdvisorOpen, setIsGiftAdvisorOpen }}>
      {children}
    </AppContext.Provider>
  );
};
