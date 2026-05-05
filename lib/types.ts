export interface GalleryPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  year?: number;
  title?: string;
}

export interface GalleryCategory {
  slug: string;
  title: string;
  titleShort: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  photos: GalleryPhoto[];
  year: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SelectedWork {
  src: string;
  width: number;
  height: number;
  alt: string;
  category: string;
  categorySlug: string;
}
