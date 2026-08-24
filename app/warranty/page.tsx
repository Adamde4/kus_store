import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Гарантія | Кусь' };

export default function WarrantyPage() {
  return (
    <div className="container-kus py-16 md:py-24 max-w-2xl">
      <h1 className="font-display text-4xl tracking-tightest mb-6">Гарантія</h1>
      <div className="space-y-5 text-kus-mist leading-relaxed">
        <p>На всі <strong className="text-kus-white">нові</strong> пристрої діє офіційна гарантія виробника 12 місяців з дати придбання.</p>
        <p>На <strong className="text-kus-white">вживані та відновлені</strong> пристрої Кусь надає власну гарантію 6–12 місяців, яка вказана в картці кожного товару.</p>
        <p>Гарантія покриває виробничі несправності та відмову ключових компонентів. Механічні пошкодження, отримані після покупки, під гарантію не підпадають.</p>
        <p>Для звернення з гарантійним випадком напишіть у Telegram або на email — вкажіть номер замовлення та опис проблеми.</p>
      </div>
    </div>
  );
}
