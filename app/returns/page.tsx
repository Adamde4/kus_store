import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Повернення | Кусь' };

export default function ReturnsPage() {
  return (
    <div className="container-kus py-16 md:py-24 max-w-2xl">
      <h1 className="font-display text-4xl tracking-tightest mb-6">Повернення</h1>
      <div className="space-y-5 text-kus-mist leading-relaxed">
        <p>Ви можете повернути товар протягом 14 днів з моменту отримання, якщо він не був у використанні, зберіг товарний вигляд та повну комплектацію.</p>
        <p>Для повернення напишіть нам у Telegram або на email з номером замовлення — ми надішлємо інструкцію та адресу для відправлення.</p>
        <p>Кошти повертаються тим самим способом, яким була здійснена оплата, протягом 5 робочих днів після отримання та перевірки товару.</p>
      </div>
    </div>
  );
}
