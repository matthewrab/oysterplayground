import Link from 'next/link';
import styles from './Pagination.module.css';

/* Pagination that reflects state in the URL (§7A.2). Server-rendered links,
   so it's shareable and works without JS. */

export default function Pagination({
  currentPage,
  totalPages,
  makeHref,
}: {
  currentPage: number;
  totalPages: number;
  makeHref: (page: number) => string;
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      {currentPage > 1 && (
        <Link href={makeHref(currentPage - 1)} className={styles.arrow} rel="prev">
          ← Prev
        </Link>
      )}
      <ul className={styles.pages}>
        {pages.map((p) => (
          <li key={p}>
            <Link
              href={makeHref(p)}
              className={`${styles.page} ${p === currentPage ? styles.active : ''}`}
              aria-current={p === currentPage ? 'page' : undefined}
            >
              {p}
            </Link>
          </li>
        ))}
      </ul>
      {currentPage < totalPages && (
        <Link href={makeHref(currentPage + 1)} className={styles.arrow} rel="next">
          Next →
        </Link>
      )}
    </nav>
  );
}
