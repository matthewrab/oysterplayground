import type { Metadata } from 'next';
import Link from 'next/link';
import SectionHead from '@/components/SectionHead';
import Statement from '@/components/brand/GoldDot';
import PeopleGrid from '@/components/people/PeopleGrid';
import CTA from '@/components/ui/CTA';
import { getPeople } from '@/lib/content';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Oyster Group drives narratives and protects reputations when it matters most — a strategic communications, government relations and crisis management firm founded by industry veterans.',
};

const DISCIPLINES = [
  'Strategic communications',
  'Government relations',
  'Crisis management',
];

export default function AboutPage() {
  const people = getPeople();

  return (
    <>
      {/* Opening — the page title and the positioning statement, combined. */}
      <section className={styles.opening}>
        <div className="container">
          <p className={styles.eyebrow}>About</p>
          <h1 className={`display ${styles.title}`}>
            <Statement>
              Oyster Group drives narratives and protects reputations when it matters most.
            </Statement>
          </h1>

          <div className={styles.lede}>
            <p className={styles.support}>
              We are a strategic communications, government relations and crisis management firm,
              founded by industry veterans with decades of experience in business, government, law,
              and media. Our team has been on the front lines for many of Canada&rsquo;s most
              high-stakes, high-profile issues &mdash; trusted advisors to many of Canada&rsquo;s
              most prominent leaders in business and politics.
            </p>

            <div className={styles.disciplines}>
              <p className={styles.disciplinesLabel}>What we do</p>
              <ul>
                {DISCIPLINES.map((d) => (
                  <li key={d}>
                    <span className={styles.dot} aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
              <Link href="/services" className={styles.servicesLink}>
                Explore our services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Team — flat list, full colour, bios open in a pop-up */}
      <section id="team" className={styles.team}>
        <div className="container">
          <SectionHead
            eyebrow="The team"
            title="Veterans of the highest-stakes moments."
            intro="Select anyone to read their bio."
          />
          <PeopleGrid people={people} small fullColor />
        </div>
      </section>

      <section className={styles.close}>
        <div className="container">
          <div className={styles.closeInner}>
            <SectionHead eyebrow="Work with us" title="Bring us in early." />
            <CTA href="/contact" variant="bordered">
              Get in touch
            </CTA>
          </div>
        </div>
      </section>
    </>
  );
}
