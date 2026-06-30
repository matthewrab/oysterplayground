import ServiceIcon from '../icons/ServiceIcon';
import Reveal from '../Reveal';
import type { Service } from '@/lib/types';
import styles from './ServicesShowcase.module.css';

/* Services as a 2×2 grid of content boxes — each carries its full description
   inline (no pop-up). The icon sits beside the title; boxes reveal on scroll.
   Emits ItemList/Service JSON-LD so the offering is legible to search + AI. */

export default function ServicesShowcase({ services }: { services: Service[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: s.title,
        description: s.summary,
        serviceType: s.title,
        provider: { '@type': 'Organization', name: 'Oyster Group' },
        areaServed: 'CA',
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={styles.grid}>
        {services.map((s, i) => (
          <Reveal as="article" key={s.slug} delay={i * 70} className={styles.box}>
            <div id={s.slug} className={styles.anchor} />
            <header className={styles.head}>
              <span className={styles.icon}>
                <ServiceIcon name={s.icon} />
              </span>
              <h2 className={styles.title}>{s.title}</h2>
            </header>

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
          </Reveal>
        ))}
      </div>
    </>
  );
}
