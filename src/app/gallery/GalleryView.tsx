'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import ArtworkCard from '@/components/artwork/ArtworkCard';
import ArtworkWall from '@/components/artwork/ArtworkWall';
import Lightbox from '@/components/artwork/Lightbox';
import type { Artwork, TagCount } from '@/lib/artwork';
import styles from './page.module.css';

type Filter = { kind: 'selected' } | { kind: 'all' } | { kind: 'tag'; tag: string };

const SIZES = '(min-width: 1000px) 30vw, (min-width: 600px) 45vw, 95vw';

interface GalleryViewProps {
  artworks: Artwork[];
  selected: Artwork[];
  tags: TagCount[];
}

/**
 * The gallery wall. It opens on her selection (or on all work when she has not
 * picked one); chips narrow it. The active chip lives in the URL
 * (?tag=Animation, ?view=all) so Back, refresh and shared links keep it. The
 * piece open in the lightbox is there too (?work=slug), so a link opens it.
 */
export default function GalleryView({ artworks, selected, tags }: GalleryViewProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const chipRowRef = useRef<HTMLDivElement>(null);
  const hasScrolledChips = useRef(false);

  const hasSelection = selected.length > 0;
  const tagParam = searchParams.get('tag');
  const tagMatch = tagParam ? tags.find((t) => t.name.toLowerCase() === tagParam.toLowerCase()) : undefined;

  const filter: Filter = tagMatch
    ? { kind: 'tag', tag: tagMatch.name }
    : searchParams.get('view') === 'all' || !hasSelection
      ? { kind: 'all' }
      : { kind: 'selected' };

  const filterKey = filter.kind === 'tag' ? `tag:${filter.tag}` : filter.kind;

  const visible =
    filter.kind === 'selected'
      ? selected
      : filter.kind === 'all'
        ? artworks
        : artworks.filter((artwork) => artwork.tags.includes(filter.tag));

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

  const choose = (next: Filter) => {
    let query = '';
    if (next.kind === 'tag') query = `?tag=${encodeURIComponent(next.tag)}`;
    else if (next.kind === 'all' && hasSelection) query = '?view=all';
    window.history.pushState(null, '', `${pathname}${query}`);
  };

  // When the chips do not fit, the row scrolls sideways: fade the edge that hides more chips.
  useEffect(() => {
    const row = chipRowRef.current;
    if (!row) return;
    const update = () => {
      const hidden = row.scrollWidth - row.clientWidth;
      row.toggleAttribute('data-fade-start', hidden > 1 && row.scrollLeft > 1);
      row.toggleAttribute('data-fade-end', hidden > 1 && row.scrollLeft < hidden - 1);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      row.removeEventListener('scroll', update);
    };
  }, []);

  // On narrow screens the chip row scrolls sideways; keep the active chip in view.
  useEffect(() => {
    const row = chipRowRef.current;
    const active = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !active || row.scrollWidth <= row.clientWidth) {
      hasScrolledChips.current = true;
      return;
    }
    const target = active.offsetLeft - (row.clientWidth - active.offsetWidth) / 2;
    // Jump on first render (deep link), glide when the visitor changes chips.
    row.scrollTo({ left: Math.max(0, target), behavior: hasScrolledChips.current ? 'smooth' : 'instant' });
    hasScrolledChips.current = true;
  }, [filterKey]);

  if (artworks.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>New work is on its way. Please check back soon!</p>
      </div>
    );
  }

  const chip = (key: string, label: string, count: number | null, next: Filter) => {
    const active = filterKey === key;
    return (
      <button
        key={key}
        type="button"
        className={`${styles.filterButton} ${active ? styles.activeFilter : ''}`}
        aria-pressed={active}
        onClick={() => !active && choose(next)}
      >
        {label}
        {count !== null && <span className={styles.chipCount}>{count}</span>}
      </button>
    );
  };

  const statusLabel =
    filter.kind === 'selected' ? 'Selected work' : filter.kind === 'all' ? 'All work' : filter.tag;

  return (
    <>
      <div className={styles.filterContainer}>
        <div ref={chipRowRef} className={styles.filterBar} role="group" aria-label="Filter artwork">
          {hasSelection && chip('selected', 'Selected', null, { kind: 'selected' })}
          {chip('all', 'All', artworks.length, { kind: 'all' })}
          {tags.map((tag) => chip(`tag:${tag.name}`, tag.name, tag.count, { kind: 'tag', tag: tag.name }))}
        </div>
      </div>

      <div className={styles.status}>
        <p className={styles.statusText} aria-live="polite">
          <span className={styles.statusLabel}>{statusLabel}</span>
          <span className={styles.statusCount}>
            {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
          </span>
        </p>
        {filter.kind === 'tag' && (
          <button type="button" className={styles.clearFilterButton} onClick={() => choose({ kind: 'all' })}>
            Show all work
          </button>
        )}
      </div>

      <ArtworkWall
        key={filterKey}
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
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.nextStepsArrow}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
