import styles from './Media.module.css';

/* All imagery outside the hero is monochrome/duotone toward Ink (§9).
   Real images run through the Sanity pipeline later; for now we render
   on-brand tonal placeholders so the layout and treatment are real. */

function initials(name: string): string {
  return name
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

// Deterministic tone so cards vary subtly but stay in the Ink family.
function tone(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 100;
  return h;
}

export function Portrait({
  name,
  src,
  fullColor = false,
}: {
  name: string;
  src?: string;
  fullColor?: boolean;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <div className={`${styles.frame} ${fullColor ? '' : styles.duotone}`}>
        <img src={src} alt={name} className={styles.img} />
      </div>
    );
  }
  return (
    <div className={`${styles.frame} ${styles.placeholder}`} aria-hidden="true">
      <span className={styles.initials}>{initials(name)}</span>
    </div>
  );
}

export function Thumb({
  label,
  src,
  ratio = '16 / 10',
}: {
  label: string;
  src?: string;
  ratio?: string;
}) {
  const t = tone(label);
  if (src) {
    // Full colour imagery (the duotone treatment has been retired).
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <div className={styles.frame} style={{ aspectRatio: ratio }}>
        <img src={src} alt={label} className={styles.img} />
      </div>
    );
  }
  return (
    <div
      className={`${styles.frame} ${styles.placeholder}`}
      style={{ aspectRatio: ratio, ['--tone' as string]: `${10 + (t % 22)}%` }}
      aria-hidden="true"
    >
      <span className={styles.mark} />
    </div>
  );
}
