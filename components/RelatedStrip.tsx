import PeopleGrid from './people/PeopleGrid';
import WorkCard from './cards/WorkCard';
import InsightCard from './cards/InsightCard';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import type { Person, Work, Insight } from '@/lib/types';

/* Related-items strip closing detail pages (T4, §7A.7). Resolves via the
   content layer's reference joins. Renders whichever collections are passed. */

export default function RelatedStrip({
  title = 'Related',
  eyebrow = 'Keep reading',
  people,
  work,
  insights,
}: {
  title?: string;
  eyebrow?: string;
  people?: Person[];
  work?: Work[];
  insights?: Insight[];
}) {
  const hasAny =
    (people && people.length) || (work && work.length) || (insights && insights.length);
  if (!hasAny) return null;

  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow={eyebrow} title={title} />
        {people && people.length > 0 && <PeopleGrid people={people} fullColor />}
        {work && work.length > 0 && (
          <div className="grid grid-3">
            {work.map((w, i) => (
              <Reveal key={w.slug} delay={i * 60}>
                <WorkCard item={w} />
              </Reveal>
            ))}
          </div>
        )}
        {insights && insights.length > 0 && (
          <div className="grid grid-3">
            {insights.map((it, i) => (
              <Reveal key={it.slug} delay={i * 60}>
                <InsightCard item={it} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
