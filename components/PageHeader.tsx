import Statement from './brand/GoldDot';
import DotPattern from './brand/DotPattern';
import styles from './PageHeader.module.css';

/* Compact internal-page header band (§2.2). Shell by default, or Ink for
   high-impact sections (crisis). Display title closing on the gold dot.
   Video is home-only — internal headers are static bands. */

export interface Crumb {
  label: string;
  href?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  lead,
  ground = 'shell',
  pattern = false,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  ground?: 'shell' | 'ink';
  /** Accepted for compatibility but no longer rendered (breadcrumbs removed). */
  crumbs?: Crumb[];
  pattern?: boolean;
}) {
  return (
    <section className={`bleed ${styles.band} ${ground === 'ink' ? styles.ink : styles.shell}`}>
      {pattern && ground === 'ink' && <DotPattern className={styles.pattern} />}
      <div className={`container ${styles.inner}`}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <hr className={`gold-rule ${styles.rule}`} />
        <h1 className={`display ${styles.title}`}>
          <Statement>{title}</Statement>
        </h1>
        {lead && <p className={`lead ${styles.lead}`}>{lead}</p>}
      </div>
    </section>
  );
}
