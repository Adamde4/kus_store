'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import { products, categories, Category, Condition } from '@/data/products';
import ProductGrid from './ProductGrid';
import { classNames } from '@/lib/format';

type SortKey = 'popular' | 'new' | 'price-asc' | 'price-desc';

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'popular', label: 'Популярні' },
  { key: 'new', label: 'Новинки' },
  { key: 'price-asc', label: 'Від дешевих' },
  { key: 'price-desc', label: 'Від дорогих' },
];

const CONDITIONS: { key: Condition; label: string }[] = [
  { key: 'NEW', label: 'Нові' },
  { key: 'USED', label: 'Б/у' },
  { key: 'REFURBISHED', label: 'Refurbished' },
];

const MAX_PRICE = Math.max(...products.map((p) => p.price));

export default function CatalogClient() {
  const searchParams = useSearchParams();
  const searchParamsKey = searchParams.toString();
  const initialCategory = searchParams.get('category') as Category | null;
  const initialFilter = searchParams.get('filter');

  const [activeCategories, setActiveCategories] = useState<Category[]>(
    initialCategory ? [initialCategory] : []
  );
  const [activeConditions, setActiveConditions] = useState<Condition[]>(
    initialFilter === 'new' ? ['NEW'] : initialFilter === 'used' ? ['USED'] : []
  );
  const [priceMax, setPriceMax] = useState(MAX_PRICE);
  const [sort, setSort] = useState<SortKey>('popular');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Re-sync filters whenever the URL's query changes — e.g. clicking
  // "Аксесуари" in the header/footer while already on /catalog. Without
  // this, the filter state was only ever read once, on first mount.
  useEffect(() => {
    const cat = searchParams.get('category') as Category | null;
    const filter = searchParams.get('filter');
    setActiveCategories(cat ? [cat] : []);
    setActiveConditions(filter === 'new' ? ['NEW'] : filter === 'used' ? ['USED'] : []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParamsKey]);

  const toggleCategory = (c: Category) =>
    setActiveCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const toggleCondition = (c: Condition) =>
    setActiveConditions((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const resetFilters = () => {
    setActiveCategories([]);
    setActiveConditions([]);
    setPriceMax(MAX_PRICE);
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (activeCategories.length && !activeCategories.includes(p.category)) return false;
      if (activeConditions.length && !activeConditions.includes(p.condition)) return false;
      if (p.price > priceMax) return false;
      return true;
    });

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'new':
        list = [...list].sort((a, b) => (b.badge === 'Новинка' ? 1 : 0) - (a.badge === 'Новинка' ? 1 : 0));
        break;
      default:
        list = [...list].sort((a, b) => b.rating * b.reviews - a.rating * a.reviews);
    }
    return list;
  }, [activeCategories, activeConditions, priceMax, sort]);

  const activeCount = activeCategories.length + activeConditions.length + (priceMax < MAX_PRICE ? 1 : 0);

  const FiltersPanel = (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm text-kus-fog uppercase tracking-wide mb-3">Категорія</h3>
        <div className="flex flex-col gap-2">
          {categories.map((c) => (
            <label key={c.id} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={activeCategories.includes(c.id)}
                onChange={() => toggleCategory(c.id)}
                className="w-4 h-4 accent-kus-accent"
              />
              <span className="text-sm text-kus-mist group-hover:text-kus-white transition-colors">
                {c.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm text-kus-fog uppercase tracking-wide mb-3">Стан</h3>
        <div className="flex flex-col gap-2">
          {CONDITIONS.map((c) => (
            <label key={c.key} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={activeConditions.includes(c.key)}
                onChange={() => toggleCondition(c.key)}
                className="w-4 h-4 accent-kus-accent"
              />
              <span className="text-sm text-kus-mist group-hover:text-kus-white transition-colors">
                {c.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm text-kus-fog uppercase tracking-wide mb-3">
          Ціна до {new Intl.NumberFormat('uk-UA').format(priceMax)} ₴
        </h3>
        <input
          type="range"
          min={1000}
          max={MAX_PRICE}
          step={500}
          value={priceMax}
          onChange={(e) => setPriceMax(Number(e.target.value))}
          className="w-full accent-kus-accent"
          aria-label="Максимальна ціна"
        />
      </div>

      {activeCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="text-sm text-kus-accent hover:underline focus-ring"
        >
          Скинути фільтри ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
      <aside className="hidden lg:block">{FiltersPanel}</aside>

      <div>
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 mb-5 sm:mb-6">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 text-xs sm:text-sm border border-kus-border rounded-full px-3 sm:px-4 py-2 focus-ring shrink-0"
          >
            <SlidersHorizontal size={13} /> Фільтри {activeCount > 0 && `(${activeCount})`}
          </button>
          <p className="text-sm text-kus-mist hidden lg:block">{filtered.length} товарів</p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="ml-auto bg-kus-surface border border-kus-border rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm focus-ring max-w-[52%] sm:max-w-none shrink-0"
            aria-label="Сортування"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-kus-mist w-full lg:hidden order-3">{filtered.length} товарів</p>
        </div>

        <ProductGrid products={filtered} />
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            aria-label="Закрити фільтри"
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-kus-graphite p-6 overflow-y-auto animate-slide-in-right">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl">Фільтри</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-full hover:bg-kus-surface focus-ring"
                aria-label="Закрити"
              >
                <X size={20} />
              </button>
            </div>
            {FiltersPanel}
          </div>
        </div>
      )}
    </div>
  );
}
