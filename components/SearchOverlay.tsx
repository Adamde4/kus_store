'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { X, Search as SearchIcon } from 'lucide-react';
import { products } from '@/data/products';
import { formatUAH } from '@/lib/format';
import ProductPhoto from './ProductPhoto';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return products
      .filter((p) => {
        const haystack = [
          p.name,
          p.model,
          p.categoryLabel,
          p.condition,
          ...p.specifications.map((s) => `${s.label} ${s.value}`),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 8);
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-kus-black/97 glass animate-fade-up" style={{ animationDuration: '0.35s' }}>
      <div className="container-kus flex items-center gap-4 py-6 border-b border-kus-border">
        <SearchIcon size={22} className="text-kus-mist shrink-0" />
        <input
          autoFocus
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Пошук: iPhone 16, MacBook, AirPods Pro…"
          className="flex-1 bg-transparent text-2xl md:text-4xl font-display outline-none placeholder:text-kus-fog"
          aria-label="Пошук товарів"
        />
        <button
          type="button"
          onClick={onClose}
          className="p-2.5 rounded-full hover:bg-kus-surface transition-colors focus-ring"
          aria-label="Закрити пошук"
        >
          <X size={24} />
        </button>
      </div>

      <div className="container-kus py-8 max-h-[70vh] overflow-y-auto">
        {query.trim().length >= 2 && results.length === 0 && (
          <p className="text-kus-mist">Нічого не знайдено за запитом «{query}».</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {results.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              onClick={onClose}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-kus-surface transition-colors focus-ring"
            >
              <div className="w-16 h-16 rounded-md overflow-hidden shrink-0">
                <ProductPhoto art={product.art} />
              </div>
              <div className="min-w-0">
                <p className="font-medium truncate">{product.name}</p>
                <p className="text-sm text-kus-mist">
                  {product.categoryLabel} · {formatUAH(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
