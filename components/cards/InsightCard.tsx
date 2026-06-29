import Link from 'next/link';
import { Thumb } from '../Media';
import { resolvePeople, formatDate } from '@/lib/content';
import { INSIGHT_TYPE_LABELS, type Insight } from '@/lib/types';
import styles from './InsightCard.module.css';

/* In the News card (§7.6). Type badge + date + outlet/author. Articles link
   to the on-site detail page; video/news items open the outbound source in a
   new tab with a clear affordance. */

export default function InsightCard({ item }: { item: Insight }) {
  const authors = resolvePeople(item.author);
  const isExternal = item.type !== 'article' && Boolean(item.externalUrl);
  const href = isExternal ? item.externalUrl! : `/insights/${item.slug}`;
  const linkProps = isExternal ? { target: '_blank', rel: 'noreferrer' } : {};

  return (
    <Link href={href} className={styles.card} {...linkProps}>
      <div className={styles.thumb}>
        <Thumb label={item.title} src={item.thumbnail} ratio="16 / 10" />
        <span className={`${styles.badge} ${styles[item.type]}`}>
          {INSIGHT_TYPE_LABELS[item.type]}
        </span>
        {item.type === 'video' && (
          <span className={styles.play} aria-hidden="true">
            ▶
          </span>
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.meta}>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
          {item.outlet && <> · {item.outlet}</>}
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
        {authors.length > 0 && (
          <p className={styles.authors}>{authors.map((a) => a.name).join(', ')}</p>
        )}
      </div>
    </Link>
  );
}
