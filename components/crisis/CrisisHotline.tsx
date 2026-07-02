import styles from './CrisisHotline.module.css';
import type { SiteSettings } from '@/lib/types';

/* Urgent crisis hotline (§7A.12B). Restrained Ink card on Shell — never a loud
   red alert bar. Email today; tel: shown only when a number exists (§12). */

export default function CrisisHotline({ crisis }: { crisis: SiteSettings['crisis'] }) {
  return (
    <div className={styles.card}>
      <hr className="gold-rule" />
      <p className={styles.label}>Crisis now?</p>
      <a href={`mailto:${crisis.email}`} className={styles.email}>
        {crisis.email}
      </a>
      {crisis.phone && (
        <a href={`tel:${crisis.phone.replace(/[^+\d]/g, '')}`} className={styles.phone}>
          {crisis.phone}
        </a>
      )}
      {crisis.note && <p className={styles.note}>{crisis.note}</p>}
      {crisis.hours && <p className={styles.hours}>{crisis.hours}</p>}
    </div>
  );
}
