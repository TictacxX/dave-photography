import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categories, getCategoryBySlug } from '@/lib/gallery-data';
import CategoryHero from '@/components/gallery/CategoryHero';
import MasonryGrid from '@/components/gallery/MasonryGrid';

// Generate static routes for all categories at build time
export async function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};

  return {
    title: cat.title,
    description: cat.description,
    openGraph: {
      title: `${cat.title} | Dave Photography`,
      description: cat.description,
      images: [{ url: cat.heroImage, width: 1920, height: 1080, alt: cat.heroImageAlt }],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);

  if (!cat) notFound();

  // JSON-LD structured data for image gallery
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: `${cat.title} — Dave Photography`,
    description: cat.description,
    image: cat.photos.map((p) => ({
      '@type': 'ImageObject',
      url: p.src,
      name: p.alt,
      width: p.width,
      height: p.height,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ background: 'var(--color-ink)', minHeight: '100vh' }}>
        <CategoryHero
          title={cat.title}
          description={cat.description}
          heroImage={cat.heroImage}
          heroImageAlt={cat.heroImageAlt}
          photoCount={cat.photos.length}
        />

        {/* Gallery grid */}
        <section className="container-wide py-16 md:py-24">
          <MasonryGrid photos={cat.photos} />
        </section>

        {/* Related categories navigation */}
        <nav
          className="border-t py-12"
          style={{ borderColor: 'rgba(255, 255, 255, 0.07)' }}
          aria-label="Andere Kategorien"
        >
          <div className="container-wide">
            <p
              className="label-overline mb-8"
            >
              Weitere Bereiche
            </p>
            <div className="flex flex-wrap gap-4">
              {categories
                .filter((c) => c.slug !== cat.slug)
                .map((c) => (
                  <a
                    key={c.slug}
                    href={`/work/${c.slug}`}
                    className="btn-ghost text-xs"
                    style={{ fontSize: '0.7rem', padding: '0.625rem 1.5rem' }}
                  >
                    {c.titleShort}
                  </a>
                ))}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
