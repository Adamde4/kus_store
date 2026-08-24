import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Акаунт | Кусь' };

export default function AccountPage() {
  return (
    <div className="container-kus py-16 md:py-24 max-w-md text-center">
      <h1 className="font-display text-3xl tracking-tightest mb-4">Акаунт</h1>
      <p className="text-kus-mist">
        Особистий кабінет буде доступний найближчим часом. Слідкуйте за новинами в нашому Telegram-каналі.
      </p>
    </div>
  );
}
