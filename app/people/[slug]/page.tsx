import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Portrait } from '@/components/Media';
import Prose from '@/components/Prose';
import RelatedStrip from '@/components/RelatedStrip';
import { TIER_LABELS } from '@/lib/types';
import {
  getPeople,
  getPersonBySlug,
  getWorkForPerson,
  getInsightsByPerson,
} from '@/lib/content';
import styles from './person.module.css';

/* Canonical, indexable bio page. The /about team grid opens bios in a modal
   for fast in-app browsing; this route exists so each bio is shareable and
   search-indexable (a partner's profile is exactly the kind of URL people send). */

export async function generateStaticParams() {
  return getPeople().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const person = getPersonBySlug(slug);
  if (!person) return { title: 'Profile not found' };
  return {
    title: `${person.name} — ${person.role}`,
    description: person.bio[0]?.slice(0, 160),
  };
}

export default async function PersonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const person = getPersonBySlug(slug);
  if (!person) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.role,
    worksFor: { '@type': 'Organization', name: 'Oyster Group' },
    email: person.email,
    ...(person.linkedin ? { sameAs: [person.linkedin] } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className={styles.head}>
        <div className="container">
          <div className={styles.intro}>
            <div className={styles.portrait}>
              <Portrait name={person.name} src={person.portrait} fullColor />
            </div>
            <div className={styles.meta}>
              <p className={styles.tier}>{TIER_LABELS[person.tier]}</p>
              <h1 className={styles.name}>{person.name}</h1>
              <p className={styles.role}>{person.role}</p>
              <hr className={`gold-rule ${styles.rule}`} />
              {person.focusAreas.length > 0 && (
                <ul className={styles.focus}>
                  {person.focusAreas.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
              <div className={styles.contact}>
                <a href={`mailto:${person.email}`} className={styles.contactLink}>
                  {person.email}
                </a>
                {person.linkedin && (
                  <a href={person.linkedin} target="_blank" rel="noreferrer" className={styles.contactLink}>
                    LinkedIn ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.bioSection}>
        <div className="container">
          <Prose blocks={person.bio} />
        </div>
      </section>

      <RelatedStrip
        eyebrow="Selected work & coverage"
        title="On the file."
        work={getWorkForPerson(slug)}
        insights={getInsightsByPerson(slug)}
      />
    </>
  );
}
