import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api';

const CartContext = createContext(null);
const STORAGE_KEY = 'sunshine_brew_cart_v1';

const DEFAULT_CART = [];

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_CART;
    } catch {
      return DEFAULT_CART;
    }
  });
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  useEffect(() => {
    api
      .getFavorites()
      .then((res) => setFavoriteIds(res.ids || []))
      .catch(() => {});
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const addItem = (menuItem) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.id === menuItem.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + 1 };
        return copy;
      }
      return [...prev, { ...menuItem, quantity: 1 }];
    });
    showToast(`Added ${menuItem.name} to your order`);
  };

  const updateQuantity = (id, delta) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const toggleFavorite = async (id) => {
    try {
      const res = await api.toggleFavorite(id);
      setFavoriteIds((prev) =>
        res.favorited ? [...new Set([...prev, id])] : prev.filter((x) => x !== id)
      );
    } catch {
      // ignore
    }
  };

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price_inr * i.quantity, 0);
    const taxes = Math.round(subtotal * 0.05 * 100) / 100;
    const delivery = items.length === 0 ? 0 : subtotal >= 1000 ? 0 : 40;
    const total = Math.round((subtotal + taxes + delivery) * 100) / 100;
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    return { subtotal, taxes, delivery, total, count };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        totals,
        favoriteIds,
        addItem,
        updateQuantity,
        clearCart,
        toggleFavorite,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-espresso-roast text-warm-cream border border-golden-amber/40 px-5 py-3 rounded-full shadow-lg font-sans text-sm flex items-center gap-2.5">
          <span className="material-symbols-outlined text-[18px] text-golden-amber icon-fill">
            check_circle
          </span>
          <span>{toast}</span>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
