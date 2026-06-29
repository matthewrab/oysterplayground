'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { useTheme } from './theme/ThemeProvider';
import type { NavLink } from '@/lib/types';
import styles from './Header.module.css';

/* Global header (§6, §2.3, §7A.5):
   - Slim, minimal. Over the home hero it starts transparent with the
     reversed logo, then turns solid Shell + ink logo after ~80px.
   - Persistent "In crisis? →" affordance on every page.
   - Mobile: full-screen Ink overlay, focus-trapped, Esc to close.
   - Search overlay trigger. */

export default function Header({
  nav,
  crisisHref = '/crisis',
}: {
  nav: NavLink[];
  crisisHref?: string;
}) {
  const pathname = usePathname();
  const { theme } = useTheme();
  // The home video hero is the only surface the header overlays (§7.1).
  const overHero = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overHero]);

  // Close menu on route change.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Mobile overlay: scroll lock, Esc, focus trap.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    const node = menuRef.current;
    const focusables = node?.querySelectorAll<HTMLElement>('a, button');
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
      if (e.key === 'Tab' && focusables && focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const solid = !overHero || scrolled;
  // In dark mode the header ground is always dark, so the reversed (shell) mark
  // is correct in every state; in light mode it follows the solid/transparent state.
  const logoVariant = theme === 'dark' ? 'reversed' : solid ? 'ink' : 'reversed';
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header
        className={[
          styles.header,
          overHero ? styles.overHero : styles.sticky,
          solid ? styles.solid : styles.transparent,
        ].join(' ')}
        data-solid={solid}
      >
        <div className={`container ${styles.bar}`}>
          <Logo variant={logoVariant} height={44} priority />

          <nav className={styles.nav} aria-label="Primary">
            {nav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${isActive(link.href) ? styles.active : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link href={crisisHref} className={styles.crisis}>
              In crisis? <span aria-hidden="true">→</span>
            </Link>

            <button
              type="button"
              className={`${styles.iconBtn} ${styles.hamburger}`}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen overlay on Ink (§6) */}
      <div
        ref={menuRef}
        className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className={`container ${styles.overlayBar}`}>
          <Logo variant="reversed" height={44} href="/" />
          <button
            type="button"
            className={styles.overlayClose}
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            Close
          </button>
        </div>
        <nav className={styles.overlayNav} aria-label="Mobile">
          {nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.overlayLink} ${isActive(link.href) ? styles.overlayActive : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href={crisisHref} className={styles.overlayCrisis}>
            In crisis? <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
    </svg>
  );
}
