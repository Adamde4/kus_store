'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { classNames } from '@/lib/format';
import ProductPhoto from './ProductPhoto';

export default function NewUsedSection() {
  const [active, setActive] = useState<'new' | 'used' | null>(null);

  return (
    <section className="container-kus py-20 md:py-28">
      <div className="mb-10 md:mb-14 max-w-2xl">
        <h2 className="font-display text-3xl md:text-5xl tracking-tightest">Новий чи перевірений?</h2>
        <p className="text-kus-mist mt-4">
          В обох випадках — це техніка Apple. Різниця лише в тому, з чим вона до вас прийшла.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-3 h-[560px] md:h-[460px]">
        <Link
          href="/catalog?filter=new"
          onMouseEnter={() => setActive('new')}
          onMouseLeave={() => setActive(null)}
          className={classNames(
            'group relative overflow-hidden rounded-2xl transition-all duration-700 ease-out focus-ring',
            active === 'used' ? 'md:flex-[0.7] opacity-70' : 'md:flex-[1.3]'
          )}
        >
          <div className="absolute inset-0">
            <ProductPhoto art={{ kind: 'phone', tone: 'silver' }} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-kus-black via-kus-black/20 to-transparent" />
          <div className="relative h-full flex flex-col justify-end p-8">
            <span className="text-xs tracking-[0.2em] text-kus-mist mb-2">01 · NEW</span>
            <h3 className="font-display text-3xl md:text-4xl mb-2">Нові гаджети</h3>
            <p className="text-kus-mist max-w-xs mb-4">
              Запечатана техніка з офіційною гарантією виробника.
            </p>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium">
              Перейти до нових <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>

        <Link
          href="/catalog?filter=used"
          onMouseEnter={() => setActive('used')}
          onMouseLeave={() => setActive(null)}
          className={classNames(
            'group relative overflow-hidden rounded-2xl transition-all duration-700 ease-out focus-ring',
            active === 'new' ? 'md:flex-[0.7] opacity-70' : 'md:flex-[1.3]'
          )}
        >
          <div className="absolute inset-0">
            <ProductPhoto art={{ kind: 'phone', tone: 'graphite' }} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-kus-black via-kus-black/20 to-transparent" />
          <div className="relative h-full flex flex-col justify-end p-8">
            <span className="text-xs tracking-[0.2em] text-kus-accent mb-2">02 · USED</span>
            <h3 className="font-display text-3xl md:text-4xl mb-2">Перевірені з історією</h3>
            <p className="text-kus-mist max-w-xs mb-4">
              Кожен пристрій — з чесним Battery Health і оцінкою стану.
            </p>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium">
              Перейти до Smart Choice <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
