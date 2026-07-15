'use client';

import { useEffect, useState } from 'react';
import styles from './CyclingWord.module.css';

/* A small, standalone cycling word — the same calm fade+slide pattern proven
   on the crisis hero, implemented independently so pages other than /crisis
   can use it without any shared code (and without touching CrisisHero.tsx).
   Reduced motion → renders a static first word, no interval. */

export default function CyclingWord({
  words,
  intervalMs = 2800,
}: {
  words: string[];
  intervalMs?: number;
}) {
  const [i, setI] = useState(0);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    setMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!motion) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), intervalMs);
    return () => clearInterval(t);
  }, [motion, words.length, intervalMs]);

  return (
    <span key={i} className={styles.word}>
      {motion ? words[i] : words[0]}
    </span>
  );
}
