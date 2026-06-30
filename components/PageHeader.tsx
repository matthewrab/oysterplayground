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
  divider = true,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  ground?: 'shell' | 'ink';
  /** Accepted for compatibility but no longer rendered (breadcrumbs removed). */
  crumbs?: Crumb[];
  pattern?: boolean;
  /** Bottom hairline under the shell band. Set false to flow into the next section. */
  divider?: boolean;
}) {
  return (
    <section
      className={`bleed ${styles.band} ${ground === 'ink' ? styles.ink : styles.shell} ${
        divider ? '' : styles.noDivider
      }`}
    >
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
