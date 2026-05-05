'use client';

import { useState, useCallback } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import Download from 'yet-another-react-lightbox/plugins/download';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import 'yet-another-react-lightbox/plugins/counter.css';
import type { GalleryPhoto } from '@/lib/types';

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  index: number;
  open: boolean;
  onClose: () => void;
}

export default function GalleryLightbox({
  photos,
  index,
  open,
  onClose,
}: GalleryLightboxProps) {
  const slides = photos.map((p) => ({
    src: p.src,
    width: p.width,
    height: p.height,
    alt: p.alt,
    download: p.src,
  }));

  return (
    <Lightbox
      open={open}
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Thumbnails, Download, Zoom, Counter]}
      animation={{ fade: 350, swipe: 400 }}
      zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
      thumbnails={{
        position: 'bottom',
        width: 80,
        height: 60,
        gap: 6,
        imageFit: 'cover',
      }}
      styles={{
        root: { '--yarl__color_backdrop': 'rgba(5, 5, 5, 0.97)' },
        container: { backgroundColor: 'transparent' },
      }}
      carousel={{ finite: false, preload: 2 }}
    />
  );
}

// Hook to manage lightbox state cleanly from parent
export function useLightbox() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const isOpen = lightboxIndex >= 0;

  const openAt = useCallback((index: number) => setLightboxIndex(index), []);
  const close = useCallback(() => setLightboxIndex(-1), []);

  return { lightboxIndex, isOpen, openAt, close };
}
