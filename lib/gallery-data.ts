// Replace picsum.photos URLs with real client images before deployment.
// Each seed string produces a consistent placeholder image.
import type { GalleryCategory, SelectedWork } from './types';

export const categories: GalleryCategory[] = [
  {
    slug: 'hochzeit',
    title: 'Hochzeiten',
    titleShort: 'Hochzeit',
    description:
      'Jede Hochzeit erzählt eine einzigartige Liebesgeschichte. Ich halte die stillen Momente fest — den ersten Blick, das leise Lächeln, die Tränen vor Freude.',
    heroImage: 'https://picsum.photos/seed/wedding-hero/1920/1080',
    heroImageAlt: 'Elegante Hochzeitsfotografie',
    year: 2024,
    photos: [
      { src: 'https://picsum.photos/seed/wed1/800/1200', width: 800, height: 1200, alt: 'Brautpaar im Abendlicht', year: 2024 },
      { src: 'https://picsum.photos/seed/wed2/1200/800', width: 1200, height: 800, alt: 'Hochzeitszeremonie', year: 2024 },
      { src: 'https://picsum.photos/seed/wed3/800/1000', width: 800, height: 1000, alt: 'Brautkleid Detail', year: 2024 },
      { src: 'https://picsum.photos/seed/wed4/900/1200', width: 900, height: 1200, alt: 'Erste Umarmung', year: 2023 },
      { src: 'https://picsum.photos/seed/wed5/1200/900', width: 1200, height: 900, alt: 'Hochzeitsgesellschaft', year: 2023 },
      { src: 'https://picsum.photos/seed/wed6/800/1100', width: 800, height: 1100, alt: 'Ringtausch', year: 2024 },
      { src: 'https://picsum.photos/seed/wed7/1100/800', width: 1100, height: 800, alt: 'Tanz im Freien', year: 2023 },
      { src: 'https://picsum.photos/seed/wed8/800/1200', width: 800, height: 1200, alt: 'Braut im Garten', year: 2024 },
      { src: 'https://picsum.photos/seed/wed9/1200/1000', width: 1200, height: 1000, alt: 'Feier Detail', year: 2022 },
      { src: 'https://picsum.photos/seed/wed10/900/1300', width: 900, height: 1300, alt: 'Romantischer Moment', year: 2024 },
      { src: 'https://picsum.photos/seed/wed11/1300/900', width: 1300, height: 900, alt: 'Goldstunde Portrait', year: 2023 },
      { src: 'https://picsum.photos/seed/wed12/800/1000', width: 800, height: 1000, alt: 'Florales Detail', year: 2024 },
    ],
  },
  {
    slug: 'business',
    title: 'Business & Corporate',
    titleShort: 'Business',
    description:
      'Professionelle Portraits und Corporate-Fotografie, die Persönlichkeit und Kompetenz auf den Punkt bringt. Ihr Bild ist Ihre Visitenkarte.',
    heroImage: 'https://picsum.photos/seed/business-hero/1920/1080',
    heroImageAlt: 'Professionelles Business Portrait',
    year: 2024,
    photos: [
      { src: 'https://picsum.photos/seed/biz1/800/1000', width: 800, height: 1000, alt: 'Executive Portrait', year: 2024 },
      { src: 'https://picsum.photos/seed/biz2/1200/800', width: 1200, height: 800, alt: 'Team Shot Büro', year: 2024 },
      { src: 'https://picsum.photos/seed/biz3/900/1200', width: 900, height: 1200, alt: 'CEO Portrait', year: 2023 },
      { src: 'https://picsum.photos/seed/biz4/1100/800', width: 1100, height: 800, alt: 'Konferenz Moment', year: 2024 },
      { src: 'https://picsum.photos/seed/biz5/800/1100', width: 800, height: 1100, alt: 'Business Portrait Frau', year: 2023 },
      { src: 'https://picsum.photos/seed/biz6/1200/900', width: 1200, height: 900, alt: 'Workspace Editorial', year: 2024 },
      { src: 'https://picsum.photos/seed/biz7/800/1200', width: 800, height: 1200, alt: 'Headshot Nahaufnahme', year: 2024 },
      { src: 'https://picsum.photos/seed/biz8/1000/800', width: 1000, height: 800, alt: 'Unternehmensgebäude', year: 2022 },
    ],
  },
  {
    slug: 'schwangerschaft',
    title: 'Schwangerschaft',
    titleShort: 'Schwangerschaft',
    description:
      'Die Zeit der Erwartung ist etwas Magisches. Ich begleite euch mit Feingefühl durch diesen besonderen Lebensabschnitt und schaffe Bilder für die Ewigkeit.',
    heroImage: 'https://picsum.photos/seed/preg-hero/1920/1080',
    heroImageAlt: 'Schwangerschaftsfotografie im natürlichen Licht',
    year: 2024,
    photos: [
      { src: 'https://picsum.photos/seed/preg1/800/1200', width: 800, height: 1200, alt: 'Babybauch Silhouette', year: 2024 },
      { src: 'https://picsum.photos/seed/preg2/1000/800', width: 1000, height: 800, alt: 'Paar wartet auf Baby', year: 2024 },
      { src: 'https://picsum.photos/seed/preg3/900/1300', width: 900, height: 1300, alt: 'Nahaufnahme Babybauch', year: 2023 },
      { src: 'https://picsum.photos/seed/preg4/1200/800', width: 1200, height: 800, alt: 'Outdoor Babybauch', year: 2024 },
      { src: 'https://picsum.photos/seed/preg5/800/1100', width: 800, height: 1100, alt: 'Studio Portrait', year: 2023 },
      { src: 'https://picsum.photos/seed/preg6/1100/900', width: 1100, height: 900, alt: 'Familie wartet', year: 2024 },
      { src: 'https://picsum.photos/seed/preg7/800/1200', width: 800, height: 1200, alt: 'Goldenes Stundenlicht', year: 2023 },
      { src: 'https://picsum.photos/seed/preg8/1200/800', width: 1200, height: 800, alt: 'Natürlicher Moment', year: 2024 },
    ],
  },
  {
    slug: 'baby-familie',
    title: 'Baby & Familie',
    titleShort: 'Familie',
    description:
      'Kleine Finger, große Gefühle. Familienmomente sind flüchtig — ich halte sie fest, damit sie für immer bleiben.',
    heroImage: 'https://picsum.photos/seed/family-hero/1920/1080',
    heroImageAlt: 'Familienmomente in warmem Licht',
    year: 2024,
    photos: [
      { src: 'https://picsum.photos/seed/fam1/800/1000', width: 800, height: 1000, alt: 'Newborn Portrait', year: 2024 },
      { src: 'https://picsum.photos/seed/fam2/1200/800', width: 1200, height: 800, alt: 'Familienportrait draußen', year: 2024 },
      { src: 'https://picsum.photos/seed/fam3/900/1200', width: 900, height: 1200, alt: 'Baby Details', year: 2023 },
      { src: 'https://picsum.photos/seed/fam4/1000/800', width: 1000, height: 800, alt: 'Geschwister Moment', year: 2024 },
      { src: 'https://picsum.photos/seed/fam5/800/1100', width: 800, height: 1100, alt: 'Mama und Kind', year: 2023 },
      { src: 'https://picsum.photos/seed/fam6/1100/800', width: 1100, height: 800, alt: 'Papa und Baby', year: 2024 },
      { src: 'https://picsum.photos/seed/fam7/800/1200', width: 800, height: 1200, alt: 'Spielerischer Moment', year: 2024 },
      { src: 'https://picsum.photos/seed/fam8/1200/900', width: 1200, height: 900, alt: 'Familienlachen', year: 2023 },
      { src: 'https://picsum.photos/seed/fam9/900/1100', width: 900, height: 1100, alt: 'Kleinkind Portrait', year: 2024 },
    ],
  },
  {
    slug: 'produkte',
    title: 'Produkte',
    titleShort: 'Produkte',
    description:
      'Produktfotografie, die verkauft. Ich inszeniere Ihre Produkte mit Licht, Stimmung und Komposition — damit sie in Erinnerung bleiben.',
    heroImage: 'https://picsum.photos/seed/product-hero/1920/1080',
    heroImageAlt: 'Elegante Produktfotografie',
    year: 2024,
    photos: [
      { src: 'https://picsum.photos/seed/prod1/1000/1000', width: 1000, height: 1000, alt: 'Parfum Flacon', year: 2024 },
      { src: 'https://picsum.photos/seed/prod2/1200/800', width: 1200, height: 800, alt: 'Schmuck Editorial', year: 2024 },
      { src: 'https://picsum.photos/seed/prod3/800/1200', width: 800, height: 1200, alt: 'Kosmetik Flatlay', year: 2023 },
      { src: 'https://picsum.photos/seed/prod4/1100/900', width: 1100, height: 900, alt: 'Food Styling', year: 2024 },
      { src: 'https://picsum.photos/seed/prod5/900/1100', width: 900, height: 1100, alt: 'Mode Detail', year: 2023 },
      { src: 'https://picsum.photos/seed/prod6/1200/800', width: 1200, height: 800, alt: 'Lifestyle Produkt', year: 2024 },
      { src: 'https://picsum.photos/seed/prod7/800/1000', width: 800, height: 1000, alt: 'Hochwertige Flasche', year: 2023 },
    ],
  },
  {
    slug: 'events',
    title: 'Events',
    titleShort: 'Events',
    description:
      'Von exklusiven Firmenfeiern bis hin zu kulturellen Veranstaltungen — ich dokumentiere Ihre Events lebendig, authentisch und stimmungsvoll.',
    heroImage: 'https://picsum.photos/seed/events-hero/1920/1080',
    heroImageAlt: 'Event Fotografie Atmosphäre',
    year: 2024,
    photos: [
      { src: 'https://picsum.photos/seed/ev1/1200/800', width: 1200, height: 800, alt: 'Gala Abend', year: 2024 },
      { src: 'https://picsum.photos/seed/ev2/800/1100', width: 800, height: 1100, alt: 'Redner am Podium', year: 2024 },
      { src: 'https://picsum.photos/seed/ev3/1100/800', width: 1100, height: 800, alt: 'Networking Moment', year: 2023 },
      { src: 'https://picsum.photos/seed/ev4/900/1200', width: 900, height: 1200, alt: 'Ausstellungseröffnung', year: 2024 },
      { src: 'https://picsum.photos/seed/ev5/1200/900', width: 1200, height: 900, alt: 'Cocktailempfang', year: 2023 },
      { src: 'https://picsum.photos/seed/ev6/800/1000', width: 800, height: 1000, alt: 'Kulturveranstaltung', year: 2024 },
      { src: 'https://picsum.photos/seed/ev7/1000/800', width: 1000, height: 800, alt: 'Award Ceremony', year: 2023 },
      { src: 'https://picsum.photos/seed/ev8/900/1100', width: 900, height: 1100, alt: 'Live Performance', year: 2024 },
    ],
  },
];

