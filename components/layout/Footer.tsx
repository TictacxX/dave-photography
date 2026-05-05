'use client';

import Link from 'next/link';
import { categories } from '@/lib/gallery-data';

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t"
      style={{
        background: 'var(--color-ink-soft)',
        borderColor: 'rgba(255, 255, 255, 0.06)',
      }}
    >
      {/* Top section */}
      <div className="container-wide py-20 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        {/* Brand */}
        <div>
          <p
            className="font-serif text-4xl mb-4"
            style={{ color: 'var(--color-cream)' }}
          >
            Dave<span style={{ color: 'var(--color-gold)' }}>.</span>
          </p>
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: 'var(--color-fog)' }}
          >
            Professionelle Fotografie in Kirchberg und der ganzen Schweiz.
            Emotional. Filmisch. Zeitlos.
          </p>
        </div>

        {/* Categories */}
        <div>
          <p className="label-overline mb-5">Portfolio</p>
          <ul className="space-y-2.5">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/work/${cat.slug}`}
                  className="text-sm transition-colors duration-200"
                  style={{ color: 'var(--color-fog)' }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = 'var(--color-cream)')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = 'var(--color-fog)')
                  }
                >
                  {cat.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <p className="label-overline mb-5">Kontakt</p>
          <ul className="space-y-2.5 mb-8">
            <li>
              <a
                href="mailto:hallo@dave-photography.de"
                className="text-sm transition-colors duration-200"
                style={{ color: 'var(--color-fog)' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'var(--color-gold)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'var(--color-fog)')
                }
              >
                hallo@dave-photography.de
              </a>
            </li>
            <li>
              <a
                href="tel:+4989123456789"
                className="text-sm transition-colors duration-200"
                style={{ color: 'var(--color-fog)' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'var(--color-cream)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'var(--color-fog)')
                }
              >
                +49 89 123 456 789
              </a>
            </li>
            <li>
              <span className="text-sm" style={{ color: 'var(--color-fog)' }}>
                Kirchberg, Bern und in der ganzen Schweiz
              </span>
            </li>
          </ul>

          <div className="flex gap-5">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-widest uppercase transition-colors duration-200"
                style={{ color: 'var(--color-stone)', letterSpacing: '0.12em' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'var(--color-gold)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'var(--color-stone)')
                }
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}
      >
        <div className="container-wide py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p
            className="text-xs"
            style={{ color: 'var(--color-stone)', letterSpacing: '0.06em' }}
          >
            © {year} Dave Photography. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            {['Impressum', 'Datenschutz'].map((label) => (
              <Link
                key={label}
                href={`/${label.toLowerCase()}`}
                className="text-xs transition-colors duration-200"
                style={{ color: 'var(--color-stone)', letterSpacing: '0.06em' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'var(--color-mist)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'var(--color-stone)')
                }
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
