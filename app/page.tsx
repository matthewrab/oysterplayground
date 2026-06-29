import Link from 'next/link';
import HomeHero from '@/components/home/HomeHero';
import Statement from '@/components/brand/GoldDot';
import styles from './page.module.css';

/* Home (§7): a bold hero, then ONE restrained beat — the positioning statement
   (§7.2) with onward pathways. Enough to say who we are and give a reason to
   scroll, without crowding the frame. */

const PATHS = [
  { label: 'Who we are', href: '/about' },
  { label: 'What we do', href: '/services' },
  { label: 'Crisis management', href: '/crisis' },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className={styles.positioning}>
        <div className="container">
          <hr className={`gold-rule ${styles.rule}`} />
          <p className={styles.statement}>
            <Statement>
              Oyster Group drives narratives and protects reputations when it matters most.
            </Statement>
          </p>
          <p className={styles.support}>
            A strategic communications, government relations and crisis management firm — trusted
            by Canada’s most prominent leaders in business and politics.
          </p>
          <nav className={styles.paths} aria-label="Explore">
            {PATHS.map((p) => (
              <Link key={p.href} href={p.href} className={styles.path}>
                <span>{p.label}</span>
                <span aria-hidden="true" className={styles.arrow}>→</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
