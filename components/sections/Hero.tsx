'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax: image moves up as the user scrolls down
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[600px] max-h-[1100px] overflow-hidden flex items-center"
      aria-label="Hero"
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 scale-[1.12]"
        style={{ y: imageY }}
      >
        <Image
          src="https://picsum.photos/seed/hero-main/1920/1080"
          alt="Professionelle Fotografie — Dave Photography"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          quality={90}
        />
        {/* Multi-layer dark gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,10,10,0.25) 0%, rgba(10,10,10,0.1) 30%, rgba(10,10,10,0.5) 70%, rgba(10,10,10,0.92) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(10,10,10,0.4) 0%, transparent 50%)',
          }}
        />
      </motion.div>

      {/* Hero Content */}
      <motion.div
        className="relative z-10 container-wide"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Overline */}
        <motion.p
          className="label-overline mb-6 md:mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          Kirchberg & die ganze Schweiz
        </motion.p>

        {/* Main headline */}
        <div className="overflow-hidden mb-3">
          <motion.h1
            className="font-serif font-normal leading-none"
            style={{
              fontSize: 'clamp(3rem, 9vw, 9rem)',
              color: 'var(--color-cream)',
              letterSpacing: '-0.03em',
            }}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.55, duration: 1.0, ease: [0.19, 1, 0.22, 1] }}
          >
            Dave
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8 md:mb-12">
          <motion.h1
            className="font-serif font-normal italic leading-none"
            style={{
              fontSize: 'clamp(2.8rem, 8.5vw, 8.5rem)',
              color: 'var(--color-gold)',
              letterSpacing: '-0.03em',
            }}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 1.0, ease: [0.19, 1, 0.22, 1] }}
          >
            Photography
          </motion.h1>
        </div>

        {/* Subline + CTA */}
        <motion.div
          className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p
            className="text-sm sm:text-base max-w-xs leading-relaxed"
            style={{ color: 'var(--color-sand)', letterSpacing: '0.02em' }}
          >
            Emotional. Filmisch. Zeitlos. — Ich erzähle Ihre Geschichte in Bildern.
          </p>
          <Link href="/work" className="btn-gold shrink-0">
            Portfolio entdecken
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{ color: 'var(--color-fog)', letterSpacing: '0.2em' }}
        >
          Scroll
        </span>
        <div
          className="w-px h-12 relative overflow-hidden"
          style={{ background: 'rgba(245, 240, 232, 0.12)' }}
        >
          <motion.div
            className="absolute top-0 left-0 w-full"
            style={{ background: 'var(--color-gold)', height: '40%' }}
            animate={{ y: ['0%', '250%'] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.3 }}
          />
        </div>
      </motion.div>

      {/* Subtle vignette corners */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 60%, rgba(10, 10, 10, 0.45) 100%)',
        }}
      />
    </section>
  );
}
