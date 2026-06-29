import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';
import CTA from '@/components/ui/CTA';
import RelatedStrip from '@/components/RelatedStrip';
import { getInsights, getInsightBySlug, resolvePeople, formatDate } from '@/lib/content';
import { INSIGHT_TYPE_LABELS } from '@/lib/types';
import styles from './insight-detail.module.css';

/* T4 — In the News detail (§7.6, §7A.7). Articles read on-site; video items
   embed inline; external news/op-eds link out to the source. */

export async function generateStaticParams() {
  return getInsights().map((i) => ({ slug: i.slug }));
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
  const insight = getInsightBySlug(slug);
  if (!insight) return { title: 'Not found' };
  return {
    title: insight.title,
    description: insight.excerpt,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);
  if (!insight) notFound();

  const authors = resolvePeople(insight.author);

  const related = getInsights()
    .filter(
      (i) =>
        i.slug !== slug &&
        i.sectorTags.some((t) => insight.sectorTags.includes(t)),
    )
    .slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={`${INSIGHT_TYPE_LABELS[insight.type]} · ${formatDate(insight.date)}`}
        title={withStop(insight.title)}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Insights', href: '/insights' },
          { label: insight.title },
        ]}
      />

      <section className="section">
        <div className="container">
          {authors.length > 0 && (
            <p className={`secondary ${styles.byline}`}>
              {authors.map((a, i) => (
                <span key={a.slug}>
                  {i > 0 && ', '}
                  <Link href={`/people/${a.slug}`} className={styles.author}>
                    {a.name}
                  </Link>
                </span>
              ))}
            </p>
          )}

          {insight.videoEmbed && (
            <div className={styles.video}>
              <iframe
                src={insight.videoEmbed}
                title={insight.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className={styles.iframe}
              />
            </div>
          )}

          <p className={`lead ${styles.excerpt}`}>{insight.excerpt}</p>

          {insight.type === 'article' && insight.body && insight.body.length > 0 && (
            <div className={styles.body}>
              <Prose blocks={insight.body} />
            </div>
          )}

          {insight.externalUrl && (
            <div className={styles.outbound}>
              <CTA href={insight.externalUrl} external>
                {insight.type === 'video' ? 'Watch' : 'Read'}
                {insight.outlet ? ` at ${insight.outlet}` : ' the full piece'}
              </CTA>
            </div>
          )}
        </div>
      </section>

      <RelatedStrip insights={related} />
    </>
  );
}
