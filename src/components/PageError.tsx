'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import styles from './PageState.module.css';

/**
 * The shared error state: the page's own title, what went wrong in plain words,
 * a retry, and a way to reach her anyway.
 */
export default function PageError({
  error,
  retry,
  title,
  message,
}: {
  error: Error & { digest?: string };
  retry: () => void;
  title: string;
  message: string;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.message}>{message}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={() => retry()}>
          Try again
        </button>
        <Link href="/contact" className={styles.link}>
          Contact me
        </Link>
      </div>
    </main>
  );
}
