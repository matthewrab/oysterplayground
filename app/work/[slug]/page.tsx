import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import { Thumb } from '@/components/Media';
import RelatedStrip from '@/components/RelatedStrip';
import {
  getWork,
  getWorkBySlug,
  resolvePeople,
  resolveInsights,
} from '@/lib/content';
import styles from './work-detail.module.css';

/* T4 — Work / case study detail (§7.4, §7A.7). Focused single-column read:
   challenge / approach / outcome, a metrics row, and a related strip. */

export async function generateStaticParams() {
  return getWork().map((w) => ({ slug: w.slug }));
}

/** Append a gold-dot full stop only if the title doesn't already end in punctuation. */
function withStop(title: string): string {
  return /[.!?]$/.test(title.trim()) ? title : `${title}.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return { title: 'Work not found' };
  return {
    title: work.title,
    description: work.outcome,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  const eyebrow = work.sector + (work.anonymised ? ' · Anonymised' : '');

  return (
    <>
      <PageHeader
        eyebrow={eyebrow}
        title={withStop(work.title)}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work', href: '/work' },
          { label: work.title },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className={styles.hero}>
            <Thumb label={work.title} src={work.heroImage} ratio="16 / 9" />
          </div>

          <div className={styles.blocks}>
            <div className={styles.block}>
              <p className="eyebrow">Challenge</p>
              <p className={styles.copy}>{work.challenge}</p>
            </div>
            <div className={styles.block}>
              <p className="eyebrow">Approach</p>
              <p className={styles.copy}>{work.approach}</p>
            </div>
            <div className={styles.block}>
              <p className="eyebrow">Outcome</p>
              <p className={styles.copy}>{work.outcome}</p>
            </div>
          </div>

          {work.metrics.length > 0 && (
            <div className={styles.metrics}>
              {work.metrics.map((m) => (
                <div key={m.label} className={styles.metric}>
                  <hr className="gold-rule" />
                  <p className={styles.value}>{m.value}</p>
                  <p className={`muted ${styles.metricLabel}`}>{m.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <RelatedStrip
        people={resolvePeople(work.relatedPeople)}
        insights={resolveInsights(work.relatedInsights)}
      />
    </>
  );
}
