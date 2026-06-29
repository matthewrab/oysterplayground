import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import InsightCard from '@/components/cards/InsightCard';
import Reveal from '@/components/Reveal';
import { getInsights, getInsightTags } from '@/lib/content';
import styles from './category.module.css';

/* T3 — In the News category/sector archive (§2.1, §7A.2). The [c] param is a
   slugified tag (lowercase, spaces → hyphens). */

const slugify = (tag: string) => tag.toLowerCase().replace(/\s+/g, '-');

export async function generateStaticParams() {
  return getInsightTags().map((t) => ({ c: slugify(t) }));
}

/** Resolve the original tag name from a slugified category param. */
function matchTag(c: string): string | undefined {
  return getInsightTags().find((t) => slugify(t) === c);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ c: string }>;
}): Promise<Metadata> {
  const { c } = await params;
  const tag = matchTag(c);
  if (!tag) return { title: 'Category not found' };
  return {
    title: `${tag} — Insights`,
    description: `Oyster Group coverage, commentary, and posts on ${tag}.`,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ c: string }>;
}) {
  const { c } = await params;
  const tag = matchTag(c);
  if (!tag) notFound();

  const items = getInsights().filter((i) => i.sectorTags.includes(tag));
  if (items.length === 0) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title={`${tag}.`}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Insights', href: '/insights' },
          { label: tag },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className={`grid grid-3 ${styles.grid}`}>
            {items.map((i, idx) => (
              <Reveal key={i.slug} delay={idx * 60}>
                <InsightCard item={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
