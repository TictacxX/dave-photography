'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { categories } from '@/lib/gallery-data';

export default function Categories() {
  return (
    <section
      className="relative py-28 md:py-40"
      style={{ background: 'var(--color-ink-soft)' }}
    >
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <motion.p
            className="label-overline mb-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Portfolio
          </motion.p>
          <motion.h2
            className="font-serif font-normal"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', color: 'var(--color-cream)' }}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            Bereiche meiner{' '}
            <em style={{ color: 'var(--color-gold)' }}>Arbeit</em>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {categories.map((cat, i) => (
            <CategoryTile key={cat.slug} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

type Category = (typeof categories)[number];

function CategoryTile({ category, index }: { category: Category; index: number }) {
  // Alternate tile heights for visual rhythm
  const tall = index === 0 || index === 3;

  return (
    <motion.div
      className="relative overflow-hidden group"
      style={{ aspectRatio: tall ? '3/4' : '4/3' }}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        delay: (index % 3) * 0.1,
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <Link
        href={`/work/${category.slug}`}
        aria-label={`Kategorie: ${category.title}`}
        className="block w-full h-full"
      >
        {/* Background image */}
        <Image
          src={category.heroImage}
          alt={category.heroImageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          quality={75}
        />

        {/* Base overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{ background: 'rgba(10, 10, 10, 0.35)' }}
        />

        {/* Hover overlay gradient */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              'linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.2) 60%, transparent 100%)',
          }}
        />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
          {/* Top: number */}
          <p
            className="font-serif text-5xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
            style={{ color: 'var(--color-cream)', lineHeight: 1 }}
          >
            {String(index + 1).padStart(2, '0')}
          </p>

          {/* Bottom: category info */}
          <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <p
              className="label-overline mb-2 opacity-70 group-hover:opacity-100 transition-opacity duration-500"
            >
              {category.titleShort}
            </p>
            <h3
              className="font-serif text-2xl md:text-3xl font-normal"
              style={{ color: 'var(--color-cream)' }}
            >
              {category.title}
            </h3>

            {/* Hover-only details */}
            <div className="overflow-hidden">
              <motion.div
                className="flex items-center gap-4 mt-3"
                initial={false}
              >
                <p
                  className="text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"
                  style={{ color: 'var(--color-sand)', letterSpacing: '0.15em' }}
                >
                  {category.photos.length} Bilder · {category.year}
                </p>
                <span
                  className="text-xs opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150 translate-x-[-10px] group-hover:translate-x-0"
                  style={{ color: 'var(--color-gold)' }}
                >
                  Ansehen →
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
