"use client";
import { useState, useEffect } from "react";
import { CartItem, Product } from "../../types/product";

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    // Debounce writes to localStorage to avoid rapid concurrent writes
    const save = () => {
      try {
        localStorage.setItem("cart", JSON.stringify(items));
      } catch (err) {
        // Fail gracefully and log for debugging
        // Some environments or sync clients may throw on concurrent writes
        console.error('Persisting failed:', err);
      }
    };

    const timeout = setTimeout(save, 150);
    return () => clearTimeout(timeout);
  }, [items]);

  // Sync cart across browser tabs/windows
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'cart') {
        try {
          const saved = localStorage.getItem('cart');
          if (saved) setItems(JSON.parse(saved));
          else setItems([]);
        } catch (err) {
          console.error('Failed to parse cart from storage event', err);
        }
      }
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addItem = (product: Product, quantity: number = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      const maxStock =
        (product as any).stock ?? (product as any).amount ?? Infinity;

      if (existing) {
        const desired = existing.quantity + quantity;
        const finalQty = Math.min(desired, maxStock);
        if (finalQty === existing.quantity) {
          // já no máximo do estoque — opcional: você pode notificar o usuário aqui
          return prev;
        }
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: finalQty } : item,
        );
      }
      const initialQty = Math.min(quantity, maxStock);
      if (initialQty <= 0) return prev;
      return [...prev, { ...product, quantity: initialQty }];
    });
  };

  const removeItem = (productId: number) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

const updateQuantity = (productId: number, quantity: number) => {
  setItems((prev) => {
    const item = prev.find(i => i.id === productId);
    if (!item) return prev;

    // obter valor de estoque a partir do item (se o produto carregado tiver o campo)
    const maxStock = (item as any).stock ?? (item as any).amount ?? Infinity;
    const clamped = Math.max(0, Math.min(quantity, maxStock));

    if (clamped === 0) {
      return prev.filter(i => i.id !== productId);
    }

    return prev.map(i => i.id === productId ? { ...i, quantity: clamped } : i);
  });
};

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return { items, addItem, removeItem, updateQuantity, total };
}
