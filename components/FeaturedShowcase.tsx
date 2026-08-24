'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ProductPhoto from './ProductPhoto';

const SPECS = [
  { label: '48MP Fusion Camera', desc: 'Деталізація навіть у складному освітленні.' },
  { label: 'Чип A19 Pro', desc: 'Найшвидша продуктивність у лінійці iPhone.' },
  { label: 'Корпус із титану', desc: 'Легкий, міцний, приємний на дотик.' },
];

export default function FeaturedShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.03, 0.92]);

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-kus-graphite overflow-hidden">
      <div className="container-kus grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div style={{ rotate, scale }} className="relative aspect-square order-2 md:order-1">
          <ProductPhoto art={{ kind: 'phone', tone: 'titanium' }} className="bite-corner" accent />
        </motion.div>

        <div className="order-1 md:order-2 space-y-10">
          <p className="text-xs tracking-[0.2em] text-kus-accent">iPhone 17 Pro</p>
          {SPECS.map((spec, i) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="border-l-2 border-kus-border pl-5"
            >
              <h3 className="font-display text-2xl md:text-3xl">{spec.label}</h3>
              <p className="text-kus-mist mt-1.5">{spec.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
