import React from 'react';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </WishlistProvider>
    </CartProvider>
  );
}
