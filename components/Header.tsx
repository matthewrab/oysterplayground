'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { useTheme } from './theme/ThemeProvider';
import type { NavLink } from '@/lib/types';
import styles from './Header.module.css';

/* Global header (§6):
   - Slim, minimal. Sticky solid Shell on internal pages.
   - Home: no inline links — a single "Menu" button (right of the crisis
     pill) opens an Ink sidebar from the right with the primary nav set
     large, each item closing on a gold dot. No hairline until scrolled.
   - /alt (the preserved original video home): header overlays the hero,
     transparent with the reversed logo, dropping in solid after ~80px.
   - Persistent "In crisis? →" affordance on every page.
   - Non-home mobile: hamburger → full-screen Ink overlay, focus-trapped. */

export default function Header({
  nav,
  crisisHref = '/crisis',
}: {
  nav: NavLink[];
  crisisHref?: string;
}) {
  const pathname = usePathname();
  const { theme } = useTheme();
  // The preserved video-hero home is the only surface the header overlays.
  const overHero = pathname === '/alt';
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overHero && !isHome) return;
    // Over the hero: drop in after the fold. Home: only used to reveal the
    // hairline once the page is actually scrolled.
    const threshold = overHero ? 80 : 8;
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overHero, isHome]);

  // Close menu on route change.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Menu overlay/sidebar: scroll lock, Esc, focus trap.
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

  // Home sidebar: the five primary links up top, Careers set apart at the
  // bottom (the slot the crisis link used to hold).
  const sidebarMain = nav.filter((l) => l.href !== '/careers');
  const sidebarSecondary = nav.find((l) => l.href === '/careers');

  return (
    <>
      <header
        className={[
          styles.header,
          overHero ? styles.overHero : styles.sticky,
          solid ? styles.solid : styles.transparent,
          isHome && !scrolled ? styles.noline : '',
        ].join(' ')}
        data-solid={solid}
      >
        <div className={`container ${styles.bar}`}>
          <span className={styles.logoWrap}>
            <Logo variant={logoVariant} height={44} priority />
            {/* Invisible anchor over the wordmark's printed gold period — the
                intro splash's gold field lands here (measured via
                getBoundingClientRect). Centroid from the PNG art: (0.971, 0.838). */}
            <span className={styles.navLogoDot} data-nav-logo-dot aria-hidden="true" />
          </span>

          {!isHome && (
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
          )}

          <div className={styles.actions}>
            <Link
              href={crisisHref}
              className={`${styles.crisis} ${isHome ? styles.crisisAlways : ''}`}
            >
              In crisis? <span aria-hidden="true">→</span>
            </Link>

            {isHome ? (
              <button
                type="button"
                className={styles.menuBtn}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
              >
                <MenuIcon />
              </button>
            ) : (
              <button
                type="button"
                className={`${styles.iconBtn} ${styles.hamburger}`}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
              >
                <MenuIcon />
              </button>
            )}
          </div>
        </div>
      </header>

      {isHome ? (
        /* Home: Ink sidebar from the right (§6) */
        <>
          <div
            className={`${styles.scrim} ${menuOpen ? styles.scrimOpen : ''}`}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={menuRef}
            className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ''}`}
            aria-hidden={!menuOpen}
          >
            <div className={styles.sidebarBar}>
              <button
                type="button"
                className={styles.overlayClose}
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                Close
              </button>
            </div>
            <nav className={styles.sidebarNav} aria-label="Primary">
              {sidebarMain.map((link) => (
                <Link key={link.href} href={link.href} className={styles.sidebarLink}>
                  {link.label}
                  <span className="gold-dot" aria-hidden="true">
                    .
                  </span>
                </Link>
              ))}
              {sidebarSecondary && (
                <Link href={sidebarSecondary.href} className={styles.sidebarSecondary}>
                  {sidebarSecondary.label} <span aria-hidden="true">→</span>
                </Link>
              )}
            </nav>
          </div>
        </>
      ) : (
        /* Non-home mobile: full-screen Ink overlay (§6) */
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
          </nav>
        </div>
      )}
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
