import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Über mich',
  description:
    'Ich bin Dave — Fotograf, Geschichtenerzähler und Lichtjäger. Seit 2012 halte ich die schönsten Momente des Lebens fest.',
};

const equipment = [
  { name: 'Sony Alpha A7 IV', detail: 'Vollformat Kamera' },
  { name: 'Canon EOS R5', detail: 'Backup Kamera' },
  { name: 'Sony 85mm f/1.4 GM', detail: 'Portrait Objektiv' },
  { name: 'Sony 35mm f/1.4 GM', detail: 'Wide Objektiv' },
  { name: 'Godox AD600 Pro', detail: 'Studio Blitz' },
];

const timeline = [
  { year: '2012', event: 'Erstes professionelles Shooting' },
  { year: '2015', event: 'Vollzeit als Hochzeitsfotograf' },
  { year: '2017', event: 'Erweiterung auf Corporate & Events' },
  { year: '2020', event: 'Studio-Eröffnung in München' },
  { year: '2023', event: 'Über 500 Shootings abgeschlossen' },
  { year: '2024', event: 'International tätig (D, AT, CH)' },
];

const socialPlatforms = ['Instagram', 'LinkedIn', 'Pinterest'];

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Dave Photographer',
    jobTitle: 'Professioneller Fotograf',
    url: 'https://dave-photography.de/about',
    address: { '@type': 'PostalAddress', addressLocality: 'München', addressCountry: 'DE' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ background: 'var(--color-ink)', minHeight: '100vh' }}>
        {/* Hero */}
        <div className="relative h-72 md:h-96 overflow-hidden">
          <Image
            src="https://picsum.photos/seed/about-hero/1920/600"
            alt="Dave Photography Atelier"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            quality={80}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.95) 100%)',
            }}
          />
          <div className="absolute inset-0 flex items-end container-wide pb-10">
            <div>
              <p className="label-overline mb-2">Über mich</p>
              <h1
                className="font-serif font-normal"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                  color: 'var(--color-cream)',
                  letterSpacing: '-0.025em',
                }}
              >
                Hinter der Kamera
              </h1>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="container-wide py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 mb-24">
            {/* Portrait */}
            <div className="relative">
              <div className="aspect-[3/4] relative overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/about-portrait2/800/1100"
                  alt="Dave — Professioneller Fotograf in München"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  quality={82}
                />
              </div>
            </div>

            {/* Bio */}
            <div className="flex flex-col justify-center">
              <h2
                className="font-serif font-normal mb-8"
                style={{
                  fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
                  color: 'var(--color-cream)',
                }}
              >
                Ich glaube an die Kraft{' '}
                <em style={{ color: 'var(--color-gold)' }}>echter Momente</em>
              </h2>

              <div className="space-y-5">
                {[
                  'Hallo, ich bin Dave. Seit über zwölf Jahren bin ich als professioneller Fotograf in Kirchberg tätig und habe dabei eine klare Überzeugung entwickelt: Die besten Bilder entstehen nicht durch aufwändige Inszenierung, sondern durch echtes Verbinden mit den Menschen vor meiner Linse.',
                  'Mein Stil ist filmisch, warm und zeitlos. Ich arbeite mit natürlichem Licht, dezenten Farbtönen und einer Bildsprache, die von der Kinematographie inspiriert ist. Jedes Shooting ist für mich ein gemeinsames Erlebnis — keine Produktion, sondern eine Geschichte, die wir zusammen erzählen.',
                  'Neben meiner Arbeit als Hochzeits- und Portraitfotograf bin ich leidenschaftlicher Reisefotograf und glaube daran, dass Fotografie die Welt ein kleines bisschen besser machen kann — indem sie uns daran erinnert, was wirklich zählt.',
                ].map((text, i) => (
                  <p
                    key={i}
                    className="leading-relaxed"
                    style={{ color: 'var(--color-sand)', fontSize: '0.9375rem' }}
                  >
                    {text}
                  </p>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/kontakt" className="btn-gold">
                  Zusammenarbeiten
                </Link>
                <Link href="/work" className="btn-ghost">
                  Portfolio ansehen
                </Link>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div
            className="border-t pt-20 mb-20"
            style={{ borderColor: 'rgba(255,255,255,0.07)' }}
          >
            <p className="label-overline mb-12">Mein Weg</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {timeline.map(({ year, event }) => (
                <div key={year} className="flex gap-5">
                  <span
                    className="font-serif text-3xl shrink-0"
                    style={{ color: 'var(--color-gold)', opacity: 0.7 }}
                  >
                    {year}
                  </span>
                  <div>
                    <div
                      className="h-px mb-3 mt-4"
                      style={{ background: 'rgba(255,255,255,0.1)', width: '100%' }}
                    />
                    <p style={{ color: 'var(--color-sand)', fontSize: '0.9rem' }}>
                      {event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment */}
          <div
            className="border-t pt-20 mb-20"
            style={{ borderColor: 'rgba(255,255,255,0.07)' }}
          >
            <p className="label-overline mb-12">Equipment</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {equipment.map(({ name, detail }) => (
                <div key={name} className="glass p-5" style={{ borderRadius: '2px' }}>
                  <p
                    className="font-medium mb-1"
                    style={{ color: 'var(--color-cream)', fontSize: '0.9rem' }}
                  >
                    {name}
                  </p>
                  <p
                    className="text-xs tracking-widest uppercase"
                    style={{ color: 'var(--color-fog)', letterSpacing: '0.12em' }}
                  >
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Social links */}
          <div
            className="border-t pt-12"
            style={{ borderColor: 'rgba(255,255,255,0.07)' }}
          >
            <p className="label-overline mb-5">Folgen Sie mir</p>
            <div className="flex gap-6">
              {socialPlatforms.map((platform) => (
                <a
                  key={platform}
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-widest uppercase transition-colors duration-200 hover:text-[var(--color-gold)]"
                  style={{ color: 'var(--color-stone)', letterSpacing: '0.15em' }}
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
