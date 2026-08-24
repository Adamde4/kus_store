'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { formatUAH } from '@/lib/format';
import ProductPhoto from './ProductPhoto';

const DELIVERY_FLAT = 150;
const FREE_DELIVERY_THRESHOLD = 5000;

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, subtotal, clearCart } =
    useCart();

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeDrawer]);

  if (!isDrawerOpen) return null;

  const delivery = items.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FLAT;
  const total = subtotal + delivery;

  return (
    <div className="fixed inset-0 z-[80]">
      <button
        aria-label="Закрити кошик"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeDrawer}
      />
      <aside
        className="absolute right-0 top-0 h-full w-full max-w-md bg-kus-graphite border-l border-kus-border flex flex-col animate-slide-in-right"
        role="dialog"
        aria-modal="true"
        aria-label="Кошик покупок"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-kus-border">
          <h2 className="font-display text-xl">Кошик {items.length > 0 && `(${items.length})`}</h2>
          <button
            type="button"
            onClick={closeDrawer}
            className="p-2 rounded-full hover:bg-kus-surface transition-colors focus-ring"
            aria-label="Закрити"
          >
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-kus-mist">Кошик порожній.</p>
            <Link
              href="/catalog"
              onClick={closeDrawer}
              className="text-kus-accent hover:underline focus-ring"
            >
              Перейти до каталогу
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.color}-${item.storage}`}
                  className="flex gap-4 pb-4 border-b border-kus-border last:border-none"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                    <ProductPhoto art={item.art} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-medium truncate">{item.name}</p>
                        <p className="text-xs text-kus-mist mt-0.5">
                          {[item.color, item.storage].filter(Boolean).join(' · ') || item.condition}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.color, item.storage)}
                        className="p-1.5 rounded-full hover:bg-kus-surface text-kus-fog hover:text-kus-accent transition-colors focus-ring shrink-0"
                        aria-label={`Видалити ${item.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-kus-border rounded-full">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1, item.color, item.storage)
                          }
                          className="p-1.5 hover:text-kus-accent focus-ring rounded-full"
                          aria-label="Зменшити кількість"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-6 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1, item.color, item.storage)
                          }
                          className="p-1.5 hover:text-kus-accent focus-ring rounded-full"
                          aria-label="Збільшити кількість"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="font-medium">{formatUAH(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={clearCart}
                className="self-start text-xs text-kus-fog hover:text-kus-accent transition-colors focus-ring"
              >
                Очистити кошик
              </button>
            </div>

            <div className="px-6 py-5 border-t border-kus-border space-y-2">
              <div className="flex justify-between text-sm text-kus-mist">
                <span>Товари</span>
                <span>{formatUAH(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-kus-mist">
                <span>Доставка</span>
                <span>{delivery === 0 ? 'Безкоштовно' : formatUAH(delivery)}</span>
              </div>
              <div className="flex justify-between text-lg font-display pt-2 border-t border-kus-border">
                <span>Разом</span>
                <span>{formatUAH(total)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="mt-3 w-full inline-flex items-center justify-center bg-kus-accent text-kus-black font-medium py-3.5 bite-btn hover:brightness-110 transition-all focus-ring"
              >
                Оформити замовлення
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
