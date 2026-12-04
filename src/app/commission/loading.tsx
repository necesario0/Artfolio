import styles from '@/components/PageState.module.css';

export default function CommissionLoading() {
  return (
    <main className={styles.container} aria-busy="true">
      <h1 className={styles.title}>Commissions</h1>
      <p className="visually-hidden" role="status">
        Loading commission tiers
      </p>
      <div className={styles.skeleton} aria-hidden="true">
        <div className={styles.frames}>
          <span className={styles.sideFrame} />
          <span className={styles.centerFrame} />
          <span className={styles.sideFrame} />
        </div>
        <span className={styles.line} />
        <span className={`${styles.line} ${styles.lineShort}`} />
      </div>
    </main>
  );
}
