'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/image';
import type { Artwork, SanityImage } from '@/lib/artwork';
import styles from './Lightbox.module.css';

const RENDER_WIDTH = 1600;

interface LightboxProps {
  artwork: Artwork | null;
  onClose: () => void;
}

/** Full-screen view of one artwork: image, video with controls, or storybook pages. */
export default function Lightbox({ artwork, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (artwork && !dialog.open) dialog.showModal();
    if (!artwork && dialog.open) dialog.close();
    if (!artwork) return;

    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [artwork]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={artwork?.title}
      onClose={onClose}
      onClick={(e) => {
        // Clicks on the dark surround (the dialog itself) close it.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {artwork && <LightboxContent key={artwork._id} artwork={artwork} onClose={onClose} />}
    </dialog>
  );
}

function LightboxContent({ artwork, onClose }: { artwork: Artwork; onClose: () => void }) {
  const [page, setPage] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const pages = artwork.type === 'storybook' ? (artwork.pages ?? []) : [];

  const fullImage = (image: SanityImage, width: number, height: number, alt: string) => (
    <Image
      src={urlFor(image).width(RENDER_WIDTH).auto('format').url()}
      alt={alt}
      width={RENDER_WIDTH}
      height={Math.round((RENDER_WIDTH * height) / Math.max(width, 1))}
      sizes="90vw"
      className={styles.media}
    />
  );

  let body;
  if (artwork.type === 'video' && artwork.videoUrl) {
    body = videoFailed ? (
      <p className={styles.notice}>
        This animation can&apos;t play in this browser. Try Chrome, Edge or Firefox.
      </p>
    ) : (
      <video
        className={styles.media}
        controls
        autoPlay
        playsInline
        poster={urlFor(artwork.image).width(RENDER_WIDTH).auto('format').url()}
        aria-label={artwork.title}
      >
        <source src={artwork.videoUrl} onError={() => setVideoFailed(true)} />
      </video>
    );
  } else if (pages.length > 0) {
    const current = pages[Math.min(page, pages.length - 1)];
    body = (
      <>
        {pages.length > 1 && (
          <button
            type="button"
            className={`${styles.navButton} ${styles.prevButton}`}
            onClick={() => setPage((p) => (p - 1 + pages.length) % pages.length)}
            aria-label="Previous page"
          >
            <Chevron direction="left" />
          </button>
        )}
        {fullImage(current.image, current.width, current.height, `${artwork.title}, page ${page + 1}`)}
        {pages.length > 1 && (
          <>
            <button
              type="button"
              className={`${styles.navButton} ${styles.nextButton}`}
              onClick={() => setPage((p) => (p + 1) % pages.length)}
              aria-label="Next page"
            >
              <Chevron direction="right" />
            </button>
            <p className={styles.pageIndicator} aria-live="polite">
              Page {page + 1} of {pages.length}
            </p>
          </>
        )}
      </>
    );
  } else {
    body = fullImage(artwork.image, artwork.width, artwork.height, artwork.title);
  }

  return (
    <div className={styles.content}>
      <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      {body}
    </div>
  );
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}
