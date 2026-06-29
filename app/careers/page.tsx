import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { getSiteSettings } from '@/lib/content';
import styles from './careers.module.css';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Oyster Group accepts only the best in politics, business and media — because we offer the best. If that’s you, introduce yourself.',
};

export default function CareersPage() {
  const s = getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="For the best in the business."
        lead="We are a small firm by design, trusted with Canada’s most sensitive moments."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
      />

      <section className={styles.section}>
        <div className="container">
          <div className={styles.body}>
            <hr className="gold-rule" />
            <p className={styles.lead}>
              Oyster Group accepts only the best in politics, business and media — because we
              offer the best.
            </p>
            <p>
              We don’t post a list of openings. The people who thrive here are the ones who seek
              us out: senior operators who have already been in the room when it mattered, who
              understand discretion, and who do their finest work under pressure. We hire rarely,
              and deliberately.
            </p>
            <p>
              If that describes you, introduce yourself — tell us what you’ve navigated and what
              you’d bring. Every note is read in confidence.
            </p>
            <a href={`mailto:${s.careersEmail}`} className={styles.email}>
              {s.careersEmail}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
