import Statement from './brand/GoldDot';
import CTA from './ui/CTA';
import styles from './SectionHead.module.css';

/* Section intro: gold rule + eyebrow + title (gold-dot close) + optional
   onward link. Left-aligned editorial default (§8). */

export default function SectionHead({
  eyebrow,
  title,
  intro,
  linkHref,
  linkLabel,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  linkHref?: string;
  linkLabel?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`${styles.head} ${align === 'center' ? styles.center : ''}`}>
      <div className={styles.lead}>
        <hr className={`gold-rule ${styles.rule}`} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className={`h2 ${styles.title}`}>
          <Statement>{title}</Statement>
        </h2>
        {intro && <p className={`${styles.intro} secondary`}>{intro}</p>}
      </div>
      {linkHref && linkLabel && (
        <div className={styles.link}>
          <CTA href={linkHref}>{linkLabel}</CTA>
        </div>
      )}
    </div>
  );
}
