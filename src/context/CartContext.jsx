import React, { createContext, useContext, useEffect, useState } from 'react';
import { getStoredCart, saveStoredCart } from '../api/cartApi';
import { getProduct } from '../data/products';

const CartContext = createContext(null);
const SHIPPING_FEE = 15;

function getStock(id) {
  return getProduct(id)?.stock ?? 0;
}

// Carts saved before the stock limit existed may hold more than we have
function loadCart() {
  return getStoredCart()
    .map((i) => ({ ...i, qty: Math.min(i.qty, getStock(i.id)) }))
    .filter((i) => i.qty > 0);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    saveStoredCart(cart);
  }, [cart]);

  // Returns how many were really added, because stock can limit the amount
  function addToCart(product, quantity = 1) {
    const stock = getStock(product.id);
    const inCart = cart.find((i) => i.id === product.id)?.qty || 0;
    const added = Math.max(0, Math.min(quantity, stock - inCart));
    if (added === 0) return 0;

    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: Math.min(i.qty + added, stock) } : i));
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: added }];
    });
    return added;
  }

  function updateQty(id, delta) {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: Math.min(i.qty + delta, getStock(id)) } : i))
        .filter((i) => i.qty > 0)
    );
  }

  function removeItem(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function isAtStockLimit(id) {
    const item = cart.find((i) => i.id === id);
    return !!item && item.qty >= getStock(id);
  }

  function clearCart() {
    setCart([]);
  }

  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = cart.length ? SHIPPING_FEE : 0;
  const total = subtotal + shipping;

  const value = {
    cart,
    count,
    subtotal,
    shipping,
    total,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    isAtStockLimit,
    isDrawerOpen,
    openDrawer: () => setDrawerOpen(true),
    closeDrawer: () => setDrawerOpen(false)
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
