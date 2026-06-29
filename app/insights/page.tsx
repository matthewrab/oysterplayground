import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Pagination from '@/components/listing/Pagination';
import InsightCard from '@/components/cards/InsightCard';
import Reveal from '@/components/Reveal';
import { getInsights } from '@/lib/content';
import styles from './insights.module.css';

/* T3 — Insights feed (§7.6). Media appearances, op-eds, and on-site posts in
   one stream, newest first. Paginated, six per page. */

const PAGE_SIZE = 6;

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Where you’ll find Oyster Group — media appearances, op-eds, and posts from a team on the front lines of Canada’s most high-stakes issues.',
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const items = getInsights();

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const requested = Number(sp.page) || 1;
  const currentPage = Math.min(Math.max(requested, 1), totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = items.slice(start, start + PAGE_SIZE);

  const makeHref = (page: number) => (page > 1 ? `/insights?page=${page}` : '/insights');

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Where you'll find us."
        lead="Media appearances, op-eds and external bylines, and posts from the team."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Insights' }]}
      />

      <section className={styles.section}>
        <div className="container">
          <div className={`grid grid-3 ${styles.grid}`}>
            {pageItems.map((i, idx) => (
              <Reveal key={i.slug} delay={idx * 60}>
                <InsightCard item={i} />
              </Reveal>
            ))}
          </div>
          <Pagination currentPage={currentPage} totalPages={totalPages} makeHref={makeHref} />
        </div>
      </section>
    </>
  );
}
