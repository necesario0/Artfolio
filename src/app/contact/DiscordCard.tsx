'use client';

import { CheckIcon, CopyIcon, DiscordIcon } from './icons';
import { useCopy } from './useCopy';
import styles from './page.module.css';

export default function DiscordCard({ username }: { username: string }) {
  const { state, copy } = useCopy();

  return (
    <div className={styles.cardWrap}>
      <button type="button" onClick={() => copy(username)} className={`${styles.card} ${styles.buttonCard}`}>
        <span className={styles.iconWrapper}>
          <DiscordIcon />
        </span>
        <span className={styles.cardContent}>
          <span className={styles.platform}>Discord</span>
          <span className={styles.handle}>{username}</span>
        </span>
        <span className={state === 'copied' ? styles.cardActionDone : styles.cardAction}>
          {state === 'copied' ? <CheckIcon /> : <CopyIcon />}
          <span>{state === 'copied' ? 'Copied' : 'Copy username'}</span>
        </span>
      </button>
      <p role="status" className={state === 'failed' ? styles.copyError : 'visually-hidden'}>
        {state === 'copied' && `Discord username ${username} copied.`}
        {state === 'failed' && `Could not copy automatically. My Discord username is ${username}.`}
      </p>
    </div>
  );
}
