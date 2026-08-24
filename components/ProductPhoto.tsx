'use client';

import { useState } from 'react';
import { Product } from '@/data/products';
import { classNames } from '@/lib/format';
import { PHOTO_ID_BY_KIND, unsplashUrl } from '@/lib/productPhotos';
import DeviceArt from './DeviceArt';

interface ProductPhotoProps {
  art: Product['art'];
  className?: string;
  accent?: boolean;
}

/**
 * Real product photography with a safe fallback. If the hotlinked photo
 * fails to load for any reason (offline, blocked, network hiccup), we fall
 * back to the brand's own vector illustration instead of showing a broken
 * image — the catalog should never have a missing product photo.
 */
export default function ProductPhoto({ art, className, accent = false }: ProductPhotoProps) {
  const [failed, setFailed] = useState(false);
  const photoId = PHOTO_ID_BY_KIND[art.kind];

  if (failed || !photoId) {
    return <DeviceArt art={art} className={className} accent={accent} />;
  }

  return (
    <div className={classNames('relative w-full h-full overflow-hidden bg-kus-surface', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={unsplashUrl(photoId)}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/10 pointer-events-none" />
      {accent && (
        <div
          className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ background: '#FF4D2E' }}
        />
      )}
    </div>
  );
}
