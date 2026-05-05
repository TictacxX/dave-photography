import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import LenisProvider from '@/components/providers/LenisProvider';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
  weight: ['400', '500', '600', '700'],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dave-photography.de';
const photographerName = 'Dave Photographer';
const tagline = 'Emotional. Filmisch. Zeitlos.';
const location = 'Kirchberg & die ganze Schweiz';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${photographerName} — ${tagline}`,
    template: `%s | ${photographerName}`,
  },
  description: `Professionelle Fotografie in ${location}. Hochzeit, Business, Schwangerschaft, Familie, Produkte und Events — ${tagline}`,
  keywords: [
    'Fotograf Kirchberg',
    'Hochzeitsfotograf',
    'Business Portrait',
    'Familienfotograf',
    'Schwangerschaftsfotografie',
    'Produktfotografie',
    'Eventfotograf',
    photographerName,
  ],
  authors: [{ name: photographerName, url: siteUrl }],
  creator: photographerName,
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: siteUrl,
    siteName: photographerName,
    title: `${photographerName} — ${tagline}`,
    description: `Professionelle Fotografie in ${location}. Emotional, filmisch und zeitlos.`,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${photographerName} — Portfolio`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${photographerName} — ${tagline}`,
    description: `Professionelle Fotografie in ${location}.`,
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="de"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body>
        <LenisProvider>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
