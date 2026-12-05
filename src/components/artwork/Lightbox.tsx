'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/image';
import { artworkMeta, type Artwork, type SanityImage } from '@/lib/artwork';
import styles from './Lightbox.module.css';

const RENDER_WIDTH = 1600;
const SWIPE_DISTANCE = 40;

interface LightboxProps {
  /** The sequence the visitor can step through with the arrows, keys or a swipe. */
  items: Artwork[];
  /** Index of the open item in `items`; null when closed. */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  /** Accessible name for the dialog's region when the item has no title. */
  label?: string;
}

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}
function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
}

function pagesOf(artwork: Artwork) {
  return artwork.type === 'storybook' ? (artwork.pages ?? []) : [];
}

/**
 * Full-screen view of one piece in a native modal dialog: the browser traps focus
 * and closes it on Esc; focus returns to the control that opened it. Arrows, the
 * arrow keys and a swipe step through storybook pages first, then on to the
 * neighbouring piece, and stop at both ends. Shared by Home, Gallery and Commission.
 */
export default function Lightbox({ items, index, onIndexChange, onClose, label }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const captionId = useId();
  // Storybook page, remembered per piece so stepping back lands on its last page.
  const [pageState, setPageState] = useState<{ id: string; page: number }>({ id: '', page: 0 });

  const artwork = index !== null ? items[index] : undefined;
  const open = artwork !== undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
      const target = returnFocusRef.current;
      returnFocusRef.current = null;
      if (target?.isConnected) target.focus({ preventScroll: true });
    };
  }, [open]);

  const pages = artwork ? pagesOf(artwork) : [];
  const page = artwork && pageState.id === artwork._id ? Math.min(pageState.page, Math.max(pages.length - 1, 0)) : 0;

  const prevItem = index !== null && index > 0 ? items[index - 1] : undefined;
  const nextItem = index !== null && index < items.length - 1 ? items[index + 1] : undefined;
  const hasPrevPage = page > 0;
  const hasNextPage = page < pages.length - 1;

  const step = (direction: -1 | 1) => {
    if (!artwork || index === null) return;
    if (direction === 1) {
      if (hasNextPage) setPageState({ id: artwork._id, page: page + 1 });
      else if (nextItem) {
        setPageState({ id: nextItem._id, page: 0 });
        onIndexChange(index + 1);
      }
    } else if (hasPrevPage) {
      setPageState({ id: artwork._id, page: page - 1 });
    } else if (prevItem) {
      setPageState({ id: prevItem._id, page: Math.max(pagesOf(prevItem).length - 1, 0) });
      onIndexChange(index - 1);
    }
  };

  const canPrev = hasPrevPage || prevItem !== undefined;
  const canNext = hasNextPage || nextItem !== undefined;
  const prevLabel = hasPrevPage ? 'Previous page' : prevItem ? `Previous: ${prevItem.title}` : 'Previous';
  const nextLabel = hasNextPage ? 'Next page' : nextItem ? `Next: ${nextItem.title}` : 'Next';

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={artwork?.title || label}
      aria-describedby={open ? captionId : undefined}
      onClose={onClose}
      onClick={(event) => {
        // Clicks on the dark surround (the dialog itself or the stage) close it.
        if (event.target === event.currentTarget || (event.target as HTMLElement).dataset.surround) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          step(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          step(1);
        }
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        touchStartX.current = null;
        const end = event.changedTouches[0]?.clientX;
        if (start == null || end == null || Math.abs(end - start) < SWIPE_DISTANCE) return;
        step(end < start ? 1 : -1);
      }}
    >
      {artwork && (
        <>
          <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <div className={styles.stage} data-surround="true">
            <LightboxMedia key={`${artwork._id}:${page}`} artwork={artwork} page={page} />
          </div>

          <div className={styles.footer}>
            {items.length > 1 || pages.length > 1 ? (
              <button
                type="button"
                className={`${styles.navButton} ${styles.prevButton}`}
                onClick={() => step(-1)}
                disabled={!canPrev}
                aria-label={prevLabel}
              >
                <Chevron direction="left" />
              </button>
            ) : (
              <span />
            )}

            <div id={captionId} className={styles.caption}>
              <p className={styles.captionTitle}>{artwork.title}</p>
              <p className={styles.captionMeta} aria-live="polite">
                {[artworkMeta(artwork), pages.length > 1 ? `Page ${page + 1} of ${pages.length}` : '']
                  .filter(Boolean)
                  .join(' · ')}
              </p>
              {artwork.description && <p className={styles.captionText}>{artwork.description}</p>}
            </div>

            {items.length > 1 || pages.length > 1 ? (
              <button
                type="button"
                className={`${styles.navButton} ${styles.nextButton}`}
                onClick={() => step(1)}
                disabled={!canNext}
                aria-label={nextLabel}
              >
                <Chevron direction="right" />
              </button>
            ) : (
              <span />
            )}
          </div>
        </>
      )}
    </dialog>
  );
}

function LightboxMedia({ artwork, page }: { artwork: Artwork; page: number }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const reducedMotion = useReducedMotion();
  const pages = pagesOf(artwork);

  const fullImage = (image: SanityImage, width: number, height: number, alt: string) => (
    <Image
      src={urlFor(image).width(RENDER_WIDTH).fit('max').auto('format').url()}
      alt={alt}
      width={RENDER_WIDTH}
      height={Math.round((RENDER_WIDTH * height) / Math.max(width, 1))}
      sizes="90vw"
      className={styles.media}
    />
  );

  if (artwork.type === 'video' && artwork.videoUrl) {
    return videoFailed ? (
      <p className={styles.notice}>This animation can&apos;t play in this browser. Try Chrome, Edge or Firefox.</p>
    ) : (
      <video
        className={styles.media}
        controls
        autoPlay={!reducedMotion}
        loop
        playsInline
        poster={urlFor(artwork.image).width(RENDER_WIDTH).auto('format').url()}
        aria-label={artwork.image.alt || artwork.title}
      >
        <source src={artwork.videoUrl} onError={() => setVideoFailed(true)} />
      </video>
    );
  }

  if (pages.length > 0) {
    const current = pages[page];
    return fullImage(
      current.image,
      current.width,
      current.height,
      current.image.alt || `${artwork.title}, page ${page + 1} of ${pages.length}`,
    );
  }

  return fullImage(artwork.image, artwork.width, artwork.height, artwork.image.alt || artwork.title);
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}
