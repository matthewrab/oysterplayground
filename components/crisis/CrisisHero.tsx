'use client';

import { useEffect, useState } from 'react';
import CTA from '../ui/CTA';
import DotPattern from '../brand/DotPattern';
import styles from './CrisisHero.module.css';

/* Crisis hero (§7A.12A): "Are you ready for a [word]?" — the bracketed word
   cycles on a calm fade+slide loop. Reduced-motion → static representative
   word + an accessible static sentence. The rotator is aria-hidden and paused
   on hover/focus. The cycling word is the one animated accent (Gold). */

export default function CrisisHero({
  words,
  crisisEmail,
}: {
  words: string[];
  crisisEmail: string;
}) {
  const [i, setI] = useState(0);
  const [motion, setMotion] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!motion || paused) return;
    // Composed pace — a slow, deliberate fade, not a quick pulse (§brief: calm).
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2800);
    return () => clearInterval(t);
  }, [motion, paused, words.length]);

  return (
    <section className={`bleed ${styles.hero}`}>
      <DotPattern className={styles.pattern} cols={16} rows={12} />
      <div className={`container ${styles.inner}`}>
        <p className={styles.eyebrow}>Crisis Management</p>
        <h1 className={`display ${styles.headline}`}>
          <span className={styles.lineOne}>Are you ready for a</span>
          {/* Decorative rotator — hidden from assistive tech (the full sentence
              is exposed below). Not focusable: a focusable aria-hidden element is
              a WCAG trap. Pauses on hover so a reader can rest on a word. */}
          <span
            className={styles.rotator}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-hidden="true"
          >
            <span key={i} className={styles.word}>
              {motion ? words[i] : words[0]}
            </span>
            <span className={styles.q}>?</span>
          </span>
        </h1>

        {/* Accessible static sentence for screen readers (rotator is hidden). */}
        <p className="visually-hidden">
          Are you ready for a {words.slice(0, -1).join(', a ')}, or a {words[words.length - 1]}?
        </p>

        <p className={styles.lead}>
          When it happens, every minute counts. We’ve been on the front lines of Canada’s most
          high-stakes issues.
        </p>

        <div className={styles.actions}>
          <CTA href={`mailto:${crisisEmail}`} variant="gold" onInk external>
            Reach the crisis line
          </CTA>
          <CTA href="#readiness-quiz" variant="link" onInk>
            Take the readiness quiz
          </CTA>
        </div>
      </div>
    </section>
  );
}
