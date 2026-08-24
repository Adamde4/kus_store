import Link from 'next/link';
import { products } from '@/data/products';
import { formatUAH } from '@/lib/format';
import ProductPhoto from './ProductPhoto';
import ScrollReveal from './ScrollReveal';
import { BatteryMedium, ShieldCheck, Package } from 'lucide-react';

export default function SmartChoice() {
  const used = products.filter((p) => p.condition === 'USED').slice(0, 3);

  return (
    <section className="container-kus py-20 md:py-28">
      <ScrollReveal className="mb-12 max-w-2xl">
        <span className="text-xs tracking-[0.2em] text-kus-accent">SMART CHOICE</span>
        <h2 className="font-display text-3xl md:text-5xl tracking-tightest mt-3">
          Не завжди потрібно купувати нове.
        </h2>
        <p className="text-kus-mist mt-4">
          Кожен вживаний пристрій у Кусь проходить перевірку і продається з максимально
          прозорим описом стану — без прихованих недоліків.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {used.map((product, i) => (
          <ScrollReveal key={product.id} delay={i * 0.08}>
            <Link
              href={`/product/${product.slug}`}
              className="group block border border-kus-border rounded-2xl overflow-hidden hover:border-kus-fog transition-colors focus-ring"
            >
              <div className="aspect-[4/3] relative">
                <ProductPhoto art={product.art} />
                <span className="absolute top-3 left-3 text-[10px] font-semibold px-2 py-1 rounded-full bg-kus-black/70">
                  СТАН {product.conditionScore}/10
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-medium mb-3">{product.name}</h3>
                <ul className="space-y-2 text-sm text-kus-mist">
                  <li className="flex items-center gap-2">
                    <BatteryMedium size={14} className="text-kus-accent shrink-0" />
                    Battery Health {product.batteryHealth}%
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-kus-accent shrink-0" />
                    Дисплей: {product.cosmetic?.display}
                  </li>
                  <li className="flex items-center gap-2">
                    <Package size={14} className="text-kus-accent shrink-0" />
                    {product.cosmetic?.accessories}
                  </li>
                </ul>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-kus-border">
                  <span className="text-xs text-kus-fog">Гарантія {product.warranty}</span>
                  <span className="font-medium">{formatUAH(product.price)}</span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
