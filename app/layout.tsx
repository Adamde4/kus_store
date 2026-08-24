import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/cart-context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import PageTransition from '@/components/PageTransition';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Кусь — Apple техніка | Нові та перевірені гаджети',
  description:
    'Кусь — інтернет-магазин техніки Apple. Нові, вживані та відновлені iPhone, Mac, iPad, Apple Watch та AirPods з чесним описом стану та гарантією.',
  keywords: [
    'Кусь', 'Apple', 'iPhone', 'MacBook', 'iPad', 'Apple Watch', 'AirPods',
    'техніка Apple Україна', 'вживані iPhone', 'refurbished',
  ],
  openGraph: {
    title: 'Кусь — Apple техніка | Нові та перевірені гаджети',
    description: 'Техніка, яку хочеться забрати. Нові та перевірені гаджети Apple з чесним описом стану.',
    siteName: 'Кусь',
    locale: 'uk_UA',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport = {
  themeColor: '#0A0A0B',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="font-body bg-kus-black text-kus-white antialiased">
        <CartProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-kus-accent focus:text-kus-black focus:px-4 focus:py-2 focus:rounded"
          >
            Перейти до контенту
          </a>
          <Header />
          <main id="main-content">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
