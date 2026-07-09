import type { Metadata } from 'next';
import Link from 'next/link';
import HomeHero from '@/components/home/HomeHero';
import Statement from '@/components/brand/GoldDot';
import { getServices } from '@/lib/content';
import styles from './page.module.css';

/* PRESERVED ORIGINAL HOMEPAGE (test route /alt, not linked from the nav).
   This is the full-bleed video-hero home that shipped before the editorial
   cover was promoted to `/`. Kept intact for comparison; the global header
   overlays the hero here exactly as it used to on the live home page. */

export const metadata: Metadata = {
  title: 'Home — original video concept',
  robots: { index: false, follow: false },
};

const TAGLINES: Record<string, string> = {
  'crisis-and-issues-management': 'A clear strategy and discreet support — before and during.',
  'corporate-communications': 'Your biggest moments, in a safe pair of hands.',
  'government-advocacy': 'Building the public support that moves decisions.',
  'reputation-management': 'Manage, repair, and enhance your reputation.',
};

export default function OriginalHomePage() {
  const services = getServices();

  return (
    <>
      <HomeHero />

      <section className={styles.intro}>
        <div className="container">
          <hr className={`gold-rule ${styles.rule}`} />
          <h2 className={styles.statement}>
            <Statement>
              Oyster Group drives narratives and protects reputations when it matters most.
            </Statement>
          </h2>

          <div className={styles.whatHead}>
            <p className={styles.eyebrow}>What we do</p>
            <Link href="/services" className={styles.allLink}>
              All services <span aria-hidden="true">→</span>
            </Link>
          </div>

          <ul className={styles.services}>
            {services.map((s) => (
              <li key={s.slug} className={styles.service}>
                <Link href={`/services#${s.slug}`} className={styles.serviceLink}>
                  <span className={styles.serviceTitle}>{s.title}</span>
                  <span className={styles.serviceTag}>{TAGLINES[s.slug] ?? s.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
