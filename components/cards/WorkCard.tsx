import type { Work } from '@/lib/types';
import styles from './WorkCard.module.css';

/* Display-only proof card. Oyster's work is anonymised, so there is deliberately
   no image — a photo of nothing undermines the discretion story. The card is the
   proof: sector, the outcome in plain words, and the hard result as a statistic
   (the Hakluyt "proof-by-number" move). */

export default function WorkCard({ item }: { item: Work }) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <p className={styles.sector}>
          {item.sector}
          {item.anonymised && <span className={styles.anon}> · Anonymised</span>}
        </p>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.outcome}>{item.outcome}</p>
      </div>

      {item.metrics.length > 0 && (
        <div className={styles.metrics}>
          {item.metrics.slice(0, 2).map((m) => (
            <div key={m.label} className={styles.metric}>
              <span className={styles.metricValue}>{m.value}</span>
              <span className={styles.metricLabel}>{m.label}</span>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
