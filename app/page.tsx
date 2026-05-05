import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import SelectedWorks from '@/components/sections/SelectedWorks';
import Categories from '@/components/sections/Categories';

export const metadata: Metadata = {
  title: 'Dave Photography — Emotional. Filmisch. Zeitlos.',
  description:
    'Professionelle Fotografie in Kirchberg und der ganzen Schweiz. Hochzeit, Business, Schwangerschaft, Familie, Produkte und Events.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWorks />
      <About />
      <Categories />
    </>
  );
}