export const selectedWorks: SelectedWork[] = [
  { src: 'https://picsum.photos/seed/sel1/600/900', width: 600, height: 900, alt: 'Brautpaar Sonnenuntergang', category: 'Hochzeit', categorySlug: 'hochzeit' },
  { src: 'https://picsum.photos/seed/sel2/800/600', width: 800, height: 600, alt: 'Corporate Portrait', category: 'Business', categorySlug: 'business' },
  { src: 'https://picsum.photos/seed/sel3/600/900', width: 600, height: 900, alt: 'Babybauch im Licht', category: 'Schwangerschaft', categorySlug: 'schwangerschaft' },
  { src: 'https://picsum.photos/seed/sel4/700/900', width: 700, height: 900, alt: 'Newborn Detail', category: 'Familie', categorySlug: 'baby-familie' },
  { src: 'https://picsum.photos/seed/sel5/800/700', width: 800, height: 700, alt: 'Produkt Inszenierung', category: 'Produkte', categorySlug: 'produkte' },
  { src: 'https://picsum.photos/seed/sel6/600/800', width: 600, height: 800, alt: 'Event Atmosphäre', category: 'Events', categorySlug: 'events' },
  { src: 'https://picsum.photos/seed/sel7/700/900', width: 700, height: 900, alt: 'Hochzeit Zeremonie', category: 'Hochzeit', categorySlug: 'hochzeit' },
  { src: 'https://picsum.photos/seed/sel8/800/600', width: 800, height: 600, alt: 'Familienlachen', category: 'Familie', categorySlug: 'baby-familie' },
];

export function getCategoryBySlug(slug: string): GalleryCategory | undefined {
  return categories.find((c) => c.slug === slug);
}
