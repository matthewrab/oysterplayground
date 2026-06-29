import Link from 'next/link';
import styles from './FilterBar.module.css';

/* Accessible filter control (§7A.2). Server-rendered real links that set a
   query param — works without JS, keyboard-operable, SSG-friendly. The active
   value and current params are passed in from the page's searchParams so views
   stay shareable and back-button-safe. */

export interface FilterOption {
  label: string;
  value: string;
}

export default function FilterBar({
  param,
  options,
  active,
  basePath,
  currentParams = {},
  allLabel = 'All',
  label,
}: {
  param: string;
  options: FilterOption[];
  active: string;
  basePath: string;
  currentParams?: Record<string, string | undefined>;
  allLabel?: string;
  label: string;
}) {
  const hrefFor = (value: string) => {
    const next = new URLSearchParams();
    for (const [k, v] of Object.entries(currentParams)) {
      if (v && k !== param && k !== 'page') next.set(k, v);
    }
    if (value) next.set(param, value);
    const qs = next.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <nav className={styles.bar} aria-label={label}>
      <Link
        href={hrefFor('')}
        className={`${styles.chip} ${active === '' ? styles.active : ''}`}
        aria-current={active === '' ? 'true' : undefined}
      >
        {allLabel}
      </Link>
      {options.map((o) => (
        <Link
          key={o.value}
          href={hrefFor(o.value)}
          className={`${styles.chip} ${active === o.value ? styles.active : ''}`}
          aria-current={active === o.value ? 'true' : undefined}
        >
          {o.label}
        </Link>
      ))}
    </nav>
  );
}
