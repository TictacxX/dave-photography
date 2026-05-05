'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';

interface CategoryHeroProps {
  title: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  photoCount: number;
}

export default function CategoryHero({
  title,
  description,
  heroImage,
  heroImageAlt,
  photoCount,
}: CategoryHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[70vh] md:h-[80vh] min-h-[500px] overflow-hidden flex items-end"
      aria-label={`Hero: ${title}`}
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0 scale-110" style={{ y: imageY }}>
        <Image
          src={heroImage}
          alt={heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          quality={85}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,10,10,0.2) 0%, rgba(10,10,10,0.7) 70%, rgba(10,10,10,0.95) 100%)',
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 container-wide pb-16 md:pb-20 w-full"
        style={{ opacity: contentOpacity }}
      >
        {/* Breadcrumb */}
        <motion.nav
          className="flex items-center gap-2 mb-6 text-xs tracking-widest uppercase"
          style={{ color: 'var(--color-fog)', letterSpacing: '0.15em' }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Link
            href="/work"
            className="transition-colors duration-200"
            style={{ color: 'var(--color-fog)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-fog)')}
          >
            Work
          </Link>
          <span>/</span>
          <span style={{ color: 'var(--color-mist)' }}>{title}</span>
        </motion.nav>

        <motion.h1
          className="font-serif font-normal mb-5"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 6rem)',
            color: 'var(--color-cream)',
            letterSpacing: '-0.025em',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
        >
          {title}
        </motion.h1>

        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
        >
          <p
            className="max-w-xl text-sm leading-relaxed"
            style={{ color: 'var(--color-sand)' }}
          >
            {description}
          </p>
          <p
            className="text-xs tracking-widest uppercase shrink-0"
            style={{ color: 'var(--color-gold)', letterSpacing: '0.18em' }}
          >
            {photoCount} Bilder
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
