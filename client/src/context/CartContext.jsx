import React, { createContext, useState, useEffect, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // In a real app, API_URL would be in env vars
  const API_URL = 'http://localhost:5000/api';

  const fetchCart = async () => {
    try {
      // Assuming credentials (cookies) are sent to maintain session
      const res = await fetch(`${API_URL}/cart`);
      if (res.ok) {
        const data = await res.json();
        setCartItems(data);
      }
    } catch (error) {
      console.error("Failed to fetch cart", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (productId, quantity = 1) => {
    try {
      const res = await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity })
      });
      if (res.ok) {
        const updatedCart = await res.json();
        setCartItems(updatedCart);
        setIsCartOpen(true);
      }
    } catch (error) {
      console.error("Failed to add to cart", error);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const res = await fetch(`${API_URL}/cart/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity })
      });
      if (res.ok) {
        const updatedCart = await res.json();
        setCartItems(updatedCart);
      }
    } catch (error) {
      console.error("Failed to update quantity", error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const res = await fetch(`${API_URL}/cart/${productId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        const updatedCart = await res.json();
        setCartItems(updatedCart);
      }
    } catch (error) {
      console.error("Failed to remove from cart", error);
    }
  };

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      isLoading,
      isCartOpen,
      toggleCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};
