'use client';

import Image from 'next/image';
import { scenes } from './content-media';

export function Scene({
  name,
  eager = false,
}: {
  name: keyof typeof scenes;
  eager?: boolean;
}) {
  const [file, hash, alt] = scenes[name];
  const original =
    'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3241660/ss_' +
    hash +
    '.1920x1080.jpg';
  return (
    <Image
      sizes="(max-width: 700px) 100vw, 650px"
      src={'/images/repo/hub-preview/' + file + '.webp'}
      alt={alt}
      width={1280}
      height={720}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={(event) => {
        const img = event.currentTarget;
        if (img.src !== original) {
          img.removeAttribute('srcset');
          img.src = original;
        }
      }}
    />
  );
}
