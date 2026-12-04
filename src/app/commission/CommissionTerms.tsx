import type { CommissionContent, ListItemWithNote } from '@/lib/siteContent';
import styles from './page.module.css';

function NotedList({ items }: { items: ListItemWithNote[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.label}>
          {item.label}
          {item.note && (
            <>
              <span className="visually-hidden">: </span>
              <span className={styles.gloss}>{item.note}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

function PlainList({ items, single }: { items: string[]; single?: 'paragraph' }) {
  if (single === 'paragraph' && items.length === 1) return <p className={styles.termsText}>{items[0]}</p>;
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function CommissionTerms({ content }: { content: CommissionContent }) {
  return (
    <>
      <div className={styles.dosDontsWrapper}>
        <section className={styles.panel} aria-labelledby="dos-heading">
          <h2 id="dos-heading" className={styles.sectionTitle}>
            Do&apos;s
          </h2>
          <NotedList items={content.dos} />
        </section>
        <section className={styles.panel} aria-labelledby="donts-heading">
          <h2 id="donts-heading" className={styles.sectionTitle}>
            Don&apos;ts
          </h2>
          <NotedList items={content.donts} />
        </section>
      </div>

      <section id="terms" className={styles.terms} aria-labelledby="terms-heading">
        <h2 id="terms-heading" className={styles.sectionTitle}>
          General terms
        </h2>
        <PlainList items={content.generalTerms} />

        <h2 className={styles.sectionTitle}>Payment</h2>
        <div className={styles.paymentGrid}>
          <div>
            <h3 className={styles.subTitle}>Non-animated</h3>
            <PlainList items={content.paymentNonAnimated} />
          </div>
          <div>
            <h3 className={styles.subTitle}>Animated</h3>
            <PlainList items={content.paymentAnimated} />
          </div>
        </div>

        <h2 className={styles.sectionTitle}>Revisions</h2>
        <PlainList items={content.revisions} />

        <h2 className={styles.sectionTitle}>Deadlines</h2>
        <PlainList items={content.deadlines} single="paragraph" />

        <h2 className={styles.sectionTitle}>Intellectual property rights</h2>
        <PlainList items={content.intellectualProperty} />
      </section>
    </>
  );
}
