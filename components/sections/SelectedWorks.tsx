'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { selectedWorks } from '@/lib/gallery-data';

export default function SelectedWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Horizontal scroll driven by vertical scroll progress
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Map vertical scroll 0→1 to horizontal shift
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-38%']);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 md:py-40 overflow-hidden"
      style={{ background: 'var(--color-ink)' }}
    >
      {/* Header */}
      <div className="container-wide mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.p
              className="label-overline mb-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Ausgewählte Werke
            </motion.p>
            <motion.h2
              className="font-serif font-normal"
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 4rem)',
                color: 'var(--color-cream)',
              }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
            >
              Momente, die{' '}
              <em style={{ color: 'var(--color-gold)' }}>bleiben</em>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <Link href="/work" className="btn-ghost">
              Alle Arbeiten
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div className="overflow-hidden pl-[max(1.5rem,calc((100vw-1680px)/2+1.5rem))] md:pl-[max(3rem,calc((100vw-1680px)/2+3rem))]">
        <motion.div
          ref={trackRef}
          className="flex gap-4 md:gap-6"
          style={{ x }}
        >
          {selectedWorks.map((work, i) => (
            <WorkCard key={i} work={work} index={i} />
          ))}
        </motion.div>
      </div>

      {/* Drag hint */}
      <motion.p
        className="text-center mt-10 text-xs tracking-widest uppercase"
        style={{ color: 'var(--color-stone)', letterSpacing: '0.18em' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        ← Scroll →
      </motion.p>
    </section>
  );
}

interface Work {
  src: string;
  width: number;
  height: number;
  alt: string;
  category: string;
  categorySlug: string;
}

function WorkCard({ work, index }: { work: Work; index: number }) {
  const isPortrait = work.height > work.width;

  return (
    <motion.div
      className="relative shrink-0 overflow-hidden group"
      style={{
        width: isPortrait ? 'min(260px, 36vw)' : 'min(380px, 50vw)',
        height: isPortrait ? 'min(370px, 50vw)' : 'min(260px, 35vw)',
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ scale: 1.02 }}
    >
      <Link href={`/work/${work.categorySlug}`} aria-label={`${work.category} — ${work.alt}`}>
        <Image
          src={work.src}
          alt={work.alt}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          quality={80}
        />

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{
            background: 'linear-gradient(to top, rgba(10,10,10,0.85) 0%, transparent 60%)',
          }}
        >
          <p
            className="text-xs tracking-widest uppercase mb-1"
            style={{ color: 'var(--color-gold)', letterSpacing: '0.18em' }}
          >
            {work.category}
          </p>
          <p className="text-sm font-light" style={{ color: 'var(--color-cream)' }}>
            {work.alt}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
