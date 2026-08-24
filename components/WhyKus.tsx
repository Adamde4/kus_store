import { ShieldCheck, Eye, BadgeCheck, Truck, Headset } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const POINTS = [
  { icon: ShieldCheck, title: 'Перевірена техніка', desc: 'Кожен б/у пристрій проходить перевірку перед продажем.' },
  { icon: Eye, title: 'Чесний стан', desc: 'Показуємо Battery Health та реальний стан пристрою — без прикрас.' },
  { icon: BadgeCheck, title: 'Гарантія', desc: 'На кожен пристрій діє гарантія магазину Кусь.' },
  { icon: Truck, title: 'Швидка доставка', desc: 'Відправлення по всій Україні протягом 1–2 днів.' },
  { icon: Headset, title: 'Підтримка', desc: 'Допомагаємо обрати пристрій під ваші задачі та бюджет.' },
];

export default function WhyKus() {
  return (
    <section className="bg-kus-graphite py-20 md:py-28">
      <div className="container-kus">
        <ScrollReveal className="mb-14 max-w-xl">
          <h2 className="font-display text-3xl md:text-5xl tracking-tightest">Чому Кусь?</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {POINTS.map((point, i) => (
            <ScrollReveal key={point.title} delay={i * 0.07}>
              <point.icon size={22} className="text-kus-accent mb-4" strokeWidth={1.6} />
              <h3 className="font-medium mb-1.5">{point.title}</h3>
              <p className="text-sm text-kus-mist">{point.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
