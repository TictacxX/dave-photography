import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { categories } from '@/lib/gallery-data';

export const metadata: Metadata = {
  title: 'Work — Portfolio',
  description:
    'Alle Arbeitsbereiche: Hochzeit, Business, Schwangerschaft, Familie, Produkte und Events. Professionelle Fotografie auf höchstem Niveau.',
};

export default function WorkPage() {
  return (
    <div style={{ background: 'var(--color-ink)', minHeight: '100vh' }}>
      {/* Page header */}
      <div
        className="pt-36 md:pt-44 pb-20 container-wide border-b"
        style={{ borderColor: 'rgba(255, 255, 255, 0.07)' }}
      >
        <p className="label-overline mb-4">Portfolio</p>
        <h1
          className="font-serif font-normal"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 6rem)',
            color: 'var(--color-cream)',
            letterSpacing: '-0.025em',
          }}
        >
          Alle Arbeiten
        </h1>
        <p
          className="mt-5 max-w-xl text-sm leading-relaxed"
          style={{ color: 'var(--color-sand)' }}
        >
          Jeder Bereich meiner Arbeit hat seinen eigenen Charakter, seine eigene Stimmung
          und seine eigene Sprache. Entdecken Sie die Welt hinter dem Objektiv.
        </p>
      </div>

      {/* Category grid */}
      <div className="container-wide py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <Link
              key={cat.slug}
              href={`/work/${cat.slug}`}
              className="group relative overflow-hidden block"
              style={{ aspectRatio: i % 3 === 0 ? '3/4' : '4/3' }}
            >
              <Image
                src={cat.heroImage}
                alt={cat.heroImageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                quality={70}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.2) 55%, transparent 100%)',
                }}
              />
              <div className="absolute inset-0 p-7 flex flex-col justify-end">
                <p className="label-overline mb-2">{cat.titleShort}</p>
                <h2
                  className="font-serif text-2xl md:text-3xl font-normal mb-2"
                  style={{ color: 'var(--color-cream)' }}
                >
                  {cat.title}
                </h2>
                <p
                  className="text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ color: 'var(--color-mist)', letterSpacing: '0.12em' }}
                >
                  {cat.photos.length} Bilder · Ansehen →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
