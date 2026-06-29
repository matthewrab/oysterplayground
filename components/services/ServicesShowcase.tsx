import ServiceIcon from '../icons/ServiceIcon';
import type { Service } from '@/lib/types';
import styles from './ServicesShowcase.module.css';

/* Services as a 2×2 grid of content boxes — each carries its full description
   inline (no pop-up). Numbered, with the line icon and sub-capabilities. */

export default function ServicesShowcase({ services }: { services: Service[] }) {
  return (
    <div className={styles.grid}>
      {services.map((s, i) => (
        <article key={s.slug} id={s.slug} className={styles.box}>
          <header className={styles.head}>
            <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.icon}>
              <ServiceIcon name={s.icon} />
            </span>
          </header>

          <h2 className={styles.title}>{s.title}</h2>
          <p className={styles.summary}>{s.summary}</p>

          <div className={styles.body}>
            {s.body.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </div>

          <ul className={styles.caps}>
            {s.subCapabilities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
