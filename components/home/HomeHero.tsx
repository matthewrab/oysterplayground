'use client';

import { useEffect, useState } from 'react';
import Statement from '../brand/GoldDot';
import DotPattern from '../brand/DotPattern';
import CTA from '../ui/CTA';
import styles from './HomeHero.module.css';

/* Home hero (§7.1): full-bleed background video on an Ink ground, Ink scrim,
   gold dot pattern off the top-right, reversed wordmark (in header), headline
   with the final stop in Gold. Reduced-motion / slow connection → static Ink
   poster, no motion. Placeholder footage is a muted, looped YouTube embed (§12). */

const YT_ID = 'unjF5ojfGxQ';
const YT_SRC =
  `https://www.youtube.com/embed/${YT_ID}` +
  `?autoplay=1&mute=1&controls=0&loop=1&playlist=${YT_ID}` +
  `&playsinline=1&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1&fs=0&start=1`;

export default function HomeHero() {
  const [motionOk, setMotionOk] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mq.matches) setMotionOk(true);
  }, []);

  return (
    <section className={`bleed ${styles.hero}`} aria-label="Oyster Group">
      <div className={styles.media} aria-hidden="true">
        {motionOk ? (
          <div className={styles.frame}>
            <iframe
              className={styles.video}
              src={YT_SRC}
              title=""
              tabIndex={-1}
              allow="autoplay; encrypted-media; picture-in-picture"
            />
          </div>
        ) : (
          <div className={styles.poster} />
        )}
        <div className={styles.scrim} />
        <DotPattern className={styles.pattern} cols={26} rows={20} maxWidth="100%" />
      </div>

      <div className={`container ${styles.inner}`}>
        <h1 className={`display ${styles.headline}`}>
          <Statement>Canada’s High-Stakes Advisors.</Statement>
        </h1>
        <p className={styles.lead}>
          Discreet, high-stakes counsel for Canada’s most prominent leaders in business and politics.
        </p>
        <div className={styles.actions}>
          <CTA href="/services" variant="bordered" onInk>
            What we do
          </CTA>
          <CTA href="/crisis" variant="link" onInk>
            In crisis? Reach us now
          </CTA>
        </div>
      </div>
    </section>
  );
}
