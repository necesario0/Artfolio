'use client';

import { useState } from 'react';
import Link from 'next/link';
import ArtworkCard from '@/components/artwork/ArtworkCard';
import ArtworkWall from '@/components/artwork/ArtworkWall';
import Lightbox from '@/components/artwork/Lightbox';
import type { Artwork } from '@/lib/artwork';
import styles from './SelectedWork.module.css';

const SIZES = '(min-width: 1240px) 700px, (min-width: 700px) 58vw, 100vw';

/** The first pieces of her "Selected Work" list, right under the hero. */
export default function SelectedWork({ artworks }: { artworks: Artwork[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className={styles.section} aria-labelledby="selected-work-title">
      <h2 id="selected-work-title" className={styles.title}>
        Selected work
      </h2>

      <ArtworkWall
        artworks={artworks}
        layout="feature"
        entrance="scroll"
        renderItem={(artwork, index) => (
          <ArtworkCard artwork={artwork} sizes={SIZES} onOpen={() => setOpenIndex(index)} />
        )}
      />

      <Link href="/gallery?view=all" className={styles.allLink}>
        See all work
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.arrow}>
          <path d="M4 12h15M13 6l6 6-6 6" />
        </svg>
      </Link>

      <Lightbox items={artworks} index={openIndex} onIndexChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
    </section>
  );
}
