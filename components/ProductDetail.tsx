'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BatteryMedium,
  ShieldCheck,
  Package,
  Truck,
  CreditCard,
  Check,
} from 'lucide-react';
import { Product } from '@/data/products';
import { formatUAH, discountPercent, classNames } from '@/lib/format';
import { useCart } from '@/lib/cart-context';
import ProductPhoto from './ProductPhoto';
import ProductCard from './ProductCard';

const CONDITION_LABEL: Record<Product['condition'], string> = {
  NEW: 'Новий',
  USED: 'Вживаний',
  REFURBISHED: 'Refurbished',
};

export default function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const router = useRouter();
  const { addItem, openDrawer } = useCart();
  const [color, setColor] = useState(product.colors[0]);
  const [storage, setStorage] = useState(product.storage?.[0]);
  const [toast, setToast] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);
  const discount = discountPercent(product.price, product.oldPrice);

  const buildItem = () => ({
    productId: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    art: product.art,
    color,
    storage,
    condition: product.condition,
  });

  const handleAddToCart = () => {
    addItem(buildItem());
    setToast(true);
    window.setTimeout(() => setToast(false), 1800);
    openDrawer();
  };

  const handleBuyNow = () => {
    addItem(buildItem());
    router.push('/checkout');
  };

  return (
    <div className="container-kus py-10 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <div ref={imageRef} className="relative aspect-square rounded-3xl overflow-hidden bite-corner">
            <ProductPhoto art={product.art} accent />
          </div>
          <div className="grid grid-cols-4 gap-3 mt-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
                <ProductPhoto art={product.art} />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-kus-surface">
              {CONDITION_LABEL[product.condition]}
            </span>
            {product.badge && (
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-kus-accent text-kus-black">
                {product.badge}
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl md:text-4xl tracking-tightest">{product.name}</h1>
          <p className="text-kus-mist mt-2">{product.model}</p>

          <div className="flex items-baseline gap-3 mt-5">
            <span className="text-2xl font-medium">{formatUAH(product.price)}</span>
            {product.oldPrice && (
              <span className="text-kus-fog line-through">{formatUAH(product.oldPrice)}</span>
            )}
            {discount && <span className="text-kus-accent text-sm">-{discount}%</span>}
          </div>

          {product.colors.length > 1 && (
            <div className="mt-7">
              <p className="text-sm text-kus-fog uppercase tracking-wide mb-2.5">Колір: {color}</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={classNames(
                      'px-3.5 py-2 rounded-full text-sm border transition-colors focus-ring',
                      color === c ? 'border-kus-accent text-kus-accent' : 'border-kus-border text-kus-mist hover:text-kus-white'
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.storage && product.storage.length > 1 && (
            <div className="mt-6">
              <p className="text-sm text-kus-fog uppercase tracking-wide mb-2.5">Пам&apos;ять</p>
              <div className="flex flex-wrap gap-2">
                {product.storage.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStorage(s)}
                    className={classNames(
                      'px-3.5 py-2 rounded-full text-sm border transition-colors focus-ring',
                      storage === s ? 'border-kus-accent text-kus-accent' : 'border-kus-border text-kus-mist hover:text-kus-white'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.condition !== 'NEW' && (
            <div className="mt-7 grid grid-cols-2 gap-4 p-5 rounded-2xl bg-kus-surface">
              {product.batteryHealth && (
                <div className="flex items-start gap-2.5">
                  <BatteryMedium size={17} className="text-kus-accent mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-kus-fog">Battery Health</p>
                    <p className="text-sm font-medium">{product.batteryHealth}%</p>
                  </div>
                </div>
              )}
              {product.conditionScore && (
                <div className="flex items-start gap-2.5">
                  <ShieldCheck size={17} className="text-kus-accent mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-kus-fog">Оцінка стану</p>
                    <p className="text-sm font-medium">{product.conditionScore} / 10</p>
                  </div>
                </div>
              )}
              {product.cosmetic && (
                <>
                  <div className="flex items-start gap-2.5">
                    <Check size={17} className="text-kus-accent mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-kus-fog">Дисплей</p>
                      <p className="text-sm font-medium">{product.cosmetic.display}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Package size={17} className="text-kus-accent mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-kus-fog">Комплектація</p>
                      <p className="text-sm font-medium">{product.cosmetic.accessories}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 inline-flex items-center justify-center bg-kus-white text-kus-black font-medium py-3.5 bite-btn hover:bg-kus-accent transition-colors focus-ring"
            >
              Купити зараз
            </button>
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 inline-flex items-center justify-center border border-kus-border py-3.5 rounded-full hover:border-kus-mist transition-colors focus-ring"
            >
              Додати в кошик
            </button>
          </div>

          <div className="mt-6 space-y-2.5 text-sm text-kus-mist">
            <p className="flex items-center gap-2.5">
              <Truck size={15} className="shrink-0" /> Доставка по Україні 1–2 дні
            </p>
            <p className="flex items-center gap-2.5">
              <CreditCard size={15} className="shrink-0" /> Оплата карткою, післяплата або переказ
            </p>
            <p className="flex items-center gap-2.5">
              <ShieldCheck size={15} className="shrink-0" /> Гарантія: {product.warranty}
            </p>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-lg mb-3">Опис</h2>
            <p className="text-kus-mist leading-relaxed">{product.description}</p>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-lg mb-3">Характеристики</h2>
            <dl className="divide-y divide-kus-border border-y border-kus-border">
              {product.specifications.map((spec) => (
                <div key={spec.label} className="flex justify-between py-3 text-sm">
                  <dt className="text-kus-fog">{spec.label}</dt>
                  <dd className="text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="font-display text-2xl md:text-3xl tracking-tightest mb-8">Схожі товари</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 left-1/2 z-[90] bg-kus-white text-kus-black px-5 py-3 rounded-full text-sm font-medium flex items-center gap-2 shadow-xl"
          >
            <Check size={15} /> Додано до кошика
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
