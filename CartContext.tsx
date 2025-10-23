import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { cartService } from '../services/api';
import { useAuth } from './AuthContext';
import { showMessage } from 'react-native-flash-message';

interface CartItem {
  _id: string;
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  totalPrice: number;
}

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  totalPrice: number;
  isLoading: boolean;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { isLoggedIn } = useAuth();

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.totalPrice, 0);

  // Load cart when user logs in
  useEffect(() => {
    if (isLoggedIn) {
      refreshCart();
    } else {
      setItems([]);
    }
  }, [isLoggedIn]);

  const refreshCart = async (): Promise<void> => {
    if (!isLoggedIn) return;
    
    try {
      setIsLoading(true);
      const response = await cartService.getCart();
      setItems(response.items || []);
    } catch (error: any) {
      console.error('Error loading cart:', error);
      // If cart API fails, try to load from local storage
      loadLocalCart();
    } finally {
      setIsLoading(false);
    }
  };

  const loadLocalCart = async () => {
    try {
      const localCart = await AsyncStorage.getItem('cart');
      if (localCart) {
        setItems(JSON.parse(localCart));
      }
    } catch (error) {
      console.error('Error loading local cart:', error);
    }
  };

  const saveLocalCart = async (cartItems: CartItem[]) => {
    try {
      await AsyncStorage.setItem('cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error saving local cart:', error);
    }
  };

  const addToCart = async (productId: string, quantity: number = 1): Promise<void> => {
    try {
      setIsLoading(true);
      
      if (isLoggedIn) {
        const response = await cartService.addToCart(productId, quantity);
        setItems(response.items || []);
      } else {
        // Handle offline cart - you might want to show login modal instead
        showMessage({
          message: 'Giriş Gerekli',
          description: 'Sepete ürün eklemek için giriş yapmalısınız',
          type: 'info',
        });
        return;
      }
      
      showMessage({
        message: 'Ürün sepete eklendi',
        type: 'success',
      });
    } catch (error: any) {
      const message = error.response?.data?.message || 'Ürün sepete eklenemedi';
      showMessage({
        message: 'Hata',
        description: message,
        type: 'danger',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, quantity: number): Promise<void> => {
    if (quantity <= 0) {
      await removeFromCart(itemId);
      return;
    }

    try {
      setIsLoading(true);
      
      if (isLoggedIn) {
        const response = await cartService.updateCartItem(itemId, quantity);
        setItems(response.items || []);
      } else {
        // Handle offline cart
        const updatedItems = items.map(item => 
          item._id === itemId ? { ...item, quantity, totalPrice: item.price * quantity } : item
        );
        setItems(updatedItems);
        await saveLocalCart(updatedItems);
      }
    } catch (error: any) {
      const message = error.response?.data?.message || 'Miktar güncellenemedi';
      showMessage({
        message: 'Hata',
        description: message,
        type: 'danger',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async (itemId: string): Promise<void> => {
    try {
      setIsLoading(true);
      
      if (isLoggedIn) {
        const response = await cartService.removeFromCart(itemId);
        setItems(response.items || []);
      } else {
        // Handle offline cart
        const updatedItems = items.filter(item => item._id !== itemId);
        setItems(updatedItems);
        await saveLocalCart(updatedItems);
      }
      
      showMessage({
        message: 'Ürün sepetten kaldırıldı',
        type: 'info',
      });
    } catch (error: any) {
      const message = error.response?.data?.message || 'Ürün kaldırılamadı';
      showMessage({
        message: 'Hata',
        description: message,
        type: 'danger',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = async (): Promise<void> => {
    try {
      setIsLoading(true);
      
      if (isLoggedIn) {
        await cartService.clearCart();
      }
      
      setItems([]);
      await AsyncStorage.removeItem('cart');
      
      showMessage({
        message: 'Sepet temizlendi',
        type: 'info',
      });
    } catch (error: any) {
      const message = error.response?.data?.message || 'Sepet temizlenemedi';
      showMessage({
        message: 'Hata',
        description: message,
        type: 'danger',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const value: CartContextType = {
    items,
    itemCount,
    totalPrice,
    isLoading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};