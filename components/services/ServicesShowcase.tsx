'use client';

import { useEffect, useState } from 'react';
import ServiceIcon from '../icons/ServiceIcon';
import Reveal from '../Reveal';
import type { Service } from '@/lib/types';
import styles from './ServicesShowcase.module.css';

/* Services as a stack of full-width horizontal rows. Each row collapses to its
   title; clicking expands it to reveal the detail. The toggle is the gold plus
   (§5.2 gold-dot device) that morphs into a dot when open. Emits ItemList/
   Service JSON-LD so the offering stays legible to search + AI. */

export default function ServicesShowcase({ services }: { services: Service[] }) {
  const [open, setOpen] = useState<Set<string>>(new Set());

  // Deep links (/services#slug — e.g. from the About "What we do" list) open
  // the matching row on load and scroll it into view.
  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    if (slug && services.some((s) => s.slug === slug)) {
      setOpen((prev) => new Set(prev).add(slug));
      requestAnimationFrame(() =>
        document.getElementById(slug)?.scrollIntoView({ block: 'start' }),
      );
    }
  }, [services]);

  const toggle = (slug: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });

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
      <div className={styles.list}>
        {services.map((s, i) => {
          const isOpen = open.has(s.slug);
          const panelId = `svc-${s.slug}`;
          return (
            <Reveal
              as="article"
              key={s.slug}
              delay={i * 60}
              className={`${styles.row} ${isOpen ? styles.rowOpen : ''}`}
            >
              <span id={s.slug} className={styles.anchor} />
              <h2 className={styles.heading}>
                <button
                  type="button"
                  className={styles.head}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(s.slug)}
                >
                  <span className={styles.icon}>
                    <ServiceIcon name={s.icon} />
                  </span>
                  <span className={styles.title}>{s.title}</span>
                  <span
                    className={`${styles.toggle} ${isOpen ? styles.toggleOpen : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </h2>

              <div id={panelId} className={styles.panel} inert={!isOpen}>
                <div className={styles.panelInner}>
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
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
