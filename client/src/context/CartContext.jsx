/**
 * CartContext - Manages shopping cart state
 * Persists cart to localStorage, communicates with API for orders
 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { placeOrder as apiPlaceOrder } from '../services/api';

const CartContext = createContext(null);

// Load cart from localStorage
const loadCart = () => {
  try {
    const saved = localStorage.getItem('dw_cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCart);
  const [notification, setNotification] = useState(null);

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem('dw_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  /**
   * Add product to cart
   */
  const addToCart = useCallback((product, quantity = 1, weight = '250g') => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(
        item => item.productId === product.id && item.weight === weight
      );

      if (existingIndex >= 0) {
        // Update quantity of existing item
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      // Add new item
      return [...prev, {
        productId: product.id,
        name: product.name,
        price: product.onSale && product.salePrice ? product.salePrice : product.price,
        image: product.image,
        quantity,
        weight,
      }];
    });

    // Show notification
    setNotification(`${product.name} added to cart!`);
    setTimeout(() => setNotification(null), 2500);
  }, []);

  /**
   * Remove item from cart
   */
  const removeFromCart = useCallback((productId, weight) => {
    setCartItems(prev => prev.filter(
      item => !(item.productId === productId && item.weight === weight)
    ));
  }, []);

  /**
   * Update item quantity
   */
  const updateQuantity = useCallback((productId, weight, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prev => prev.map(item =>
      item.productId === productId && item.weight === weight
        ? { ...item, quantity: newQuantity }
        : item
    ));
  }, []);

  /**
   * Clear entire cart
   */
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Computed values
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  /**
   * Place order via API
   */
  const checkout = useCallback(async (customerInfo) => {
    try {
      const orderData = {
        ...customerInfo,
        items: cartItems,
        total: cartTotal,
      };
      const res = await apiPlaceOrder(orderData);
      return { success: true, orderId: res.data.id };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to place order.',
      };
    }
  }, [cartItems, cartTotal]);

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    notification,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    checkout,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;
