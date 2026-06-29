import type { Metadata } from 'next';
import Statement from '@/components/brand/GoldDot';
import CTA from '@/components/ui/CTA';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Not found',
  description: 'The page you were looking for could not be found.',
};

export default function NotFound() {
  return (
    <section className="section">
      <div className={`container ${styles.wrap}`}>
        <p className={styles.code}>Error 404</p>
        <h1 className={`display ${styles.title}`}>
          <Statement>Not found.</Statement>
        </h1>
        <p className={`lead ${styles.body}`}>
          The page you were looking for has moved or never existed. Let’s get you
          back to steadier ground.
        </p>
        <div className={styles.actions}>
          <CTA href="/" variant="bordered">
            Back to home
          </CTA>
          <CTA href="/contact">Get in touch</CTA>
        </div>
      </div>
    </section>
  );
}
