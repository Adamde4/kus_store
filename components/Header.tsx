'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { useCart } from '@/lib/cart-context';
import SearchOverlay from './SearchOverlay';
import { classNames } from '@/lib/format';

const NAV_LINKS = [
  { href: '/catalog', label: 'Каталог' },
  { href: '/catalog?filter=new', label: 'Новинки' },
  { href: '/catalog?filter=used', label: 'Б/у' },
  { href: '/catalog?category=accessories', label: 'Аксесуари' },
  { href: '/about', label: 'Про нас' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count, openDrawer } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={classNames(
          'sticky top-0 z-50 transition-all duration-500 ease-out',
          scrolled ? 'py-2 glass border-b border-kus-border' : 'py-4 bg-transparent'
        )}
      >
        <div className="container-kus flex items-center justify-between">
          <Link href="/" className="focus-ring" aria-label="Кусь — на головну">
            <Logo className={classNames('transition-all duration-500', scrolled ? 'scale-90' : 'scale-100')} />
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Основна навігація">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-kus-mist hover:text-kus-white transition-colors reveal-underline focus-ring"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-full hover:bg-kus-surface transition-colors focus-ring"
              aria-label="Пошук"
            >
              <Search size={19} strokeWidth={1.6} />
            </button>
            <Link
              href="/account"
              className="hidden md:inline-flex p-2.5 rounded-full hover:bg-kus-surface transition-colors focus-ring"
              aria-label="Акаунт"
            >
              <User size={19} strokeWidth={1.6} />
            </Link>
            <button
              type="button"
              onClick={openDrawer}
              className="relative p-2.5 rounded-full hover:bg-kus-surface transition-colors focus-ring"
              aria-label={`Кошик, товарів: ${count}`}
            >
              <ShoppingBag size={19} strokeWidth={1.6} />
              {count > 0 && (
                <span
                  key={count}
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-kus-accent text-[10px] font-semibold text-kus-black flex items-center justify-center animate-fade-up"
                >
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2.5 rounded-full hover:bg-kus-surface transition-colors focus-ring"
              aria-label="Меню"
            >
              <Menu size={20} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-kus-black lg:hidden">
          <div className="container-kus flex items-center justify-between py-4">
            <Logo />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-2.5 rounded-full hover:bg-kus-surface focus-ring"
              aria-label="Закрити меню"
            >
              <X size={22} strokeWidth={1.6} />
            </button>
          </div>
          <nav className="container-kus flex flex-col gap-1 mt-6" aria-label="Мобільна навігація">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 text-3xl font-display border-b border-kus-border focus-ring animate-fade-up"
                style={{ animationDelay: `${i * 60}ms`, opacity: 0 }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
