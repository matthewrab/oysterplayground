import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/forms/ContactForm';
import { getSiteSettings } from '@/lib/content';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Oyster Group — strategic communications, government relations and crisis management. General enquiries, careers, and an urgent crisis line, always one step away.',
};

export default function ContactPage() {
  const s = getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch."
        lead="Tell us what you're navigating. We'll point you to the right people — discreetly, and without delay."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <section className="section">
        <div className="container">
          <div className={styles.layout}>
            {/* Left — form */}
            <div className={styles.formCol}>
              <h2 className={`h2 ${styles.heading}`}>Send us a note.</h2>
              <ContactForm />
            </div>

            {/* Right — supporting info */}
            <aside className={styles.infoCol} aria-label="Other ways to reach us">
              <div className={styles.block}>
                <p className="eyebrow">General</p>
                <p className={styles.body}>
                  <a className={styles.link} href={`mailto:${s.general.email}`}>
                    {s.general.email}
                  </a>
                </p>
                <address className={styles.address}>{s.general.address}</address>
              </div>

              <div className={`${styles.block} ${styles.crisis}`}>
                <p className="eyebrow">In a crisis now</p>
                <p className={styles.body}>
                  <a className={styles.link} href={`mailto:${s.crisis.email}`}>
                    {s.crisis.email}
                  </a>
                </p>
                <p className={styles.note}>{s.crisis.note}</p>
                <p className={styles.note}>
                  <Link className={styles.inlineLink} href="/crisis">
                    Visit the crisis page →
                  </Link>
                </p>
              </div>

              <div className={styles.block}>
                <p className="eyebrow">Careers</p>
                <p className={styles.body}>
                  <a className={styles.link} href={`mailto:${s.careersEmail}`}>
                    {s.careersEmail}
                  </a>
                </p>
                <p className={styles.note}>
                  <Link className={styles.inlineLink} href="/careers">
                    Careers →
                  </Link>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
