import styles from '@/components/PageState.module.css';

export default function GalleryLoading() {
  return (
    <main className={styles.container} aria-busy="true">
      <h1 className={styles.title}>Art Gallery</h1>
      <p className="visually-hidden" role="status">
        Loading the gallery
      </p>
      <div className={styles.skeleton} aria-hidden="true">
        <div className={styles.chips}>
          <span className={styles.line} />
          <span className={styles.line} />
          <span className={styles.line} />
        </div>
        <div className={styles.wall}>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={styles.card} />
          ))}
        </div>
      </div>
    </main>
  );
}
