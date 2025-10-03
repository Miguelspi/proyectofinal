// src/context/CartContext.jsx
import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addItem = (product, quantity = 1) => {
    console.log("➕ Agregando producto al carrito:", product.nombre, "Cantidad:", quantity);
    
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        
        const updatedItems = prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        console.log("📊 Carrito actualizado (existente). Total items:", 
          updatedItems.reduce((total, item) => total + item.quantity, 0));
        return updatedItems;
      } else {
       
        const newItems = [...prevItems, { ...product, quantity }];
        console.log("📊 Carrito actualizado (nuevo). Total items:", 
          newItems.reduce((total, item) => total + item.quantity, 0));
        return newItems;
      }
    });
  };

  const removeItem = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.precio * item.quantity), 0);
  };


  const getTotalItems = () => {
    const total = cartItems.reduce((total, item) => total + item.quantity, 0);
    console.log("🔢 Calculando total items:", cartItems.map(item => `${item.nombre} x${item.quantity}`), "Total:", total);
    return total;
  };

  
  const getUniqueItemsCount = () => {
    return cartItems.length;
  };

  const value = {
    cartItems,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getCartTotal,
    getTotalItems,        
    getUniqueItemsCount   
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
}