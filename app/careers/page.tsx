import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { getSiteSettings } from '@/lib/content';
import styles from './careers.module.css';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Oyster Group hires rarely, and only the best in politics, business and media. If you believe you’d be the exception, introduce yourself.',
};

export default function CareersPage() {
  const s = getSiteSettings();

  return (
    <>
      <PageHeader
        title="For those ready to tackle Canada’s biggest problems."
        lead="Oyster Group is a bespoke group of experts ready to operate on the front-lines of complex, sensitive, and high-stakes issues. We only work with the best, because it is what our clients expect."
        ground="ink"
        divider={false}
      />

      <section className={styles.section}>
        <div className="container">
          <div className={styles.cols}>
            <div className={styles.col}>
              <h2 className={styles.colLabel}>What we look for</h2>
              <p className={styles.colBody}>
                Judgment before credentials. People who read a situation quickly, hold a confidence
                completely, and stay calm when the stakes are highest. Here, discretion isn’t a
                policy — it’s a temperament.
              </p>
            </div>
            <div className={styles.col}>
              <h2 className={styles.colLabel}>The work</h2>
              <p className={styles.colBody}>
                You’ll advise prominent leaders through their most consequential moments — crises,
                contested decisions, landmark announcements — alongside a senior team that expects
                the best of itself. The work is demanding, varied, and rarely dull.
              </p>
            </div>
          </div>

          <div className={styles.apply}>
            <h2 className={styles.applyLabel}>Ready to join us?</h2>
            <p className={styles.applyText}>
              There may not be an opening today. If you believe you’d be the exception, write to us.
              Every note is read in confidence.
            </p>
            <a href={`mailto:${s.careersEmail}`} className={styles.email}>
              {s.careersEmail}
            </a>
            <p className={styles.equity}>
              Oyster Group welcomes applications from people of all backgrounds.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
