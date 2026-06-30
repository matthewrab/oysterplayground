import { Thumb } from '../Media';
import type { Work } from '@/lib/types';
import styles from './WorkCard.module.css';

/* Display-only proof card (the standalone /work pages were removed). Carries the
   essentials itself: sector, headline, and the outcome. */

export default function WorkCard({ item }: { item: Work }) {
  return (
    <article className={styles.card}>
      <div className={styles.thumb}>
        <Thumb label={item.title} src={item.heroImage} ratio="16 / 11" />
      </div>
      <div className={styles.body}>
        <p className={styles.sector}>
          {item.sector}
          {item.anonymised && <span className={styles.anon}> · Anonymised</span>}
        </p>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.outcome}>{item.outcome}</p>
      </div>
    </article>
  );
}
