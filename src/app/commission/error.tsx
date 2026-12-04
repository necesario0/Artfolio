'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import styles from './states.module.css';

export default function CommissionError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Commissions</h1>
      <p className={styles.message}>
        The commission sheet did not load. Please try again in a moment, or reach me on the contact page in the
        meantime.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={() => unstable_retry()}>
          Try again
        </button>
        <Link href="/contact" className={styles.link}>
          Contact me
        </Link>
      </div>
    </main>
  );
}
