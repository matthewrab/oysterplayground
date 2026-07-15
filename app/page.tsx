import Link from 'next/link';
import EditorialHero from '@/components/home/EditorialHero';
import Statement from '@/components/brand/GoldDot';
import { getServices } from '@/lib/content';
import styles from './page.module.css';

/* Home (§7): the "editorial cover" hero — warm Shell ground, broadsheet-scale
   headline, footage contained in a hairline panel — then ONE substantive beat
   on the same two-column grid: positioning statement left, services right.
   (The original video-hero home is preserved at /alt for comparison.) */

const TAGLINES: Record<string, string> = {
  'crisis-and-issues-management': 'A clear strategy and discreet support — before and during.',
  'corporate-communications': 'Your biggest moments, in a safe pair of hands.',
  'government-advocacy': 'Building the public support that moves decisions.',
  'reputation-management': 'Manage, repair, and enhance your reputation.',
  'media-training-and-coaching': 'Clear, credible, and in command when the cameras roll.',
};

export default function HomePage() {
  const services = getServices();

  return (
    <>
      <EditorialHero />

      <section className={styles.intro}>
        <div className={`container ${styles.grid}`}>
          <div>
            <hr className={`gold-rule ${styles.rule}`} />
            <h2 className={styles.statement}>
              <Statement>
                Oyster Group drives narratives and protects reputations when it matters most.
              </Statement>
            </h2>
          </div>

          <div>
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
            <Link href="/services" className={styles.allLink}>
              All services <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
