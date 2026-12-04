'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './page.module.css';

interface LightboxImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * Full-size view of a commission example in a native modal <dialog>: the browser
 * traps focus and closes it on Esc; focus returns to the element that opened it.
 */
export default function CommissionLightbox({
  image,
  onClose,
}: {
  image: LightboxImage | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (image && !dialog.open) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (!image && dialog.open) {
      dialog.close();
    }
  }, [image]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      document.documentElement.style.overflow = '';
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
      onClose();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  useEffect(() => () => {
    document.documentElement.style.overflow = '';
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.lightbox}
      aria-label={image ? image.alt : 'Commission example'}
      onClick={(event) => {
        // Close on a click on the dim backdrop, not on the artwork itself.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {image && (
        <div className={styles.lightboxContent}>
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={() => dialogRef.current?.close()}
            aria-label="Close full-size image"
            autoFocus
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className={styles.lightboxImage}
            sizes="90vw"
          />
        </div>
      )}
    </dialog>
  );
}
