import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { getSiteSettings } from '@/lib/content';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Ready when you are. Oyster Group is available on-call for your most pressing issues — general enquiries, careers, and an urgent crisis line.',
};

export default function ContactPage() {
  const s = getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Ready when you are."
        lead="We’re available on-call for your most pressing issues. Get in touch:"
        divider={false}
      />

      <section className={styles.section}>
        <div className="container">
          <div className={styles.boxes}>
            <div className={styles.block}>
              <p className="eyebrow">General</p>
              <a className={styles.email} href={`mailto:${s.general.email}`}>
                {s.general.email}
              </a>
              <address className={styles.address}>{s.general.address}</address>
            </div>

            <div className={styles.block}>
              <p className="eyebrow">In a crisis now</p>
              <a className={styles.email} href={`mailto:${s.crisis.email}`}>
                {s.crisis.email}
              </a>
            </div>

            <div className={styles.block}>
              <p className="eyebrow">Careers</p>
              <a className={styles.email} href={`mailto:${s.careersEmail}`}>
                {s.careersEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
