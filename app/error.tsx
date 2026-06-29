'use client';

import Statement from '@/components/brand/GoldDot';
import CTA from '@/components/ui/CTA';
import styles from './error.module.css';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="section">
      <div className={`container ${styles.wrap}`}>
        <p className={styles.code}>Error 500</p>
        <h1 className={`display ${styles.title}`}>
          <Statement>Something went wrong.</Statement>
        </h1>
        <p className={`lead ${styles.body}`}>
          An unexpected error interrupted this page. You can try again, or head
          back to firmer footing.
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.reset} onClick={() => reset()}>
            Try again
          </button>
          <CTA href="/">Back to home</CTA>
        </div>
        {error.digest && (
          <p className={`muted ${styles.body}`}>Reference: {error.digest}</p>
        )}
      </div>
    </section>
  );
}
