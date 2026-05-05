'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  MasonryPhotoAlbum,
  type RenderPhotoProps,
  type RenderPhotoContext,
} from 'react-photo-album';
import 'react-photo-album/masonry.css';
import GalleryLightbox, { useLightbox } from './GalleryLightbox';
import type { GalleryPhoto } from '@/lib/types';

type AlbumPhoto = { src: string; width: number; height: number; alt: string };

interface MasonryGridProps {
  photos: GalleryPhoto[];
}

export default function MasonryGrid({ photos }: MasonryGridProps) {
  const { lightboxIndex, isOpen, openAt, close } = useLightbox();

  const albumPhotos: AlbumPhoto[] = photos.map((p) => ({
    src: p.src,
    width: p.width,
    height: p.height,
    alt: p.alt ?? '',
  }));

  return (
    <>
      <MasonryPhotoAlbum
        photos={albumPhotos}
        columns={(containerWidth) => {
          if (containerWidth < 640) return 1;
          if (containerWidth < 1024) return 2;
          return 3;
        }}
        spacing={12}
        // Album-level click: opens lightbox at the clicked index
        onClick={({ index }) => openAt(index)}
        render={{
          // Custom photo renderer for hover animations and overlay
          photo: (
            props: RenderPhotoProps,
            context: RenderPhotoContext<AlbumPhoto>
          ) => (
            <PhotoTile
              photo={context.photo}
              index={context.index}
              width={context.width}
              height={context.height}
              onClick={props.onClick}
            />
          ),
        }}
      />

      <GalleryLightbox
        photos={photos}
        index={lightboxIndex}
        open={isOpen}
        onClose={close}
      />
    </>
  );
}

interface PhotoTileProps {
  photo: AlbumPhoto;
  index: number;
  width: number;
  height: number;
  onClick?: React.MouseEventHandler;
}

function PhotoTile({ photo, index, width, height, onClick }: PhotoTileProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      style={{ position: 'relative', cursor: 'pointer', overflow: 'hidden' }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{
        delay: (index % 6) * 0.05,
        duration: 0.65,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="button"
      tabIndex={0}
      aria-label={`Bild vergrößern: ${photo.alt}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.({} as React.MouseEvent)}
    >
      <motion.div
        style={{ position: 'relative' }}
        animate={{ scale: hovered ? 1.04 : 1 }}
        transition={{
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
        }}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          width={width}
          height={height}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="w-full h-auto block"
          quality={75}
          loading={index < 6 ? 'eager' : 'lazy'}
        />
      </motion.div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end p-4"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          background:
            'linear-gradient(to top, rgba(10,10,10,0.82) 0%, transparent 55%)',
          pointerEvents: 'none',
        }}
      >
        <p
          className="text-xs font-light leading-snug"
          style={{ color: 'var(--color-cream)' }}
        >
          {photo.alt}
        </p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-gold)' }}>
          Vergrößern ↗
        </p>
      </motion.div>
    </motion.div>
  );
}
