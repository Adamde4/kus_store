import { Suspense } from 'react';
import type { Metadata } from 'next';
import CatalogClient from '@/components/CatalogClient';

export const metadata: Metadata = {
  title: 'Каталог | Кусь',
  description: 'Повний каталог техніки Apple: iPhone, iPad, Mac, Apple Watch, AirPods та аксесуари. Нові, вживані та відновлені пристрої.',
};

export default function CatalogPage() {
  return (
    <div className="container-kus py-10 md:py-16">
      <header className="mb-10">
        <h1 className="text-4xl md:text-5xl font-display tracking-tightest">Каталог</h1>
        <p className="text-kus-mist mt-3 max-w-xl">
          Кожна позиція — нова, вживана чи відновлена — проходить перевірку перед тим, як
          потрапити на вітрину Кусь.
        </p>
      </header>
      <Suspense fallback={<div className="text-kus-mist">Завантаження…</div>}>
        <CatalogClient />
      </Suspense>
    </div>
  );
}
