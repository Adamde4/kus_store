'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Product } from '@/data/products';
import { formatUAH, discountPercent } from '@/lib/format';
import { useCart } from '@/lib/cart-context';
import ProductPhoto from './ProductPhoto';

const CONDITION_LABEL: Record<Product['condition'], string> = {
  NEW: 'NEW',
  USED: 'USED',
  REFURBISHED: 'REFURBISHED',
};

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem, openDrawer, lastAddedId } = useCart();
  const [hovered, setHovered] = useState(false);
  const discount = discountPercent(product.price, product.oldPrice);
  const justAdded = lastAddedId === product.id;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      art: product.art,
      color: product.colors[0],
      storage: product.storage?.[0],
      condition: product.condition,
    });
    openDrawer();
  };

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block focus-ring animate-fade-up"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms`, opacity: 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-kus-surface transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
          <ProductPhoto art={product.art} />
        </div>

        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-wrap gap-1 sm:gap-1.5 max-w-[85%]">
          <span className="text-[9px] sm:text-[10px] tracking-wide font-semibold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full bg-kus-black/70 backdrop-blur-sm whitespace-nowrap">
            {CONDITION_LABEL[product.condition]}
          </span>
          {product.badge && (
            <span className="text-[9px] sm:text-[10px] tracking-wide font-semibold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full bg-kus-accent text-kus-black whitespace-nowrap">
              {product.badge}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-kus-white text-kus-black flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 focus-ring hover:bg-kus-accent"
          aria-label={`Додати ${product.name} у кошик`}
        >
          <Plus size={17} strokeWidth={2} className={justAdded ? 'scale-125 transition-transform' : ''} />
        </button>

        {hovered && (
          <span className="absolute bottom-3 left-3 text-[11px] px-2.5 py-1 rounded-full glass border border-kus-border">
            Швидкий перегляд
          </span>
        )}
      </div>

      <div className="mt-3.5 flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
        <div className="min-w-0">
          <h3 className="font-medium leading-snug text-sm sm:text-base line-clamp-2 sm:truncate">
            {product.name}
          </h3>
          <p className="text-xs text-kus-mist mt-0.5 truncate">
            {product.storage?.[0] ?? product.categoryLabel}
            {product.condition === 'USED' && product.conditionScore ? ` · стан ${product.conditionScore}/10` : ''}
          </p>
        </div>
        <div className="flex items-baseline gap-2 sm:flex-col sm:items-end sm:gap-0 sm:text-right shrink-0">
          <p className="font-medium text-sm sm:text-base whitespace-nowrap">{formatUAH(product.price)}</p>
          {product.oldPrice && (
            <p className="text-xs text-kus-fog line-through whitespace-nowrap">{formatUAH(product.oldPrice)}</p>
          )}
        </div>
      </div>
      {discount && (
        <p className="text-xs text-kus-accent mt-1">-{discount}% від початкової ціни</p>
      )}
    </Link>
  );
}
