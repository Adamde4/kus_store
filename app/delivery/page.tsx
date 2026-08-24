import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Доставка | Кусь' };

export default function DeliveryPage() {
  return (
    <div className="container-kus py-16 md:py-24 max-w-2xl">
      <h1 className="font-display text-4xl tracking-tightest mb-6">Доставка</h1>
      <div className="space-y-5 text-kus-mist leading-relaxed">
        <p>Кусь відправляє замовлення по всій Україні через Нову пошту — у відділення або поштомат за вашим вибором.</p>
        <p>Замовлення, оформлені до 15:00 в будній день, зазвичай передаються перевізнику того ж дня. Термін доставки — 1–2 дні для більшості міст.</p>
        <p>Доставка безкоштовна при замовленні від 5000 ₴. У решті випадків вартість доставки — 150 ₴ і оплачується при отриманні.</p>
        <p>Номер накладної для відстеження надсилається на email та у Telegram одразу після відправлення.</p>
      </div>
    </div>
  );
}
