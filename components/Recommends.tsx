import Link from 'next/link';
import { getProductBySlug } from '@/data/products';
import { formatUAH } from '@/lib/format';
import ProductPhoto from './ProductPhoto';
import ScrollReveal from './ScrollReveal';

const PICKS = [
  { tag: 'Для роботи', slug: 'macbook-air-13', note: 'Легкий, тихий, вистачить заряду на цілий день.' },
  { tag: 'Для фото', slug: 'iphone-17-pro', note: 'Камера, яка не пропустить жодного кадру.' },
  { tag: 'Для спорту', slug: 'watch-ultra-3', note: 'Витримає будь-яке тренування та занурення.' },
  { tag: 'Для музики', slug: 'airpods-pro-3', note: 'Найглибше шумозаглушення в лінійці.' },
];

export default function Recommends() {
  return (
    <section className="container-kus py-20 md:py-28">
      <ScrollReveal className="mb-12 max-w-xl">
        <h2 className="font-display text-3xl md:text-5xl tracking-tightest">Кусь рекомендує</h2>
        <p className="text-kus-mist mt-4">Добірка під конкретні задачі, а не просто список бестселерів.</p>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {PICKS.map((pick, i) => {
          const product = getProductBySlug(pick.slug);
          if (!product) return null;
          return (
            <ScrollReveal key={pick.slug} delay={i * 0.07}>
              <Link
                href={`/product/${product.slug}`}
                className="group block rounded-2xl overflow-hidden border border-kus-border hover:border-kus-fog transition-colors focus-ring h-full"
              >
                <div className="aspect-square relative">
                  <ProductPhoto art={product.art} />
                </div>
                <div className="p-5">
                  <span className="text-xs text-kus-accent font-medium">{pick.tag}</span>
                  <h3 className="font-medium mt-1.5">{product.name}</h3>
                  <p className="text-sm text-kus-mist mt-1.5">{pick.note}</p>
                  <p className="font-medium mt-3">{formatUAH(product.price)}</p>
                </div>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
