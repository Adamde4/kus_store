'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { OrderPayload, readLastOrder } from '@/lib/order';
import { formatUAH } from '@/lib/format';

export default function SuccessView() {
  const [order, setOrder] = useState<OrderPayload | null | undefined>(undefined);

  useEffect(() => {
    setOrder(readLastOrder());
  }, []);

  if (order === undefined) return null;

  if (!order) {
    return (
      <div className="container-kus py-24 text-center">
        <p className="text-xl font-display mb-3">Замовлення не знайдено</p>
        <p className="text-kus-mist mb-6">Схоже, ви ще не оформлювали замовлення в цій сесії.</p>
        <Link href="/catalog" className="text-kus-accent hover:underline focus-ring">
          Перейти до каталогу
        </Link>
      </div>
    );
  }

  return (
    <div className="container-kus py-16 md:py-24 max-w-2xl mx-auto text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <CheckCircle2 size={56} className="text-kus-accent mx-auto mb-6" strokeWidth={1.4} />
      </motion.div>

      <h1 className="font-display text-3xl md:text-5xl tracking-tightest">Замовлення прийнято</h1>
      <p className="text-kus-mist mt-4">Дякуємо за замовлення. Ми зв&apos;яжемось для підтвердження.</p>
      <p className="font-display text-2xl mt-6 text-kus-accent">#{order.orderNumber}</p>

      <div className="mt-10 text-left border border-kus-border rounded-2xl p-6">
        <div className="space-y-3">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-kus-mist">
                {item.name} {[item.color, item.storage].filter(Boolean).join(' · ')} × {item.quantity}
              </span>
              <span>{formatUAH(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-kus-border space-y-2">
          <div className="flex justify-between text-sm text-kus-mist">
            <span>Доставка</span>
            <span>{order.delivery === 0 ? 'Безкоштовно' : formatUAH(order.delivery)}</span>
          </div>
          <div className="flex justify-between text-sm text-kus-mist">
            <span>Спосіб оплати</span>
            <span>{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between font-display text-lg pt-2 border-t border-kus-border">
            <span>Разом</span>
            <span>{formatUAH(order.total)}</span>
          </div>
        </div>
      </div>

      <Link
        href="/catalog"
        className="inline-flex items-center justify-center bg-kus-white text-kus-black font-medium px-7 py-3.5 bite-btn hover:bg-kus-accent transition-colors focus-ring mt-10"
      >
        Повернутися до магазину
      </Link>
    </div>
  );
}
