'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import ArtworkCard from '@/components/artwork/ArtworkCard';
import ArtworkWall from '@/components/artwork/ArtworkWall';
import Lightbox from '@/components/artwork/Lightbox';
import type { Artwork, TagCount } from '@/lib/artwork';
import styles from './page.module.css';

const SIZES = '(min-width: 1000px) 30vw, (min-width: 600px) 45vw, 95vw';

interface GalleryViewProps {
  artworks: Artwork[];
  selected: Artwork[];
  tags: TagCount[];
}

const SELECTED_LABEL = 'Selected Work';

/**
 * The gallery opens on its categories only; choosing one shows that wall.
 * Her curated selection is the first category when she has picked one.
 * The chosen category lives in the URL (?tag=Animation, ?view=selected) so Back, refresh and
 * shared links keep it, and so does the piece open in the lightbox
 * (?work=slug). Pressing the active category again returns to the landing.
 */
export default function GalleryView({ artworks, selected, tags }: GalleryViewProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const tagParam = searchParams.get('tag');
  const tagMatch = tagParam ? tags.find((t) => t.name.toLowerCase() === tagParam.toLowerCase())?.name : undefined;
  const showSelected = !tagMatch && selected.length > 0 && searchParams.get('view') === 'selected';
  const activeKey = tagMatch ? `tag:${tagMatch}` : showSelected ? 'selected' : null;
  const activeLabel = tagMatch ?? (showSelected ? SELECTED_LABEL : null);

  const visible = tagMatch
    ? artworks.filter((artwork) => artwork.tags.includes(tagMatch))
    : showSelected
      ? selected
      : [];

  const workKey = (artwork: Artwork) => artwork.slug ?? artwork._id;
  const workParam = searchParams.get('work');
  const workIndex = workParam ? visible.findIndex((artwork) => workKey(artwork) === workParam) : -1;
  const openIndex = workIndex >= 0 ? workIndex : null;

  // Opening, stepping and closing replace the URL in place, so Back still leaves the gallery view.
  const setOpenIndex = (index: number | null) => {
    const params = new URLSearchParams(window.location.search);
    if (index === null) params.delete('work');
    else params.set('work', workKey(visible[index]));
    const query = params.toString();
    window.history.replaceState(null, '', `${pathname}${query ? `?${query}` : ''}`);
  };

  // query is '' for the landing, or a ready ?view= / ?tag= string.
  const choose = (query: string) => {
    window.history.pushState(null, '', `${pathname}${query}`);
  };

  const chip = (key: string, label: string, count: number, query: string) => {
    const active = key === activeKey;
    return (
      <button
        key={key}
        type="button"
        className={`${styles.filterButton} ${active ? styles.activeFilter : ''}`}
        aria-pressed={active}
        onClick={() => choose(active ? '' : query)}
      >
        {label}
        <span className={styles.chipCount}>{count}</span>
      </button>
    );
  };

  if (artworks.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>New work is on its way. Please check back soon!</p>
      </div>
    );
  }

  return (
    <>
      <div className={styles.filterBar} role="group" aria-label="Choose a category">
        {selected.length > 0 && chip('selected', SELECTED_LABEL, selected.length, '?view=selected')}
        {tags.map((tag) => chip(`tag:${tag.name}`, tag.name, tag.count, `?tag=${encodeURIComponent(tag.name)}`))}
      </div>

      {activeLabel ? (
        <>
          <div className={styles.status}>
            <p className={styles.statusText} aria-live="polite">
              <span className={styles.statusLabel}>{activeLabel}</span>
              <span className={styles.statusCount}>
                {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
              </span>
            </p>
          </div>

          <ArtworkWall
            key={activeKey}
            className={styles.wall}
            artworks={visible}
            layout="gallery"
            renderItem={(artwork, index) => (
              <ArtworkCard artwork={artwork} sizes={SIZES} onOpen={() => setOpenIndex(index)} />
            )}
          />

          <nav className={styles.nextSteps} aria-label="After the gallery">
            <div className={styles.nextStepsLinks}>
              <Link href="/commission" className={styles.nextStepsLink}>
                Commission a piece
                <Arrow />
              </Link>
              <Link href="/contact#work" className={styles.nextStepsLink}>
                Work with me
                <Arrow />
              </Link>
            </div>
          </nav>

          <Lightbox
            items={visible}
            index={openIndex}
            onIndexChange={setOpenIndex}
            onClose={() => setOpenIndex(null)}
          />
        </>
      ) : (
        <p className={styles.prompt} aria-live="polite">
          Select a category to view artworks
        </p>
      )}
    </>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.nextStepsArrow}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
