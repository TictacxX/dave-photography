'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const stats = [
  { value: '500+', label: 'Shootings' },
  { value: '12', label: 'Jahre Erfahrung' },
  { value: '6', label: 'Kategorien' },
  { value: '98%', label: 'Zufriedenheit' },
];

const smoothEase = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: smoothEase },
  }),
};

export default function About() {
  return (
    <section
      id="about"
      className="relative py-28 md:py-40 overflow-hidden"
      style={{ background: 'var(--color-ink-soft)' }}
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, var(--color-gold) 0%, transparent 50%)',
        }}
      />

      <div className="container-wide">
        {/* Overline */}
        <motion.p
          className="label-overline mb-16 md:mb-20"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          Über mich
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image column */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.0, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://picsum.photos/seed/about-portrait/800/1000"
                alt="Dave — Professioneller Fotograf"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                quality={85}
              />
              {/* Warm tint overlay */}
              <div
                className="absolute inset-0"
                style={{ background: 'rgba(184, 150, 78, 0.06)' }}
              />
            </div>

            {/* Floating accent box */}
            <motion.div
              className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 glass p-6"
              initial={{ opacity: 0, x: 20, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <p
                className="font-serif text-2xl mb-1"
                style={{ color: 'var(--color-gold)' }}
              >
                Seit 2012
              </p>
              <p
                className="text-xs tracking-widest uppercase"
                style={{ color: 'var(--color-fog)', letterSpacing: '0.15em' }}
              >
                Professionelle Fotografie
              </p>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <div>
            <motion.h2
              className="font-serif font-normal mb-8"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                color: 'var(--color-cream)',
                lineHeight: 1.2,
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              Jeder Moment verdient{' '}
              <em style={{ color: 'var(--color-gold)', fontStyle: 'italic' }}>
                Ewigkeit
              </em>
            </motion.h2>

            {[
              'Ich bin Dave — Fotograf, Geschichtenerzähler und Lichtjäger. Mit meiner Kamera halte ich die flüchtigen Augenblicke fest, die das Wesen eines Menschen, einer Familie oder eines besonderen Moments ausmachen.',
              'Meine Arbeit verbindet filmische Ästhetik mit warmem, persönlichem Feeling. Jedes Shooting ist einzigartig, jedes Bild ein Zeugnis eines echten Moments.',
              'Von eleganten Hochzeiten bis hin zu kraftvollen Business-Portraits — ich bringe Ihr Licht zum Strahlen.',
            ].map((text, i) => (
              <motion.p
                key={i}
                className="mb-5 leading-relaxed"
                style={{ color: 'var(--color-sand)', fontSize: '0.9375rem' }}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
              >
                {text}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mt-10"
            >
              <Link href="/about" className="btn-gold">
                Mehr über mich
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Stats bar */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t"
          style={{ borderColor: 'rgba(255, 255, 255, 0.07)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p
                className="font-serif text-4xl md:text-5xl mb-2"
                style={{ color: 'var(--color-gold)' }}
              >
                {stat.value}
              </p>
              <p
                className="text-xs tracking-widest uppercase"
                style={{ color: 'var(--color-fog)', letterSpacing: '0.15em' }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
