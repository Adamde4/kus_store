'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { formatUAH, classNames } from '@/lib/format';
import { generateOrderNumber, saveLastOrder } from '@/lib/order';
import ProductPhoto from './ProductPhoto';

const DELIVERY_FLAT = 150;
const FREE_DELIVERY_THRESHOLD = 5000;
const PHONE_REGEX = /^\+380\d{9}$/;

type PaymentMethod = 'cod' | 'card' | 'transfer';

const PAYMENT_OPTIONS: { key: PaymentMethod; label: string; desc: string }[] = [
  { key: 'cod', label: 'Післяплата', desc: 'Оплата кур\'єру або у відділенні при отриманні' },
  { key: 'card', label: 'Оплата карткою', desc: 'Visa / Mastercard онлайн' },
  { key: 'transfer', label: 'Банківський переказ', desc: 'За реквізитами на email' },
];

interface FormState {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  warehouse: string;
}

const EMPTY_FORM: FormState = {
  firstName: '',
  lastName: '',
  phone: '+380',
  email: '',
  city: '',
  warehouse: '',
};

export default function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [payment, setPayment] = useState<PaymentMethod>('cod');
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const delivery = items.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FLAT;
  const total = subtotal + delivery;

  const setField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.firstName.trim()) next.firstName = 'Вкажіть ім\'я';
    if (!form.lastName.trim()) next.lastName = 'Вкажіть прізвище';
    if (!PHONE_REGEX.test(form.phone.trim())) next.phone = 'Формат: +380XXXXXXXXX';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Некоректний email';
    if (!form.city.trim()) next.city = 'Вкажіть місто';
    if (!form.warehouse.trim()) next.warehouse = 'Вкажіть відділення Нової пошти';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    setSubmitting(true);

    const order = {
      orderNumber: generateOrderNumber(),
      createdAt: new Date().toISOString(),
      customer: { ...form },
      paymentMethod: PAYMENT_OPTIONS.find((p) => p.key === payment)?.label ?? '',
      items: items.map((i) => ({
        name: i.name,
        color: i.color,
        storage: i.storage,
        quantity: i.quantity,
        price: i.price,
      })),
      subtotal,
      delivery,
      total,
    };

    saveLastOrder(order);
    clearCart();

    window.setTimeout(() => {
      router.push('/success');
    }, 500);
  };

  if (items.length === 0) {
    return (
      <div className="container-kus py-24 text-center">
        <p className="text-xl font-display mb-3">Кошик порожній</p>
        <p className="text-kus-mist mb-6">Додайте товари, щоб оформити замовлення.</p>
        <Link href="/catalog" className="text-kus-accent hover:underline focus-ring">
          Перейти до каталогу
        </Link>
      </div>
    );
  }

  return (
    <div className="container-kus py-10 md:py-16">
      <h1 className="font-display text-3xl md:text-4xl tracking-tightest mb-10">Оформлення замовлення</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12">
        <div className="space-y-10">
          <fieldset>
            <legend className="text-sm text-kus-fog uppercase tracking-wide mb-4">Контактні дані</legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Ім'я" error={errors.firstName}>
                <input
                  value={form.firstName}
                  onChange={(e) => setField('firstName', e.target.value)}
                  className={inputClass(!!errors.firstName)}
                  autoComplete="given-name"
                />
              </Field>
              <Field label="Прізвище" error={errors.lastName}>
                <input
                  value={form.lastName}
                  onChange={(e) => setField('lastName', e.target.value)}
                  className={inputClass(!!errors.lastName)}
                  autoComplete="family-name"
                />
              </Field>
              <Field label="Телефон" error={errors.phone} hint="+380XXXXXXXXX">
                <input
                  value={form.phone}
                  onChange={(e) => setField('phone', e.target.value)}
                  className={inputClass(!!errors.phone)}
                  autoComplete="tel"
                  inputMode="tel"
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  className={inputClass(!!errors.email)}
                  autoComplete="email"
                />
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm text-kus-fog uppercase tracking-wide mb-4">Доставка — Нова пошта</legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Місто" error={errors.city}>
                <input
                  value={form.city}
                  onChange={(e) => setField('city', e.target.value)}
                  className={inputClass(!!errors.city)}
                  autoComplete="address-level2"
                />
              </Field>
              <Field label="Відділення Нової пошти" error={errors.warehouse}>
                <input
                  value={form.warehouse}
                  onChange={(e) => setField('warehouse', e.target.value)}
                  className={inputClass(!!errors.warehouse)}
                  placeholder="Наприклад, Відділення №12"
                />
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm text-kus-fog uppercase tracking-wide mb-4">Спосіб оплати</legend>
            <div className="space-y-2.5">
              {PAYMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.key}
                  className={classNames(
                    'flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors',
                    payment === opt.key ? 'border-kus-accent bg-kus-surface' : 'border-kus-border hover:border-kus-fog'
                  )}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === opt.key}
                    onChange={() => setPayment(opt.key)}
                    className="mt-1 accent-kus-accent"
                  />
                  <div>
                    <p className="font-medium text-sm">{opt.label}</p>
                    <p className="text-xs text-kus-mist mt-0.5">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="lg:sticky lg:top-24 h-fit border border-kus-border rounded-2xl p-6">
          <h2 className="font-display text-lg mb-5">Ваше замовлення</h2>
          <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={`${item.productId}-${item.color}-${item.storage}`} className="flex gap-3">
                <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0">
                  <ProductPhoto art={item.art} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="text-xs text-kus-mist">
                    {[item.color, item.storage].filter(Boolean).join(' · ')} × {item.quantity}
                  </p>
                </div>
                <span className="text-sm shrink-0">{formatUAH(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-kus-border space-y-2">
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
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full inline-flex items-center justify-center bg-kus-accent text-kus-black font-medium py-3.5 bite-btn hover:brightness-110 transition-all focus-ring disabled:opacity-60"
          >
            {submitting ? 'Оформлюємо…' : 'Підтвердити замовлення'}
          </button>
          <p className="text-xs text-kus-fog mt-3 text-center">
            Це демонстраційний магазин — реальна оплата не виконується.
          </p>
        </div>
      </form>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return classNames(
    'w-full bg-kus-surface border rounded-lg px-4 py-3 text-sm outline-none transition-colors focus-ring',
    hasError ? 'border-kus-accent' : 'border-kus-border focus:border-kus-mist'
  );
}

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm mb-1.5 block">{label}</span>
      {children}
      {error ? (
        <span className="text-xs text-kus-accent mt-1 block">{error}</span>
      ) : hint ? (
        <span className="text-xs text-kus-fog mt-1 block">{hint}</span>
      ) : null}
    </label>
  );
}
