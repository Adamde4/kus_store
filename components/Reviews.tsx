import { Star } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const REVIEWS = [
  {
    name: 'Олена К.',
    city: 'Київ',
    product: 'iPhone 15 Pro (USED)',
    rating: 5,
    text: 'Купувала вживаний айфон і хвилювалась, чи не підсунуть щось биту. Все чесно: батарея була саме такою, як вказано, на корпусі невеликі сліди, про які попередили заздалегідь.',
  },
  {
    name: 'Дмитро В.',
    city: 'Львів',
    product: 'MacBook Air 13"',
    rating: 5,
    text: 'Замовив новий Air для роботи. Доставили за два дні, все запаковане, як положено. Питання по гарантії вирішили швидко в телеграмі.',
  },
  {
    name: 'Марія П.',
    city: 'Одеса',
    product: 'AirPods Pro 3',
    rating: 4,
    text: 'Товар хороший, шумозаглушення дійсно відчутне. Знизила на бал, бо доставка трохи затрималась через Нову пошту, але це не провина магазину.',
  },
  {
    name: 'Андрій С.',
    city: 'Харків',
    product: 'iPhone 16',
    rating: 5,
    text: 'Перший раз купував техніку онлайн і боявся підробки. Перевірив IMEI одразу при отриманні — все співпало з описом.',
  },
  {
    name: 'Ірина Т.',
    city: 'Дніпро',
    product: 'iPad Air 13"',
    rating: 5,
    text: 'Сподобалось, що в картці товару одразу видно всі характеристики без переходу на десять вкладок. Оформлення замовлення зайняло хвилину.',
  },
  {
    name: 'Максим Л.',
    city: 'Вінниця',
    product: 'Apple Watch Ultra 2 (USED)',
    rating: 4,
    text: 'Годинник в хорошому стані, як і описано. Один мінус — коробка була не оригінальна, але про це попередили ще до оплати.',
  },
];

export default function Reviews() {
  return (
    <section className="container-kus py-20 md:py-28">
      <ScrollReveal className="mb-12 max-w-xl">
        <h2 className="font-display text-3xl md:text-5xl tracking-tightest">Що кажуть покупці</h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {REVIEWS.map((review, i) => (
          <ScrollReveal key={review.name} delay={i * 0.06}>
            <div className="border border-kus-border rounded-2xl p-6 h-full flex flex-col">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={14}
                    className={idx < review.rating ? 'fill-kus-accent text-kus-accent' : 'text-kus-border'}
                  />
                ))}
              </div>
              <p className="text-sm text-kus-mist flex-1">{review.text}</p>
              <div className="mt-5 pt-4 border-t border-kus-border">
                <p className="text-sm font-medium">{review.name} · {review.city}</p>
                <p className="text-xs text-kus-fog mt-0.5">{review.product}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
