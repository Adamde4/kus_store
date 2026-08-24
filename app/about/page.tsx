import type { Metadata } from 'next';
import WhyKus from '@/components/WhyKus';
import ProcessTimeline from '@/components/ProcessTimeline';

export const metadata: Metadata = {
  title: 'Про нас | Кусь',
  description: 'Кусь — інтернет-магазин техніки Apple з чесним підходом до нових, вживаних та відновлених пристроїв.',
};

export default function AboutPage() {
  return (
    <div>
      <div className="container-kus py-16 md:py-24 max-w-3xl">
        <h1 className="font-display text-4xl md:text-6xl tracking-tightest text-balance">
          Ми продаємо техніку так, як хотіли б купувати самі.
        </h1>
        <p className="text-kus-mist mt-6 text-lg leading-relaxed">
          Кусь з&apos;явився з простої ідеї: купувати техніку Apple в Україні повинно бути
          зручно, зрозуміло і без страху нарватись на биту річ. Ми продаємо нові гаджети з
          офіційною гарантією та вживані — з максимально прозорим описом стану, реальним
          Battery Health і власною гарантією магазину.
        </p>
        <p className="text-kus-mist mt-4 text-lg leading-relaxed">
          Ми не приховуємо недоліки вживаних пристроїв — ми їх описуємо. Саме тому клієнти
          повертаються за наступним гаджетом.
        </p>
      </div>
      <ProcessTimeline />
      <WhyKus />
    </div>
  );
}
