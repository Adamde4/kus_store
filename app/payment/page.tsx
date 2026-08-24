import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Оплата | Кусь' };

export default function PaymentPage() {
  return (
    <div className="container-kus py-16 md:py-24 max-w-2xl">
      <h1 className="font-display text-4xl tracking-tightest mb-6">Оплата</h1>
      <div className="space-y-5 text-kus-mist leading-relaxed">
        <p><strong className="text-kus-white">Післяплата</strong> — оплата кур&apos;єру Нової пошти або у відділенні при отриманні замовлення.</p>
        <p><strong className="text-kus-white">Оплата карткою</strong> — онлайн-оплата Visa/Mastercard одразу після оформлення замовлення.</p>
        <p><strong className="text-kus-white">Банківський переказ</strong> — реквізити надсилаються на вказаний email протягом кількох хвилин.</p>
        <p>Усі способи оплати однаково безпечні та не впливають на термін обробки замовлення.</p>
      </div>
    </div>
  );
}
