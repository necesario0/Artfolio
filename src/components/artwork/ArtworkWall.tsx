import type { CSSProperties, ReactNode } from 'react';
import { distributeColumns, type Artwork } from '@/lib/artwork';
import styles from './ArtworkWall.module.css';

type Layout = 'gallery' | 'feature';

/**
 * Column weights per breakpoint set. Each set is distributed on the server so
 * the order she chose reads left to right; CSS shows the one that fits.
 * Below the smallest set a flat single column keeps the exact order.
 *   gallery: 3 equal columns (>= 1000px), 2 columns (>= 600px)
 *   feature: a wide lead column and a narrower one (>= 700px)
 */
const SETS: Record<Layout, { className: string; weights: number[] }[]> = {
  gallery: [
    { className: styles.galleryThree, weights: [1, 1, 1] },
    { className: styles.galleryTwo, weights: [1, 1] },
  ],
  feature: [{ className: styles.featureTwo, weights: [7, 5] }],
};

const SINGLE: Record<Layout, string> = {
  gallery: styles.gallerySingle,
  feature: styles.featureSingle,
};

interface ArtworkWallProps {
  artworks: Artwork[];
  layout: Layout;
  renderItem: (artwork: Artwork, index: number) => ReactNode;
  /** stagger: cells rise in sequence on mount. scroll: each rises as it scrolls into view. */
  entrance?: 'stagger' | 'scroll';
  className?: string;
}

export default function ArtworkWall({ artworks, layout, renderItem, entrance, className }: ArtworkWallProps) {
  const cell = (artwork: Artwork, index: number) => (
    <div key={artwork._id} className={styles.cell} style={{ '--i': index } as CSSProperties}>
      {renderItem(artwork, index)}
    </div>
  );

  return (
    <div className={[styles.wall, entrance && styles[entrance], className].filter(Boolean).join(' ')}>
      {SETS[layout].map(({ className: setClass, weights }) => (
        <div
          key={weights.join(':')}
          className={`${styles.columns} ${setClass}`}
          style={{ gridTemplateColumns: weights.map((w) => `${w}fr`).join(' ') }}
        >
          {distributeColumns(artworks, weights).map((column, c) => (
            <div key={c} className={styles.column}>
              {column.map(({ item, index }) => cell(item, index))}
            </div>
          ))}
        </div>
      ))}
      <div className={`${styles.single} ${SINGLE[layout]}`}>{artworks.map(cell)}</div>
    </div>
  );
}
