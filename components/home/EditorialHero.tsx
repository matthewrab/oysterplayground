'use client';

import { useEffect, useRef, useState } from 'react';
import DotPattern from '@/components/brand/DotPattern';
import CTA from '@/components/ui/CTA';
import styles from './EditorialHero.module.css';

/* Home hero — "the editorial cover" (§7.1). Opens on warm Shell like a
   typeset front page: the headline rises line-by-line from behind an
   invisible crop, the lead and CTAs drift up after it, and the footage plays
   inside a tall hairline-bordered panel on the right with the gold dot
   pattern off its corner and a gentle scroll parallax.

   Reduced motion → everything renders in place, static poster, no parallax. */

const YT_ID = 'unjF5ojfGxQ';
const YT_SRC =
  `https://www.youtube.com/embed/${YT_ID}` +
  `?autoplay=1&mute=1&controls=0&loop=1&playlist=${YT_ID}` +
  `&playsinline=1&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1&fs=0&start=1`;

/* The live headline, broken for scale: "Canada's High-Stakes Advisors." */
const LINES = ['Canada’s', 'High-Stakes', 'Advisors.'];
const LINE_STAGGER = 130; // ms between line reveals

export default function EditorialHero() {
  // 'pending' (SSR) → 'animate' | 'static' (prefers-reduced-motion) on mount.
  const [mode, setMode] = useState<'pending' | 'animate' | 'static'>('pending');
  const [ready, setReady] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMode(reduced ? 'static' : 'animate');
    if (reduced) return;

    // If the intro splash is playing, hold the reveal until it signals the gold
    // is clearing (its "0.55s into the shrink" cue) so the headline rises as one
    // continuous motion rather than finishing hidden behind the overlay.
    if (document.documentElement.dataset.intro === 'play') {
      const onCue = () => setReady(true);
      window.addEventListener('oyster:intro-hero', onCue, { once: true });
      return () => window.removeEventListener('oyster:intro-hero', onCue);
    }

    // No intro (repeat visit / other): a short timeout (not rAF — paused in
    // background tabs) so the hidden initial state paints before transitions.
    const t = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Gentle scroll parallax on the panel media: drifts with the panel's
  // position relative to the viewport centre. rAF-driven, killed for
  // reduced motion, cheap enough to run on scroll only.
  useEffect(() => {
    if (mode !== 'animate') return;
    const panel = panelRef.current;
    const media = mediaRef.current;
    if (!panel || !media) return;

    let raf = 0;
    const apply = () => {
      raf = 0;
      const rect = panel.getBoundingClientRect();
      const viewportCentre = window.innerHeight / 2;
      const panelCentre = rect.top + rect.height / 2;
      // -1 (panel low) … +1 (panel high); ±4% drift, overscan absorbs it.
      const t = Math.max(-1, Math.min(1, (viewportCentre - panelCentre) / viewportCentre));
      media.style.transform = `scale(1.12) translateY(${(t * 4).toFixed(2)}%)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [mode]);

  const stateClass =
    mode === 'static' ? styles.static : ready ? styles.ready : '';

  return (
    <section className={`${styles.hero} ${stateClass}`} aria-label="Oyster Group">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 className={styles.headline}>
            <span className="visually-hidden">Canada’s High-Stakes Advisors.</span>
            <span aria-hidden="true">
              {LINES.map((line, i) => {
                const last = i === LINES.length - 1;
                return (
                  <span key={i} className={styles.lineMask}>
                    <span
                      className={styles.lineInner}
                      style={{ transitionDelay: `${i * LINE_STAGGER}ms` }}
                    >
                      {last && line.endsWith('.') ? (
                        <>
                          {line.slice(0, -1)}
                          <span className="gold-dot">.</span>
                        </>
                      ) : (
                        line
                      )}
                    </span>
                  </span>
                );
              })}
            </span>
          </h1>

          <p className={`${styles.lead} ${styles.fadeUp}`} style={{ transitionDelay: '650ms' }}>
            Discreet, trusted counsel for Canadian leaders facing their most consequential
            moments.
          </p>

          <div className={`${styles.actions} ${styles.fadeUp}`} style={{ transitionDelay: '800ms' }}>
            <CTA href="/services" variant="bordered">
              What we do
            </CTA>
            <CTA href="/crisis" variant="link">
              Reach us now
            </CTA>
          </div>
        </div>

        <div ref={panelRef} className={styles.panel} aria-hidden="true">
          <div ref={mediaRef} className={styles.media}>
            {mode === 'animate' ? (
              <iframe
                className={styles.video}
                src={YT_SRC}
                title=""
                tabIndex={-1}
                allow="autoplay; encrypted-media; picture-in-picture"
              />
            ) : (
              <div className={styles.poster} />
            )}
          </div>
          <DotPattern className={styles.pattern} cols={16} rows={12} maxWidth="70%" />
        </div>
      </div>
    </section>
  );
}
