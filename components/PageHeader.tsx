import Statement from './brand/GoldDot';
import DotPattern from './brand/DotPattern';
import CyclingWord from './brand/CyclingWord';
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
  cyclingWords,
  lead,
  ground = 'shell',
  pattern = false,
  divider = true,
}: {
  eyebrow?: string;
  title: string;
  /** Optional — when present, title is a fixed prefix and this list cycles
      after it (e.g. "We lead on" + "Crisis and Issues Management" / …). */
  cyclingWords?: string[];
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
          {cyclingWords && cyclingWords.length > 0 ? (
            <span aria-hidden="true">
              {title}{' '}
              <span className={styles.cyclingLine}>
                <CyclingWord words={cyclingWords} />
                <span className="gold-dot">.</span>
              </span>
            </span>
          ) : (
            <Statement>{title}</Statement>
          )}
        </h1>
        {cyclingWords && cyclingWords.length > 0 && (
          <p className="visually-hidden">
            {title} {cyclingWords.slice(0, -1).join(', ')}, or {cyclingWords[cyclingWords.length - 1]}.
          </p>
        )}
        {lead && <p className={`lead ${styles.lead}`}>{lead}</p>}
      </div>
    </section>
  );
}
