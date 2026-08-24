import Hero from '@/components/Hero';
import NewUsedSection from '@/components/NewUsedSection';
import SmartChoice from '@/components/SmartChoice';
import FeaturedShowcase from '@/components/FeaturedShowcase';
import Recommends from '@/components/Recommends';
import ProcessTimeline from '@/components/ProcessTimeline';
import WhyKus from '@/components/WhyKus';
import Reviews from '@/components/Reviews';
import ScrollReveal from '@/components/ScrollReveal';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      <Hero />
      <NewUsedSection />
      <SmartChoice />
      <FeaturedShowcase />
      <Recommends />
      <ProcessTimeline />
      <WhyKus />
      <Reviews />

      <section className="container-kus py-20 md:py-28">
        <ScrollReveal className="border border-kus-border rounded-3xl px-8 py-16 md:py-24 text-center relative overflow-hidden">
          <h2 className="font-display text-3xl md:text-6xl tracking-tightest max-w-2xl mx-auto text-balance">
            Готові знайти свій наступний пристрій?
          </h2>
          <Link
            href="/catalog"
            className="group inline-flex items-center gap-2 bg-kus-accent text-kus-black font-medium px-7 py-4 bite-btn mt-8 hover:brightness-110 transition-all focus-ring"
          >
            Перейти до каталогу
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>
      </section>
    </>
  );
}
