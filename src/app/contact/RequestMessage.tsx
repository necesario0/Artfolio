'use client';

import { CheckIcon, CopyIcon } from './icons';
import { useCopy } from './useCopy';
import styles from './page.module.css';

export default function RequestMessage({ message }: { message: string }) {
  const { state, copy } = useCopy();

  return (
    <div className={styles.requestMessage}>
      <p className={styles.requestText} id="request-message-text">
        {message}
      </p>
      <button
        type="button"
        className={styles.copyButton}
        onClick={() => copy(message)}
        aria-describedby="request-message-text"
      >
        {state === 'copied' ? <CheckIcon /> : <CopyIcon />}
        {state === 'copied' ? 'Copied' : 'Copy message'}
      </button>
      <p role="status" className={state === 'failed' ? styles.copyError : 'visually-hidden'}>
        {state === 'copied' && 'Request message copied.'}
        {state === 'failed' && 'Could not copy automatically. Select the message above and copy it.'}
      </p>
    </div>
  );
}
