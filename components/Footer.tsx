'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getSiteSettings } from '@/lib/content';
import ThemeToggle from './theme/ThemeToggle';
import styles from './Footer.module.css';

/* Footer — a single slim Ink bar: copyright, legal links, the crisis
   affordance, and the LinkedIn mark (white). The crisis link is hidden on the
   home page (which already surfaces the crisis path twice). */

export default function Footer() {
  const s = getSiteSettings();
  const year = 2026;
  const isHome = usePathname() === '/';

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.land}`}>
        <p className={styles.landText}>
          Oyster Group works on the traditional territory of many nations, including the
          Mississaugas of the Credit, the Anishnabeg, the Chippewa, the Haudenosaunee and the
          Wendat peoples — land now home to many diverse First Nations, Inuit and Métis. Toronto is
          covered by Treaty 13 with the Mississaugas of the Credit.
        </p>
      </div>

      <div className={`container ${styles.bar}`}>
        <p className={styles.copy}>© {year} Oyster Group</p>

        <nav className={styles.links} aria-label="Footer">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Accessibility</Link>
          {!isHome && (
            <Link href="/crisis" className={styles.crisis}>
              In a crisis <span aria-hidden="true">→</span>
            </Link>
          )}
        </nav>

        <div className={styles.right}>
          <a
            href={s.social[0]?.href}
            target="_blank"
            rel="noreferrer"
            aria-label="Oyster Group on LinkedIn"
            className={styles.linkedin}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
            </svg>
          </a>
          <ThemeToggle className={styles.toggle} />
        </div>
      </div>
    </footer>
  );
}
