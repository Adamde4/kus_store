'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import { Product } from '@/data/products';

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  art: Product['art'];
  color?: string;
  storage?: string;
  condition: Product['condition'];
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  lastAddedId: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (productId: string, color?: string, storage?: string) => void;
  updateQuantity: (productId: string, quantity: number, color?: string, storage?: string) => void;
  clearCart: () => void;
  subtotal: number;
  count: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const STORAGE_KEY = 'kus_cart_v1';

function lineKey(productId: string, color?: string, storage?: string) {
  return `${productId}__${color ?? ''}__${storage ?? ''}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage unavailable — fail silently
    }
  }, [items, hydrated]);

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setItems((prev) => {
      const key = lineKey(item.productId, item.color, item.storage);
      const existing = prev.find(
        (p) => lineKey(p.productId, p.color, p.storage) === key
      );
      if (existing) {
        return prev.map((p) =>
          lineKey(p.productId, p.color, p.storage) === key
            ? { ...p, quantity: p.quantity + quantity }
            : p
        );
      }
      return [...prev, { ...item, quantity }];
    });
    setLastAddedId(item.productId);
    window.setTimeout(() => setLastAddedId((id) => (id === item.productId ? null : id)), 1800);
  }, []);

  const removeItem = useCallback((productId: string, color?: string, storage?: string) => {
    const key = lineKey(productId, color, storage);
    setItems((prev) => prev.filter((p) => lineKey(p.productId, p.color, p.storage) !== key));
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, color?: string, storage?: string) => {
      const key = lineKey(productId, color, storage);
      setItems((prev) =>
        prev
          .map((p) =>
            lineKey(p.productId, p.color, p.storage) === key ? { ...p, quantity } : p
          )
          .filter((p) => p.quantity > 0)
      );
    },
    []
  );

  const clearCart = useCallback(() => setItems([]), []);
  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );
  const count = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const value: CartContextValue = {
    items,
    isDrawerOpen,
    lastAddedId,
    openDrawer,
    closeDrawer,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    count,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
