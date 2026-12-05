import Link from 'next/link';
import { getCommissionData } from '@/lib/siteSettings';
import { optionalText, resolveCommissionContent, resolveContactContent } from '@/lib/siteContent';
import CommissionClient from './CommissionClient';
import CommissionTerms from './CommissionTerms';
import styles from './page.module.css';

// Re-check Sanity at most once a minute, so toggling commissions in Studio shows up quickly.
export const revalidate = 60;

export default async function CommissionPage() {
  const { settings, commissionsOpen, tiers } = await getCommissionData();
  const content = resolveCommissionContent(settings);
  const contact = resolveContactContent(settings);
  const reopeningNote = optionalText(settings?.reopeningNote);

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Commissions</h1>
        <p className={styles.status}>
          <span className={commissionsOpen ? styles.statusOpen : styles.statusClosed}>
            {commissionsOpen ? 'Open' : 'Closed'}
          </span>
          <span className={styles.statusText}>
            {commissionsOpen
              ? 'I am taking new requests.'
              : 'I am not taking new requests right now.'}
          </span>
        </p>
        {!commissionsOpen && reopeningNote && <p className={styles.reopeningNote}>{reopeningNote}</p>}
      </header>

      {/* While closed, the tiers stay hidden until each one has a real example (decided 2026-12-05). */}
      {!commissionsOpen ? (
        <div className={styles.emptyState}>
          <p>My commission tiers will be back here when requests reopen.</p>
          <p>
            In the meantime, take a look at the <Link href="/gallery">gallery</Link> or say hello on the{' '}
            <Link href="/contact">contact page</Link>.
          </p>
        </div>
      ) : tiers.length === 0 ? (
        <div className={styles.emptyState}>
          <p>My commission tiers will be posted here soon.</p>
          <p>
            In the meantime, take a look at the <Link href="/gallery">gallery</Link> or say hello on the{' '}
            <Link href="/contact">contact page</Link>.
          </p>
        </div>
      ) : (
        <CommissionClient
          tiers={tiers}
          commissionsOpen={commissionsOpen}
          orderSteps={content.orderSteps}
          paypalHandle={content.paypalHandle}
          paymentAccountName={optionalText(settings?.paymentAccountName)}
          currency={optionalText(settings?.currency)}
          turnaround={optionalText(settings?.turnaround)}
          xHandle={contact.xHandle}
          terms={<CommissionTerms content={content} />}
        />
      )}
    </main>
  );
}
