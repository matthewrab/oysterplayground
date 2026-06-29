import Link from 'next/link';
import ServiceIcon from './icons/ServiceIcon';
import Reveal from './Reveal';
import type { Service } from '@/lib/types';
import styles from './ServicesList.module.css';

/* Editorial service list (§7.3): each row a gold rule + line icon + title +
   one-line description + sub-capability list, hairline dividers between rows,
   each linking to its detail page. */

export default function ServicesList({ services }: { services: Service[] }) {
  return (
    <ul className={styles.list}>
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={i * 60}>
          <Link href={`/services/${s.slug}`} className={styles.row}>
            <div className={styles.icon}>
              <ServiceIcon name={s.icon} />
            </div>
            <div className={styles.main}>
              <hr className={`gold-rule ${styles.rule}`} />
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.summary}>{s.summary}</p>
              <ul className={styles.caps}>
                {s.subCapabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
