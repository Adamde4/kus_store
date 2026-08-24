import Link from 'next/link';
import { Send, Instagram, Mail, Phone } from 'lucide-react';
import Logo from './Logo';

const CATALOG_LINKS = [
  { href: '/catalog?category=iphone', label: 'iPhone' },
  { href: '/catalog?category=ipad', label: 'iPad' },
  { href: '/catalog?category=mac', label: 'Mac' },
  { href: '/catalog?category=watch', label: 'Apple Watch' },
  { href: '/catalog?category=airpods', label: 'AirPods' },
  { href: '/catalog?category=accessories', label: 'Аксесуари' },
];

const INFO_LINKS = [
  { href: '/about', label: 'Про нас' },
  { href: '/delivery', label: 'Доставка' },
  { href: '/payment', label: 'Оплата' },
  { href: '/warranty', label: 'Гарантія' },
  { href: '/returns', label: 'Повернення' },
];

export default function Footer() {
  return (
    <footer className="border-t border-kus-border mt-32">
      <div className="container-kus py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="text-sm text-kus-mist mt-4 max-w-[220px]">
            Техніка, яку хочеться забрати собі.
          </p>
        </div>

        <div>
          <h3 className="text-sm text-kus-fog uppercase tracking-wide mb-4">Каталог</h3>
          <ul className="space-y-2.5">
            {CATALOG_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-sm text-kus-mist hover:text-kus-white transition-colors focus-ring">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm text-kus-fog uppercase tracking-wide mb-4">Інформація</h3>
          <ul className="space-y-2.5">
            {INFO_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-sm text-kus-mist hover:text-kus-white transition-colors focus-ring">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm text-kus-fog uppercase tracking-wide mb-4">Контакти</h3>
          <ul className="space-y-2.5 text-sm text-kus-mist">
            <li className="flex items-center gap-2">
              <Send size={14} /> <a href="https://t.me/kus_store" className="hover:text-kus-white transition-colors focus-ring">@kus_store</a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram size={14} /> <a href="https://instagram.com/kus.store" className="hover:text-kus-white transition-colors focus-ring">kus.store</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} /> <a href="mailto:hello@kus.store" className="hover:text-kus-white transition-colors focus-ring">hello@kus.store</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} /> <a href="tel:+380441234567" className="hover:text-kus-white transition-colors focus-ring">+38 (044) 123-45-67</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="hairline" />

      <div className="container-kus py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-kus-fog">
        <p>© 2026 Кусь. Усі права захищені.</p>
        <p>Кусь не є офіційним магазином чи партнером Apple Inc.</p>
      </div>
    </footer>
  );
}
