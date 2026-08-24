'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import DeviceArt from './DeviceArt';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-8 md:pt-4 pb-20 md:pb-28">
      <div className="container-kus grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
        <div className="order-2 lg:order-1">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm text-kus-accent font-medium tracking-wide mb-5"
          >
            Apple-техніка з чесним походженням
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="font-display text-balance text-[13vw] leading-[0.95] sm:text-6xl md:text-7xl xl:text-[5.5rem] tracking-tightest"
          >
            Техніка,
            <br />
            яку хочеться
            <br />
            забрати.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-kus-mist text-lg mt-7 max-w-md"
          >
            Нові та перевірені гаджети Apple. Обирай свій пристрій без зайвого шуму.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="flex flex-wrap gap-3 mt-9"
          >
            <Link
              href="/catalog"
              className="group inline-flex items-center gap-2 bg-kus-white text-kus-black font-medium px-6 py-3.5 bite-btn hover:bg-kus-accent transition-colors focus-ring"
            >
              Переглянути каталог
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/catalog?filter=used"
              className="inline-flex items-center gap-2 border border-kus-border px-6 py-3.5 rounded-full hover:border-kus-mist transition-colors focus-ring"
            >
              Вживані гаджети
            </Link>
          </motion.div>
        </div>

        <div className="order-1 lg:order-2 relative aspect-square lg:aspect-[4/5] max-h-[420px] sm:max-h-[480px] lg:max-h-[640px] mx-auto">
          <motion.div
            style={{ y, scale, rotate, opacity }}
            className="absolute inset-0 animate-float-slow"
          >
            <DeviceArt art={{ kind: 'phone', tone: 'titanium' }} className="bite-corner" accent />
          </motion.div>
          <div className="absolute -inset-x-10 -bottom-10 h-32 bg-gradient-to-t from-kus-black to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
