import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import FilterBar from '@/components/listing/FilterBar';
import WorkCard from '@/components/cards/WorkCard';
import Reveal from '@/components/Reveal';
import { getWork, getWorkSectors } from '@/lib/content';
import styles from './work.module.css';

/* T3 — Work / case studies index (§7.4, §7A.2). Oyster's work is discreet, so
   entries are anonymised and framed by sector. Filter by sector via the URL. */

export const metadata: Metadata = {
  title: 'Selected work',
  description:
    'Selected work from Oyster Group — discreet, anonymised by sector. A look at how we steady organizations through their highest-stakes moments.',
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ sector?: string }>;
}) {
  const sp = await searchParams;
  const sector = sp.sector ?? '';

  const all = getWork();
  const filtered = sector ? all.filter((w) => w.sector === sector) : all;

  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title="On the front lines."
        lead="Our work is discreet, so these case studies are anonymised and framed by sector — the situation, the strategy, and the outcome."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Work' }]}
      />

      <section className="section">
        <div className="container">
          <FilterBar
            param="sector"
            options={getWorkSectors().map((s) => ({ label: s, value: s }))}
            active={sector}
            basePath="/work"
            currentParams={{ sector: sp.sector }}
            allLabel="All sectors"
            label="Filter by sector"
          />

          {filtered.length > 0 ? (
            <div className={`grid grid-3 ${styles.grid}`}>
              {filtered.map((w, i) => (
                <Reveal key={w.slug} delay={i * 60}>
                  <WorkCard item={w} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className={`secondary ${styles.empty}`}>
              No work in this sector yet. Try another sector or view all work.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
