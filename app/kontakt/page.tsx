import type { Metadata } from 'next';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Kontakt & Buchung',
  description:
    'Anfragen für Hochzeit, Business, Familie und mehr. Schildern Sie mir Ihr Projekt — ich melde mich innerhalb von 24 Stunden.',
};

const socialPlatforms = ['Instagram', 'LinkedIn', 'Pinterest'];

export default function KontaktPage() {
  return (
    <div style={{ background: 'var(--color-ink)', minHeight: '100vh' }}>
      <div className="container-wide pt-36 md:pt-44 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Info */}
          <div>
            <p className="label-overline mb-4">Kontakt</p>
            <h1
              className="font-serif font-normal mb-8"
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)',
                color: 'var(--color-cream)',
                letterSpacing: '-0.025em',
              }}
            >
              Lassen Sie uns{' '}
              <em style={{ color: 'var(--color-gold)' }}>sprechen</em>
            </h1>
            <p
              className="text-sm leading-relaxed max-w-md mb-12"
              style={{ color: 'var(--color-sand)' }}
            >
              Schildern Sie mir Ihr Projekt oder Ihren Wunsch. Ich nehme mir Zeit,
              Ihre Anfrage sorgfältig zu lesen und melde mich innerhalb von 24 Stunden
              bei Ihnen — persönlich und auf Augenhöhe.
            </p>

            <div className="space-y-8">
              <ContactInfo
                label="Email"
                value="hallo@dave-photography.de"
                href="mailto:hallo@dave-photography.de"
              />
              <ContactInfo
                label="Telefon"
                value="+49 89 123 456 789"
                href="tel:+4989123456789"
              />
              <ContactInfo
                label="Standort"
                value="Kirchberg, Bern und in der ganzen Schweiz"
              />
              <ContactInfo label="Antwortzeit" value="Innerhalb von 24 Stunden" />
            </div>

            <div
              className="mt-14 pt-10 border-t"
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

          {/* Right: Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactInfo({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div>
      <p
        className="text-xs tracking-widest uppercase mb-1.5"
        style={{ color: 'var(--color-fog)', letterSpacing: '0.18em' }}
      >
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className="text-sm transition-colors duration-200 hover:text-[var(--color-gold)]"
          style={{ color: 'var(--color-cream)' }}
        >
          {value}
        </a>
      ) : (
        <p className="text-sm" style={{ color: 'var(--color-cream)' }}>
          {value}
        </p>
      )}
    </div>
  );
}
