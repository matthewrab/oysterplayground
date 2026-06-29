import Link from 'next/link';
import styles from './CTA.module.css';

/* Understated controls (§9). Default is a text link with a left-growing
   underline. 'bordered' is a thin Ink-bordered button. 'gold' is the single
   filled-Gold control reserved for the most important CTA per page — never
   Ink text on gold, so it uses the gold-disc arrow pattern. */

type Variant = 'link' | 'bordered' | 'gold';

export default function CTA({
  href,
  children,
  variant = 'link',
  onInk = false,
  external = false,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  onInk?: boolean;
  external?: boolean;
  className?: string;
}) {
  const cls = [styles.cta, styles[variant], onInk ? styles.onInk : '', className]
    .filter(Boolean)
    .join(' ');

  const inner =
    variant === 'gold' ? (
      <>
        <span>{children}</span>
        <span className={styles.disc} aria-hidden="true">
          →
        </span>
      </>
    ) : variant === 'link' ? (
      <>
        <span className={styles.label}>{children}</span>
        <span aria-hidden="true" className={styles.arrow}>
          →
        </span>
      </>
    ) : (
      children
    );

  const props = external ? { target: '_blank', rel: 'noreferrer' } : {};
  return (
    <Link href={href} className={cls} {...props}>
      {inner}
    </Link>
  );
}
