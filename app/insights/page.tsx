import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Pagination from '@/components/listing/Pagination';
import InsightCard from '@/components/cards/InsightCard';
import Statement from '@/components/brand/GoldDot';
import Reveal from '@/components/Reveal';
import { getInsights, resolvePeople, formatDate } from '@/lib/content';
import styles from './insights.module.css';

/* T3 — Insights feed (§7.6). Media appearances, op-eds, and on-site posts in
   one stream, newest first. The named flagship briefing leads as a masthead;
   the rest paginate below, six per page. */

const PAGE_SIZE = 6;

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Where you’ll find Oyster Group — the Crisis Readiness Briefing, media appearances, op-eds, and posts from a team on the front lines of Canada’s most high-stakes issues.',
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const all = getInsights();

  // The masthead lead: the named flagship briefing (a featured on-site article).
  const lead = all.find((i) => i.type === 'article' && i.featured);
  const leadAuthors = lead ? resolvePeople(lead.author) : [];
  const items = lead ? all.filter((i) => i.slug !== lead.slug) : all;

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
        lead="Our flagship briefing, media appearances, op-eds and external bylines, and posts from the team."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Insights' }]}
        divider={false}
      />

      {lead && currentPage === 1 && (
        <section className={styles.mastheadSection}>
          <div className="container">
            <Link href={`/insights/${lead.slug}`} className={styles.masthead}>
              <div className={styles.mastheadMain}>
                <p className={styles.mastheadEyebrow}>The Oyster Briefing · 2026</p>
                <h2 className={`display ${styles.mastheadTitle}`}>
                  <Statement>{`${lead.title}.`}</Statement>
                </h2>
                <p className={styles.mastheadExcerpt}>{lead.excerpt}</p>
                <span className={styles.mastheadCta}>
                  Read the briefing <span aria-hidden="true">→</span>
                </span>
              </div>
              <p className={styles.mastheadMeta}>
                <time dateTime={lead.date}>{formatDate(lead.date)}</time>
                {leadAuthors.length > 0 && <> · {leadAuthors.map((a) => a.name).join(', ')}</>}
              </p>
            </Link>
          </div>
        </section>
      )}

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
