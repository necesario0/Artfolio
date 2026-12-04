'use client';

import Image from 'next/image';
import { urlFor } from '@/sanity/lib/image';
import { artworkMeta, type Artwork } from '@/lib/artwork';
import LoopVideo from './LoopVideo';
import styles from './ArtworkCard.module.css';

const RENDER_WIDTH = 1200;
// Only declare types every browser understands; an unknown type makes some skip the source.
const DECLARED_VIDEO_TYPES = new Set(['video/mp4', 'video/webm']);

interface ArtworkCardProps {
  artwork: Artwork;
  onOpen: (artwork: Artwork) => void;
  sizes: string;
  /** Tags to show as badges; omit for a caption without badges. */
  tags?: string[];
}

export default function ArtworkCard({ artwork, onOpen, sizes, tags }: ArtworkCardProps) {
  const height = Math.round((RENDER_WIDTH * artwork.height) / Math.max(artwork.width, 1));
  const poster = urlFor(artwork.image).width(RENDER_WIDTH).auto('format').url();

  return (
    <figure className={styles.card}>
      <div
        className={styles.media}
        style={{
          aspectRatio: `${artwork.width} / ${artwork.height}`,
          backgroundImage: artwork.type === 'video' && artwork.lqip ? `url(${artwork.lqip})` : undefined,
        }}
      >
        {artwork.type === 'video' && artwork.videoUrl ? (
          <LoopVideo
            src={artwork.videoUrl}
            type={artwork.videoType && DECLARED_VIDEO_TYPES.has(artwork.videoType) ? artwork.videoType : undefined}
            poster={poster}
            width={RENDER_WIDTH}
            height={height}
            className={styles.asset}
          />
        ) : (
          <Image
            src={poster}
            alt=""
            width={RENDER_WIDTH}
            height={height}
            sizes={sizes}
            className={styles.asset}
            placeholder={artwork.lqip ? 'blur' : 'empty'}
            blurDataURL={artwork.lqip}
          />
        )}
      </div>
      <figcaption className={styles.info}>
        <h3 className={styles.title}>
          <button type="button" className={styles.open} onClick={() => onOpen(artwork)}>
            {artwork.title}
          </button>
        </h3>
        <p className={styles.details}>{artworkMeta(artwork)}</p>
        {tags && tags.length > 0 && (
          <ul className={styles.tagList} aria-label="Tags">
            {tags.map((tag) => (
              <li key={tag} className={styles.tagBadge}>
                {tag}
              </li>
            ))}
          </ul>
        )}
      </figcaption>
    </figure>
  );
}
