import ScrollReveal from './ScrollReveal';

const STEPS = [
  { n: '01', title: 'Прийняли', desc: 'Отримуємо пристрій та фіксуємо його первинний стан.' },
  { n: '02', title: 'Перевірили', desc: 'Діагностика корпусу, дисплея, камери та роз\'ємів.' },
  { n: '03', title: 'Протестували', desc: 'Battery Health, продуктивність, зв\'язок, датчики.' },
  { n: '04', title: 'Оцінили', desc: 'Виставляємо чесну оцінку стану від 1 до 10.' },
  { n: '05', title: 'Виставили', desc: 'Пристрій потрапляє у каталог з повним описом та гарантією.' },
];

export default function ProcessTimeline() {
  return (
    <section className="container-kus py-20 md:py-28">
      <ScrollReveal className="mb-14 max-w-xl">
        <span className="text-xs tracking-[0.2em] text-kus-accent">ПРОЦЕС</span>
        <h2 className="font-display text-3xl md:text-5xl tracking-tightest mt-3">Перевірено Кусем</h2>
      </ScrollReveal>

      <div className="relative">
        <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-kus-border" />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
          {STEPS.map((step, i) => (
            <ScrollReveal key={step.n} delay={i * 0.09}>
              <div className="relative">
                <div className="w-12 h-12 rounded-full border border-kus-border bg-kus-black flex items-center justify-center font-display text-sm relative z-10">
                  {step.n}
                </div>
                <h3 className="font-medium mt-4">{step.title}</h3>
                <p className="text-sm text-kus-mist mt-1.5">{step.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
