import Link from 'next/link';
import { Thumb } from '../Media';
import { resolvePeople, formatDate } from '@/lib/content';
import { INSIGHT_TYPE_LABELS, type Insight } from '@/lib/types';
import styles from './InsightCard.module.css';

/* In the News card (§7.6). Typographic by default — a media appearance with no
   real still is better shown as a clean editorial line than a grey box. When a
   genuine thumbnail exists (an outlet still does credibility work), it renders.
   Articles link to the on-site detail; video/news items open the source. */

export default function InsightCard({ item }: { item: Insight }) {
  const authors = resolvePeople(item.author);
  const isExternal = item.type !== 'article' && Boolean(item.externalUrl);
  const href = isExternal ? item.externalUrl! : `/insights/${item.slug}`;
  const linkProps = isExternal ? { target: '_blank', rel: 'noreferrer' } : {};
  const hasImage = Boolean(item.thumbnail);

  return (
    <Link href={href} className={styles.card} {...linkProps}>
      {hasImage && (
        <div className={styles.thumb}>
          <Thumb label={item.title} src={item.thumbnail} ratio="16 / 10" />
          {item.type === 'video' && (
            <span className={styles.play} aria-hidden="true">
              ▶
            </span>
          )}
        </div>
      )}
      <div className={styles.body}>
        <p className={styles.meta}>
          <span className={`${styles.type} ${styles[item.type]}`}>
            {item.type === 'video' && <span aria-hidden="true">▶ </span>}
            {INSIGHT_TYPE_LABELS[item.type]}
          </span>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
          {item.outlet && <span className={styles.outlet}>{item.outlet}</span>}
        </p>
        <h3 className={styles.title}>
          {item.title}
          {isExternal && (
            <span className={styles.ext} aria-label="opens in a new tab">
              {' '}
              ↗
            </span>
          )}
        </h3>
        <p className={styles.excerpt}>{item.excerpt}</p>
        {authors.length > 0 && (
          <p className={styles.authors}>{authors.map((a) => a.name).join(', ')}</p>
        )}
      </div>
    </Link>
  );
}
